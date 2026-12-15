import WhatsAppLink from "@/components/WhatsAppLink";
import { practice } from "@/lib/practice";

const ContactSection = () => (
  <section id="contato" className="bg-deep-blue py-16 text-off-white lg:py-24">
    <div className="section-container grid gap-8 lg:grid-cols-[1fr_1.5fr] lg:gap-14">
      <div>
        <h2 className="section-title font-semibold">Agende seu atendimento</h2>
        <p className="mt-4 max-w-md text-lg leading-relaxed text-off-white/90">
          Fale comigo pelo WhatsApp para consultar os horários e tirar dúvidas antes da primeira sessão.
        </p>
      </div>
      <div>
        <p className="font-heading text-3xl font-semibold">{practice.name}</p>
        <p className="mt-1 font-semibold">Psicóloga · {practice.registration}</p>
        <p className="mt-3 text-off-white/90">{practice.education}.</p>
        <WhatsAppLink className="mt-6 border border-sage" />
        <p className="mt-3 text-sm text-off-white/90">{practice.phone}</p>
        <div className="mt-5 flex flex-wrap gap-x-5 gap-y-2 text-sm">
          <a href={`mailto:${practice.email}`} className="break-all underline underline-offset-4">{practice.email}</a>
          <a href={practice.instagram} target="_blank" rel="noopener noreferrer" className="underline underline-offset-4">Instagram</a>
        </div>
      </div>
    </div>
  </section>
);

export default ContactSection;
