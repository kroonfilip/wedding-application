import './informationCard.css';
import { useState } from 'react';


import DetailsSection from './details';
import WeddingTimer from '../timer/timer.tsx';
import RSVPModal from '../rsvp/RSVPModal.tsx';
import AccomodationModal from '../accomodation/accomodation.tsx';

function IformationCard() {
  const [showRSVP, setShowRSVP] = useState<boolean>(false);
  const [showAccommodation, setShowAccommodation] = useState<boolean>(false);

  return (
    <>

      <div className='flex flex-col items-center justify-center  w-full relative'>


        <div
          className='max-w-[925px] mx-auto   md:w-auto bg-[#F4F2EF]'
        >


          <div id="details-section" >
            <DetailsSection onRSVPClick={() => setShowRSVP(true)} onAccommodationClick={() => setShowAccommodation(true)} />

          </div>

          <WeddingTimer />

        </div>

        <RSVPModal isOpen={showRSVP} onClose={() => setShowRSVP(false)} />
        <AccomodationModal isOpen={showAccommodation} onClose={() => setShowAccommodation(false)} />
      </div>
    </>
  );
}
export default IformationCard;
