import TextField from '@mui/material/TextField'
import WhatsApp from '@mui/icons-material/WhatsApp'
import Button from '@mui/material/Button'
import { useState } from 'react'
import { contactMessage } from '../../content/contact.js'
import { contactText, whatsappLink } from '../../utils/whatsapp.js'
import FormToast from '../common/FormToast.jsx'
import SectionHeading from '../common/SectionHeading.jsx'

/** A short form: what the visitor types opens in WhatsApp, then the form clears. */
export default function ContactMessage() {
  // Changing the key gives a fresh, empty form after each send.
  const [formKey, setFormKey] = useState(0)
  const [toast, setToast] = useState(null)

  function handleSubmit(event) {
    event.preventDefault()
    const values = Object.fromEntries(new FormData(event.currentTarget))
    window.open(whatsappLink(contactText(values)), '_blank', 'noopener')
    setFormKey((key) => key + 1)
    setToast({ title: contactMessage.toastTitle, text: contactMessage.toastText })
  }

  return (
    <div className="rounded-[2rem] bg-white p-[clamp(1.75rem,4vw,3rem)] shadow-lg">
      <SectionHeading kicker={contactMessage.kicker} title={contactMessage.title} text={contactMessage.text} />

      <form key={formKey} className="mt-8 grid gap-5" onSubmit={handleSubmit}>
        <TextField name="name" label={contactMessage.nameLabel} autoComplete="name" required fullWidth />
        <TextField
          name="message"
          label={contactMessage.messageLabel}
          multiline
          minRows={5}
          required
          fullWidth
        />
        <Button
          type="submit"
          variant="contained"
          color="rani"
          size="large"
          startIcon={<WhatsApp />}
          className="justify-self-start"
        >
          {contactMessage.button}
        </Button>
      </form>
      <FormToast toast={toast} onClose={() => setToast(null)} />
    </div>
  )
}
