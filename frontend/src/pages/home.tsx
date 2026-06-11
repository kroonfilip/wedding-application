import { useEffect, useState } from 'react';
import RSVPModal from '../components/rsvp/RSVPModal';
import LocationModal from '../components/location/location';
import AccomodationModal from '../components/accomodation/accomodation';
import InformationModal from '../components/information/information';
import Navbar from '../components/navbar/navbar';
import EnvelopeComponent from '../components/greeting/greeting';  // Direct import
import InformationCard from '../components/greeting/informationCard';
import imageFirst from '../assets/landscape.png';


function HomePage() {
  const [showRSVP, setShowRSVP] = useState<boolean>(false);
  const [showLocation, setShowLocation] = useState<boolean>(false);
  const [showAccomodation, setShowAccomodation] = useState<boolean>(false);
  const [showInformation, setShowInformation] = useState<boolean>(false);
  const [greetingOpacity, setGreetingOpacity] = useState(1);

  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY;
      const vh = window.innerHeight;

      const fadeStart = vh * 0.7;
      const fadeEnd = vh * 0.8;

      if (scrollY < fadeStart) {
        setGreetingOpacity(1);
      } else if (scrollY > fadeEnd) {
        setGreetingOpacity(0);
      } else {
        const progress = (scrollY - fadeStart) / (fadeEnd - fadeStart);
        setGreetingOpacity(1 - progress);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className='max-w-[925px] mx-auto  w-[90%] md:w-auto overflow-x-hidden '
      style={{
        boxShadow: '-10px 0 10px rgba(0,0,0,0.35), 10px 0 10px rgba(0,0,0,0.35), 0 -10px 10px rgba(0,0,0,0.35)',


      }}
    >
      <Navbar
        onRSVPClick={() => setShowRSVP(true)}
        onLocationClick={() => setShowLocation(true)}
        onAccomodationClick={() => setShowAccomodation(true)}
        onInformationClick={() => setShowInformation(true)}

      />


      <section className="relative min-h-[80vh] w-full flex flex-col items-center justify-center bg-cover bg-center bg-no-repeat "
        style={{
          opacity: greetingOpacity,
          transition: 'opacity 0.2s ease-out',
          pointerEvents: greetingOpacity < 0.1 ? 'none' : 'auto',
          backgroundImage: `url(${imageFirst})`,


        }}>


        <div className="z-10 mt-35">
          <EnvelopeComponent />
        </div>

        <div className='text-center items-center flex flex-col'>
          <h2 className='text-3xl' style={{ fontFamily: 'Pinyon Script' }}>
            Sireköpinge Kyrka
          </h2>
          <h2 className='text-2xl' style={{ fontFamily: 'Sorts Mill Goudy' }}>
            18 Juli 2026
          </h2>
        </div>


      </section>

      <section className='relative min-h-screen w-full flex items-center justify-center bg-cover bg-center'
      >
        <div className='relative z-20 w-full'>
          <InformationCard />
        </div>
      </section>




      <RSVPModal isOpen={showRSVP} onClose={() => setShowRSVP(false)} />
      <LocationModal isOpen={showLocation} onClose={() => setShowLocation(false)} />
      <AccomodationModal isOpen={showAccomodation} onClose={() => setShowAccomodation(false)} />
      <InformationModal isOpen={showInformation} onClose={() => setShowInformation(false)} />
    </div>
  );
}

export default HomePage;
