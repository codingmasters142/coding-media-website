import { lazy } from 'react'
import { Routes, Route } from 'react-router-dom'
import Layout from './components/layout/Layout'
import HomePage from './pages/HomePage'
import { SERVICE_ROUTES, BLOG_ROUTES } from './data/services/nav'
import { LEGAL_PAGES } from './data/legal'
import { ROUTES } from './data/site'

// The homepage loads with the main bundle. Every other page is its own chunk,
// downloaded only when that page is opened (Layout wraps them in Suspense).
// Route lists come from the light nav.json, so the full service and blog
// content stays inside those chunks.
const named = (load, name) => lazy(() => load().then((m) => ({ default: m[name] })))
const loadBlog = () => import('./pages/BlogPage')
const loadService = () => import('./pages/ServiceDetailPage')
const CaseStudyPage = lazy(() => import('./pages/CaseStudyPage'))
const CaseStudiesPage = lazy(() => import('./pages/CaseStudiesPage'))
const PendingPage = lazy(() => import('./pages/PendingPage'))
const CareersPage = lazy(() => import('./pages/CareersPage'))
const OurServicesPage = lazy(() => import('./pages/OurServicesPage'))
const ServiceRoute = named(loadService, 'ServiceRoute')
const CatalogDesignPage = lazy(() => import('./pages/CatalogDesignPage'))
const ContactPage = lazy(() => import('./pages/ContactPage'))
const AboutStudioPage = lazy(() => import('./pages/AboutStudioPage'))
const NotFoundPage = lazy(() => import('./pages/NotFoundPage'))
const FaqPage = lazy(() => import('./pages/FaqPage'))
const LocationPage = lazy(() => import('./pages/LocationPage'))
const InternationalPage = lazy(() => import('./pages/InternationalPage'))
const LocationsIndex = named(() => import('./pages/LocationPage'), 'LocationsIndex')
const LegalPage = lazy(() => import('./pages/LegalPage'))
const BlogIndex = named(loadBlog, 'BlogIndex')
const CatalogueCostPost = named(loadBlog, 'CatalogueCostPost')
const GuidePostRoute = named(loadBlog, 'GuidePostRoute')

// Live URLs that must keep their exact paths. They render a temporary page until
// each one is rebuilt with its own content.
const PENDING_PAGES = []

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<HomePage />} />
        <Route path={ROUTES.about} element={<AboutStudioPage />} />
        <Route path={ROUTES.careers} element={<CareersPage />} />
        {/* Old services hub page: removed, sends visitors to the home page services section */}
        <Route path={ROUTES.servicesHub} element={<OurServicesPage />} />
        <Route path={ROUTES.contact} element={<ContactPage />} />
        <Route path={ROUTES.blog} element={<BlogIndex />} />
        <Route path={BLOG_ROUTES.catalogueCost} element={<CatalogueCostPost />} />
        {BLOG_ROUTES.guides.map((path) => (
          <Route key={path} path={path} element={<GuidePostRoute path={path} />} />
        ))}
        <Route path="/online-catalog-designing-service/" element={<CatalogDesignPage />} />
        {SERVICE_ROUTES.map((s) => (
          <Route key={s.path} path={s.path} element={<ServiceRoute id={s.id} />} />
        ))}
        {PENDING_PAGES.map((page) => (
          <Route
            key={page.path}
            path={page.path}
            element={<PendingPage title={page.title} path={page.path} />}
          />
        ))}
        <Route path={ROUTES.faq} element={<FaqPage />} />
        <Route path={ROUTES.locations} element={<LocationsIndex />} />
        <Route path="/locations/:city/" element={<LocationPage />} />
        <Route path="/international/" element={<InternationalPage slug="" />} />
        <Route path="/international/:slug/" element={<InternationalPage />} />
        {LEGAL_PAGES.map((doc) => (
          <Route key={doc.path} path={doc.path} element={<LegalPage key={doc.id} doc={doc} />} />
        ))}
        <Route path="/case-studies/" element={<CaseStudiesPage />} />
        <Route path="/case-studies/:slug/" element={<CaseStudyPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  )
}
