'use client'

import { RevenueTrendChart } from '@/components/charts/RevenueTrendChart'
import { DepartmentBudgetChart } from '@/components/charts/DepartmentBudgetChart'
import { InventoryTrendChart } from '@/components/charts/InventoryTrendChart'
import { ExecutiveKPIGrid } from '@/components/charts/ExecutiveKPIGrid'
import { BusinessIntelligenceDashboard } from '@/components/charts/BusinessIntelligenceDashboard'
import { ErpCopilotPanel } from '@/components/ai/ErpCopilotPanel'

export default function DashboardPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-4xl font-bold tracking-tight text-foreground">
          Executive Dashboard
        </h1>
        <p className="mt-2 text-muted-foreground">
          KPI monitoring, ERP workflow health, and AI-assisted operational triage
        </p>
      </div>

      <ErpCopilotPanel />

      <ExecutiveKPIGrid />

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <RevenueTrendChart />
        <BusinessIntelligenceDashboard />
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <DepartmentBudgetChart />
        <InventoryTrendChart />
      </div>

      <div className="rounded-lg border border-border bg-card p-6">
        <div className="mb-4">
          <h3 className="text-lg font-semibold text-foreground">Financial Health Summary</h3>
          <p className="text-sm text-muted-foreground">Key metrics across finance, HR, and supply chain</p>
        </div>
        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          <div className="rounded-md bg-muted p-4">
            <p className="text-xs font-semibold uppercase text-muted-foreground">Operating Margin</p>
            <p className="mt-2 font-mono text-2xl font-bold text-emerald-400">24.5%</p>
            <p className="mt-1 font-mono text-xs text-muted-foreground">Up 2.3% from last quarter</p>
          </div>
          <div className="rounded-md bg-muted p-4">
            <p className="text-xs font-semibold uppercase text-muted-foreground">Cash Conversion</p>
            <p className="mt-2 font-mono text-2xl font-bold text-cyan-400">89%</p>
            <p className="mt-1 font-mono text-xs text-muted-foreground">3.1% improvement</p>
          </div>
          <div className="rounded-md bg-muted p-4">
            <p className="text-xs font-semibold uppercase text-muted-foreground">Days Payable</p>
            <p className="mt-2 font-mono text-2xl font-bold text-violet-400">45 days</p>
            <p className="mt-1 font-mono text-xs text-muted-foreground">Optimal payment cycle</p>
          </div>
        </div>
      </div>
    </div>
  )
}
