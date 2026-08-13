import { FiHeart, FiMinus, FiPlus, FiShoppingCart } from "react-icons/fi";

export default function ProductActionBar({
  quantity,
  onFavorite,
  onAdd,
  onIncrement,
  onDecrement,
  onBuyNow,
}) {
  return (
    <div className="sticky bottom-0 z-30 -mx-3 mt-5 border-t border-slate-100 bg-white/95 px-3 pb-[max(1rem,env(safe-area-inset-bottom))] pt-3 backdrop-blur sm:-mx-5 sm:px-5 lg:static lg:mx-0 lg:border-t-0 lg:bg-white lg:px-0 lg:pb-0 lg:pt-5 lg:backdrop-blur-none">
      <div className="flex min-w-0 items-center gap-2 sm:gap-3">
        <button
          type="button"
          onClick={onFavorite}
          aria-label="Login to save to favorites"
          className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-900 transition hover:border-[#718000] hover:text-[#718000] active:scale-95"
        >
          <FiHeart size={21} />
        </button>

        {quantity === 0 ? (
          <button
            type="button"
            onClick={onAdd}
            aria-label="Add to cart"
            className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-900 transition hover:border-[#718000] hover:text-[#718000] active:scale-95"
          >
            <FiShoppingCart size={20} />
          </button>
        ) : (
          <div
            dir="ltr"
            className="flex h-12 shrink-0 items-center rounded-full border border-slate-900 bg-white px-1 sm:px-2"
          >
            <button
              type="button"
              onClick={onDecrement}
              aria-label="Decrease quantity"
              className="inline-flex h-10 w-9 items-center justify-center rounded-full transition hover:bg-slate-100 sm:w-10"
            >
              <FiMinus size={17} />
            </button>

            <span className="min-w-6 text-center text-sm font-medium text-slate-900 sm:text-base">
              {quantity}
            </span>

            <button
              type="button"
              onClick={onIncrement}
              aria-label="Increase quantity"
              className="inline-flex h-10 w-9 items-center justify-center rounded-full transition hover:bg-slate-100 sm:w-10"
            >
              <FiPlus size={17} />
            </button>
          </div>
        )}

        <button
          type="button"
          onClick={onBuyNow}
          className="h-12 min-w-0 flex-1 rounded-full bg-[#718000] px-4 text-sm font-semibold text-white transition hover:bg-[#5f6d00] active:scale-[0.99] sm:px-6 sm:text-base"
        >
          Buy Now
        </button>
      </div>
    </div>
  );
}
