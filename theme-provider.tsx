"use client";

import { motion } from "framer-motion";
import { Sparkles } from "lucide-react";

export function HeroSection() {
  return (
    <section className="relative px-4 pt-5 pb-12 sm:px-5 sm:pt-7 sm:pb-16 md:px-12 lg:px-20">
      <div className="absolute -right-24 top-20 h-72 w-72 rounded-full bg-accent blur-3xl opacity-40" />
      <div className="absolute -left-28 bottom-0 h-80 w-80 rounded-full bg-primary blur-3xl opacity-25" />

      <nav className="relative z-10 flex items-center justify-between rounded-full border border-border bg-card/70 px-4 py-2.5 backdrop-blur-xl shadow-sm sm:px-5 sm:py-3">
        <p className="font-[family-name:var(--font-syne)] text-base font-extrabold tracking-tight text-foreground sm:text-lg">DM.</p>
        <a href="#contato" className="text-xs font-medium text-foreground hover:opacity-70 transition-opacity sm:text-sm">
          Contato
        </a>
      </nav>

      <div className="relative z-10 mt-12 grid gap-8 sm:mt-20 sm:gap-10 lg:grid-cols-[1.1fr_.9fr] lg:items-end">
        <div>
          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-4 inline-flex items-center gap-1.5 rounded-full bg-foreground px-3 py-1.5 text-xs font-semibold text-background sm:mb-5 sm:gap-2 sm:px-4 sm:py-2 sm:text-sm"
          >
            <Sparkles size={14} className="sm:w-4 sm:h-4" /> Designer Gráfico & Diretor Criativo
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="font-[family-name:var(--font-syne)] text-[2.5rem] font-extrabold leading-[.82] tracking-[-0.06em] sm:text-6xl md:text-7xl lg:text-[9rem] text-foreground"
          >
            DOUGLAS <br />
            <span className="outline-text relative inline-block">
              MAICON
              <span className="absolute left-1 top-1 -z-10 text-accent opacity-70 sm:left-2 sm:top-2 lg:left-3 lg:top-3">MAICON</span>
            </span>
          </motion.h1>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.2 }}
          className="rounded-[1.5rem] border border-border bg-card p-4 shadow-xl sm:rounded-[2rem] sm:p-6"
        >
          <p className="font-[family-name:var(--font-syne)] text-lg font-bold leading-tight text-foreground sm:text-xl md:text-2xl lg:text-3xl">
            Criativos que geram autoridade, atenção e conversão.
          </p>
          <p className="mt-3 text-sm leading-6 text-muted-foreground sm:mt-5 sm:text-base sm:leading-7">
            Direção criativa moderna para marcas automotivas, proteção veicular e campanhas para redes sociais.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
