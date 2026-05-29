import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

import Home from './pages/Home';
import FAQ from './pages/FAQ';

import Login from './pages/auth/Login';
import Signup from './pages/auth/Signup';
import LoginMentor from './pages/auth/LoginMentor';
import SignupMentor from './pages/auth/SignupMentor';

import TeacherReviewPage from './pages/teachers/TeacherReviewPage';
import TeacherReviewForm from './pages/teachers/TeacherReviewForm';
import TeacherDetail from './pages/teachers/TeacherDetail';

import CourseList from './pages/courses/CourseList';
import CourseReviewForm from './pages/courses/CourseReviewForm';
import CourseDetail from './pages/courses/CourseDetail';

import DiscussionForum from './pages/discussions/DiscussionForum';
import DiscussionDetail from './pages/discussions/DiscussionDetail';
import NewDiscussionForm from './pages/discussions/NewDiscussionForm';

import MentorsBrowsing from './pages/mentors/MentorsBrowsing';
import MentorProfile from './pages/mentors/MentorProfile';

import BookDonation from './pages/donations/BookDonation';
import BookDetails from './pages/donations/BookDetails';

import Dashboard from './pages/dashboard/Dashboard';
import DashboardHome from './pages/dashboard/DashboardHome';
import Profile from './pages/dashboard/Profile';
import Settings from './pages/dashboard/Settings';
import DonateBook from './pages/dashboard/DonateBook';

import DashboardMentor from './pages/mentor-dashboard/MentorDashboard';

import PrivateRoute from './components/PrivateRoute';
import NotFound from './pages/NotFound';
import AboutUs from './pages/AboutUs';

function App() {
  return (
    <Router>
      <div className="app-container">
        <div className="main-content">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/faq" element={<FAQ />} />

            <Route path="/login" element={<Login />} />
            <Route path="/signup" element={<Signup />} />
            <Route path="/login-mentor" element={<LoginMentor />} />
            <Route path="/signup-mentor" element={<SignupMentor />} />

            <Route path="/teachers/*" element={<TeacherReviewPage />} />
            <Route path="/teacher-details" element={<TeacherDetail />} />
            <Route
              path="/add-review"
              element={
                <PrivateRoute>
                  <TeacherReviewForm />
                </PrivateRoute>
              }
            />

            <Route path="/courses" element={<CourseList />} />
            <Route path="/course-details" element={<CourseDetail />} />
            <Route
              path="/add-review-course"
              element={
                <PrivateRoute>
                  <CourseReviewForm />
                </PrivateRoute>
              }
            />

            <Route path="/discussions" element={<DiscussionForum />} />
            <Route path="/discussions/:id" element={<DiscussionDetail />} />
            <Route path="/new-discussion" element={<NewDiscussionForm />} />

            <Route path="/mentorsbrowsing" element={<MentorsBrowsing />} />
            <Route path="/mentorProfile/:id" element={<MentorProfile />} />

            <Route path="/bookdonation" element={<BookDonation />} />
            <Route path="/books/:id" element={<BookDetails />} />

            <Route path="/dashboard-mentor/*" element={<DashboardMentor />} />

            <Route
              path="/dashboard"
              element={
                <PrivateRoute>
                  <Dashboard />
                </PrivateRoute>
              }
            >
              <Route index element={<DashboardHome />} />
              <Route path="profile" element={<Profile />} />
              <Route path="settings" element={<Settings />} />
              <Route path="donate-book" element={<DonateBook />} />
            </Route>

            <Route path="/about-us" element={<AboutUs />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </div>
      </div>
    </Router>
  );
}

export default App;
