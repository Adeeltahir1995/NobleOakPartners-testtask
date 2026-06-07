import { useMemo, useState, type FormEvent } from "react"
import {
  leadSubmissionInputSchema,
  type LeadFormSection as LeadFormSectionType,
} from "@nobleoak/shared"
import { Button } from "@/components/ui/button"
import {
  Field,
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { submitLead } from "@/api/nobleoak"

type LeadFormSectionProps = {
  section: LeadFormSectionType
  pageSlug: string
}

type FormValues = {
  name: string
  email: string
  message: string
}

type FieldErrors = Partial<Record<keyof FormValues, string>>

const initialValues: FormValues = {
  name: "",
  email: "",
  message: "",
}

export function LeadFormSection({ section, pageSlug }: LeadFormSectionProps) {
  const { title, intro, submitLabel, successMessage } = section.payload
  const [values, setValues] = useState<FormValues>(initialValues)
  const [errors, setErrors] = useState<FieldErrors>({})
  const [status, setStatus] = useState<"idle" | "submitting" | "success">(
    "idle"
  )
  const [submitError, setSubmitError] = useState<string | null>(null)

  const isSubmitting = status === "submitting"
  const canSubmit = useMemo(
    () =>
      values.name.trim().length > 0 &&
      values.email.trim().length > 0 &&
      values.message.trim().length > 0,
    [values]
  )

  function updateField(field: keyof FormValues, value: string) {
    setValues((current) => ({ ...current, [field]: value }))
    setErrors((current) => {
      const next = { ...current }
      delete next[field]
      return next
    })
    setSubmitError(null)
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()

    const result = leadSubmissionInputSchema.safeParse({
      ...values,
      sourceSlug: pageSlug,
    })

    if (!result.success) {
      const nextErrors: FieldErrors = {}

      for (const issue of result.error.issues) {
        const field = issue.path[0]

        if (field === "name" || field === "email" || field === "message") {
          nextErrors[field] = issue.message
        }
      }

      setErrors(nextErrors)
      return
    }

    try {
      setStatus("submitting")
      await submitLead(result.data)
      setValues(initialValues)
      setErrors({})
      setStatus("success")
    } catch (error) {
      setSubmitError(
        error instanceof Error
          ? error.message
          : "We could not submit your inquiry."
      )
      setStatus("idle")
    }
  }

  return (
    <section
      id="lead-form"
      className="bg-background px-6 py-20 md:px-10 lg:px-14"
    >
      <div className="mx-auto grid max-w-7xl gap-12 md:grid-cols-[0.9fr_1.1fr]">
        <div className="flex flex-col gap-4">
          <p className="text-xs font-medium text-muted-foreground uppercase">
            Lead capture
          </p>
          <h2 className="text-3xl leading-tight font-medium text-balance text-foreground md:text-5xl">
            {title}
          </h2>
          <p className="max-w-xl text-base leading-7 text-muted-foreground">
            {intro}
          </p>
        </div>

        <form
          onSubmit={handleSubmit}
          className="rounded-md border bg-card p-5 shadow-sm md:p-7"
          noValidate
        >
          <FieldGroup>
            <Field data-invalid={Boolean(errors.name)}>
              <FieldLabel htmlFor="name">Name</FieldLabel>
              <Input
                id="name"
                name="name"
                autoComplete="name"
                value={values.name}
                onChange={(event) => updateField("name", event.target.value)}
                aria-invalid={Boolean(errors.name)}
                disabled={isSubmitting}
              />
              <FieldError>{errors.name}</FieldError>
            </Field>

            <Field data-invalid={Boolean(errors.email)}>
              <FieldLabel htmlFor="email">Email</FieldLabel>
              <Input
                id="email"
                name="email"
                type="email"
                autoComplete="email"
                value={values.email}
                onChange={(event) => updateField("email", event.target.value)}
                aria-invalid={Boolean(errors.email)}
                disabled={isSubmitting}
              />
              <FieldError>{errors.email}</FieldError>
            </Field>

            <Field data-invalid={Boolean(errors.message)}>
              <FieldLabel htmlFor="message">Message</FieldLabel>
              <Textarea
                id="message"
                name="message"
                value={values.message}
                onChange={(event) => updateField("message", event.target.value)}
                aria-invalid={Boolean(errors.message)}
                disabled={isSubmitting}
                rows={5}
              />
              <FieldDescription>
                A short note about goals, timing, or the advisory question is
                enough.
              </FieldDescription>
              <FieldError>{errors.message}</FieldError>
            </Field>

            {submitError ? (
              <p role="alert" className="text-sm text-destructive">
                {submitError}
              </p>
            ) : null}

            {status === "success" ? (
              <p role="status" className="text-sm text-muted-foreground">
                {successMessage}
              </p>
            ) : null}

            <Button
              type="submit"
              size="lg"
              disabled={isSubmitting || !canSubmit}
            >
              {isSubmitting ? "Sending..." : submitLabel}
            </Button>
          </FieldGroup>
        </form>
      </div>
    </section>
  )
}
