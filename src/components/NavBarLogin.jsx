import { IoSearch } from "react-icons/io5";
import { RiArrowDropDownLine } from "react-icons/ri";
import { GiHamburgerMenu } from "react-icons/gi";
import { IoClose } from "react-icons/io5";
import { Link } from "react-router-dom";
import '../css/NavBar.css';
import { useState } from "react";

function NavBarLogin() {
  const [isProductDropdownOpen, setIsProductDropdownOpen] = useState(false);
  const [isPageDropdownOpen, setIsPageDropdownOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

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

  return (
    <nav className="navbar">
      <div className="logo">
        <h1>BrandName</h1>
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
          <Link to="/shop" className="nav-link" onClick={closeMenu}>
            Shop
          </Link>
          <div
            className={`products-carriage ${isProductDropdownOpen ? 'active' : ''}`}
            onClick={productClick}
          >
            <Link to="/products" className="nav-link">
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
            <Link to="/pages" className="nav-link">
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
        <div className="sign-in-section">
          <button onClick={closeMenu}>Sign Up</button>
          <button onClick={closeMenu}>Login</button>
        </div>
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

export default NavBarLogin;