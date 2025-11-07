import { Body, Controller, Get, Post } from '@nestjs/common';
import { OrdersService } from './orders.service';
import { CreateOrderDto } from './dto/create-order.dto';

@Controller('orders')
export class OrdersController {
  constructor(private readonly ordersService: OrdersService) {}

  @Post()
  async create(@Body() createOrderDto: CreateOrderDto) {
    const created = await this.ordersService.create(createOrderDto);
    return { message: 'Order created', order: created };
  }

  @Get()
  getAll() {
    return this.ordersService.findAll();
  }
}

