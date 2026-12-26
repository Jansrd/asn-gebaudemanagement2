import { useEffect } from "react";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  Outlet,
  useLocation,
  useNavigationType,
} from "react-router-dom";

import "./App.css";
import "./responsive.css";
import Header from "./layouts/Header";
import Home from "./pages/Home";
import About from "./pages/About";
import Imprint from "./pages/Imprint";
import Privacy from "./pages/Privacy";
import Footer from "./layouts/Footer";
import Services from "./pages/Services";
import Contact from "./pages/Contact";
import PageNotFound from "./pages/PageNotFound";

function Layout() {
  const { key } = useLocation();
  const navigationType = useNavigationType();

  // key, not pathname: a link to the current page scrolls up too.
  // POP (load, back/forward) is left to the browser.
  useEffect(() => {
    if (navigationType !== "POP") window.scrollTo(0, 0);
  }, [key, navigationType]);

  return (
    <>
      <Header />
      <Outlet />
      <Footer />
    </>
  );
}

// Named export for the routing test, which supplies its own router.
export function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<Home />} />
        <Route path="/über-uns" element={<About />} />
        <Route path="/dienstleistungen" element={<Services />} />
        <Route path="/kontakt" element={<Contact />} />
        <Route path="/impressum" element={<Imprint />} />
        <Route path="/datenschutzerklärung" element={<Privacy />} />
      </Route>
      <Route path="*" element={<PageNotFound />} />
    </Routes>
  );
}

export default function MainApp() {
  return (
    <Router>
      <App />
    </Router>
  );
}
