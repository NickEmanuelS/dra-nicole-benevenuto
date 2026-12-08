import { MessageCircle } from 'lucide-react';
import monogram from '../../assets/logo-nb-monograma.png';
import { CLINIC_INFO } from '../../constants';
import { whatsappLink } from '../../utils/whatsapp';

const LINKS = [
  { href: '#tratamentos', label: 'Tratamentos' },
  { href: '#sobre', label: 'Sobre' },
  { href: '#contato', label: 'Contato' },
];

export const Header: React.FC = () => (
  <header className="sticky top-0 z-40 border-b border-white/10 bg-plum/95 backdrop-blur">
    <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-5 sm:h-20 sm:px-8">
      <a href="#inicio" className="flex min-w-0 items-center gap-3">
        <img src={monogram} alt="" width={244} height={168} className="h-8 w-auto sm:h-10" />
        <span className="truncate font-serif text-xl font-semibold text-gold-bright sm:text-2xl">
          {CLINIC_INFO.name}
        </span>
      </a>
      <nav aria-label="Seções" className="hidden items-center gap-8 md:flex">
        {LINKS.map((link) => (
          <a
            key={link.href}
            href={link.href}
            className="text-sm font-medium text-white/75 transition-colors hover:text-white"
          >
            {link.label}
          </a>
        ))}
      </nav>
      <a
        href={whatsappLink()}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Agendar pelo WhatsApp"
        className="inline-flex shrink-0 items-center gap-2 rounded-full border border-gold-bright/60 p-2.5 text-sm font-semibold text-gold-bright transition-colors hover:bg-gold-bright hover:text-plum sm:px-4 sm:py-2"
      >
        <MessageCircle size={16} aria-hidden="true" />
        <span className="hidden sm:inline">Agendar</span>
      </a>
    </div>
  </header>
);
