import { Header } from '@/components/header';
import { ApplicationDashboard } from '@/components/application-dashboard';
import { fetchApplications } from '@/lib/data';

export default async function Home() {
  const applications = await fetchApplications();
  const departments = [...new Set(applications.map(app => app.department).filter(Boolean))].sort();

  return (
    <div className="flex flex-col min-h-screen bg-background font-sans antialiased">
      <Header />
      <main className="flex-grow container mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <ApplicationDashboard applications={applications} departments={departments} />
      </main>
      <footer className="py-4 text-center text-muted-foreground text-sm">
        <p>&copy; {new Date().getFullYear()} Empaques Belén. Todos los derechos reservados.</p>
      </footer>
    </div>
  );
}
