import { about, profile } from '../../data/content'
import PortraitCard from '../ui/PortraitCard'
import Reveal from '../ui/Reveal'
import SectionLabel from '../ui/SectionLabel'
import { container, h2, mobilePanel } from '../ui/layout'

/**
 * Sits between Hero and Approach. It has no data-stage, so the 3D core
 * holds its hero pose on the right while the portrait sits on the left.
 */
export default function About() {
  return (
    <section id="about" aria-labelledby="about-title" className="relative flex min-h-svh items-center">
      <div className={`${container} py-24 lg:py-32`}>
        <div className={`lg:max-w-[50%] ${mobilePanel}`}>
          <div className="grid items-end gap-8 sm:grid-cols-[minmax(0,240px)_1fr] lg:gap-10 xl:grid-cols-[minmax(0,270px)_1fr]">
            <Reveal y={32} amount={0.2}>
              <PortraitCard src={about.photo} name={profile.name} role={profile.role} status={profile.availability} />
            </Reveal>
            <div>
              <Reveal><SectionLabel index="01">About</SectionLabel></Reveal>
              <Reveal delay={0.08}>
                <h2 id="about-title" className={`${h2} mt-5`}>{about.title}</h2>
              </Reveal>
              <dl className="mt-6 divide-y divide-line border-y border-line">
                {about.facts.map((f, i) => (
                  <Reveal key={f.label} delay={0.14 + i * 0.06} className="flex items-baseline gap-4 py-3">
                    <dt className="sr-only">{f.label}</dt>
                    <dd className="font-display w-14 shrink-0 text-xl font-medium text-accent">{f.value}</dd>
                    <dd className="text-xs leading-snug text-muted">{f.label}</dd>
                  </Reveal>
                ))}
              </dl>
            </div>
          </div>
          <Reveal delay={0.2}>
            <p className="mt-8 max-w-[560px] text-base leading-relaxed text-muted">{about.body}</p>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
