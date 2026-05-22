"use client";

import { useState } from "react";
import { Mail, Phone, Check } from "lucide-react";

export function ContactSection() {
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [copiedPhone, setCopiedPhone] = useState(false);

  const email = "douglaszmaicon@gmail.com";
  const phone = "75983219921";
  const phoneFormatted = "(75) 98321-9921";

  const copyToClipboard = async (text: string, type: "email" | "phone") => {
    try {
      await navigator.clipboard.writeText(text);
      if (type === "email") {
        setCopiedEmail(true);
        setTimeout(() => setCopiedEmail(false), 2000);
      } else {
        setCopiedPhone(true);
        setTimeout(() => setCopiedPhone(false), 2000);
      }
    } catch (err) {
      console.error("Failed to copy:", err);
    }
  };

  return (
    <section id="contato" className="px-5 py-20 md:px-12 lg:px-20">
      <div className="relative overflow-hidden rounded-[2rem] bg-foreground p-6 text-background sm:p-8 sm:rounded-[2.5rem] md:p-14">
        <div className="absolute right-0 top-0 h-72 w-72 rounded-full bg-accent blur-3xl opacity-40" />
        <div className="relative z-10 grid gap-8 lg:grid-cols-[1.2fr_.8fr] lg:items-center">
          <div>
            <h2 className="font-[family-name:var(--font-syne)] text-3xl font-extrabold leading-none tracking-[-0.06em] sm:text-4xl md:text-5xl lg:text-7xl">
              VAMOS CRIAR ALGO IMPACTANTE.
            </h2>
            <p className="mt-4 max-w-xl text-sm text-background/65 sm:mt-6 sm:text-base">
              Disponível para projetos de design, campanhas para redes sociais e direção criativa.
            </p>
          </div>
          <div className="flex flex-col gap-3 sm:gap-4">
            <button
              onClick={() => copyToClipboard(email, "email")}
              className="group relative inline-flex items-center justify-center gap-2 rounded-full bg-accent px-5 py-4 text-center font-[family-name:var(--font-syne)] text-sm font-extrabold text-foreground transition hover:scale-105 sm:gap-3 sm:px-7 sm:py-5 sm:text-lg"
            >
              {copiedEmail ? (
                <>
                  <Check size={18} className="sm:w-5 sm:h-5" /> Copiado!
                </>
              ) : (
                <>
                  <Mail size={18} className="sm:w-5 sm:h-5 shrink-0" /> <span className="truncate">{email}</span>
                </>
              )}
            </button>
            <button
              onClick={() => copyToClipboard(phone, "phone")}
              className="group relative inline-flex items-center justify-center gap-2 rounded-full bg-background/10 px-5 py-4 text-center font-[family-name:var(--font-syne)] text-sm font-extrabold text-background transition hover:scale-105 hover:bg-background/20 sm:gap-3 sm:px-7 sm:py-5 sm:text-lg"
            >
              {copiedPhone ? (
                <>
                  <Check size={18} className="sm:w-5 sm:h-5" /> Copiado!
                </>
              ) : (
                <>
                  <Phone size={18} className="sm:w-5 sm:h-5 shrink-0" /> {phoneFormatted}
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
