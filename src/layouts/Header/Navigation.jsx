import { Link } from "react-router-dom";
import { routes } from "../../routes";

export default function Navigation() {
  return (
    <ul className="navigation" id="navigation">
      {routes.map((route) => (
        <li key={route.id}>
          <Link to={route.to}>{route.title}</Link>
        </li>
      ))}
    </ul>
  );
}
