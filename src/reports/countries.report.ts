import { TDocumentDefinitions } from 'pdfmake/interfaces';
import { headerSection } from './sections/header.section';
import { countries as Country } from '@prisma/client';
import { footerSection } from './sections/footer.section';

interface ReportOptions {
    title?: string;
    subTitle?: string;
    countries: Country[]
}

export const getCountriesReport = ({title, subTitle, countries}: ReportOptions): TDocumentDefinitions => {
  return {
    pageOrientation: 'landscape',
    header: headerSection({
      title: title ?? 'Countries Report',
      subTitle: subTitle ?? 'List of countries',
    }),
    pageMargins: [40, 125, 40, 40],
    footer: footerSection,
    // footer: function(currentPage, pageCount) { return currentPage.toString() + ' of ' + pageCount; },
    content: [
      {
        layout: 'main', // optional
        table: {
          // headers are automatically repeated if the table spans over multiple pages
          // you can declare how many rows should be treated as headers
          headerRows: 1,
          widths: [50, 50, 50, '*', '*', '*'],

          body: [
            ['ID', 'ISO2', 'ISO3', 'Name', 'Continent', 'Local Name'],
            ...countries.map(country =>
                [
                    {text: country.id},
                    {text: country.iso2},
                    {text: country.iso3},
                    {text: country.name, bold: true},
                    {text: country.continent},
                    {text: country.local_name},
                ])

            // ['Value 1', 'Value 2', 'Value 3', 'Value 4', 'Value 5', 'Value 6'],
            // [{ text: 'Bold value', bold: true }, 'Val 2', 'Val 3', 'Val 4'],
          ],
        },
      },
    ],
  };
};
