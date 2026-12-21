import { createBrowserRouter } from 'react-router';
import App from '../App';
import DoctorsPage from '../pages/DoctorsPage';
import DoctorDetailsPage from '../pages/DoctorDetailsPage';
import BookAppointmentPage from '../pages/BookAppointmentPage';
import AppointmentsPage from '../pages/AppointmentsPage';
import ProfilePage from '../pages/ProfilePage';
import NotFoundPage from '../pages/NotFoundPage';

const router = createBrowserRouter([
  {
    path: '',
    Component: App,
    children: [
      // Root Route
      { index: true, Component: DoctorsPage },

      // Static Routes
      { path: 'doctors', Component: DoctorsPage },
      { path: 'book', Component: BookAppointmentPage },
      { path: 'appointments', Component: AppointmentsPage },
      { path: 'profile', Component: ProfilePage },

      // Dynamic Routes
      { path: 'doctors/:id', Component: DoctorDetailsPage },
      { path: 'book/:doctorId', Component: BookAppointmentPage },
      { path: 'appointments/:id/edit', Component: BookAppointmentPage },

      // Catchall/Wildcard Route
      { path: '*', Component: NotFoundPage },
    ],
  },
]);

export default router;
