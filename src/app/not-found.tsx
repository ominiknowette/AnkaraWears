import Link from "next/link";
export default function NotFound() { return <div className="container-page flex min-h-[65vh] flex-col items-center justify-center text-center"><p className="eyebrow text-brand">404</p><h1 className="display mt-3 text-[40px]">This page could not be found.</h1><Link href="/" className="primary-button focus-ring mt-6">Return home</Link></div>; }
