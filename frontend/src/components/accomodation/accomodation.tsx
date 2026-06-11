interface AccomodationProps {
  isOpen: boolean;
  onClose: () => void;
}

function AccomodationModal({ isOpen, onClose }: AccomodationProps) {
  if (!isOpen) return null;

  return (
    <>
      <div className="fixed inset-0 bg-[#40503D] bg-opacity-70 backdrop-blur-md z-[100]" onClick={onClose}
      />

      <div className="fixed inset-0 flex items-center justify-center z-[101] p-4">
        <div className="bg-white rounded-lg w-full max-w-3xl max-h-[85vh] overflow-y-auto p-8 relative " onClick={(e) => e.stopPropagation()}>
          <button
            onClick={onClose}
            className="absolute top-4 right-4 text-gray-500 hover:text-gray-700 text-3xl">
            ×
          </button>
          <h2
            className="text-4xl text-center mb-6 text-[#40503D]"
            style={{ fontFamily: 'Pinyon Script' }}
          >Boende
          </h2>
          <div className="space-y-2">
            <p className="text-center mb-4 text-gray-700" style={{ fontFamily: 'Cormorant' }}>
              För er som vill sova över i samband med bröllopet så finns nedan ett flertal alternativ.
              Vi rekommenderar V Hotel där det även erbjuds 15% rabatt.
              OBS! Ni är själva ansvariga för att boka er vistelse samt stå för kostnaden den medför.
            </p>
          </div>
          <div className="space-y-8">
            <div className="text-center">
              <h3
                className="text-2xl font-bold text-[#40503D] mb-3"
                style={{ fontFamily: 'Sorts Mill Goudy' }}
              > V Hotel Helsingborg
              </h3>
              <p className="text-gray-700 mb-1" style={{ fontFamily: 'Sorts Mill Goudy' }}>
                Rabattkod: Kroon2026
              </p>
              <p className="text-gray-700 mb-1" style={{ fontFamily: 'Sorts Mill Goudy' }}>
                Fågelsångsgatan 1
              </p>
              <p className="text-gray-700 mb-4" style={{ fontFamily: 'Sorts Mill Goudy' }}>
                252 20 Helsingborg
              </p>

              <a
                href="https://vhotel.se/sv/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#40503D] hover:underline text-lg"
                style={{ fontFamily: 'Sorts Mill Goudy' }}
              >
                Besök hemsida →
              </a>
            </div>
            <div className="border-t-2 border-gray-300 pt-8 text-center">
              <h3
                className="text-2xl font-bold text-[#40503D] mb-3"
                style={{ fontFamily: 'Sorts Mill Goudy' }}
              >
                Hotel Sea U
              </h3>
              <p className="text-gray-700 mb-1" style={{ fontFamily: 'Sorts Mill Goudy' }}>
                Kungsgatan 1
              </p>
              <p className="text-gray-700 mb-4" style={{ fontFamily: 'Sorts Mill Goudy' }}>
                252 21 Helsingborg
              </p>
              <a
                href=" https://sv.hotels.com/ho1654233152/clarion-hotel-sea-u-helsingborg-sverige/  "
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#40503D] hover:underline text-lg"
                style={{ fontFamily: 'Sorts Mill Goudy' }}
              >
                Besök hemsida →
              </a>
            </div>

            <div className="border-t-2 border-gray-300 pt-8 text-center">
              <h3
                className="text-2xl font-bold text-[#40503D] mb-3"
                style={{ fontFamily: 'Sorts Mill Goudy' }}
              >
                Hamnhotellet Kronan
              </h3>
              <p className="text-gray-700 mb-1" style={{ fontFamily: 'Sorts Mill Goudy' }}>
                Lilla Strandgatan 11
              </p>
              <p className="text-gray-700 mb-4" style={{ fontFamily: 'Sorts Mill Goudy' }}>
                262 23 Landskrona
              </p>
              <a
                href="https://www.booking.com/hotel/se/hamnhotellet-kronan.sv.html"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#40503D] hover:underline text-lg"
                style={{ fontFamily: 'Sorts Mill Goudy' }}
              >
                Besök hemsida →
              </a>
            </div>
            <div className="border-t-2 border-gray-300 pt-8 text-center">
              <h3
                className="text-2xl font-bold text-[#40503D] mb-3"
                style={{ fontFamily: 'Sorts Mill Goudy' }}
              >
                Hotell Örseund
              </h3>
              <p className="text-gray-700 mb-1" style={{ fontFamily: 'Sorts Mill Goudy' }}>
                Sofia Albertinas Plats 5
              </p>
              <p className="text-gray-700 mb-4" style={{ fontFamily: 'Sorts Mill Goudy' }}>
                261 29 Landskrona
              </p>
              <a
                href="https://www.hoteloresund.se"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#40503D] hover:underline text-lg"
                style={{ fontFamily: 'Sorts Mill Goudy' }}
              >
                Besök hemsida →
              </a>
            </div>

          </div>
        </div>
      </div>

    </>
  )
}

export default AccomodationModal;
