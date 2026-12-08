export interface Treatment {
  /** Nome usado também na mensagem do WhatsApp. */
  name: string;
  summary: string;
  description: string;
}

export interface TreatmentGroup {
  id: string;
  title: string;
  intro: string;
  treatments: Treatment[];
}

export interface Testimonial {
  name: string;
  text: string;
}

export interface ContactInfo {
  /** Só dígitos, com DDI, para o link do WhatsApp. */
  phone: string;
  formattedPhone: string;
  workingHours: string;
  address: {
    street: string;
    neighborhood: string;
    city: string;
    postalCode: string;
    mapsUrl: string;
  };
  instagram: string;
  instagramHandle: string;
  facebook: string;
}
