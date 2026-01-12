import type { SVGProps } from 'react';

export function Logo(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      width="32"
      height="32"
      viewBox="0 0 32 32"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      {...props}
    >
      <rect width="32" height="32" rx="8" fill="hsl(var(--primary))" />
      <path
        d="M9 23V9H15.636C17.616 9 19.1613 9.47133 20.272 10.414C21.3827 11.3567 21.938 12.658 21.938 14.318C21.938 15.962 21.3747 17.2553 20.246 18.198C19.1173 19.1407 17.58 19.612 15.636 19.612H12.38V23H9ZM12.38 16.948H15.42C16.5147 16.948 17.3573 16.658 17.948 16.078C18.5387 15.498 18.834 14.7247 18.834 13.758C18.834 12.7833 18.5387 12.018 17.948 11.462C17.3573 10.906 16.5147 10.628 15.42 10.628H12.38V16.948Z"
        fill="hsl(var(--accent))"
      />
    </svg>
  );
}
