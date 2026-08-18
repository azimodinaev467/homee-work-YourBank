import Box from '@mui/material/Box'
import Button from '@mui/material/Button'
import Stack from '@mui/material/Stack'
import Typography from '@mui/material/Typography'
import { lime } from '../constants/theme'

import icon5 from '../assets/Icon (5).png'
import icon6 from '../assets/Icon (6).png'
import icon7 from '../assets/Icon (7).png'
import icon8 from '../assets/Icon (8).png'
import iconBank from '../assets/Icon Container.png'
import iconBook from '../assets/Icon Container (1).png'
import iconBuilding from '../assets/Icon Container (2).png'
import dotsDecor from '../assets/Group (3).png'

const border = 'rgba(255,255,255,0.07)'
const cardBg = '#1a1c1a'

const individualsCards = [
  { label: 'Managing Personal Finances', icon: icon5 },
  { label: 'Saving for the Future',       icon: icon6 },
  { label: 'Homeownership',               icon: iconBank },
  { label: 'Education Funding',           icon: iconBook },
]

const businessCards = [
  { label: 'Startups and Entrepreneurs', icon: iconBuilding },
  { label: 'Cash Flow Management',       icon: icon8 },
  { label: 'Business Expansion',         icon: icon7 },
  { label: 'Payment Solutions',          icon: icon8 },
]

const individualsStats = [
  { value: '78%', label: 'Secure Retirement Planning' },
  { value: '63%', label: 'Manageable Debt Consolidation' },
  { value: '91%', label: 'Reducing financial burdens' },
]

const businessStats = [
  { value: '65%', label: 'Cash Flow Management' },
  { value: '70%', label: 'Drive Business Expansion' },
  { value: '45%', label: 'Streamline payroll processing' },
]

function CaseCard({ label, icon }) {
  return (
    <Box
      sx={{
        flex: '1 1 calc(50% - 6px)',
        minHeight: { xs: 110, md: 130 },
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 1.5,
        border: `1px solid ${border}`,
        borderRadius: 2,
        bgcolor: cardBg,
        p: 2,
        textAlign: 'center',
      }}
    >
      <Box
        component="img"
        src={icon}
        alt=""
        sx={{ width: 44, height: 44, objectFit: 'contain' }}
      />
      <Typography sx={{ color: '#e8ebe4', fontSize: { xs: 10, md: 12 }, fontWeight: 500, lineHeight: 1.3 }}>
        {label}
      </Typography>
    </Box>
  )
}

function StatItem({ value, label }) {
  return (
    <Box>
      <Typography sx={{ color: lime, fontSize: { xs: 28, md: 36 }, fontWeight: 700, lineHeight: 1 }}>
        {value}
      </Typography>
      <Typography sx={{ mt: 0.6, color: '#a2a49f', fontSize: { xs: 9, md: 11 }, lineHeight: 1.4, maxWidth: 130 }}>
        {label}
      </Typography>
    </Box>
  )
}

function CardsGrid({ cards }) {
  return (
    <Box
      sx={{
        position: 'relative',
        flex: '0 0 auto',
        width: { xs: '100%', md: '47%' },
        border: `1px solid ${border}`,
        borderRadius: 3,
        overflow: 'hidden',
        p: 0.75,
        bgcolor: '#141614',
      }}
    >
      {/* Dots decoration corner */}
      <Box
        component="img"
        src={dotsDecor}
        alt=""
        aria-hidden="true"
        sx={{
          position: 'absolute',
          top: 0,
          left: 0,
          width: 120,
          opacity: 0.4,
          pointerEvents: 'none',
          zIndex: 0,
        }}
      />
      <Box
        sx={{
          position: 'relative',
          zIndex: 1,
          display: 'flex',
          flexWrap: 'wrap',
          gap: '6px',
        }}
      >
        {cards.map((card) => (
          <CaseCard key={card.label} {...card} />
        ))}
      </Box>
    </Box>
  )
}

function InfoBlock({ title, description, stats }) {
  return (
    <Box sx={{ flex: 1, minWidth: 0 }}>
      <Typography
        component="h3"
        sx={{ color: '#f5f5f2', fontSize: { xs: 18, md: 24 }, fontWeight: 600, mb: 1.5 }}
      >
        {title}
      </Typography>
      <Typography sx={{ color: '#a2a49f', fontSize: { xs: 10, md: 13 }, lineHeight: 1.6, mb: 4 }}>
        {description}
      </Typography>

      <Stack direction="row" spacing={{ xs: 3, md: 5 }} sx={{ mb: 4, flexWrap: 'wrap', gap: 2 }}>
        {stats.map((s) => (
          <StatItem key={s.value} {...s} />
        ))}
      </Stack>

      <Button
        variant="outlined"
        sx={{
          borderColor: border,
          color: '#e8ebe4',
          textTransform: 'none',
          fontSize: 12,
          px: 2.5,
          py: 1,
          borderRadius: 5,
          '&:hover': { borderColor: lime, color: lime },
        }}
      >
        Learn More
      </Button>
    </Box>
  )
}

export default function UseCasesSection() {
  return (
    <Box
      component="section"
      sx={{ width: '100%', borderTop: `1px solid ${border}`, py: { xs: 5, md: 8 }, px: { xs: 2.5, sm: 4, md: 6 } }}
    >
      {/* Section header */}
      <Typography
        component="h2"
        sx={{ color: lime, fontSize: { xs: 24, md: 32 }, fontWeight: 700, mb: 1 }}
      >
        Use Cases
      </Typography>
      <Typography sx={{ color: '#a2a49f', fontSize: { xs: 10, md: 13 }, mb: { xs: 5, md: 8 }, maxWidth: 600 }}>
        At YourBank, we cater to the diverse needs of individuals and businesses alike,
        offering a wide range of financial solutions
      </Typography>

      {/* Row 1: Individuals — grid left, text right */}
      <Stack
        direction={{ xs: 'column', md: 'row' }}
        spacing={{ xs: 4, md: 6 }}
        sx={{ alignItems: { md: 'center' }, mb: { xs: 6, md: 10 } }}
      >
        <CardsGrid cards={individualsCards} />
        <InfoBlock
          title="For Individuals"
          description="For individuals, our mortgage services pave the way to homeownership, and our flexible personal loans provide vital support during various life milestones. We also prioritize retirement planning, ensuring a financially secure future for our customers."
          stats={individualsStats}
        />
      </Stack>

      {/* Row 2: Business — text left, grid right */}
      <Stack
        direction={{ xs: 'column-reverse', md: 'row' }}
        spacing={{ xs: 4, md: 6 }}
        sx={{ alignItems: { md: 'center' } }}
      >
        <InfoBlock
          title="For Business"
          description="For businesses, we empower growth with working capital solutions that optimize cash flow, and our tailored financing options fuel business expansion. Whatever your financial aspirations, YourBank is committed to providing the right tools and support to achieve them."
          stats={businessStats}
        />
        <CardsGrid cards={businessCards} />
      </Stack>
    </Box>
  )
}
