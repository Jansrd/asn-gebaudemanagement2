import { Link } from "react-router-dom";
import { routes } from "../../routes";
import SocialContact from "../../components/SocialContact";

const MobileMenu = ({ onNavigate }) => {
  return (
    <div className="mobile-menu" id="mobile-menu">
      <ul>
        {routes.map((route) => (
          <li key={route.id}>
            <Link to={route.to} onClick={onNavigate}>
              {route.title}
            </Link>
          </li>
        ))}
      </ul>
      <div className="mobile-social">
        <SocialContact mobile />
      </div>
    </div>
  );
};

export default MobileMenu;
