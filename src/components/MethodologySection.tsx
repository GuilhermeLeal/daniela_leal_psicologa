import methodologyPortrait from "@/assets/daniela-retrato-tcc.webp";

const MethodologySection = () => (
  <section id="metodologia" className="bg-background py-16 lg:py-24">
    <div className="section-container grid items-center gap-10 lg:grid-cols-[1.25fr_1fr] lg:gap-16">
      <div className="max-w-2xl space-y-5 text-lg leading-relaxed text-muted-foreground">
        <h2 className="section-title font-semibold text-primary">Como funciona a TCC</h2>
        <p>
          A Terapia Cognitivo-Comportamental (TCC) explora como pensamentos, emoções e
          comportamentos se relacionam no dia a dia.
        </p>
        <p>
          Durante o acompanhamento, identificamos padrões que aumentam o sofrimento, definimos
          objetivos e experimentamos estratégias para lidar com situações reais. As sessões são
          adaptadas às suas necessidades e ao seu contexto.
        </p>
      </div>
      <img
        src={methodologyPortrait}
        alt=""
        width={853}
        height={1280}
        loading="lazy"
        className="h-auto w-full max-w-md justify-self-center rounded-[2rem] lg:justify-self-end"
      />
    </div>
  </section>
);

export default MethodologySection;
