export const TemplateReceiptOffering = (info: any) => {
    const generatedAt = `${new Date().toLocaleDateString('es-GT', { day: '2-digit', month: '2-digit', year: 'numeric' })} ${new Date().toLocaleTimeString('es-GT', { hour: '2-digit', minute: '2-digit', hour12: false })}`;

    const htmlContent = `
        <!DOCTYPE html>
        <html>
    <head>
    <meta charset="UTF-8">
    <title>Recibo Hermandad</title>
    <style>
        * { margin: 0; padding: 0; box-sizing: border-box; }
        body { font-family: 'Times New Roman', serif; background: white; color: #222; }
        .recibo-container { width: 210mm; min-height: 297mm; margin: 0 auto; padding: 8mm 8mm 10mm; position: relative; overflow: hidden; top: -3mm; background: white; }
        .header { display: grid; grid-template-columns: 29mm 1fr; align-items: center; gap: 4mm; min-height: 29mm; position: relative; z-index: 1; }
        .logo { width: 25mm; height: 25mm; object-fit: contain; }
        .membrete { width: 100%; height: auto; display: block; }
        .campos-principales { margin-top: 4mm; }
        .marca-lateral { position: absolute; top: 39mm; right: -3mm; width: 64mm; opacity: .2; z-index: 10; }
        .fila-campos { display: flex; gap: 8mm; margin-bottom: 3mm; }
        .campo-grupo { flex: 1; }
        .campo-grupo.pequeno { flex: 0 0 52mm; }
        .campo-grupo label { display: block; font-size: 11pt; margin-bottom: 1mm; color: black; }
        .input-box { border: 1.5px solid #000; padding: 2mm 4mm; background: white; min-height: 9mm; border-radius: 3mm; display: flex; align-items: center; justify-content: space-between; gap: 4mm; }
        .texto-variables { font-size: 10pt; color: #989494; text-transform: uppercase; }
        .numero-serie-variables { color: #8b0000; font-size: 10pt; font-weight: bold; text-transform: uppercase; }
        .texto-centrado { width: 100%; text-align: center; }
        .fecha-hora-generacion { font-size: 6.5pt; color: #666; font-style: italic; white-space: nowrap; }
        .agradecimiento { margin-top: 6mm; padding: 8mm 6mm; border: 1.2px solid #5a2d2d; border-radius: 3mm; background: #fff1cc; color: #222; text-align: center; font-size: 12pt; font-weight: bold; line-height: 1.35; }
        @media print { @page { margin: 2mm; size: A4; } body { margin: 0; } .recibo-container { min-height: 0; height: auto; page-break-after: avoid; } * { -webkit-print-color-adjust: exact !important; print-color-adjust: exact !important; } .agradecimiento { page-break-inside: avoid; } }
        @media screen and (max-width: 700px) { .recibo-container { width: 100%; min-height: 0; padding: 4vw; } .header { grid-template-columns: 20mm 1fr 25mm; gap: 2mm; } .logo { width: 18mm; height: 18mm; } .fila-campos { gap: 2mm; } .campo-grupo.pequeno { flex-basis: 32mm; } .campo-grupo label, .texto-variables { font-size: 8pt; } .agradecimiento { font-size: 9pt; } }
    </style>
    </head>
    <body>
    <div class="recibo-container">
        <img class="marca-lateral" src="https://fraternity-images-birthday.s3.us-east-1.amazonaws.com/images-receipt/ICONO+LATERAL+MEDIO-04.png" alt="">
        <div class="header">
        <img class="logo" src="https://fraternity-images-birthday.s3.us-east-1.amazonaws.com/images-receipt/LOGO-03.png" alt="Escudo de la Hermandad">
        <img class="membrete" src="https://fraternity-images-birthday.s3.us-east-1.amazonaws.com/images-receipt/MEMBRETE+TEXTO-04.png" alt="Hermandad">
        </div>
        <div class="campos-principales">
          <div class="fila-campos">
              <div class="campo-grupo"><label>Nombre</label><div class="input-box"><span class="texto-variables">${info.nombre ?? ''}</span></div></div>
              <div class="campo-grupo pequeno"><label>No. de Recibo</label><div class="input-box"><span class="numero-serie-variables texto-centrado">${info.numeroRecibo ?? ''}</span></div></div>
          </div>
          <div class="fila-campos">
              <div class="campo-grupo"><label>Descripción</label><div class="input-box"><span class="texto-variables">${info.descripcion ?? ''}</span><span class="fecha-hora-generacion">${generatedAt}</span></div></div>
          </div>
          <div class="fila-campos">
              <div class="campo-grupo"><label>Ofrenda</label><div class="input-box"><span class="texto-variables">Q. ${info.monto ?? ''}</span></div></div>
          </div>
        </div>
        <section class="agradecimiento">
        "Muchas gracias por su ofrenda y por su apoyo constante.<br>
        Su generosidad es una bendición y nos anima a seguir adelante.<br>
        Oramos para que Dios le recompense en abundancia."
        </section>
    </div>
    </body>
    </html>`;

    const printFrame = document.createElement('iframe');
    printFrame.style.position = 'absolute';
    printFrame.style.width = '0';
    printFrame.style.height = '0';
    printFrame.style.border = 'none';
    document.body.appendChild(printFrame);
    const frameDoc = printFrame.contentWindow?.document;
    if (frameDoc) {
        frameDoc.open();
        frameDoc.write(htmlContent);
        frameDoc.close();
        printFrame.onload = () => {
            printFrame.contentWindow?.focus();
            printFrame.contentWindow?.print();
            printFrame.contentWindow!.onafterprint = () => {
                if (printFrame.parentNode) printFrame.parentNode.removeChild(printFrame);
            };
        };
    }
};
