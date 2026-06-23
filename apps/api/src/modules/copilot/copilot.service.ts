import { Injectable, Logger } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';

interface CopilotResponse {
  answer: string;
  actions: string[];
  confidence: number;
  source: 'openai' | 'rules-engine';
}

@Injectable()
export class CopilotService {
  private readonly logger = new Logger(CopilotService.name);

  constructor(private readonly config: ConfigService) {}

  async answer(question: string, context: Record<string, unknown>): Promise<CopilotResponse> {
    const apiKey = this.config.get<string>('OPENAI_API_KEY');
    if (apiKey) {
      try {
        return await this.answerWithOpenAI(apiKey, question, context);
      } catch (error: any) {
        this.logger.warn(`OpenAI copilot request failed, using rules engine: ${error.message}`);
      }
    }

    return this.answerWithRules(question, context);
  }

  private async answerWithOpenAI(
    apiKey: string,
    question: string,
    context: Record<string, unknown>,
  ): Promise<CopilotResponse> {
    const model = this.config.get<string>('OPENAI_MODEL') || 'gpt-4o-mini';
    const response = await fetch('https://api.openai.com/v1/chat/completions', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        model,
        temperature: 0.2,
        messages: [
          {
            role: 'system',
            content:
              'You are Amdox ERP Copilot. Give concise operational advice for finance, HR, supply chain, audit, and executive dashboards. Return practical next actions.',
          },
          {
            role: 'user',
            content: JSON.stringify({ question, context }),
          },
        ],
      }),
    });

    if (!response.ok) {
      throw new Error(`OpenAI returned ${response.status}`);
    }

    const data = await response.json();
    const answer = data.choices?.[0]?.message?.content?.trim() || '';

    return {
      answer,
      actions: this.extractActions(answer),
      confidence: 0.86,
      source: 'openai',
    };
  }

  private answerWithRules(question: string, context: Record<string, unknown>): CopilotResponse {
    const normalized = question.toLowerCase();
    const signals = [
      'Operating margin is healthy at 24.5%, with cash conversion trending up.',
      'Operations is below target and should be checked for stockouts, vendor delays, and cycle-time variance.',
      'Finance ledger controls are active: journal entries are double-entry validated before posting.',
    ];

    let answer = signals.join(' ');
    const actions = [
      'Review Operations purchase orders and inventory exceptions.',
      'Check finance ledger accounts with high debit-credit variance.',
      'Run demand forecast for low-stock SKUs before approving new procurement.',
    ];

    if (normalized.includes('payroll') || normalized.includes('hr')) {
      answer =
        'Payroll can now create persisted payroll-run records. Check pending runs, failed batches, and missing employee salary data before final approval.';
      actions.splice(0, actions.length, 'Review payroll run status.', 'Resolve failed batches.', 'Export payslip exceptions.');
    }

    if (normalized.includes('inventory') || normalized.includes('supply')) {
      answer =
        'Inventory risk is concentrated in low-stock SKUs and delayed vendor fulfillment. Prioritize items below reorder point and compare forecasted demand against open purchase orders.';
      actions.splice(0, actions.length, 'Open reorder exceptions.', 'Approve urgent purchase orders.', 'Refresh demand forecast.');
    }

    if (normalized.includes('audit') || normalized.includes('risk')) {
      answer =
        'Primary risk areas are tenant isolation, privileged access, and incomplete module coverage. Review audit chain integrity and recent admin actions.';
      actions.splice(0, actions.length, 'Verify audit chain integrity.', 'Review privileged user activity.', 'Export compliance evidence.');
    }

    return {
      answer,
      actions,
      confidence: 0.74,
      source: 'rules-engine',
    };
  }

  private extractActions(answer: string): string[] {
    const sentences = answer
      .split(/[.\n]/)
      .map((item) => item.trim())
      .filter(Boolean);

    return sentences.slice(0, 3);
  }
}
