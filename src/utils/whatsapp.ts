import { CONTACT_INFO } from '../constants';

// api.whatsapp.com/send preserva acentos e emojis do texto; o wa.me às vezes os troca.
export const whatsappLink = (message = 'Olá! Gostaria de agendar uma avaliação com a Dra. Nicole.'): string =>
  `https://api.whatsapp.com/send?phone=${CONTACT_INFO.phone}&text=${encodeURIComponent(message)}`;

export const treatmentMessage = (treatment: string): string =>
  `Olá! Gostaria de saber mais sobre ${treatment} com a Dra. Nicole.`;
