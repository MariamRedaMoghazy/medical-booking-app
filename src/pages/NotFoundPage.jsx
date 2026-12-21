import { Link } from 'react-router';

const NotFoundPage = () => {
  return (
    <main className='container flex-grow-1 py-5 text-center'>
      <h1 className='display-1 fw-bold fg-success'>404</h1>

      <p className='lead mb-4'>Page Not Found</p>

      <Link to='/' className='btn-solid theme-success rounded-pill px-4 text-decoration-none'>
        Back to Doctors
      </Link>
    </main>
  );
};

export default NotFoundPage;
