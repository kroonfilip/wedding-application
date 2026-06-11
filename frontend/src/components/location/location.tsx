interface LocationModalProps {
  isOpen: boolean;
  onClose: () => void;
}

function LocationModal({ isOpen, onClose }: LocationModalProps) {
  if (!isOpen) return null;

  return (
    <>

      <div
        className="fixed inset-0 bg-[#40503D] bg-opacity-70 backdrop-blur-md z-[100]"
        onClick={onClose}
      />


      <div className="fixed inset-0 flex items-center justify-center z-[101] p-4">
        <div
          className="bg-white rounded-lg w-full max-w-3xl max-h-[85vh] overflow-y-auto p-8 relative"
          onClick={(e) => e.stopPropagation()}
        >

          <button
            onClick={onClose}
            className="absolute top-4 right-4 text-gray-500 hover:text-gray-700 text-3xl"
          >
            ×
          </button>


          <h2 className="text-3xl text-center mb-4 text-[#40503D]" style={{ fontFamily: 'Pinyon Script' }}>
            Plats
          </h2>

          <div className="space-y-4">

            <p className="text-center text-gray-700 leading-relaxed" style={{ fontFamily: 'Sorts Mill Goudy' }}>
              Sireköpinge är en herrgård och kyrkby i Sireköpinge socken i Svalövs kommun,
              belägen mellan Svalöv och Tågarp i Skåne vid Råån.
            </p>


            <div className="mt-6">
              <h3 className="text-xl text-center mb-3 text-[#40503D]" style={{ fontFamily: 'Sorts Mill Goudy', fontWeight: 600 }}>
                Restid med bil
              </h3>
              <div className="space-y-1 mb-2">
                <p className="text-center text-gray-700" style={{ fontFamily: 'Sorts Mill Goudy' }}>
                  <span className="font-semibold">Helsingborg:</span> ca 30 min (via E20/E6)
                </p>
                <p className="text-center text-gray-700" style={{ fontFamily: 'Sorts Mill Goudy' }}>
                  <span className="font-semibold">Landskrona:</span> ca 19 min (via Eslövsvägen/väg 17)
                </p>
                <p className="text-center text-gray-700" style={{ fontFamily: 'Sorts Mill Goudy' }}>
                  <span className="font-semibold">Malmö:</span> ca 40 min (via E20/E6 och väg 110)
                </p>
              </div>
            </div>
          </div>
          <div className="text-center mb-6">
            <h3 className="text-xl font-bold text-[#40503D]" style={{ fontFamily: 'Sorts Mill Goudy' }}>
              Sireköpinge Kyrka
            </h3>
            <p className="text-gray-700" style={{ fontFamily: 'Sorts Mill Goudy' }}>
              268 75 Tågarp
            </p>
          </div>

          {/* Google Maps */}
          <div className="w-full h-[300px] md:h-[400px] rounded-lg overflow-hidden shadow-lg mb-6">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d11461.768982811707!2d12.976450844268516!3d55.92801809437142!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x46545d5276edcf7f%3A0xcb6f02f735a50f98!2sSirek%C3%B6pinge%20Church!5e0!3m2!1sen!2sse!4v1769461592209!5m2!1sen!2sse"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>

          {/* Link to Google Maps */}
          <div className="text-center">

            <a href="https://www.google.com/maps/place/Sirek%C3%B6pinge+Church/@55.9280181,12.9764508,15z/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#40503D] hover:underline font-cormorant text-lg"
            >
              Öppna i Google Maps →
            </a>
          </div>
        </div>
      </div>
    </>
  );
}

export default LocationModal;
