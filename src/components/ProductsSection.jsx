import { useState } from 'react'
import Box from '@mui/material/Box'
import ButtonBase from '@mui/material/ButtonBase'
import Stack from '@mui/material/Stack'
import Typography from '@mui/material/Typography'
import AccountBalanceWalletOutlinedIcon from '@mui/icons-material/AccountBalanceWalletOutlined'
import BusinessCenterOutlinedIcon from '@mui/icons-material/BusinessCenterOutlined'
import PaymentsOutlinedIcon from '@mui/icons-material/PaymentsOutlined'
import { lime } from '../constants/theme'

const border = 'rgba(255, 255, 255, 0.06)'

const products = {
  individuals: [
    {
      title: 'Checking Accounts',
      description:
        'Enjoy easy and convenient access to your funds with our range of checking account options. Benefit from features such as online and mobile banking, debit cards, and free ATM access.',
      icon: 'checking',
    },
    {
      title: 'Savings Accounts',
      description:
        "Build your savings with our competitive interest rates and flexible savings account options. Whether you're saving for a specific goal or want to grow your wealth over time, we have the right account for you.",
      icon: 'savings',
    },
    {
      title: 'Loans and Mortgages',
      description:
        'Realize your dreams with our flexible loan and mortgage options. From personal loans to home mortgages, our experienced loan officers are here to guide you through the application process and help you secure the funds you need.',
      icon: 'loans',
    },
  ],
  businesses: [
    {
      title: 'Business Checking',
      description:
        'Manage everyday business spending with simple tools, flexible access, and banking services designed around the way your company works.',
      icon: 'checking',
    },
    {
      title: 'Business Savings',
      description:
        "Put your company's cash to work with smart savings options, competitive rates, and the flexibility to plan for what comes next.",
      icon: 'savings',
    },
    {
      title: 'Business Financing',
      description:
        'Keep your plans moving forward with practical lending options and guidance from a team that understands your business goals.',
      icon: 'loans',
    },
  ],
}

function ProductIcon({ kind }) {
  const Icon =
    kind === 'checking'
      ? BusinessCenterOutlinedIcon
      : kind === 'savings'
      ? AccountBalanceWalletOutlinedIcon
      : PaymentsOutlinedIcon

  return (
    <Box
      aria-hidden="true"
      sx={{
        width: 48,
        height: 48,
        display: 'grid',
        placeItems: 'center',
        borderRadius: '50%',
        color: lime,
        bgcolor: 'rgba(183, 255, 36, 0.09)',
        boxShadow:
          '0 0 0 7px rgba(183, 255, 36, 0.025), 0 0 24px rgba(183, 255, 36, 0.08)',
      }}
    >
      <Icon sx={{ fontSize: 23 }} />
    </Box>
  )
}

function ProductCard({ product, last }) {
  return (
    <Box
      component="article"
      sx={{
        flex: 1,
        minWidth: 0,
        px: { xs: 2, md: 3.5 },
        py: { xs: 3.5, md: 0 },
        textAlign: 'center',
        borderRight: { xs: 'none', md: last ? 'none' : `1px solid ${border}` },
        borderBottom: { xs: last ? 'none' : `1px solid ${border}`, md: 'none' },
      }}
    >
      <Stack sx={{ alignItems: 'center' }}>
        <ProductIcon kind={product.icon} />
        <Typography
          component="h3"
          sx={{ mt: 3.4, color: '#f5f5f2', fontSize: { xs: 13, md: 15 }, fontWeight: 500 }}
        >
          {product.title}
        </Typography>
        <Typography
          sx={{ mt: 1.45, maxWidth: 295, color: '#a5a7a2', fontSize: { xs: 10, md: 12 }, lineHeight: 1.45 }}
        >
          {product.description}
        </Typography>
      </Stack>
    </Box>
  )
}

export default function ProductsSection() {
  const [audience, setAudience] = useState('individuals')

  return (
    <Box
      component="section"
      aria-labelledby="products-title"
      sx={{
        width: '100%',
        borderTop: `1px solid ${border}`,
      }}
    >
      <Box
        sx={{
          px: { xs: 2.5, sm: 5, md: 7 },
          py: { xs: 3, md: 3.2 },
        }}
      >
        {/* Header row */}
        <Stack
          direction={{ xs: 'column', md: 'row' }}
          sx={{
            alignItems: { xs: 'center', md: 'flex-start' },
            justifyContent: 'space-between',
            gap: 2,
          }}
        >
          <Box sx={{ textAlign: { xs: 'center', md: 'left' } }}>
            <Typography
              id="products-title"
              component="h2"
              sx={{ color: '#f8f8f5', fontSize: { xs: 20, md: 27 }, fontWeight: 600, lineHeight: 1.15 }}
            >
              Our <Box component="span" sx={{ color: lime }}>Products</Box>
            </Typography>
            <Typography
              sx={{ mt: 1.1, maxWidth: 570, color: '#a2a49f', fontSize: { xs: 9, md: 12 }, lineHeight: 1.35 }}
            >
              Discover a range of comprehensive and customizable banking products at YourBank,
              designed to suit your unique financial needs and aspirations
            </Typography>
          </Box>

          {/* Toggle: Individuals / Businesses */}
          <Box
            role="tablist"
            aria-label="Product audience"
            sx={{
              display: 'flex',
              flexShrink: 0,
              p: 0.65,
              border: `1px solid ${border}`,
              borderRadius: 8,
              bgcolor: 'rgba(255,255,255,0.01)',
            }}
          >
            {[['individuals', 'For Individuals'], ['businesses', 'For Businesses']].map(
              ([value, label]) => (
                <ButtonBase
                  key={value}
                  role="tab"
                  aria-selected={audience === value}
                  onClick={() => setAudience(value)}
                  sx={{
                    px: { xs: 1.45, md: 2 },
                    py: 1.05,
                    borderRadius: 7,
                    color: audience === value ? '#17200b' : '#f0f0ed',
                    bgcolor: audience === value ? lime : 'transparent',
                    fontSize: { xs: 9, md: 11 },
                    whiteSpace: 'nowrap',
                    transition: 'background-color .2s',
                    '&:hover': {
                      bgcolor: audience === value ? '#caff55' : 'rgba(255,255,255,.06)',
                    },
                  }}
                >
                  {label}
                </ButtonBase>
              )
            )}
          </Box>
        </Stack>

        {/* Product cards */}
        <Stack
          direction={{ xs: 'column', md: 'row' }}
          sx={{ mt: { xs: 2.5, md: 6.5 }, alignItems: 'stretch' }}
        >
          {products[audience].map((product, index) => (
            <ProductCard
              key={product.title}
              product={product}
              last={index === products[audience].length - 1}
            />
          ))}
        </Stack>
      </Box>
    </Box>
  )
}
