import Link from "next/link";

export default function NotFound() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-background text-foreground px-6">
      <div className="text-center max-w-md">
        <div className="text-8xl font-display font-bold gradient-text mb-4">
          404
        </div>
        <h1 className="text-2xl font-display font-semibold text-foreground mb-2">
          Oops! Page not found
        </h1>
        <p className="text-muted-foreground mb-8">
          {"Looks like this route doesn't exist — even my TypeScript types couldn't find it 😄"}
        </p>
        <Link
          href="/"
          className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-primary text-white font-semibold hover:bg-primary-hover transition-all duration-200 shadow-glow"
        >
          ← Back to Home
        </Link>
      </div>
    </div>
  );
}
