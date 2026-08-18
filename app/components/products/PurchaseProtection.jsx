export default function PurchaseProtection() {
  return (
    <div className="flex w-full items-center gap-3 py-1 sm:gap-4">
      <p className="min-w-0 flex-1 text-sm leading-6 text-[#0F172B] sm:text-base">
        <span className="font-semibold">
          Touch of kindness Purchase Protection:
        </span>
        <br />
        We&apos;ve got your back if something goes wrong with an eligible
        purchase.
      </p>

      <div className="shrink-0 text-[#22c55e]">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="32"
          height="32"
          fill="currentColor"
          viewBox="0 0 256 256"
          aria-hidden="true"
        >
          <path d="M230.33,141.06a24.34,24.34,0,0,0-18.61-4.77C230.5,117.33,240,98.48,240,80c0-26.47-21.29-48-47.46-48A47.58,47.58,0,0,0,156,48.75,47.58,47.58,0,0,0,119.46,32C93.29,32,72,53.53,72,80c0,11,3.24,21.69,10.06,33a31.87,31.87,0,0,0-14.75,8.4L44.69,144H16A16,16,0,0,0,0,160v40a16,16,0,0,0,16,16H120a7.93,7.93,0,0,0,1.94-.24l64-16a6.94,6.94,0,0,0,1.19-.4L226,182.82l.44-.2a24.6,24.6,0,0,0,3.93-41.56Z" />
        </svg>
      </div>
    </div>
  );
}
