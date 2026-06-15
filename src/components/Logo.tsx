import Link from "next/link";
import Image from "next/image";

/**
 * Official NOON logo. Uses the real brand mark (/public/noon-logo.jpg), which
 * already includes the "NOON Virtual Moral School" wordmark.
 *
 * On dark backgrounds (`light`), the logo sits on a white rounded chip so the
 * green mark stays legible.
 */
export function Logo({ light = false }: { light?: boolean }) {
  return (
    <Link href="/" className="flex items-center gap-2" aria-label="Noon Virtual Moral School — home">
      <span
        className={
          light
            ? "grid place-items-center rounded-xl bg-white p-1 shadow-sm"
            : "grid place-items-center"
        }
      >
        <Image
          src="/noon-logo.jpg"
          alt="Noon Virtual Moral School"
          width={160}
          height={160}
          priority
          className="h-10 w-10 rounded-full object-cover sm:h-11 sm:w-11"
        />
      </span>
      <span className="leading-tight">
        <span
          className={`block font-display text-lg font-extrabold tracking-tight ${
            light ? "text-white" : "text-brand-700"
          }`}
        >
          NOON
        </span>
        <span
          className={`block text-[10px] font-medium uppercase tracking-wider ${
            light ? "text-white/70" : "text-brand-500"
          }`}
        >
          Virtual Moral School
        </span>
      </span>
    </Link>
  );
}
