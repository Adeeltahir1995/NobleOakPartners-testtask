import { render, screen, waitFor } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest"
import App from "./App"
import { landingPageFixture } from "./test/page-fixtures"

function jsonResponse(body: unknown, init?: ResponseInit) {
  return new Response(JSON.stringify(body), {
    status: init?.status ?? 200,
    headers: {
      "Content-Type": "application/json",
      ...init?.headers,
    },
  })
}

describe("App", () => {
  beforeEach(() => {
    vi.stubGlobal(
      "fetch",
      vi.fn((input: RequestInfo | URL) => {
        const url = input.toString()

        if (url.endsWith("/api/pages/campaign")) {
          return Promise.resolve(jsonResponse(landingPageFixture))
        }

        if (url.endsWith("/api/leads")) {
          return Promise.resolve(
            jsonResponse(
              {
                id: "lead_test",
                message: "Lead submitted successfully.",
              },
              { status: 201 }
            )
          )
        }

        return Promise.resolve(
          jsonResponse(
            {
              error: {
                message: "Not found.",
              },
            },
            { status: 404 }
          )
        )
      })
    )
  })

  afterEach(() => {
    vi.unstubAllGlobals()
  })

  it("renders page sections from API content", async () => {
    render(<App />)

    expect(
      await screen.findByRole("heading", {
        name: /financial clarity for families/i,
      })
    ).toBeInTheDocument()
    expect(
      screen.getByRole("heading", { name: /advisory built around/i })
    ).toBeInTheDocument()
    expect(
      screen.getByRole("link", { name: /request a consultation/i })
    ).toHaveAttribute("href", "#lead-form")
    expect(
      screen.getByRole("heading", { name: /tell us what you are planning/i })
    ).toBeInTheDocument()
  })

  it("shows client-side validation errors before submitting a lead", async () => {
    const user = userEvent.setup()
    render(<App />)

    await screen.findByRole("button", { name: /send inquiry/i })
    await user.type(screen.getByLabelText(/name/i), "A")
    await user.type(screen.getByLabelText(/email/i), "not-an-email")
    await user.type(screen.getByLabelText(/message/i), "short")
    await user.click(screen.getByRole("button", { name: /send inquiry/i }))

    expect(screen.getByText(/please enter your name/i)).toBeInTheDocument()
    expect(
      screen.getByText(/please enter a valid email address/i)
    ).toBeInTheDocument()
    expect(
      screen.getByText(/please add a little more detail/i)
    ).toBeInTheDocument()
    expect(fetch).toHaveBeenCalledTimes(1)
  })

  it("submits a valid lead and shows success feedback", async () => {
    const user = userEvent.setup()
    render(<App />)

    await screen.findByRole("button", { name: /send inquiry/i })
    await user.type(screen.getByLabelText(/name/i), "Avery Stone")
    await user.type(screen.getByLabelText(/email/i), "avery@example.com")
    await user.type(
      screen.getByLabelText(/message/i),
      "I would like to discuss succession planning options."
    )
    await user.click(screen.getByRole("button", { name: /send inquiry/i }))

    await waitFor(() => {
      expect(fetch).toHaveBeenCalledWith(
        "http://localhost:4000/api/leads",
        expect.objectContaining({
          method: "POST",
          body: JSON.stringify({
            name: "Avery Stone",
            email: "avery@example.com",
            message: "I would like to discuss succession planning options.",
            sourceSlug: "campaign",
          }),
        })
      )
    })

    expect(
      await screen.findByText(/your inquiry has been received/i)
    ).toBeInTheDocument()
  })

  it("shows an error state when page content cannot be fetched", async () => {
    vi.mocked(fetch).mockResolvedValueOnce(
      jsonResponse(
        {
          error: {
            message: "Landing page not found.",
          },
        },
        { status: 404 }
      )
    )

    render(<App />)

    expect(
      await screen.findByRole("heading", { name: /the page is unavailable/i })
    ).toBeInTheDocument()
    expect(screen.getByText(/landing page not found/i)).toBeInTheDocument()
  })
})
