import { AnimatePresence, motion, MotionConfig } from 'framer-motion'
import { lazy, Suspense } from 'react'
import { Route, Routes, useLocation } from 'react-router-dom'
import { ErrorBoundary } from '@/components/layout/ErrorBoundary'
import { Footer } from '@/components/layout/Footer'
import { Navbar } from '@/components/layout/Navbar'
import { ScrollProgress } from '@/components/layout/ScrollProgress'
import { Cursor } from '@/components/ui/Cursor'
import { SmoothScrollProvider } from '@/hooks/useSmoothScroll'
import { HomePage } from '@/pages/HomePage'
import { NotFoundPage } from '@/pages/NotFoundPage'

const ProjectPage = lazy(() => import('@/pages/ProjectPage'))

export function App() {
  const location = useLocation()

  return (
    <MotionConfig reducedMotion="user">
      <SmoothScrollProvider>
        <a className="skip-link" href="#main">Skip to content</a>
        <ScrollProgress />
        <Navbar />
        <main id="main" tabIndex={-1}>
          <ErrorBoundary key={location.pathname}>
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={location.pathname}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.28 }}
              >
                <Suspense fallback={<div className="min-h-svh" aria-busy="true" />}>
                  <Routes location={location}>
                    <Route path="/" element={<HomePage />} />
                    <Route path="/work/:slug" element={<ProjectPage />} />
                    <Route path="*" element={<NotFoundPage />} />
                  </Routes>
                </Suspense>
              </motion.div>
            </AnimatePresence>
          </ErrorBoundary>
        </main>
        <Footer />
        <Cursor />
      </SmoothScrollProvider>
    </MotionConfig>
  )
}
