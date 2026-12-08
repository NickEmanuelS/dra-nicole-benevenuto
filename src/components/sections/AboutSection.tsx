import monogram from '../../assets/logo-nb-monograma.png';

export const About: React.FC = () => (
  <section id="sobre" aria-labelledby="sobre-titulo" className="bg-white py-20 md:py-28">
    <div className="mx-auto grid max-w-6xl gap-12 px-5 sm:px-8 md:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] md:gap-16">
      <div>
        <h2 id="sobre-titulo" className="text-4xl font-semibold text-plum sm:text-5xl">
          Sobre a Dra. Nicole
        </h2>
        <img src={monogram} alt="" width={244} height={168} className="mt-8 hidden h-24 w-auto md:block" />
      </div>
      <div>
        <p className="font-serif text-2xl font-medium leading-snug text-plum sm:text-3xl">
          Valorizo a autenticidade, a empatia e a evolução constante. Carrego comigo o desejo genuíno de cuidar,
          acolher e transmitir confiança.
        </p>
        <div className="mt-8 max-w-prose space-y-5 text-lg leading-relaxed text-ink-soft">
          <p>
            Dedico meu trabalho a cuidar da saúde e da estética com excelência, unindo conhecimento, técnica e atenção
            às necessidades de cada pessoa. Meu compromisso é oferecer resultados de qualidade, que promovam
            bem-estar e autoestima.
          </p>
          <p>
            Prezo pelo equilíbrio, pelas boas relações e por fazer sempre o meu melhor, não apenas no trabalho, mas em
            tudo o que me proponho a viver.
          </p>
        </div>
      </div>
    </div>
  </section>
);
