"use client";

import { Check, Minus } from 'lucide-react'
import { cn } from '@/lib/utils'
import { Card } from '@/components/ui/card'

interface Plan {
  name: string
  recommended?: boolean
  features: Record<string, boolean>
}

interface PricingComparisonTableProps {
  featureLabels?: string[]
  plans?: Plan[]
}

export default function PricingComparisonTable({
  featureLabels = ['Unlimited Classes', 'Guest Passes', 'Workshops Discount', 'Mat Storage'],
  plans = [
    { name: 'Starter', features: { 'Unlimited Classes': false, 'Guest Passes': false, 'Workshops Discount': false, 'Mat Storage': false } },
    { name: 'Flow Unlimited', recommended: true, features: { 'Unlimited Classes': true, 'Guest Passes': true, 'Workshops Discount': true, 'Mat Storage': true } },
    { name: 'Pilates Plus', features: { 'Unlimited Classes': true, 'Guest Passes': true, 'Workshops Discount': true, 'Mat Storage': false } },
  ],
}: Partial<PricingComparisonTableProps>) {
  return (
    <div className="space-y-4">
      <div className="hidden overflow-hidden rounded-xl border md:block">
        <table className="w-full text-sm">
          <thead className="bg-muted">
            <tr>
              <th className="p-4 text-left">Features</th>
              {plans.map((plan) => <th key={plan.name} className={cn('p-4', plan.recommended && 'text-[#FF2E00]')}>{plan.name}</th>)}
            </tr>
          </thead>
          <tbody>
            {featureLabels.map((feature) => (
              <tr key={feature} className="border-t">
                <td className="p-4">{feature}</td>
                {plans.map((plan) => (
                  <td key={plan.name + feature} className="p-4 text-center">
                    {plan.features[feature] ? <Check className="mx-auto text-[#FF2E00]" size={16} /> : <Minus className="mx-auto text-muted-foreground" size={16} />}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="grid gap-4 md:hidden">
        {plans.map((plan) => (
          <Card key={plan.name} className={cn('rounded-xl border p-4', plan.recommended && 'border-[#FF2E00]')}>
            <h4 className={cn('font-semibold', plan.recommended && 'text-[#FF2E00]')}>{plan.name}</h4>
            <ul className="mt-3 space-y-2 text-sm">
              {featureLabels.map((f) => (
                <li key={f} className="flex items-center justify-between">
                  <span>{f}</span>
                  {plan.features[f] ? <Check size={16} className="text-[#FF2E00]" /> : <Minus size={16} className="text-muted-foreground" />}
                </li>
              ))}
            </ul>
          </Card>
        ))}
      </div>
    </div>
  )
}
