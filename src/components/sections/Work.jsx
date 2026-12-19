import { projects } from '../../data/content'
import ProjectCard from '../ui/ProjectCard'
import Reveal from '../ui/Reveal'
import SectionLabel from '../ui/SectionLabel'
import { container, h2 } from '../ui/layout'

export default function Work() {
  return (
    <section id="work" data-stage="3" aria-labelledby="work-title" className="relative flex min-h-svh items-center">
      <div className={`${container} pb-24 pt-[48svh] lg:py-32`}>
        <div className="lg:ml-auto lg:w-[56%]">
          <div className="rounded-2xl border border-line bg-base/70 p-5 backdrop-blur-md sm:p-7 lg:rounded-none lg:border-0 lg:bg-transparent lg:p-0 lg:backdrop-blur-none">
            <Reveal><SectionLabel index="04">Selected Work</SectionLabel></Reveal>
            <Reveal delay={0.08}>
              <h2 id="work-title" className={`${h2} mt-5`}>Reassembled into things that ship.</h2>
            </Reveal>
          </div>
          <div className="mt-8 flex flex-col gap-4 lg:mt-10">
            {projects.map((p, i) => (
              <ProjectCard key={p.title} project={p} index={i} />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
