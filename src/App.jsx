import { Routes, Route, Navigate } from 'react-router-dom'
import Layout from './components/layout/Layout'
import HomePage from './pages/HomePage'
import CaseStudyPage from './pages/CaseStudyPage'
import CaseStudiesPage from './pages/CaseStudiesPage'
import PendingPage from './pages/PendingPage'
import ServiceDetailPage from './pages/ServiceDetailPage'
import CatalogDesignPage from './pages/CatalogDesignPage'
import ContactPage from './pages/ContactPage'
import AboutStudioPage from './pages/AboutStudioPage'
import PortfolioPage from './pages/PortfolioPage'
import { ALL_SERVICES } from './data/services/index'
import NotFoundPage from './pages/NotFoundPage'
import FaqPage from './pages/FaqPage'
import LegalPage from './pages/LegalPage'
import { BlogIndex, BuyingGuidePost, CatalogueCostPost } from './pages/BlogPage'
import { catalogueCost, guidePosts } from './data/blog'
import { LEGAL_PAGES } from './data/legal'
import { ROUTES } from './data/site'

// Live URLs that must keep their exact paths. They render a temporary page until
// each one is rebuilt with its own content.
const PENDING_PAGES = [
  { path: ROUTES.careers, title: 'Careers' },
]

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<HomePage />} />
        <Route path={ROUTES.about} element={<AboutStudioPage />} />
        {/* Old services hub page: removed, sends visitors to the home page services section */}
        <Route path={ROUTES.servicesHub} element={<Navigate to={ROUTES.services} replace />} />
        <Route path={ROUTES.contact} element={<ContactPage />} />
        <Route path={ROUTES.blog} element={<BlogIndex />} />
        <Route path={catalogueCost.path} element={<CatalogueCostPost />} />
        {guidePosts.map((post) => (
          <Route key={post.path} path={post.path} element={<BuyingGuidePost key={post.path} post={post} />} />
        ))}
        <Route path="/online-catalog-designing-service/" element={<CatalogDesignPage />} />
        {ALL_SERVICES.map((s) => (
          <Route key={s.path} path={s.path} element={<ServiceDetailPage key={s.id} s={s} />} />
        ))}
        {PENDING_PAGES.map((page) => (
          <Route
            key={page.path}
            path={page.path}
            element={<PendingPage title={page.title} path={page.path} />}
          />
        ))}
        <Route path={ROUTES.portfolio} element={<PortfolioPage />} />
        <Route path={ROUTES.faq} element={<FaqPage />} />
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
