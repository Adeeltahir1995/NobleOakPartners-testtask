import type { LandingPage } from "@nobleoak/shared"
import { ApiError } from "../../http/api-error.js"
import type { PageRepository } from "./page-repository.js"

export class PageService {
  constructor(private readonly pages: PageRepository) {}

  getLandingPage(slug: string): LandingPage {
    const page = this.pages.findBySlug(slug)

    if (!page) {
      throw new ApiError(404, "Landing page not found.")
    }

    return page
  }
}
