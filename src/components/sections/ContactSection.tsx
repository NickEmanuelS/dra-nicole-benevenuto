import { Clock, Instagram, MapPin, MessageCircle } from 'lucide-react';
import { CONTACT_INFO } from '../../constants';
import { whatsappLink } from '../../utils/whatsapp';

export const ContactSection: React.FC = () => (
  <section id="contato" aria-labelledby="contato-titulo" className="bg-plum py-20 text-white md:py-28">
    <div className="mx-auto grid max-w-6xl items-end gap-12 px-5 sm:px-8 md:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)]">
      <div>
        <h2 id="contato-titulo" className="text-4xl font-semibold text-gold-bright sm:text-6xl">
          Agende sua avaliação
        </h2>
        <p className="mt-5 max-w-md text-lg leading-relaxed text-white/80">
          O agendamento é pelo WhatsApp. Conte o que você gostaria de tratar e a Dra. Nicole responde com os horários
          disponíveis.
        </p>
        <a
          href={whatsappLink()}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-10 inline-flex items-center gap-3 rounded-full bg-gold-bright px-8 py-4 text-lg font-semibold text-plum transition-colors hover:bg-gold-pale"
        >
          <MessageCircle size={22} aria-hidden="true" />
          {CONTACT_INFO.formattedPhone}
        </a>
      </div>
      <dl className="space-y-6 border-t border-white/15 pt-8 md:border-l md:border-t-0 md:pl-10 md:pt-0">
        <div className="flex gap-4">
          <dt>
            <Clock size={20} className="mt-0.5 text-gold-bright" aria-label="Horário" />
          </dt>
          <dd className="text-white/85">{CONTACT_INFO.workingHours}</dd>
        </div>
        <div className="flex gap-4">
          <dt>
            <MapPin size={20} className="mt-0.5 text-gold-bright" aria-label="Endereço" />
          </dt>
          <dd className="text-white/85">
            <address className="not-italic leading-relaxed">
              {CONTACT_INFO.address.street}
              <br />
              {CONTACT_INFO.address.neighborhood}, {CONTACT_INFO.address.city}
              <br />
              CEP {CONTACT_INFO.address.postalCode}
            </address>
            <a
              href={CONTACT_INFO.address.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-2 inline-block text-sm font-semibold text-gold-bright underline decoration-gold-bright/40 underline-offset-4 hover:decoration-gold-bright"
            >
              Abrir no mapa
            </a>
          </dd>
        </div>
        <div className="flex gap-4">
          <dt>
            <Instagram size={20} className="mt-0.5 text-gold-bright" aria-label="Instagram" />
          </dt>
          <dd>
            <a
              href={CONTACT_INFO.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="text-white/85 underline decoration-white/30 underline-offset-4 hover:text-white"
            >
              {CONTACT_INFO.instagramHandle}
            </a>
          </dd>
        </div>
      </dl>
    </div>
  </section>
);
