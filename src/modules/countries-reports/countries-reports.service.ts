import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { PrinterService } from '../printer/printer.service';
import { getCountriesReport, getHelloWorldReport } from 'src/reports';

@Injectable()
export class CountriesReportsService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly printer: PrinterService,
  ) {}

  async test() {

    const countries = await this.prisma.countries.findMany({
        where: {
            local_name: {
                not: null
            }
        }
    });

    const docDefinition = getCountriesReport({countries});

    return this.printer.createPdf(docDefinition);
  }
}
