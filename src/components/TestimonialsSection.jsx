import { useState } from 'react'
import Box from '@mui/material/Box'
import Button from '@mui/material/Button'
import IconButton from '@mui/material/IconButton'
import Stack from '@mui/material/Stack'
import Typography from '@mui/material/Typography'
import ArrowBackIcon from '@mui/icons-material/ArrowBack'
import ArrowForwardIcon from '@mui/icons-material/ArrowForward'
import FormatQuoteIcon from '@mui/icons-material/FormatQuote'
import { lime } from '../constants/theme'
import dotsDecor from '../assets/Group (3).png'

const border = 'rgba(255,255,255,0.07)'

const testimonials = {
  individuals: [
    {
      name: 'Sara T',
      text: 'YourBank has been my trusted financial partner for years. Their personalized service and innovative digital banking solutions have made managing my finances a breeze.',
    },
    {
      name: 'John D',
      text: 'I recently started my own business, and YourBank has been instrumental in helping me set up my business accounts and secure the financing I needed. Their expert guidance and tailored solutions have been invaluable.',
    },
    {
      name: 'Emily G',
      text: 'I love the convenience of YourBank\'s mobile banking app. It allows me to stay on top of my finances and monitor transactions on the go. The app is user-friendly and secure, giving me peace of mind.',
    },
    {
      name: 'Michael R',
      text: 'The customer support team at YourBank is outstanding. Whenever I have a question or concern, they are quick to respond and always go above and beyond to help me resolve any issue.',
    },
    {
      name: 'Linda K',
      text: 'Switching to YourBank was the best financial decision I\'ve made. Their savings account rates are competitive, and the online tools make it easy to track my progress toward my goals.',
    },
  ],
  businesses: [
    {
      name: 'Alex M',
      text: 'YourBank has been pivotal in scaling our startup. Their business financing options and dedicated advisors understood our vision from day one.',
    },
    {
      name: 'Rachel P',
      text: 'Cash flow management used to keep me up at night. YourBank\'s business tools gave us full visibility and control. We couldn\'t be more satisfied.',
    },
    {
      name: 'David W',
      text: 'From payroll processing to business expansion loans, YourBank has supported every stage of our company\'s growth. Highly recommended.',
    },
  ],
}

export default function TestimonialsSection() {
  const [audience, setAudience] = useState('individuals')
  const [index, setIndex] = useState(0)

  const list = testimonials[audience]
  const total = list.length

  // Show 3 cards on desktop, 1 on mobile
  const getCards = () => {
    if (total <= 3) return list
    const cards = []
    for (let i = 0; i < 3; i++) {
      cards.push(list[(index + i) % total])
    }
    return cards
  }

  const handleAudience = (val) => {
    setAudience(val)
    setIndex(0)
  }

  const prev = () => setIndex((i) => (i - 1 + total) % total)
  const next = () => setIndex((i) => (i + 1) % total)

  const cards = getCards()

  return (
    <Box
      component="section"
      sx={{
        width: '100%',
        borderTop: `1px solid ${border}`,
        py: { xs: 5, md: 8 },
        px: { xs: 2.5, sm: 4, md: 6 },
      }}
    >
      {/* Header row */}
      <Stack
        direction={{ xs: 'column', md: 'row' }}
        sx={{ justifyContent: 'space-between', alignItems: { xs: 'flex-start', md: 'flex-end' }, gap: 3, mb: { xs: 4, md: 6 } }}
      >
        <Box sx={{ maxWidth: 580 }}>
          <Typography
            component="h2"
            sx={{ color: '#f5f5f2', fontSize: { xs: 24, md: 34 }, fontWeight: 700, mb: 1.2 }}
          >
            Our{' '}
            <Box component="span" sx={{ color: lime }}>Testimonials</Box>
          </Typography>
          <Typography sx={{ color: '#a2a49f', fontSize: { xs: 10, md: 13 }, lineHeight: 1.6 }}>
            Discover how YourBank has transformed lives with innovative digital solutions and
            personalized customer service. See why our clients trust us for a secure and
            prosperous financial journey
          </Typography>
        </Box>

        {/* Toggle */}
        <Box
          role="tablist"
          sx={{
            display: 'flex',
            flexShrink: 0,
            p: 0.65,
            border: `1px solid ${border}`,
            borderRadius: 8,
            bgcolor: 'rgba(255,255,255,0.01)',
          }}
        >
          {[['individuals', 'For Individuals'], ['businesses', 'For Businesses']].map(([val, label]) => (
            <Box
              key={val}
              role="tab"
              aria-selected={audience === val}
              onClick={() => handleAudience(val)}
              sx={{
                px: { xs: 1.6, md: 2.2 },
                py: 1.1,
                borderRadius: 7,
                color: audience === val ? '#17200b' : '#f0f0ed',
                bgcolor: audience === val ? lime : 'transparent',
                fontSize: { xs: 10, md: 12 },
                whiteSpace: 'nowrap',
                cursor: 'pointer',
                transition: 'background-color .2s',
                userSelect: 'none',
                '&:hover': { bgcolor: audience === val ? '#caff55' : 'rgba(255,255,255,.06)' },
              }}
            >
              {label}
            </Box>
          ))}
        </Box>
      </Stack>

      {/* Cards */}
      <Stack
        direction={{ xs: 'column', md: 'row' }}
        spacing={2}
        sx={{ mb: { xs: 3, md: 4 } }}
      >
        {cards.map((card, i) => {
          const isCenter = i === 1 || cards.length === 1
          return (
            <Box
              key={card.name + i}
              sx={{
                flex: 1,
                p: { xs: 2.5, md: 3.5 },
                border: `1px solid ${border}`,
                borderRadius: 3,
                bgcolor: '#1a1c1a',
                textAlign: 'center',
                opacity: isCenter ? 1 : 0.45,
                transform: isCenter ? 'scale(1)' : 'scale(0.97)',
                transition: 'opacity .3s, transform .3s',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                gap: 2,
              }}
            >
              {/* Quote icon */}
              <FormatQuoteIcon sx={{ color: lime, fontSize: 36, opacity: 0.9 }} />

              <Typography
                sx={{
                  color: isCenter ? '#f0f0ed' : '#a2a49f',
                  fontSize: { xs: 11, md: 13 },
                  lineHeight: 1.7,
                  fontWeight: isCenter ? 500 : 400,
                }}
              >
                {card.text}
              </Typography>

              <Typography
                sx={{ color: lime, fontSize: { xs: 12, md: 14 }, fontWeight: 600, mt: 'auto' }}
              >
                {card.name}
              </Typography>
            </Box>
          )
        })}
      </Stack>

      {/* Navigation arrows */}
      <Stack direction="row" spacing={2} sx={{ justifyContent: 'center' }}>
        <IconButton
          onClick={prev}
          sx={{
            border: `1px solid ${border}`,
            color: '#e8ebe4',
            '&:hover': { borderColor: lime, color: lime },
          }}
        >
          <ArrowBackIcon />
        </IconButton>
        <IconButton
          onClick={next}
          sx={{
            border: `1px solid ${border}`,
            color: '#e8ebe4',
            '&:hover': { borderColor: lime, color: lime },
          }}
        >
          <ArrowForwardIcon />
        </IconButton>
      </Stack>
    </Box>
  )
}

/* ─── CTA Banner ─────────────────────────────────────── */
export function CtaSection() {
  return (
    <Box
      sx={{
        mx: { xs: 2.5, sm: 4, md: 6 },
        mb: { xs: 5, md: 8 },
        p: { xs: 3, md: 5 },
        borderRadius: 3,
        border: `1px solid ${border}`,
        bgcolor: '#1a1c1a',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* Dots decoration */}
      <Box
        component="img"
        src={dotsDecor}
        alt=""
        aria-hidden="true"
        sx={{
          position: 'absolute',
          top: 0,
          left: 0,
          width: { xs: 100, md: 160 },
          opacity: 0.35,
          pointerEvents: 'none',
        }}
      />
      <Stack
        direction={{ xs: 'column', md: 'row' }}
        spacing={{ xs: 3, md: 4 }}
        sx={{ alignItems: { md: 'center' }, justifyContent: 'space-between', position: 'relative', zIndex: 1 }}
      >
        <Box sx={{ maxWidth: 620 }}>
          <Typography
            component="h2"
            sx={{ color: '#f5f5f2', fontSize: { xs: 20, md: 28 }, fontWeight: 700, mb: 1.5, lineHeight: 1.3 }}
          >
            Start your financial journey with{' '}
            <Box component="span" sx={{ color: lime }}>YourBank today!</Box>
          </Typography>
          <Typography sx={{ color: '#a2a49f', fontSize: { xs: 10, md: 13 }, lineHeight: 1.65 }}>
            Lorem ipsum dolor sit amet consectetur. Blandit odio semper risus pellentesque elit.
            Pellentesque eget ut imperdiet nulla penatibus. Nascetur viverra arcu sed amet cursus purus.
          </Typography>
        </Box>

        <Button
          sx={{
            flexShrink: 0,
            px: { xs: 3, md: 4 },
            py: { xs: 1.3, md: 1.6 },
            borderRadius: 6,
            bgcolor: lime,
            color: '#17200b',
            fontWeight: 600,
            fontSize: { xs: 12, md: 14 },
            textTransform: 'none',
            whiteSpace: 'nowrap',
            '&:hover': { bgcolor: '#caff55' },
          }}
        >
          Open Account
        </Button>
      </Stack>
    </Box>
  )
}
