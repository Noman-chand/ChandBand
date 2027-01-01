import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { StyledEngineProvider, ThemeProvider } from '@mui/material/styles'
import '@fontsource/lalezar/latin-400.css'
import '@fontsource-variable/anek-latin/wght.css'
import '@fontsource-variable/noto-nastaliq-urdu/wght.css'
import './styles/index.css'
import { muiTheme } from './theme/muiTheme.js'
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <StyledEngineProvider enableCssLayer>
      <ThemeProvider theme={muiTheme}>
        <App />
      </ThemeProvider>
    </StyledEngineProvider>
  </StrictMode>,
)
