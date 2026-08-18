import Box from '@mui/material/Box'
import Button from '@mui/material/Button'
import Stack from '@mui/material/Stack'
import Typography from '@mui/material/Typography'
import CheckCircleIcon from '@mui/icons-material/CheckCircle'
import BankingVisual from './BankingVisual'
import { lime } from '../constants/theme'

export default function HeroSection() {
  return (
    <Box
      component="main"
      sx={{
        display: 'grid',
        gridTemplateColumns: { xs: '1fr', md: '1fr 1fr' },
        gap: { xs: 4, md: 5 },
        alignItems: 'center',
        minHeight: { md: 'calc(100vh - 82px)' },
        py: { xs: 8, md: 5 },
      }}
    >
      {/* Left: text content */}
      <Box sx={{ maxWidth: 510, textAlign: { xs: 'center', md: 'left' } }}>
        {/* Badge */}
        <Stack direction="row" sx={{ justifyContent: { xs: 'center', md: 'flex-start' } }}>
          <Box
            sx={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 0.7,
              px: 1.25,
              py: 0.8,
              bgcolor: '#282928',
              borderRadius: 5,
            }}
          >
            <CheckCircleIcon sx={{ color: lime, fontSize: 14 }} />
            <Typography sx={{ color: '#d3d5d0', fontSize: { xs: 9, md: 12 } }}>
              No LLC Required, No Credit Check.
            </Typography>
          </Box>
        </Stack>

        {/* Headline */}
        <Typography
          component="h1"
          sx={{
            mt: 2.5,
            color: '#f8f8f7',
            fontSize: { xs: 29, sm: 37, md: 39 },
            fontWeight: 700,
            lineHeight: 1.17,
            letterSpacing: '-.8px',
          }}
        >
          Welcome to YourBank
          <br />
          Empowering Your{' '}
          <Box component="span" sx={{ color: lime }}>
            Financial
            <Box component="br" sx={{ display: { xs: 'none', md: 'inline' } }} /> Journey
          </Box>
        </Typography>

        {/* Description */}
        <Typography
          sx={{
            mt: 2,
            maxWidth: 500,
            color: '#bfc2bc',
            fontSize: { xs: 12, md: 13 },
            lineHeight: 1.55,
          }}
        >
          At YourBank, our mission is to provide comprehensive banking solutions that empower
          individuals and businesses to achieve their financial goals. We are committed to delivering
          personalized and innovative services that prioritize our customers' needs.
        </Typography>

        {/* CTA */}
        <Button
          sx={{
            mt: 3.5,
            px: 2.5,
            py: 1.25,
            borderRadius: 5,
            color: '#18200d',
            bgcolor: lime,
            fontSize: 12,
            textTransform: 'none',
            '&:hover': { bgcolor: '#caff55' },
          }}
        >
          Open Account
        </Button>
      </Box>

      {/* Right: banking visual */}
      <BankingVisual />
    </Box>
  )
}
