import { Header } from "@/components/dashboard/header";
import { Sidebar } from "@/components/dashboard/sidebar";
import { AuthProvider } from "@/contexts/auth-provider";
import SubscriptionCheck from "@/components/shared/subscription-check";

export default function AppLayout({ children }: { children: React.ReactNode }) {
  return (
    <AuthProvider>
      <div className="flex min-h-screen w-full flex-col bg-muted/40">
        <Sidebar />
        <div className="flex flex-col sm:gap-4 sm:py-4 sm:pl-14">
          <Header />
          <main className="grid flex-1 items-start gap-4 p-4 sm:px-6 sm:py-0 md:gap-8">
            <SubscriptionCheck>{children}</SubscriptionCheck>
          </main>
        </div>
      </div>
    </AuthProvider>
  );
}
