import { createTheme } from '@mui/material/styles'
import { colors } from './colors.js'

const { palette } = createTheme()
const brand = (main, contrastText) => palette.augmentColor({ color: { main, contrastText } })

export const muiTheme = createTheme({
  palette: {
    primary: brand(colors.night, colors.white),
    secondary: brand(colors.rani, colors.white),
    moon: brand(colors.moon, colors.ink),
    rani: brand(colors.rani, colors.white),
    ink: brand(colors.ink, colors.white),
    text: { primary: colors.ink },
    background: { default: colors.paper },
  },
  typography: {
    fontFamily: "'Anek Latin Variable', sans-serif",
    button: { textTransform: 'none', fontWeight: 600, fontSize: '1.0625rem' },
  },
  components: {
    MuiButton: {
      defaultProps: { disableElevation: true },
      styleOverrides: {
        root: { borderRadius: 999, padding: '0.7rem 1.5rem 0.6rem', lineHeight: 1.3 },
        outlined: { borderWidth: 2, '&:hover': { borderWidth: 2 } },
      },
    },
    MuiOutlinedInput: {
      styleOverrides: {
        root: {
          backgroundColor: colors.white,
          '& .MuiOutlinedInput-notchedOutline': { borderWidth: 2, borderColor: colors.ink },
        },
      },
    },
  },
})
