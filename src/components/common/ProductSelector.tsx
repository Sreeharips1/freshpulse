import type { ProductType } from '@/types'
import { Milk, Apple, Carrot, Beef } from 'lucide-react'

const PRODUCTS: { type: ProductType; icon: typeof Milk }[] = [
  { type: 'Milk', icon: Milk },
  { type: 'Fruits', icon: Apple },
  { type: 'Vegetables', icon: Carrot },
  { type: 'Meat', icon: Beef },
]

interface ProductSelectorProps {
  value: ProductType
  onChange: (p: ProductType) => void
}

export default function ProductSelector({ value, onChange }: ProductSelectorProps) {
  return (
    <div className="inline-flex items-center gap-1 p-1 bg-base-900 border border-base-700 rounded-lg">
      {PRODUCTS.map(({ type, icon: Icon }) => {
        const active = value === type
        return (
          <button
            key={type}
            onClick={() => onChange(type)}
            className={`flex items-center gap-2 px-3.5 py-2 rounded-md text-sm font-medium transition-colors ${
              active ? 'bg-brand-500 text-white' : 'text-ink-300 hover:text-ink-100 hover:bg-base-800'
            }`}
          >
            <Icon size={15} strokeWidth={1.75} />
            {type}
          </button>
        )
      })}
    </div>
  )
}
