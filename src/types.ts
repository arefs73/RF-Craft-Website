export type Language = 'nl' | 'en' | 'fa';

export const LANGUAGES: Language[] = ['nl', 'en', 'fa'];

export type Localized = Record<Language, string>;

export interface ServiceItem {
  id: string;
  title: Localized;
  desc: Localized;
  features: Record<Language, string[]>;
  iconName: string;
  imageUrl: string;
  additionalImageUrl?: string;
  imageNote?: Localized;
}

export interface PortfolioItem {
  id: string;
  title: Localized;
  description: Localized;
  showSampleTag?: boolean;
  portrait?: boolean;
  imagePosition?: string;
  beforeImage: string;
  afterImage: string;
}

export interface QuoteFormData {
  name: string;
  phone: string;
  email: string;
  serviceId: string;
  areaSize: string;
  message: string;
  consent: boolean;
}
