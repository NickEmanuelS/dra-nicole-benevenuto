import { MessageCircle } from 'lucide-react';
import { whatsappLink } from '../../utils/whatsapp';

export const FloatingWhatsApp: React.FC = () => (
  <a
    href={whatsappLink()}
    target="_blank"
    rel="noopener noreferrer"
    aria-label="Agendar pelo WhatsApp"
    className="fixed bottom-5 right-5 z-50 rounded-full bg-gold p-4 text-white shadow-lg shadow-plum/30 transition-colors hover:bg-gold-dark"
  >
    <MessageCircle size={26} aria-hidden="true" />
  </a>
);
