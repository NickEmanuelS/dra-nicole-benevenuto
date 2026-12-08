import { TREATMENT_GROUPS } from '../../constants';
import { treatmentMessage, whatsappLink } from '../../utils/whatsapp';

export const ServicesSection: React.FC = () => (
  <section id="tratamentos" aria-labelledby="tratamentos-titulo" className="bg-pearl py-20 md:py-28">
    <div className="mx-auto max-w-6xl px-5 sm:px-8">
      <div className="max-w-2xl">
        <h2 id="tratamentos-titulo" className="text-4xl font-semibold text-plum sm:text-5xl">
          Tratamentos
        </h2>
        <p className="mt-4 text-lg leading-relaxed text-ink-soft">
          Cada tratamento começa com uma avaliação: conversamos sobre o que você quer mudar e o que faz sentido para
          o seu rosto.
        </p>
      </div>

      <div className="mt-14 space-y-16 md:mt-20 md:space-y-24">
        {TREATMENT_GROUPS.map((group) => (
          <div key={group.id} className="grid gap-8 md:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] md:gap-16">
            <div>
              <h3 className="text-3xl font-semibold text-gold-dark sm:text-4xl">{group.title}</h3>
              <p className="mt-3 max-w-xs leading-relaxed text-ink-soft">{group.intro}</p>
            </div>
            <ul className="divide-y divide-line border-y border-line">
              {group.treatments.map((treatment) => (
                <li key={treatment.name} className="py-7">
                  <h4 className="font-serif text-2xl font-semibold leading-snug text-plum sm:text-[1.7rem]">
                    {treatment.name}
                  </h4>
                  <p className="mt-1 text-sm font-semibold text-gold">{treatment.summary}</p>
                  <p className="mt-3 max-w-prose leading-relaxed text-ink">{treatment.description}</p>
                  <a
                    href={whatsappLink(treatmentMessage(treatment.name))}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-4 inline-block text-sm font-semibold text-plum underline decoration-gold/50 underline-offset-4 transition-colors hover:decoration-gold"
                  >
                    Perguntar pelo WhatsApp
                  </a>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  </section>
);
