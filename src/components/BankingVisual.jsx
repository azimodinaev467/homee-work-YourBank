import Box from '@mui/material/Box'
import Button from '@mui/material/Button'
import Stack from '@mui/material/Stack'
import Typography from '@mui/material/Typography'
import AddIcon from '@mui/icons-material/Add'
import TransactionRow from './TransactionRow'
import { lime, softBorder } from '../constants/theme'
import indiaFlag from '../assets/45905ff594ea81e4c2c6c594416c7c84aaa8808a.png'
import usaFlag from '../assets/a01eea12d3daa0fcd19530033b290ecec2f531e7.png'
import arrowsImg from '../assets/Abstract Design.png'

const currencies = [
  { flag: indiaFlag, currency: 'INR', label: 'Indian Rupees', amount: '5,0000' },
  { flag: usaFlag,   currency: 'USD', label: 'United States Dollar', amount: '12.00' },
]

const supportedSymbols = ['$', '€', '฿', '◆']

export default function BankingVisual() {
  return (
    <Box
      sx={{
        position: 'relative',
        width: '100%',
        maxWidth: { xs: 365, md: 430 },
        mx: 'auto',
        pt: { xs: 3, md: 2 },
        pb: { xs: 3, md: 2 },
      }}
    >
      {/* Monthly Income badge */}
      <Box
        sx={{
          position: 'absolute',
          top: { xs: 0, md: -10 },
          left: { xs: 0, md: -38 },
          zIndex: 2,
          display: 'flex',
          alignItems: 'center',
          gap: 1,
          px: 1.4,
          py: 1,
          borderRadius: 2,
          bgcolor: '#242923',
          boxShadow: '0 8px 24px rgba(0,0,0,.22)',
        }}
      >
        <Box
          sx={{
            width: 24,
            height: 24,
            borderRadius: '50%',
            bgcolor: lime,
            display: 'grid',
            placeItems: 'center',
            color: '#19210b',
          }}
        >
          <AddIcon sx={{ fontSize: 17 }} />
        </Box>
        <Box>
          <Typography sx={{ color: '#f5f5f2', fontSize: 10, lineHeight: 1.2 }}>
            + $5000,00
          </Typography>
          <Typography sx={{ color: '#a5a99f', fontSize: 8 }}>Monthly Income</Typography>
        </Box>
      </Box>

      {/* Arrows image (replaces ↗ text) */}
      <Box
        component="img"
        src={arrowsImg}
        alt=""
        aria-hidden="true"
        sx={{
          position: 'absolute',
          right: { xs: -10, md: -30 },
          top: { xs: 10, md: 0 },
          width: { xs: 90, md: 130 },
          opacity: 0.85,
          zIndex: 0,
          pointerEvents: 'none',
        }}
      />

      {/* Main card */}
      <Box
        sx={{
          position: 'relative',
          zIndex: 1,
          width: { xs: 'calc(100% - 26px)', md: 'calc(100% - 34px)' },
          ml: { xs: 1.5, md: 0 },
          p: { xs: 2.25, md: 2.6 },
          border: `1px solid ${softBorder}`,
          borderRadius: 2,
          background: 'linear-gradient(145deg, #1c1e1c 0%, #171817 100%)',
        }}
      >
        {/* Transactions */}
        <Typography sx={{ color: '#f7f7f3', fontWeight: 600, fontSize: 12, mb: 1.3 }}>
          Your Transactions
        </Typography>
        <Box
          sx={{
            p: 1.25,
            borderRadius: 1.6,
            bgcolor: '#202220',
            border: `1px solid ${softBorder}`,
          }}
        >
          <Stack spacing={1.05}>
            <TransactionRow name="Joel Kenley" />
            <TransactionRow name="Mark Smith" faded />
            <TransactionRow name="Lenen Roy" faded />
          </Stack>
        </Box>

        {/* Money Exchange */}
        <Typography sx={{ color: '#f7f7f3', fontWeight: 600, fontSize: 12, mt: 3.2, mb: 1.3 }}>
          Money Exchange
        </Typography>
        <Box
          sx={{
            display: 'grid',
            gridTemplateColumns: '1fr 1fr',
            bgcolor: '#202220',
            border: `1px solid ${softBorder}`,
            borderRadius: 1.6,
            overflow: 'hidden',
          }}
        >
          {currencies.map(({ flag, currency, label, amount }) => (
            <Box
              key={currency}
              sx={{
                p: 1.2,
                minHeight: 92,
                borderLeft: currency === 'USD' ? `1px solid ${softBorder}` : 'none',
              }}
            >
              <Stack direction="row" spacing={0.6} sx={{ alignItems: 'center' }}>
                {/* Real flag image */}
                <Box
                  component="img"
                  src={flag}
                  alt={currency}
                  sx={{ width: 20, height: 14, objectFit: 'cover', borderRadius: '2px' }}
                />
                <Typography sx={{ color: '#f2f2ee', fontSize: 10 }}>{currency}</Typography>
              </Stack>
              <Typography sx={{ color: '#a0a39d', fontSize: 8, mt: 0.8 }}>{label}</Typography>
              <Typography sx={{ color: '#f2f2ee', fontSize: 11, fontWeight: 600, mt: 2.3 }}>
                {amount}
              </Typography>
            </Box>
          ))}
        </Box>

        <Button
          fullWidth
          sx={{
            mt: 2,
            py: 1,
            minHeight: 0,
            borderRadius: 5,
            color: lime,
            bgcolor: '#252b1d',
            fontSize: 9,
            textTransform: 'none',
            '&:hover': { bgcolor: '#303b20' },
          }}
        >
          Exchange
        </Button>
      </Box>

      {/* Supported currencies */}
      <Stack
        direction="row"
        spacing={1}
        sx={{
          alignItems: 'center',
          position: 'relative',
          zIndex: 3,
          width: 'fit-content',
          ml: 'auto',
          mt: 1.3,
          px: 1.3,
          py: 0.8,
          borderRadius: 5,
          bgcolor: '#252922',
        }}
      >
        <Typography sx={{ color: '#e6e8df', fontSize: 9 }}>Supported Currency</Typography>
        {supportedSymbols.map((symbol) => (
          <Box
            key={symbol}
            sx={{
              width: 20,
              height: 20,
              borderRadius: '50%',
              display: 'grid',
              placeItems: 'center',
              bgcolor: '#1b2119',
              color: lime,
              fontSize: 10,
              fontWeight: 700,
            }}
          >
            {symbol}
          </Box>
        ))}
      </Stack>
    </Box>
  )
}
