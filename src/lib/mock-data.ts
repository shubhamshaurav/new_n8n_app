import type { User, Module, Subscription, Plan, ActivityEvent, SavedResult } from '@/lib/types';

export const mockUsers: User[] = [
  {
    id: 'usr_1',
    fullName: 'Alice Johnson',
    email: 'alice.j@example.com',
    phone: '123-456-7890',
    companyName: 'Innovate Inc.',
    companyWebsite: 'innovate.com',
    onboardingCompleted: true,
    role: 'user',
    subscriptionStatus: 'active',
    subscriptionPlan: 'monthly',
    subscriptionEndDate: '2023-11-26T10:30:00Z',
    avatar: 'https://picsum.photos/seed/avatar1/100/100',
    status: 'active',
  },
  {
    id: 'usr_2',
    fullName: 'Bob Smith',
    email: 'bob.s@example.com',
    phone: '234-567-8901',
    companyName: 'Solutions Co.',
    companyWebsite: 'solutions.co',
    onboardingCompleted: true,
    role: 'user',
    subscriptionStatus: 'trialing',
    subscriptionPlan: 'trial',
    subscriptionEndDate: '2023-11-02T11:00:00Z',
    avatar: 'https://picsum.photos/seed/avatar2/100/100',
    status: 'active',
  },
  {
    id: 'usr_3',
    fullName: 'Charlie Brown',
    email: 'charlie.b@example.com',
    phone: '345-678-9012',
    companyName: 'BizWorks',
    companyWebsite: 'bizworks.io',
    onboardingCompleted: true,
    role: 'user',
    subscriptionStatus: 'expired',
    subscriptionPlan: 'yearly',
    subscriptionEndDate: '2023-10-15T09:00:00Z',
    avatar: 'https://picsum.photos/seed/avatar3/100/100',
    status: 'active',
  },
  {
    id: 'adm_1',
    fullName: 'Admin User',
    email: 'admin@saasforge.com',
    phone: '999-999-9999',
    companyName: 'SaaSForge',
    companyWebsite: 'saasforge.dev',
    onboardingCompleted: true,
    role: 'admin',
    subscriptionStatus: 'active',
    subscriptionPlan: null,
    subscriptionEndDate: null,
    avatar: 'https://picsum.photos/seed/admin/100/100',
    status: 'active',
  },
  {
    id: 'usr_4',
    fullName: 'Diana Prince',
    email: 'diana.p@example.com',
    phone: '456-789-0123',
    companyName: 'Synergize LLC',
    companyWebsite: 'synergize.com',
    onboardingCompleted: true,
    role: 'user',
    subscriptionStatus: 'cancelled',
    subscriptionPlan: 'monthly',
    subscriptionEndDate: '2023-08-01T14:20:00Z',
    avatar: 'https://picsum.photos/seed/avatar4/100/100',
    status: 'suspended',
  },
  {
    id: 'usr_5',
    fullName: '',
    email: 'new@user.com',
    phone: '',
    companyName: '',
    companyWebsite: '',
    onboardingCompleted: false,
    role: 'user',
    subscriptionStatus: 'trialing',
    subscriptionPlan: 'trial',
    subscriptionEndDate: '2023-11-02T12:00:00Z',
    avatar: 'https://picsum.photos/seed/avatar5/100/100',
    status: 'active',
  },
];

export const mockModules: Module[] = [
  {
    id: 'onboarding',
    name: 'Onboarding',
    icon: 'ClipboardEdit',
    type: 'onboarding',
    code: '',
    n8nWebhookUrl: 'https://n8n.example.com/webhook/onboarding',
    inputSchema: JSON.stringify([
      { "name": "fullName", "label": "Full Name", "type": "string" },
      { "name": "phone", "label": "Phone Number", "type": "string" },
      { "name": "companyName", "label": "Company Name", "type": "string" },
      { "name": "companyWebsite", "label": "Company Website", "type": "string" }
    ]),
    outputSchema: '{}',
    createdAt: '2023-01-15T09:00:00Z',
    order: -1, // Ensures it appears first if ever listed
  },
  {
    id: 'mod_1',
    name: 'User Lookup',
    icon: 'Search',
    type: 'form',
    code: '',
    n8nWebhookUrl: 'https://n8n.example.com/webhook/user-lookup',
    inputSchema: JSON.stringify({
      email: { type: 'email', label: 'User Email', required: true },
    }),
    outputSchema: JSON.stringify({
      name: { type: 'text', label: 'Full Name' },
      company: { type: 'text', label: 'Company Name' },
    }),
    createdAt: '2023-01-20T10:00:00Z',
    order: 1,
  },
  {
    id: 'mod_2',
    name: 'Company News',
    icon: 'Newspaper',
    type: 'display',
    code: '',
    n8nWebhookUrl: 'https://n8n.example.com/webhook/company-news',
    inputSchema: '{}',
    outputSchema: JSON.stringify({
      title: { type: 'heading' },
      content: { type: 'paragraph' },
      publishedDate: { type: 'date', label: 'Published' },
    }),
    createdAt: '2023-01-22T15:00:00Z',
    order: 2,
  },
  {
    id: 'mod_3',
    name: 'API Trigger',
    icon: 'Zap',
    type: 'api',
    code: '',
    n8nWebhookUrl: 'https://n8n.example.com/webhook/api-trigger',
    inputSchema: JSON.stringify({
      action: { type: 'text', label: 'Action Name', required: true, placeholder: "e.g., update-crm-status" },
      payload: { type: 'textarea', label: 'JSON Payload', placeholder: '{\n  "customerId": "cust_12345",\n  "newStatus": "Qualified Lead"\n}'},
    }),
    outputSchema: JSON.stringify({
      status: { type: 'badge' },
      message: { type: 'text' },
    }),
    createdAt: '2023-02-01T12:00:00Z',
    order: 3,
  },
  {
    id: 'mod_4',
    name: 'Welcome Guide',
    icon: 'BookOpen',
    type: 'html',
    code: '<h2>Welcome to SaaSForge!</h2><p>This is a custom HTML module. You can embed any content here, like guides, videos, or dashboards.</p><button class="bg-primary text-primary-foreground p-2 rounded-md">Get Started</button>',
    n8nWebhookUrl: '',
    inputSchema: '{}',
    outputSchema: '{}',
    createdAt: '2023-02-05T09:30:00Z',
    order: 0,
  },
  {
    id: 'mod_5',
    name: 'User Data Table',
    icon: 'Table',
    type: 'table',
    code: '',
    n8nWebhookUrl: 'https://n8n.example.com/webhook/user-data',
    inputSchema: JSON.stringify({
      status: { type: 'select', label: 'User Status', options: ['all', 'active', 'suspended'] },
    }),
    outputSchema: JSON.stringify({
      id: { type: 'text', label: 'User ID' },
      fullName: { type: 'text', label: 'Full Name' },
      email: { type: 'email', label: 'Email' },
      status: { type: 'badge', label: 'Status' },
    }),
    createdAt: '2023-03-10T14:00:00Z',
    order: 4,
  },
];

const findUser = (id: string) => {
    const user = mockUsers.find(u => u.id === id);
    if (!user) {
        // Return a default/fallback user object to prevent crashes
        return { id: 'usr_not_found', fullName: 'Unknown User', email: 'not@found.com', avatar: '' };
    }
    return { id: user.id, fullName: user.fullName, email: user.email, avatar: user.avatar };
}

export const mockSubscriptions: Subscription[] = [
    { id: 'sub_1', user: findUser('usr_1'), plan: 'monthly', status: 'active', lastPaymentDate: '2023-09-26', amount: 29.99 },
    { id: 'sub_2', user: findUser('usr_2'), plan: 'trial', status: 'trialing', lastPaymentDate: '', amount: 0 },
    { id: 'sub_3', user: findUser('usr_3'), plan: 'yearly', status: 'expired', lastPaymentDate: '2022-10-15', amount: 299.99 },
    { id: 'sub_4', user: findUser('usr_4'), plan: 'monthly', status: 'cancelled', lastPaymentDate: '2023-07-01', amount: 29.99 },
];

export const mockPlans: Plan[] = [
    {
        id: 'plan_trial',
        name: '7-day trial',
        price: 'Free',
        description: 'Explore all features for 7 days.',
        features: ['All modules access', 'Unlimited n8n calls', 'Community support'],
        popular: false,
    },
    {
        id: 'plan_monthly',
        name: 'Monthly',
        price: '$29',
        pricePeriod: '/month',
        description: 'Perfect for individuals and small teams.',
        features: ['All modules access', 'Unlimited n8an calls', 'Email support'],
        popular: false,
    },
    {
        id: 'plan_yearly',
        name: 'Yearly',
        price: '$299',
        pricePeriod: '/year',
        description: 'Save money with an annual subscription.',
        features: ['All modules access', 'Unlimited n8n calls', 'Priority support', '2 months free'],
        popular: true,
    }
];

export const mockActivity: ActivityEvent[] = [
  {
    id: 'act_1',
    user: { fullName: 'Alice Johnson', avatar: 'https://picsum.photos/seed/avatar1/100/100' },
    action: 'subscribed to',
    target: 'Monthly Plan',
    createdAt: new Date(Date.now() - 1000 * 60 * 5).toISOString(), // 5 minutes ago
  },
  {
    id: 'act_2',
    user: { fullName: 'Bob Smith', avatar: 'https://picsum.photos/seed/avatar2/100/100' },
    action: 'ran module',
    target: 'User Lookup',
    createdAt: new Date(Date.now() - 1000 * 60 * 22).toISOString(), // 22 minutes ago
  },
  {
    id: 'act_3',
    user: { fullName: 'Admin User', avatar: 'https://picsum.photos/seed/admin/100/100' },
    action: 'created module',
    target: 'Welcome Guide',
    createdAt: new Date(Date.now() - 1000 * 60 * 60).toISOString(), // 1 hour ago
  },
  {
    id: 'act_4',
    user: { fullName: 'Diana Prince', avatar: 'https://picsum.photos/seed/avatar4/100/100' },
    action: 'was suspended',
    target: '',
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 3).toISOString(), // 3 hours ago
  },
    {
    id: 'act_5',
    user: { fullName: 'Charlie Brown', avatar: 'https://picsum.photos/seed/avatar3/100/100' },
    action: 'ran module',
    target: 'API Trigger',
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 8).toISOString(), // 8 hours ago
  }
];

export const mockSavedResults: SavedResult[] = [
  {
    id: 'res_1',
    userId: 'usr_1',
    moduleId: 'mod_1',
    moduleName: 'User Lookup',
    savedAt: new Date(Date.now() - 1000 * 60 * 60 * 2).toISOString(), // 2 hours ago
    data: {
      name: 'Test User 1',
      company: 'Alpha Corp',
    },
  },
  {
    id: 'res_2',
    userId: 'usr_1',
    moduleId: 'mod_3',
    moduleName: 'API Trigger',
    savedAt: new Date(Date.now() - 1000 * 60 * 60 * 25).toISOString(), // 25 hours ago
    data: {
      status: 'Success',
      message: 'Workflow "Update CRM" executed successfully.',
    },
  },
  {
    id: 'res_3',
    userId: 'usr_1',
    moduleId: 'mod_1',
    moduleName: 'User Lookup',
    savedAt: new Date(Date.now() - 1000 * 60 * 60 * 72).toISOString(), // 3 days ago
    data: {
      name: 'Test User 2',
      company: 'Beta LLC',
    },
  },
];
