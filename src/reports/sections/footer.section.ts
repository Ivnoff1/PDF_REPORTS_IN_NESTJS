import { Content, DynamicContent } from 'pdfmake/interfaces';

interface Props {}

export const footerSection = (
  currentPage: number,
  pageCount: number,
): Content => {
  return     {
      text: `Page ${currentPage} de ${pageCount}`,
      margin: [0, 5, 20, 0],
      alignment: 'right',
      fontSize: 10,
      bold: true,
    }
};
