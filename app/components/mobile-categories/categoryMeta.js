import { FiAward, FiGift, FiEdit3, FiMoreHorizontal } from "react-icons/fi";
import {
  GiFlowerPot,
  GiCakeSlice,
  GiBalloons,
  GiPerfumeBottle,
} from "react-icons/gi";

export const CATEGORY_META = {
  graduation: { label: "Graduation", icon: FiAward },
  "gift-sets": { label: "Gift Sets", icon: FiGift },
  flowers: { label: "Flowers", icon: GiFlowerPot },
  cakes: { label: "Cakes", icon: GiCakeSlice },
  birthday: { label: "Birthday", icon: GiBalloons },
  perfumes: { label: "Perfumes", icon: GiPerfumeBottle },
  personalised: { label: "Personalised", icon: FiEdit3 },
  "more-gifts": { label: "More Gifts", icon: FiMoreHorizontal },
};
