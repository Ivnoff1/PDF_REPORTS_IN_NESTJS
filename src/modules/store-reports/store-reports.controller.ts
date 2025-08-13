import { Controller, Get, Param, Res } from '@nestjs/common';
import { StoreReportsService } from './store-reports.service';
import { Response } from 'express';

@Controller('store-reports')
export class StoreReportsController {
  constructor(private readonly storeReportsService: StoreReportsService) {}

    @Get(':id')
    async countriesReport(
      @Param('id') id: string,
      @Res() response: Response
    ) {

      const pdfDoc = await this.storeReportsService.test(+id);

      response.setHeader('Content-Type', 'application/pdf');
      pdfDoc.info.Title = 'Store Report';
      pdfDoc.pipe(response);
      pdfDoc.end();

    }
}
