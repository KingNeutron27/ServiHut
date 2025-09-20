import { Link } from 'react-router-dom'
import { IoChatbubbleEllipsesSharp } from "react-icons/io5";
import Footer from './Footer'
import ServiceCard from '../components/service-provider-component/ServiceCard';
import Avatar from '../assets/serviceprovider-image/avatar.png'

function ServiceProviderInfo() {
  return (
    <>
      <section className='p-4 sm:p-6 lg:p-5'>
        {/* Navigation Menu */}
        <div className='flex flex-wrap justify-center gap-4 sm:gap-6 my-4 sm:my-6' >
          <Link 
            to={'/FAQ'} 
            className='text-sm sm:text-base font-medium text-gray-700 hover:text-[#325141] relative before:content-[""] before:absolute before:bottom-0 before:left-0 before:w-0 before:h-0.5 before:bg-[#325141] hover:before:w-full before:transition-all before:duration-200'
          >
            FAQ
          </Link>
          <div className='flex items-center relative gap-2'>
            <Link 
              to={'/message'} 
              className='text-sm sm:text-base font-medium text-gray-700 hover:text-[#325141] relative before:content-[""] before:absolute before:bottom-0 before:left-0 before:w-0 before:h-0.5 before:bg-[#325141] hover:before:w-full before:transition-all before:duration-200'
            >
              Message
            </Link>
            <IoChatbubbleEllipsesSharp className='text-gray-600' />
            <span className='absolute -top-2 -right-2 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center font-bold'>
              6
            </span>
          </div>
          <Link 
            to={'/support'} 
            className='text-sm sm:text-base font-medium text-gray-700 hover:text-[#325141] relative before:content-[""] before:absolute before:bottom-0 before:left-0 before:w-0 before:h-0.5 before:bg-[#325141] hover:before:w-full before:transition-all before:duration-200'
          >
            Support
          </Link>
          <Link 
            to={'/booking'} 
            className='text-sm sm:text-base font-medium text-gray-700 hover:text-[#325141] relative before:content-[""] before:absolute before:bottom-0 before:left-0 before:w-0 before:h-0.5 before:bg-[#325141] hover:before:w-full before:transition-all before:duration-200'
          >
            My Booking
          </Link>
        </div>

        {/* Service Cards Grid */}
        <div className='grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4 sm:gap-6 max-w-7xl mx-auto mb-6 sm:mb-8'>
          <ServiceCard
            img={Avatar} 
            name={'John Doe'}
            isVerified={true} 
            location={'Lagos, LG'}
            job={'Cleaner'}
            rating={4}
            completedJobs={256}
            aboutMe={'Hello there! We are a professional, fast, flexible and yet affordable cleaning service providers that gives you a well disinfected and eco-friendly environment'}
          />
          <ServiceCard
            img={Avatar} 
            name={'Jane Smith'}
            isVerified={false} 
            location={'Enugu, EN'}
            job={'Fumigator'}
            rating={3}
            completedJobs={1}
            aboutMe={'Professional pest control specialist with years of experience in residential and commercial fumigation services'}
          />
          <ServiceCard
            img={Avatar} 
            name={'Ahmed Musa'}
            isVerified={true} 
            location={'Abuja, Abj'}
            job={'Cleaner'}
            rating={5}
            completedJobs={67}
            aboutMe={'Dedicated cleaning professional offering reliable and thorough cleaning services for homes and offices'}
          />
          <ServiceCard
            img={Avatar} 
            name={'Sarah Ekong'}
            isVerified={true} 
            location={'Calabar, CA'}
            job={'Painter'}
            rating={5}
            completedJobs={143}
            aboutMe={'Experienced painter specializing in interior and exterior painting with attention to detail and quality finishes'}
          />
          <ServiceCard
            img={Avatar} 
            name={'David Brown'}
            isVerified={true} 
            location={'Lagos, LG'}
            job={'Cleaner'}
            rating={5}
            completedJobs={298}
            aboutMe={'Top-rated cleaning service provider with a focus on eco-friendly products and exceptional customer satisfaction'}
          />
          <ServiceCard
            img={Avatar} 
            name={'Chioma James'}
            isVerified={true} 
            location={'Port Harcourt, PH'}
            job={'Cleaner'}
            rating={5}
            completedJobs={176}
            aboutMe={'Professional cleaning expert offering comprehensive cleaning solutions for residential and commercial properties'}
          />
        </div>
      </section>
      <Footer />
    </>
  )
}

export default ServiceProviderInfo