/** A coloured card with an icon, a title, a line of text and an action. */
export default function ContactMethodCard({ icon, title, text, className = '', children }) {
  return (
    <div className={`relative isolate flex flex-col overflow-hidden rounded-3xl p-7 shadow-md ${className}`}>
      <span
        aria-hidden="true"
        className="absolute -top-16 -right-16 -z-10 size-44 rounded-full bg-current opacity-10"
      />
      <span className="grid size-14 place-items-center rounded-full bg-current/15">{icon}</span>
      <h3 className="mt-6">{title}</h3>
      {text && <p className="mt-1 text-[1.35rem] font-semibold tracking-wide">{text}</p>}
      <div className="mt-auto pt-6">{children}</div>
    </div>
  )
}
