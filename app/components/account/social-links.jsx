import Link from "next/link";
import { socialLinks } from "../../data/account-page-data";

export default function SocialLinks() {
  return (
    <>
      <div className="mb-5 flex items-center gap-3">
        <span className="h-px flex-1 bg-[#E3DED2]" />
        <span className="flex items-center gap-1.5 text-xs font-bold tracking-[0.15em] text-[#62728c]">
          FOLLOW US ON
        </span>
        <span className="h-px flex-1 bg-[#E3DED2]" />
      </div>

      <div className="mb-6 flex items-center justify-center gap-4">
        {socialLinks.map(({ label, icon: Icon, href }) => (
          <Link
            key={label}
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Follow us on ${label}`}
            className="grid h-11 w-11 place-items-center rounded-full bg-[#F3F5F7] text-lg text-[#10182c] transition hover:bg-[#173F36] hover:text-white"
          >
            <Icon />
          </Link>
        ))}
      </div>
    </>
  );
}
