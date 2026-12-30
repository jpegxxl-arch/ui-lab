import { BUTTON_SIZES, BUTTON_VARIANTS, Button } from './ui/button.tsx'
import type { ButtonVariant } from './ui/button.tsx'

const VARIANT_LABELS = {
  primary: 'Primary',
  secondary: 'Secondary',
  ghost: 'Ghost',
  danger: 'Danger',
} satisfies Record<ButtonVariant, string>

export const Showcase = () => {
  return (
    <main className="min-h-screen bg-surface-muted px-4 py-12 text-text">
      <div className="mx-auto flex max-w-4xl flex-col gap-12">
        <header className="flex flex-col gap-2">
          <h1 className="text-4xl font-bold">UI Lab</h1>
          <p className="text-text-muted">Витрина компонента Button</p>
        </header>

        <section className="flex flex-col gap-4">
          <h2 className="text-xl font-semibold">Вариант × размер</h2>
          <div className="overflow-x-auto rounded-xl border border-border bg-surface">
            <table className="w-full border-collapse">
              <thead>
                <tr className="border-b border-border text-left text-sm text-text-muted">
                  <th scope="col" className="p-4 font-medium">
                    Вариант
                  </th>
                  {BUTTON_SIZES.map((size) => (
                    <th key={size} scope="col" className="p-4 font-medium">
                      {size}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {BUTTON_VARIANTS.map((variant) => (
                  <tr key={variant} className="border-b border-border last:border-b-0">
                    <th scope="row" className="p-4 text-left text-sm font-medium">
                      {variant}
                    </th>
                    {BUTTON_SIZES.map((size) => (
                      <td key={size} className="p-4">
                        <Button variant={variant} size={size}>
                          {VARIANT_LABELS[variant]}
                        </Button>
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <section className="flex flex-col gap-4">
          <h2 className="text-xl font-semibold">Включённые и отключённые</h2>
          <div className="flex flex-col gap-4 rounded-xl border border-border bg-surface p-4">
            <div className="flex flex-wrap gap-4">
              {BUTTON_VARIANTS.map((variant) => (
                <Button key={variant} variant={variant}>
                  {VARIANT_LABELS[variant]}
                </Button>
              ))}
            </div>
            <div className="flex flex-wrap gap-4">
              {BUTTON_VARIANTS.map((variant) => (
                <Button key={variant} variant={variant} disabled>
                  {VARIANT_LABELS[variant]}
                </Button>
              ))}
            </div>
          </div>
        </section>

        <section className="flex flex-col gap-4">
          <h2 className="text-xl font-semibold">Ссылка, выглядящая как кнопка</h2>
          <div className="flex flex-wrap gap-4 rounded-xl border border-border bg-surface p-4">
            <Button asChild variant="secondary">
              <a href="https://github.com/jpegxxl-arch/ui-lab" target="_blank" rel="noreferrer">
                Открыть репозиторий
              </a>
            </Button>
          </div>
        </section>
      </div>
    </main>
  )
}
