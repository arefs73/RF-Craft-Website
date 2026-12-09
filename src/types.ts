export type Language = 'fa' | 'en';

export interface ServiceItem {
  id: string;
  titleEn: string;
  titleFa: string;
  descEn: string;
  descFa: string;
  iconName: string;
  featuresEn: string[];
  featuresFa: string[];
  imageUrl: string;
  estimatedPriceRangeFa: string;
  estimatedPriceRangeEn: string;
}

export interface PortfolioItem {
  id: string;
  titleEn: string;
  titleFa: string;
  category: 'all' | 'renovation' | 'tile' | 'stone' | 'flooring' | 'ceiling';
  beforeImage: string;
  afterImage: string;
  descriptionEn: string;
  descriptionFa: string;
  durationEn: string;
  durationFa: string;
  locationEn: string;
  locationFa: string;
}

export interface Testimonial {
  id: string;
  nameEn: string;
  nameFa: string;
  roleEn: string;
  roleFa: string;
  commentEn: string;
  commentFa: string;
  rating: number;
  projectTypeEn: string;
  projectTypeFa: string;
  avatarUrl: string;
}

export interface QuoteFormData {
  name: string;
  phone: string;
  serviceId: string;
  areaSize: string;
  message: string;
  preferredDate?: string;
}
