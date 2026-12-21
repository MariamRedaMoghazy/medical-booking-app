import { Link } from 'react-router';
import { useAppStore } from '../stores/useAppStore';

const DoctorCard = ({ doctor }) => {
  // Consume Data + Actions from Zustand Store
  const favorites = useAppStore((state) => state.favorites);
  const toggleFavorite = useAppStore((state) => state.toggleFavorite);

  const isFavorite = favorites.includes(doctor.id);
  const initials = doctor.name
    .replace('Dr. ', '')
    .split(' ')
    .map((word) => word[0])
    .join('');

  return (
    <article className='card h-100 shadow-sm rounded-4 overflow-hidden'>
      <div className='card-body d-flex flex-column'>
        <div className='d-flex align-items-center gap-3 mb-3'>
          <div
            className='bg-1 rounded-circle d-flex align-items-center justify-content-center fw-bold fg-success'
            style={{ width: '56px', height: '56px' }}>
            {initials}
          </div>

          <div>
            <h3 className='card-title h5 fw-bold mb-1'>{doctor.name}</h3>
            <span className='badge theme-secondary'>{doctor.specialty}</span>
          </div>

          <button
            type='button'
            className={isFavorite ? 'btn-solid theme-danger ms-auto' : 'btn-outline ms-auto'}
            onClick={() => toggleFavorite(doctor.id)}
            aria-label='Toggle favorite'>
            ♥
          </button>
        </div>

        <p className='card-text fg-3'>{doctor.description}</p>

        <p className='fg-warning fw-semibold mb-1'>★ {doctor.rating} / 5</p>

        <p className='mb-1'>
          <span className='fw-semibold'>Experience:</span> {doctor.experience} years
        </p>

        <p className='mb-3'>
          <span className='fw-semibold'>Available:</span> {doctor.availableDays.join(', ')}
        </p>

        <div className='mt-auto'>
          <p className='fs-5 fw-bold fg-success'>{doctor.fee} EGP</p>

          <div className='d-flex gap-2'>
            <Link to={`/doctors/${doctor.id}`} className='btn-outline rounded-pill flex-grow-1 text-center text-decoration-none'>
              View Details
            </Link>

            <Link to={`/book/${doctor.id}`} className='btn-solid theme-success rounded-pill flex-grow-1 text-center text-decoration-none'>
              Book Now
            </Link>
          </div>
        </div>
      </div>
    </article>
  );
};

export default DoctorCard;
