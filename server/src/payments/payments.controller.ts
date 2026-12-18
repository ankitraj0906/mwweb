import {
  Body,
  Controller,
  Headers,
  Post,
  Req,
  UseGuards,
} from '@nestjs/common';
import { PaymentsService } from './payments.service';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { CurrentUser } from '../auth/decorators/current-user.decorator';
import type { AuthUser } from '../auth/decorators/current-user.decorator';
import { CreateOrderDto, VerifyPaymentDto } from './dto/payment.dto';
interface WebhookRequest {
  rawBody?: Buffer;
  body?: unknown;
}
@Controller('payments')
export class PaymentsController {
  constructor(private readonly paymentsService: PaymentsService) {}
  @UseGuards(JwtAuthGuard)
  @Post('create-order')
  createOrder(@CurrentUser() user: AuthUser, @Body() dto: CreateOrderDto) {
    return this.paymentsService.createOrder(user, dto.plan);
  }
  @UseGuards(JwtAuthGuard)
  @Post('verify')
  verifyPayment(@CurrentUser() user: AuthUser, @Body() dto: VerifyPaymentDto) {
    return this.paymentsService.verifyPayment(user, dto);
  }
  @Post('webhook')
  webhook(
    @Req() req: WebhookRequest,
    @Headers('x-razorpay-signature') signature?: string,
  ) {
    const rawBody = req.rawBody
      ? req.rawBody.toString('utf8')
      : JSON.stringify(req.body ?? {});
    return this.paymentsService.handleWebhook(rawBody, signature);
  }
}