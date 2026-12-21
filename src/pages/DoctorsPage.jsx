import { useEffect, useState } from 'react';
import DoctorCard from '../components/DoctorCard';
import { getDoctors } from '../services/api';

const DoctorsPage = () => {
  const [doctors, setDoctors] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // Controlled Inputs (search + specialty filter)
  const [searchValue, setSearchValue] = useState('');
  const [specialty, setSpecialty] = useState('All');

  const [reloadCount, setReloadCount] = useState(0);

  useEffect(() => {
    (async () => {
      try {
        setLoading(true);
        setError(null);

        const { data } = await getDoctors();

        setDoctors(data);
      } catch (error) {
        setError(error.message || 'Failed to fetch doctors');
      } finally {
        setLoading(false);
      }
    })();
  }, [reloadCount]);

  const specialties = ['All', ...new Set(doctors.map((doctor) => doctor.specialty))];

  const filteredDoctors = doctors.filter((doctor) => {
    const matchesSearch = doctor.name.toLowerCase().includes(searchValue.toLowerCase());
    const matchesSpecialty = specialty === 'All' || doctor.specialty === specialty;
    return matchesSearch && matchesSpecialty;
  });

  return (
    <main className='container flex-grow-1 py-5'>
      <h1 className='fw-bold fg-success mb-2'>Find Your Doctor</h1>

      <p className='lead mb-4'>Search by doctor name or filter by specialty, then book your appointment.</p>

      {/* Search + Filter */}
      <div className='row g-3 mb-4'>
        <div className='col-12 md:col-8'>
          <label htmlFor='searchField' className='form-label'>
            Search by doctor name
          </label>
          <input
            id='searchField'
            type='text'
            placeholder='Search doctors...'
            className='form-control'
            value={searchValue}
            onChange={(e) => setSearchValue(e.target.value)}
          />
        </div>

        <div className='col-12 md:col-4'>
          <label htmlFor='specialtyField' className='form-label'>
            Specialty
          </label>
          <select
            id='specialtyField'
            className='form-control'
            value={specialty}
            onChange={(e) => setSpecialty(e.target.value)}>
            {specialties.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Loading State */}
      {loading && (
        <div className='text-center py-5'>
          <div className='spinner-border fg-success' role='status'>
            <span className='visually-hidden'>Loading...</span>
          </div>

          <p className='mt-3'>Loading doctors...</p>
        </div>
      )}

      {/* Error State */}
      {error && (
        <div className='alert theme-danger' role='alert'>
          <p className='mb-2'>{error}</p>
          <p className='mb-2'>Make sure the API server is running: npm run server</p>
          <button type='button' className='btn-solid theme-danger rounded-pill px-4' onClick={() => setReloadCount((prev) => prev + 1)}>
            Try Again
          </button>
        </div>
      )}

      {/* Empty State */}
      {!loading && !error && filteredDoctors.length === 0 && (
        <div className='text-center py-5'>
          <h2 className='h4 fw-bold'>No doctors found</h2>
          <p className='fg-3'>Try a different search name or specialty.</p>
        </div>
      )}

      {/* Success State */}
      {!loading && !error && filteredDoctors.length > 0 && (
        <>
          <div className='d-flex justify-content-between align-items-center mb-4'>
            <h2 className='h4 mb-0'>Doctors</h2>

            <span className='badge theme-success'>{filteredDoctors.length} Doctors</span>
          </div>

          <div className='row row-cols-1 sm:row-cols-2 lg:row-cols-3 g-4'>
            {filteredDoctors.map((doctor) => (
              <div className='col' key={doctor.id}>
                <DoctorCard doctor={doctor} />
              </div>
            ))}
          </div>
        </>
      )}
    </main>
  );
};

export default DoctorsPage;
