import { useEffect } from 'react';
import { useForm } from 'react-hook-form';

const timeSlots = ['10:00', '11:00', '12:00', '13:00', '14:00', '15:00', '16:00', '17:00', '18:00'];

const AppointmentForm = ({ doctors, defaultValues, submitText, onSubmit }) => {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm({
    mode: 'onBlur',
    defaultValues,
  });

  // Fill the form when editing an existing appointment
  useEffect(() => {
    reset(defaultValues);
  }, [defaultValues, reset]);

  const today = new Date().toISOString().split('T')[0];

  return (
    <form
      noValidate
      className='card p-4 shadow-sm mx-auto w-100'
      style={{ maxWidth: '640px' }}
      onSubmit={handleSubmit(onSubmit)}>
      {/* Doctor Field */}
      <div className='mb-3'>
        <label htmlFor='doctorField' className='form-label'>
          Doctor
        </label>
        <select
          id='doctorField'
          className={`form-control ${errors.doctorId ? 'is-invalid' : ''}`}
          {...register('doctorId', {
            required: 'Doctor is required',
            valueAsNumber: true,
          })}>
          <option value=''>Select a doctor</option>
          {doctors.map((doctor) => (
            <option key={doctor.id} value={doctor.id}>
              {doctor.name} — {doctor.specialty}
            </option>
          ))}
        </select>
        {errors.doctorId && <div className='invalid-feedback'>{errors.doctorId.message}</div>}
      </div>

      {/* Patient Name Field */}
      <div className='mb-3'>
        <label htmlFor='patientNameField' className='form-label'>
          Patient Name
        </label>
        <input
          id='patientNameField'
          type='text'
          autoComplete='name'
          className={`form-control ${errors.patientName ? 'is-invalid' : ''}`}
          {...register('patientName', {
            required: 'Patient name is required',
            minLength: { value: 3, message: 'Patient name must be at least 3 characters' },
          })}
        />
        {errors.patientName && (
          <div className='invalid-feedback'>{errors.patientName.message}</div>
        )}
      </div>

      {/* Email Field */}
      <div className='mb-3'>
        <label htmlFor='emailField' className='form-label'>
          Email
        </label>
        <input
          id='emailField'
          type='email'
          autoComplete='email'
          className={`form-control ${errors.email ? 'is-invalid' : ''}`}
          {...register('email', {
            required: 'Email is required',
            pattern: {
              value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
              message: 'Please enter a valid email address',
            },
          })}
        />
        {errors.email && <div className='invalid-feedback'>{errors.email.message}</div>}
      </div>

      {/* Phone Field */}
      <div className='mb-3'>
        <label htmlFor='phoneField' className='form-label'>
          Phone Number
        </label>
        <input
          id='phoneField'
          type='tel'
          autoComplete='tel'
          className={`form-control ${errors.phone ? 'is-invalid' : ''}`}
          {...register('phone', {
            required: 'Phone number is required',
            pattern: {
              value: /^01[0125][0-9]{8}$/,
              message: 'Please enter a valid Egyptian phone number (11 digits)',
            },
          })}
        />
        {errors.phone && <div className='invalid-feedback'>{errors.phone.message}</div>}
      </div>

      <div className='row g-3'>
        {/* Date Field */}
        <div className='col-12 sm:col-6'>
          <label htmlFor='dateField' className='form-label'>
            Date
          </label>
          <input
            id='dateField'
            type='date'
            min={today}
            className={`form-control ${errors.date ? 'is-invalid' : ''}`}
            {...register('date', {
              required: 'Date is required',
              validate: (value) => value >= today || 'Date cannot be in the past',
            })}
          />
          {errors.date && <div className='invalid-feedback'>{errors.date.message}</div>}
        </div>

        {/* Time Field */}
        <div className='col-12 sm:col-6'>
          <label htmlFor='timeField' className='form-label'>
            Time
          </label>
          <select
            id='timeField'
            className={`form-control ${errors.time ? 'is-invalid' : ''}`}
            {...register('time', {
              required: 'Time is required',
            })}>
            <option value=''>Select a time</option>
            {timeSlots.map((time) => (
              <option key={time} value={time}>
                {time}
              </option>
            ))}
          </select>
          {errors.time && <div className='invalid-feedback'>{errors.time.message}</div>}
        </div>
      </div>

      {/* Note Field */}
      <div className='mb-3 mt-3'>
        <label htmlFor='noteField' className='form-label'>
          Note (optional)
        </label>
        <textarea
          id='noteField'
          rows='3'
          className={`form-control ${errors.note ? 'is-invalid' : ''}`}
          {...register('note', {
            maxLength: { value: 500, message: 'Note must be at most 500 characters' },
          })}
        />
        {errors.note && <div className='invalid-feedback'>{errors.note.message}</div>}
      </div>

      <button
        type='submit'
        disabled={isSubmitting}
        className='btn btn-solid theme-success rounded-pill px-4'>
        {isSubmitting ? 'Saving...' : submitText}
      </button>
    </form>
  );
};

export default AppointmentForm;
