import { useId, useState } from 'react'
import { menu, menuCategories } from '../lib/content'
import type { MenuCategoryId } from '../lib/content'

type Filter = 'all' | MenuCategoryId

const filters: { id: Filter; label: string }[] = [
  { id: 'all', label: 'Everything' },
  ...menuCategories.map((category) => ({ id: category.id, label: category.label })),
]

/**
 * The menu list. Items and categories come from src/lib/content.ts, so adding
 * an item there is enough: it appears here and in its filter automatically.
 * Only verified items belong in that list. Prices are deliberately absent.
 */
export default function MenuExplorer() {
  const [active, setActive] = useState<Filter>('all')
  const listId = useId()

  const items =
    active === 'all'
      ? menu.items
      : menu.items.filter((item) => item.category === active)

  const activeLabel =
    active === 'all'
      ? 'the whole counter'
      : (menuCategories.find((category) => category.id === active)?.label ?? '')

  return (
    <div>
      <div className="flex flex-wrap items-end justify-between gap-x-8 gap-y-4 border-b border-charcoal/20 pb-4">
        <div
          role="group"
          aria-label="Filter the menu by category"
          className="flex flex-wrap gap-2"
        >
          {filters.map((filter) => {
            const on = active === filter.id
            return (
              <button
                key={filter.id}
                type="button"
                aria-pressed={on}
                aria-controls={listId}
                onClick={() => setActive(filter.id)}
                className={`rounded-full border px-3.5 py-2 text-[10px] font-bold uppercase tracking-[0.16em] transition-colors duration-300 sm:px-4 ${
                  on
                    ? 'border-charcoal bg-charcoal text-cream'
                    : 'border-charcoal/25 bg-transparent text-charcoal/80 hover:border-charcoal/60 hover:text-charcoal'
                }`}
              >
                {filter.label}
              </button>
            )
          })}
        </div>

        <p
          aria-live="polite"
          className="text-[10px] uppercase tracking-[0.22em] text-ink"
        >
          {items.length} on the counter · {activeLabel}
        </p>
      </div>

      <ul id={listId} className="mt-2">
        {items.map((item) => {
          const category = menuCategories.find(
            (entry) => entry.id === item.category,
          )
          return (
            <li
              key={item.id}
              className="menu-enter group border-b border-charcoal/15"
            >
              <div className="grid grid-cols-[1fr_auto] items-baseline gap-x-5 gap-y-1 py-4 sm:grid-cols-[minmax(0,17rem)_1fr_auto] sm:gap-x-8 sm:py-[1.1rem]">
                <div className="flex flex-wrap items-baseline gap-x-3">
                  <h4 className="font-display text-[1.35rem] font-light leading-tight transition-colors duration-300 group-hover:text-clay sm:text-[1.5rem]">
                    {item.name}
                  </h4>
                  {item.nepali && (
                    <span className="font-deva text-[13px] text-ink/85">
                      {item.nepali}
                    </span>
                  )}
                </div>

                <p className="col-span-2 max-w-xl text-[13px] leading-relaxed text-charcoal/75 sm:col-span-1">
                  {item.note}
                </p>

                <span className="hidden text-[9px] uppercase tracking-[0.2em] text-ink/80 sm:block">
                  {category?.label}
                </span>
              </div>
            </li>
          )
        })}
      </ul>

      <p className="mt-5 max-w-2xl text-[11.5px] leading-relaxed text-ink">
        <span className="mr-2 text-clay" aria-hidden="true">
          ✦
        </span>
        {menu.explorer.disclaimer}
      </p>
    </div>
  )
}
