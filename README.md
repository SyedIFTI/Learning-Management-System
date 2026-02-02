# Learning Management System (LMS)

A full-stack Learning Management System built with React (frontend) and Node.js/Express (backend). This platform allows teachers to create and manage courses, and students to enroll, watch lectures, and make payments.

## Features

- **User Authentication**: Separate login/signup for students and teachers using JWT and Google OAuth.
- **Teacher Dashboard**: Add courses, subjects, chapters, and lectures. Manage earnings and overview.
- **Student Dashboard**: Browse courses, enroll, watch videos, and view profile.
- **Payment Integration**: Secure payments via Stripe for course purchases.
- **Video Management**: Upload and preview lecture videos using Cloudinary.
- **Responsive UI**: Modern, animated frontend with Tailwind CSS and GSAP.
- **API-Driven**: RESTful APIs for all operations.
- **File Uploads**: Support for media uploads with Multer.

## Tech Stack

### Frontend (Client)
- **React**: UI library
- **Vite**: Build tool
- **Tailwind CSS**: Styling
- **React Router**: Navigation
- **Axios**: HTTP client
- **GSAP**: Animations
- **Radix UI**: UI components
- **React Hook Form**: Form handling
- **Zod**: Validation

### Backend (Server)
- **Node.js**: Runtime
- **Express.js**: Web framework
- **MongoDB**: Database (via Mongoose)
- **Passport.js**: Authentication (JWT, Google OAuth)
- **Stripe**: Payment processing
- **Cloudinary**: Media storage
- **Multer**: File uploads
- **Bcrypt**: Password hashing
- **JWT**: Token-based auth

## Prerequisites

- Node.js (v16 or higher)
- MongoDB (local or cloud instance)
- Stripe account for payments
- Cloudinary account for media uploads
- Google OAuth credentials (for Google login)

## Installation

1. **Clone the repository**:
   ```bash
   git clone <repository-url>
   cd LMS
   ```

2. **Install client dependencies**:
   ```bash
   cd client
   npm install
   ```

3. **Install server dependencies**:
   ```bash
   cd ../server
   npm install
   ```

4. **Set up environment variables** (see below).

5. **Start the server**:
   ```bash
   npm run dev
   ```

6. **Start the client** (in a new terminal):
   ```bash
   cd ../client
   npm run dev
   ```

The client will run on `http://localhost:5173` and server on the configured PORT (default from constants.js).

## Environment Variables

Create a `.env` file in the `server` directory with the following variables:

```env
PORT=8000
MONGODB_URI=mongodb://localhost:27017/lms
JWT_SECRET=your-jwt-secret
GOOGLE_CLIENT_ID=your-google-client-id
GOOGLE_CLIENT_SECRET=your-google-client-secret
STRIPE_SECRET_KEY=your-stripe-secret-key
STRIPE_PUBLISHABLE_KEY=your-stripe-publishable-key
CLOUDINARY_CLOUD_NAME=your-cloudinary-cloud-name
CLOUDINARY_API_KEY=your-cloudinary-api-key
CLOUDINARY_API_SECRET=your-cloudinary-api-secret
```

## Usage

- **Teachers**: Sign up/login, create courses, add subjects/chapters/lectures, view earnings.
- **Students**: Sign up/login, browse/enroll in courses, watch lectures, make payments.
- Access the app at `http://localhost:5173`.

## API Endpoints

### Student Routes (`/api/v1/student`)
- `POST /login` - Student login
- `POST /register` - Student signup
- `GET /courses` - Get all courses
- `POST /enroll/:courseId` - Enroll in a course
- `GET /profile` - Get student profile
- `GET /watch/:courseId` - Watch course lectures

### Teacher Routes (`/api/v1/teacher`)
- `POST /login` - Teacher login
- `POST /register` - Teacher signup
- `POST /courses` - Add a course
- `GET /courses` - Get teacher's courses
- `POST /subjects` - Add a subject
- `POST /chapters` - Add a chapter
- `POST /lectures` - Add a lecture
- `GET /earnings` - Get earnings overview

### Payment Routes (`/api/payment`)
- `POST /create-checkout-session` - Create Stripe checkout session
- `POST /webhook` - Stripe webhook handler

### Webhook (`/webhook-event`)
- Handles Stripe events.

## Contributing

1. Fork the repository.
2. Create a feature branch (`git checkout -b feature/new-feature`).
3. Commit changes (`git commit -am 'Add new feature'`).
4. Push to branch (`git push origin feature/new-feature`).
5. Create a Pull Request.

## License

This project is licensed under the ISC License.
