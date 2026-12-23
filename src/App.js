import React, { useState, Suspense, lazy } from 'react';
import { Layout, message } from 'antd';
import axios from 'axios';
import {
  BrowserRouter as Router,
  Routes,
  Route,
  useLocation,
  Navigate,
  matchRoutes
} from 'react-router-dom';
import splitPage from './utils/splitPage';

import './App.css';

// Backend URL: localhost -> http://localhost:5000, live -> Render (from siteData.js)
import { API_BASE_URL } from './data/siteData';


// Components & Pages imports
import ScrollToTop from './components/ScrollToTop';
import MetaPixel from './components/MetaPixel';
import TopBar from './components/TopBar';
import useAutoPopup from './hooks/useAutoPopup';
import FloatingContact from './components/FloatingContact';
import MobileBottomNav from './components/MobileBottomNav';
import Navbar from './components/Navbar';
import Seo from './components/Seo';
import FooterContact from './components/FooterContact';
import InquiryModal from './components/InquiryModal';
import NotFoundPage from './pages/NotFoundPage';
import { pageSeo } from './data/pageSeo';

// Every page has its own JavaScript file (src/utils/splitPage.js): visitors download only what they open.
const HomePage = splitPage(() => import('./pages/HomePage'));
const FalseCeilingPage = splitPage(() => import('./pages/FalseCeilingPage'));
const AboutUsPage = splitPage(() => import('./pages/AboutUs'));
const ContactPage = splitPage(() => import('./pages/ContactPage'));
const BlogPage = splitPage(() => import('./pages/BlogPage'));
const BlogDetails = splitPage(() => import('./pages/BlogDetails'));
const BedroomPage = splitPage(() => import('./pages/BedroomPage'));
const LivingHallPage = splitPage(() => import('./pages/LivingHallPage'));
const KitchenPage = splitPage(() => import('./pages/KitchenPage'));
const WardrobePage = splitPage(() => import('./pages/WardrobePage'));
const TermsConditionPage = splitPage(() => import('./pages/TermsConditionPage'));
const PrivacyPolicyPage = splitPage(() => import('./pages/PrivacyPolicyPage'));
const RefundPolicyPage = splitPage(() => import('./pages/RefundPolicyPage'));
const DisclaimerPage = splitPage(() => import('./pages/DisclaimerPage'));
const ShippingPolicyPage = splitPage(() => import('./pages/ShippingPolicyPage'));
const SupportPage = splitPage(() => import('./pages/SupportPage'));
const VastuPage = splitPage(() => import('./pages/VastuPage'));
const VastuAnalyzer = splitPage(() => import('./pages/VastuAnalyzer'));
const FactoryPage = splitPage(() => import('./pages/FactoryPage'));
const AreasPage = splitPage(() => import('./pages/AreasPage'));
const LocalityPage = splitPage(() => import('./pages/LocalityPage'));
const LocalServiceRoute = splitPage(() => import('./pages/LocalServiceRoute'));
const CeilingAreaRoute = splitPage(() => import('./pages/CeilingAreaRoute'));
const SlugPage = splitPage(() => import('./pages/SlugPage')); // /gypsum-false-ceiling, /3bhk-interior-design-gurgaon ...

// Same paths as the <Routes> below: src/index.js loads the page's file before the app starts.
// (A page missing here still works; it just loads a moment later.)
const PRELOAD_ROUTES = [
  ['/', HomePage], ['/false-ceiling', FalseCeilingPage], ['/about', AboutUsPage], ['/contact', ContactPage],
  ['/blogs', BlogPage], ['/blog/:id', BlogDetails], ['/bedroom', BedroomPage], ['/living-hall', LivingHallPage],
  ['/kitchen', KitchenPage], ['/wardrobe', WardrobePage], ['/terms', TermsConditionPage], ['/privacy', PrivacyPolicyPage],
  ['/refund', RefundPolicyPage], ['/disclaimer', DisclaimerPage], ['/shipping', ShippingPolicyPage], ['/support', SupportPage],
  ['/vastu', VastuPage], ['/vastu/analyze', VastuAnalyzer], ['/factory', FactoryPage],
  ['/interior-designers', AreasPage], ['/interior-designers/:city/:locality', LocalityPage],
  ['/false-ceiling/gurgaon/:area', CeilingAreaRoute], ['/:service/:city', LocalServiceRoute], ['/:slug', SlugPage],
].map(([path, Page]) => ({ path, Page }));

export const preloadPage = (pathname) => {
  const match = matchRoutes(PRELOAD_ROUTES, pathname);
  const Page = match && match[0].route.Page;
  return Page ? Page.preload().catch(() => {}) : Promise.resolve();
};

// Admin + estimate pages pull in Firebase, Quill editor etc. (~1 MB).
// Load them only when someone opens those pages, so normal visitors get a much lighter site.
// Each lazy page has its OWN Suspense: a Suspense around all routes breaks hydration of the
// pre-rendered pages (their HTML has no Suspense markers), so the whole page was rebuilt (slow LCP).
const lazyPage = (load) => {
  const Page = lazy(load);
  return (props) => (
    <Suspense fallback={<div style={{ minHeight: '60vh' }} />}>
      <Page {...props} />
    </Suspense>
  );
};
const AdminDashboard = lazyPage(() => import('./pages/AdminDashboard'));
const Login = lazyPage(() => import('./pages/Login'));
const EstimatePage = lazyPage(() => import('./pages/Estimate'));

const { Content } = Layout;

// --- SIMPLE PROTECTED ROUTE ---
const ProtectedRoute = ({ children }) => {

  const isAuthenticated =
    localStorage.getItem('adminAuth') === 'true';

  return isAuthenticated
   ? children
    : <Navigate to="/admin-login" replace />;
};

const LayoutContent = ({
  children,
  handleOpen,
  isModalOpen,
  handleClose,
  onFinish
}) => {

  const location = useLocation();

  const isAdminPage =
    location.pathname.startsWith('/admin');

  // Auto-open the free consultation form (timing in data/autoPopup.js)
  useAutoPopup({ isOpen: isModalOpen, open: handleOpen, pathname: location.pathname });

  return (
    <Layout style={{ background: '#fff' }}>

      {/* Top bar: rotating offers + call button (hidden on admin pages) */}
      {!isAdminPage && <TopBar />}

      {!isAdminPage && (
        <Navbar onOpenForm={handleOpen} />
      )}

      <Content>
        {children}
        {!isAdminPage && <FooterContact />}
      </Content>

      {/* WhatsApp + call buttons and the phone app bar (not on admin pages) */}
      {!isAdminPage && <FloatingContact />}
      {!isAdminPage && <MobileBottomNav onOpenForm={handleOpen} />}

      <InquiryModal
        isOpen={isModalOpen}
        onClose={handleClose}
        onFinish={onFinish}
      />

    </Layout>
  );
};

function App() {

  const [isModalOpen, setIsModalOpen] = useState(false);
  const handleOpen = () => setIsModalOpen(true);
  const handleClose = () => setIsModalOpen(false);
  const onFinish = async (values, type = 'lead') => {

    try {

      const endpoint =
        type === 'design'
         ? '/api/designs/add'
          : '/api/save-lead';

      const res = await axios.post(
        `${API_BASE_URL}${endpoint}`,
        values
      );

      if (res.status === 200) {
        message.success(
          `${type === 'design'? 'Design' : 'Lead'} successfully saved!`
        );
        if (type === 'lead') handleClose();
        return true;
      }

    } catch (err) {

      console.error(err);

      message.error('Backend connection failed!');

      return false;
    }
  };

  return (
    <Router>

      <ScrollToTop />
      <MetaPixel />
      <LayoutContent
        handleOpen={handleOpen}
        isModalOpen={isModalOpen}
        handleClose={handleClose}
        onFinish={onFinish}
      >

        <Routes>

          <Route
            path="/admin-dashboard"
            element={
              <ProtectedRoute>
                <Seo {...pageSeo.adminDashboard} />
                <AdminDashboard onFinish={onFinish} />
              </ProtectedRoute>
            }
          />

          <Route
            path="/admin-login"
            element={<><Seo {...pageSeo.adminLogin} /><Login /></>}
          />

          <Route
            path="/"
            element={<HomePage onOpenForm={handleOpen} />}
          />

          <Route
            path="/false-ceiling"
            element={<FalseCeilingPage onOpenForm={handleOpen} />}
          />

          <Route
            path="/about"
            element={<AboutUsPage onOpenForm={handleOpen} />}
          />

          <Route
            path="/contact"
            element={<ContactPage onOpenForm={handleOpen} />}
          />

          <Route
            path="/blogs"
            element={<BlogPage />}
          />

          <Route
            path="/blog/:id"
            element={<BlogDetails />}
          />

          <Route
            path="/bedroom"
            element={<BedroomPage onOpenForm={handleOpen} />}
          />

          <Route
            path="/living-hall"
            element={<LivingHallPage onOpenForm={handleOpen} />}
          />

          <Route
            path="/kitchen"
            element={<KitchenPage onOpenForm={handleOpen} />}
          />

          <Route
            path="/wardrobe"
            element={<WardrobePage onOpenForm={handleOpen} />}
          />

          {/* old website URLs that still get visits: send them to the new pages */}
          {[
            ['/privacy-policy', '/privacy'],
            ['/terms-conditions', '/terms'],
            ['/terms-and-conditions', '/terms'],
            ['/shipping-delivery', '/shipping'],
            ['/refund-policy', '/refund'],
            ['/contact-us', '/contact'],
            ['/about-us', '/about'],
            ['/blog', '/blogs'],
          ].map(([from, to]) => (
            <Route key={from} path={from} element={<Navigate to={to} replace />} />
          ))}

          <Route path="/terms" element={<TermsConditionPage />} />
          <Route path="/privacy" element={<PrivacyPolicyPage />} />
          <Route path="/refund" element={<RefundPolicyPage />} />
          <Route path="/disclaimer" element={<DisclaimerPage />} />
          <Route path="/vastu" element={<VastuPage />} />
          <Route path="/factory" element={<FactoryPage onOpenForm={handleOpen} />} />
          <Route path="/vastu/analyze" element={<VastuAnalyzer />} />

          <Route
            path="/shipping"
            element={<><Seo {...pageSeo.shipping} /><ShippingPolicyPage /></>}
          />
          <Route
            path="/support"
            element={<><Seo {...pageSeo.support} /><SupportPage /></>}
          />
          <Route
            path="/estimate"
            element={<><Seo {...pageSeo.estimate} /><EstimatePage onOpenForm={handleOpen} /></>}
          />

          {/* Local SEO: /interior-designers, /false-ceiling/noida, /interior-designers/ghaziabad/indirapuram ... */}
          <Route path="/interior-designers" element={<AreasPage />} />
          <Route path="/interior-designers/:city/:locality" element={<LocalityPage onOpenForm={handleOpen} />} />
          <Route path="/false-ceiling/gurgaon/:area" element={<CeilingAreaRoute onOpenForm={handleOpen} />} />
          {/* /false-ceiling/noida, /modular-kitchen/gurgaon ... (unknown service or city: 404) */}
          <Route path="/:service/:city" element={<LocalServiceRoute onOpenForm={handleOpen} />} />
          {/* /gypsum-false-ceiling, /3bhk-interior-design-gurgaon ... (data/ceilingPages.js, data/interiorPages.js; unknown: 404) */}
          <Route path="/:slug" element={<SlugPage onOpenForm={handleOpen} />} />

          {/* Any unknown URL: 404 page (noindex) - always keep this LAST */}
          <Route path="*" element={<NotFoundPage />} />
        </Routes>

      </LayoutContent>

    </Router>
  );
}

export default App;