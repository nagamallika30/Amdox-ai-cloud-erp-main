import { Body, Controller, Post } from '@nestjs/common';
import { Public } from '../../common/decorators/public.decorator';
import { CopilotService } from './copilot.service';

@Controller('copilot')
export class CopilotController {
  constructor(private readonly copilotService: CopilotService) {}

  @Public()
  @Post('ask')
  async ask(@Body() payload: { question?: string; context?: Record<string, unknown> }) {
    return this.copilotService.answer(payload.question || '', payload.context || {});
  }
}
