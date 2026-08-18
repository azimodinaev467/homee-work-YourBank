import { useState } from 'react'
import Box from '@mui/material/Box'
import Button from '@mui/material/Button'
import IconButton from '@mui/material/IconButton'
import Stack from '@mui/material/Stack'
import MenuIcon from '@mui/icons-material/Menu'
import Brand from './Brand'
import { lime, softBorder, navItems } from '../constants/theme'

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <Box
      component="header"
      sx={{
        position: 'relative',
        zIndex: 10,
        minHeight: 82,
        px: { xs: 2, md: 2.5 },
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        border: `1px solid ${softBorder}`,
        borderRadius: 3,
      }}
    >
      <Brand />

      {/* Nav links */}
      <Stack
        component="nav"
        direction="row"
        spacing={0.5}
        sx={{
          display: { xs: menuOpen ? 'flex' : 'none', md: 'flex' },
          position: { xs: 'absolute', md: 'static' },
          top: { xs: 74, md: 'auto' },
          left: { xs: 0, md: 'auto' },
          right: { xs: 0, md: 'auto' },
          p: { xs: 1.2, md: 0 },
          flexDirection: { xs: 'column', md: 'row' },
          bgcolor: { xs: '#202220', md: 'transparent' },
          borderRadius: 2,
          border: { xs: `1px solid ${softBorder}`, md: 'none' },
        }}
      >
        {navItems.map((item, index) => (
          <Button
            key={item}
            sx={{
              px: 1.6,
              py: 1,
              minWidth: 0,
              borderRadius: 5,
              color: '#f4f4f1',
              fontSize: 12,
              textTransform: 'none',
              bgcolor: index === 0 ? '#292a29' : 'transparent',
              justifyContent: 'flex-start',
              '&:hover': { bgcolor: '#292a29' },
            }}
          >
            {item}
          </Button>
        ))}
      </Stack>

      {/* Auth buttons */}
      <Stack direction="row" spacing={{ xs: 0, md: 2 }} sx={{ alignItems: 'center' }}>
        <Button
          sx={{ display: { xs: 'none', md: 'inline-flex' }, color: '#fff', textTransform: 'none', fontSize: 12 }}
        >
          Sign Up
        </Button>
        <Button
          sx={{
            display: { xs: 'none', md: 'inline-flex' },
            px: 2.5,
            py: 1.15,
            borderRadius: 5,
            color: '#17200b',
            bgcolor: lime,
            textTransform: 'none',
            fontSize: 12,
            '&:hover': { bgcolor: '#caff55' },
          }}
        >
          Login
        </Button>
        <IconButton
          aria-label="Toggle navigation"
          onClick={() => setMenuOpen(!menuOpen)}
          sx={{
            display: { xs: 'grid', md: 'none' },
            placeItems: 'center',
            width: 40,
            height: 40,
            color: '#19210b',
            bgcolor: lime,
            '&:hover': { bgcolor: '#caff55' },
          }}
        >
          <MenuIcon />
        </IconButton>
      </Stack>
    </Box>
  )
}
