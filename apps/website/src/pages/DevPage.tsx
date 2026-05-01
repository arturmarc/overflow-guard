import {
  bindStatus,
  HtmlExampleRender,
} from '@/examples/html-registry/common/render'
import type { HtmlExampleDefinition } from '@/examples/html-registry/common/types'

const containerBoxExample = {
  id: 'container-box-repro',
  title: 'Container box repro',
  description: 'Checks whether host padding shifts HTML measurement.',
  heightClass: 'min-h-[22rem]',
  markup: String.raw`<style>
  .dev-frame {
    position: relative;
    width: 42rem;
    max-width: 100%;
    min-width: 16rem;
    min-height: 22rem;
    overflow: hidden;
    resize: both;
    border: 2px solid rgb(148 163 184);
    border-radius: 1rem;
    background: rgb(15 23 42);
    padding: 1.25rem;
    box-shadow: 0 18px 50px rgb(0 0 0 / 0.28);
  }

  .dev-guard {
    height: 100%;
    min-height: 18rem;
    border: 2px solid rgb(226 232 240);
    border-radius: 0.875rem;
    background: rgb(30 41 59);
    padding: 2.5rem;
  }

  .dev-case {
    position: relative;
    display: flex;
    min-width: 0;
    height: 100%;
    flex-direction: column;
    justify-content: space-between;
    gap: 1.25rem;
  }

  .dev-boundary {
    position: absolute;
    inset: 0;
    pointer-events: none;
    border: 2px dashed rgb(244 63 94);
    border-radius: 0.5rem;
  }

  .dev-content {
    position: relative;
    display: flex;
    flex-direction: column;
    gap: 0.75rem;
  }

  .dev-row-header {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    justify-content: space-between;
    gap: 0.75rem;
  }

  .dev-title {
    margin: 0;
    color: hsl(var(--foreground));
    font-size: 0.875rem;
    font-weight: 700;
    line-height: 1.4;
  }

  .dev-code {
    margin: 0;
    color: hsl(var(--muted-foreground));
    font-size: 0.75rem;
    line-height: 1.4;
  }

  .dev-pill {
    display: inline-flex;
    align-items: center;
    white-space: nowrap;
    border: 1px solid rgb(148 163 184);
    border-radius: 999px;
    background: rgb(15 23 42);
    padding: 0.25rem 0.5rem;
    color: rgb(226 232 240);
    font-size: 0.75rem;
    font-weight: 600;
  }

  .dev-pill.html-demo-pill-primary {
    border-color: hsl(var(--destructive) / 0.3);
    background: hsl(var(--destructive) / 0.1);
    color: hsl(var(--destructive));
  }

  .dev-fixed-row {
    width: 28rem;
    max-width: none;
    border: 2px solid rgb(56 189 248);
    border-radius: 0.5rem;
    background: rgb(8 47 73);
    padding: 0.75rem 1rem;
    color: rgb(186 230 253);
    font-size: 0.875rem;
    font-weight: 600;
    box-shadow: 0 10px 28px hsl(var(--foreground) / 0.08);
  }

  .dev-notes {
    position: relative;
    display: flex;
    flex-direction: column;
    gap: 0.5rem;
    color: hsl(var(--muted-foreground));
    font-size: 0.75rem;
    line-height: 1.5;
  }
</style>

<div class="dev-frame">
  <overflow-guard class="dev-guard" check-only="horizontal">
    <div class="dev-case">
      <div class="dev-boundary"></div>

      <div class="dev-content">
        <div class="dev-row-header">
          <div>
            <p class="dev-title">Padding case</p>
            <p class="dev-code">overflow-guard padding: 2.5rem</p>
          </div>
          <span class="dev-pill" data-demo-status>fits</span>
        </div>

        <div class="dev-fixed-row">Child row width: 28rem</div>
      </div>

      <div class="dev-notes">
        <div>This is the bug case if host padding is ignored by measurement.</div>
        <div>Expected: status flips when the row crosses the dashed content box.</div>
      </div>
    </div>
  </overflow-guard>
</div>`,
  setup: (container) => {
    const cleanup = bindStatus(container, '.dev-guard')

    return () => {
      cleanup()
    }
  },
} satisfies HtmlExampleDefinition

export default function DevPage() {
  return (
    <div className="min-h-screen">
      <main className="mx-auto flex max-w-5xl flex-col gap-6 px-6 pt-6 pb-10 md:px-10">
        <div className="flex flex-col gap-2">
          <h1 className="font-display text-2xl font-semibold tracking-tight">
            HTML container box measurement repro
          </h1>
          <p className="max-w-2xl text-sm leading-6 text-muted-foreground">
            Resize the frame. The dashed rectangle marks the visible content
            box that should determine when the fixed width row overflows.
          </p>
        </div>

        <HtmlExampleRender example={containerBoxExample} />
      </main>
    </div>
  )
}
