import { Facebook, Instagram } from 'lucide-react';
import logo from '../../assets/logo-nb.png';
import { CLINIC_INFO, CONTACT_INFO } from '../../constants';

export const Footer: React.FC = () => (
  <footer className="border-t border-white/10 bg-plum-deep py-14 text-white/60">
    <div className="mx-auto flex max-w-6xl flex-col items-center gap-8 px-5 text-center sm:px-8">
      <img src={logo} alt={`${CLINIC_INFO.name}, harmonização orofacial`} width={462} height={260} className="h-24 w-auto" />
      <div className="flex gap-3">
        <a
          href={CONTACT_INFO.instagram}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Instagram"
          className="rounded-full border border-white/15 p-3 text-gold-bright transition-colors hover:border-gold-bright"
        >
          <Instagram size={18} />
        </a>
        <a
          href={CONTACT_INFO.facebook}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Facebook"
          className="rounded-full border border-white/15 p-3 text-gold-bright transition-colors hover:border-gold-bright"
        >
          <Facebook size={18} />
        </a>
      </div>
      <div className="space-y-1 text-sm">
        <p>
          {CONTACT_INFO.address.street}, {CONTACT_INFO.address.neighborhood}, {CONTACT_INFO.address.city}
        </p>
        <p>{CLINIC_INFO.cro}</p>
        <p>
          © {new Date().getFullYear()} {CLINIC_INFO.name}
        </p>
      </div>
    </div>
  </footer>
);
