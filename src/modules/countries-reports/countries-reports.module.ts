import { Module } from '@nestjs/common';
import { CountriesReportsService } from './countries-reports.service';
import { CountriesReportsController } from './countries-reports.controller';
import { PrinterModule } from '../printer/printer.module';
import { PrismaModule } from 'src/modules/prisma/prisma.module';

@Module({
  imports: [PrismaModule, PrinterModule],
  controllers: [CountriesReportsController],
  providers: [CountriesReportsService],
})
export class CountriesReportsModule {}
