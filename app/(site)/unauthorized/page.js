import Link from "next/link";
import { FiLock } from "react-icons/fi";

export const metadata = { title: "Unauthorized" };

export default function Unauthorized() {
  return (
    <div className="container-x min-h-[60vh] grid place-items-center text-center py-20">
      <div>
        <FiLock className="size-16 text-error mx-auto" />
        <h1 className="text-3xl font-extrabold mt-4">Access denied</h1>
        <p className="text-base-content/60 mt-2 max-w-md">You don't have permission to view this page. Please sign in with the correct account.</p>
        <div className="flex gap-3 justify-center mt-6">
          <Link href="/" className="btn btn-primary">Go to Home</Link>
          <Link href="/login" className="btn btn-outline">Login</Link>
        </div>
      </div>
    </div>
  );
}
