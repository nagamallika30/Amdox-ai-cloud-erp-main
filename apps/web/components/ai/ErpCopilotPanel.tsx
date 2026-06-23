'use client'

import { useMemo, useState } from 'react'
import { Bot, BrainCircuit, CheckCircle2, Loader2, Send, ShieldCheck, Sparkles } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Textarea } from '@/components/ui/textarea'
import { Badge } from '@/components/ui/badge'
import { fetchFromProductionEngine } from '@/services/apiClient'

type CopilotReply = {
  answer: string
  actions: string[]
  confidence: number
  source: 'openai' | 'rules-engine' | 'browser-rules'
}

const defaultQuestion = 'What should I review before approving today executive dashboard?'

function localAnswer(question: string): CopilotReply {
  const lower = question.toLowerCase()

  if (lower.includes('inventory') || lower.includes('supply')) {
    return {
      answer: 'Inventory attention should go to SKUs below reorder point, delayed vendors, and purchase orders without matching receipts. Run the forecast before approving urgent procurement.',
      actions: ['Open reorder exceptions', 'Review pending vendor POs', 'Refresh demand forecast'],
      confidence: 0.72,
      source: 'browser-rules',
    }
  }

  if (lower.includes('payroll') || lower.includes('hr')) {
    return {
      answer: 'Payroll is ready for run-level tracking. Review failed batches, missing employee salary data, and unapproved leave before final payroll approval.',
      actions: ['Review payroll run status', 'Resolve failed batches', 'Check leave exceptions'],
      confidence: 0.7,
      source: 'browser-rules',
    }
  }

  if (lower.includes('audit') || lower.includes('risk')) {
    return {
      answer: 'Main risk areas are tenant isolation, privileged admin actions, and incomplete module coverage. Validate audit chain integrity before submission.',
      actions: ['Verify audit chain', 'Review privileged actions', 'Export compliance summary'],
      confidence: 0.73,
      source: 'browser-rules',
    }
  }

  return {
    answer: 'Operating margin is healthy, cash conversion is improving, and Operations is the department that needs review. Prioritize inventory exceptions, finance ledger variance, and payroll run status.',
    actions: ['Review Operations KPI gap', 'Check finance ledger variance', 'Run low-stock demand forecast'],
    confidence: 0.74,
    source: 'browser-rules',
  }
}

export function ErpCopilotPanel() {
  const [question, setQuestion] = useState(defaultQuestion)
  const [reply, setReply] = useState<CopilotReply>(() => localAnswer(defaultQuestion))
  const [isLoading, setIsLoading] = useState(false)

  const sourceLabel = useMemo(() => {
    if (reply.source === 'openai') return 'OpenAI assisted'
    if (reply.source === 'rules-engine') return 'API rules engine'
    return 'Local rules engine'
  }, [reply.source])

  async function askCopilot() {
    const trimmed = question.trim()
    if (!trimmed) return

    setIsLoading(true)
    try {
      const response = await fetchFromProductionEngine<CopilotReply | { data: CopilotReply }>('copilot/ask', {
        method: 'POST',
        bodyData: {
          question: trimmed,
          context: {
            dashboard: 'executive',
            operatingMargin: '24.5%',
            cashConversion: '89%',
            departmentNeedingAttention: 'Operations',
          },
        },
      })
      setReply('data' in response ? response.data : response)
    } catch {
      setReply(localAnswer(trimmed))
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <section className="rounded-lg border border-border bg-card p-5">
      <div className="flex flex-col gap-3 md:flex-row md:items-start md:justify-between">
        <div className="flex items-start gap-3">
          <div className="flex size-10 shrink-0 items-center justify-center rounded-md bg-emerald-500/10 text-emerald-400">
            <Bot className="size-5" aria-hidden="true" />
          </div>
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <h2 className="text-lg font-semibold text-foreground">Amdox ERP Copilot</h2>
              <Badge variant="secondary" className="gap-1">
                <BrainCircuit className="size-3" aria-hidden="true" />
                {sourceLabel}
              </Badge>
            </div>
            <p className="mt-1 text-sm text-muted-foreground">
              Ask operational questions across finance, HR, supply chain, audit, and forecasting.
            </p>
          </div>
        </div>
        <div className="flex items-center gap-2 text-xs text-muted-foreground">
          <ShieldCheck className="size-4 text-cyan-400" aria-hidden="true" />
          Confidence {Math.round(reply.confidence * 100)}%
        </div>
      </div>

      <div className="mt-5 grid gap-4 lg:grid-cols-[minmax(0,1fr)_minmax(280px,420px)]">
        <div>
          <Textarea
            value={question}
            onChange={(event) => setQuestion(event.target.value)}
            className="min-h-24 resize-none"
            placeholder="Ask about cash flow, payroll, audit risk, inventory, or forecast actions..."
          />
          <div className="mt-3 flex flex-wrap gap-2">
            {['Inventory risk?', 'Payroll status?', 'Audit concerns?'].map((prompt) => (
              <Button
                key={prompt}
                type="button"
                variant="outline"
                size="sm"
                onClick={() => setQuestion(prompt)}
              >
                <Sparkles className="mr-2 size-4" aria-hidden="true" />
                {prompt}
              </Button>
            ))}
            <Button type="button" size="sm" onClick={askCopilot} disabled={isLoading}>
              {isLoading ? <Loader2 className="mr-2 size-4 animate-spin" aria-hidden="true" /> : <Send className="mr-2 size-4" aria-hidden="true" />}
              Ask
            </Button>
          </div>
        </div>

        <div className="rounded-md border border-border bg-background p-4">
          <p className="text-sm leading-6 text-foreground">{reply.answer}</p>
          <div className="mt-4 space-y-2">
            {reply.actions.map((action) => (
              <div key={action} className="flex items-center gap-2 text-sm text-muted-foreground">
                <CheckCircle2 className="size-4 text-emerald-400" aria-hidden="true" />
                <span>{action}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
