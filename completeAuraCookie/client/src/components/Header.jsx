import { Link } from "react-router-dom";

const Header = () => {
  return (
    <nav className="flex items-center justify-center gap-8 bg-gray-900 px-6 py-4">
      <Link
        to="/"
        className="text-white font-medium hover:text-blue-400 transition"
      >
        Home
      </Link>

      <Link
        to="/about"
        className="text-white font-medium hover:text-blue-400 transition"
      >
        About
      </Link>

      <Link
        to="/contact"
        className="text-white font-medium hover:text-blue-400 transition"
      >
        Contact
      </Link>

      <Link
        to="/service"
        className="text-white font-medium hover:text-blue-400 transition"
      >
        Service
      </Link>

      <Link
        to="/blog"
        className="text-white font-medium hover:text-blue-400 transition"
      >
        Blog
      </Link>
      <Link
        to="/accordion"
        className="text-white font-medium hover:text-blue-400 transition"
      >
        Accordion
      </Link>
      <Link
        to="/cascading"
        className="text-white font-medium hover:text-blue-400 transition"
      >
        CasCading
      </Link>
      <Link
        to="/useFetch"
        className="text-white font-medium hover:text-blue-400 transition"
      >
        UseFetch
      </Link>
      <Link
        to="/todo"
        className="text-white font-medium hover:text-blue-400 transition"
      >
        Todo
      </Link>
    </nav>
  );
};

export default Header;
