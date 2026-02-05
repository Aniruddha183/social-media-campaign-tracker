"use client";

import Link from "next/link";
import {
  ArrowRight,
  BarChart2,
  Zap,
  Layout,
  Play,
  ChevronRight,
  Activity,
  TrendingUp,
  Users,
} from "lucide-react";
import { motion, useScroll, useTransform, useSpring } from "framer-motion";
import { useRef } from "react";

export default function Home() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  const heroScale = useTransform(scrollYProgress, [0, 0.2], [1, 0.95]);
  const heroOpacity = useTransform(scrollYProgress, [0, 0.2], [1, 0.5]);

  // Spring physics for smooth mouse parallax simulation could go here,
  // but let's focus on scroll smoothness first.

  return (
    <div
      ref={containerRef}
      className="relative w-full overflow-hidden bg-background selection:bg-primary/20"
    >
      {/* Aesthetic Top Gradient */}
      <div className="absolute top-0 left-0 right-0 h-[80vh] bg-gradient-to-b from-primary/5 via-background to-background pointer-events-none" />

      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex flex-col items-center justify-center pt-20 px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="text-center max-w-5xl mx-auto z-10"
        >
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 0.1, duration: 0.5 }}
            className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-secondary/50 border border-secondary text-secondary-foreground text-xs font-medium mb-8 backdrop-blur-sm"
          >
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
            </span>
            v2.0 is now live
            <ChevronRight className="w-3 h-3 opacity-50" />
          </motion.div>

          <h1 className="text-6xl md:text-8xl font-bold tracking-tighter text-foreground mb-6 leading-[0.95]">
            Social growth, <br />
            <span className="text-muted-foreground/50">on autopilot.</span>
          </h1>

          <p className="text-xl text-muted-foreground max-w-2xl mx-auto mb-10 leading-relaxed">
            The operating system for modern marketing teams. Plan, track, and
            scale your campaigns with enterprise-grade precision and smart
            automation.
          </p>

          <motion.div
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <Link href="/dashboard" className="w-full sm:w-auto">
              <button className="w-full sm:w-auto h-12 px-8 rounded-full bg-foreground text-background font-semibold text-sm hover:opacity-90 transition-opacity flex items-center justify-center gap-2">
                Start functionality <ArrowRight className="w-4 h-4" />
              </button>
            </Link>
            <button className="hidden sm:flex w-full sm:w-auto h-12 px-8 rounded-full border border-border bg-background/50 backdrop-blur-sm font-semibold text-sm hover:bg-secondary transition-colors items-center justify-center gap-2">
              <Play className="w-3 h-3 fill-current" /> Watch Showreel
            </button>
          </motion.div>
        </motion.div>

        {/* Floating Interface Mockup */}
        <motion.div
          style={{ scale: heroScale, opacity: heroOpacity }}
          className="w-full max-w-5xl mt-20 relative z-10 perspective-1000"
        >
          <div className="relative rounded-xl border border-border bg-card/80 backdrop-blur-xl shadow-2xl overflow-hidden aspect-[16/9] md:aspect-[21/9]">
            {/* Mock UI Header */}
            <div className="absolute top-0 left-0 right-0 h-10 border-b border-border bg-background/50 flex items-center px-4 gap-2">
              <div className="flex gap-1.5">
                <div className="w-3 h-3 rounded-full bg-red-400/20 border border-red-400/50"></div>
                <div className="w-3 h-3 rounded-full bg-amber-400/20 border border-amber-400/50"></div>
                <div className="w-3 h-3 rounded-full bg-emerald-400/20 border border-emerald-400/50"></div>
              </div>
            </div>

            {/* Abstract UI Content */}
            <div className="p-8 pt-16 grid grid-cols-12 gap-6 h-full opacity-80">
              <div className="col-span-3 space-y-4 hidden md:block">
                <div className="h-8 w-3/4 bg-secondary rounded-md" />
                <div className="h-4 w-1/2 bg-secondary/50 rounded-md" />
                <div className="h-4 w-2/3 bg-secondary/50 rounded-md" />
                <div className="h-4 w-1/3 bg-secondary/50 rounded-md" />
                <div className="mt-8 h-32 w-full bg-secondary/20 rounded-lg border border-border" />
              </div>
              <div className="col-span-12 md:col-span-9 space-y-6">
                <div className="flex justify-between items-center">
                  <div className="h-10 w-48 bg-secondary rounded-md" />
                  <div className="h-10 w-24 bg-primary/10 rounded-md" />
                </div>
                <div className="grid grid-cols-3 gap-4">
                  <div className="h-32 rounded-lg border border-border bg-background p-4 relative overflow-hidden group">
                    <div className="absolute inset-0 bg-gradient-to-tr from-primary/5 to-transparent pointer-events-none" />
                    <Activity className="w-6 h-6 text-primary mb-2" />
                    <div className="h-6 w-16 bg-secondary/50 rounded mb-2" />
                    <div className="h-3 w-24 bg-secondary/30 rounded" />
                  </div>
                  <div className="h-32 rounded-lg border border-border bg-background p-4">
                    <TrendingUp className="w-6 h-6 text-emerald-500 mb-2" />
                    <div className="h-6 w-16 bg-secondary/50 rounded mb-2" />
                    <div className="h-3 w-24 bg-secondary/30 rounded" />
                  </div>
                  <div className="h-32 rounded-lg border border-border bg-background p-4">
                    <Users className="w-6 h-6 text-amber-500 mb-2" />
                    <div className="h-6 w-16 bg-secondary/50 rounded mb-2" />
                    <div className="h-3 w-24 bg-secondary/30 rounded" />
                  </div>
                </div>
                <div className="h-64 rounded-lg border border-border bg-background w-full relative">
                  <div className="absolute bottom-0 left-0 right-0 h-48 bg-gradient-to-t from-primary/5 to-transparent clip-path-polygon" />
                  {/* Simple CSS Chart */}
                  <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between gap-2 h-40">
                    {[40, 60, 45, 70, 50, 80, 65, 85, 70, 95, 80, 100].map(
                      (h, i) => (
                        <motion.div
                          key={i}
                          initial={{ height: 0 }}
                          whileInView={{ height: `${h}%` }}
                          transition={{ duration: 1, delay: i * 0.05 }}
                          className="w-full bg-primary/20 rounded-t-sm"
                        />
                      ),
                    )}
                  </div>
                </div>
              </div>
            </div>

            {/* Glass Reflection */}
            <div className="absolute inset-0 bg-gradient-to-tr from-white/5 to-transparent pointer-events-none" />
          </div>

          {/* Glow under dashboard */}
          <div className="absolute -inset-4 bg-primary/20 blur-[60px] -z-10 rounded-full opacity-40"></div>
        </motion.div>
      </section>

      {/* Bento Grid Features */}
      <section className="py-32 px-4 max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, margin: "-100px" }}
          className="mb-16 text-center"
        >
          <h2 className="text-3xl md:text-5xl font-bold tracking-tight mb-4">
            Built for scale.
          </h2>
          <p className="text-muted-foreground text-lg">
            Designed to handle your workflow, no matter how complex.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 auto-rows-[300px]">
          {/* Large Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="md:col-span-2 rounded-3xl border border-border bg-card p-8 flex flex-col justify-between hover:border-primary/30 transition-colors group overflow-hidden relative"
          >
            <div className="relative z-10">
              <div className="h-12 w-12 rounded-2xl bg-primary/10 flex items-center justify-center mb-4 text-primary">
                <BarChart2 className="w-6 h-6" />
              </div>
              <h3 className="text-2xl font-bold mb-2">Deep Analytics</h3>
              <p className="text-muted-foreground max-w-md">
                Real-time data streaming directly from your social platforms.
                Visualize growth with precision.
              </p>
            </div>

            {/* Abstract decorative graphic */}
            <div className="absolute right-0 bottom-0 w-64 h-64 bg-gradient-to-tl from-primary/10 to-transparent rounded-tl-full opacity-50 group-hover:scale-110 transition-transform duration-500" />
          </motion.div>

          {/* Tall Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1, duration: 0.5 }}
            className="md:row-span-2 rounded-3xl border border-border bg-card p-8 flex flex-col hover:border-primary/30 transition-colors group relative overflow-hidden"
          >
            <div className="h-12 w-12 rounded-2xl bg-emerald-500/10 flex items-center justify-center mb-4 text-emerald-500">
              <Zap className="w-6 h-6" />
            </div>
            <h3 className="text-2xl font-bold mb-2">Smart Automation</h3>
            <p className="text-muted-foreground mb-8">
              Automate your workflow and save hours on campaign management.
            </p>

            <div className="flex-1 rounded-xl bg-background border border-border p-4 shadow-sm group-hover:translate-y-2 transition-transform">
              <div className="space-y-3">
                <div className="flex gap-2">
                  <div className="h-2 w-2 rounded-full bg-emerald-400" />
                  <div className="h-2 w-2 rounded-full bg-emerald-400" />
                </div>
                <div className="space-y-2">
                  <div className="h-2 w-3/4 bg-secondary rounded" />
                  <div className="h-2 w-1/2 bg-secondary rounded" />
                  <div className="h-2 w-5/6 bg-secondary/50 rounded" />
                </div>
              </div>
              <div className="mt-4 p-3 rounded-lg bg-emerald-500/5 border border-emerald-500/10">
                <p className="text-xs text-emerald-600 dark:text-emerald-400 font-medium">
                  ✓ Campaign scheduled automatically
                </p>
              </div>
            </div>
          </motion.div>

          {/* Standard Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2, duration: 0.5 }}
            className="rounded-3xl border border-border bg-card p-8 flex flex-col justify-between hover:border-primary/30 transition-colors"
          >
            <div>
              <div className="h-12 w-12 rounded-2xl bg-amber-500/10 flex items-center justify-center mb-4 text-amber-500">
                <Layout className="w-6 h-6" />
              </div>
              <h3 className="text-2xl font-bold mb-2">Kanban Ready</h3>
              <p className="text-muted-foreground">
                Drag and drop your way to social media dominance.
              </p>
            </div>
          </motion.div>

          {/* Final Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3, duration: 0.5 }}
            className="rounded-3xl border border-border bg-card p-8 flex flex-col justify-between hover:border-primary/30 transition-colors"
          >
            <div>
              <div className="h-12 w-12 rounded-2xl bg-purple-500/10 flex items-center justify-center mb-4 text-purple-500">
                <Activity className="w-6 h-6" />
              </div>
              <h3 className="text-2xl font-bold mb-2">99.9% Uptime</h3>
              <p className="text-muted-foreground">
                Reliability you can build your business on.
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Scrolling Text / Branding */}
      <div className="py-20 border-y border-border overflow-hidden bg-muted/20">
        <motion.div
          animate={{ x: [0, -1000] }}
          transition={{ repeat: Infinity, duration: 30, ease: "linear" }}
          className="flex gap-20 whitespace-nowrap opacity-20"
        >
          {[...Array(10)].map((_, i) => (
            <h2 key={i} className="text-8xl font-black text-foreground">
              SOCIAL BOOSTER
            </h2>
          ))}
        </motion.div>
      </div>
    </div>
  );
}
