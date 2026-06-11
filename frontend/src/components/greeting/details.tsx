import CoupleImage from '../../assets/g_j.png';
import PaperPattern from '../../assets/FILE_8523.svg';
import landScapeImage from '../../assets/landscape_flat.png';
import infoImage from '../../assets/info_image.png';

interface Props {
  onRSVPClick: () => void;
  onAccommodationClick: () => void;
}
function DetailsSection({ onRSVPClick, onAccommodationClick }: Props) {
  return (
    <div className="min-h-screen bg-cover flex flex-col items-center">

      {/* First section -  */}
      <div className="w-full">

        <div className="grid grid-cols-2 md:grid-cols-2 gap-0  md:min-h-[400px]">

          {/* Left half -  */}
          <div className="bg-[#40503D] flex items-center justify-center p-10 sm:p-12 md:p-22">
            <img
              src={CoupleImage}
              alt='couple'
              className='w-full h-auto shadow-xl'
            />
          </div>

          {/* Right half */}
          <div className="flex flex-col items-center justify-center p-1 px-6 sm:p-6 md:p-12 relative sm:px-8 md:px-14">
            <img
              src={PaperPattern}
              alt='paper pattern '
              className='absolute inset-0 h-full w-full object-cover'
            />
            <h2
              style={{ fontFamily: 'Pinyon Script' }}
              className="text-[10px] sm:text-xl md:text-2xl font-normal text-[#40503D] mb-1 tracking-wide text-center relative"

            >
              En sommardag i juli säger vi ja
              <span className='block'> till varandra - och till ett liv tillsammans. </span>
            </h2>
            <h2
              style={{ fontFamily: 'Pinyon Script' }}
              className="text-[10px] sm:text-xl md:text-2xl font-normal text-[#40503D] mb-4 tracking-wide text-center relative"
            >
              Vi längtar efter att samla familj och vänner för en dag av kärlek och skratt, och en lång sommarkväll som övergår i dans och fest.
            </h2>
          </div>

        </div>
      </div>

      <div className="relative h-[680px] sm:h-[650px] md:h-[680px] w-full">

        {/* Background image - full width */}
        <img
          src={landScapeImage}
          alt='landscape'
          className='w-full h-full object-cover'
        />

        {/* Overlay content with gap */}
        <div className="absolute inset-0 m-8 sm:m-6 md:m-10 bg-[#40503D]/90 flex flex-col items-center justify-center text-center p-4 sm:p-6">
          <div className='absolute top-4 sm:top-2 md:top-4 left-1/2 -translate-x-1/2 z-10'>
            <h2 className='text-lg sm:text-2xl md:text-2xl text-white tracking-[3px] whitespace-nowrap' style={{ fontFamily: 'Sorts Mill Gould' }}>VÅR BRÖLLOPSDAG</h2>
          </div>

          <h2 className="text-l md:text-xl text-white mb-2 mt-10 tracking-[2px]" style={{ fontFamily: 'Sorts Mill Gould' }}>
            VIGSEL
          </h2>
          <p className='text-sm sm:text-md md:text-lg text-[#f2faf5]' style={{ fontFamily: 'Sorts Mill Goudy' }}>
            Kl 16.00
          </p>
          <p className='text-sm sm:text-md md:text-lg text-[#f2faf5]' style={{ fontFamily: 'Sorts Mill Goudy' }}>
            18 Juli 2026
          </p>
          <h3 className='text-sm sm:text-lg md:text-xl text-[#f2faf5] mb-8 sm:mb-4' style={{ fontFamily: 'Sort Mill Gould' }}>
            Sireköpinge Kyrka
          </h3>
          <h2 className="text-l sm:text-xl md:text-2xl text-white mb-2 tracking-[2px] mt-2" style={{ fontFamily: 'Sorts Mill Gould' }}>
            MINGEL
          </h2>
          <h3 className='text-sm sm:text-xl md:text-xl text-[#f2faf5] sm:mb-3' style={{ fontFamily: 'Sort Mill Gould' }}>
            Tågarp Hedegården
          </h3>
          <p className='text-xs sm:text-md md:text-base text-[#f2faf5] mb-4 text-center p-1 px-8 md:px-8 md:max-w-2xl' style={{ fontFamily: 'Sorts Mill Goudy' }}>
            Efter vigseln fortsätter firandet på landet med middag och fest i sommarkvällen.
            <br /> Gemensam buss avgår från kyrkan till lokalen för den som anmält sin plats i sin OSA.
            <br /> Det går också bra att ta sig dit på egen hand.
          </p>



          <h2 className="text-l sm:text-xl md:text-2xl text-white mb-2 tracking-[2px] mt-2" style={{ fontFamily: 'Sorts Mill Gould' }}>
            MIDDAG
          </h2>
          <p className='text-xs sm:text-md md:text-base text-[#f2faf5] mb-2 text-center p-1 px-8 md:px-8 md:max-w-2xl' style={{ fontFamily: 'Sorts Mill Goudy' }}>
            När alla har samlats fortsätter kvällen med middag, tal och skratt runt borden.
          </p>
          <h2 className="text-l sm:text-xl md:text-2xl text-white mb-2 tracking-[2px] mt-2" style={{ fontFamily: 'Sorts Mill Gould' }}>
            FEST
          </h2>
          <p className='text-xs sm:text-md md:text-base text-[#f2faf5] mb-2 text-center p-1 px-8 md:px-8 md:max-w-2xl' style={{ fontFamily: 'Sorts Mill Goudy' }}>
            Efter middagen fortsätter kvällen med dans, musik och firande långt in på sommarkvällen.
          </p>

        </div>
      </div>
      {/* Icons section */}
      <div className="w-full">

        <div className="grid grid-cols-1 md:grid-cols-2  min-h-[150px] sm:min-h-[300px] md:min-h-[400px]">
          <div className="flex flex-col items-center justify-center p-2 md:p-12 relative">
            <img
              src={PaperPattern}
              alt='paper pattern '
              className='absolute inset-0 h-full w-full object-cover'
            />
            <h2
              style={{ fontFamily: 'Sorts Mill Goudy' }}
              className="text-2xl md:text-3xl font-normal text-[#40503D] mb-1 tracking-wide text-center relative"
            >
              O.S.A
            </h2>
            <p className='text-base text-center text-[#40503D] relative mb-1' style={{ fontFamily: 'Sorts Mill Goudy' }}>
              Svar önskas senast 1 Juni 2026.
            </p>
            <button onClick={onRSVPClick} className='text-lg text-center text-[#40503D] relative cursor-pointer' style={{ fontFamily: 'Sorts Mill Goudy', textDecoration: 'underline' }}>
              LÄMNA SVAR
            </button >
          </div>

          {/* Left half -  */}
          <div className="bg-[#40503D] flex flex-col items-center justify-center p-4 md:p-12 relative">
            <h2
              style={{ fontFamily: 'Sorts Mill Goudy' }}
              className="text-2xl md:text-3xl font-normal text-[#f2faf5] mb-1 tracking-wide text-center relative"
            >
              Scenen är din!
            </h2>
            <p className='text-base text-center text-[#f2faf5] relative' style={{ fontFamily: 'Sorts Mill Goudy' }}>
              Vi välkomnar tal, minnen och
            </p>
            <p className='text-base text-center text-[#f2faf5] relative mb-4' style={{ fontFamily: 'Sorts Mill Goudy' }}>
              överraskningar under middagen.
            </p>






          </div>

        </div>
      </div>

      <div className='relative h-[900px] sm:h-[550px] md:h-[700px] lg:h-[800px] w-full'>
        <img
          src={infoImage}
          alt='landscape'
          className='w-full h-full object-cover'
        />

        {/* Overlay - add overflow-y-auto for scrolling */}
        <div className="absolute inset-0 m-8 sm:m-6 md:m-10 bg-[#40503D]/90 flex flex-col items-center text-center p-4 sm:p-6 md:p-8 overflow-y-auto">

          <div className='sticky top-0 bg-[#40503D]/95 w-full py-4 z-10'>
            <h2 className='text-lg sm:text-2xl md:text-3xl text-white tracking-[3px] whitespace-nowrap' style={{ fontFamily: 'Sorts Mill Gould' }}>
              INFORMATION
            </h2>
          </div>

          {/* Content wrapper with max-width */}
          <div className='w-full max-w-3xl space-y-4 md:space-y-6 mt-4'>

            <div>
              <h2 className="text-sm md:text-xl text-white mb-2 tracking-[2px]" style={{ fontFamily: 'Sorts Mill Gould' }}>
                VAD SKA JAG HA PÅ MIG?
              </h2>
              <p className='text-xs md:text-base text-[#f2faf5] px-4 md:px-8' style={{ fontFamily: 'Sorts Mill Goudy' }}>
                Vi ser så mycket fram emot att få se er alla uppklädda och festfina.
                <br />Klädkoden är mörk kostym.
                <br /> För herrar: kostym - gärna i mörk nyans men välj färg och still
                som känns rätt för dig.
                <br /> För damer: Lång- eller ankellång klänning, eller annan festlig klädsel.
              </p>
            </div>

            <div>
              <h2 className="text-sm md:text-xl text-white mb-2 tracking-[2px]" style={{ fontFamily: 'Sorts Mill Gould' }}>
                ÄR BARN VÄLKOMNA?
              </h2>
              <p className='text-xs md:text-base text-[#f2faf5] px-4 md:px-8' style={{ fontFamily: 'Sorts Mill Goudy' }}>
                Vi har valt att fira denna dagen i vuxet sällskap.
                <br />Vi hoppas därför att ni kan ta tillfället i akt att njuta av en festkväll tillsammans med oss.
              </p>
            </div>

            <div>
              <h2 className="text-sm md:text-xl text-white mb-2 tracking-[2px]" style={{ fontFamily: 'Sorts Mill Gould' }}>
                VAD ÖNSKAR SIG BRUDPARET?
              </h2>
              <p className='text-xs md:text-base text-[#f2faf5] px-4 md:px-8' style={{ fontFamily: 'Sorts Mill Goudy' }}>
                Istället för saker önskar vi oss minnen.
                <br />Nästa vår drömmer vi om en bröllopsresa till Japan - ett äventyr vi länge velat göra tillsammans.
                <br />Bidrag till resan ges gärna via Swish eller lämnas på plats.
                <br />Arigato!
              </p>
            </div>

            <div>
              <h2 className="text-sm md:text-xl text-white mb-2 tracking-[2px]" style={{ fontFamily: 'Sorts Mill Gould' }}>
                HUR TAR JAG MIG HEM?
              </h2>
              <p className='text-xs md:text-base text-[#f2faf5] px-4 md:px-8' style={{ fontFamily: 'Sorts Mill Goudy' }}>
                Festlokalen ligger ute på landet, så bil eller taxi är det enklaste sättet att ta sig hem.
                <br />För er som kör finns parkering vid lokalen, det går bra att ställa bilen hämta nästa dag.
                <br />Många gäster kommer att resa åt samma håll - så samåk eller dela gärna taxi om möjligheten finns.
                <br />Om du själv reser eller har svårt att ordna skjuts är du varmt välkommen att höra av dig till oss, så försöker vi hjälpa till att matcha ihop med någon annan gäst.
              </p>
            </div>

            <div>
              <h2 className="text-sm md:text-xl text-white mb-2 tracking-[2px]" style={{ fontFamily: 'Sorts Mill Gould' }}>
                VART KAN JAG ÖVERNATTA?
              </h2>
              <p className='text-xs md:text-base text-[#f2faf5] px-4 md:px-8' style={{ fontFamily: 'Sorts Mill Goudy' }}>
                För den som reser lite längre har vi samlat några förslag på boenden här på hemsidan.
                <br />Ni hittar dem under fliken{' '}
                <span
                  onClick={onAccommodationClick}
                  className="underline hover:text-white transition-colors cursor-pointer"
                >
                  Boende
                </span>.
                <br />Vi rekommenderar att boka i god tid.
              </p>
            </div>

            <div>
              <h2 className="text-sm md:text-xl text-white mb-2 tracking-[2px]" style={{ fontFamily: 'Sorts Mill Gould' }}>
                FINNS DET VIKTIGA TIDER ATT PASSA?
              </h2>
              <p className='text-xs md:text-base text-[#f2faf5] px-4 md:px-8' style={{ fontFamily: 'Sorts Mill Goudy' }}>
                Ja - vigseln börjar kl 16.00.
                <br />Dörrarna öppnas kl 15.30, så kom gärna i god tid och hitta er plats.
                <br />För att ceremonin ska kunna börja i tid ber vi er vara på plats några minuter innan.
              </p>
            </div>

            <div >
              <h2 className="text-sm md:text-xl text-white mb-2 tracking-[2px]" style={{ fontFamily: 'Sorts Mill Gould' }}>
                FÅR JAG TA BILDER?
              </h2>
              <p className='text-xs md:text-base text-[#f2faf5] px-4 md:px-8' style={{ fontFamily: 'Sorts Mill Goudy' }}>
                Under vigseln vill vi gärna att alla är helt närvarande i stunden.
                <br />Lägg därför gärna undan mobiltelefonerna och låt fotografen fånga ögonblicken.
                <br />Efter ceremonin fotograferar ni gärna hur mycket ni vill.
              </p>
            </div>
            <div className='pb-4'>
              <h2 className="text-sm md:text-xl text-white mb-2 tracking-[2px]" style={{ fontFamily: 'Sorts Mill Gould' }}>
                VEM HÅLLER I MIDDAGEN?
              </h2>
              <p className='text-xs md:text-base text-[#f2faf5] px-4 md:px-8' style={{ fontFamily: 'Sorts Mill Goudy' }}>
                Linnéa Jones och Filip Dolk ansvarar för kvällen som toastmadame och toastmaster.
                <br />Har ni frågor mejla: daggerandjones@gmail.com.
              </p>
            </div>

          </div>
        </div>
      </div>

    </div>
  );
}

export default DetailsSection;

