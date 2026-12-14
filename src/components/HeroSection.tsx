import profilePortrait from "@/assets/daniela-retrato-principal.webp";
import WhatsAppLink from "@/components/WhatsAppLink";
import { practice } from "@/lib/practice";

const HeroSection = () => (
  <section id="inicio" className="bg-cream py-12 sm:py-16 lg:py-24">
    <div className="section-container grid items-center gap-10 lg:grid-cols-[1.15fr_1fr] lg:gap-20">
      <div>
        <p className="mb-5 text-sm font-semibold text-mocha-light">Psicóloga clínica · {practice.registration}</p>
        <h1 className="text-balance font-heading text-[clamp(2.65rem,6vw,4.8rem)] font-semibold leading-[0.98] text-mocha">
          Psicoterapia <span className="whitespace-nowrap">on-line</span> para adultos com foco em transtorno bipolar
        </h1>
        <p className="mt-6 max-w-xl text-lg leading-relaxed text-mocha-light">
          Acompanhamento psicológico para transtornos do humor, depressão e ansiedade, com Terapia
          Cognitivo-Comportamental (TCC) e um plano de cuidado construído em conjunto.
        </p>
        <div className="mt-7 flex flex-wrap items-center gap-x-5 gap-y-3">
          <WhatsAppLink className="bg-mocha text-cream hover:bg-mocha-light" />
          <a href="#atendimento" className="py-3 text-sm font-semibold text-mocha underline underline-offset-4">
            Como funciona o atendimento
          </a>
        </div>
      </div>

      <figure className="mx-auto w-full max-w-md lg:mr-0">
        <img
          src={profilePortrait}
          alt="Daniela Leal, psicóloga clínica"
          width={1024}
          height={1536}
          fetchPriority="high"
          className="aspect-[4/5] w-full rounded-[2rem] object-cover object-[center_36%] shadow-xl"
        />
      </figure>
    </div>
  </section>
);

export default HeroSection;
