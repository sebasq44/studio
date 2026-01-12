'use client';

import Image from 'next/image';
import type { Application, ApplicationStatus } from '@/lib/definitions';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger, DialogDescription } from '@/components/ui/dialog';
import { CircleDot, Wrench, FlaskConical, XCircle, ArrowUpRight, CheckCircle2, Info } from 'lucide-react';

const statusConfig: Record<ApplicationStatus, { label: string; icon: React.ReactNode; className: string }> = {
  online: { label: 'En Línea', icon: <CircleDot className="h-3 w-3" />, className: 'bg-status-online/20 text-status-online border-status-online/30' },
  maintenance: { label: 'Mantenimiento', icon: <Wrench className="h-3 w-3" />, className: 'bg-status-maintenance/20 text-status-maintenance border-status-maintenance/30' },
  testing: { label: 'En Pruebas', icon: <FlaskConical className="h-3 w-3" />, className: 'bg-status-testing/20 text-status-testing border-status-testing/30' },
  offline: { label: 'Fuera de Línea', icon: <XCircle className="h-3 w-3" />, className: 'bg-status-offline/20 text-status-offline border-status-offline/30' },
};

function StatusBadge({ status }: { status: ApplicationStatus }) {
  const { label, icon, className } = statusConfig[status] || statusConfig.offline;
  return (
    <Badge variant="outline" className={`flex items-center gap-1.5 whitespace-nowrap ${className}`}>
      {icon}
      <span>{label}</span>
    </Badge>
  );
}

export function ApplicationCard({ application }: { application: Application }) {
  return (
    <Card className="flex flex-col overflow-hidden transition-all duration-300 hover:shadow-lg hover:-translate-y-1">
      <CardHeader className="p-0">
        <div className="aspect-[3/2] relative w-full">
          <Image
            src={application.imageUrl || "https://picsum.photos/seed/placeholder/600/400"}
            alt={`Imagen para ${application.name}`}
            fill
            className="object-cover"
            data-ai-hint="abstract technology"
          />
        </div>
        <div className="p-6 pb-2">
          <CardTitle className="text-xl tracking-tight font-headline">{application.name}</CardTitle>
        </div>
      </CardHeader>
      <CardContent className="flex-grow p-6 pt-0">
        <div className="flex justify-between items-start gap-4">
            <p className="text-muted-foreground text-sm flex-grow">{application.description}</p>
            <StatusBadge status={application.status} />
        </div>
      </CardContent>
      <CardFooter className="p-4 bg-muted/50 border-t">
        <div className="w-full flex items-center justify-end gap-2">
            <Dialog>
                <DialogTrigger asChild>
                    <Button variant="outline"><Info /> Ver Detalles</Button>
                </DialogTrigger>
                <DialogContent className="sm:max-w-[425px]">
                    <DialogHeader>
                        <DialogTitle className="text-2xl">{application.name}</DialogTitle>
                        <DialogDescription>
                            Cómo este sistema mejora a Empaques Belén.
                        </DialogDescription>
                    </DialogHeader>
                    <div className="py-4">
                        <ul className="space-y-3 text-foreground">
                            {[application.benefit1, application.benefit2, application.benefit3].map((benefit, index) => (
                                benefit && <li key={index} className="flex items-start gap-3">
                                    <CheckCircle2 className="h-5 w-5 text-accent flex-shrink-0 mt-0.5" />
                                    <span>{benefit}</span>
                                </li>
                            ))}
                        </ul>
                    </div>
                </DialogContent>
            </Dialog>
            <Button asChild className="bg-accent text-accent-foreground hover:bg-accent/90">
                <a href={application.link} target="_blank" rel="noopener noreferrer">
                    <ArrowUpRight /> Abrir Programa
                </a>
            </Button>
        </div>
      </CardFooter>
    </Card>
  );
}
