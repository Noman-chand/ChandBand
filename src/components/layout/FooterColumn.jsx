import { Link } from 'react-router-dom'

/** A titled list of links. `links` is [{ to, label }]. */
export default function FooterColumn({ title, links }) {
  return (
    <nav aria-label={title}>
      <h3 className="mb-5 font-body text-sm font-bold tracking-[0.2em] text-moon uppercase">{title}</h3>
      <ul className="grid gap-3">
        {links.map(({ to, label }) => (
          <li key={to}>
            <Link
              to={to}
              className="group inline-flex items-center gap-2 text-white/80 transition-colors hover:text-white"
            >
              <span className="h-0.5 w-0 rounded-full bg-marigold transition-all duration-300 group-hover:w-4" />
              {label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  )
}
