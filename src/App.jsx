import { Navigate, Routes, Route } from 'react-router-dom'
import ProductPage from './ProductPage'
import { demoPages } from './dev/demoPages'
import BackdropLab from './dev/BackdropLab'
import { GalleryIndex, GallerySection } from './dev/Gallery'
import SectionFrame from './dev/SectionFrame'

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/gallery" replace />} />
      <Route path="/gallery" element={<GalleryIndex />} />
      <Route path="/gallery/frame/:sectionId/:fixtureId" element={<SectionFrame />} />
      <Route path="/gallery/:sectionId" element={<GallerySection />} />
      {Object.entries(demoPages).map(([name, sections]) => (
        <Route key={name} path={`/demo/${name}`} element={
          <ProductPage config={{ sections, meta: { title: `${name} · Just Sections demo`, robots: 'noindex' } }} />
        } />
      ))}
      <Route path="/demo/*" element={<Navigate to="/demo/404" replace />} />
      <Route path="/backdrops" element={<BackdropLab />} />
      <Route path="*" element={<Navigate to="/gallery" replace />} />
    </Routes>
  )
}
