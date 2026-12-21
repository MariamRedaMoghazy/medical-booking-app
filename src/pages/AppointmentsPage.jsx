import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router';
import AppointmentCard from '../components/AppointmentCard';
import { deleteAppointment, getAppointments } from '../services/api';

const AppointmentsPage = () => {
  const location = useLocation();

  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [successMessage, setSuccessMessage] = useState(location.state?.successMessage || '');

  const [reloadCount, setReloadCount] = useState(0);

  useEffect(() => {
    (async () => {
      try {
        setLoading(true);
        setError(null);

        const { data } = await getAppointments();

        setAppointments(data);
      } catch (error) {
        setError(error.message || 'Failed to fetch appointments');
      } finally {
        setLoading(false);
      }
    })();
  }, [reloadCount]);

  const cancelAppointment = async (appointment) => {
    const confirmed = window.confirm(
      `Are you sure you want to cancel your appointment with ${appointment.doctorName}?`,
    );

    if (!confirmed) return;

    try {
      await deleteAppointment(appointment.id);

      setAppointments((prev) => prev.filter((item) => item.id !== appointment.id));
      setSuccessMessage('Appointment cancelled successfully.');
    } catch (error) {
      setError(error.message || 'Failed to cancel appointment');
    }
  };

  return (
    <main className='container flex-grow-1 py-5'>
      <div className='d-flex flex-wrap justify-content-between align-items-center gap-3 mb-4'>
        <h1 className='fw-bold fg-success mb-0'>My Appointments</h1>

        <Link to='/book' className='btn-solid theme-success rounded-pill px-4 text-decoration-none'>
          Book New Appointment
        </Link>
      </div>

      {/* Success Feedback */}
      {successMessage && (
        <div className='alert theme-success' role='alert'>
          {successMessage}
        </div>
      )}

      {/* Loading State */}
      {loading && (
        <div className='text-center py-5'>
          <div className='spinner-border fg-success' role='status'>
            <span className='visually-hidden'>Loading...</span>
          </div>

          <p className='mt-3'>Loading appointments...</p>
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
      {!loading && !error && appointments.length === 0 && (
        <div className='text-center py-5'>
          <h2 className='h4 fw-bold'>No appointments yet</h2>
          <p className='fg-3'>Book your first appointment with one of our doctors.</p>
          <Link to='/' className='btn-solid theme-success rounded-pill px-4 text-decoration-none'>
            Browse Doctors
          </Link>
        </div>
      )}

      {/* Success State */}
      {!loading &&
        !error &&
        appointments.map((appointment) => (
          <AppointmentCard
            key={appointment.id}
            appointment={appointment}
            onCancel={cancelAppointment}
          />
        ))}
    </main>
  );
};

export default AppointmentsPage;
