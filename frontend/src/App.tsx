import { useEffect, useState } from "react"
import type { LandingPage } from "@nobleoak/shared"
import { getLandingPage } from "@/api/nobleoak"
import { LoadingState, PageState } from "@/components/feedback/page-state"
import { SectionRenderer } from "@/components/landing/section-renderer"

export function App() {
  const [page, setPage] = useState<LandingPage | null>(null)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    let isMounted = true

    getLandingPage()
      .then((data) => {
        if (!isMounted) {
          return
        }

        setPage(data)
        document.title = data.title
      })
      .catch((requestError: unknown) => {
        if (!isMounted) {
          return
        }

        setError(
          requestError instanceof Error
            ? requestError.message
            : "The campaign page could not be loaded."
        )
      })

    return () => {
      isMounted = false
    }
  }, [])

  if (error) {
    return (
      <PageState
        title="The page is unavailable"
        message={error}
        action={{
          label: "Try again",
          onClick: () => window.location.reload(),
        }}
      />
    )
  }

  if (!page) {
    return <LoadingState />
  }

  return (
    <main className="min-h-svh bg-background">
      {page.sections.map((section) => (
        <SectionRenderer
          key={section.id}
          section={section}
          pageSlug={page.slug}
        />
      ))}
    </main>
  )
}

export default App
