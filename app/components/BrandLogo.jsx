import { ASSET } from "../data/asset";
import Image from "./Image";

export default function BrandLogo({ brand }) {
  return (
    <Image
      src={ASSET + brand.image}
      alt={`${brand.name} logo`}
      loading="lazy"
      className="h-full w-full object-cover transition duration-300 group-hover:scale-[1.03]"
    />
  );
}
