import { NavLink, Link } from "react-router-dom";

function Header() {
  return (
    <nav className="bg-gray-800 text-white px-6 py-4 flex justify-between items-center">
      
      {/* Logo */}
      <Link to="/" className="text-xl font-bold">
        MyApp
      </Link>

      {/* Menu */}
      <div className="space-x-6">
        
        <NavLink
          to=""
          className={({ isActive }) =>
            `hover:text-yellow-400 ${
              isActive ? "text-yellow-400 font-semibold border-b-2 border-yellow-400" : ""
            }`
          }
        >
          Home
        </NavLink>

        <NavLink
          to="/contact"
          className={({ isActive }) =>
            `hover:text-yellow-400 ${
              isActive ? "text-yellow-400 font-semibold border-b-2 border-yellow-400" : ""
            }`
          }
        >
          Contact
        </NavLink>

        <NavLink
          to="/service"
          className={({ isActive }) =>
            `hover:text-yellow-400 ${
              isActive ? "text-yellow-400 font-semibold border-b-2 border-yellow-400" : ""
            }`
          }
        >
          Service
        </NavLink>
        <NavLink
          to="/github"
          className={({ isActive }) =>
            `hover:text-yellow-400 ${
              isActive ? "text-yellow-400 font-semibold border-b-2 border-yellow-400" : ""
            }`
          }
        >
          Github
        </NavLink>

      </div>
    </nav>
  );
}

export default Header;