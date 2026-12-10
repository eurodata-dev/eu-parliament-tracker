import { notFound } from "next/navigation";

// the proxy sends every unknown address here, so it gets the site's own 404 page
export const dynamic = "force-static";

export function generateStaticParams() {
  return [];
}

export default function CatchAll() {
  notFound();
}
