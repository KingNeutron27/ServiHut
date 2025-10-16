import { IoSearch } from "react-icons/io5";
import { RiArrowDropDownLine } from "react-icons/ri";
import { GiHamburgerMenu } from "react-icons/gi";
import { LuUser } from "react-icons/lu";
import { IoClose } from "react-icons/io5";
import { Link, useNavigate } from "react-router-dom";
import '../css/NavBar.css';
import { useState } from "react";

function NavBar() {
  const [isProductDropdownOpen, setIsProductDropdownOpen] = useState(false);
  const [isPageDropdownOpen, setIsPageDropdownOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isLogin, setIsLogin] = useState(false)
  const navigate = useNavigate()

  const productCategories = [
    {
      id: 1,
      name: "Cleaning Products",
      subcategories: [
        "All-Purpose Cleaners",
        "Floor Cleaners",
        "Glass Cleaners",
        "Kitchen Cleaners",
        "Disinfectants",
      ],
    },
    {
      id: 2,
      name: "Interior Design",
      subcategories: [
        "Furniture",
        "Lighting",
        "Wall Decor",
        "Decorative Accessories",
        "Space Planning Services",
      ],
    },
    {
      id: 3,
      name: "Fumigation Services",
      subcategories: [
        "Commercial Fumigation",
        "Pest Control Chemicals",
        "Rodenticide",
        "Mosquito Insecticide",
        "Bed Bug Treatment",
      ],
    },
    {
      id: 4,
      name: "Cleaning Equipment",
      subcategories: [
        "Vacuum Cleaners",
        "Floor Polishers",
        "Carpet Cleaners",
        "Window Cleaning Tools",
        "Cleaning Chemicals",
      ],
    },
    {
      id: 5,
      name: "Interior Plants",
      subcategories: [
        "Air-Purifying Plants",
        "Small Potted Plants",
        "Large Floor Plants",
        "Artificial Plants",
        "Plant Maintenance Services",
      ],
    },
  ];

  const productClick = () => {
    setIsProductDropdownOpen(!isProductDropdownOpen);
    setIsPageDropdownOpen(false);
  };

  const handlePageClick = () => {
    setIsPageDropdownOpen(!isPageDropdownOpen);
    setIsProductDropdownOpen(false);
  };

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
    setIsProductDropdownOpen(false);
    setIsPageDropdownOpen(false);
  };

  const closeMenu = () => {
    setIsPageDropdownOpen(false);
    setIsProductDropdownOpen(false);
    setIsMobileMenuOpen(false);
  };

  // Handle login/signup button clicks
  const handleSignup = () => {
    setIsLogin(true);
    closeMenu();
    navigate('/sign-up');
  };

  const handleLogin = () => {
    setIsLogin(true);
    closeMenu();
    navigate('/login');
  };

  // Handle logout (optional)
  const handleLogout = () => {
    setIsLogin(false);
    closeMenu();
    navigate('/')
  };

  return (
    <nav className="navbar">
      <div className="logo">
        <h1 onClick={() =>navigate('/') }>Servi<span>Hut</span></h1>
      </div>
      
      <div className={`search-and-links-container ${isMobileMenuOpen ? 'active' : ''}`}>
        <div className="search-bar-container">
          <input
            className="search"
            type="text"
            placeholder="Search..."
            aria-label="Search"
          />
          <span className="search-icon-wrapper">
            <IoSearch className="search-icon" />
          </span>
        </div>
        
        <div className="link-container">
          <Link to="/provider-info" className="nav-link" onClick={closeMenu}>
            Shop
          </Link>
          <div
            className={`products-carriage ${isProductDropdownOpen ? 'active' : ''}`}
            onClick={productClick}
          >
            {/* there suppose to be /product route here */}
            <Link  className="nav-link"> 
              Product <RiArrowDropDownLine className="dropdown-icon" />
            </Link>
            <div className={`product-content ${isProductDropdownOpen ? 'show' : ''}`}>
              {productCategories.map((product) => (
                <ul key={product.id}>
                  <li>{product.name}</li>
                  {product.subcategories.map((subcategory, index) => (
                    <li key={index} onClick={closeMenu}>
                      {subcategory}
                    </li>
                  ))}
                </ul>
              ))}
            </div>
          </div>
          <Link to="/contact" className="nav-link" onClick={closeMenu}>
            Contact
          </Link>
          <div
            className={`page-carriage ${isPageDropdownOpen ? 'active' : ''}`}
            onClick={handlePageClick}
          >
             {/* there suppose to be /page route here */}
            <Link  className="nav-link">
              Page <RiArrowDropDownLine className="dropdown-icon" />
            </Link>
            <div className={`page-content ${isPageDropdownOpen ? 'show' : ''}`}>
              <Link to="/about" className="dropdown-item" onClick={closeMenu}>
                About Us
              </Link>
              <Link to="/blog" className="dropdown-item" onClick={closeMenu}>
                Blog
              </Link>
              <Link to="/faq" className="dropdown-item" onClick={closeMenu}>
                FAQ
              </Link>
              <Link to="/privacy" className="dropdown-item" onClick={closeMenu}>
                Privacy Policy
              </Link>
              <Link to="/terms" className="dropdown-item" onClick={closeMenu}>
                Terms of Service
              </Link>
            </div>
          </div>
        </div>
        
        {/* Sign-in buttons moved inside mobile menu container */}
        { isLogin 
          ? <>
            <div className="user-section">
              <LuUser className="user-icon"/>
              <Link to="/account" className="nav-link account-link" onClick={closeMenu}>Account</Link>
            </div> 
            <button onClick={handleLogout} className="logout-btn">Logout</button>
            </>
          : <div className="registration">
              <button className="signup" onClick={handleSignup}>Signup</button>
              <button className="login" onClick={handleLogin}>Login</button>
            </div>
        }
      </div>

      {/* Hamburger menu - ensure close icon is visible */}
      <div className="hamburger-menu-toggle" onClick={toggleMobileMenu}>
        {isMobileMenuOpen ? (
          <IoClose className="close-icon" />
        ) : (
          <GiHamburgerMenu className="hamburger-icon" />
        )}
      </div>
    </nav>
  );
}

export default NavBar