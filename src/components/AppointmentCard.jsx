import { Link } from 'react-router';

const AppointmentCard = ({ appointment, onCancel }) => {
  return (
    <article className='card shadow-sm rounded-4 mb-3'>
      <div className='card-body'>
        <div className='d-flex flex-wrap justify-content-between align-items-center gap-2 mb-2'>
          <h3 className='h5 fw-bold mb-0'>{appointment.doctorName}</h3>
          <span className='badge theme-success rounded-pill'>{appointment.status}</span>
        </div>

        <p className='mb-1'>
          <span className='fw-semibold'>Specialty:</span> {appointment.specialty}
        </p>

        <p className='mb-1'>
          <span className='fw-semibold'>Patient:</span> {appointment.patientName}
        </p>

        <p className='mb-1'>
          <span className='fw-semibold'>Date:</span> {appointment.date} — {appointment.time}
        </p>

        <p className='mb-1'>
          <span className='fw-semibold'>Phone:</span> {appointment.phone}
        </p>

        {appointment.note && (
          <p className='fg-3 mb-3'>
            <span className='fw-semibold'>Note:</span> {appointment.note}
          </p>
        )}

        <div className='d-flex flex-wrap gap-2 mt-3'>
          <Link
            to={`/appointments/${appointment.id}/edit`}
            className='btn-outline rounded-pill px-4 text-decoration-none'>
            Reschedule
          </Link>

          <button
            type='button'
            className='btn-solid theme-danger rounded-pill px-4'
            onClick={() => onCancel(appointment)}>
            Cancel Appointment
          </button>
        </div>
      </div>
    </article>
  );
};

export default AppointmentCard;
