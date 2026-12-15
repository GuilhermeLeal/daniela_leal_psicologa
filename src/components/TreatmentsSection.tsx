import { ArrowRight } from "lucide-react";
import { bipolarPagePath } from "@/lib/practice";

const TreatmentsSection = () => (
  <section id="tratamentos" aria-labelledby="areas-de-atuacao" className="bg-secondary py-16 lg:py-24">
    <div className="section-container">
      <h2 id="areas-de-atuacao" className="section-title mb-8 font-semibold text-primary">Áreas de atuação</h2>

      <article id="transtorno-bipolar" className="rounded-[2rem] bg-deep-blue p-6 text-off-white sm:p-10">
        <h3 className="font-heading text-4xl font-semibold sm:text-5xl">Transtorno Bipolar</h3>
        <p className="mt-4 max-w-3xl text-base leading-relaxed text-off-white/90 sm:text-lg">
          Mudanças no humor, no sono e na energia podem afetar a rotina e os relacionamentos.
          A psicoterapia oferece espaço para entender esses sinais, acompanhar padrões e planejar o
          que fazer quando surgem mudanças, em articulação com o acompanhamento psiquiátrico quando indicado.
        </p>
        <a
          href={bipolarPagePath}
          className="mt-5 inline-flex items-center gap-2 py-2 font-semibold underline underline-offset-4 hover:text-sage"
        >
          Entenda o papel da psicoterapia no Transtorno Bipolar <ArrowRight aria-hidden="true" className="size-4 shrink-0 text-sage" />
        </a>
      </article>

      <div className="mt-5 grid gap-5 md:grid-cols-2">
        <article id="depressao" className="rounded-2xl border border-border bg-card p-6 sm:p-8">
          <h3 className="font-heading text-3xl font-semibold text-primary">Depressão</h3>
          <p className="mt-3 leading-relaxed text-muted-foreground">
            Tristeza persistente, perda de interesse e alterações no sono podem afetar o dia a dia.
            A psicoterapia pode ajudar a compreender essas dificuldades e a retomar, gradualmente,
            atividades que têm significado para você.
          </p>
        </article>
        <article id="tdah" className="rounded-2xl border border-border bg-card p-6 sm:p-8">
          <h3 className="font-heading text-3xl font-semibold text-primary">TDAH</h3>
          <p className="mt-3 leading-relaxed text-muted-foreground">
            Dificuldades para manter o foco, organizar tarefas ou administrar o tempo podem impactar
            diferentes áreas da vida. Na psicoterapia, podemos compreender esses desafios e desenvolver
            estratégias para melhorar a organização, a regulação emocional e lidar com as demandas do dia a dia.
          </p>
        </article>
      </div>
    </div>
  </section>
);

export default TreatmentsSection;
