import { TDocumentDefinitions } from 'pdfmake/interfaces';

interface reportOptions {
  name: string;
}

export const getHelloWorldReport = ({
  name,
}: reportOptions): TDocumentDefinitions => {
  const docDefinition: TDocumentDefinitions = {
    content: [`Hello ${name}`],
  };

  return docDefinition;
};
