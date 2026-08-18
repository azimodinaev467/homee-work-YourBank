import Box from '@mui/material/Box'
import Stack from '@mui/material/Stack'
import Typography from '@mui/material/Typography'
import IconButton from '@mui/material/IconButton'
import EmailIcon from '@mui/icons-material/Email'
import PhoneIcon from '@mui/icons-material/Phone'
import LocationOnIcon from '@mui/icons-material/LocationOn'
import FacebookIcon from '@mui/icons-material/Facebook'
import TwitterIcon from '@mui/icons-material/Twitter'
import LinkedInIcon from '@mui/icons-material/LinkedIn'
import { lime, navItems } from '../constants/theme'
import logo from '../assets/Logo (1).png'

const border = 'rgba(255,255,255,0.07)'

const contactInfo = [
  { icon: EmailIcon,     text: 'hello@skillbirdge.com' },
  { icon: PhoneIcon,     text: '+91 91813 23 2309' },
  { icon: LocationOnIcon, text: 'Somewhere in the World' },
]

const socialIcons = [
  { Icon: FacebookIcon, label: 'Facebook' },
  { Icon: TwitterIcon,  label: 'Twitter'  },
  { Icon: LinkedInIcon, label: 'LinkedIn' },
]

export default function Footer() {
  return (
    <Box
      component="footer"
      sx={{
        width: '100%',
        borderTop: `1px solid ${border}`,
        pt: { xs: 5, md: 7 },
        pb: { xs: 3, md: 4 },
        px: { xs: 2.5, sm: 4, md: 6 },
      }}
    >
      {/* Logo + brand name */}
      <Stack sx={{ alignItems: 'center', mb: 3 }}>
        <Box
          component="img"
          src={logo}
          alt="YourBank logo"
          sx={{ width: 48, height: 48, objectFit: 'contain' }}
        />
      </Stack>

      {/* Nav links */}
      <Stack
        direction="row"
        spacing={{ xs: 2, md: 4 }}
        sx={{ justifyContent: 'center', mb: 4, flexWrap: 'wrap', gap: 1 }}
      >
        {navItems.map((item) => (
          <Typography
            key={item}
            sx={{
              color: '#a2a49f',
              fontSize: { xs: 11, md: 13 },
              cursor: 'pointer',
              '&:hover': { color: '#f0f0ed' },
              transition: 'color 0.2s',
            }}
          >
            {item}
          </Typography>
        ))}
      </Stack>

      {/* Divider */}
      <Box sx={{ borderTop: `1px solid ${border}`, mb: 4 }} />

      {/* Contact info */}
      <Stack
        direction={{ xs: 'column', md: 'row' }}
        spacing={{ xs: 1.5, md: 5 }}
        sx={{ justifyContent: 'center', alignItems: 'center', mb: 5 }}
      >
        {contactInfo.map(({ icon: Icon, text }) => (
          <Stack key={text} direction="row" spacing={1} sx={{ alignItems: 'center' }}>
            <Icon sx={{ color: lime, fontSize: 16 }} />
            <Typography sx={{ color: '#c8cbc4', fontSize: { xs: 11, md: 13 } }}>
              {text}
            </Typography>
          </Stack>
        ))}
      </Stack>

      {/* Bottom bar: social | copyright | links */}
      <Stack
        direction={{ xs: 'column', md: 'row' }}
        sx={{
          justifyContent: 'space-between',
          alignItems: 'center',
          gap: 2,
        }}
      >
        {/* Social icons */}
        <Stack direction="row" spacing={1}>
          {socialIcons.map(({ Icon, label }) => (
            <IconButton
              key={label}
              aria-label={label}
              sx={{
                width: 36,
                height: 36,
                bgcolor: lime,
                color: '#17200b',
                '&:hover': { bgcolor: '#caff55' },
              }}
            >
              <Icon sx={{ fontSize: 18 }} />
            </IconButton>
          ))}
        </Stack>

        {/* Copyright */}
        <Typography sx={{ color: '#a2a49f', fontSize: { xs: 10, md: 12 }, textAlign: 'center' }}>
          YourBank All Rights Reserved
        </Typography>

        {/* Policy links */}
        <Stack direction="row" spacing={0} sx={{ alignItems: 'center' }}>
          <Typography
            sx={{
              color: '#a2a49f',
              fontSize: { xs: 10, md: 12 },
              cursor: 'pointer',
              '&:hover': { color: '#f0f0ed' },
            }}
          >
            Privacy Policy
          </Typography>
          <Typography sx={{ color: border, mx: 1 }}>|</Typography>
          <Typography
            sx={{
              color: '#a2a49f',
              fontSize: { xs: 10, md: 12 },
              cursor: 'pointer',
              '&:hover': { color: '#f0f0ed' },
            }}
          >
            Terms of Service
          </Typography>
        </Stack>
      </Stack>
    </Box>
  )
}
