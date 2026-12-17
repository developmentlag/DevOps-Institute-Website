import { useEffect } from "react";
import "@/App.css";
import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import { Toaster } from "sonner";
import { Analytics } from "@vercel/analytics/react";
import SiteAnalytics from "@/components/SiteAnalytics";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { StickyFeeBar } from "@/components/FeeHook";
import FloatingActions from "@/components/FloatingActions";
import Home from "@/pages/Home";
import { lazyPage } from "@/lib/lazyPage";
import { LOADERS } from "@/lib/pageLoaders";
import { SEO_ROUTES } from "@/data/seoRoutes";

const About = lazyPage("about", LOADERS.about);
const Courses = lazyPage("courses", LOADERS.courses);
const CourseDetail = lazyPage("courseDetail", LOADERS.courseDetail);
const Contact = lazyPage("contact", LOADERS.contact);
const Faqs = lazyPage("faqs", LOADERS.faqs);
const PrivacyPolicy = lazyPage("privacy", LOADERS.privacy);
const SeoLanding = lazyPage("seo", LOADERS.seo);
const NotFound = lazyPage("notFound", LOADERS.notFound);
const AgenticAiBuildDay = lazyPage("buildDay", LOADERS.buildDay);
const DevopsCoursePowaiAndheriEast = lazyPage("powaiAndheri", LOADERS.powaiAndheri);
const DevopsCourseFeesPowai = lazyPage("powaiFees", LOADERS.powaiFees);
const DevopsCourseWithPlacementMumbai = lazyPage("placementMumbai", LOADERS.placementMumbai);
const AwsAzureGcpDevopsCertification = lazyPage("cloudCerts", LOADERS.cloudCerts);

const ScrollToTop = () => {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
};

export function AppShell() {
  const { pathname } = useLocation();
  const buildDay = pathname === "/agentic-ai-build-day";
  return (
    <>
      <ScrollToTop />
      <div className={buildDay ? "min-h-screen bg-white" : "min-h-screen flex flex-col bg-white overflow-x-clip"}>
        {buildDay ? null : <Header />}
        <main className={buildDay ? undefined : "flex-1"}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/courses" element={<Courses />} />
            <Route path="/courses/:slug" element={<CourseDetail />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/faqs" element={<Faqs />} />
            <Route path="/privacy-policy" element={<PrivacyPolicy />} />
            <Route path="/agentic-ai-build-day" element={<AgenticAiBuildDay />} />
            <Route path="/devops-course-powai-andheri-east" element={<DevopsCoursePowaiAndheriEast />} />
            <Route path="/devops-course-fees-powai" element={<DevopsCourseFeesPowai />} />
            <Route path="/devops-course-with-placement-mumbai" element={<DevopsCourseWithPlacementMumbai />} />
            <Route path="/aws-azure-gcp-devops-certification" element={<AwsAzureGcpDevopsCertification />} />
            {SEO_ROUTES.filter((route) => route.path !== "/404").map((route) => (
              <Route key={route.path} path={route.path} element={<SeoLanding />} />
            ))}
            <Route path="/404" element={<NotFound />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </main>
        {buildDay ? null : <Footer />}
        {buildDay ? null : <div className="h-36" aria-hidden="true" />}
      </div>
      {buildDay ? null : <StickyFeeBar />}
      {buildDay ? null : <FloatingActions />}
      <Toaster position="top-center" richColors />
      <Analytics />
      <SiteAnalytics />
    </>
  );
}

function App() {
  return (
    <BrowserRouter>
      <AppShell />
    </BrowserRouter>
  );
}

export default App;
