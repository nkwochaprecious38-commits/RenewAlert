import Link from "next/link";
export default function NotFound() {
  return <main className="px-4 py-24 text-center"><h1 className="text-3xl font-bold">Page not found</h1><Link href="/" className="btn mt-6">Go home</Link></main>;
}
