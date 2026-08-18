import FooterTextLink from "./FooterTextLink";

export default function FooterColumn({ title, links }) {
  return (
    <div className="flex min-w-0 flex-col gap-3">
      <h4
        className="
          mb-1
          text-[11px]
          font-bold
          uppercase
          leading-[1.4]
          tracking-[1.5px]
          text-slate-800
          sm:text-xs
        "
      >
        {title}
      </h4>

      {links.map((item) => (
        <FooterTextLink key={`${item.label}-${item.href}`} href={item.href}>
          {item.label}
        </FooterTextLink>
      ))}
    </div>
  );
}
