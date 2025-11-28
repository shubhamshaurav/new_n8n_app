import { mockModules } from '@/lib/mock-data';
import { notFound } from 'next/navigation';
import InstallModuleClientPage from './install-module-client-page';

export async function generateStaticParams() {
    return mockModules.map((module) => ({
        moduleId: module.id,
    }));
}

export default function InstallModulePage({ params }: { params: { moduleId: string } }) {
    const { moduleId } = params;
    const module = mockModules.find(m => m.id === moduleId);

    if (!module) {
        notFound();
    }

    return <InstallModuleClientPage module={module} />;
}
