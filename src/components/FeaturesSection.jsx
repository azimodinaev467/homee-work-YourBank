import { useState } from 'react'
import Box from '@mui/material/Box'
import Stack from '@mui/material/Stack'
import Typography from '@mui/material/Typography'
import { lime } from '../constants/theme'

const border = 'rgba(255,255,255,0.07)'
const cardBg = '#1a1c1a'

const tabs = ['Online Banking', 'Financial Tools', 'Customer Support']

const features = {
  'Online Banking': [
    {
      title: '24/7 Account Access',
      description:
        'Enjoy the convenience of accessing your accounts anytime, anywhere through our secure online banking platform. Check balances, transfer funds, and pay bills with ease.',
    },
    {
      title: 'Mobile Banking App',
      description:
        'Stay connected to your finances on the go with our user-friendly mobile banking app. Easily manage your accounts, deposit checks, and make payments from your smartphone or tablet.',
    },
    {
      title: 'Secure Transactions',
      description:
        'Rest assured knowing that your transactions are protected by industry-leading security measures. We employ encryption and multi-factor authentication to safeguard your financial information.',
    },
    {
      title: 'Bill Pay and Transfers',
      description:
        'Save time and avoid late fees with our convenient bill pay service. Set up recurring payments or make one-time transfers between your accounts with just a few clicks.',
    },
  ],
  'Financial Tools': [
    {
      title: 'Budgeting Tools',
      description:
        'Take control of your finances with our intuitive budgeting tools. Set spending limits, track expenses by category, and get insights to help you reach your financial goals.',
    },
    {
      title: 'Investment Tracker',
      description:
        'Monitor your portfolio performance in real time. Our investment tracker gives you a clear picture of your assets, returns, and market trends in one place.',
    },
    {
      title: 'Savings Goals',
      description:
        'Create and manage savings goals for the things that matter most. Automate contributions and watch your progress grow toward your target.',
    },
    {
      title: 'Financial Reports',
      description:
        'Get detailed monthly and annual financial reports. Understand your spending habits, income flow, and net worth with easy-to-read charts and summaries.',
    },
  ],
  'Customer Support': [
    {
      title: '24/7 Live Chat',
      description:
        'Get instant help from our support team anytime, day or night. Our live chat connects you with a real agent who can resolve your issue quickly.',
    },
    {
      title: 'Dedicated Advisors',
      description:
        'Every customer deserves personal attention. Our dedicated financial advisors are here to guide you through products, services, and life milestones.',
    },
    {
      title: 'Help Center',
      description:
        'Find answers to common questions in our comprehensive help center. Browse articles, tutorials, and FAQs organized by topic.',
    },
    {
      title: 'Fraud Protection',
      description:
        'We monitor your account around the clock for suspicious activity. If something looks off, we alert you immediately and take action to keep your money safe.',
    },
  ],
}

function FeatureCard({ title, description }) {
  return (
    <Box
      sx={{
        flex: '1 1 calc(50% - 6px)',
        minHeight: { xs: 'auto', md: 160 },
        p: { xs: 2.5, md: 3 },
        border: `1px solid ${border}`,
        borderRadius: 2,
        bgcolor: cardBg,
        display: 'flex',
        flexDirection: 'column',
        gap: 1.5,
      }}
    >
      <Stack direction="row" sx={{ justifyContent: 'space-between', alignItems: 'flex-start' }}>
        <Typography
          component="h3"
          sx={{ color: '#f5f5f2', fontSize: { xs: 13, md: 15 }, fontWeight: 600, lineHeight: 1.3, maxWidth: '85%' }}
        >
          {title}
        </Typography>
        {/* Arrow icon */}
        <Box
          sx={{
            width: 28,
            height: 28,
            flexShrink: 0,
            display: 'grid',
            placeItems: 'center',
            borderRadius: 1,
            bgcolor: 'rgba(183,255,36,0.08)',
            color: lime,
            fontSize: 16,
            lineHeight: 1,
          }}
        >
          ↗
        </Box>
      </Stack>
      <Typography sx={{ color: '#a2a49f', fontSize: { xs: 10, md: 12 }, lineHeight: 1.6 }}>
        {description}
      </Typography>
    </Box>
  )
}

export default function FeaturesSection() {
  const [activeTab, setActiveTab] = useState('Online Banking')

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
      {/* Header */}
      <Typography
        component="h2"
        sx={{ color: '#f5f5f2', fontSize: { xs: 24, md: 32 }, fontWeight: 700, mb: 1 }}
      >
        Our{' '}
        <Box component="span" sx={{ color: lime }}>
          Features
        </Box>
      </Typography>
      <Typography sx={{ color: '#a2a49f', fontSize: { xs: 10, md: 13 }, mb: { xs: 4, md: 7 }, maxWidth: 680, lineHeight: 1.6 }}>
        Experience a host of powerful features at YourBank, including seamless online banking,
        secure transactions, and personalized financial insights, all designed to enhance your
        banking experience
      </Typography>

      {/* Body: sidebar + cards */}
      <Stack direction={{ xs: 'column', md: 'row' }} spacing={{ xs: 3, md: 5 }} sx={{ alignItems: 'flex-start' }}>

        {/* Left sidebar tabs */}
        <Stack
          spacing={0}
          sx={{
            flexShrink: 0,
            width: { xs: '100%', md: 190 },
            border: { xs: `1px solid ${border}`, md: 'none' },
            borderRadius: { xs: 2, md: 0 },
            overflow: 'hidden',
            flexDirection: { xs: 'row', md: 'column' },
          }}
        >
          {tabs.map((tab) => (
            <Box
              key={tab}
              onClick={() => setActiveTab(tab)}
              sx={{
                flex: { xs: 1, md: 'unset' },
                px: { xs: 1.5, md: 2 },
                py: { xs: 1.2, md: 1.5 },
                cursor: 'pointer',
                color: activeTab === tab ? lime : '#a2a49f',
                fontSize: { xs: 10, md: 13 },
                fontWeight: activeTab === tab ? 600 : 400,
                borderBottom: { xs: 'none', md: activeTab === tab ? 'none' : `1px solid ${border}` },
                borderRight: { xs: activeTab === tab ? 'none' : `1px solid ${border}`, md: 'none' },
                transition: 'color 0.2s',
                textAlign: { xs: 'center', md: 'left' },
                '&:hover': { color: '#e0e3db' },
                userSelect: 'none',
              }}
            >
              {tab}
            </Box>
          ))}
        </Stack>

        {/* Right: feature cards 2×2 grid */}
        <Box
          sx={{
            flex: 1,
            display: 'flex',
            flexWrap: 'wrap',
            gap: '8px',
          }}
        >
          {features[activeTab].map((f) => (
            <FeatureCard key={f.title} title={f.title} description={f.description} />
          ))}
        </Box>
      </Stack>
    </Box>
  )
}
