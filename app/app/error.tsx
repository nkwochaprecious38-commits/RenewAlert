"use client";
export default function Error({ reset }: { reset: () => void }) {
  return <div className="card p-10 text-center"><p className="font-semibold">Something went wrong loading this page.</p><button className="btn mt-4" onClick={reset}>Try again</button></div>;
}
