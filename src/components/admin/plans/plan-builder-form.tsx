'use client';

import { useForm, useFieldArray } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { Button } from '@/components/ui/button';
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { useToast } from '@/hooks/use-toast';
import { useState } from 'react';
import { Loader2, Trash2 } from 'lucide-react';
import type { Plan } from '@/lib/types';
import { Textarea } from '@/components/ui/textarea';
import { Checkbox } from '@/components/ui/checkbox';

const planSchema = z.object({
  name: z.string().min(3, { message: 'Plan name must be at least 3 characters.' }),
  description: z.string().min(10, { message: 'Description must be at least 10 characters.'}),
  price: z.string().min(1, { message: 'Price is required.' }),
  pricePeriod: z.string().optional(),
  trialDays: z.coerce.number().min(0).optional(),
  features: z.array(z.object({ value: z.string().min(1, { message: 'Feature cannot be empty.'}) })).min(1),
  popular: z.boolean().default(false),
});

type PlanFormValues = z.infer<typeof planSchema>;

interface PlanBuilderFormProps {
  plan?: Plan;
  onSave: (data: Plan) => void;
}

export function PlanBuilderForm({ plan, onSave }: PlanBuilderFormProps) {
  const { toast } = useToast();
  const [isLoading, setIsLoading] = useState(false);

  const form = useForm<PlanFormValues>({
    resolver: zodResolver(planSchema),
    defaultValues: {
      name: plan?.name || '',
      description: plan?.description || '',
      price: plan?.price || '',
      pricePeriod: plan?.pricePeriod || '',
      trialDays: plan?.trialDays || 0,
      features: plan?.features.map(f => ({ value: f })) || [{ value: '' }],
      popular: plan?.popular || false,
    },
  });

  const { fields, append, remove } = useFieldArray({
    control: form.control,
    name: "features"
  });

  function onSubmit(data: PlanFormValues) {
    setIsLoading(true);
    
    setTimeout(() => {
      onSave({
        id: plan?.id || '',
        ...data,
        features: data.features.map(f => f.value),
      });
      setIsLoading(false);
    }, 1000);
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <FormField
            control={form.control}
            name="name"
            render={({ field }) => (
                <FormItem>
                <FormLabel>Plan Name</FormLabel>
                <FormControl>
                    <Input placeholder="e.g., Monthly" {...field} />
                </FormControl>
                <FormMessage />
                </FormItem>
            )}
            />
            <FormField
            control={form.control}
            name="price"
            render={({ field }) => (
                <FormItem>
                <FormLabel>Price</FormLabel>
                <FormControl>
                    <Input placeholder="$29" {...field} />
                </FormControl>
                <FormMessage />
                </FormItem>
            )}
            />
             <FormField
            control={form.control}
            name="pricePeriod"
            render={({ field }) => (
                <FormItem>
                <FormLabel>Price Period (Optional)</FormLabel>
                <FormControl>
                    <Input placeholder="/month" {...field} />
                </FormControl>
                <FormMessage />
                </FormItem>
            )}
            />
             <FormField
            control={form.control}
            name="trialDays"
            render={({ field }) => (
                <FormItem>
                <FormLabel>Trial Days</FormLabel>
                <FormControl>
                    <Input type="number" placeholder="0" {...field} />
                </FormControl>
                <FormDescription>Number of free trial days for this plan.</FormDescription>
                <FormMessage />
                </FormItem>
            )}
            />
        </div>

        <FormField
            control={form.control}
            name="description"
            render={({ field }) => (
                <FormItem>
                <FormLabel>Description</FormLabel>
                <FormControl>
                    <Textarea placeholder="A short description of the plan." {...field} />
                </FormControl>
                <FormMessage />
                </FormItem>
            )}
        />

        <div>
          <FormLabel>Features</FormLabel>
          <div className="mt-2 space-y-2">
            {fields.map((field, index) => (
              <FormField
                key={field.id}
                control={form.control}
                name={`features.${index}.value`}
                render={({ field }) => (
                  <FormItem>
                    <div className="flex items-center gap-2">
                      <FormControl>
                        <Input {...field} placeholder="e.g., All modules access" />
                      </FormControl>
                      <Button
                        type="button"
                        variant="ghost"
                        size="icon"
                        onClick={() => remove(index)}
                      >
                        <Trash2 className="h-4 w-4 text-destructive" />
                      </Button>
                    </div>
                    <FormMessage />
                  </FormItem>
                )}
              />
            ))}
          </div>
           <Button
            type="button"
            variant="outline"
            size="sm"
            className="mt-2"
            onClick={() => append({ value: "" })}
            >
            Add Feature
            </Button>
        </div>

         <FormField
            control={form.control}
            name="popular"
            render={({ field }) => (
              <FormItem className="flex flex-row items-start space-x-3 space-y-0 rounded-md border p-4">
                <FormControl>
                  <Checkbox
                    checked={field.value}
                    onCheckedChange={field.onChange}
                  />
                </FormControl>
                <div className="space-y-1 leading-none">
                  <FormLabel>
                    Most Popular
                  </FormLabel>
                  <FormDescription>
                    Highlight this plan as the most popular choice.
                  </FormDescription>
                </div>
              </FormItem>
            )}
          />

        <div className="flex justify-end">
          <Button type="submit" disabled={isLoading}>
            {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
            Save Plan
          </Button>
        </div>
      </form>
    </Form>
  );
}
