import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
  } from '@/components/ui/card';
import { ModuleBuilderForm } from '@/components/admin/modules/module-builder-form';
import { mockModules } from '@/lib/mock-data';
import { notFound } from 'next/navigation';

export async function generateStaticParams() {
    return mockModules.map((module) => ({
        moduleId: module.id,
    }));
}
  
export default function EditModulePage({ params }: { params: { moduleId: string }}) {
    const { moduleId } = params;
    const module = mockModules.find(m => m.id === moduleId);

    if (!module) {
        notFound();
    }

    return (
      <Card>
        <CardHeader>
          <CardTitle>Edit Module: {module.name}</CardTitle>
          <CardDescription>
            Update the configuration for this module. Changes will be reflected for all users.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <ModuleBuilderForm module={module} />
        </CardContent>
      </Card>
    );
}
  