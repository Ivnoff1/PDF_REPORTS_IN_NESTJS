import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { PrinterService } from '../printer/printer.service';
import { orderByIdReport } from 'src/reports';

@Injectable()
export class StoreReportsService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly printer: PrinterService,
  ) {}

  private async getOrderById(order_id: number) {
    const order = await this.prisma.orders.findUnique({
      where: { order_id },
      include: {
        customers: true,
        order_details: {
          select: {
            order_detail_id: true,
            quantity: true,
            products: {
              select: {
                product_id: true,
                product_name: true,
                price: true,
              },
            },
          },
        },
      },
    });

    if (!order) {
      throw new NotFoundException('Order not found.');
    }

    return order;
  }

  async test(order_id: number) {
    return this.printer.createPdf(orderByIdReport(await this.getOrderById(order_id)));
  }
}
