import type { icons } from 'lucide-react';

export type User = {
  id: string;
  fullName: string;
  email: string;
  phone: string;
  companyName: string;
  companyWebsite: string;
  onboardingCompleted: boolean;
  role: 'admin' | 'user';
  subscriptionStatus: 'active' | 'trialing' | 'expired' | 'cancelled' | 'payment_failed';
  subscriptionPlan: 'monthly' | 'yearly' | 'trial' | null;
  subscriptionEndDate: string | null;
  createdAt: string;
  lastLogin: string;
  avatar: string;
  status: 'active' | 'suspended';
};

export type Module = {
  id: string;
  name: string;
  icon: keyof typeof icons;
  type: 'form' | 'display' | 'api' | 'html';
  code: string; // For 'html' type
  n8nWebhookUrl?: string;
  inputSchema: string; // JSON string for form generation
  outputSchema: string; // JSON string for display formatting
  createdAt: string;
  order: number;
};

export type Subscription = {
  id:string;
  user: Pick<User, 'id' | 'fullName' | 'email' | 'avatar'>;
  plan: 'monthly' | 'yearly' | 'trial';
  status: 'active' | 'trialing' | 'expired' | 'cancelled' | 'payment_failed';
  startDate: string;
  endDate: string | null;
  lastPaymentDate: string;
  amount: number;
};

export type Plan = {
  id: string;
  name: string;
  price: string;
  pricePeriod?: string;
  description: string;
  features: string[];
  popular: boolean;
};

export type ActivityEvent = {
  id: string;
  user: Pick<User, 'fullName' | 'avatar'>;
  action: string;
  target: string;
  createdAt: string;
};

export type SavedResult = {
  id: string;
  userId: string;
  moduleId: string;
  moduleName: string;
  savedAt: string;
  data: Record<string, any>;
};
