import { jsPDF } from 'jspdf';
import autoTable from 'jspdf-autotable';
import QRCode from 'qrcode';

interface ReciboPago {
  monto: number;
  concepto: string;
  metodo: string;
  fecha: string;
  reciboId?: string | number;
  codigo?: string;
  cliente?: string;
  contrato: number;
}

export function crearReciboPago(datos: ReciboPago, origen: string) {
  const doc = new jsPDF({ format: 'letter' });
  const ancho = doc.internal.pageSize.getWidth();
  const derecha = ancho - 18;
  const importe = new Intl.NumberFormat('es-MX', { style: 'currency', currency: 'MXN' }).format(datos.monto);
  const folio = datos.reciboId ? `RA-${datos.reciboId}` : 'Sin folio';
  const fecha = /^\d{4}-\d{2}-\d{2}$/.test(datos.fecha)
    ? new Intl.DateTimeFormat('es-MX', { dateStyle: 'long', timeZone: 'UTC' }).format(new Date(`${datos.fecha}T12:00:00Z`))
    : datos.fecha;
  doc.setProperties({ title: `AvTech | Recibo ${folio}` });
  doc.setFillColor('#0f172a');
  doc.rect(0, 0, ancho, 42, 'F');
  doc.setFillColor('#2563eb');
  doc.rect(0, 42, ancho, 1.5, 'F');
  doc.setTextColor('#ffffff');
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(24);
  doc.text('AvTech', 18, 26);
  doc.setFontSize(13);
  doc.text('Recibo de pago', derecha, 21, { align: 'right' });
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(10);
  doc.text(folio, derecha, 29, { align: 'right' });

  doc.setTextColor('#475569');
  doc.text('CLIENTE', 18, 58);
  doc.text('FECHA Y FORMA DE PAGO', 125, 58);
  doc.setTextColor('#0f172a');
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(12);
  const nombre = doc.splitTextToSize(datos.cliente || 'Sin nombre', 97) as string[];
  doc.text(nombre, 18, 66);
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(10);
  doc.text(`Contrato #${datos.contrato}`, 18, 71 + (nombre.length - 1) * 5);
  doc.text(fecha, 125, 66);
  doc.text(datos.metodo ? datos.metodo.toUpperCase() : 'Sin especificar', 125, 72, { maxWidth: 70 });

  autoTable(doc, {
    startY: Math.max(86, 79 + (nombre.length - 1) * 5),
    margin: { left: 18, right: 18, bottom: 20 },
    head: [['Concepto', 'Importe abonado']],
    body: [[datos.concepto || 'Abono', importe]],
    theme: 'plain',
    headStyles: { fillColor: '#eaf0fa', textColor: '#0f172a' },
    styles: { fontSize: 10, cellPadding: 5, textColor: '#334155' },
    columnStyles: { 1: { halign: 'right', cellWidth: 49 } },
  });

  let y = (doc as jsPDF & { lastAutoTable: { finalY: number } }).lastAutoTable.finalY + 10;
  if (y > 182) {
    doc.addPage();
    y = 20;
  }
  doc.setFillColor('#f1f5f9');
  doc.roundedRect(18, y, derecha - 18, 16, 2, 2, 'F');
  doc.setFont('helvetica', 'bold');
  doc.setTextColor('#0f172a');
  doc.text('Total recibido', 23, y + 10);
  doc.setFontSize(15);
  doc.text(`${importe} MXN`, derecha - 5, y + 10, { align: 'right' });
  doc.setFontSize(9);
  doc.setFont('helvetica', 'normal');
  doc.setTextColor('#475569');

  if (datos.codigo) {
    const enlace = new URL(`/verificar-recibo/${encodeURIComponent(datos.codigo)}`, origen).href;
    const qr = QRCode.create(enlace, { errorCorrectionLevel: 'M' }).modules;
    const paso = 36 / (qr.size + 8);
    doc.setFillColor('#ffffff');
    doc.rect(18, y + 25, 36, 36, 'F');
    doc.setFillColor('#000000');
    for (let fila = 0; fila < qr.size; fila++) {
      for (let columna = 0; columna < qr.size; columna++) {
        if (qr.get(fila, columna)) doc.rect(18 + (columna + 4) * paso, y + 25 + (fila + 4) * paso, paso, paso, 'F');
      }
    }
    doc.setFont('helvetica', 'bold');
    doc.text('Verifica el recibo en línea', 59, y + 36);
    doc.setFont('helvetica', 'normal');
    doc.text('Escanea el QR o abre el enlace.', 59, y + 43);
    doc.setTextColor('#1d4ed8');
    doc.textWithLink('Abrir verificación', 59, y + 50, { url: enlace });
    doc.link(18, y + 25, 36, 36, { url: enlace });
  } else {
    doc.text('Verificación en línea no disponible para esta copia.', 18, y + 34);
  }

  doc.setDrawColor('#cbd5e1');
  doc.line(128, y + 55, derecha, y + 55);
  doc.setTextColor('#475569');
  doc.text('Firma de conformidad', derecha, y + 61, { align: 'right' });
  doc.line(18, 258, derecha, 258);
  doc.setTextColor('#475569');
  doc.text('AvTech · Comprobante de abono', 18, 265);
  doc.text(folio, derecha, 265, { align: 'right' });
  return doc;
}

export function guardarReciboPago(datos: ReciboPago) {
  const origen = import.meta.env.VITE_APP_URL || window.location.origin;
  crearReciboPago(datos, origen).save(`Recibo_AvTech_RA_${datos.reciboId || 'N'}.pdf`);
}
