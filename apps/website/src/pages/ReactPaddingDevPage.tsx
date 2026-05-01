import { OverflowGuard } from 'overflow-guard-react'

import { cn } from '@/utils'

export default function ReactPaddingDevPage() {
  return (
    <div className="min-h-screen">
      <main className="mx-auto flex max-w-4xl flex-col gap-6 px-6 pt-6 pb-10 md:px-10">
        <div className="flex flex-col gap-2">
          <h1 className="font-display text-2xl font-semibold tracking-tight">
            React container box measurement repro
          </h1>
          <p className="max-w-2xl text-sm leading-6 text-muted-foreground">
            Resize each frame. The dashed rectangle marks the visible content
            box that should determine when the fixed width row overflows.
          </p>
        </div>

        <div className="grid gap-6 lg:grid-cols-2">
          <div className="demo-preview relative min-h-[22rem] w-[42rem] max-w-full min-w-[16rem] resize overflow-hidden rounded-2xl border border-border bg-card/60 p-5">
            <OverflowGuard
              containerClassName="relative h-full rounded-xl border border-border bg-background p-10"
              containerStyle={{ minHeight: '18rem' }}
            >
              {(isOverflowing, overflowAxis) => (
                <div className="flex h-full min-w-0 flex-col justify-between gap-5">
                  <div className="pointer-events-none absolute inset-10 rounded-lg border border-dashed border-destructive/70" />

                  <div className="relative flex flex-col gap-3">
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <div>
                        <div className="text-sm font-semibold">
                          Padding case
                        </div>
                        <div className="text-xs text-muted-foreground">
                          containerClassName=&quot;p-10&quot;
                        </div>
                      </div>

                      <StatusPill
                        isOverflowing={isOverflowing}
                        overflowAxis={overflowAxis}
                      />
                    </div>

                    <div className="w-[28rem] rounded-lg border border-primary/35 bg-primary/10 px-4 py-3 text-sm font-medium text-primary shadow-sm">
                      Child row width: 28rem
                    </div>
                  </div>

                  <div className="relative flex flex-col gap-2 text-xs leading-5 text-muted-foreground">
                    <div>
                      This is the bug case: padding reduces the visible content
                      box.
                    </div>
                    <div>
                      The hidden measurement layer now inherits that padding.
                    </div>
                  </div>
                </div>
              )}
            </OverflowGuard>
          </div>

          <div className="demo-preview relative min-h-[22rem] w-[42rem] max-w-full min-w-[16rem] resize overflow-hidden rounded-2xl border border-border bg-card/60 p-5">
            <OverflowGuard
              containerClassName="relative h-full rounded-xl border-[2rem] border-primary/45 bg-background"
              containerStyle={{ minHeight: '18rem' }}
            >
              {(isOverflowing, overflowAxis) => (
                <div className="flex h-full min-w-0 flex-col justify-between gap-5">
                  <div className="pointer-events-none absolute inset-0 rounded-lg border border-dashed border-destructive/70" />

                  <div className="relative flex flex-col gap-3">
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <div>
                        <div className="text-sm font-semibold">
                          Border case
                        </div>
                        <div className="text-xs text-muted-foreground">
                          containerClassName=&quot;border-[2rem]&quot;
                        </div>
                      </div>

                      <StatusPill
                        isOverflowing={isOverflowing}
                        overflowAxis={overflowAxis}
                      />
                    </div>

                    <div className="w-[28rem] rounded-lg border border-primary/35 bg-primary/10 px-4 py-3 text-sm font-medium text-primary shadow-sm">
                      Child row width: 28rem
                    </div>
                  </div>

                  <div className="relative flex flex-col gap-2 text-xs leading-5 text-muted-foreground">
                    <div>
                      This checks whether border also shifts the measurement
                      boundary.
                    </div>
                    <div>
                      Expected: border should not need special handling.
                    </div>
                  </div>
                </div>
              )}
            </OverflowGuard>
          </div>
        </div>
      </main>
    </div>
  )
}

function StatusPill({
  isOverflowing,
  overflowAxis,
}: {
  isOverflowing: boolean
  overflowAxis: string
}) {
  return (
    <span
      className={cn(
        'inline-flex items-center rounded-full border px-2 py-1 text-xs font-medium whitespace-nowrap',
        isOverflowing
          ? 'border-destructive/30 bg-destructive/10 text-destructive'
          : 'border-border bg-card text-muted-foreground',
      )}
    >
      {isOverflowing ? `overflow: ${overflowAxis}` : 'fits'}
    </span>
  )
}
