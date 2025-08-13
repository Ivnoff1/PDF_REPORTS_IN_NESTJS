import { Controller, Get, Param, Res } from '@nestjs/common';
import { EmployeeCertificateService } from './employee-certificate.service';
import { Response } from 'express';

@Controller('employee-certificate')
export class EmployeeCertificateController {
  constructor(
    private readonly employeeCertificateService: EmployeeCertificateService,
  ) {}

  @Get()
  async test(@Res() response: Response) {
    const pdfDoc = await this.employeeCertificateService.test();

    response.setHeader('Content-Type', 'application/pdf');
    pdfDoc.info.Title = 'Constancia de empleo';
    pdfDoc.pipe(response);
    pdfDoc.end();
  }

  @Get('employement-certificate')
  async employementCertificate(@Res() response: Response) {
    const pdfDoc =
      await this.employeeCertificateService.employementCertificate();

    response.setHeader('Content-Type', 'application/pdf');
    pdfDoc.info.Title = 'Constancia de empleo';
    pdfDoc.pipe(response);
    pdfDoc.end();
  }

  @Get('employement-certificate/:id')
  async employementCertificateById(
    @Param('id') id: string,
    @Res() response: Response,
  ) {
    const pdfDoc =
      await this.employeeCertificateService.employementCertificateById(+id);

    response.setHeader('Content-Type', 'application/pdf');
    pdfDoc.info.Title = 'Constancia de empleo';
    pdfDoc.pipe(response);
    pdfDoc.end();
  }
}
