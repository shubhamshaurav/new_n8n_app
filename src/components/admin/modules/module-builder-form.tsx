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
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import type { Module } from "@/lib/types";

// A schema for the module builder form.
const moduleBuilderSchema = z.object({
  name: z.string().min(1, "Module name is required"),
  icon: z.string().min(1, "Icon name is required"),
  type: z.enum(["form", "display", "api", "html", "table", "onboarding"]),
  code: z.string().optional(),
  n8nWebhookUrl: z.string().optional(),
  inputSchema: z.string().optional(),
  outputSchema: z.string().optional(),
});

interface ModuleBuilderFormProps {
  module?: Module;
  onSave: (module: Module) => void;
  onCancel: () => void;
}

export function ModuleBuilderForm({ module, onSave, onCancel }: ModuleBuilderFormProps) {
  const form = useForm<z.infer<typeof moduleBuilderSchema>>({
    resolver: zodResolver(moduleBuilderSchema),
    defaultValues: {
      name: module?.name || "",
      icon: module?.icon || "",
      type: module?.type || "form",
      code: module?.code || "",
      n8nWebhookUrl: module?.n8nWebhookUrl || "",
      inputSchema: module?.inputSchema || "",
      outputSchema: module?.outputSchema || "",
    },
  });

  function onSubmit(values: z.infer<typeof moduleBuilderSchema>) {
    const newModule: Module = {
      id: module?.id || `mod_${Date.now()}`,
      order: module?.order || 100,
      createdAt: module?.createdAt || new Date().toISOString(),
      ...values,
    };
    onSave(newModule);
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
        <FormField
          control={form.control}
          name="type"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Module Type</FormLabel>
              <Select onValueChange={field.onChange} defaultValue={field.value}>
                <FormControl>
                  <SelectTrigger>
                    <SelectValue placeholder="Select a type" />
                  </SelectTrigger>
                </FormControl>
                <SelectContent>
                  <SelectItem value="form">Form</SelectItem>
                  <SelectItem value="display">Display</SelectItem>
                  <SelectItem value="api">API</SelectItem>
                  <SelectItem value="html">HTML</SelectItem>
                  <SelectItem value="table">Table</SelectItem>
                  <SelectItem value="onboarding">Onboarding</SelectItem>
                </SelectContent>
              </Select>
              <FormMessage />
            </FormItem>
          )}
        />
        {form.watch("type") === "html" && (
          <FormField
            control={form.control}
            name="code"
            render={({ field }) => (
              <FormItem>
                <FormLabel>HTML Code</FormLabel>
                <FormControl>
                  <Textarea placeholder="<div>Hello World</div>" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
        )}
        <FormField
            control={form.control}
            name="n8nWebhookUrl"
            render={({ field }) => (
              <FormItem>
                <FormLabel>n8n Webhook URL</FormLabel>
                <FormControl>
                  <Input placeholder="https://n8n.example.com/webhook/..." {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="inputSchema"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Input Schema (JSON)</FormLabel>
                <FormControl>
                  <Textarea placeholder='{ "field1": "string", "field2": "number" }' {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="outputSchema"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Output Schema (JSON)</FormLabel>
                <FormControl>
                  <Textarea placeholder='{ "field1": "string", "field2": "number" }' {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
        <div className="flex justify-end space-x-2">
          <Button type="button" variant="outline" onClick={onCancel}>Cancel</Button>
          <Button type="submit">Save Module</Button>
        </div>
      </form>
    </Form>
  );
}
