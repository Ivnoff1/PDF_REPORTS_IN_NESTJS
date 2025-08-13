import { CurrencyFormater, DateFormatter } from 'src/helpers';
import { footerSection } from './sections/footer.section';
import { logo } from './sections/logo.component';
import type {
  TDocumentDefinitions,
  StyleDictionary,
} from 'pdfmake/interfaces';
import type { OrderDetails } from 'src/interfaces';


const styles: StyleDictionary = {
  header: {
    fontSize: 12,
    bold: true,
    margin: [0, 0, 0, 15],
  },
};

export const orderByIdReport = ({
  order_id,
  order_date,
  customers,
  order_details,
}: OrderDetails): TDocumentDefinitions => {
  const subTotal = order_details.reduce(
    (acc, detail) => acc + detail.quantity * detail.products.price,
    0,
  );
  const total = subTotal * 1.16;
  return {
    styles,
    header: logo,
    pageMargins: [40, 100, 40, 60],
    content: [
      { text: 'Tucan Code', style: 'header' },
      {
        columns: [
          {
            text: '15 Montgomery Str, Suite 100,\n Ottawa ON K2Y 9X1, CANADA\n BN: 12783671823\n https://devtalles.com',
            bold: true,
          },
          {
            text: `Recibo No. #${order_id}\n Fecha del recibo: ${DateFormatter.getDDMMMMYYYY(order_date)}\n Pagar antes de: ${DateFormatter.getDDMMMMYYYY(new Date())}\n`,
            alignment: 'right',
          },
        ],
      },
      {
        qr: 'https://www.ivnoff.com.mx/',
        fit: 75,
        alignment: 'right',
        margin: [0, 0, 0, 10],
      },
      {
        text: [
          { text: 'Cobrar a:\n', bold: true },
          {
            text: `Razón Social: ${customers.customer_name}\n ${customers.country} ${customers.city} ${customers.address}`,
            style: { fontSize: 10 },
          },
        ],
      },
      {
        layout: 'headerLineOnly',
        margin: [0, 30],
        table: {
          headerRows: 1,
          widths: [50, '*', 'auto', 'auto', 'auto'],
          body: [
            ['ID', 'Descripción', 'Cantidad', 'Precio', 'Total'],
            ...order_details.map((item) => [
              item.order_detail_id,
              item.products.product_name,
              item.quantity,
              { text: CurrencyFormater.formatCurrency(item.products.price) },
              {
                text: CurrencyFormater.formatCurrency(
                  item.quantity * item.products.price,
                ),
                bold: true,
                alignment: 'right',
              },
            ]),
          ],
        },
      },
      {
        columns: [
          {
            width: '*',
            text: '',
          },
          {
            width: 'auto',
            layout: 'noBorders',
            table: {
              body: [
                [
                  'Subtotal',
                  {
                    text: CurrencyFormater.formatCurrency(subTotal),
                    alignment: 'right',
                  },
                ],
                [
                  { text: 'Total', bold: true },
                  {
                    text: CurrencyFormater.formatCurrency(total),
                    alignment: 'right',
                    bold: true,
                  },
                ],
              ],
            },
          },
        ],
      },
    ],
    footer: footerSection,
  };
};
