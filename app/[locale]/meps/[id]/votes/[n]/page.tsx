// older votes of an MEP: same page as /meps/[id], with the page number in the address
export { default, generateMetadata } from "../../page";

export const revalidate = 86400; // 1 day

export function generateStaticParams() {
  return [];
}
