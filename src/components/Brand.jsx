import Box from '@mui/material/Box'
import logo from '../assets/Logo (1).png'

export default function Brand() {
  return (
    <Box
      component="img"
      src={logo}
      alt="YourBank logo"
      sx={{ width: { xs: 44, md: 64 }, height: { xs: 44, md: 64 }, objectFit: 'contain' }}
    />
  )
}
