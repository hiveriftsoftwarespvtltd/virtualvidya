import { createBrowserRouter } from 'react-router';
import { HomePage } from './pages/HomePage';
import { CollegeListingPage } from './pages/CollegeListingPage';
import { CollegeDetailPage } from './pages/CollegeDetailPage';
import { CourseDetailPage } from './pages/CourseDetailPage';
import { ContactPage } from './pages/ContactPage';
import { AboutPage } from './pages/AboutPage';
import { UniversityDetailPage } from './pages/UniversityDetailPage';
import { FeeStructurePage } from './pages/FeeStructurePage';
import { AccreditationPage } from './pages/AccreditationPage';
import { FinancingPage } from './pages/FinancingPage';
import { Layout } from './components/Layout';

export const router = createBrowserRouter([
  {
    path: '/',
    Component: Layout,
    children: [
      { index: true, Component: HomePage },
      { path: 'about', Component: AboutPage },
      { path: 'colleges', Component: CollegeListingPage },
      { path: 'colleges/:id', Component: CollegeDetailPage },
      { path: 'courses/:id', Component: CourseDetailPage },
      { path: 'contact', Component: ContactPage },
      { path: 'universities/:slug/details', Component: UniversityDetailPage },
      { path: 'universities/:slug/fees', Component: FeeStructurePage },
      { path: 'accreditation', Component: AccreditationPage },
      { path: 'financing', Component: FinancingPage },
    ],
  },
]);