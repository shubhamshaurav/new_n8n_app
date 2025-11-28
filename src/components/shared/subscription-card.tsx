import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Check } from "lucide-react";
import { Badge } from "../ui/badge";
import { cn } from "@/lib/utils";

interface SubscriptionCardProps {
  plan: string;
  price: string;
  pricePeriod?: string;
  description: string;
  features: string[];
  isCurrent?: boolean;
  popular?: boolean;
  onChoosePlan: () => void;
}

export function SubscriptionCard({
  plan,
  price,
  pricePeriod,
  description,
  features,
  isCurrent = false,
  popular = false,
  onChoosePlan,
}: SubscriptionCardProps) {
  return (
    <div className="relative">
      {popular && (
        <Badge className="absolute -top-3 left-1/2 -translate-x-1/2 px-4 py-1">
          Most Popular
        </Badge>
      )}
      <Card className={cn("flex flex-col h-full", popular && "border-primary")}>
        <CardHeader>
          <CardTitle>{plan}</CardTitle>
          <CardDescription>{description}</CardDescription>
          <div>
            <span className="text-4xl font-bold">{price}</span>
            {pricePeriod && <span className="text-muted-foreground">{pricePeriod}</span>}
          </div>
        </CardHeader>
        <CardContent className="flex-grow space-y-2">
          <ul className="space-y-2">
            {features.map((feature) => (
              <li key={feature} className="flex items-center gap-2">
                <Check className="h-5 w-5 text-green-500" />
                <span>{feature}</span>
              </li>
            ))}
          </ul>
        </CardContent>
        <CardFooter>
          <Button className="w-full" disabled={isCurrent} onClick={onChoosePlan}>
            {isCurrent ? "Current Plan" : "Choose Plan"}
          </Button>
        </CardFooter>
      </Card>
    </div>
  );
}
