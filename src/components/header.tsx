import Image from 'next/image';

export function Header() {
  return (
    <header className="bg-primary text-primary-foreground shadow-md">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          <div className="flex items-center space-x-4">
            <Image
                src="https://www.esencialcostarica.com/wp-content/uploads/2025/07/Logo-empaques-belen-png.webp"
                alt="Logo Empaques Belén"
                width={128}
                height={128}
                className="h-16 w-auto"
                priority
            />
            <h1 className="text-2xl font-semibold tracking-tight text-accent">
              Empaques Belén HQ
            </h1>
          </div>
        </div>
      </div>
    </header>
  );
}
