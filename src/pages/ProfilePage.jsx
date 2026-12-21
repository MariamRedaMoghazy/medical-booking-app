import { useRef, useState } from 'react';
import { useAppStore } from '../stores/useAppStore';

const ProfilePage = () => {
  // Consume Data + Actions from Zustand Store
  const profile = useAppStore((state) => state.profile);
  const favorites = useAppStore((state) => state.favorites);
  const setProfile = useAppStore((state) => state.setProfile);

  // Controlled Inputs (profile form)
  const [name, setName] = useState(profile.name);
  const [email, setEmail] = useState(profile.email);
  const [phone, setPhone] = useState(profile.phone);
  const [successMessage, setSuccessMessage] = useState('');

  // Uncontrolled Input (feedback, using useRef)
  const feedbackRef = useRef();
  const [feedback, setFeedback] = useState('');

  const saveProfile = (e) => {
    e.preventDefault();
    setProfile({ name, email, phone });
    setSuccessMessage('Profile saved successfully. It will be used to fill the booking form.');
  };

  return (
    <main className='container flex-grow-1 py-5'>
      <h1 className='fw-bold fg-success mb-4'>My Profile</h1>

      {successMessage && (
        <div className='alert theme-success' role='alert'>
          {successMessage}
        </div>
      )}

      <div className='row g-4'>
        <div className='col-12 md:col-6'>
          <form className='card p-4 shadow-sm' onSubmit={saveProfile}>
            <h2 className='h4 mb-3'>Profile Information</h2>

            <div className='mb-3'>
              <label htmlFor='profileName' className='form-label'>
                Name
              </label>
              <input
                id='profileName'
                type='text'
                className='form-control'
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
              />
            </div>

            <div className='mb-3'>
              <label htmlFor='profileEmail' className='form-label'>
                Email
              </label>
              <input
                id='profileEmail'
                type='email'
                className='form-control'
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>

            <div className='mb-3'>
              <label htmlFor='profilePhone' className='form-label'>
                Phone Number
              </label>
              <input
                id='profilePhone'
                type='tel'
                className='form-control'
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                required
              />
            </div>

            <button type='submit' className='btn btn-solid theme-success rounded-pill px-4'>
              Save Profile
            </button>
          </form>
        </div>

        <div className='col-12 md:col-6'>
          <section className='card p-4 shadow-sm mb-4'>
            <h2 className='h4 mb-3'>Favorite Doctors</h2>
            <p className='mb-0'>
              You have <span className='fw-bold fg-danger'>♥ {favorites.length}</span> favorite
              doctor(s). Use the heart button on any doctor card to add or remove a favorite.
            </p>
          </section>

          <section className='card p-4 shadow-sm'>
            <h2 className='h4 mb-3'>Send Feedback</h2>

            <div className='mb-3'>
              <label htmlFor='feedbackField' className='form-label'>
                Your feedback
              </label>
              <input
                id='feedbackField'
                type='text'
                className='form-control'
                placeholder='Write your feedback...'
                ref={feedbackRef}
              />
            </div>

            <button
              type='button'
              className='btn-outline rounded-pill px-4'
              onClick={() => setFeedback(feedbackRef.current.value)}>
              Submit Feedback
            </button>

            {feedback && <p className='mt-3 mb-0'>Thank you for your feedback: {feedback}</p>}
          </section>
        </div>
      </div>
    </main>
  );
};

export default ProfilePage;
