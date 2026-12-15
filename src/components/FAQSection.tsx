const questions = [
  {
    question: "Como saber se o atendimento on-line é adequado para mim?",
    answer: "Na primeira conversa, avaliamos se o formato atende à sua necessidade e se é possível conversar com privacidade e uma conexão adequada.",
  },
  {
    question: "Você atende pessoas com transtorno bipolar?",
    answer: "Sim. O atendimento inclui acompanhamento psicológico de adultos com transtorno bipolar, com objetivos definidos de acordo com as necessidades de cada pessoa.",
  },
  {
    question: "A psicoterapia substitui o acompanhamento psiquiátrico?",
    answer: "A psicoterapia e o acompanhamento psiquiátrico podem atuar em conjunto. A indicação e os ajustes de medicamentos ficam a cargo do profissional médico.",
  },
  {
    question: "Como faço para agendar?",
    answer: "Use o botão de WhatsApp para consultar a disponibilidade e receber orientações sobre a primeira sessão.",
  },
];

const FAQSection = () => (
  <section id="perguntas-frequentes" className="bg-background py-16 lg:py-24">
    <div className="section-container grid gap-8 lg:grid-cols-[1fr_1.5fr] lg:gap-14">
      <h2 className="section-title font-semibold text-primary">Perguntas frequentes</h2>
      <div className="border-b border-border">
        {questions.map(({ question, answer }) => (
          <details key={question} className="border-t border-border py-4">
            <summary className="cursor-pointer py-2 font-semibold text-primary">{question}</summary>
            <p className="pb-2 pl-4 leading-relaxed text-muted-foreground">{answer}</p>
          </details>
        ))}
      </div>
    </div>
  </section>
);

export default FAQSection;
