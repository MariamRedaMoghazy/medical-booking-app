import { NavLink } from 'react-router';
import { useAppStore } from '../stores/useAppStore';

const Navbar = () => {
  // Consume Data from Zustand Store
  const favorites = useAppStore((state) => state.favorites);

  return (
    <nav className='bg-1'>
      <div className='container d-flex flex-wrap justify-content-between align-items-center py-3 gap-3'>
        <NavLink to='/' className='fw-bold fg-success text-decoration-none'>
          Medical App
        </NavLink>

        <div className='d-flex flex-wrap align-items-center gap-4'>
          <NavLink to='/' className='fw-bold fg-1 text-decoration-none'>
            Doctors
          </NavLink>

          <NavLink to='/appointments' className='fw-bold fg-1 text-decoration-none'>
            My Appointments
          </NavLink>

          <NavLink to='/profile' className='fw-bold fg-1 text-decoration-none'>
            Profile
          </NavLink>

          <span className='badge theme-danger rounded-pill'>♥ {favorites.length}</span>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
