import WhatsApp from '@mui/icons-material/WhatsApp'
import Alert from '@mui/material/Alert'
import Button from '@mui/material/Button'
import MenuItem from '@mui/material/MenuItem'
import TextField from '@mui/material/TextField'
import { useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { booking } from '../../content/home.js'
import { allEvents } from '../../content/services.js'
import { bookingMessage, hasWhatsappNumber, today, whatsappLink } from '../../utils/whatsapp.js'
import FormToast from './FormToast.jsx'

const eventNames = [...allEvents.map(({ name }) => name), 'Something else']

/** Collects the booking details, opens WhatsApp with them written out, then clears. */
export default function BookingForm() {
  const [params] = useSearchParams()
  const chosen = allEvents.find(({ id }) => id === params.get('event'))
  // Changing the key gives a fresh, empty form after each send.
  const [formKey, setFormKey] = useState(0)
  const [toast, setToast] = useState(null)

  function handleSubmit(event) {
    event.preventDefault()
    const values = Object.fromEntries(new FormData(event.currentTarget))
    window.open(whatsappLink(bookingMessage(values)), '_blank', 'noopener')
    setFormKey((key) => key + 1)
    setToast({
      title: booking.toastTitle,
      text: booking.toastText.replace('{event}', values.event.toLowerCase()),
    })
  }

  return (
    <>
      <form key={formKey} className="grid gap-5 sm:grid-cols-2" onSubmit={handleSubmit}>
        <TextField name="name" label="Your name" autoComplete="name" required fullWidth />

        <TextField name="event" label="Event" defaultValue={chosen?.name ?? ''} select required fullWidth>
          {eventNames.map((name) => (
            <MenuItem key={name} value={name}>
              {name}
            </MenuItem>
          ))}
        </TextField>

        <TextField
          name="date"
          label="Date"
          type="date"
          required
          fullWidth
          slotProps={{ inputLabel: { shrink: true }, htmlInput: { min: today() } }}
        />

        <TextField name="city" label="City or venue" required fullWidth />

        <TextField
          name="note"
          label="Anything else (optional)"
          multiline
          minRows={3}
          fullWidth
          className="sm:col-span-2"
        />

        <div className="sm:col-span-2">
          <Button type="submit" variant="contained" color="rani" size="large" startIcon={<WhatsApp />}>
            Book on WhatsApp
          </Button>
          <p className="mt-3.5">WhatsApp opens with your message written. You check it, then press send.</p>
          {!hasWhatsappNumber && (
            <Alert severity="warning" className="mt-4">
              Setup needed: add the WhatsApp number in <code>src/content/site.js</code>. Until then,
              WhatsApp asks you to pick a contact.
            </Alert>
          )}
        </div>
      </form>

      <FormToast toast={toast} onClose={() => setToast(null)} />
    </>
  )
}
