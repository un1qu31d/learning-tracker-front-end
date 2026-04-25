import { Loader2 } from "lucide-react";

export default function LoadingPage() {
  return (
    <div className="flex h-screen items-center justify-center">
      <div className="flex flex-col items-center gap-4">
        <Loader2 className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500" />
        <p className="mt-2">Loading...</p>
      </div>
    </div>
  );
}
