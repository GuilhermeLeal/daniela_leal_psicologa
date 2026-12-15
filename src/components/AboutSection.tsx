import { practice } from "@/lib/practice";

const AboutSection = () => (
  <section id="sobre" className="border-t border-border bg-background py-16 lg:py-24">
    <div className="section-container grid gap-7 lg:grid-cols-[1fr_2fr] lg:gap-14">
      <div>
        <h2 className="section-title font-semibold text-primary">Sobre mim</h2>
        <p className="mt-3 font-semibold text-muted-foreground">{practice.registration}</p>
      </div>
      <div className="max-w-2xl space-y-5 text-lg leading-relaxed text-muted-foreground">
        <p>
          Sou Daniela Leal, psicóloga clínica. Minha atuação é voltada à psicoterapia de adultos,
          com atenção especial às pessoas que convivem com transtorno bipolar e outros transtornos do humor.
        </p>
        <p>
          Nas sessões, conversamos sobre o que você está vivendo, como isso afeta sua rotina e quais
          estratégias fazem sentido para o seu momento. Os objetivos são definidos em conjunto, com
          espaço para revê-los ao longo do acompanhamento.
        </p>
        <div id="formacao" className="rounded-2xl border border-border bg-card p-5">
          <h3 className="font-heading text-2xl font-semibold text-primary">Formação acadêmica</h3>
          <p className="mt-1 text-base">{practice.education}.</p>
        </div>
      </div>
    </div>
  </section>
);

export default AboutSection;
