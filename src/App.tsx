import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Layout from './components/layout/Layout'
import About from './pages/About'
import Contact from './pages/Contact'
import Home from './pages/Home'
import NotFound from './pages/NotFound'
import Programs from './pages/Programs'
import ServiceDetail from './pages/ServiceDetail'
import Services from './pages/Services'
import SocialWork from './pages/SocialWork'

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Layout renders the shared shell; the matching page renders in its <Outlet />. */}
        <Route element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="about" element={<About />} />
          <Route path="services" element={<Services />} />
          <Route path="services/:slug" element={<ServiceDetail />} />
          <Route path="programs" element={<Programs />} />
          <Route path="social-work" element={<SocialWork />} />
          <Route path="contact" element={<Contact />} />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}
