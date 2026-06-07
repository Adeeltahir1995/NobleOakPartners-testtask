import { Button } from "@/components/ui/button"

type PageStateProps = {
  title: string
  message: string
  action?: {
    label: string
    onClick: () => void
  }
}

export function PageState({ title, message, action }: PageStateProps) {
  return (
    <main className="flex min-h-svh items-center justify-center bg-background p-6">
      <div className="flex max-w-md flex-col items-start gap-4">
        <p className="text-xs font-medium text-muted-foreground uppercase">
          NobleOak Partners
        </p>
        <div className="flex flex-col gap-2">
          <h1 className="text-2xl font-medium text-foreground">{title}</h1>
          <p className="text-sm leading-6 text-muted-foreground">{message}</p>
        </div>
        {action ? (
          <Button type="button" onClick={action.onClick}>
            {action.label}
          </Button>
        ) : null}
      </div>
    </main>
  )
}

export function LoadingState() {
  return (
    <main className="flex min-h-svh items-center justify-center bg-background p-6">
      <div className="flex w-full max-w-xl flex-col gap-4">
        <div className="h-3 w-36 rounded-md bg-muted" />
        <div className="h-10 w-full rounded-md bg-muted" />
        <div className="h-4 w-4/5 rounded-md bg-muted" />
        <div className="mt-6 h-48 rounded-md bg-muted" />
      </div>
    </main>
  )
}
