import { useState, useEffect } from 'react';

function WeddinTimer() {
  const weddingDate = new Date('2026-07-18T15:00:00');

  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0
  });

  useEffect(() => {
    const calculateTimeLeft = () => {
      const now = new Date().getTime();
      const difference = weddingDate.getTime() - now;

      if (difference > 0) {
        setTimeLeft({
          days: Math.floor(difference / (1000 * 60 * 60 * 24)),
          hours: Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
          minutes: Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60)),
          seconds: Math.floor((difference % (1000 * 60)) / 1000)
        });

      }
    };
    calculateTimeLeft();
    const timer = setInterval(calculateTimeLeft, 1000);

    return () => clearInterval(timer);
  }, []);


  return (
    <div className='w-full '>
      <div className='py-8 text-center bg-[#40503D]'>
        <div className='flex items-center justify-center min-h-[100px]'>
          <h2 className='text-xl sm:text-2xl md:text-4xl text-white p-3' style={{ fontFamily: 'Sorts Mill Goudy' }}>
            Räkna ner till vår stora dag
          </h2>
        </div>
        {/* Stay in row until really small, then 2x2 */}
        <div className='flex flex-wrap justify-center items-start gap-3 xs:gap-4 sm:gap-8 md:gap-18'>
          {/* Days */}
          <div className='flex flex-col items-center min-w-[70px]'>
            <div className='text-xl sm:text-2xl md:text-4xl font-light text-white' style={{ fontFamily: 'Sorts Mill Goudy' }}>
              {timeLeft.days}
            </div>
            <div className='text-xs sm:text-sm md:text-base text-white mt-2 tracking-wider uppercase' style={{ fontFamily: 'Sorts Mill Goudy' }}>
              Dagar
            </div>
          </div>
          {/* Hours */}
          <div className='flex flex-col items-center min-w-[70px]'>
            <div className='text-xl sm:text-2xl md:text-4xl font-light text-white' style={{ fontFamily: 'Sorts Mill Goudy' }}>
              {timeLeft.hours}
            </div>
            <div className='text-xs sm:text-sm md:text-base text-white mt-2 tracking-wider uppercase' style={{ fontFamily: 'Sorts Mill Goudy' }}>
              Timmar
            </div>
          </div>
          {/* Minutes */}
          <div className='flex flex-col items-center min-w-[70px]'>
            <div className='text-xl sm:text-2xl md:text-4xl font-light text-white' style={{ fontFamily: 'Sorts Mill Goudy' }}>
              {timeLeft.minutes}
            </div>
            <div className='text-xs sm:text-sm md:text-base text-white mt-2 tracking-wider uppercase' style={{ fontFamily: 'Sorts Mill Goudy' }}>
              Minuter
            </div>
          </div>
          {/* Seconds */}
          <div className='flex flex-col items-center min-w-[70px]'>
            <div className='text-xl sm:text-2xl md:text-4xl font-light text-white' style={{ fontFamily: 'Sorts Mill Goudy' }}>
              {timeLeft.seconds}
            </div>
            <div className='text-xs sm:text-sm md:text-base text-white mt-2 tracking-wider uppercase' style={{ fontFamily: 'Sorts Mill Goudy' }}>
              Sekunder
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
export default WeddinTimer;
