'use client';

import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from '@/components/ui/tabs';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useToast } from '@/hooks/use-toast';
import { mockUsers, mockPlans } from '@/lib/mock-data';
import type { User, Plan, Module } from '@/lib/types';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { useState } from 'react';
import { PlusCircle, Trash2 } from 'lucide-react';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import { PlanBuilderForm } from '@/components/admin/plans/plan-builder-form';
import { PlanList } from '@/components/admin/plans/plan-list';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { OnboardingForm } from '@/components/auth/onboarding-form';
import { ModuleBuilder } from '@/components/admin/module-builder';

export default function AdminSettingsPage() {
  const { toast } = useToast();
  const [admins, setAdmins] = useState<User[]>(
    mockUsers.filter((u) => u.role === 'admin')
  );
  const [emailToAdd, setEmailToAdd] = useState('');
  const [plans, setPlans] = useState<Plan[]>(mockPlans);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [paymentGateway, setPaymentGateway] = useState('cashfree');

  const [onboardingModule, setOnboardingModule] = useState<Module>({
    id: 'mod_onboarding',
    name: 'Complete Your Profile',
    icon: 'UserCheck',
    type: 'onboarding',
    code: '',
    n8nWebhookUrl: 'https://n8n.example.com/webhook/onboarding-submit',
    inputSchema: JSON.stringify({
      fullName: { type: 'text', label: 'Full Name', required: true, placeholder: 'John Doe', gridWidth: 1 },
      phone: { type: 'tel', label: 'Phone Number', required: true, placeholder: '(123) 456-7890', gridWidth: 1 },
      companyName: { type: 'text', label: 'Company Name', required: true, placeholder: 'Acme Inc.', gridWidth: 2 },
      companyWebsite: { type: 'url', label: 'Company Website', required: true, placeholder: 'https://acme.com', gridWidth: 2 },
      interests: { type: 'select', label: 'Primary Interest', required: true, options: [
        { label: 'Sales & CRM', value: 'sales' },
        { label: 'Marketing Automation', value: 'marketing' },
        { label: 'Internal Tools', value: 'internal' },
        { label: 'Other', value: 'other' },
      ], gridWidth: 2 },
    }),
    outputSchema: '{}',
    createdAt: '2023-01-15T09:00:00Z',
    order: -1,
  });

  const handleAddAdmin = (e: React.FormEvent) => {
    e.preventDefault();
    const user = mockUsers.find((u) => u.email === emailToAdd);
    if (user) {
      if (user.role !== 'admin') {
        user.role = 'admin'; // In a real app, this would be an API call
        setAdmins([...admins, user]);
        toast({
          title: 'Admin Added',
          description: `${user.fullName} has been granted admin privileges.`,
        });
        setEmailToAdd('');
      } else {
        toast({
          variant: 'destructive',
          title: 'Already an Admin',
          description: `${user.fullName} already has admin privileges.`,
        });
      }
    } else {
      toast({
        variant: 'destructive',
        title: 'User Not Found',
        description: `No user found with the email ${emailToAdd}.`,
      });
    }
  };

  const handleRemoveAdmin = (userId: string) => {
    const user = mockUsers.find((u) => u.id === userId);
    if (user) {
      user.role = 'user'; // API call in real app
      setAdmins(admins.filter((admin) => admin.id !== userId));
      toast({
        title: 'Admin Removed',
        description: `${user.fullName}'s admin privileges have been revoked.`,
      });
    }
  };

  const handleSavePlan = (planData: Plan) => {
    // In a real app, you'd have a unique ID generation strategy
    const newPlan = { ...planData, id: planData.id || `plan_${Date.now()}`};
    const existingIndex = plans.findIndex(p => p.id === newPlan.id);

    if (existingIndex > -1) {
      const updatedPlans = [...plans];
      updatedPlans[existingIndex] = newPlan;
      setPlans(updatedPlans);
      toast({ title: 'Plan Updated', description: `The "${newPlan.name}" plan has been saved.`});
    } else {
      setPlans([...plans, newPlan]);
       toast({ title: 'Plan Created', description: `The "${newPlan.name}" plan has been added.`});
    }
    setIsFormOpen(false);
  }

  const handleDeletePlan = (planId: string) => {
    setPlans(plans.filter((p) => p.id !== planId));
    toast({ title: 'Plan Deleted', description: 'The plan has been removed.' });
  };

  const handleSaveChanges = (section: string) => {
    toast({
        title: 'Settings Saved!',
        description: `Your ${section} settings have been updated.`
    })
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Settings</h1>
        <p className="text-muted-foreground">
          Manage your application&apos;s configuration and integrations.
        </p>
      </div>

      <Tabs defaultValue="integrations" className="w-full">
        <TabsList className="grid w-full grid-cols-5">
          <TabsTrigger value="integrations">Integrations</TabsTrigger>
          <TabsTrigger value="branding">Branding</TabsTrigger>
          <TabsTrigger value="plans">Plans</TabsTrigger>
          <TabsTrigger value="admins">Admin Accounts</TabsTrigger>
          <TabsTrigger value="onboarding">Onboarding</TabsTrigger>
        </TabsList>
        <TabsContent value="integrations">
          <Card>
            <CardHeader>
              <CardTitle>Service Integrations</CardTitle>
              <CardDescription>
                Configure keys for third-party services like payment gateways and webhooks.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
               <div className="space-y-2">
                <Label>Payment Gateway</Label>
                <Select value={paymentGateway} onValueChange={setPaymentGateway}>
                  <SelectTrigger className="w-full md:w-1/3">
                    <SelectValue placeholder="Select a payment gateway" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="cashfree">Cashfree</SelectItem>
                    <SelectItem value="stripe">Stripe</SelectItem>
                    <SelectItem value="razorpay">Razorpay</SelectItem>
                    <SelectItem value="paypal">PayPal</SelectItem>
                    <SelectItem value="braintree">Braintree</SelectItem>
                    <SelectItem value="adyen">Adyen</SelectItem>
                    <SelectItem value="none">None</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              {paymentGateway === 'cashfree' && (
                <div className="p-4 border rounded-lg space-y-4">
                  <h3 className="font-medium">Cashfree Settings</h3>
                  <div className="space-y-2">
                    <Label htmlFor="cashfree-key">Cashfree API Key</Label>
                    <Input id="cashfree-key" type="password" defaultValue="********" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="cashfree-secret">Cashfree API Secret</Label>
                    <Input id="cashfree-secret" type="password" defaultValue="********" />
                  </div>
                </div>
              )}
              {paymentGateway === 'stripe' && (
                <div className="p-4 border rounded-lg space-y-4">
                  <h3 className="font-medium">Stripe Settings</h3>
                  <div className="space-y-2">
                    <Label htmlFor="stripe-key">Stripe Publishable Key</Label>
                    <Input id="stripe-key" type="password" defaultValue="pk_test_..."/>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="stripe-secret">Stripe Secret Key</Label>
                    <Input id="stripe-secret" type="password" defaultValue="sk_test_..." />
                  </div>
                </div>
              )}
              {paymentGateway === 'razorpay' && (
                <div className="p-4 border rounded-lg space-y-4">
                  <h3 className="font-medium">Razorpay Settings</h3>
                  <div className="space-y-2">
                    <Label htmlFor="razorpay-key">Key ID</Label>
                    <Input id="razorpay-key" type="password" defaultValue="rzp_test_..."/>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="razorpay-secret">Key Secret</Label>
                    <Input id="razorpay-secret" type="password" defaultValue="********" />
                  </div>
                </div>
              )}
              {paymentGateway === 'paypal' && (
                <div className="p-4 border rounded-lg space-y-4">
                  <h3 className="font-medium">PayPal Settings</h3>
                  <div className="space-y-2">
                    <Label htmlFor="paypal-client-id">Client ID</Label>
                    <Input id="paypal-client-id" type="password" defaultValue="********" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="paypal-secret">Secret</Label>
                    <Input id="paypal-secret" type="password" defaultValue="********" />
                  </div>
                </div>
              )}
               {paymentGateway === 'braintree' && (
                <div className="p-4 border rounded-lg space-y-4">
                  <h3 className="font-medium">Braintree Settings</h3>
                  <div className="space-y-2">
                    <Label htmlFor="braintree-merchant-id">Merchant ID</Label>
                    <Input id="braintree-merchant-id" type="text" placeholder="Your Braintree Merchant ID" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="braintree-public-key">Public Key</Label>
                    <Input id="braintree-public-key" type="password" defaultValue="********" />
                  </div>
                   <div className="space-y-2">
                    <Label htmlFor="braintree-private-key">Private Key</Label>
                    <Input id="braintree-private-key" type="password" defaultValue="********" />
                  </div>
                </div>
              )}
               {paymentGateway === 'adyen' && (
                <div className="p-4 border rounded-lg space-y-4">
                  <h3 className="font-medium">Adyen Settings</h3>
                  <div className="space-y-2">
                    <Label htmlFor="adyen-api-key">API Key</Label>
                    <Input id="adyen-api-key" type="password" defaultValue="********" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="adyen-client-key">Client Key</Label>
                    <Input id="adyen-client-key" type="password" defaultValue="test_..." />
                  </div>
                   <div className="space-y-2">
                    <Label htmlFor="adyen-merchant-account">Merchant Account</Label>
                    <Input id="adyen-merchant-account" type="text" placeholder="YourMerchantAccount" />
                  </div>
                </div>
              )}

              <div className="space-y-2">
                <Label htmlFor="n8n-url">n8n Base Webhook URL</Label>
                <Input id="n8n-url" placeholder="https://n8n.yourdomain.com" />
              </div>
            </CardContent>
            <CardFooter>
              <Button onClick={() => handleSaveChanges('integration')}>Save Changes</Button>
            </CardFooter>
          </Card>
        </TabsContent>
        <TabsContent value="branding">
          <Card>
            <CardHeader>
              <CardTitle>App Branding</CardTitle>
              <CardDescription>
                Customize the look and feel of your application.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="appName">App Name</Label>
                <Input id="appName" defaultValue="SaaSForge" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="logo">Logo</Label>
                <Input id="logo" type="file" />
              </div>
            </CardContent>
            <CardFooter>
              <Button onClick={() => handleSaveChanges('branding')}>Save Branding</Button>
            </CardFooter>
          </Card>
        </TabsContent>
        <TabsContent value="plans">
          <Dialog open={isFormOpen} onOpenChange={setIsFormOpen}>
            <Card>
              <CardHeader>
                 <div className="flex items-center justify-between">
                    <div>
                        <CardTitle>Subscription Plans</CardTitle>
                        <CardDescription>
                            Manage your subscription plans and pricing.
                        </CardDescription>
                    </div>
                     <DialogTrigger asChild>
                        <Button>
                            <PlusCircle className="mr-2 h-4 w-4" />
                            New Plan
                        </Button>
                    </DialogTrigger>
                </div>
              </CardHeader>
              <CardContent>
                <PlanList plans={plans} onEdit={(plan) => setIsFormOpen(true)} onDelete={handleDeletePlan} />
              </CardContent>
            </Card>
             <DialogContent className="sm:max-w-[600px] overflow-y-auto max-h-[90vh]">
                <DialogHeader>
                <DialogTitle>Create/Edit Plan</DialogTitle>
                <DialogDescription>
                    Define the details of the subscription plan.
                </DialogDescription>
                </DialogHeader>
                <PlanBuilderForm onSave={handleSavePlan} />
            </DialogContent>
          </Dialog>
        </TabsContent>
        <TabsContent value="admins">
          <Card>
            <CardHeader>
              <CardTitle>Admin Accounts</CardTitle>
              <CardDescription>
                Manage users with administrator privileges.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div>
                <form
                  onSubmit={handleAddAdmin}
                  className="flex w-full max-w-sm items-center space-x-2"
                >
                  <Input
                    type="email"
                    placeholder="user@example.com"
                    value={emailToAdd}
                    onChange={(e) => setEmailToAdd(e.target.value)}
                    required
                  />
                  <Button type="submit">
                    <PlusCircle className="mr-2 h-4 w-4" /> Add Admin
                  </Button>
                </form>
              </div>

              <div className="space-y-4">
                <h3 className="text-sm font-medium text-muted-foreground">
                  Current Admins
                </h3>
                <div className="rounded-md border">
                  {admins.map((admin) => (
                    <div
                      key={admin.id}
                      className="flex items-center justify-between p-3"
                    >
                      <div className="flex items-center gap-3">
                        <Avatar className="h-9 w-9">
                          <AvatarImage src={admin.avatar} />
                          <AvatarFallback>
                            {admin.fullName.charAt(0)}
                          </AvatarFallback>
                        </Avatar>
                        <div>
                          <p className="font-semibold">{admin.fullName}</p>
                          <p className="text-sm text-muted-foreground">
                            {admin.email}
                          </p>
                        </div>
                      </div>
                      <Button
                        variant="ghost"
                        size="icon"
                        onClick={() => handleRemoveAdmin(admin.id)}
                      >
                        <Trash2 className="h-4 w-4 text-destructive" />
                      </Button>
                    </div>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
        <TabsContent value="onboarding">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <ModuleBuilder 
                module={onboardingModule}
                setModule={setOnboardingModule}
              />
              <div className="mt-8 lg:mt-0">
                <h3 className="text-lg font-medium mb-4">Live Preview</h3>
                 <Card>
                    <CardHeader>
                        <CardTitle>Onboarding Form</CardTitle>
                        <CardDescription>This is how the form will appear to new users.</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <OnboardingForm module={onboardingModule} />
                    </CardContent>
                </Card>
              </div>
            </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}
