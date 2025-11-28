'use client';

import { useEffect, useState } from 'react';
import type { Module } from '@/lib/types';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Badge } from '@/components/ui/badge';
import { useToast } from '@/hooks/use-toast';
import { Loader2, Terminal, Save } from 'lucide-react';
import * as LucideIcons from 'lucide-react';
import { Alert, AlertDescription, AlertTitle } from '../ui/alert';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select';
import { useAuth } from '@/hooks/use-auth';

interface ModuleRendererProps {
  module: Module;
}

export function ModuleRenderer({ module }: ModuleRendererProps) {
  const { toast } = useToast();
  const { user } = useAuth();
  const [formData, setFormData] = useState<Record<string, any>>({});
  const [response, setResponse] = useState<Record<string, any> | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const fetchData = async (body?: Record<string, any>) => {
    setIsLoading(true);
    setResponse(null);

    toast({
      title: 'Executing Action...',
      description: `Sending data to ${module.name}.`,
    });

    // Add user email to the payload
    const payload = {
      ...body,
      user_email: user?.email,
    };

    // Simulate API call to n8n webhook
    return new Promise<void>((resolve) => {
      setTimeout(() => {
        console.log('Submitting to n8n:', { url: module.n8nWebhookUrl, data: payload });

        // Mock response based on module
        let mockResponse: Record<string, any> = { status: 'Success', message: 'Action completed.' };
        if (module.id === 'mod_1') { // User Lookup
          mockResponse = { name: 'Mock User', company: 'Mock Company Inc.' };
        } else if (module.id === 'mod_2') { // Company News
          mockResponse = { title: 'New Feature Launched', content: 'We are excited to announce a new integration with Google Sheets.', publishedDate: new Date().toISOString() };
        }

        setResponse(mockResponse);
        setIsLoading(false);
        toast({
          title: 'Success!',
          description: 'Received a response.',
        });
        resolve();
      }, 2000);
    });
  };

  useEffect(() => {
    if (module.type === 'display') {
      fetchData();
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [module.type]);


  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSelectChange = (name: string, value: string) => {
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    await fetchData(formData);
  };
  
  const handleSaveResult = () => {
    // In a real application, this would save the 'response' object to a database.
    console.log("Saving result:", response);
    toast({
        title: "Result Saved",
        description: "The output has been saved to your records.",
    })
  }

  const renderForm = () => {
    const schema = JSON.parse(module.inputSchema);
    return (
      <form onSubmit={handleSubmit} className="space-y-4">
        {Object.entries(schema).map(([key, value]: [string, any]) => {
          const fieldId = `${module.id}-${key}`;

          if (value.type === 'textarea') {
            return (
              <div key={key} className="space-y-2">
                <Label htmlFor={fieldId}>{value.label}</Label>
                <Textarea
                  id={fieldId}
                  name={key}
                  onChange={handleInputChange}
                  required={value.required}
                  placeholder={value.placeholder || `Enter ${value.label}`}
                />
              </div>
            );
          }

          if (value.type === 'dropdown') {
            return (
              <div key={key} className="space-y-2">
                <Label htmlFor={fieldId}>{value.label}</Label>
                <Select onValueChange={(selectValue) => handleSelectChange(key, selectValue)} name={key} required={value.required}>
                  <SelectTrigger id={fieldId}>
                    <SelectValue placeholder={value.placeholder || `Select ${value.label}`} />
                  </SelectTrigger>
                  <SelectContent>
                    {value.options?.map((option: { label: string, value: string }) => (
                      <SelectItem key={option.value} value={option.value}>
                        {option.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            )
          }

          return (
            <div key={key} className="space-y-2">
              <Label htmlFor={fieldId}>{value.label}</Label>
              <Input
                id={fieldId}
                name={key}
                type={value.type}
                onChange={handleInputChange}
                required={value.required}
                placeholder={value.placeholder || `Enter ${value.label}`}
              />
            </div>
          );
        })}
      </form>
    );
  };

    const renderResponse = () => {
    if (!response) return null;

    let schema;
    try {
        schema = JSON.parse(module.outputSchema);
    } catch (error) {
        console.error("Invalid output schema:", error);
        schema = {}; // Fallback to an empty schema
    }

    return (
        <div className="space-y-4 rounded-lg border bg-secondary/50 p-4">
            <div className="flex justify-between items-center">
                <h3 className="font-semibold text-lg">Result</h3>
                <Button variant="ghost" size="sm" onClick={handleSaveResult}>
                    <Save className="mr-2 h-4 w-4" />
                    Save Result
                </Button>
            </div>
            {Object.entries(response).map(([key, value]) => {
                const fieldSchema = schema ? schema[key] : null;
                if (!fieldSchema) return <div key={key}><span className="font-semibold">{key}:</span> {String(value)}</div>;

                switch (fieldSchema.type) {
                    case 'badge':
                        return <div key={key} className="flex items-center gap-2"><span className="font-semibold capitalize">{fieldSchema.label || key}:</span> <Badge>{String(value)}</Badge></div>;
                    case 'heading':
                        return <h4 key={key} className="text-xl font-bold">{String(value)}</h4>
                    case 'paragraph':
                        return <p key={key}>{String(value)}</p>
                    case 'date':
                        return <div key={key} className="text-sm text-muted-foreground"><span className="font-semibold">{fieldSchema.label || 'Date'}:</span> {new Date(String(value)).toLocaleString()}</div>
                    default:
                        return <div key={key}><span className="font-semibold capitalize">{fieldSchema.label || key}:</span> {String(value)}</div>;
                }
            })}
        </div>
    )
    };


  const renderContent = () => {
    switch (module.type) {
      case 'form':
      case 'api':
        return renderForm();
      case 'html':
        return <div dangerouslySetInnerHTML={{ __html: module.code }} />;
      case 'display':
        if (isLoading) return null; // Loading state handled by the main loader
        if (response) return renderResponse();
        return <p>No content to display.</p>;
      default:
        return <p>Unknown module type.</p>;
    }
  };

  const Icon = LucideIcons[module.icon as keyof typeof LucideIcons] || LucideIcons.Box;

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <div className="flex items-center gap-4">
            <Icon className="h-8 w-8 text-muted-foreground" />
            <div>
              <CardTitle>{module.name}</CardTitle>
              <CardDescription>Use this module to perform the &quot;{module.name}&quot; action.</CardDescription>
            </div>
          </div>
        </CardHeader>
        {module.type !== 'display' && <CardContent>{renderContent()}</CardContent>}
        {(module.type === 'form' || module.type === 'api') && (
          <CardFooter className="flex justify-end">
            <Button onClick={handleSubmit} disabled={isLoading}>
              {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
              Execute
            </Button>
          </CardFooter>
        )}
      </Card>

      {(isLoading || (response && module.type !== 'display')) && (
        <Card>
          <CardContent className="p-6">
            {isLoading && (
              <div className="flex items-center justify-center p-8 text-muted-foreground">
                <Loader2 className="mr-4 h-6 w-6 animate-spin" />
                <span>Communicating with n8n...</span>
              </div>
            )}
            {response && !isLoading && (
              <Alert>
                <Terminal className="h-4 w-4" />
                <AlertTitle>Response Received!</AlertTitle>
                <AlertDescription className="mt-2">
                  {renderResponse()}
                </AlertDescription>
              </Alert>
            )}
          </CardContent>
        </Card>
      )}

       {module.type === 'display' && (
         <Card>
          <CardContent className="p-6">
             {isLoading && (
              <div className="flex items-center justify-center p-8 text-muted-foreground">
                <Loader2 className="mr-4 h-6 w-6 animate-spin" />
                <span>Loading Content...</span>
              </div>
            )}
            {response && !isLoading && renderContent()}
            </CardContent>
         </Card>
       )}
    </div>
  );
}
