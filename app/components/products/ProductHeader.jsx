import { FiShare2 } from "react-icons/fi";

export default function ProductHeader({ product, onShare }) {
  return (
    <div className="min-w-0">
      <div className="flex items-start justify-between gap-4">
        <h1 className="min-w-0 flex-1 break-words text-xl font-semibold leading-tight tracking-[-0.2px] text-slate-950 sm:text-2xl lg:text-[1.65rem]">
          {product.name}
        </h1>

        <button
          type="button"
          onClick={onShare}
          aria-label="Share product"
          className="mt-1 hidden h-10 w-10 shrink-0 items-center justify-center rounded-full text-slate-500 transition hover:bg-slate-50 hover:text-[#718000] sm:inline-flex"
        >
          <FiShare2 size={20} />
        </button>
      </div>

      <p className="mt-3 text-xl font-medium leading-none text-slate-950 sm:text-2xl">
        SAR {product.price}
      </p>
    </div>
  );
}
