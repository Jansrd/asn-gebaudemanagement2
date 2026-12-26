import { Link } from "react-router-dom";

const FooterBottom = () => {
  return (
    <div className="footer-bottom">
      <div className="footer-bottom-content">
        <div className="footer-bottom-top">
          <Link to="/impressum" rel="noreferrer">
            Impressum
          </Link>
          <div className="vh"></div>
          <Link to="/datenschutzerklärung" rel="noreferrer">
            Datenschutzerklärung
          </Link>
        </div>
        <div className="footer-bottom-bottom">
          <p>
            &copy;Copyright {new Date().getFullYear()} ASN Gebäudemanagement.
          </p>
        </div>
      </div>
    </div>
  );
};

export default FooterBottom;
