import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
  } from '@/components/ui/card';
import { ModuleBuilderForm } from '@/components/admin/modules/module-builder-form';
  
  export default function NewModulePage() {
    return (
      <Card>
        <CardHeader>
          <CardTitle>Create New Module</CardTitle>
          <CardDescription>
            Design and configure a new dynamic module. Define its appearance, behavior, and integrations.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <ModuleBuilderForm />
        </CardContent>
      </Card>
    );
  }
  