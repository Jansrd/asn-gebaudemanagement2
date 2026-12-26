import { Link } from "react-router-dom";

const FooterServices = ({ title }) => {
  return (
    <li>
      <Link to="/dienstleistungen">{title}</Link>
    </li>
  );
};

export default FooterServices;
