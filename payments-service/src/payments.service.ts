import { Injectable } from '@nestjs/common';

interface PaymentRecord {
  id: string;
  orderId: string;
  amount: number;
  status: 'PENDING' | 'COMPLETED' | 'FAILED';
  createdAt: string;
}

@Injectable()
export class PaymentsService {
  private payments: PaymentRecord[] = [];

  async processPayment(order: any) {
    // Minimal simulation: create payment record and mark completed
    const payment: PaymentRecord = {
      id: `${Date.now()}`,
      orderId: order.id,
      amount: order.amount,
      status: 'COMPLETED',
      createdAt: new Date().toISOString(),
    };

    this.payments.push(payment);
    console.log('Payment processed:', payment);

    // In a real app you might call a payment gateway here
    return payment;
  }

  findAll() {
    return this.payments;
  }
}
