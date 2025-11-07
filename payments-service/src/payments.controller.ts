import { Controller } from '@nestjs/common';
import { EventPattern, Payload } from '@nestjs/microservices';
import { PaymentsService } from './payments.service';

@Controller()
export class PaymentsController {
  constructor(private readonly paymentsService: PaymentsService) {}

  // listen for "order_created" events
  @EventPattern('order_created')
  async handleOrderCreated(@Payload() data: any) {
    console.log('PaymentsController received order_created event:', data);
    await this.paymentsService.processPayment(data);
  }
}
