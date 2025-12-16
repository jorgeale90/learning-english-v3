import { useTranslation } from 'react-i18next';
import { useEffect } from 'react';
import AOS from 'aos';
import 'aos/dist/aos.css';

const Hero = () => {
  const { t } = useTranslation();

  useEffect(() => {
    AOS.init({
      duration: 1000,
      once: true
    });
  }, []);

  const handleScrollToExercises = () => {
    const element = document.querySelector('#exercises');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div id="home" className="bg-cream pt-24 md:pt-28">
      <div className="max-w-screen-xl px-8 mx-auto flex flex-col lg:flex-row items-start">
        <div className="flex flex-col w-full lg:w-6/12 justify-center lg:pt-12 items-start text-center lg:text-left mb-5 md:mb-0">
          <h1 data-aos="fade-right" className="my-4 text-5xl font-bold leading-tight text-darken">
            <span className="text-yellow-500">{t('hero.title')}</span>
            <br />
            {t('hero.subtitle')}
          </h1>
          <p data-aos="fade-down" data-aos-delay="300" className="leading-normal text-2xl mb-8">
            {t('hero.description')}
          </p>
          <div data-aos="fade-up" data-aos-delay="700" className="w-full md:flex items-center justify-center lg:justify-start md:space-x-5">
            <button 
              onClick={handleScrollToExercises}
              className="lg:mx-0 bg-yellow-500 text-white text-xl font-bold rounded-full py-4 px-9 focus:outline-none transform transition hover:scale-110 duration-300 ease-in-out"
            >
              {t('hero.cta')}
            </button>
          </div>
        </div>

        <div className="w-full lg:w-6/12 lg:-mt-10 relative">
          <img data-aos="fade-up" className="w-10/12 mx-auto 2xl:-mb-20" src="/img/girl.png" alt="Student learning" />

          <div data-aos="fade-up" data-aos-delay="300" className="absolute top-20 -left-6 sm:top-32 sm:left-10 md:top-40 md:left-16 lg:-left-0 lg:top-52 floating-4">
            <div className="bg-white bg-opacity-80 rounded-lg p-4 shadow-lg">
              <p className="text-sm font-semibold">📚 Cultural Context</p>
            </div>
          </div>

          <div data-aos="fade-up" data-aos-delay="400" className="absolute top-20 right-10 sm:right-24 sm:top-28 md:top-36 md:right-32 lg:top-32 lg:right-16 floating">
            <div className="bg-red-400 rounded-lg p-4 shadow-lg">
              <p className="text-white text-sm font-semibold">💬 Idioms</p>
            </div>
          </div>

          <div data-aos="fade-up" data-aos-delay="500" className="absolute bottom-14 -left-4 sm:left-2 sm:bottom-20 lg:bottom-24 lg:-left-4 floating">
            <div className="bg-white bg-opacity-80 rounded-lg p-4 shadow-lg">
              <p className="text-sm font-semibold">🎯 Practice</p>
            </div>
          </div>

          <div data-aos="fade-up" data-aos-delay="600" className="absolute bottom-20 md:bottom-48 lg:bottom-52 -right-6 lg:right-8 floating-4">
            <div className="bg-white bg-opacity-80 rounded-lg p-3 shadow-lg">
              <p className="text-sm font-semibold">⭐ Learn</p>
            </div>
          </div>
        </div>
      </div>

      <div className="text-white -mt-14 sm:-mt-24 lg:-mt-36 z-40 relative">
        <svg className="xl:h-40 xl:w-full" data-name="Layer 1" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 120" preserveAspectRatio="none">
          <path d="M600,112.77C268.63,112.77,0,65.52,0,7.23V120H1200V7.23C1200,65.52,931.37,112.77,600,112.77Z" fill="currentColor"></path>
        </svg>
        <div className="bg-white w-full h-20 -mt-px"></div>
      </div>
    </div>
  );
};

export default Hero;
