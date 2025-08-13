import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from 'src/modules/prisma/prisma.service';
import { PrinterService } from '../printer/printer.service';
import { getEmployementCertificate, getEmployementCertificateById, getHelloWorldReport } from 'src/reports';

@Injectable()
export class EmployeeCertificateService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly printer: PrinterService,
  ) {}

  async test() {
    const docDefinition = getHelloWorldReport({
      name: 'Ivan Acosta',
    });

    return this.printer.createPdf(docDefinition);
  }

  async employementCertificate() {
    const docDefinition = getEmployementCertificate();

    return this.printer.createPdf(docDefinition);
  }

  async employementCertificateById(id: number) {

    const employee = await this.prisma.employees.findUnique({where: {id}});
    if(!employee) throw new NotFoundException();

    const docDefinition = getEmployementCertificateById({
      employerName: 'Tristan Ivan Acosta Saucedo',
      employerPosition: 'Director General',
      companyName: 'Athena Home S.A. de C.V.',
      employeeName: employee.name,
      dateOfAdmission: employee.start_date,
      employeePosition: employee.position,
      numberOfHours: employee.hours_per_day,
      workingHours: employee.work_schedule
    });

    return this.printer.createPdf(docDefinition);
  }
}
