import { FaFacebook, FaInstagram, FaLinkedinIn } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";

function Footer() {
  return (
    <footer className='bg-black text-white'>
      {/* Main footer content */}
      <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 lg:py-12'>
        <div className="flex flex-col lg:flex-row gap-8 lg:gap-10">
          {/* Brand section */}
          <div className="w-full lg:w-2/5">
            <h1 className='text-2xl sm:text-3xl font-bold mb-4 text-white'>BrandName</h1>
            <p className='text-gray-300 leading-relaxed text-sm sm:text-base'>
              A home service website that connects service providers with clients, making project collaboration more efficient
            </p>
          </div>
          
          {/* Links section */}
          <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 w-full lg:w-3/5'>
            {/* Support section */}
            <div>
              <h1 className='text-base sm:text-lg font-semibold mb-3 sm:mb-4 text-white uppercase tracking-wide'>SUPPORT</h1>
              <ul className='space-y-2 flex flex-col'>
                <a href='#' className='text-gray-300 hover:text-white transition-colors duration-200 text-sm sm:text-base'>How it works</a>
                <a href='#' className='text-gray-300 hover:text-white transition-colors duration-200 text-sm sm:text-base'>Trust & Safety</a>
                <a href='#' className='text-gray-300 hover:text-white transition-colors duration-200 text-sm sm:text-base'>Help Centre</a>
              </ul>
            </div>
            
            {/* Product section */}
            <div>
              <h1 className='text-base sm:text-lg font-semibold mb-3 sm:mb-4 text-white uppercase tracking-wide'>PRODUCT</h1>
              <ul className='space-y-2 flex flex-col'>
                <a href='#' className='text-gray-300 hover:text-white transition-colors duration-200 text-sm sm:text-base'>About</a>
                <a href='#' className='text-gray-300 hover:text-white transition-colors duration-200 text-sm sm:text-base'>FAQs</a>
                <a href='#' className='text-gray-300 hover:text-white transition-colors duration-200 text-sm sm:text-base'>Privacy Policy</a>
              </ul>
            </div>
            
            {/* Services section */}
            <div className="sm:col-span-2 lg:col-span-1">
              <h1 className='text-base sm:text-lg font-semibold mb-3 sm:mb-4 text-white uppercase tracking-wide'>SERVICES</h1>
              <ul className='space-y-2 flex flex-col'>
                <a href='#' className='text-gray-300 hover:text-white transition-colors duration-200 text-sm sm:text-base'>Customer Services</a>
                <a href='#' className='text-gray-300 hover:text-white transition-colors duration-200 text-sm sm:text-base'>Services</a>
                <a href='#' className='text-gray-300 hover:text-white transition-colors duration-200 text-sm sm:text-base'>Cost Calculator</a>
              </ul>
            </div>
          </div>
        </div>
        
        {/* Social media icons */}
        <div className='flex justify-center space-x-4 sm:space-x-6 mt-8 sm:mt-10 mb-4 sm:mb-6'>
          <div className='w-10 h-10 sm:w-12 sm:h-12 bg-gray-800 rounded-full flex items-center justify-center hover:bg-blue-600 transition-colors duration-200 cursor-pointer'>
            <FaFacebook className='text-lg sm:text-xl text-white' />
          </div>
          <div className='w-10 h-10 sm:w-12 sm:h-12 bg-gray-800 rounded-full flex items-center justify-center hover:bg-pink-600 transition-colors duration-200 cursor-pointer'>
            <FaInstagram className='text-lg sm:text-xl text-white' />
          </div>
          <div className='w-10 h-10 sm:w-12 sm:h-12 bg-gray-800 rounded-full flex items-center justify-center hover:bg-blue-700 transition-colors duration-200 cursor-pointer'>
            <FaLinkedinIn className='text-lg sm:text-xl text-white' />
          </div>
          <div className='w-10 h-10 sm:w-12 sm:h-12 bg-gray-800 rounded-full flex items-center justify-center hover:bg-gray-600 transition-colors duration-200 cursor-pointer'>
            <FaXTwitter className='text-lg sm:text-xl text-white' />
          </div>
        </div>
      </div>
      
      {/* Bottom footer */}
      <div className='border-t border-gray-800'>
        <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 sm:py-6 flex flex-col sm:flex-row justify-between items-center space-y-3 sm:space-y-0'>
          <h3 className='text-gray-400 text-xs sm:text-sm'>&copy; 2025 Servihut Pvt.Ltd</h3>
          <ul className='flex space-x-4 sm:space-x-6 text-xs sm:text-sm'>
            <a href='#' className='text-gray-400 hover:text-white transition-colors duration-200'>Terms</a>
            <a href='#' className='text-gray-400 hover:text-white transition-colors duration-200'>Privacy</a>
            <a href='#' className='text-gray-400 hover:text-white transition-colors duration-200'>Company</a>
          </ul>
        </div>
      </div>
    </footer>
  )
}

export default Footer