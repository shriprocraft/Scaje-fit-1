import Image from "next/image";

/** The supplied SCAJE FIT wordmark. Set the size with a height class; width follows the artwork. */
export function Logo({ className = "h-4" }: { className?: string }) {
  return <Image src="/logo-dark.png" alt="SCAJE FIT" width={1280} height={168} loading="eager" sizes="240px" className={`w-auto ${className}`} />;
}
