import { Menu, X } from "lucide-react";
import { useState } from "react";
import { practice } from "@/lib/practice";

const navigation = [
  { id: "sobre", label: "Sobre" },
  { id: "transtorno-bipolar", label: "Transtorno bipolar" },
  { id: "metodologia", label: "Abordagem TCC" },
  { id: "atendimento", label: "Atendimento on-line" },
  { id: "contato", label: "Contato" },
];

const Header = ({ onHome = true }: { onHome?: boolean }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const menuIcon = isMenuOpen ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />;

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-cream/95 backdrop-blur-sm">
      <div className="section-container flex min-h-20 flex-wrap items-center justify-between gap-x-4">
        <a
          href={onHome ? "#inicio" : "/"}
          className="flex flex-col py-3"
          onClick={() => setIsMenuOpen(false)}
        >
          <span className="font-heading text-2xl font-semibold text-mocha">{practice.name}</span>
          <span className="text-xs font-semibold text-mocha-light">Psicóloga · {practice.registration}</span>
        </a>

        <button
          type="button"
          className="rounded-lg p-3 text-mocha lg:hidden"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          aria-label={isMenuOpen ? "Fechar menu" : "Abrir menu"}
          aria-controls="navegacao"
          aria-expanded={isMenuOpen}
        >
          {menuIcon}
        </button>

        <nav
          id="navegacao"
          aria-label="Menu principal"
          className={`${isMenuOpen ? "flex" : "hidden"} w-full flex-col gap-1 pb-3 lg:flex lg:w-auto lg:flex-row lg:gap-6 lg:pb-0`}
        >
          {navigation.map(({ id, label }) => (
            <a
              key={id}
              href={`${onHome ? "" : "/"}#${id}`}
              onClick={() => setIsMenuOpen(false)}
              className="py-3 text-sm font-semibold text-mocha-light hover:text-mocha hover:underline"
            >
              {label}
            </a>
          ))}
        </nav>
      </div>
    </header>
  );
};

export default Header;
