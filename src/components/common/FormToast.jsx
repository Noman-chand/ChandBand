import Alert from '@mui/material/Alert'
import AlertTitle from '@mui/material/AlertTitle'
import Snackbar from '@mui/material/Snackbar'

/**
 * A success popup at the bottom of the screen, shown after a form opens WhatsApp.
 * Pass `toast` as { title, text } to show it, or null to hide it.
 */
export default function FormToast({ toast, onClose }) {
  function handleClose(_, reason) {
    if (reason !== 'clickaway') onClose()
  }

  return (
    <Snackbar
      open={Boolean(toast)}
      onClose={handleClose}
      autoHideDuration={7000}
      anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
    >
      <Alert
        onClose={onClose}
        severity="success"
        variant="filled"
        className="w-full max-w-md items-center rounded-2xl bg-ink text-white shadow-2xl [&_.MuiAlert-icon]:text-[#25d366]"
      >
        <AlertTitle className="font-display text-xl">{toast?.title}</AlertTitle>
        {toast?.text}
      </Alert>
    </Snackbar>
  )
}
