# Medical Booking App

A small medical appointment booking application built with React. Patients can browse doctors, search and filter by specialty, view doctor details, book an appointment, and manage (reschedule or cancel) their appointments.

**Student:** Mariam Reda Moghazy (مريم رضا مغازي)
**Course:** ITI Menofya — DotNet Belts T25/26 — React Project

## Features

- Doctors list fetched from the API with **Axios**, with loading, error, and empty (no results) states
- **Search** doctors by name (controlled input) and **filter** by specialty
- Doctor details page using a React Router dynamic parameter (`/doctors/:id`)
- Favorite doctors with a **Zustand** global store (persisted in localStorage), with the favorites count shown in the Navbar
- Book an appointment with **React Hook Form** validation (doctor, patient name, email, Egyptian phone number, date not in the past, time, optional note)
- My Appointments page with full **CRUD**: create, read, update/reschedule, and cancel/delete with a confirmation step
- Success feedback messages after booking, rescheduling, and cancelling
- Profile page saved in the Zustand store (used to pre-fill the booking form), plus a small uncontrolled-input (`useRef`) feedback example
- 404 Not Found page for invalid URLs
- Responsive layout with Bootstrap

## Technologies

- React + Vite
- React Router (data mode: `createBrowserRouter` + layout route with `Outlet`)
- Axios (API requests, instance with shared config in `src/services/api.js`)
- React Hook Form (booking form validation)
- Zustand (favorites + profile global store)
- Bootstrap (styling)
- json-server (local fake REST API)

## How to Run

Install dependencies:

```bash
npm install
```

Start the API server (terminal 1):

```bash
npm run server
```

This starts json-server at `http://localhost:3001` with these resources:

- `GET /doctors`
- `GET /doctors/:id`
- `GET /appointments`
- `POST /appointments`
- `PUT /appointments/:id`
- `DELETE /appointments/:id`

Start the React app (terminal 2):

```bash
npm run dev
```

Then open the local URL shown in the terminal (usually `http://localhost:5173`).

> The API base URL can be changed with an environment variable. Copy `.env.example` to `.env` and edit `VITE_API_BASE_URL` if needed. The default is `http://localhost:3001`.

## Pages / Routes

| Route | Page |
| --- | --- |
| `/` | Doctors list (home) |
| `/doctors` | Doctors list |
| `/doctors/:id` | Doctor details |
| `/book` | Book appointment |
| `/book/:doctorId` | Book appointment with a preselected doctor |
| `/appointments` | My appointments |
| `/appointments/:id/edit` | Reschedule appointment |
| `/profile` | Profile |
| `*` | 404 Not Found |

## Project Structure

```text
src/
├── components/
│   ├── Navbar.jsx
│   ├── DoctorCard.jsx
│   ├── AppointmentCard.jsx
│   └── AppointmentForm.jsx
├── pages/
│   ├── DoctorsPage.jsx
│   ├── DoctorDetailsPage.jsx
│   ├── BookAppointmentPage.jsx
│   ├── AppointmentsPage.jsx
│   ├── ProfilePage.jsx
│   └── NotFoundPage.jsx
├── services/
│   └── api.js
├── stores/
│   └── useAppStore.js
├── routes/
│   └── router.jsx
├── App.jsx
└── main.jsx
```

## AI Disclosure

AI assistance was used during development for code scaffolding, debugging, and documentation. The project structure, features, and final code were reviewed, tested, and explained by the student in the demo video.
