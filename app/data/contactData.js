import Link from "next/link";
import { FiMapPin, FiPhoneCall } from "react-icons/fi";

const linkClasses =
  "font-semibold text-[#10182c] underline underline-offset-2 transition-colors hover:text-[#667900]";

// Plain values, used to build the ContactPage/LocalBusiness JSON-LD.
export const contactDetails = {
  streetAddress:
    "3813 Muhammad Ali Janah Street - Al Shuhada District - Riyadh",
  email: "support@Touch of kindness .sa",
  phone: "+966115201376",
};

export const contactCards = [
  {
    id: 1,
    label: "Address 1",
    Icon: FiMapPin,
    content: <p>{contactDetails.streetAddress}</p>,
  },
  {
    id: 2,
    label: "Support",
    Icon: FiPhoneCall,
    content: (
      <div className="space-y-1.5">
        <p>
          E-mail:{" "}
          <Link href={`mailto:${contactDetails.email}`} className={linkClasses}>
            {contactDetails.email}
          </Link>
        </p>

        <p>
          Phone number:{" "}
          <Link href={`tel:${contactDetails.phone}`} className={linkClasses}>
            {contactDetails.phone}
          </Link>
        </p>
      </div>
    ),
  },
];
