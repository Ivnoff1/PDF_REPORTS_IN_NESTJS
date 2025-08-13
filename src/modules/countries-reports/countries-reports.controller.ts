import { Controller, Get, Res } from '@nestjs/common';
import { CountriesReportsService } from './countries-reports.service';
import { Response } from 'express';

@Controller('countries-reports')
export class CountriesReportsController {
  constructor(
    private readonly countriesReportsService: CountriesReportsService,
  ) {}

  @Get()
  async countriesReport(@Res() response: Response) {
    const pdfDoc = await this.countriesReportsService.test();

    // return await this.countriesReportsService.test();

    response.setHeader('Content-Type', 'application/pdf');
    pdfDoc.info.Title = 'Countries-Report';
    pdfDoc.pipe(response);
    pdfDoc.end();
  }
}
