import { TESTIMONIALS } from '../../constants';

export const TestimonialsSection: React.FC = () => (
  <section aria-labelledby="depoimentos-titulo" className="bg-pearl py-20 md:py-28">
    <div className="mx-auto max-w-6xl px-5 sm:px-8">
      <h2 id="depoimentos-titulo" className="text-4xl font-semibold text-plum sm:text-5xl">
        Quem já passou por aqui
      </h2>
      <ul className="mt-12 grid gap-10 md:grid-cols-2 md:gap-16">
        {TESTIMONIALS.map((testimonial) => (
          <li key={testimonial.name}>
            <figure className="border-l-2 border-gold-bright pl-6">
              <blockquote className="font-serif text-2xl italic leading-snug text-ink">
                “{testimonial.text}”
              </blockquote>
              <figcaption className="mt-5 text-sm font-semibold text-ink-soft">{testimonial.name}</figcaption>
            </figure>
          </li>
        ))}
      </ul>
    </div>
  </section>
);
