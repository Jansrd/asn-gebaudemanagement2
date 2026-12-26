import { services } from "../../services";
import FooterServices from "../../components/FooterServices";
import { ABOUT_INTRO } from "../../company";

export default function FooterTopRight() {
  return (
    <div className="footer-top-right" id="footer-top-right">
      <div className="footer-top-right-left">
        <h3>Dienstleistungen</h3>
        <ul>
          {services.map((service) => (
            <FooterServices key={service.id} title={service.title} />
          ))}
        </ul>
      </div>
      <div className="footer-top-right-left">
        <h3>Über uns</h3>
        <p id="uber-uns-text">
          {ABOUT_INTRO}
        </p>
      </div>
    </div>
  );
}
