
import { useEffect, useState } from 'react';
import Toast from '../components/toast/toast';

const API_URL = import.meta.env.VITE_API_URL || '';

interface RSVPData {
  invitation_name: string;
  first_name: string;

  attending: boolean;
  diet_requirements: string;
  allergies: string;
  bus_ride: boolean;
}

interface Stats {
  total_guests: number;
  total_attending: number;
  total_not_attending: number;
  total_pending: number;
  total_speeches: number;
  total_bus_rides: number;
}

function Admin() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [credentials, setCredentials] = useState({ username: '', password: '' });
  const [authHeader, setAuthHeader] = useState<Headers | null>(null);
  const [lastAttendingCount, setLastAttendingCount] = useState(0);
  const [stats, setStats] = useState<Stats | null>(null);
  const [rsvps, setRsvps] = useState<RSVPData[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [searchQuery, setSearchQuery] = useState('');
  const [showOnlyAllergies, setShowOnlyAllergies] = useState(false);
  const [showOnlyDiets, setShowOnlyDiets] = useState(false);

  const [showToast, setShowToast] = useState(false);
  const [toastMessage, setToastMessage] = useState('');
  const [toastType, setToastType] = useState<'success' | 'error'>('success')

  useEffect(() => {
    if (!isLoggedIn || !authHeader) return;

    const interval = setInterval(() => {

      refreshData();
    }, 30000);

    return () => clearInterval(interval);
  }, [isLoggedIn, authHeader]);

  const filderedSearch = rsvps.filter(rsvp => {
    const query = searchQuery.toLowerCase();
    const matches =
      rsvp.invitation_name.toLowerCase().includes(query) ||
      rsvp.first_name.toLowerCase().includes(query);


    const searchDiets = !showOnlyDiets || (rsvp.diet_requirements && rsvp.diet_requirements !== '');
    const searchAllergies = !showOnlyAllergies || (rsvp.allergies && rsvp.allergies !== '');

    return matches && searchDiets && searchAllergies;
  });

  const refreshData = async () => {
    if (!authHeader) return;

    try {
      const statsRes = await fetch(`${API_URL}/admin/stats`, {
        headers: authHeader
      });

      if (statsRes.ok) {
        const statsData = await statsRes.json();


        if (lastAttendingCount > 0 && statsData.total_attending > lastAttendingCount) {
          setToastMessage('New guest data added');
          setToastType('success');
          setShowToast(true);
        }
        setLastAttendingCount(statsData.total_attending);
        setStats(statsData);
      }

      const rsvpsRes = await fetch(`${API_URL}/admin/rsvps`, {
        headers: authHeader
      });

      if (rsvpsRes.ok) {
        const rsvpsData = await rsvpsRes.json();

        setRsvps(rsvpsData.rsvps || []);
      }

    } catch (error) {
      console.error("error refreshing data", error);
    }
  };

  const loadAdminData = async (headers: Headers) => {
    setLoading(true);
    setAuthHeader(headers);

    try {
      const statsRes = await fetch(`${API_URL}/admin/stats`, { headers });
      if (statsRes.ok) {
        const statsData = await statsRes.json();
        setStats(statsData);
        setLastAttendingCount(statsData.total_attending);
      }

      const rsvpsRes = await fetch(`${API_URL}/admin/rsvps`, { headers });
      if (rsvpsRes.ok) {
        const rsvpsData = await rsvpsRes.json();
        setRsvps(rsvpsData.rsvps || []);
      }
    } catch (error) {
      console.error("error loading admin data", error);
      setError('Failed to load data');
      setRsvps([]);
    } finally {
      setLoading(false);
    }
  }

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    const headers = new Headers();
    headers.set('Authorization', 'Basic ' + btoa(credentials.username + ':' + credentials.password));

    try {
      const res = await fetch(`${API_URL}/admin/stats`, { headers });

      if (res.ok) {
        setIsLoggedIn(true);

        loadAdminData(headers);
      } else {
        setError('Invalid username or password');
      }
    } catch (err) {
      setError('Login failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };


  // Login Form
  if (!isLoggedIn) {
    return (
      <div className="min-h-screen bg-[#faf9f7] flex items-center justify-center p-4">
        <div className="bg-white p-8 rounded-lg shadow-lg max-w-md w-full">
          <h1 className="font-tangerine text-5xl text-[#52663c] mb-6 text-center">
            Admin Login
          </h1>

          {error && (
            <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-4">
              {error}
            </div>
          )}

          <form onSubmit={handleLogin}>
            <div className="mb-4">
              <label className="block text-gray-700 mb-2">Username</label>
              <input
                type="text"
                value={credentials.username}
                onChange={(e) => setCredentials({ ...credentials, username: e.target.value })}
                className="w-full p-3 border border-gray-300 rounded text-black"
                required
              />
            </div>

            <div className="mb-6">
              <label className="block text-gray-700 mb-2">Password</label>
              <input
                type="password"
                value={credentials.password}
                onChange={(e) => setCredentials({ ...credentials, password: e.target.value })}
                className="w-full p-3 border border-gray-300 rounded text-black"
                required
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-[#52663c] text-white py-3 rounded font-cormorant text-lg hover:bg-[#3d4d2d] transition-colors disabled:opacity-50"
            >
              {loading ? 'Logging in...' : 'Login'}
            </button>
          </form>
        </div>
      </div>
    );
  }

  // loading 
  if (loading) {
    return (
      <div className="min-h-screen bg-[#faf9f7] flex items-center justify-center">
        <p className="text-2xl font-cormorant">Loading...</p>
      </div>
    );
  }
  //admin Dashboard

  return (
    <div className="min-h-screen bg-[#faf9f7] p-8">
      <div className="max-w-7xl mx-auto">

        {/* Header with controls */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
          <h2 className="font-tangerine text-4xl text-[#52663c]">
            ADMIN | Här kan ni kolla grejor
          </h2>

          <div className="flex flex-wrap gap-3 items-center">


            <button
              onClick={() => setIsLoggedIn(false)}
              className="bg-black px-4 py-2 rounded font-cormorant hover:bg-gray-300 transition-colors shadow"
            >
              Logout
            </button>
          </div>
        </div>

        {/* Stats Cards */}
        {stats && (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-6 gap-4 mb-12">
            <div className="bg-white p-6 rounded-lg shadow hover:shadow-lg transition-shadow">
              <p className="text-gray-600 text-sm mb-1">Total antal gäster</p>
              <p className="text-4xl font-bold text-black">{stats.total_guests}</p>
            </div>
            <div className="bg-white p-6 rounded-lg shadow hover:shadow-lg transition-shadow">
              <p className="text-gray-600  text-sm mb-1">Kommer</p>
              <p className="text-4xl font-bold text-black">{stats.total_attending}</p>
            </div>
            <div className="bg-white p-6 rounded-lg shadow hover:shadow-lg transition-shadow">
              <p className="text-gray-600 text-sm mb-1">Kommer inte </p>
              <p className="text-4xl font-bold text-black">{stats.total_not_attending}</p>
            </div>
            <div className="bg-white p-6 rounded-lg shadow hover:shadow-lg transition-shadow">
              <p className="text-gray-600 text-sm mb-1">Ej svarat</p>
              <p className="text-4xl font-bold text-black">{stats.total_pending}</p>
            </div>

            <div className='bg-white p-6 rounded-lg shadow hover:shadow-lg transition-shadow'>
              <p className='text-gray-600 text-sm mb-1'>Vill åka bus</p>
              <p className='text-4xl font-bold text-black'>{stats.total_bus_rides}</p>
            </div>
          </div>
        )}

        {/* RSVP Table */}
        <div className="bg-white rounded-lg shadow overflow-hidden">
          <div className="px-6 py-4 border-b border-gray-200 bg-white">
            <h2 className="text-2xl text-black font-semibold">All Guests</h2>
          </div>
          <div className='relative w-full md:w-64'>
            <input
              type='text'
              placeholder='search guests...'
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className='w-full px-4 py-2 border border-gray-200 rounded-lg text-black focus:outline-none focus:ring-[#52663c]'
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className='absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600'
              >
                x
              </button>
            )}
          </div>



          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider font-cormorant">
                    Invitation
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider font-cormorant">
                    Name
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider font-cormorant">
                    Status
                  </th>
                  <th onClick={() => setShowOnlyDiets(!showOnlyDiets)} className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider font-cormorant">
                    Dietary
                  </th>
                  <th onClick={() => setShowOnlyAllergies(!showOnlyAllergies)}
                    className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider font-cormorant">
                    Allergies
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">

                {filderedSearch && filderedSearch.length > 0 ? (
                  filderedSearch.map((rsvp, index) => (
                    <tr key={index} className="hover:bg-gray-50 transition-colors">
                      <td className="px-6 py-4 whitespace-nowrap font-cormorant text-gray-900">
                        {rsvp.invitation_name}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap font-cormorant text-gray-900">
                        {rsvp.first_name}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span className={`px-3 py-1 inline-flex text-xs leading-5 font-semibold rounded-full ${rsvp.attending === null || rsvp.attending === undefined
                          ? 'bg-yellow-100 text-yellow-800'
                          : rsvp.attending
                            ? 'bg-green-100 text-green-800'
                            : 'bg-red-100 text-red-800'
                          }`}>
                          {rsvp.attending === null || rsvp.attending === undefined
                            ? 'Pending'
                            : rsvp.attending
                              ? 'Attending'
                              : 'Not Attending'}
                        </span>
                      </td>
                      <td className="px-6 py-4 font-cormorant text-sm text-gray-600">
                        {rsvp.diet_requirements || '-'}
                      </td>
                      <td className="px-6 py-4 font-cormorant text-sm text-gray-600">
                        {rsvp.allergies || '-'}
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan={5} className="px-6 py-8 text-center text-gray-500 font-cormorant">
                      No RSVPs yet
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>


      {showToast && (
        <Toast
          message={toastMessage}
          type={toastType}
          onClose={() => setShowToast(false)}
        />
      )}
    </div>
  );
}
export default Admin;
