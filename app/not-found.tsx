import Link from "next/link";

export default function NotFoundPage() {
  return (
    <div className="flex h-screen items-center justify-center">
      <div className="flex flex-col items-center gap-4">
        <h2 className="text-4xl font-bold">404</h2>
        <p>Page not found</p>
        <Link href="/" className="text-blue-500">
          Return Home
        </Link>
      </div>
    </div>
  );
}
