import { Link, NavLink } from "react-router";
import { Search } from "lucide-react"; // npm i lucide-react

const Navbar = () => {
  const navLinks = [
    { name: "Home", path: "/" },
    { name: "About", path: "/about" },
    { name: "Services", path: "/services" },
    { name: "Shop", path: "/shop" },
    { name: "Pages", path: "/pages" },
    { name: "Blog", path: "/blog" },
    { name: "Contact", path: "/contact" },
  ];

  return (
    <div className="navbar bg-white px-4 md:px-12 py-4 shadow-sm sticky top-0 z-50">
      {/* Logo Section */}
      <div className="navbar-start">
        <Link to="/" className="flex items-center gap-2">
          <div className="w-10 h-10 text-primary">
            {/* SVG placeholder for the makeup icon */}
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
               <path d="M12 2a10 10 0 1 0 10 10A10 10 0 0 0 12 2zm0 18a8 8 0 1 1 8-8 8 8 0 0 1-8 8z" />
               <path d="M12 6v6l4 2" />
            </svg>
          </div>
          <div>
            <h1 className="text-xl font-bold leading-tight text-gray-900 uppercase">Makeup</h1>
            <p className="text-xs tracking-[0.3em] text-gray-400 uppercase leading-none">Artist</p>
          </div>
        </Link>
      </div>

      {/* Desktop Menu */}
      <div className="navbar-center hidden lg:flex">
        <ul className="menu menu-horizontal gap-4 px-1">
          {navLinks.map((link) => (
            <li key={link.name}>
              <NavLink 
                to={link.path}
                className={({ isActive }) => 
                  `text-sm font-medium transition-colors hover:text-primary ${
                    isActive ? "text-primary relative after:content-[''] after:absolute after:-bottom-1 after:left-1/2 after:-translate-x-1/2 after:w-1.5 after:h-1.5 after:bg-primary after:rounded-full" : "text-gray-700"
                  }`
                }
              >
                {link.name}
              </NavLink>
            </li>
          ))}
        </ul>
      </div>

      {/* Search & CTA Section */}
      <div className="navbar-end gap-4">
        <button className="btn btn-ghost btn-circle text-gray-700">
          <Search size={20} />
        </button>
        <Link 
          to="/quote" 
          className="btn btn-primary rounded-full px-8 text-white font-semibold tracking-wider hover:opacity-90 border-none bg-primary"
        >
          GET A QUOTE
        </Link>
        
        {/* Mobile Toggle */}
        <div className="dropdown dropdown-end lg:hidden">
          <button tabIndex={0} className="btn btn-ghost lg:hidden">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h8m-8 6h16" /></svg>
          </button>
          <ul tabIndex={0} className="menu menu-sm dropdown-content mt-3 z-[1] p-2 shadow bg-base-100 rounded-box w-52 uppercase">
            {navLinks.map((link) => (
              <li key={link.name}><Link to={link.path}>{link.name}</Link></li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
};

export default Navbar;