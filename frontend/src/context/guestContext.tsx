import { createContext, useContext, useEffect, useState, type ReactNode } from "react";

const API_URL = import.meta.env.VITE_API_URL || '';

interface GuestMember {
  id: number;
  first_name: string;
  last_name: string;

}

interface Guest {
  id: number;
  token: string;
  invitation_name: string;
  song_wish: string;
}

interface RSVPResponse {
  guest_member_id: number;
  attending: boolean;
  diet_requirements: string;
  allergies: string;
  bus_ride: boolean;
}

interface GuestContextType {
  token: string | null;
  guest: Guest | null;
  members: GuestMember[];
  existingRSVP: RSVPResponse[];
  loading: boolean;

}

const GuestContext = createContext<GuestContextType | undefined>(undefined);

export function GuestProvider({ children }: { children: ReactNode }) {
  const [token, setToken] = useState<string | null>(null);
  const [guest, setGuest] = useState<Guest | null>(null);
  const [members, setMembers] = useState<GuestMember[]>([]);
  const [existingRSVP, setExistingRSVP] = useState<RSVPResponse[]>([]);
  const [loading, setLoading] = useState(false);

  // function to load guest data  
  const loadGuestData = async (token: string) => {
    if (!token) return;
    setLoading(true);
    try {

      const url = `${API_URL}/api/rsvp-data?token=${token}`

      const res = await fetch(url);



      if (!res.ok) {
        localStorage.removeItem('wedding_token');
        throw new Error('invalid token');
      }
      const data = await res.json();


      setGuest(data.guest);
      setMembers(data.members);
      setExistingRSVP(data.existing_rsvp || []);
    } catch (error) {
      console.log("failed to load guest data: ", error);
      setToken(null);
      setGuest(null);
      localStorage.removeItem('wedding_token');

    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const tokenFromUrl = params.get('token');

    if (tokenFromUrl) {
      localStorage.setItem('wedding_token', tokenFromUrl);
      setToken(tokenFromUrl);

      window.history.replaceState({}, document.title, window.location.pathname);

      loadGuestData(tokenFromUrl);
    } else {
      const storedToken = localStorage.getItem('wedding_token');
      if (storedToken) {
        setToken(storedToken);
        loadGuestData(storedToken);
      }
    }
  }, []); // empty deps = run once on mount



  return (
    <GuestContext.Provider value={{
      token,
      guest,
      members,
      existingRSVP,
      loading,

    }}>
      {children}
    </GuestContext.Provider>
  )
}

export function useGuest() {

  const context = useContext(GuestContext);

  if (context === undefined) {
    throw new Error("useGuest must be used within a GuestProvider")
  }

  return context;
}


