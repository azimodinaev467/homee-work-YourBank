import Box from '@mui/material/Box'
import Stack from '@mui/material/Stack'
import Typography from '@mui/material/Typography'
import SwapHorizIcon from '@mui/icons-material/SwapHoriz'
import { lime } from '../constants/theme'

// Исправлено: убраны TypeScript типы (: string, ?: boolean) — это JSX, не TSX
export default function TransactionRow({ name, faded = false }) {
  return (
    <Stack
      direction="row"
      spacing={1}
      sx={{ alignItems: 'center', opacity: faded ? 0.28 : 1, minWidth: 0 }}
    >
      <Box
        sx={{
          width: 24,
          height: 24,
          flexShrink: 0,
          borderRadius: '50%',
          display: 'grid',
          placeItems: 'center',
          color: '#17200b',
          bgcolor: lime,
        }}
      >
        <SwapHorizIcon sx={{ fontSize: 17 }} />
      </Box>
      <Box sx={{ minWidth: 0, flex: 1 }}>
        <Typography sx={{ color: '#989b96', fontSize: 9, lineHeight: 1.15 }}>
          Transaction
        </Typography>
        <Typography noWrap sx={{ color: '#f4f4f1', fontSize: 11, lineHeight: 1.35 }}>
          {name}
        </Typography>
      </Box>
      <Typography sx={{ color: '#f3f3ef', fontSize: 12, fontWeight: 600 }}>
        -$68.00
      </Typography>
    </Stack>
  )
}
