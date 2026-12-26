import SocialContact from "../../components/SocialContact";
import { PHONE } from "../../company";

export default function HeaderTop() {
  return (
    <div className="header-top">
      <div className="header-top-content" id="header-top-content">
        <p id="mon-sam">
          Mo - Sa 8:00 - 17:00 Uhr · Sonntag <span id="closed">GESCHLOSSEN</span>
        </p>
        <p id="phone">
          Kontaktieren Sie uns: <span id="phone-num">{PHONE}</span>
        </p>
        <div className="header-social">
          <SocialContact />
        </div>
      </div>
    </div>
  );
}
