interface LocationProps {
  isOpen: boolean;
  onClose: () => void;
}


function InformationModal({ isOpen, onClose }: LocationProps) {
  if (!isOpen) return null;
  return (
    <>
      <div className="fixed inset-0 bg-[#40503D] bg-opacity-70 backdrop-blur-md z-[100]" onClick={onClose} />
      <div className="fixed inset-0 flex items-center justify-center z-[101] p-4">
        <div className="bg-white rounded-lg w-full max-w-3xl max-h-[85vh] overflow-y-auto p-8 relative" onClick={(e) => e.stopPropagation()}>
          <button
            onClick={onClose}
            className="absolute top-4 right-4 text-gray-500 hover:text-gray-700 text-3xl">
            ×
          </button>

          <h2
            className="text-4xl text-center mb-8 text-[#40503D]"
            style={{ fontFamily: 'Pinyon Script' }}
          >
            Hjälp & Support
          </h2>

          <div className="space-y-6 text-[#40503D]" style={{ fontFamily: 'Sorts Mill Goudy' }}>

            <div>
              <h3 className="text-xl font-semibold mb-2">Hur OSA:r jag?</h3>
              <p className="text-base">
                Använd din personliga gästkod som finns på din inbjudan genom att skanna QR-koden. Fyll i formuläret och klicka på "Skicka Anmälan".
              </p>
            </div>


            <div>
              <h3 className="text-xl font-semibold mb-2">Kan jag ändra min anmälan efter att jag skickat in den?</h3>
              <p className="text-base">
                Ja! Använd samma gästkod och fyll i formuläret igen. Din nya anmälan skriver över den tidigare automatiskt. Detta gäller inte låt- eller talförfrågningar.
              </p>
            </div>

            <div>
              <h3 className="text-xl font-semibold mb-2">Varför fungerar inte min gästkod?</h3>
              <p className="text-base">
                Testa att skanna koden igen eller starta om din webbläsare. Om problemet kvarstår kontakta Filip  på 0735162323 eller mejla kroonfilip@proton.me.

              </p>
            </div>

            <div>
              <h3 className="text-xl font-semibold mb-2">Kan jag OSA för flera personer med samma kod?</h3>
              <p className="text-base">
                Ja, om ni är flera som står på samma inbjudan kommer alla personer att visas i formuläret när du anger gästkoden.
              </p>
            </div>

            <div>
              <h3 className="text-xl font-semibold mb-2">Webbsidan fungerar inte på min telefon/dator</h3>
              <p className="text-base">
                Prova att uppdatera sidan (Ctrl+R eller Cmd+R) eller testa i en annan webbläsare. Om problemet fortsätter, kontakta Filip.
              </p>
            </div>

            <div>
              <h3 className="text-xl font-semibold mb-2">Jag har frågor kring bröllopet som inte besvarades genom informationen på hemsidan</h3>
              <p className="text-base">
                Har du andra frågor så går det bra att kontatka brudparet.
              </p>
            </div>



          </div>
        </div>
      </div>
    </>
  )
}
export default InformationModal;
