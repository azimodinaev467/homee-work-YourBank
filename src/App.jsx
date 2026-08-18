import Box from '@mui/material/Box'
import Navbar from './components/Navbar'
import HeroSection from './components/HeroSection'
import ProductsSection from './components/ProductsSection'
import UseCasesSection from './components/UseCasesSection'
import FeaturesSection from './components/FeaturesSection'
import FaqSection from './components/FaqSection'
import TestimonialsSection, { CtaSection } from './components/TestimonialsSection'
import Footer from './components/Footer'
import dotsDecor from './assets/Group (3).png'

export default function App() {
  return (
    /* Full-width background */
    <Box
      sx={{
        minHeight: '100vh',
        width: '100%',
        color: '#fff',
        fontFamily: 'Inter, Arial, sans-serif',
        bgcolor: '#171817',
      }}
    >
      {/* Max-width content container — centres everything on large screens */}
      <Box
        sx={{
          position: 'relative',
          maxWidth: 1280,
          width: '100%',
          mx: 'auto',
          px: { xs: 2, sm: 3, md: 5 },
          py: { xs: 1.5, md: 1 },
          overflow: 'hidden',
        }}
      >
        {/* Dot pattern top-left decoration */}
        <Box
          component="img"
          src={dotsDecor}
          alt=""
          aria-hidden="true"
          sx={{
            position: 'absolute',
            top: 0,
            left: 0,
            width: { xs: 120, md: 259 },
            opacity: 0.6,
            pointerEvents: 'none',
            zIndex: 0,
          }}
        />
        <Navbar />
        <HeroSection />
        <ProductsSection />
        <UseCasesSection />
        <FeaturesSection />
        <FaqSection />
        <TestimonialsSection />
        <CtaSection />
        <Footer />
      </Box>
    </Box>
  )
}

