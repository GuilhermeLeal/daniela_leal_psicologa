import Header from "@/components/Header";
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";
import WhatsAppLink from "@/components/WhatsAppLink";

const BipolarDisorder = () => (
  <div className="min-h-screen">
    <Header onHome={false} />
    <main>
      <article>
        <header className="border-b border-border bg-cream py-14 sm:py-20">
          <div className="section-container">
            <a href="/#tratamentos" className="inline-block py-2 text-sm font-semibold text-mocha underline underline-offset-4">
              Voltar às áreas de atuação
            </a>
            <h1 className="mt-5 max-w-3xl text-balance font-heading text-5xl font-semibold leading-none text-mocha md:text-7xl">
              Psicoterapia para transtorno bipolar
            </h1>
            <p className="mt-5 max-w-2xl text-lg leading-relaxed text-mocha-light">
              Entenda como o acompanhamento psicológico para adultos pode ajudar a reconhecer
              mudanças no humor e a construir estratégias de cuidado no dia a dia.
            </p>
            <WhatsAppLink className="mt-6 bg-mocha text-cream hover:bg-mocha-light" />
          </div>
        </header>
        <div className="section-container py-12 sm:py-16">
          <div className="max-w-3xl space-y-10 text-lg leading-relaxed text-mocha-light">
            <section>
              <h2 className="mb-3 font-heading text-4xl font-semibold text-mocha">Entendendo o transtorno bipolar</h2>
              <p>
                O transtorno bipolar envolve episódios de alteração do humor e da energia. Conforme
                o tipo, podem ocorrer episódios de mania ou hipomania e episódios depressivos. Essas
                alterações podem afetar o sono, o comportamento e a capacidade de realizar atividades
                do dia a dia.
              </p>
            </section>
            <section>
              <h2 className="mb-3 font-heading text-4xl font-semibold text-mocha">O que podemos trabalhar nas sessões</h2>
              <p>O acompanhamento pode incluir psicoeducação e estratégias adaptadas à sua rotina:</p>
              <ul className="my-4 list-disc space-y-2 pl-6">
                <li>Acompanhar padrões de sono, energia e humor.</li>
                <li>Identificar sinais iniciais de mudança e combinar como reagir a eles.</li>
                <li>Organizar rotinas de sono, atividades e autocuidado.</li>
                <li>Trabalhar dificuldades nos relacionamentos e, quando pertinente, envolver a rede de apoio.</li>
              </ul>
              <p>
                A psicoterapia pode fazer parte de um plano de cuidado que também inclua
                acompanhamento psiquiátrico. Quando houver indicação de medicação, sua prescrição e
                acompanhamento cabem ao profissional médico.
              </p>
            </section>
            <section>
              <h2 className="mb-3 font-heading text-3xl font-semibold text-mocha">Referências</h2>
              <ul className="space-y-3">
                <li><a className="underline underline-offset-4" href="https://www.nimh.nih.gov/health/publications/bipolar-disorder">Transtorno bipolar — National Institute of Mental Health (em inglês)</a></li>
                <li><a className="underline underline-offset-4" href="https://www.nice.org.uk/guidance/cg185">Avaliação e manejo do transtorno bipolar — NICE (em inglês)</a></li>
              </ul>
            </section>
          </div>
        </div>
      </article>
      <ContactSection />
    </main>
    <Footer />
  </div>
);

export default BipolarDisorder;
