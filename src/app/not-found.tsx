import Link from "next/link";

export default function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-jasmine-white px-4">
      <div className="text-center max-w-md">
        <h1 className="text-8xl font-display font-bold text-kumkum/20">404</h1>
        <h2 className="text-2xl font-display font-bold mt-4">Page Not Found</h2>
        <p className="text-muted-foreground mt-2">
          The page you're looking for doesn't exist or has been moved.
        </p>
        <div className="flex gap-3 justify-center mt-6">
          <Link
            href="/"
            className="px-6 py-2.5 bg-kumkum text-white rounded-xl font-medium text-sm hover:bg-kumkum-600 transition-colors"
          >
            Go Home
          </Link>
          <Link
            href="/search"
            className="px-6 py-2.5 border border-gray-200 rounded-xl font-medium text-sm hover:bg-gray-50 transition-colors"
          >
            Search Profiles
          </Link>
        </div>
      </div>
    </div>
  );
}
