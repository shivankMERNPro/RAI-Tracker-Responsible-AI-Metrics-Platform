export type MetricCategory = 'Fairness' | 'Transparency' | 'Safety' | 'Privacy' | 'Accountability' | 'Robustness';
export type MetricStatus = 'active' | 'draft' | 'archived';
export type DataSource = 'API endpoint' | 'Manual upload' | 'Database query' | 'SDK integration';
export type Frequency = 'Real-time' | 'Daily' | 'Weekly' | 'Monthly' | 'On-demand';
export type EscalationPolicy = 'None' | 'Notify manager' | 'Notify compliance team' | 'Block deployment';
export type AISystemType = 'Classification' | 'NLP' | 'Computer Vision' | 'Generative AI' | 'Recommendation';

export interface Threshold {
  min: number;
  target: number;
  unit: string;  // e.g., '%', 'Score (0-1)', 'Count'
}

export interface AlertConfig {
  recipients: string[];          // emails
  conditions: string[];          // e.g., 'Below minimum threshold', ...
  escalationPolicy: EscalationPolicy;
}

export interface Metric {
  id: string;
  name: string;
  category: MetricCategory;
  description?: string;
  aiSystemTypes?: AISystemType[];
  dataSource: DataSource;
  frequency: Frequency;
  threshold: Threshold;
  owner: string;                 // owner name
  alertConfig: AlertConfig;
  status: MetricStatus;
  createdAt: Date;
  updatedAt: Date;
}
