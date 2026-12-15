import { Navigate, Routes, Route } from 'react-router-dom'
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
      <Route path="/backdrops" element={<BackdropLab />} />
      <Route path="*" element={<Navigate to="/gallery" replace />} />
    </Routes>
  )
}
