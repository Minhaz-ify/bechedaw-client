"use client";

export default function Error({ error, reset }) {
  return (
    <div className="min-h-screen grid place-items-center p-6 text-center">
      <div>
        <h1 className="text-2xl font-extrabold">Something went wrong</h1>
        <p className="text-base-content/60 mt-2 max-w-md">An unexpected error occurred. You can try again or go back to the home page.</p>
        <div className="flex gap-3 justify-center mt-6">
          <button className="btn btn-primary" onClick={() => reset()}>Try again</button>
          <a href="/" className="btn btn-outline">Home</a>
        </div>
      </div>
    </div>
  );
}
