import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router';
import AppointmentForm from '../components/AppointmentForm';
import {
  createAppointment,
  getAppointmentById,
  getDoctors,
  updateAppointment,
} from '../services/api';
import { useAppStore } from '../stores/useAppStore';

const BookAppointmentPage = () => {
  // doctorId comes from Doctor Details, id comes from Edit Appointment
  const { doctorId, id } = useParams();
  const navigate = useNavigate();

  const profile = useAppStore((state) => state.profile);

  const [doctors, setDoctors] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [defaultValues, setDefaultValues] = useState({
    doctorId: doctorId ? Number(doctorId) : '',
    patientName: profile.name,
    email: profile.email,
    phone: profile.phone,
    date: '',
    time: '',
    note: '',
  });

  const isEditing = Boolean(id);

  useEffect(() => {
    (async () => {
      try {
        setLoading(true);

        const { data } = await getDoctors();
        setDoctors(data);

        if (isEditing) {
          const { data: appointment } = await getAppointmentById(id);

          setDefaultValues({
            doctorId: appointment.doctorId,
            patientName: appointment.patientName,
            email: appointment.email,
            phone: appointment.phone,
            date: appointment.date,
            time: appointment.time,
            note: appointment.note || '',
          });
        }
      } catch (error) {
        setError(error.message || 'Failed to load booking data');
      } finally {
        setLoading(false);
      }
    })();
  }, [id, isEditing]);

  const submitLogic = async (data) => {
    try {
      setError(null);

      const selectedDoctor = doctors.find((doctor) => doctor.id === data.doctorId);

      const appointmentData = {
        ...data,
        doctorName: selectedDoctor?.name || '',
        specialty: selectedDoctor?.specialty || '',
        status: 'Booked',
      };

      if (isEditing) {
        await updateAppointment(id, appointmentData);
        navigate('/appointments', {
          state: { successMessage: 'Appointment rescheduled successfully.' },
        });
      } else {
        await createAppointment(appointmentData);
        navigate('/appointments', {
          state: { successMessage: 'Appointment booked successfully.' },
        });
      }
    } catch (error) {
      setError(error.message || 'Failed to save appointment');
    }
  };

  return (
    <main className='container flex-grow-1 py-5'>
      <h1 className='fw-bold fg-success text-center mb-4'>
        {isEditing ? 'Reschedule Appointment' : 'Book Appointment'}
      </h1>

      {/* Loading State */}
      {loading && (
        <div className='text-center py-5'>
          <div className='spinner-border fg-success' role='status'>
            <span className='visually-hidden'>Loading...</span>
          </div>

          <p className='mt-3'>Loading...</p>
        </div>
      )}

      {/* Error State */}
      {error && (
        <div className='alert theme-danger mx-auto' style={{ maxWidth: '640px' }} role='alert'>
          {error}
        </div>
      )}

      {/* Booking Form */}
      {!loading && doctors.length > 0 && (
        <AppointmentForm
          doctors={doctors}
          defaultValues={defaultValues}
          submitText={isEditing ? 'Save Changes' : 'Book Appointment'}
          onSubmit={submitLogic}
        />
      )}
    </main>
  );
};

export default BookAppointmentPage;
