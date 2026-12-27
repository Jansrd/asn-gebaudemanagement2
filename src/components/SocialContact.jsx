import SocialNetwork from "./SocialNetwork";
import { GrInstagram } from "react-icons/gr";
import { FaFacebookSquare } from "react-icons/fa";
import { FaSquareWhatsapp } from "react-icons/fa6";
import "../assets/styles/social-network.css";
import { PHONE } from "../company";

function SocialContact({ mobile }) {
  const iconSize = mobile ? "22px" : "17px";

  return (
    <div className="social-contact">
      <SocialNetwork
        link="https://www.instagram.com/asn_gebaeudemanagement/"
        label="ASN auf Instagram"
        icon={<GrInstagram aria-hidden="true" />}
        iconColor="rgb(193, 53, 132)"
        iconSize={mobile ? "20px" : undefined}
      />
      <SocialNetwork
        link="https://www.facebook.com/profile.php?id=61561726511044"
        label="ASN auf Facebook"
        icon={<FaFacebookSquare aria-hidden="true" />}
        iconColor="rgb(24, 119, 242)"
        iconSize={iconSize}
      />
      <SocialNetwork
        link={`https://wa.me/${PHONE.replace(/\D/g, "")}`}
        label="WhatsApp-Nachricht an ASN"
        icon={<FaSquareWhatsapp aria-hidden="true" />}
        iconColor="rgb(37, 211, 102)"
        iconSize={iconSize}
      />
    </div>
  );
}

export default SocialContact;
