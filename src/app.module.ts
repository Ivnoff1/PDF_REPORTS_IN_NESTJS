import { Module } from '@nestjs/common';
import { PrismaModule } from './modules/prisma/prisma.module';
import { EmployeeCertificateModule } from './modules/employee-certificate/employee-certificate.module';
import { PrinterModule } from './modules/printer/printer.module';
import { CountriesReportsModule } from './modules/countries-reports/countries-reports.module';
import { StoreReportsModule } from './modules/store-reports/store-reports.module';

@Module({
  imports: [PrismaModule, PrinterModule, EmployeeCertificateModule, CountriesReportsModule, StoreReportsModule],
  controllers: [],
  providers: [],
})
export class AppModule {}
