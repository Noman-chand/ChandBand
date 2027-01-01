import AppBar from '@mui/material/AppBar'
import Button from '@mui/material/Button'
import Collapse from '@mui/material/Collapse'
import Container from '@mui/material/Container'
import { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { navLinks } from '../../content/site.js'
import { bookingLink } from '../../utils/whatsapp.js'
import WhatsAppButton from '../common/WhatsAppButton.jsx'
import Logo from '../common/Logo.jsx'

const linkClass = ({ isActive }) =>
  `border-b-[3px] py-1.5 font-medium no-underline hover:border-moon ${
    isActive ? 'border-moon' : 'border-transparent'
  }`

function NavItems({ onClick }) {
  return (
    <>
      {navLinks.map(({ to, label }) => (
        <NavLink key={to} to={to} end={to === '/'} className={linkClass} onClick={onClick}>
          {label}
        </NavLink>
      ))}
      <WhatsAppButton href={bookingLink()} color="moon" onClick={onClick}>
        Book the band
      </WhatsAppButton>
    </>
  )
}

export default function Header() {
  const [open, setOpen] = useState(false)
  const close = () => setOpen(false)

  return (
    <AppBar position="sticky" color="primary" elevation={0} className="on-dark">
      <Container>
        <div className="flex items-center justify-between py-3">
          <Link to="/" className="w-34" onClick={close}>
            <Logo />
          </Link>

          <nav aria-label="Main" className="hidden items-center gap-8 lg:flex">
            <NavItems />
          </nav>

          <Button
            variant="outlined"
            color="inherit"
            className="lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-nav"
            onClick={() => setOpen(!open)}
          >
            {open ? 'Close' : 'Menu'}
          </Button>
        </div>

        <Collapse in={open} className="lg:hidden">
          <nav
            id="mobile-nav"
            aria-label="Main"
            className="flex flex-col items-start gap-3 pt-5 pb-3 text-[1.35rem]"
          >
            <NavItems onClick={close} />
          </nav>
        </Collapse>
      </Container>
    </AppBar>
  )
}
