import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from '@/components/ui/tabs'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'

export default function AdminSettingsPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Settings</h1>
        <p className="text-muted-foreground">
          Manage your application&apos;s configuration and integrations.
        </p>
      </div>

      <Tabs defaultValue="integrations" className="w-full">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="integrations">Integrations</TabsTrigger>
          <TabsTrigger value="branding">Branding</TabsTrigger>
          <TabsTrigger value="plans">Plans</TabsTrigger>
          <TabsTrigger value="admins">Admin Accounts</TabsTrigger>
        </TabsList>
        <TabsContent value="integrations">
          <Card>
            <CardHeader>
              <CardTitle>API & Webhook Settings</CardTitle>
              <CardDescription>
                Configure keys for third-party services.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="cashfree-key">Cashfree API Key</Label>
                <Input id="cashfree-key" type="password" defaultValue="********" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="cashfree-secret">Cashfree API Secret</Label>
                <Input id="cashfree-secret" type="password" defaultValue="********" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="n8n-url">n8n Base Webhook URL</Label>
                <Input id="n8n-url" placeholder="https://n8n.yourdomain.com" />
              </div>
            </CardContent>
            <CardFooter>
              <Button>Save Changes</Button>
            </CardFooter>
          </Card>
        </TabsContent>
        <TabsContent value="branding">
            <Card>
                <CardHeader>
                    <CardTitle>App Branding</CardTitle>
                    <CardDescription>Customize the look and feel of your application.</CardDescription>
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
                    <Button>Save Branding</Button>
                </CardFooter>
            </Card>
        </TabsContent>
        <TabsContent value="plans">
          <Card>
            <CardHeader>
              <CardTitle>Subscription Plans</CardTitle>
              <CardDescription>Manage your subscription plans and pricing.</CardDescription>
            </CardHeader>
            <CardContent>
                <p className="text-muted-foreground">Subscription plan management UI coming soon.</p>
            </CardContent>
          </Card>
        </TabsContent>
        <TabsContent value="admins">
            <Card>
                <CardHeader>
                    <CardTitle>Admin Accounts</CardTitle>
                    <CardDescription>Manage users with administrator privileges.</CardDescription>
                </CardHeader>
                <CardContent>
                    <p className="text-muted-foreground">Admin account management UI coming soon.</p>
                </CardContent>
            </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
