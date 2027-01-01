import KeyboardArrowUp from '@mui/icons-material/KeyboardArrowUp'
import IconButton from '@mui/material/IconButton'
import { footer } from '../../content/footer.js'
import { site } from '../../content/site.js'

const year = new Date().getFullYear()

function scrollToTop() {
  const smooth = !window.matchMedia('(prefers-reduced-motion: reduce)').matches
  window.scrollTo({ top: 0, behavior: smooth ? 'smooth' : 'auto' })
}

export default function FooterBottom() {
  return (
    <div className="mt-16 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-8 text-sm text-white/70">
      <p className="max-w-none">
        © {year} {site.name}. All rights reserved.
      </p>
      <div className="flex items-center gap-4">
        <p className="max-w-none">{footer.bottomNote}</p>
        <IconButton
          aria-label="Back to top"
          onClick={scrollToTop}
          className="bg-moon text-ink transition-transform hover:-translate-y-1 hover:bg-white"
        >
          <KeyboardArrowUp />
        </IconButton>
      </div>
    </div>
  )
}
