import { useEffect, useState } from 'react';
import Toast from '../toast/toast';
import { useGuest } from '../../context/guestContext';

const API_URL = import.meta.env.VITE_API_URL || '';

interface RSVPModalProps {
  isOpen: boolean;
  onClose: () => void;
}

function RSVPModal({ isOpen, onClose }: RSVPModalProps) {
  const { token, guest, members, existingRSVP } = useGuest();
  const [showToast, setShowToast] = useState(false);
  const [toastMessage, setToastMessage] = useState('');
  const [toastType, setToastType] = useState<'success' | 'error'>('success');
  const [wantsToSpeak, setWantsToSpeak] = useState(false);
  const [speechMessage, setSpeechMessage] = useState('');
  const [songWish, setSongWish] = useState<string>('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'loading' | 'success' | 'error' | null>(null);
  const [responses, setResponses] = useState<Record<number, {
    attending: boolean;
    dietary: string;
    allergies: string;
    bus_ride: boolean;
  }>>({});

  useEffect(() => {
    if (existingRSVP && existingRSVP.length > 0) {
      const initial: Record<number, any> = {};
      existingRSVP?.forEach(rsvp => {
        initial[rsvp.guest_member_id] = {
          attending: rsvp.attending,
          dietary: rsvp.diet_requirements || '',
          allergies: rsvp.allergies || '',
          bus_ride: rsvp.bus_ride
        };
      });

      setResponses(initial);
    }
  }, [existingRSVP]);

  if (!isOpen) return null;

  const hasValiToken = token && guest;

  const handleSubmit = async (e: React.FormEvent,) => {
    e.preventDefault();

    if (!hasValiToken) {
      setToastMessage('Du behöver en giltig gästkod för att OSA');
      setToastType('error');
      setShowToast(true);
      return;
    }
    setIsSubmitting(true); // Start loading
    setSubmitStatus('loading');
    const startTime = Date.now();
    try {

      const responsesArray = members.map(member => ({
        guest_member_id: member.id,
        attending: responses[member.id]?.attending || false,
        diet_requirements: responses[member.id]?.dietary || '',
        allergies: responses[member.id]?.allergies || '',
        bus_ride: responses[member.id]?.bus_ride || false
      }));

      const res = await fetch(`${API_URL}/api/rsvp?token=${token}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          responses: responsesArray,
          song_wish: songWish
        })
      });

      if (!res.ok) {
        throw new Error('Failed to submit RSVP');
      }

      if (token && wantsToSpeak) {
        const speechRes = await fetch(`${API_URL}/api/speech?token=${token}`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            wants_to_speak: wantsToSpeak,
            message: speechMessage
          })
        })

        if (!speechRes.ok) {
          console.log('Failed to sutbmit speech request')
        }
      }
      // Ensure modal shows for at least 1.5 seconds
      const elapsed = Date.now() - startTime;
      const minDisplayTime = 1500;
      if (elapsed < minDisplayTime) {
        await new Promise(resolve => setTimeout(resolve, minDisplayTime - elapsed));
      }

      setSubmitStatus('success');
      setToastMessage('Anmälan skickad!');
      setToastType('success');
      setShowToast(true);

      setTimeout(() => {
        onClose();
        setSubmitStatus(null);
        setIsSubmitting(false);
      }, 2000);

      console.log('RSVP submitted successfully!');


    } catch (error) {
      console.error('Error submitting RSVP:', error);

      // Still show loading for minimum time even on error
      const elapsed = Date.now() - startTime;
      const minDisplayTime = 1500;
      if (elapsed < minDisplayTime) {
        await new Promise(resolve => setTimeout(resolve, minDisplayTime - elapsed));
      }

      setSubmitStatus('error');

      setTimeout(() => {
        setSubmitStatus(null);
        setIsSubmitting(false);
      }, 3000);

      setToastMessage('Något gick fel. Försök igen');
      setToastType('error');
      setShowToast(true);
    }
  };

  const updateResponse = (memberId: number, field: string, value: any) => {
    setResponses(prev => ({
      ...prev,
      [memberId]: {
        ...prev[memberId],
        [field]: value
      }
    }));
  };

  return (
    <>
      <div className='fixed inset-0  bg-[#40503D] bg-opacity-70 backgrop-blur-xl z-[100]' onClick={onClose} />
      <div className='fixed inset-0 flex items-center justify-center z-[101] p-4'>
        <div className='bg-white rounded-lg w-full max-w-3xl h-full max-h-[75vh] overflow-y-auto p-8 relative' onClick={(e) => e.stopPropagation()}>
          <button
            onClick={onClose}
            className='absolute top-4 right-4 text-gray-500 hover:text-gray-700 text-3xl'>
            ×
          </button>

          <h2 className='text-3xl text-black mb-6 text-center'>
            OSA
          </h2>
          {hasValiToken && (
            <p className='text-lg text-center mb-8 text-gray-600'>
              {guest?.invitation_name}
            </p>
          )}


          <form onSubmit={handleSubmit}>
            {!hasValiToken && (
              <div className="bg-yellow-100 border-l-4 border-yellow-500 text-yellow-700 p-4 mb-6 rounded">
                <p className="font-cormorant text-base">
                  Använd din personliga gästkod från din inbjudan för att kunna OSA.
                </p>
              </div>
            )}
            {members.map((member) => (
              <div key={member.id} className='mb-8 pb-6 border-b border-gray-200'>
                <h3 className='text-xl text-black mb-4'>
                  {member.first_name} {member.last_name}
                </h3>
                <label className="flex items-center mb-3">
                  <input
                    type="checkbox"
                    checked={responses[member.id]?.attending || false}
                    onChange={(e) => updateResponse(member.id, 'attending', e.target.checked)}
                    className="mr-3 w-5 h-5 "
                  />
                  <span className="font-cormorant text-base text-black">Kommer att närvara</span>
                </label>

                {/* Dietary requirements */}
                <input
                  type="text"
                  placeholder="Specialkost (valfritt)"
                  value={responses[member.id]?.dietary || ''}
                  onChange={(e) => updateResponse(member.id, 'dietary', e.target.value)}
                  className="w-full p-3 border border-gray-300 rounded mb-3 font-cormorant text-black"
                />

                {/* Allergies */}
                <input
                  type="text"
                  placeholder="Allergier (valfritt)"
                  value={responses[member.id]?.allergies || ''}
                  onChange={(e) => updateResponse(member.id, 'allergies', e.target.value)}
                  className="w-full p-3 border border-gray-300 rounded font-cormorant text-black"
                />
                <label className='flex items-center mb-3'>
                  <input
                    type='checkbox'
                    checked={responses[member.id]?.bus_ride || false}
                    onChange={(e) => updateResponse(member.id, 'bus_ride', e.target.checked)}
                    className="mr-3 w-5 h-5"
                  />
                  <span className='text-base text-black'>Vill åka med buss från kyrkan till lokalen?</span>
                </label>
              </div>
            ))}

            {hasValiToken && (
              <div className="mt-8 pt-6 border-t-2 border-gray-300">
                <h3 className="text-2xl text-[#52663c] mb-4 font-cormorant">
                  Önska en låt
                </h3>
                <input
                  type="text"
                  placeholder="Skriv in artist och låttitel (valfritt)"
                  value={songWish}
                  onChange={(e) => setSongWish(e.target.value)}
                  className="w-full p-3 border border-gray-300 rounded font-cormorant text-black"
                />
              </div>
            )}
            {hasValiToken && (

              <div className="mt-8 pt-6 border-t-2 border-gray-300">
                <h3 className="text-2xl text-[#52663c] mb-4 font-cormorant">
                  Vill du hålla tal?
                </h3>

                <label className="flex items-center mb-4">
                  <input
                    type="checkbox"
                    checked={wantsToSpeak}
                    onChange={(e) => setWantsToSpeak(e.target.checked)}
                    className="mr-3 w-5 h-5"
                  />
                  <span className="font-cormorant text-base text-black">
                    Ja, jag vill gärna hålla tal
                  </span>
                </label>

                {wantsToSpeak && (
                  <textarea
                    placeholder="Beskriv kort vad du vill prata om (valfritt)"
                    value={speechMessage}
                    onChange={(e) => setSpeechMessage(e.target.value)}
                    rows={4}
                    className="w-full p-3 border border-gray-300 rounded font-cormorant text-black"
                  />
                )}
              </div>
            )}


            {/* Submit button */}
            <div className="flex gap-4 justify-end mt-6">
              <button
                type="button"
                onClick={onClose}
                className="px-6 py-3 border border-gray-300 rounded  hover:bg-gray-300 text-black"
              >
                Avbryt
              </button>
              {hasValiToken && (
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className={`px-6 py-3 text-white rounded transition-colors ${isSubmitting
                    ? 'bg-gray-400 cursor-not-allowed'
                    : 'bg-[#52663c] hover:bg-[#3d4d2d]'
                    }`}
                >
                  {isSubmitting ? (
                    <span className="flex items-center gap-2">
                      <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                      </svg>
                      Skickar...
                    </span>
                  ) : 'Skicka Anmälan'}
                </button>

              )}

            </div>

          </form>
        </div>

      </div>
      {/* Loading/Success/Error Modal Overlay */}
      {isSubmitting && (
        <div className="fixed inset-0 bg-[#40503D] bg-opacity-50 z-[102] flex items-center justify-center">
          <div className="bg-white rounded-lg p-8 flex flex-col items-center gap-4 min-w-[300px]">

            {submitStatus === 'loading' && (
              <>
                <svg className="animate-spin h-12 w-12 text-[#52663c]" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                </svg>
                <p className="text-lg text-[#40503D] text-center" style={{ fontFamily: 'Sorts Mill Goudy' }}>
                  Skickar din anmälan...
                </p>
              </>
            )}

            {submitStatus === 'success' && (
              <>
                <svg className="h-12 w-12 text-green-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
                <p className="text-lg text-[#40503D] text-center font-semibold" style={{ fontFamily: 'Sorts Mill Goudy' }}>
                  Anmälan skickad!
                </p>
                <p className="text-sm text-gray-600 text-center" style={{ fontFamily: 'Sorts Mill Goudy' }}>
                  Tack för din anmälan
                </p>
              </>
            )}

            {submitStatus === 'error' && (
              <>
                <svg className="h-12 w-12 text-red-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
                <p className="text-lg text-[#40503D] text-center font-semibold" style={{ fontFamily: 'Sorts Mill Goudy' }}>
                  Något gick fel
                </p>
                <p className="text-sm text-gray-600 text-center" style={{ fontFamily: 'Sorts Mill Goudy' }}>
                  Försök igen
                </p>
              </>
            )}
          </div>
        </div>
      )}
      {showToast && (
        <Toast
          message={toastMessage}
          type={toastType}
          onClose={() => setShowToast(false)} />
      )}
    </>
  )
}
export default RSVPModal;
