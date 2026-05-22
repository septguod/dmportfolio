import Image from "next/image";

export function AboutSection() {
  return (
    <section className="px-4 py-12 sm:px-5 sm:py-16 md:px-12 lg:px-20">
      <div className="grid gap-8 sm:gap-12 lg:grid-cols-[auto_1fr] items-center">
        <div className="relative mx-auto lg:mx-0">
          <div className="relative w-48 h-48 sm:w-64 sm:h-64 md:w-80 md:h-80 rounded-[1.5rem] sm:rounded-[2rem] overflow-hidden border-4 border-accent shadow-2xl">
            <Image
              src="/images/douglas-maicon.png"
              alt="Douglas Maicon - Designer Gráfico e Diretor Criativo"
              fill
              className="object-cover object-top"
              priority
            />
          </div>
          <div className="absolute -bottom-2 -right-2 w-16 h-16 sm:w-24 sm:h-24 bg-primary rounded-xl sm:rounded-2xl -z-10" />
          <div className="absolute -top-2 -left-2 w-10 h-10 sm:w-16 sm:h-16 bg-accent rounded-lg sm:rounded-xl -z-10" />
        </div>
        <div className="space-y-4 sm:space-y-6 text-center lg:text-left">
          <h2 className="font-[family-name:var(--font-syne)] text-3xl font-extrabold tracking-[-0.06em] sm:text-5xl md:text-7xl text-foreground">
            SOBRE <span className="outline-text">MIM</span>
          </h2>
          <p className="text-base leading-7 text-muted-foreground sm:text-xl sm:leading-9">
            Douglas Maicon desenvolve sistemas visuais premium para marcas que desejam transmitir mais profissionalismo, confiança e presença digital. Seu trabalho mistura composição clean, tipografia forte, estética automotiva e comunicação estratégica para redes sociais.
            <br /><br />
            Especializado em marketing visual para proteção veicular e mercado automotivo, Douglas cria campanhas modernas com foco em percepção premium, impacto visual e fortalecimento de marca no Instagram.
          </p>
        </div>
      </div>
    </section>
  );
}
