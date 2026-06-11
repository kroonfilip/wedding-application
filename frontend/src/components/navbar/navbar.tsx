import { useState } from 'react';

interface NavBarProps {
  onRSVPClick: () => void;
  onLocationClick: () => void;
  onAccomodationClick: () => void;
  onInformationClick: () => void;

}

function Navbar({ onRSVPClick, onLocationClick, onAccomodationClick, onInformationClick }: NavBarProps) {
  const [isOpen, setIsOpen] = useState<boolean>(false);

  return (
    <>
      {/* Top navbar */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-[#40503D] bg-opacity-95 backdrop-blur-sm shadow-md">

        <div className="max-w-7xl mx-auto px-6 py-2">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <div
              style={{ fontFamily: 'Pinyon Script' }}
              className="text-3xl text-[#F4F2EF]"
            >
              Josefine & Gustav
            </div>

            {/* Desktop Menu */}
            <div className="hidden md:flex items-center space-x-8">
              <button
                onClick={onLocationClick}
                className='text-[#f2faf5] hover:text-[#2c2c2c] transition-colors cursor-pointer'
                style={{ fontFamily: 'Sorts Mill Goudy' }}
              >Plats</button>


              <button
                onClick={onAccomodationClick}
                className='text-[#f2faf5] hover:text-[#2c2c2c] transition-colors  cursor-pointer'
                style={{ fontFamily: 'Sorts Mill Goudy' }}
              >Boende</button>
              <button
                onClick={onInformationClick}
                className='text-[#f2faf5] hover:text-[#2c2c2c] transition-colors cursor-pointer'
                style={{ fontFamily: 'Sorts Mill Goudy' }}
              >Hjälp</button>


              <button
                onClick={onRSVPClick}
                className="bg-[#F4F2EF] text-[#40503D] px-5 py-2 pt-3 rounded hover:bg-[#2c2c2c] transition-colors  cursor-pointer"
                style={{ fontFamily: 'Sorts Mill Goudy' }}
              >
                OSA
              </button>
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsOpen(true)}
              className="md:hidden text-[#F4F2EF] text-2xl"
            >
              ☰
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Slide-in Menu */}
      {isOpen && (
        <div
          className='fixed inset-0 bg-opacity-50 z-[60]'
          onClick={() => setIsOpen(false)}
        />
      )}

      <div
        className={`fixed right-0 top-0 h-full w-80 bg-[#F4F2EF] shadow-2xl z-[70] transition-transform duration-300 ${isOpen ? 'translate-x-0' : 'translate-x-full'
          }`}
      >
        <button
          onClick={() => setIsOpen(false)}
          className='absolute top-4 right-4 text-[#284a21] text-2xl hover:text-[#2c2c2c]'
        >
          ✕
        </button>

        <div className='flex flex-col items-center justify-center h-full space-y-8 px-8'>
          <button
            onClick={() => {
              setIsOpen(false);
              onLocationClick();
            }}
            className='text-[#40503D] hover:text-[#2c2c2c] text-3xl tracking-wider transition-colors'
            style={{ fontFamily: 'Sorts Mill Goudy' }}
          >Plats</button>

          <button
            onClick={() => {
              setIsOpen(false);
              onAccomodationClick();
            }}
            className='text-[#40503D] hover:text-[#2c2c2c] text-3xl tracking-wider transition-colors'
            style={{ fontFamily: 'Sorts Mill Goudy' }}
          >Boende</button>
          <button
            onClick={() => {
              setIsOpen(false);
              onInformationClick();
            }}
            className='text-[#40503D] hover:text-[#2c2c2c] text-3xl tracking-wider transition-colors'
            style={{ fontFamily: 'Sorts Mill Goudy' }}
          >Hjälp</button>
          <button
            onClick={() => {
              setIsOpen(false);
              onRSVPClick();
            }}
            className='text-[#40503D] hover:text-[2c2c2c] text-3xl tracking-wider transition-colors'
            style={{ fontFamily: 'Sorts Mill Goudy' }}
          >
            OSA
          </button>
        </div>
      </div>
    </>
  );
}

export default Navbar;
