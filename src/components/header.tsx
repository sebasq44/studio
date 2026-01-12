import { Logo } from '@/components/logo';

export function Header() {
  return (
    <header className="bg-primary text-primary-foreground shadow-md">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center space-x-4">
            <Logo className="h-8 w-8" />
            <h1 className="text-xl font-semibold tracking-tight">
              Empaques Belén HQ
            </h1>
          </div>
        </div>
      </div>
    </header>
  );
}
