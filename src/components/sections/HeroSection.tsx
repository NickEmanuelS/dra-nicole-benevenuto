import { MessageCircle } from 'lucide-react';
import { CLINIC_INFO } from '../../constants';
import { whatsappLink } from '../../utils/whatsapp';

export const HeroSection: React.FC = () => (
  <section id="inicio" className="relative overflow-hidden bg-plum text-white">
    {/* Brilho dourado discreto atrás do retrato. */}
    <div
      aria-hidden="true"
      className="pointer-events-none absolute -right-40 top-10 h-[36rem] w-[36rem] rounded-full bg-gold-bright/10 blur-3xl"
    />
    <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-5 pb-20 pt-12 sm:px-8 md:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)] md:pb-28 md:pt-20">
      <div className="surgir">
        <p className="text-base text-gold-bright sm:text-lg">{CLINIC_INFO.specialty}</p>
        <h1 className="text-foil mt-4 pb-2 text-6xl font-semibold leading-[0.95] sm:text-7xl lg:text-8xl">
          Nicole
          <br />
          Benevenuto
        </h1>
        <p className="mt-8 max-w-md text-lg leading-relaxed text-white/80">
          Cuidado com o seu rosto e o seu sorriso, com técnica, escuta e resultados naturais. Atendimento em Lourdes, Belo Horizonte.
        </p>
        <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-6">
          <a
            href={whatsappLink()}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 rounded-full bg-gold-bright px-7 py-4 text-base font-semibold text-plum transition-colors hover:bg-gold-pale"
          >
            <MessageCircle size={20} aria-hidden="true" />
            Agendar avaliação pelo WhatsApp
          </a>
          <a
            href="#tratamentos"
            className="inline-flex items-center justify-center px-2 py-3 text-base font-semibold text-white/85 underline decoration-gold-bright/60 underline-offset-8 transition-colors hover:text-white"
          >
            Conhecer os tratamentos
          </a>
        </div>
        <p className="mt-10 text-sm text-white/50">Dentista, {CLINIC_INFO.cro}</p>
      </div>

      <figure className="surgir-depois relative mx-auto w-full max-w-sm">
        {/* Arco dourado deslocado: o mesmo traço fino da logo. */}
        <div aria-hidden="true" className="absolute -inset-3 translate-x-4 translate-y-4 rounded-t-full border border-b-0 border-gold-bright/50 [mask-image:linear-gradient(to_bottom,black_65%,transparent)]" />
        <img
          src="/me.png"
          alt="Dra. Nicole Benevenuto sorrindo, de blazer preto"
          width={747}
          height={958}
          className="relative aspect-[747/958] w-full rounded-t-full object-cover"
        />
        {/* A base da foto se dissolve no ameixa, sem corte reto. */}
        <div aria-hidden="true" className="absolute inset-x-0 bottom-0 h-1/4 bg-gradient-to-b from-transparent to-plum" />
      </figure>
    </div>
  </section>
);
