import { Module } from '@nestjs/common';
import { EmployeeCertificateService } from './employee-certificate.service';
import { EmployeeCertificateController } from './employee-certificate.controller';
import { PrismaModule } from 'src/modules/prisma/prisma.module';
import { PrinterModule } from '../printer/printer.module';

@Module({
  imports: [PrismaModule, PrinterModule],
  controllers: [EmployeeCertificateController],
  providers: [EmployeeCertificateService],
})
export class EmployeeCertificateModule {}
