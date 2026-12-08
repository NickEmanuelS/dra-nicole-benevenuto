import type { ContactInfo, Testimonial, TreatmentGroup } from '../types';

export const CLINIC_INFO = {
  name: 'Dra. Nicole Benevenuto',
  specialty: 'Harmonização orofacial',
  cro: 'CRO-MG 69649',
};

export const CONTACT_INFO: ContactInfo = {
  phone: '5531972218396',
  formattedPhone: '(31) 97221-8396',
  workingHours: 'Segunda a sexta, das 8h às 18h',
  address: {
    street: 'Rua dos Timbiras, 1936, sala 307',
    neighborhood: 'Lourdes',
    city: 'Belo Horizonte, MG',
    postalCode: '30140-061',
    mapsUrl:
      'https://www.google.com/maps/search/?api=1&query=' +
      encodeURIComponent('Rua dos Timbiras, 1936, Lourdes, Belo Horizonte - MG, 30140-061'),
  },
  instagram: 'https://www.instagram.com/dranicolebenevenuto_',
  instagramHandle: '@dranicolebenevenuto_',
  facebook: 'https://facebook.com/nicole.benevenuto.37',
};

export const TREATMENT_GROUPS: TreatmentGroup[] = [
  {
    id: 'rosto',
    title: 'Rosto',
    intro: 'Harmonização orofacial planejada para o seu rosto, com resultado natural e respeito aos seus traços.',
    treatments: [
      {
        name: 'Toxina botulínica (botox)',
        summary: 'Linhas de expressão',
        description:
          'Aplicada em pontos específicos, relaxa os músculos que formam as linhas de expressão da testa, entre as sobrancelhas e ao redor dos olhos. O efeito aparece em alguns dias e dura, em média, de 4 a 6 meses.',
      },
      {
        name: 'Preenchimento com ácido hialurônico',
        summary: 'Volume, contorno e lábios',
        description:
          'O ácido hialurônico é uma substância que o próprio corpo produz. Aplicado em pontos planejados, repõe o volume perdido, define contornos como lábios, queixo e mandíbula e suaviza sulcos. O organismo o absorve aos poucos, ao longo dos meses.',
      },
      {
        name: 'Bioestimulador de colágeno',
        summary: 'Firmeza e flacidez',
        description:
          'Substâncias como o ácido poli-L-láctico e a hidroxiapatita de cálcio estimulam a própria pele a produzir colágeno novo. A melhora da firmeza e da flacidez é gradual e aparece nas semanas e meses seguintes.',
      },
      {
        name: 'Ultrassom microfocado',
        summary: 'Sustentação sem cortes',
        description:
          'Feixes de ultrassom concentrados aquecem as camadas profundas da pele e de sustentação do rosto, sem cortes nem agulhas. O calor estimula a produção de colágeno, e o efeito de sustentação aparece ao longo dos meses seguintes.',
      },
    ],
  },
  {
    id: 'pele',
    title: 'Pele',
    intro: 'Tratamentos para a qualidade da pele: textura, manchas, poros e viço.',
    treatments: [
      {
        name: 'Microagulhamento',
        summary: 'Textura, poros e cicatrizes de acne',
        description:
          'Um aparelho com microagulhas abre pequenos canais na pele. Eles estimulam a produção de colágeno e ajudam a absorção dos ativos aplicados em seguida. Indicado para textura, poros dilatados, cicatrizes de acne e manchas.',
      },
      {
        name: 'Peeling',
        summary: 'Renovação, manchas e viço',
        description:
          'Aplicação de ácidos que renovam as camadas mais superficiais da pele. O tipo e a concentração são escolhidos para cada pele e cada objetivo: manchas, textura, oleosidade ou falta de viço.',
      },
      {
        name: 'Leaf coreano',
        summary: 'Mais absorção dos ativos na pele',
        description:
          'Plataforma profissional de origem coreana que combina plasma de fusão, eletroporação e microcorrentes. Juntas, as três tecnologias aumentam a penetração dos ativos aplicados na pele, como os de hidratação, clareamento e rejuvenescimento.',
      },
    ],
  },
];

export const TESTIMONIALS: Testimonial[] = [
  {
    name: 'Rosilene Silva',
    text: 'Atendimento humanizado e resultados surpreendentes. Super recomendo!',
  },
  {
    name: 'Yasmin Costa',
    text: 'A Dra. Nicole é muito atenciosa e cuidadosa. Me senti muito segura.',
  },
];
