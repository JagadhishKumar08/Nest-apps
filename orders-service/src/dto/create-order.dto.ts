import { IsString, IsNumber, IsOptional } from 'class-validator';

export class CreateOrderDto {
  @IsString()
  readonly id: string; // simple id (you can also generate in service)

  @IsNumber()
  readonly amount: number;

  @IsString()
  @IsOptional()
  readonly description?: string;
}
