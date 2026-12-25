import { IndexList, IndexRow } from "@/components/index-list"
import { PanelTitle } from "@/features/portfolio/components/panel"
import type { Product } from "@/features/portfolio/types/products"

export function ProductList({ products }: { products: Product[] }) {
  return (
    <div className="space-y-8">
      {Object.entries(groupByCategory(products)).map(([category, items]) => (
        <section key={category}>
          <PanelTitle>{category}</PanelTitle>

          <div className="pt-3">
            <IndexList lead="7ch">
              {items.map((product) => (
                <IndexRow
                  key={product.id}
                  id={`product-${product.id}`}
                  href={product.link}
                  external
                  lead={product.title}
                  leadTone="ink"
                  main={product.summary}
                  mainTone="body"
                />
              ))}
            </IndexList>
          </div>
        </section>
      ))}
    </div>
  )
}

function groupByCategory(items: Product[]): Record<string, Product[]> {
  return items.reduce<Record<string, Product[]>>((acc, item) => {
    ;(acc[item.category] ??= []).push(item)
    return acc
  }, {})
}
