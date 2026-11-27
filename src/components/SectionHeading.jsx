import Reveal from './Reveal'

export default function SectionHeading({ eyebrow, title, text, align = 'left', light = false }) {
  const center = align === 'center'
  return (
    <Reveal className={`${center ? 'mx-auto text-center' : ''} max-w-3xl`}>
      {eyebrow && (
        <p className={`eyebrow ${light ? '!text-forest-200' : ''}`}>{eyebrow}</p>
      )}
      <h2
        className={`mt-4 text-3xl leading-[1.12] sm:text-4xl lg:text-[2.75rem] ${
          light ? 'text-white' : 'text-forest-900'
        }`}
      >
        {title}
      </h2>
      {text && (
        <p className={`mt-5 text-base leading-relaxed sm:text-lg ${light ? 'text-forest-100' : 'text-ink/70'}`}>
          {text}
        </p>
      )}
    </Reveal>
  )
}
