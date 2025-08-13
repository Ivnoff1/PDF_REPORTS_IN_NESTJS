import { Module } from '@nestjs/common';
import { StoreReportsService } from './store-reports.service';
import { StoreReportsController } from './store-reports.controller';
import { PrismaModule } from '../prisma/prisma.module';
import { PrinterModule } from '../printer/printer.module';

@Module({
  imports: [PrismaModule, PrinterModule],
  controllers: [StoreReportsController],
  providers: [StoreReportsService],
})
export class StoreReportsModule {}
