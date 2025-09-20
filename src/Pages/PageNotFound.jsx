import { BiSolidError } from "react-icons/bi";
import { useNavigate } from "react-router-dom";

function PageNotFound() {
  const navigate = useNavigate()
  
  return (
    <div className="min-h-screen bg-gradient-to-br from-[#F2EBD9] to-[#E8DCC6] flex items-center justify-center px-4 sm:px-6 lg:px-8">
      <div className="max-w-md w-full text-center">
        {/* Error Icon and 404 */}
        <div className="mb-8">
          <div className="flex items-center justify-center mb-4">
            <BiSolidError className="text-6xl sm:text-7xl text-[#325141] animate-pulse" />
          </div>
          <h1 className="text-6xl sm:text-7xl font-bold text-[#325141] mb-6 select-none">
            404
          </h1>
        </div>

        {/* Error Message */}
        <div className="mb-8">
          <h2 className="text-2xl sm:text-3xl font-bold text-[#325141] mb-4">
            Page Not Found
          </h2>
          <p className="text-gray-600 text-lg leading-relaxed px-4">
            Oops! The page you're looking for seems to have wandered off. It might have been moved, deleted, or you entered the wrong URL.
          </p>
        </div>

        {/* Action Button */}
        <div className="space-y-4">
          <button 
            onClick={() => navigate('/')}
            className="w-full bg-[#325141] text-white py-3 px-6 rounded-lg font-medium hover:bg-[#2a4337] transition-colors duration-200 transform hover:scale-105 active:scale-95"
          >
            Go Back Home
          </button>
          
          <button 
            onClick={() => navigate(-1)}
            className="w-full border-2 border-[#325141] text-[#325141] py-3 px-6 rounded-lg font-medium hover:bg-[#325141] hover:text-white transition-colors duration-200"
          >
            Go Back
          </button>
        </div>

        {/* Additional Help */}
        <div className="mt-8 p-4 bg-white/50 rounded-lg border border-[#325141]/20">
          <p className="text-sm text-gray-600">
            If you think this is a mistake, please{' '}
            <button 
              onClick={() => navigate('/support')}
              className="text-[#325141] hover:underline font-medium"
            >
              contact support
            </button>
          </p>
        </div>
      </div>
    </div>
  )
}

export default PageNotFound