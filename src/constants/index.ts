import type { ContactInfo, Testimonial, TreatmentGroup } from '../types';

export const CLINIC_INFO = {
  name: 'Dra. Nicole Benevenuto',
  specialty: 'Harmonização orofacial e odontologia estética',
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
  instagram: 'https://www.instagram.com/dra.nicolebenevenuto',
  instagramHandle: '@dra.nicolebenevenuto',
  facebook: 'https://facebook.com/nicole.benevenuto.37',
};

export const TREATMENT_GROUPS: TreatmentGroup[] = [
  {
    id: 'rosto-e-pele',
    title: 'Rosto e pele',
    intro: 'Harmonização orofacial e tratamentos de pele, com resultado natural e respeito aos seus traços.',
    treatments: [
      {
        name: 'Toxina botulínica e preenchimento com ácido hialurônico',
        summary: 'Linhas de expressão, volume e contorno',
        description:
          'A toxina botulínica suaviza rugas e linhas de expressão ao relaxar os músculos da face, deixando o rosto mais leve. O preenchimento com ácido hialurônico repõe volume, define contornos e corrige assimetrias.',
      },
      {
        name: 'Exovera Phyto Plus',
        summary: 'Regeneração celular e renovação da pele',
        description:
          'Exossomos vegetais enriquecidos com PDRN, peptídeos e ativos bioativos. Estimulam a regeneração celular e melhoram a firmeza e a luminosidade da pele.',
      },
      {
        name: 'Bèlla B',
        summary: 'Rejuvenescimento e clareamento da pele',
        description:
          'Combina PDRN, peptídeos e clareadores de alta performance para deixar a pele mais uniforme, viçosa e clara.',
      },
    ],
  },
  {
    id: 'sorriso',
    title: 'Sorriso',
    intro: 'Odontologia estética para um sorriso saudável, claro e com forma harmoniosa.',
    treatments: [
      {
        name: 'Clareamento dental',
        summary: 'No consultório ou com moldeira em casa',
        description:
          'Remove manchas e deixa os dentes mais brancos sem desgastar a estrutura dental. Pode ser feito no consultório ou em casa, com moldeiras personalizadas e acompanhamento profissional.',
      },
      {
        name: 'Facetas de resina',
        summary: 'Forma, cor e alinhamento em poucas sessões',
        description:
          'Aplicadas diretamente sobre o dente, corrigem pequenas fraturas, desalinhamentos leves e espaços entre os dentes, com resultado imediato e natural.',
      },
      {
        name: 'Limpeza',
        summary: 'Prevenção e saúde da gengiva',
        description:
          'Remove placa, tártaro e manchas, prevenindo cáries, mau hálito e inflamações na gengiva.',
      },
    ],
  },
];

export const TESTIMONIALS: Testimonial[] = [
  {
    name: 'Jorge Fernando',
    text: 'Profissional excepcional! Meu sorriso ficou incrível após o clareamento.',
  },
  {
    name: 'Rosilene Silva',
    text: 'Atendimento humanizado e resultados surpreendentes. Super recomendo!',
  },
  {
    name: 'Yasmin Costa',
    text: 'A Dra. Nicole é muito atenciosa e cuidadosa. Me senti muito segura.',
  },
];
