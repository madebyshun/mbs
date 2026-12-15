import type { ReactNode } from "react"
import { Suspense } from "react"
import { About } from "@/components/landing/about"
import { BottomNav } from "@/components/landing/bottom-nav"
import { CellGrid } from "@/components/landing/cell-grid"
import { Footer } from "@/components/landing/footer"
import { GitHubSection } from "@/components/landing/github-section"
import { Hero } from "@/components/landing/hero"
import { HomeProjectExplorer } from "@/components/landing/home-project-explorer"
import { HomeSectionRail } from "@/components/landing/home-section-rail"
import { ProfileBanner } from "@/components/landing/profile-banner"
import { Skills } from "@/components/landing/skills"
import { Social } from "@/components/landing/social"
import { BackToTop } from "@/components/shared/back-to-top"
import { FrameGutters } from "@/components/shared/frame-gutters"
import { SideNote } from "@/components/shared/side-note"
import { SiteHeader } from "@/components/shared/site-header"
import { PixelDissolve } from "@/components/ui/pixel-dissolve"
import { TooltipProvider } from "@/components/ui/tooltip"
import { sectionNotes, sectionOrder } from "@/config/site"
import type { SectionId } from "@/config/types"
import { design, projects, tools } from "@/lib/projects"

const work = projects.map((project, order) => ({
  id: project.name,
  title: project.name,
  subtitle: project.line,
  year: Number(project.started.slice(0, 4)),
  href: project.href,
  image: project.image,
  order,
}))

const sections: Record<SectionId, ReactNode> = {
  projects: <HomeProjectExplorer projects={work} title="Work" />,
  socials: <Social />,
  tools: (
    <CellGrid
      title="Tools"
      cells={tools}
      more={{ label: "See all repositories", href: "https://github.com/madebyshun?tab=repositories" }}
    />
  ),
  skills: <Skills />,
  about: <About />,
  github: (
    <Suspense>
      <GitHubSection />
    </Suspense>
  ),
  design: <CellGrid title="Design" cells={design} />,
}

export default function Page() {
  return (
    <TooltipProvider>
      <SiteHeader />
      <FrameGutters />
      <div className="relative mx-auto w-full max-w-[var(--frame-max-w)]">
        <div className="relative w-full border-x bg-muted/20">
          <main className="relative flex min-h-dvh flex-col gap-y-4 overflow-x-clip bg-background xl:overflow-x-visible">
            <div id="hero" className="scroll-mt-20 bg-background">
              <ProfileBanner />
              <Hero />
            </div>
            {sectionOrder.map(({ id }) => {
              const note = sectionNotes[id]
              return (
                <div key={id} id={id} className="relative scroll-mt-20 bg-background">
                  {note && <SideNote side={note.side}>{note.text}</SideNote>}
                  {sections[id]}
                </div>
              )
            })}
          </main>
          <Footer />
        </div>
        <BottomNav />
        <BackToTop />
      </div>
      <HomeSectionRail items={[{ id: "hero", label: "Top" }, ...sectionOrder]} />
      <div className="pointer-events-none fixed inset-x-0 bottom-0 z-50 mx-auto w-full max-w-[var(--frame-max-w)]">
        <div aria-hidden="true" className="bottom-blur" />
        <PixelDissolve />
      </div>
    </TooltipProvider>
  )
}
