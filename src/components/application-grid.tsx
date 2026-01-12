import type { Application } from '@/lib/definitions';
import { ApplicationCard } from '@/components/application-card';
import { Inbox } from 'lucide-react';

type ApplicationGridProps = {
  applications: Application[];
};

export function ApplicationGrid({ applications }: ApplicationGridProps) {
  if (applications.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center text-center py-20 bg-card rounded-lg shadow-sm border">
        <Inbox className="w-16 h-16 text-muted-foreground mb-4" />
        <h3 className="text-xl font-semibold text-foreground">No se encontraron aplicaciones</h3>
        <p className="text-muted-foreground mt-2">Intenta ajustar tu búsqueda o filtros.</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {applications.map(app => (
        <ApplicationCard key={app.id} application={app} />
      ))}
    </div>
  );
}
