import { ContactForm } from './contact-form';

export default function LandingPage() {
  return (
    <div className="container mx-auto max-w-2xl py-12">
      <div className="space-y-6 text-center">
        <h1 className="text-4xl font-bold tracking-tight lg:text-5xl">
          Contact Us
        </h1>
        <p className="text-muted-foreground">
          Have a question or want to work with us? Fill out the form below.
        </p>
      </div>
      <div className="mt-12">
        <ContactForm />
      </div>
    </div>
  );
}
