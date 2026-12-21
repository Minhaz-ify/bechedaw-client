import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function NotFound() {
  return (
    <>
      <Navbar />
      <div className="container-x min-h-[60vh] grid place-items-center text-center py-20">
        <div>
          <p className="text-8xl font-extrabold text-primary">404</p>
          <h1 className="text-2xl font-bold mt-2">Page not found</h1>
          <p className="text-base-content/60 mt-2">The page you are looking for doesn't exist or has moved.</p>
          <Link href="/" className="btn btn-primary mt-6">Back to Home</Link>
        </div>
      </div>
      <Footer />
    </>
  );
}
