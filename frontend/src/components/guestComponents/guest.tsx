
import { useGuest } from '../../context/guestContext';


function GuestComponents() {
  const { guest, loading } = useGuest();


  if (loading) return <div>Loading...</div>;
  if (!guest) return <div>No guest found</div>;

  return (
    <div>
      <h1>{guest.invitation_name}</h1>
    </div>
  )
}

export default GuestComponents;
