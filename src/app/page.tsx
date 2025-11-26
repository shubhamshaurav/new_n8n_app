
'use client';

import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { MountainIcon, Zap, Box, Users, CreditCard, Code, Share2, Loader2 } from 'lucide-react';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import { Label } from '@/components/ui/label';
import { useToast } from '@/hooks/use-toast';
import { useState } from 'react';
import { useRouter } from 'next/navigation';

export default function LandingPage() {
  const { toast } = useToast();
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleDemoRequestSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setIsLoading(true);

    // In a real app, you'd send this data to your CRM or backend.
    const formData = new FormData(event.currentTarget);
    console.log({
      name: formData.get('name'),
      email: formData.get('email'),
      contact: formData.get('contact'),
    });

    setTimeout(() => {
      setIsLoading(false);
      toast({
        title: 'Thank You!',
        description: 'Your demo request has been received. Redirecting you to the signup page...',
      });
      setIsModalOpen(false);
      router.push('/signup');
    }, 1500);
  };


  return (
    <div className="flex flex-col min-h-screen bg-background text-foreground">
      <header className="px-4 lg:px-6 h-16 flex items-center shadow-sm">
        <Link href="#" className="flex items-center justify-center gap-2">
          <MountainIcon className="h-6 w-6 text-primary" />
          <span className="text-xl font-bold tracking-tighter font-headline">SaaSForge</span>
        </Link>
        <nav className="ml-auto flex gap-4 sm:gap-6">
          <Link
            href="#features"
            className="text-sm font-medium hover:underline underline-offset-4"
          >
            Features
          </Link>
          <Link
            href="#contact"
            className="text-sm font-medium hover:underline underline-offset-4"
          >
            Contact
          </Link>
           <Button asChild variant="outline" size="sm">
            <Link href="/login">Login</Link>
          </Button>
          <Button asChild size="sm">
            <Link href="/signup">Get Started</Link>
          </Button>
        </nav>
      </header>
      <main className="flex-1">
        <section className="w-full py-12 md:py-24 lg:py-32 xl:py-48 bg-muted/40">
          <div className="container px-4 md:px-6">
            <div className="grid gap-6 lg:grid-cols-[1fr_400px] lg:gap-12 xl:grid-cols-[1fr_600px]">
              <div className="flex flex-col justify-center space-y-4">
                <div className="space-y-2">
                  <h1 className="text-3xl font-bold tracking-tighter sm:text-5xl xl:text-6xl/none">
                    Build Custom SaaS Tools with Your n8n Workflows
                  </h1>
                  <p className="max-w-[600px] text-muted-foreground md:text-xl">
                    SaaSForge gives you a complete, ready-to-use Next.js frontend with user management, subscriptions, and a dynamic module builder to create internal tools, client portals, and more—all powered by n8n.
                  </p>
                </div>
                <div className="flex flex-col gap-2 min-[400px]:flex-row">
                    <Dialog open={isModalOpen} onOpenChange={setIsModalOpen}>
                        <DialogTrigger asChild>
                            <Button size="lg">Request a Demo</Button>
                        </DialogTrigger>
                        <DialogContent className="sm:max-w-[425px]">
                            <DialogHeader>
                            <DialogTitle>Request a Demo</DialogTitle>
                            <DialogDescription>
                                Fill out the form below and we'll get you set up with a demo account.
                            </DialogDescription>
                            </DialogHeader>
                            <form onSubmit={handleDemoRequestSubmit} className="grid gap-4 py-4">
                                <div className="grid grid-cols-4 items-center gap-4">
                                    <Label htmlFor="name" className="text-right">
                                    Name
                                    </Label>
                                    <Input id="name" name="name" required className="col-span-3" />
                                </div>
                                <div className="grid grid-cols-4 items-center gap-4">
                                    <Label htmlFor="email" className="text-right">
                                    Email
                                    </Label>
                                    <Input id="email" name="email" type="email" required className="col-span-3" />
                                </div>
                                <div className="grid grid-cols-4 items-center gap-4">
                                    <Label htmlFor="contact" className="text-right">
                                    Contact No.
                                    </Label>
                                    <Input id="contact" name="contact" required className="col-span-3" />
                                </div>
                                <Button type="submit" disabled={isLoading}>
                                    {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                                    Submit Request
                                </Button>
                            </form>
                        </DialogContent>
                    </Dialog>
                </div>
              </div>
              <img
                alt="Hero"
                className="mx-auto aspect-video overflow-hidden rounded-xl object-cover sm:w-full lg:order-last lg:aspect-square"
                data-ai-hint="dashboard abstract"
                src="https://picsum.photos/seed/dashboard/600/600"
              />
            </div>
          </div>
        </section>
        <section id="features" className="w-full py-12 md:py-24 lg:py-32">
          <div className="container px-4 md:px-6">
            <div className="flex flex-col items-center justify-center space-y-4 text-center">
              <div className="space-y-2">
                <div className="inline-block rounded-lg bg-muted px-3 py-1 text-sm">
                  Key Features
                </div>
                <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl">
                  Everything You Need to Launch
                </h2>
                <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                  Our platform provides a production-ready foundation, so you can focus on building the tools your business needs.
                </p>
              </div>
            </div>
            <div className="mx-auto grid max-w-5xl items-start gap-8 sm:grid-cols-2 md:gap-12 lg:grid-cols-3 lg:max-w-none mt-12">
              <div className="grid gap-1 text-center">
                <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-primary/10 text-primary mb-2">
                  <Zap className="h-8 w-8" />
                </div>
                <h3 className="text-lg font-bold">n8n Integration</h3>
                <p className="text-sm text-muted-foreground">
                  Connect any module directly to your n8n workflows via webhooks. Process data, trigger automations, and return results to your UI.
                </p>
              </div>
              <div className="grid gap-1 text-center">
                 <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-primary/10 text-primary mb-2">
                    <Box className="h-8 w-8" />
                </div>
                <h3 className="text-lg font-bold">Dynamic Module Builder</h3>
                <p className="text-sm text-muted-foreground">
                  Visually create forms, API triggers, or display modules from a simple admin interface. Define input fields and output formats with JSON schemas.
                </p>
              </div>
              <div className="grid gap-1 text-center">
                 <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-primary/10 text-primary mb-2">
                    <Users className="h-8 w-8" />
                </div>
                <h3 className="text-lg font-bold">User Management</h3>
                <p className="text-sm text-muted-foreground">
                  Full authentication, user profiles, admin roles, and onboarding flows are built-in and ready to go.
                </p>
              </div>
               <div className="grid gap-1 text-center">
                 <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-primary/10 text-primary mb-2">
                    <CreditCard className="h-8 w-8" />
                </div>
                <h3 className="text-lg font-bold">Subscription & Billing</h3>
                <p className="text-sm text-muted-foreground">
                  Manage subscription plans and integrate with popular payment gateways like Stripe, Cashfree, and more.
                </p>
              </div>
               <div className="grid gap-1 text-center">
                 <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-primary/10 text-primary mb-2">
                    <Code className="h-8 w-8" />
                </div>
                <h3 className="text-lg font-bold">Embeddable Modules</h3>
                <p className="text-sm text-muted-foreground">
                  Generate a simple script to embed any module into external websites, CRMs, or other applications, just like a WordPress plugin.
                </p>
              </div>
               <div className="grid gap-1 text-center">
                 <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-primary/10 text-primary mb-2">
                    <Share2 className="h-8 w-8" />
                </div>
                <h3 className="text-lg font-bold">Next.js & ShadCN UI</h3>
                <p className="text-sm text-muted-foreground">
                  Built on a modern, high-performance stack with a beautiful, production-ready component library that you can easily customize.
                </p>
              </div>
            </div>
          </div>
        </section>
        <section id="contact" className="w-full py-12 md:py-24 lg:py-32 bg-muted/40">
          <div className="container grid items-center justify-center gap-4 px-4 text-center md:px-6">
            <div className="space-y-3">
              <h2 className="text-3xl font-bold tracking-tighter md:text-4xl/tight">
                Ready to Build Your Custom Platform?
              </h2>
              <p className="mx-auto max-w-[600px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                Let's talk about how SaaSForge can be tailored to your specific business needs. Fill out the form below to get in touch.
              </p>
            </div>
            <div className="mx-auto w-full max-w-sm space-y-2">
              <form className="flex flex-col space-y-2">
                <Input className="max-w-lg" placeholder="Your Name" type="text" />
                <Input
                  className="max-w-lg"
                  placeholder="Your Email"
                  type="email"
                />
                <Textarea
                  className="max-w-lg"
                  placeholder="Your Message"
                />
                <Button type="submit">Send Message</Button>
              </form>
            </div>
          </div>
        </section>
      </main>
      <footer className="flex flex-col gap-2 sm:flex-row py-6 w-full shrink-0 items-center px-4 md:px-6 border-t">
        <p className="text-xs text-muted-foreground">
          &copy; 2024 SaaSForge. All rights reserved.
        </p>
        <nav className="sm:ml-auto flex gap-4 sm:gap-6">
          <Link href="#" className="text-xs hover:underline underline-offset-4">
            Terms of Service
          </Link>
          <Link href="#" className="text-xs hover:underline underline-offset-4">
            Privacy
          </Link>
        </nav>
      </footer>
    </div>
  );
}

    