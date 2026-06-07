import {
  landingPageSchema,
  leadSubmissionResponseSchema,
  type LandingPage,
  type LeadSubmissionInput,
  type LeadSubmissionResponse,
} from "@nobleoak/shared"

const API_BASE_URL =
  import.meta.env.VITE_API_BASE_URL ?? "http://localhost:4000/api"

async function requestJson<T>(
  path: string,
  schema: { parse: (value: unknown) => T },
  options?: RequestInit
) {
  const response = await fetch(`${API_BASE_URL}${path}`, {
    headers: {
      "Content-Type": "application/json",
      ...options?.headers,
    },
    ...options,
  })
  const data: unknown = await response.json().catch(() => null)

  if (!response.ok) {
    const message =
      data &&
      typeof data === "object" &&
      "error" in data &&
      data.error &&
      typeof data.error === "object" &&
      "message" in data.error &&
      typeof data.error.message === "string"
        ? data.error.message
        : "The request could not be completed."

    throw new Error(message)
  }

  return schema.parse(data)
}

export function getLandingPage(slug = "campaign"): Promise<LandingPage> {
  return requestJson(`/pages/${slug}`, landingPageSchema)
}

export function submitLead(
  input: LeadSubmissionInput
): Promise<LeadSubmissionResponse> {
  return requestJson("/leads", leadSubmissionResponseSchema, {
    method: "POST",
    body: JSON.stringify(input),
  })
}
