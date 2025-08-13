import type { StyleDictionary, TDocumentDefinitions } from 'pdfmake/interfaces';
import { headerSection } from './sections/header.section';
import { DateFormatter } from 'src/helpers';

interface Props {
  employerName: string;
  employerPosition: string;
  companyName: string;
  employeeName: string;
  dateOfAdmission: Date;
  employeePosition: string;
  numberOfHours: number;
  workingHours: string;
}

const styles: StyleDictionary = {
  header: {
    fontSize: 22,
    bold: true,
    alignment: 'center',
    margin: [0, 60, 0, 20],
  },
  body: {
    alignment: 'justify',
    margin: [0, 0, 0, 50],
  },
  signature: {
    fontSize: 14,
    bold: true,
  },
  footer: {
    fontSize: 10,
    italics: true,
    alignment: 'center',
    margin: [0, 0, 0, 20],
  },
};

export const getEmployementCertificateById = ({
  employerName,
  employerPosition,
  companyName,
  employeeName,
  dateOfAdmission,
  employeePosition,
  numberOfHours,
  workingHours,
}: Props): TDocumentDefinitions => {
  const docDefinition: TDocumentDefinitions = {
    styles,
    pageMargins: [40, 60, 40, 60],
    header: headerSection({}),
    content: [
      {
        text: 'CONSTANCIA DE EMPLEO',
        style: 'header',
      },
      {
        text: `Yo, ${employerName}, en mi calidad de ${employerPosition} de ${companyName}, por medio de la presente certifco que ${employeeName} ha sido empleado/a en nuestra empresa desde el ${DateFormatter.getDDMMMMYYYY(new Date(dateOfAdmission))}. \n\n Durante su empleo, el Sr./Sra. ${employeeName} ha desempeñado el cargo de ${employeePosition}, demostrando responsabilidad, compromiso y habilidades profesionales en sus labores. \n\n La jornada laboral del Sr./ Sra. ${employeeName} es de ${numberOfHours} horas semanales, con un horario de ${workingHours}, cumpliendo con las políticas y procedimientos establecidos por la empresa. \n\n Esta constancia se expide a solicitud del interesado para los fnes que considere conveniente.`,
        style: 'body',
      },
      { text: 'Atentamente', style: 'signature' },
      { text: `${employerName}`, style: 'signature' },
      { text: `${employerPosition}`, style: 'signature' },
      { text: `${companyName}`, style: 'signature' },
      { text: DateFormatter.getDDMMMMYYYY(new Date()), style: 'signature' },
    ],
    footer: {
      text: 'Este documento es una constancia de empleo y no representa un compromiso laboral.',
      style: 'footer',
    },
  };

  return docDefinition;
};
