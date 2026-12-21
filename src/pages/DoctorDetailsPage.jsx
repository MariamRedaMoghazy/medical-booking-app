import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router';
import { getDoctorById } from '../services/api';
import { useAppStore } from '../stores/useAppStore';

const DoctorDetailsPage = () => {
  const { id } = useParams();

  const [doctor, setDoctor] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // Consume Data + Actions from Zustand Store
  const favorites = useAppStore((state) => state.favorites);
  const toggleFavorite = useAppStore((state) => state.toggleFavorite);

  useEffect(() => {
    (async () => {
      try {
        setLoading(true);

        const { data } = await getDoctorById(id);

        setDoctor(data);
      } catch (error) {
        setError(error.message || 'Failed to fetch doctor details');
      } finally {
        setLoading(false);
      }
    })();
  }, [id]);

  return (
    <main className='container flex-grow-1 py-5'>
      <Link to='/' className='text-decoration-none fg-success fw-bold d-inline-block mb-4'>
        ← Back to Doctors
      </Link>

      {/* Loading State */}
      {loading && (
        <div className='text-center py-5'>
          <div className='spinner-border fg-success' role='status'>
            <span className='visually-hidden'>Loading...</span>
          </div>

          <p className='mt-3'>Loading doctor details...</p>
        </div>
      )}

      {/* Error State */}
      {error && (
        <div className='alert theme-danger' role='alert'>
          {error}
        </div>
      )}

      {/* Success State */}
      {!loading && !error && doctor && (
        <article className='card shadow-sm rounded-4'>
          <div className='card-body p-4'>
            <div className='d-flex flex-wrap align-items-center gap-3 mb-3'>
              <div
                className='bg-1 rounded-circle d-flex align-items-center justify-content-center fw-bold fg-success fs-4'
                style={{ width: '80px', height: '80px' }}>
                {doctor.name
                  .replace('Dr. ', '')
                  .split(' ')
                  .map((word) => word[0])
                  .join('')}
              </div>

              <div>
                <h1 className='fw-bold mb-1'>{doctor.name}</h1>
                <span className='badge theme-secondary'>{doctor.specialty}</span>
              </div>

              <button
                type='button'
                className={
                  favorites.includes(doctor.id)
                    ? 'btn-solid theme-danger rounded-pill px-4 ms-auto'
                    : 'btn-outline rounded-pill px-4 ms-auto'
                }
                onClick={() => toggleFavorite(doctor.id)}>
                {favorites.includes(doctor.id) ? '♥ Favorite' : '♡ Add to Favorites'}
              </button>
            </div>

            <p className='fg-3'>{doctor.description}</p>

            <p className='fg-warning fw-semibold'>★ {doctor.rating} / 5</p>

            <p>
              <span className='fw-semibold'>Experience:</span> {doctor.experience} years
            </p>

            <p>
              <span className='fw-semibold'>Consultation Fee:</span> {doctor.fee} EGP
            </p>

            <p>
              <span className='fw-semibold'>Available Days:</span>{' '}
              {doctor.availableDays.join(', ')}
            </p>

            <Link
              to={`/book/${doctor.id}`}
              className='btn-solid theme-success rounded-pill px-4 text-decoration-none'>
              Book Appointment
            </Link>
          </div>
        </article>
      )}
    </main>
  );
};

export default DoctorDetailsPage;
