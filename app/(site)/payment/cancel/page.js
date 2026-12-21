import Link from "next/link";
import { FiXCircle } from "react-icons/fi";

export const metadata = { title: "Payment cancelled" };

export default function Cancel() {
  return (
    <div className="container-x py-16 grid place-items-center">
      <div className="max-w-md w-full bg-base-100 border border-base-300 rounded-box p-8 text-center">
        <FiXCircle className="size-16 text-error mx-auto" />
        <h1 className="text-2xl font-extrabold mt-4">Payment not completed</h1>
        <p className="text-base-content/60 mt-2">No money was taken. You can retry the payment from your orders page.</p>
        <div className="flex gap-3 justify-center mt-6">
          <Link href="/dashboard" className="btn btn-primary">My Dashboard</Link>
          <Link href="/" className="btn btn-outline">Home</Link>
        </div>
      </div>
    </div>
  );
}
