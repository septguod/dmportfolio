"use client";

import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

import Image from "next/image";

const projects = [
  {
    name: "Você Tranquilo",
    client: "Uniauto Brasil",
    description: "Criativo premium institucional com composição clean, direção automotiva moderna e comunicação visual forte.",
    type: "Direção Criativa",
    image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-arG4q5dGAXph5fzQ0TNwYQkaDMcr3g.png",
  },
  {
    name: "Protegido na Melhor",
    client: "Uniauto Brasil",
    description: "Post promocional focado em autoridade visual, tipografia forte e estética premium para Instagram.",
    type: "Identidade Visual",
    image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-El2EbcvbSQ2TfBAN9WVAB7KUuRPyMw.png",
  },
  {
    name: "Mais um Veículo Protegido",
    client: "Uniauto Brasil",
    description: "Campanha de prova social mostrando novos associados protegidos com foco em confiança e aproximação com o público.",
    type: "Design para Redes Sociais",
    image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-wafDzuqpMcpK9HdTvTifr8fwOu8o4s.png",
  },
  {
    name: "Seu Veículo Está Protegido?",
    client: "Uniauto Brasil",
    description: "Peça institucional moderna com estética automotiva clean e benefícios destacados visualmente.",
    type: "Marketing Visual",
    image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-GpTnz5X9lvXXbOw0EtNCpld0wxh88t.png",
  },
  {
    name: "Um Clique Resolve",
    client: "Uniauto Brasil",
    description: "Campanha visual mostrando benefícios da proteção veicular com layout dividido e design estratégico.",
    type: "Criativo Publicitário",
    image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-tV45qZ3MqWx1w5p9ORxztrdWSfFTgx.png",
  },
  {
    name: "Indicou, Fechou? Ganhou",
    client: "Uniauto Brasil",
    description: "Criativo promocional focado em indicação de clientes com visual impactante e alta conversão.",
    type: "Design de Campanha",
    image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-UAIH3GDCfk0HnzBbtdsMn9cK061z1L.png",
  },
];

export function ProjectsSection() {
  return (
    <section className="px-5 py-16 md:px-12 lg:px-20">
      <div className="mb-8 flex items-end justify-between gap-5">
        <h2 className="font-[family-name:var(--font-syne)] text-5xl font-extrabold tracking-[-0.06em] md:text-7xl text-foreground">
          PROJETOS <span className="text-accent">SELECIONADOS</span>
        </h2>
      </div>

      <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {projects.map((project, index) => (
          <motion.article
            key={project.name}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.05 }}
            className="group relative overflow-hidden rounded-[2rem] border border-border bg-card p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-xl"
          >
            <div className="absolute -right-12 -top-12 h-36 w-36 rounded-full bg-accent opacity-0 blur-2xl transition group-hover:opacity-60" />
            <div className="relative z-10 flex h-full flex-col justify-between">
              <div className="mb-5 overflow-hidden rounded-[1.5rem]">
                <Image
                  src={project.image}
                  alt={project.name}
                  width={800}
                  height={1200}
                  className="w-full h-auto transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <div>
                <p className="mb-4 text-sm font-semibold uppercase tracking-[0.25em] text-primary">
                  {project.type}
                </p>
                <h3 className="font-[family-name:var(--font-syne)] text-2xl font-extrabold tracking-[-0.04em] text-foreground">
                  {project.name}
                </h3>
                <p className="mt-2 text-sm font-semibold text-muted-foreground">Cliente: {project.client}</p>
                <p className="mt-4 leading-7 text-muted-foreground text-sm">{project.description}</p>
              </div>
              <div className="mt-6 flex items-center justify-between border-t border-border pt-5">
                <span className="text-sm font-bold text-foreground">0{index + 1}</span>
                <ArrowUpRight className="text-foreground transition group-hover:translate-x-1 group-hover:-translate-y-1" />
              </div>
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  );
}
