import { FaArrowRightLong } from "react-icons/fa6";

export default function HomeCard({ jobtitle, desc, img, className = '' }) {
  return (
    <div className={`bg-white rounded-xl shadow-md overflow-hidden hover:shadow-lg transition-shadow duration-300 h-full flex flex-col ${className}`}>
      <div className="h-48 sm:h-52 md:h-55 lg:h-64 overflow-hidden">
        <img
          src={img}
          alt={jobtitle}
          className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
        />
      </div>
      <div className="bg-[#325141] text-[#F2EBD9] p-4 sm:p-5 md:p-6 flex-grow flex flex-col">
        <h1 className="font-bold text-lg sm:text-xl md:text-2xl mb-2 sm:mb-3 leading-tight">{jobtitle}</h1>
        <p className="text-sm sm:text-base md:text-lg mb-4 sm:mb-5 md:mb-6 flex-grow leading-relaxed">{desc}</p>
        <button className="bg-[#B9684B] text-sm sm:text-base md:text-lg text-[#F2EBD9] flex justify-center items-center py-2.5 sm:py-3 px-4 sm:px-6 gap-2 sm:gap-3 rounded-full hover:bg-[#A55A42] transition-colors duration-200 w-full sm:w-auto">
          Get Started <FaArrowRightLong className="text-sm sm:text-base" />
        </button>
      </div>
    </div>
  );
}

export function FeaturesCard({ icon, title, body, isFirstCard, className = '' }) {
  const bgColor = isFirstCard ? 'bg-[#325141]' : 'bg-[#F3ECDA]';
  const textColor = isFirstCard ? 'text-[#F3ECDA]' : 'text-[#325141]';
  const iconBgColor = isFirstCard ? 'bg-[#F3ECDA]' : 'bg-[#325141]';
  const iconTextColor = isFirstCard ? 'text-[#325141]' : 'text-[#F3ECDA]';

  return (
    <div className={`${bgColor} ${textColor} p-3 sm:p-4 md:p-6 rounded-lg sm:rounded-xl shadow-md hover:shadow-lg transition-shadow duration-300 w-full max-w-sm sm:max-w-md md:max-w-lg ${className}`}>
      <div className="flex items-start gap-3 sm:gap-4">
        <span className={`text-base sm:text-lg md:text-xl ${iconTextColor} flex-shrink-0 rounded-full ${iconBgColor} p-2 sm:p-2.5 md:p-3`}>
          {icon}
        </span>
        <div className="min-w-0 flex-1">
          <h1 className={`uppercase font-bold text-sm sm:text-base md:text-xl ${textColor} mb-2 sm:mb-3 leading-tight`}>{title}</h1>
          <p className={`${textColor} leading-relaxed text-xs sm:text-sm md:text-base`}>{body}</p>
        </div>
      </div>
    </div>
  );
}

export function CustomerReviewCard({ img, name, occupation, review, className = '' }) {
  return (
    <div className={`bg-white p-4 sm:p-5 md:p-6 rounded-xl shadow-md hover:shadow-lg transition-shadow duration-300 w-full max-w-sm sm:max-w-md mx-auto ${className}`}>
      <div className="flex items-center gap-3 sm:gap-4 mb-3 sm:mb-4">
        <div className="w-12 h-12 sm:w-14 sm:h-14 md:w-16 md:h-16 rounded-full overflow-hidden flex-shrink-0">
          <img
            src={img}
            alt={name}
            className="w-full h-full object-cover"
          />
        </div>
        <div className="min-w-0 flex-1">
          <h2 className="font-bold text-base sm:text-lg text-[#325141] truncate">{name}</h2>
          <p className="text-[#315040] text-xs sm:text-sm truncate">{occupation}</p>
        </div>
      </div>
      <p className="text-[#315040] leading-relaxed italic text-sm sm:text-base">{review}</p>
    </div>
  );
}