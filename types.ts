import { LucideIcon } from 'lucide-react';

export interface ServiceItem {
  title: string;
  icon: LucideIcon;
  description: string;
}

export interface ReviewItem {
  name: string;
  rating: number;
  text: string;
}

export interface FeatureItem {
  title: string;
  description: string;
  icon: LucideIcon;
}