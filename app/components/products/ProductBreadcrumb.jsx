import Link from "next/link";
import { FiChevronRight } from "react-icons/fi";

export default function ProductBreadcrumb({ product }) {
  return (
    <nav className="flex min-w-0 items-center gap-1 overflow-hidden py-4 text-xs text-slate-400 sm:py-5 sm:text-sm lg:py-6">
      <Link href="/" className="shrink-0 transition hover:text-[#718000]">
        Home
      </Link>
      <FiChevronRight className="shrink-0" />
      <Link
        href={`/products/all?category=${product.category}`}
        className="shrink-0 capitalize transition hover:text-[#718000]"
      >
        {product.category}
      </Link>
      <FiChevronRight className="shrink-0" />
      <span className="truncate text-[#444444]">{product.name}</span>
    </nav>
  );
}
