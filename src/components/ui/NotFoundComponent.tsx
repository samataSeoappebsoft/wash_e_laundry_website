// src/components/ui/NotFoundComponent.tsx
import { Link } from '@tanstack/react-router';

/** Full-page 404 not-found display with a link back to home. */
export function NotFoundComponent() {
  return (
    <div className="flex min-h-screen items-center justify-center">
      <div className="text-center">
        <h1 className="text-7xl font-bold">404</h1>
        <h2 className="mt-4 text-xl font-semibold">
          Page not found
        </h2>

        <Link
          to="/"
          className="mt-6 inline-flex rounded-md bg-black px-4 py-2 text-white"
        >
          Go home
        </Link>
      </div>
    </div>
  );
}
