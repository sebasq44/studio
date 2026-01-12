'use client';

import { useState, useMemo } from 'react';
import type { Application } from '@/lib/definitions';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { ApplicationGrid } from '@/components/application-grid';
import { Search, Building } from 'lucide-react';

type ApplicationDashboardProps = {
  applications: Application[];
  departments: string[];
};

export function ApplicationDashboard({ applications, departments }: ApplicationDashboardProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedDepartment, setSelectedDepartment] = useState('all');

  const filteredApplications = useMemo(() => {
    return applications.filter(app => {
      const matchesSearch = app.name.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesDepartment = selectedDepartment === 'all' || app.department === selectedDepartment;
      return matchesSearch && matchesDepartment;
    });
  }, [applications, searchQuery, selectedDepartment]);

  return (
    <div className="space-y-8">
      <div className="p-6 bg-card rounded-lg shadow-sm border">
        <div className="grid grid-cols-1 md:grid-cols-5 gap-4 items-center">
            <div className="md:col-span-3">
              <label htmlFor="search-app" className="sr-only">Buscar aplicación</label>
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                <Input
                  id="search-app"
                  type="text"
                  placeholder="Buscar por nombre de aplicación..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10"
                />
              </div>
            </div>
            <div className="md:col-span-2">
              <Select value={selectedDepartment} onValueChange={setSelectedDepartment}>
                <SelectTrigger className="w-full">
                  <div className="flex items-center gap-2">
                    <Building className="h-5 w-5 text-muted-foreground" />
                    <SelectValue placeholder="Filtrar por departamento" />
                  </div>
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Todos los departamentos</SelectItem>
                  {departments.map(dept => (
                    <SelectItem key={dept} value={dept}>{dept}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
        </div>
      </div>
      <ApplicationGrid applications={filteredApplications} />
    </div>
  );
}
