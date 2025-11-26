'use client';

import { useForm, useWatch } from 'react-hook-form';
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
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { CardFooter } from '@/components/ui/card';
import { useToast } from '@/hooks/use-toast';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { Loader2 } from 'lucide-react';
import type { Module } from '@/lib/types';
import * as LucideIcons from 'lucide-react';

const moduleSchema = z.object({
  name: z.string().min(3, { message: 'Module name must be at least 3 characters.' }),
  icon: z.custom<keyof typeof LucideIcons>((val) => typeof val === 'string' && val in LucideIcons, {
    message: 'Please select a valid icon.',
  }),
  type: z.enum(['form', 'display', 'api', 'html']),
  order: z.coerce.number().min(0),
  code: z.string().optional(),
  n8nWebhookUrl: z.string().url({ message: 'Must be a valid URL.' }).optional().or(z.literal('')),
  inputSchema: z.string().refine(
    (val) => {
      try {
        JSON.parse(val);
        return true;
      } catch (e) {
        return false;
      }
    },
    { message: 'Input schema must be valid JSON.' }
  ),
  outputSchema: z.string().refine(
    (val) => {
      try {
        JSON.parse(val);
        return true;
      } catch (e) {
        return false;
      }
    },
    { message: 'Output schema must be valid JSON.' }
  ),
});

type ModuleFormValues = z.infer<typeof moduleSchema>;

interface ModuleBuilderFormProps {
  module?: Module;
}

export function ModuleBuilderForm({ module }: ModuleBuilderFormProps) {
  const { toast } = useToast();
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(false);

  const form = useForm<ModuleFormValues>({
    resolver: zodResolver(moduleSchema),
    defaultValues: {
      name: module?.name || '',
      icon: module?.icon || 'Box',
      type: module?.type || 'form',
      order: module?.order || 0,
      code: module?.code || '',
      n8nWebhookUrl: module?.n8nWebhookUrl || '',
      inputSchema: module?.inputSchema || '{}',
      outputSchema: module?.outputSchema || '{}',
    },
  });

  const watchedType = useWatch({
    control: form.control,
    name: "type",
  });

  function onSubmit(data: ModuleFormValues) {
    setIsLoading(true);
    console.log('Module data:', data);

    setTimeout(() => {
      toast({
        title: `Module ${module ? 'Updated' : 'Created'}!`,
        description: `The module "${data.name}" has been saved.`,
      });
      setIsLoading(false);
      router.push('/admin/modules');
    }, 1500);
  }
  
  const iconList = Object.keys(LucideIcons).filter(key => key.match(/^[A-Z]/) && !key.endsWith('Icon')) as (keyof typeof LucideIcons)[];

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <FormField
            control={form.control}
            name="name"
            render={({ field }) => (
                <FormItem>
                <FormLabel>Module Name</FormLabel>
                <FormControl>
                    <Input placeholder="e.g., Customer Lookup" {...field} />
                </FormControl>
                <FormMessage />
                </FormItem>
            )}
            />
            <FormField
            control={form.control}
            name="icon"
            render={({ field }) => (
                <FormItem>
                <FormLabel>Icon</FormLabel>
                <Select onValueChange={field.onChange} defaultValue={field.value}>
                    <FormControl>
                    <SelectTrigger><SelectValue placeholder="Select an icon" /></SelectTrigger>
                    </FormControl>
                    <SelectContent>
                        {iconList.map(iconName => (
                            <SelectItem key={iconName} value={iconName}>{iconName}</SelectItem>
                        ))}
                    </SelectContent>
                </Select>
                <FormMessage />
                </FormItem>
            )}
            />
             <FormField
                control={form.control}
                name="type"
                render={({ field }) => (
                <FormItem>
                    <FormLabel>Module Type</FormLabel>
                    <Select onValueChange={field.onChange} defaultValue={field.value}>
                    <FormControl>
                        <SelectTrigger><SelectValue placeholder="Select a type" /></SelectTrigger>
                    </FormControl>
                    <SelectContent>
                        <SelectItem value="form">Form</SelectItem>
                        <SelectItem value="display">Display</SelectItem>
                        <SelectItem value="api">API</SelectItem>
                        <SelectItem value="html">Custom HTML</SelectItem>
                    </SelectContent>
                    </Select>
                    <FormDescription>Determines the module&apos;s primary function.</FormDescription>
                    <FormMessage />
                </FormItem>
                )}
            />
             <FormField
                control={form.control}
                name="order"
                render={({ field }) => (
                    <FormItem>
                    <FormLabel>Order</FormLabel>
                    <FormControl>
                        <Input type="number" placeholder="0" {...field} />
                    </FormControl>
                    <FormDescription>Order in the sidebar (lower numbers first).</FormDescription>
                    <FormMessage />
                    </FormItem>
                )}
                />
        </div>
        
        {watchedType === 'html' && (
            <FormField
            control={form.control}
            name="code"
            render={({ field }) => (
                <FormItem>
                <FormLabel>Custom HTML/JS Code</FormLabel>
                <FormControl>
                    <Textarea placeholder="<div>Your code here</div>" {...field} rows={10} />
                </FormControl>
                <FormMessage />
                </FormItem>
            )}
            />
        )}

        {(watchedType === 'form' || watchedType === 'api' || watchedType === 'display') && (
             <FormField
                control={form.control}
                name="n8nWebhookUrl"
                render={({ field }) => (
                    <FormItem>
                    <FormLabel>n8n Webhook URL (Optional)</FormLabel>
                    <FormControl>
                        <Input placeholder="https://n8n.example.com/webhook/..." {...field} />
                    </FormControl>
                    <FormMessage />
                    </FormItem>
                )}
            />
        )}
        
        {(watchedType === 'form' || watchedType === 'api') && (
            <FormField
                control={form.control}
                name="inputSchema"
                render={({ field }) => (
                <FormItem>
                    <FormLabel>Input Schema (JSON)</FormLabel>
                    <FormControl>
                    <Textarea placeholder='{ "email": { "type": "email", "label": "User Email" } }' {...field} rows={5}/>
                    </FormControl>
                    <FormDescription>Defines the form fields for this module.</FormDescription>
                    <FormMessage />
                </FormItem>
                )}
            />
        )}

        {(watchedType === 'form' || watchedType === 'api' || watchedType === 'display') && (
             <FormField
                control={form.control}
                name="outputSchema"
                render={({ field }) => (
                <FormItem>
                    <FormLabel>Output Schema (JSON)</FormLabel>
                    <FormControl>
                    <Textarea placeholder='{ "status": { "type": "badge" } }' {...field} rows={5}/>
                    </FormControl>
                    <FormDescription>Defines how to render the response from n8n.</FormDescription>
                    <FormMessage />
                </FormItem>
                )}
            />
        )}

        <CardFooter className="px-0">
          <Button type="submit" disabled={isLoading}>
            {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
            {module ? 'Update Module' : 'Create Module'}
          </Button>
        </CardFooter>
      </form>
    </Form>
  );
}
