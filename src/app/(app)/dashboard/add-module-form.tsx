'use client';

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { moduleSchema } from "./schema";
import type { Module } from "@/lib/types";

interface AddModuleFormProps {
  onModuleAdded: (module: Module) => void;
  onDialogClose: () => void;
}

export function AddModuleForm({ onModuleAdded, onDialogClose }: AddModuleFormProps) {
  const form = useForm<z.infer<typeof moduleSchema>>({
    resolver: zodResolver(moduleSchema),
    defaultValues: {
      name: "",
      description: "",
      icon: "",
    },
  });

  function onSubmit(values: z.infer<typeof moduleSchema>) {
    const newModule: Module = {
      id: `mod_${Date.now()}`,
      order: 100, // You might want to calculate this dynamically
      ...values,
      fields: [], // You might want to add a way to add fields
    };
    onModuleAdded(newModule);
    onDialogClose();
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
        <FormField
          control={form.control}
          name="name"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Module Name</FormLabel>
              <FormControl>
                <Input placeholder="My New Module" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="description"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Description</FormLabel>
              <FormControl>
                <Textarea placeholder="A brief description of the module." {...field} />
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
              <FormLabel>Icon Name</FormLabel>
              <FormControl>
                <Input placeholder="e.g., Beaker, BarChart, etc." {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <div className="flex justify-end space-x-2">
          <Button type="button" variant="outline" onClick={onDialogClose}>Cancel</Button>
          <Button type="submit">Add Module</Button>
        </div>
      </form>
    </Form>
  );
}
