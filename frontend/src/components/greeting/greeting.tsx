import GuestComponents from '../guestComponents/guest';

import './greetingCard.css';

function Envelope() {
  return (
    <div className="envelope-container ">
      <div className="envelope ">
        {/* Paper sticking out */}
        <div className="paper">
          <h1 className='card-title text-4xl text-center'>
            <GuestComponents />
          </h1>
          <h3 className='card-title-2 text-2xl text-center'>
            är varmt inbjuden att fira vårt bröllop
          </h3>
        </div>

        {/* Wax seal */}
        <div className="wax-seal">
        </div>

      </div>
    </div>
  );
}

export default Envelope;
