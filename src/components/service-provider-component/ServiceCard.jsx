import { RiVerifiedBadgeFill } from "react-icons/ri";

function ServiceCard({img, name, isVerified, location, job, rating, completedJobs, aboutMe}) {
  const verified = isVerified ? <RiVerifiedBadgeFill className="text-sky-500 text-lg flex-shrink-0"/> : null
  const bgColor = job === 'Cleaner' ? 'bg-[#FF8000]' : job === 'Fumigator' ? 'bg-[#7B00FF]' : 'bg-[#4CAF50]'
  const jobDescriptions = ['Offices', 'Residential', 'Schools', 'Commercial', 'Deep Cleaning']

  return (
    <div className="bg-[#F2EBD9] flex flex-col items-center justify-between rounded-[20px] gap-y-4 p-6 shadow-md hover:shadow-xl  w-full max-w-sm mx-auto h-full hover:-translate-y-3 transition-all duration-300 ">
      {/* Profile Section */}
      <div className="text-center flex flex-col items-center space-y-3">
        <div className="w-20 h-20 flex-shrink-0">
          <img src={img} alt={`${name} avatar`} className="object-cover w-full h-full rounded-full border-2 border-[#4CAF50]"/>
        </div>
        <div className="space-y-1">
          <h2 className="flex items-center justify-center gap-x-2 font-bold text-[#315040] text-lg leading-tight">
            {name} 
            {verified}
          </h2>
          <p className="text-[#315040] text-sm">{location}</p>
          <button className={`rounded-[30px] px-5 py-2 text-[#F2EBD9] font-medium ${bgColor} hover:opacity-90 transition-opacity duration-200`}>
            {job}
          </button>
        </div>
      </div>

      {/* Rating Section */}
      <div className="text-center space-y-1">
        <div className="flex justify-center items-center gap-1">
          {[...Array(5)].map((_, i) => (
            <span key={i} className={`text-lg ${i < rating ? 'text-green-500' : 'text-gray-400'}`}>
              ★
            </span>
          ))}
        </div>
        <p className="text-sm text-[#315040] font-medium">
          {completedJobs} Job{completedJobs !== 1 ? 's' : ''} Completed
        </p>
      </div>

      {/* About Section */}
      <div className="w-full space-y-4">
        <div className="text-center">
          <p className="text-[#315040] leading-relaxed text-sm">{aboutMe}</p>
        </div>
        
        {/* Service Tags */}
        <div className="flex gap-2 flex-wrap justify-center">
          {jobDescriptions.slice(0, 3).map((description, i) => (
            <button 
              key={i}
              className="border border-[#B9684B] text-[#B9684B] px-3 py-1 rounded-lg text-xs hover:bg-[#B9684B] hover:text-[#F2EBD9] transition-colors duration-300"
            >
              {description}
            </button>
          ))}
        </div>
      </div>

      {/* Action Button */}
      <button className="bg-[#B9684B] text-white rounded-lg w-full p-3 font-medium hover:bg-[#A05A42] transition-colors duration-200 mt-auto">
        See More
      </button>
    </div>
  )
}

export default ServiceCard