import { Link } from "react-router-dom";

const FooterServices = ({ title, onScroll }) => {
  return (
    <div className="footer-services">
      <li>
        <Link to="/dienstleistungen" onClick={onScroll}>
          {title}
        </Link>
      </li>
    </div>
  );
};

export default FooterServices;
