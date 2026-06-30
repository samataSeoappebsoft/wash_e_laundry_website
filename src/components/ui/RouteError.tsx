// src/components/ui/RouteError.tsx
import { useRouter } from '@tanstack/react-router';

/** Presentational error boundary component for route-level errors. */
export function RouteError({
  error,
  reset,
}: {
  error: Error;
  reset: () => void;
}) {
  console.error(error);

  const router = useRouter();

  return (
    <div className="flex min-h-screen items-center justify-center">
      <div className="max-w-md text-center">
        <h1 className="text-xl font-semibold">
          This page didn't load
        </h1>

        <p className="mt-2 text-sm">
          Something went wrong on our end.
        </p>

        <div className="mt-6 flex justify-center gap-2">
          <button
            onClick={() => {
              router.invalidate();
              reset();
            }}
            className="rounded-md bg-black px-4 py-2 text-white"
          >
            Try again
          </button>

          <a
            href="/"
            className="rounded-md border px-4 py-2"
          >
            Go home
          </a>
        </div>
      </div>
    </div>
  );
}
