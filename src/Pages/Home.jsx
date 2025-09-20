import { FaArrowRightLong, FaPaperclip } from "react-icons/fa6";
import { BiSupport } from "react-icons/bi";
import { ShieldCheck } from 'lucide-react';
import Cleaner from '../assets/homepage-images/cleaner.png';
import HomeCard from "../components/home-component/HomeCard";
import { FeaturesCard, CustomerReviewCard } from "../components/home-component/HomeCard";
import Footer from "./Footer";
import Interior from '../assets/homepage-images/interior-design.png';
import Fumigator from '../assets/homepage-images/fumigator.png';
import ElderlyCleaner from '../assets/homepage-images/woman-cleaner.png';
import Typist from '../assets/homepage-images/typist.jpg';
import MaleCleaner from '../assets/homepage-images/male-cleaner.jpg';
import BusinessOwner from '../assets/homepage-images/business-owner.jpg';
import Ceo from '../assets/homepage-images/CEO.jpg';
import Individual from '../assets/homepage-images/individual.jpg';
import '../css/Home.css';
import { useEffect } from "react";

const useScrollAnimation = () => {
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('animate');
            // Optional: Stop observing after animation triggers
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.1,
        rootMargin: '-50px 0px -50px 0px'
      }
    );

    // Fixed selector to match the classes you're actually using
    const elements = document.querySelectorAll('.fade-in-left, .fade-in-right, .fade-in-up, .scale-in, .slide-up, .slide-left');
    
    elements.forEach((el) => {
      observer.observe(el);
    });

    return () => {
      elements.forEach((el) => {
        observer.unobserve(el);
      });
    };
  }, []);
};

function Home() {
  useScrollAnimation()
  return (
    <>
      <section className="min-h-screen bg-gray-50">
        {/* Hero Header */}
        <header className="bg-[#F2EBD9] flex flex-col md:flex-row items-stretch min-h-[500px] md:min-h-[600px] overflow-hidden">
          <div className="flex-1 order-2 md:order-1 text-center md:text-left fade-in-left p-4 sm:p-6 md:p-8 flex flex-col justify-center -mt-18">
            <h1 className="text-[#6B856C] text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-bold mb-4 sm:mb-6 leading-tight">
              Are you looking for <span className="text-[#325141]">Cleaners</span> for your home
            </h1>
            <p className="mb-4 sm:mb-6 text-[#315040] text-base sm:text-lg md:text-xl lg:text-2xl leading-relaxed">
              Discover a world of exceptional cleaners <br className="hidden sm:block" />curated just for you.
            </p>
            <button className="bg-[#B9684B] text-sm sm:text-base md:text-lg text-[#F2EBD9] flex justify-center items-center py-2.5 sm:py-3 px-4 sm:px-6 gap-2 sm:gap-3 rounded-full hover:bg-[#A55A42] transition-colors duration-200 mx-auto md:mx-0 mb-5 md:mb-0 w-50">
              Get Started <FaArrowRightLong />
            </button>
          </div>
          <div className="flex-1/10 order-1 md:order-2 fade-in-right relative flex items-end justify-center md:justify-end">
            <img
              src={Cleaner}
              alt="A picture of a Cleaner"
              className="w-full h-full object-contain object-bottom md:object-right-bottom max-w-none"
              style={{minHeight: '100px'}}
            />
          </div>
        </header>

        {/* Main Content */}
        <section className="p-4 sm:p-6 md:p-8 pb-0">
          {/* Specialized Services Section */}
          <div className="mb-6 sm:mb-8 mt-4 sm:mt-5 fade-in-up">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-[#325141] mb-3 sm:mb-4 text-center md:text-left">
              Specialized Services
            </h2>
            <p className="text-[#315040] text-base sm:text-lg max-w-4xl leading-relaxed text-center md:text-left mx-auto md:mx-0">
              Servihut offers a diverse range of home fixing services, from Home/office cleaning to Fumigation, Interior design.
              Giving your Space a touch that reflects style and a conducive Environment.
            </p>
          </div>

          {/* Services Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 md:gap-8 max-w-7xl mx-auto mb-6 sm:mb-8">
            <HomeCard
              img={Interior}
              jobtitle={'Interior Design'}
              desc={'Transforming Spaces into Stories - Thoughtfully Designed Interiors that Reflect Your Style and Inspire Everyday Living.'}
              className="scale-in stagger-1"
            />
            <HomeCard
              img={ElderlyCleaner}
              jobtitle={'Cleaning You Can Trust'}
              desc={'Professional cleaning services that ensure your home is spotless and healthy. Reliable, thorough, and tailored to your needs.'}
              className="scale-in stagger-2"
            />
            <HomeCard
              img={Fumigator}
              jobtitle={'Fumigation'}
              desc={'Comprehensive pest control solutions to protect your home and family. Safe, effective, and environmentally conscious treatments.'}
              className="scale-in stagger-3"
            />
          </div>

          {/* Typist Banner */}
          <div className="mt-6 sm:mt-8 relative fade-in-up">
            <div className="relative">
              <img
                src={Typist}
                alt="A picture of a typist"
                className="w-full h-100 sm:h-80 md:h-96 lg:h-120 object-cover rounded-lg sm:rounded-[20px]"
              />
              <div className="absolute inset-0 bg-black/30 rounded-lg sm:rounded-[20px] md:hidden"></div>
            </div>
            <div className="bg-[#6B856C]/90 md:bg-[#6B856C]/70 backdrop-blur-md rounded-lg sm:rounded-[20px] absolute inset-0 md:relative md:bottom-auto p-4 sm:p-6 md:p-8 flex flex-col justify-center md:justify-start lg:bg-[#6B856C]/70 lg:backdrop-blur-md lg:rounded-[20px] lg:absolute lg:top-63 lg:px-8 lg:py-4">
              <button className="rounded-full py-2 sm:py-3 px-4 sm:px-6 text-[#315040] bg-white text-sm sm:text-base md:text-xl mb-4 sm:mb-6 self-start">
                For Services
              </button>
              <div className="md:flex md:items-center md:justify-center gap-6">
                <div className="md:w-3/5 mb-4 md:mb-0">
                  <h1 className="text-[#F2EBD9] uppercase font-bold text-2xl sm:text-3xl md:text-4xl lg:text-5xl leading-tight">
                    Find Outstanding Workmanship
                  </h1>
                </div>
                <div className="md:w-3/5">
                  <p className="text-[#F2EBD9] leading-relaxed text-sm sm:text-base md:text-lg font-semibold">
                    The Outstanding workmanship displayed in the intricate craftmanship of the hand-carved wooden furniture,
                    meticulously detailed with ornate patterns and flawless finishes, is a testament to the service providers
                    exceptional skill and dedication to their job.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Why Choose Us Section */}
          <section className="pt-6 sm:pt-8 relative fade-in-up">
            <div className="text-center mb-8 sm:mb-12">
              <h1 className="uppercase text-2xl sm:text-3xl md:text-4xl font-bold text-[#325141] mb-3 sm:mb-4">
                Why Choose Us?
              </h1>
              <p className="text-[#315040] text-base sm:text-lg max-w-4xl mx-auto leading-relaxed px-4">
                Choose us for unmatched quality, exceptional service and a commitment to exceeding your expectations every time
              </p>
            </div>

            {/* Desktop: Features overlay on image */}
            <div className="hidden lg:block relative w-full h-96 lg:h-160 mb-16">
              <img
                src={MaleCleaner}
                alt="A young male cleaner"
                className="w-full h-full object-cover rounded-lg"
              />
              <div className="absolute inset-0 bg-black/20 rounded-lg"></div>
              <div className="absolute inset-0 flex items-center justify-start p-8">
                <div className="grid grid-rows-3 gap-4 max-w-lg">
                  <FeaturesCard
                    isFirstCard={true}
                    icon={<FaPaperclip />}
                    title="Seamless Collaboration"
                    body="Our User-Friendly Platform ensures a seamless collaboration experience. communicate with sellers, share files and track project progress effortlessly."
                    className="slide-left stagger-1"
                  />
                  <FeaturesCard
                    isFirstCard={false}
                    icon={<BiSupport />}
                    title="Quality Assurance"
                    body="Join a vibrant community of service providers and clients who are passionate about their work. Our support team is available to assist you whenever you need help or have questions."
                    className="slide-left stagger-2"
                  />
                  <FeaturesCard
                    isFirstCard={false}
                    icon={<ShieldCheck />}
                    title="Flexible Scheduling"
                    body="Your safety and security are our top priorities. We implement robust measures to protect your data and financial transactions."
                    className="slide-left stagger-3"
                  />
                </div>
              </div>
            </div>

            {/* Mobile/Tablet: Image and features stacked */}
            <div className="lg:hidden mb-8 sm:mb-12">
              <div className="mb-6 sm:mb-8">
                <img
                  src={MaleCleaner}
                  alt="A young male cleaner"
                  className="w-full h-64 sm:h-80 object-cover rounded-lg fade-in"
                />
              </div>
              <div className="space-y-4 sm:space-y-6">
                <FeaturesCard
                  isFirstCard={true}
                  icon={<FaPaperclip />}
                  title="Seamless Collaboration"
                  body="Our User-Friendly Platform ensures a seamless collaboration experience. communicate with sellers, share files and track project progress effortlessly."
                  className="slide-up stagger-1"
                />
                <FeaturesCard
                  isFirstCard={false}
                  icon={<BiSupport />}
                  title="Quality Assurance"
                  body="Join a vibrant community of service providers and clients who are passionate about their work. Our support team is available to assist you whenever you need help or have questions."
                  className="slide-up stagger-2"
                />
                <FeaturesCard
                  isFirstCard={false}
                  icon={<ShieldCheck />}
                  title="Flexible Scheduling"
                  body="Your safety and security are our top priorities. We implement robust measures to protect your data and financial transactions."
                  className="slide-up stagger-3"
                />
              </div>
            </div>
          </section>
        </section>

        {/* Customer Reviews Section */}
        <section className="p-4 sm:p-6 md:p-8 bg-gray-300 mx-4 sm:mx-6 md:mx-8 rounded-lg fade-in-up">
          <div className="text-center mb-6 sm:mb-8">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-[#325141] mb-3 sm:mb-4">
              What Our Customers Say
            </h2>
            <p className="text-[#315040] text-base sm:text-lg max-w-4xl mx-auto leading-relaxed px-4">
              Don't just take our word for it - hear from our satisfied customers
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 md:gap-8 max-w-7xl mx-auto">
            <CustomerReviewCard
              img={BusinessOwner}
              name="Maryrose Willison"
              occupation="Business owner"
              review="I recently hired a cleaner for a project and I couldn't be happier with the results. Their work exceeded my expectations in every way. Communication was smooth, deadlines were met, and the quality was outstanding. I highly recommend this platform to anyone looking for top-notch skills and professionalism."
              className="scale-in stagger-1"
            />
            <CustomerReviewCard
              img={Ceo}
              name="Thomas Ikechukwu"
              occupation="CEO at Dutch Ltd"
              review="I recently hired a cleaner for a project and I couldn't be happier with the results. Their work exceeded my expectations in every way. Communication was smooth, deadlines were met, and the quality was outstanding. I highly recommend this platform to anyone looking for top-notch skills and professionalism"
              className="scale-in stagger-2"
            />
            <CustomerReviewCard
              img={Individual}
              name="Adedayo Tunde"
              occupation="An Individual"
              review="I recently hired a cleaner for a project and I couldn't be happier with the results. Their work exceeded my expectations in every way. Communication was smooth, deadlines were met, and the quality was outstanding. I highly recommend this platform to anyone looking for top-notch skills and professionalism"
              className="scale-in stagger-3"
            />
          </div>
        </section>
      </section>

      {/* Footer */}
      <Footer />
    </>
  );
}

export default Home;