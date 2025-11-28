'use client';

import { useMemo, useState, useEffect } from 'react';
import { useForm, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { useToast } from '@/hooks/use-toast';
import { useAuth } from '@/hooks/use-auth';
import type { Module, User } from '@/types';

// Define the shape of a single input field from the schema
interface InputField {
  name: string;
  label: string;
  type: 'string' | 'select';
  options?: string[];
}

// Generates a Zod validation schema from the dynamic input fields
const generateSchema = (inputs: InputField[]) => {
  const shape: { [key: string]: z.ZodType<any, any> } = {};
  if (Array.isArray(inputs)) {
    inputs.forEach((input) => {
      switch (input.type) {
        case 'string':
          shape[input.name] = z.string().min(1, `${input.label} is required.`);
          break;
        case 'select':
          shape[input.name] = z.string().min(1, `Please select an option for ${input.label}.`);
          break;
        default:
          break;
      }
    });
  }
  return z.object(shape);
};

export function OnboardingForm({ module }: { module?: Module }) { 
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();
  const { user, login } = useAuth(); // Fetch current user data and login function

  // Parse the input schema string from the module prop
  const parsedInputSchema: InputField[] = useMemo(() => {
    if (!module?.inputSchema) return [];
    try {
      const schema = JSON.parse(module.inputSchema);
      return Array.isArray(schema) ? schema : [];
    } catch (error) {
      console.error("Failed to parse input schema:", error);
      toast({
        variant: "destructive",
        title: "Error",
        description: "Failed to load form. The form schema is invalid.",
      });
      return [];
    }
  }, [module, toast]);

  const { n8nWebhookUrl } = module || {};

  // Generate the validation schema based on the parsed fields
  const generatedSchema = useMemo(() => generateSchema(parsedInputSchema), [parsedInputSchema]);

  // Initialize form with default empty values to ensure inputs are controlled from the start.
  const defaultValues = useMemo(() => {
    return parsedInputSchema.reduce((acc, input) => {
      acc[input.name] = '';
      return acc;
    }, {} as Record<string, any>);
  }, [parsedInputSchema]);

  const { control, handleSubmit, formState: { errors }, reset } = useForm({
    resolver: zodResolver(generatedSchema),
    defaultValues: defaultValues,
  });

  // Effect to pre-fill the form with user data when it becomes available
  useEffect(() => {
    if (user && parsedInputSchema.length > 0) {
      const userValues = parsedInputSchema.reduce((acc, input) => {
        // Match field name with user object key and ensure it's not null/undefined
        acc[input.name] = user[input.name as keyof User] || '';
        return acc;
      }, {} as Record<string, any>);
      reset(userValues); // Update form with user's data
    }
  }, [user, parsedInputSchema, reset]);

  const onSubmit = async (data: any) => {
    setIsLoading(true);
    try {
      // In a real app, you would also send the user's ID
      const payload = { ...data, userId: user?.id };

      const response = await fetch(n8nWebhookUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      if (!response.ok) {
        throw new Error('Network response was not ok');
      }
      
      // Refresh the user's session to get the latest data
      if (user?.email) {
        await login(user.email);
      }

      toast({ description: "Information updated successfully!" });

    } catch (error) {
      toast({ variant: "destructive", description: "Failed to update information." });
    } finally {
      setIsLoading(false);
    }
  };

  if (!module) {
    return <p>Loading form...</p>; 
  }

  // The form now dynamically renders based on the parsed schema
  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6 p-6 border rounded-lg shadow-sm bg-card">
      {parsedInputSchema.map((input) => (
        <div key={input.name} className="space-y-2">
          <Label htmlFor={input.name}>{input.label}</Label>
          <Controller
            name={input.name}
            control={control}
            render={({ field }) => (
              <>
                {input.type === 'string' && <Input {...field} id={input.name} placeholder={input.label} />}
                {input.type === 'select' && (
                  <Select onValueChange={field.onChange} value={field.value}>
                    <SelectTrigger>
                      <SelectValue placeholder={`Select ${input.label}`} />
                    </SelectTrigger>
                    <SelectContent>
                      {input.options?.map((option) => (
                        <SelectItem key={option} value={option}>
                          {option}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                )}
              </>
            )}
          />
          {errors[input.name] && (
            <p className="text-sm font-medium text-destructive">{errors[input.name]?.message as string}</p>
          )}
        </div>
      ))}
      <Button type="submit" disabled={isLoading || parsedInputSchema.length === 0} className="w-full">
        {isLoading ? 'Submitting...' : 'Update Information'}
      </Button>
    </form>
  );
}
