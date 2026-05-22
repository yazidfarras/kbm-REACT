import { Link } from 'react-router-dom';

function Navbar() {
  return (
    <nav className="bg-blue-600 text-white p-4 shadow-lg">
      <div className="container mx-auto flex justify-between items-center">
        <h1 className="text-2xl font-bold">My App</h1>
        <ul className="flex gap-6">
          <li>
            <Link to="/" className="hover:text-blue-200 transition">
              Home
            </Link>
          </li>
          <li>
            <Link to="/profile" className="hover:text-blue-200 transition">
              Profile
            </Link>
          </li>
          <li>
            <Link to="/contact" className="hover:text-blue-200 transition">
              Contact
            </Link>
          </li>
        </ul>
      </div>
    </nav>
  );
}

export default Navbar;
