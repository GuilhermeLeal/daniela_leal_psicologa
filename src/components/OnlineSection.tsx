import WhatsAppLink from "@/components/WhatsAppLink";

const OnlineSection = () => (
  <section id="atendimento" className="border-y border-border bg-secondary py-16 lg:py-24">
    <div className="section-container grid gap-8 lg:grid-cols-[1fr_1.5fr] lg:gap-14">
      <div>
        <h2 className="section-title font-semibold text-primary">Atendimento psicológico on-line</h2>
        <p className="mt-3 text-lg leading-relaxed text-muted-foreground">Sessões individuais para adultos, por videochamada.</p>
      </div>
      <div>
        <ol className="list-decimal space-y-4 pl-6 text-lg leading-relaxed text-muted-foreground marker:font-semibold marker:text-primary">
          <li className="pl-2">Entre em contato pelo WhatsApp para saber sobre disponibilidade e horários.</li>
          <li className="pl-2">Combinamos a primeira sessão e as orientações para acessar a videochamada.</li>
          <li className="pl-2">Na primeira sessão, conversamos sobre sua história, suas necessidades e os próximos passos.</li>
        </ol>
        <p className="mt-5 leading-relaxed text-muted-foreground">
          Se você é brasileiro e mora no exterior, informe apenas o país no primeiro contato para
          conversarmos sobre a possibilidade de atendimento.
        </p>
        <WhatsAppLink className="mt-6" />
      </div>
    </div>
  </section>
);

export default OnlineSection;
