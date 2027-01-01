import Container from '@mui/material/Container'

/** The dark title band at the top of every inner page. */
export default function PageHeader({ title, text, children }) {
  return (
    <section className="on-dark bg-night pt-[clamp(2.5rem,6vw,5rem)] pb-[clamp(3.5rem,7vw,6rem)] text-white">
      <Container>
        <h1 className="max-w-[15ch]">{title}</h1>
        {text && <p className="mt-5 text-xl">{text}</p>}
        {children && <div className="mt-8">{children}</div>}
      </Container>
    </section>
  )
}
