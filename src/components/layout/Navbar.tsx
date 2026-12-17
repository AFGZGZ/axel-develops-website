import { useEffect, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import MobileNavbar from "./MobileNavbar";

function Navbar() {
  const [open, setOpen] = useState(false);

  const navigate = useNavigate();
  const location = useLocation();

  // Homepage section navigation
  const handleSectionNavigation = (section: string) => {
    setOpen(false);

    if (location.pathname !== "/") {
      navigate("/", { state: { scrollTo: section } });
      return;
    }

    document.getElementById(section)?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  };

  // Scroll after returning to homepage from another route
  useEffect(() => {
    const state = location.state as { scrollTo?: string } | null;
    const section = state?.scrollTo;

    if (location.pathname === "/" && section) {
      const frame = requestAnimationFrame(() => {
        document.getElementById(section)?.scrollIntoView({
          behavior: "smooth",
          block: "start",
        });
      });

      navigate("/", { replace: true, state: null });

      return () => cancelAnimationFrame(frame);
    }
  }, [location.key, location.pathname, location.state, navigate]);

  return (
    <>
      <nav className="fixed top-0 left-0 w-full z-50 mix-blend-difference">
        <div className="max-w-[800px] mx-auto px-6 md:px-8 flex justify-between items-center py-5">
          <Link to="/" className="text-xs tracking-[0.2em] uppercase">
            Axel Develops
          </Link>

          {/* DESKTOP */}
          <div className="hidden md:flex gap-10 text-xs">
            <button
              onClick={() => handleSectionNavigation("about")}
              className="hover:opacity-50 transition uppercase"
              style={{ cursor: "pointer" }}
            >
              About
            </button>

            <button
              onClick={() => handleSectionNavigation("services")}
              className="hover:opacity-50 transition uppercase"
              style={{ cursor: "pointer" }}
            >
              Services
            </button>

            <button
              onClick={() => handleSectionNavigation("projects")}
              className="hover:opacity-50 transition uppercase"
              style={{ cursor: "pointer" }}
            >
              Projects
            </button>

            <button
              onClick={() => handleSectionNavigation("contact")}
              className="hover:opacity-50 transition uppercase"
              style={{ cursor: "pointer" }}
            >
              Contact
            </button>

            <a
              href="https://blog.axeldevelops.com/"
              className="hover:opacity-50 transition uppercase"
              target="_blank"
              rel="noopener noreferrer"
            >
              Blog
            </a>
          </div>

          {/* MOBILE */}
          <button
            onClick={() => setOpen(true)}
            className="md:hidden text-xs uppercase opacity-60"
          >
            Menu
          </button>
        </div>
      </nav>

      <MobileNavbar
        open={open}
        setOpen={setOpen}
        onSectionClick={handleSectionNavigation}
      />
    </>
  );
}

export default Navbar;
