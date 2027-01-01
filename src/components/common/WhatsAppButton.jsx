import WhatsApp from '@mui/icons-material/WhatsApp'
import Button from '@mui/material/Button'

/** An MUI button that opens WhatsApp in a new tab. `href` comes from utils/whatsapp.js. */
export default function WhatsAppButton({ href, children, ...buttonProps }) {
  return (
    <Button
      href={href}
      target="_blank"
      rel="noreferrer"
      variant="contained"
      startIcon={<WhatsApp />}
      {...buttonProps}
    >
      {children}
    </Button>
  )
}
