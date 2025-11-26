
'use client';

import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { useToast } from '@/hooks/use-toast';
import { mockModules } from '@/lib/mock-data';
import { notFound, usePathname } from 'next/navigation';
import { Copy } from 'lucide-react';
import { useEffect, useState } from 'react';

export default function InstallModulePage({ params }: { params: { moduleId: string } }) {
    const { moduleId } = params;
    const module = mockModules.find(m => m.id === moduleId);
    const { toast } = useToast();
    const [origin, setOrigin] = useState('');

    useEffect(() => {
        // This ensures the window object is available before trying to access it
        if (typeof window !== 'undefined') {
            setOrigin(window.location.origin);
        }
    }, []);


    if (!module) {
        notFound();
    }
    
    const embedCode = `<div id="saasforge-embed-${module.id}"></div>
<script>
  (function() {
    const container = document.getElementById('saasforge-embed-${module.id}');
    const iframe = document.createElement('iframe');
    const src = new URL('${origin}/dashboard/module/${module.id}');

    // --- Pass data from your app to the module ---
    // Example: Pass the current CRM user's email
    // src.searchParams.append('email', 'user@your-crm.com'); 
    
    // Example: Pass the current record ID from your CRM
    // src.searchParams.append('recordId', '12345'); 

    iframe.src = src.toString();
    iframe.style.width = '100%';
    iframe.style.height = '500px';
    iframe.style.border = '1px solid #e2e8f0';
    iframe.style.borderRadius = '0.5rem';
    
    container.appendChild(iframe);
  })();
</script>`;

    const copyToClipboard = () => {
        navigator.clipboard.writeText(embedCode).then(() => {
            toast({
                title: 'Copied to Clipboard!',
                description: 'You can now paste the code into your HTML.',
            });
        });
    };

    return (
      <div className="space-y-6">
        <Card>
            <CardHeader>
                <CardTitle>Install Module: {module.name}</CardTitle>
                <CardDescription>
                    Copy and paste the code below into your website or application&apos;s HTML to embed this module.
                </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
                <div>
                    <Label htmlFor="embed-code">Embed Code</Label>
                    <Textarea id="embed-code" readOnly value={embedCode} rows={20} className="font-mono text-xs"/>
                </div>
                <Button onClick={copyToClipboard}>
                    <Copy className="mr-2 h-4 w-4" />
                    Copy Code
                </Button>
            </CardContent>
        </Card>

        <Card>
             <CardHeader>
                <CardTitle>How it Works</CardTitle>
                <CardDescription>
                    The script creates an isolated `iframe` that securely loads your module. You can pass data to it by modifying the script.
                </CardDescription>
            </CardHeader>
            <CardContent>
                <p className="text-sm text-muted-foreground">
                    To pass data from your application (like a CRM) into the module, uncomment and edit the `src.searchParams.append(...)` lines in the script. For example, you can pass the current user&apos;s email or a specific record ID. This data will then be available to your n8n webhook workflow.
                </p>
            </CardContent>
        </Card>
      </div>
    );
}
