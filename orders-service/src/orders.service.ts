import { Inject, Injectable } from '@nestjs/common';
import { ClientProxy } from '@nestjs/microservices';

@Injectable()
export class OrdersService {
  private orders: any[] = [];

  constructor(@Inject('PAYMENTS_SERVICE') private readonly client: ClientProxy) {}

  async create(orderDto: any) {
    // store locally (in-memory)
    this.orders.push({
      ...orderDto,
      createdAt: new Date().toISOString(),
    });

    // Emit event to payments microservice
    // .emit is for fire-and-forget events
    this.client.emit('order_created', orderDto);

    return orderDto;
  }

  findAll() {
    return this.orders;
  }
}
