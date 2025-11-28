import { LucideIcon } from 'lucide-react';

export interface FinancialMetric {
  label: string;
  value: string;
  growth: string;
  trend: 'up' | 'down' | 'neutral';
  description?: string;
}

export interface ProductInfo {
  name: string;
  target: string;
  features: string[];
  icon: LucideIcon;
  color: string;
}

export interface ChartDataPoint {
  name: string;
  value: number;
  category?: string;
}

export interface NavItem {
  id: string;
  label: string;
}