export type ApplicationStatus = 'online' | 'maintenance' | 'testing' | 'offline';

export type Application = {
  id: string;
  name: string;
  description: string;
  status: ApplicationStatus;
  department: string;
  link: string;
  benefit1: string;
  benefit2:string;
  benefit3: string;
  imageUrl: string;
};
