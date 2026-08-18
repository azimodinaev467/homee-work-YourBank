import { useState } from 'react'
import Box from '@mui/material/Box'
import Stack from '@mui/material/Stack'
import Typography from '@mui/material/Typography'
import Button from '@mui/material/Button'
import KeyboardArrowDownIcon from '@mui/icons-material/KeyboardArrowDown'
import { lime } from '../constants/theme'

const border = 'rgba(255,255,255,0.07)'

const faqs = [
  {
    question: 'How do I open an account with YourBank?',
    answer:
      'Opening an account with YourBank is easy. Simply visit our website and click on the "Open an Account" button. Follow the prompts, provide the required information, and complete the application process. If you have any questions or need assistance, our customer support team is available to help.',
  },
  {
    question: 'What documents do I need to provide to apply for a loan?',
    answer:
      'The documents required for a loan application may vary depending on the type of loan you are applying for. Generally, you will need to provide identification documents (such as a passport or driver\'s license), proof of income (such as pay stubs or tax returns), and information about the collateral (if applicable). Our loan officers will guide you through the specific requirements during the application process.',
  },
  {
    question: 'How can I access my accounts online?',
    answer:
      'Accessing your accounts online is simple and secure. Visit our website and click on the "Login" button. Enter your username and password to access your accounts. If you haven\'t registered for online banking, click on the "Enroll Now" button and follow the registration process. If you need assistance, our customer support team is available to guide you.',
  },
  {
    question: 'Are my transactions and personal information secure?',
    answer:
      'At YourBank, we prioritize the security of your transactions and personal information. We employ industry-leading encryption and multi-factor authentication to ensure that your data is protected. Additionally, we regularly update our security measures to stay ahead of emerging threats. You can bank with confidence knowing that we have robust security systems in place.',
  },
  {
    question: 'What should I do if I forget my password?',
    answer:
      'If you forget your password, click on the "Forgot Password" link on the login page. Enter your registered email address and we\'ll send you a link to reset your password. For security purposes, this link expires after 24 hours. If you need further help, our support team is available 24/7.',
  },
  {
    question: 'How do I report a lost or stolen card?',
    answer:
      'If your card is lost or stolen, contact us immediately through our 24/7 hotline or via the mobile app. We will block your card instantly to prevent unauthorised use and issue a replacement card within 3–5 business days. You can also temporarily freeze your card directly in the app.',
  },
]

const INITIAL_VISIBLE = 4

function FaqItem({ question, answer }) {
  const [open, setOpen] = useState(false)

  return (
    <Box
      onClick={() => setOpen(!open)}
      sx={{
        p: { xs: 2.5, md: 3 },
        border: `1px solid ${border}`,
        borderRadius: 2,
        bgcolor: '#1a1c1a',
        cursor: 'pointer',
        transition: 'border-color 0.2s',
        '&:hover': { borderColor: 'rgba(183,255,36,0.25)' },
      }}
    >
      <Stack direction="row" sx={{ justifyContent: 'space-between', alignItems: 'flex-start', gap: 2 }}>
        <Typography
          component="h3"
          sx={{ color: '#f0f0ed', fontSize: { xs: 13, md: 15 }, fontWeight: 500, lineHeight: 1.4 }}
        >
          {question}
        </Typography>
        <KeyboardArrowDownIcon
          sx={{
            color: lime,
            flexShrink: 0,
            transition: 'transform 0.25s',
            transform: open ? 'rotate(180deg)' : 'rotate(0deg)',
          }}
        />
      </Stack>

      {open && (
        <Typography
          sx={{
            mt: 2,
            color: '#a2a49f',
            fontSize: { xs: 11, md: 13 },
            lineHeight: 1.65,
          }}
        >
          {answer}
        </Typography>
      )}
    </Box>
  )
}

export default function FaqSection() {
  const [showAll, setShowAll] = useState(false)
  const visible = showAll ? faqs : faqs.slice(0, INITIAL_VISIBLE)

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
        sx={{ color: '#f5f5f2', fontSize: { xs: 24, md: 36 }, fontWeight: 700, mb: 1, lineHeight: 1.2 }}
      >
        <Box component="span" sx={{ color: lime }}>Frequently</Box> Asked Questions
      </Typography>
      <Typography sx={{ color: '#a2a49f', fontSize: { xs: 10, md: 13 }, mb: { xs: 4, md: 7 } }}>
        Still you have any questions? Contact our Team via{' '}
        <Box component="span" sx={{ color: '#d0d3cc', textDecoration: 'underline', cursor: 'pointer' }}>
          support@yourbank.com
        </Box>
      </Typography>

      {/* FAQ grid — 2 columns on desktop */}
      <Box
        sx={{
          display: 'grid',
          gridTemplateColumns: { xs: '1fr', md: '1fr 1fr' },
          gap: '12px',
          mb: 4,
        }}
      >
        {visible.map((faq) => (
          <FaqItem key={faq.question} question={faq.question} answer={faq.answer} />
        ))}
      </Box>

      {/* Load All / Show Less button */}
      <Stack sx={{ alignItems: 'center' }}>
        <Button
          onClick={() => setShowAll(!showAll)}
          endIcon={
            <KeyboardArrowDownIcon
              sx={{ transition: 'transform 0.25s', transform: showAll ? 'rotate(180deg)' : 'rotate(0deg)' }}
            />
          }
          sx={{
            color: '#e8ebe4',
            textTransform: 'none',
            fontSize: 13,
            border: `1px solid ${border}`,
            borderRadius: 5,
            px: 3,
            py: 1,
            '&:hover': { borderColor: lime, color: lime },
          }}
        >
          {showAll ? 'Show Less' : "Load All FAQ's"}
        </Button>
      </Stack>
    </Box>
  )
}
