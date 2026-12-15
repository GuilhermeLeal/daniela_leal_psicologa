import { practice } from "@/lib/practice";

const Footer = () => (
  <footer className="border-t border-sage/20 bg-deep-blue py-8 text-sm leading-relaxed text-off-white/80">
    <div className="section-container space-y-3">
      <p>{practice.name} · Psicóloga · {practice.registration}</p>
      <p>O conteúdo do site é informativo. A avaliação e o acompanhamento psicológico são individualizados.</p>
      <details id="privacidade" className="max-w-2xl">
        <summary className="cursor-pointer font-semibold text-off-white">Privacidade no contato</summary>
        <p className="mt-2">
          Os links de contato abrem serviços externos, como o WhatsApp e o Instagram. Use o
          primeiro contato para combinar o atendimento. Informações clínicas podem ser conversadas
          em sessão. Para dúvidas sobre a privacidade do contato, escreva para{" "}
          <a href={`mailto:${practice.email}`} className="break-all underline underline-offset-4">{practice.email}</a>.
        </p>
      </details>
    </div>
  </footer>
);

export default Footer;
