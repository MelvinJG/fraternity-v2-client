import{d as k,e as D,g as M}from"./chunk-JAGCTNPT.js";import{e as N}from"./chunk-64UOAWZ7.js";import{o as R,p as S}from"./chunk-Z6OEGU3L.js";import{a as O}from"./chunk-ZROB4ITQ.js";import{$ as g,$a as E,Cb as v,Gb as u,Hb as c,Na as s,Rb as a,Sb as d,Ta as x,Tb as p,Ub as T,aa as b,bc as y,dc as w,eb as h,mb as C,rb as f,ub as z,vb as _,wb as n,xb as o,yb as l}from"./chunk-2TKN5IWM.js";var A=t=>{let r=`${new Date().toLocaleDateString("es-GT",{day:"2-digit",month:"2-digit",year:"numeric"})} ${new Date().toLocaleTimeString("es-GT",{hour:"2-digit",minute:"2-digit",hour12:!1})}`,i=`
        <!DOCTYPE html>
        <html>
    <head>
    <meta charset="UTF-8">
    <title>Recibo Hermandad</title>
    <style>
        * { margin: 0; padding: 0; box-sizing: border-box; }
        body { font-family: 'Times New Roman', serif; background: white; color: #222; }
        .recibo-container { width: 210mm; min-height: 297mm; margin: 0 auto; padding: 8mm 8mm 10mm; position: relative; overflow: hidden; background: white; }
        .header { display: grid; grid-template-columns: 29mm 1fr 32mm; align-items: center; gap: 4mm; min-height: 29mm; position: relative; z-index: 1; }
        .logo { width: 25mm; height: 25mm; object-fit: contain; }
        .membrete { width: 100%; height: auto; display: block; }
        .codigo-devoto { align-self: start; text-align: center; font-size: 10pt; font-weight: bold;  margin-top: 6mm;}
        .codigo-devoto .codigo-box { height: 17mm; margin-top: 2mm; padding: 1mm 2mm; border: 1.5px solid #333; border-radius: 4mm; background: white; display: flex; align-items: center; justify-content: center; color: #8b0000; font-family: 'Times New Roman', serif; font-size: 20pt; font-weight: bold; line-height: 1; text-align: center; }
        .marca-lateral { position: absolute; z-index: 0; top: 39mm; right: -3mm; width: 64mm; opacity: .2; z-index: 10; }
        .recomendacion { position: relative; z-index: 1; margin-top: 3mm; padding: 1.5mm 3mm 2mm; border: 1.2px solid #9f3d3d; border-radius: 3mm; background: #f8e1e5; color: #883737; text-align: center; }
        .recomendacion h2 { font-size: 11pt; margin-bottom: .5mm; }
        .recomendacion-subtitulo { font-size: 9pt; font-weight: bold; }
        .recomendacion-items { display: grid; grid-template-columns: repeat(4, 1fr); gap: 2mm; align-items: start; margin: 1mm 0 1.5mm; }
        .recomendacion-item { font-size: 8pt; font-weight: bold; line-height: 1.05; }
        .recomendacion-item img { display: block; width: 22mm; height: 24mm; object-fit: contain; margin: 0 auto .5mm; }
        .recomendacion-final { font-size: 8.5pt; font-weight: bold; line-height: 1.15; }
        @media print { @page { margin: 2mm; size: A4; } body { margin: 0; } .recibo-container { min-height: 0; height: auto; page-break-after: avoid; } * { -webkit-print-color-adjust: exact !important; print-color-adjust: exact !important; } .recomendacion { page-break-inside: avoid; } }
        @media screen and (max-width: 700px) { .recibo-container { width: 100%; min-height: 0; padding: 4vw; } .header { grid-template-columns: 20mm 1fr 25mm; gap: 2mm; } .logo { width: 18mm; height: 18mm; } .codigo-devoto { font-size: 7pt; } .codigo-devoto .codigo-box { height: 11mm; font-size: 16pt; } .fila-campos { gap: 2mm; } .campo-grupo label, .texto-variables { font-size: 8pt; } .recomendacion-items { gap: 1mm; } .recomendacion-item { font-size: 7pt; } .recomendacion-item img { width: 19mm; height: 21mm; } .recomendacion-final { font-size: 7.5pt; } }

        /* N\xFAmero de serie en la esquina */
    .numero-serie {
      position: absolute;
      top: 10mm;
      left: 15mm;
      color: #8b0000;
      font-size: 14pt;
      font-weight: bold;
    }

    .numero-serie-variables {
      color: #8b0000;
      font-size: 10pt;
      font-weight: bold;
      text-transform: uppercase;
    }
    
    /* N\xFAmero de mesa */
    .numero-mesa {
      position: absolute;
      top: 15mm;
      right: 20mm;
      display: flex;
      align-items: center;
      gap: 10px;
      color: black;
    }
    
    .numero-mesa label {
      font-size: 10pt;
    }
    
    .numero-mesa .campo {
      border: 1px solid #000;
      padding: 5px 30px;
      background-color: white;
      min-width: 80px;
      text-align: center;
      border-radius: 8px;
    }
    
    /* Campos principales */
    .campos-principales {
      margin-top: 1mm;
    }
    
    .fila-campos {
      display: flex;
      gap: 25px;
      margin-bottom: 1.8mm;
    }
    
    .campo-grupo {
      flex: 1;
    }
    
    .campo-grupo.pequeno {
      flex: 0.4;
    }
    
    .campo-grupo label {
      display: block;
      font-size: 11pt;
      margin-bottom: 3px;
      color: black;
    }
    
    .campo-grupo .input-box {
      border: 1px solid #000;
      padding: 6px 15px;
      background-color: white;
      min-height: 5px;
      position: relative;
      border-radius: 8px;
    }
    
    .campo-grupo .input-box .texto-tachado {
      text-decoration: line-through;
      color: #666;
      font-size: 15pt;
    }
    
    .texto-variables {
      color: #989494;
      font-size: 10pt;
      text-transform: uppercase;
    }
    
    .fecha-hora-generacion {
      font-size: 6.5pt;
      color: #666;
      float: right;
      font-style: italic;
      position: relative;
      top: 10px;
    }

    .campo-grupo .input-box .texto-valor {
      font-size: 11pt;
    }

    </style>
    </head>
    <body>
    <div class="recibo-container">
        <img class="marca-lateral" src="https://fraternity-images-birthday.s3.us-east-1.amazonaws.com/images-receipt/ICONO+LATERAL+MEDIO-04.png" alt="">
        <div class="header">
        <img class="logo" src="https://fraternity-images-birthday.s3.us-east-1.amazonaws.com/images-receipt/LOGO-03.png" alt="Escudo de la Hermandad">
        <img class="membrete" src="https://fraternity-images-birthday.s3.us-east-1.amazonaws.com/images-receipt/MEMBRETE+TEXTO-04.png" alt="Hermandad">
        <div class="codigo-devoto">C\xF3digo Devoto<div class="codigo-box">${t.codDevoto}</div></div>
        </div>
        <div class="campos-principales">
          <div class="fila-campos">
              <div class="campo-grupo pequeno"><label>No. de Mesa</label><div class="input-box" style="text-align: center;"><span class="texto-variables">${t.numeroMesa}</span></div></div>
              <div class="campo-grupo pequeno"><label>Estatura</label><div class="input-box" style="text-align: center;"><span class="texto-variables">${t.estatura} M</span></div></div>
              <div class="campo-grupo pequeno"><label>No. de Recibo</label><div class="input-box" style="text-align: center;"><span class="numero-serie-variables">${t.numeroRecibo}</span></div></div>
          </div>
          <div class="fila-campos">
              <div class="campo-grupo"><label>Nombre</label><div class="input-box"><div class="texto-variables">${t.nombre}</div></div></div>
              <div class="campo-grupo"><label>Direcci\xF3n</label><div class="input-box"><div class="texto-variables">${t.direccion}</div></div></div>
          </div>
          <div class="fila-campos">
              <div class="campo-grupo"><label>Turno</label><div class="input-box"><div class="texto-variables">${t.turno} || Q. ${t.monto}<span class="fecha-hora-generacion">${r}</span></div></div></div>
          </div>
        </div>
        <section class="recomendacion">
        <h2>RECOMENDACI\xD3N GENERAL</h2>
        <div class="recomendacion-subtitulo">Para el cortejo procesional</div>
        <div class="recomendacion-items">
            <div class="recomendacion-item"><img src="https://fraternity-images-birthday.s3.us-east-1.amazonaws.com/images-receipt/ICONO+ZAPATO-03.png" alt=""><span>NO TENIS</span></div>
            <div class="recomendacion-item"><img src="https://fraternity-images-birthday.s3.us-east-1.amazonaws.com/images-receipt/ICONO+CELULAR-03.png" alt=""><span>NO CELULARES</span></div>
            <div class="recomendacion-item"><img src="https://fraternity-images-birthday.s3.us-east-1.amazonaws.com/images-receipt/ICONO+LENTES-03.png" alt=""><span>NO LENTES OSCUROS</span></div>
            <div class="recomendacion-item"><img src="https://fraternity-images-birthday.s3.us-east-1.amazonaws.com/images-receipt/ICONO+PAREJAS-03.png" alt=""><span>NO ANDAR EN PAREJAS<br> DENTRO DE FILAS</span></div>
        </div>
        <p class="recomendacion-final">Demostremos nuestra Fe, Devoci\xF3n y Penitencia por lo que nuestro comportamiento y obediencia depender\xE1 en gran medida la suntuosidad y m\xEDstica de nuestros cortejos procesionales.</p>
        </section>
    </div>
    </body>
    </html>`,e=document.createElement("iframe");e.style.position="absolute",e.style.width="0",e.style.height="0",e.style.border="none",document.body.appendChild(e);let m=e.contentWindow?.document;m&&(m.open(),m.write(i),m.close(),e.onload=()=>{e.contentWindow?.focus(),e.contentWindow?.print(),e.contentWindow.onafterprint=()=>{e.parentNode&&e.parentNode.removeChild(e)}})};var I=t=>{let r=`${new Date().toLocaleDateString("es-GT",{day:"2-digit",month:"2-digit",year:"numeric"})} ${new Date().toLocaleTimeString("es-GT",{hour:"2-digit",minute:"2-digit",hour12:!1})}`,i=`
        <!DOCTYPE html>
        <html>
    <head>
    <meta charset="UTF-8">
    <title>Recibo Hermandad</title>
    <style>
        * { margin: 0; padding: 0; box-sizing: border-box; }
        body { font-family: 'Times New Roman', serif; background: white; color: #222; }
        .recibo-container { width: 210mm; min-height: 297mm; margin: 0 auto; padding: 8mm 8mm 10mm; position: relative; overflow: hidden; background: white; }
        .header { display: grid; grid-template-columns: 29mm 1fr 32mm; align-items: center; gap: 4mm; min-height: 29mm; position: relative; z-index: 1; }
        .logo { width: 25mm; height: 25mm; object-fit: contain; }
        .membrete { width: 100%; height: auto; display: block; }
        .codigo-devoto { align-self: start; text-align: center; font-size: 10pt; font-weight: bold;  margin-top: 6mm;}
        .codigo-devoto .codigo-box { height: 17mm; margin-top: 2mm; padding: 1mm 2mm; border: 1.5px solid #333; border-radius: 4mm; background: white; display: flex; align-items: center; justify-content: center; color: #4a0884; font-family: 'Times New Roman', serif; font-size: 20pt; font-weight: bold; line-height: 1; text-align: center; }
        .marca-lateral { position: absolute; z-index: 0; top: 39mm; left: -3mm; width: 64mm; opacity: .2; z-index: 10; }
        .recomendacion { position: relative; z-index: 1; margin-top: 3mm; padding: 1.5mm 3mm 2mm; border: 1.2px solid #9f3d3d; border-radius: 3mm; background: #f8e1e5; color: #883737; text-align: center; }
        .recomendacion h2 { font-size: 11pt; margin-bottom: .5mm; }
        .recomendacion-subtitulo { font-size: 9pt; font-weight: bold; }
        .recomendacion-items { display: grid; grid-template-columns: repeat(4, 1fr); gap: 2mm; align-items: start; margin: 1mm 0 1.5mm; }
        .recomendacion-item { font-size: 8pt; font-weight: bold; line-height: 1.05; }
        .recomendacion-item img { display: block; width: 22mm; height: 24mm; object-fit: contain; margin: 0 auto .5mm; }
        .recomendacion-final { font-size: 8.5pt; font-weight: bold; line-height: 1.15; }
        @media print { @page { margin: 2mm; size: A4; } body { margin: 0; } .recibo-container { min-height: 0; height: auto; page-break-after: avoid; } * { -webkit-print-color-adjust: exact !important; print-color-adjust: exact !important; } .recomendacion { page-break-inside: avoid; } }
        @media screen and (max-width: 700px) { .recibo-container { width: 100%; min-height: 0; padding: 4vw; } .header { grid-template-columns: 20mm 1fr 25mm; gap: 2mm; } .logo { width: 18mm; height: 18mm; } .codigo-devoto { font-size: 7pt; } .codigo-devoto .codigo-box { height: 11mm; font-size: 16pt; } .fila-campos { gap: 2mm; } .campo-grupo label, .texto-variables { font-size: 8pt; } .recomendacion-items { gap: 1mm; } .recomendacion-item { font-size: 7pt; } .recomendacion-item img { width: 19mm; height: 21mm; } .recomendacion-final { font-size: 7.5pt; } }

        /* N\xFAmero de serie en la esquina */
    .numero-serie {
      position: absolute;
      top: 10mm;
      left: 15mm;
      color: #4a0884;
      font-size: 14pt;
      font-weight: bold;
    }

    .numero-serie-variables {
      color: #4a0884;
      font-size: 10pt;
      font-weight: bold;
      text-transform: uppercase;
    }
    
    /* N\xFAmero de mesa */
    .numero-mesa {
      position: absolute;
      top: 15mm;
      right: 20mm;
      display: flex;
      align-items: center;
      gap: 10px;
      color: black;
    }
    
    .numero-mesa label {
      font-size: 10pt;
    }
    
    .numero-mesa .campo {
      border: 1px solid #000;
      padding: 5px 30px;
      background-color: white;
      min-width: 80px;
      text-align: center;
      border-radius: 8px;
    }
    
    /* Campos principales */
    .campos-principales {
      margin-top: 1mm;
    }
    
    .fila-campos {
      display: flex;
      gap: 25px;
      margin-bottom: 1.8mm;
    }
    
    .campo-grupo {
      flex: 1;
    }
    
    .campo-grupo.pequeno {
      flex: 0.4;
    }
    
    .campo-grupo label {
      display: block;
      font-size: 11pt;
      margin-bottom: 3px;
      color: black;
    }
    
    .campo-grupo .input-box {
      border: 1px solid #000;
      padding: 6px 15px;
      background-color: white;
      min-height: 5px;
      position: relative;
      border-radius: 8px;
    }
    
    .campo-grupo .input-box .texto-tachado {
      text-decoration: line-through;
      color: #666;
      font-size: 15pt;
    }
    
    .texto-variables {
      color: #989494;
      font-size: 10pt;
      text-transform: uppercase;
    }
    
    .fecha-hora-generacion {
      font-size: 6.5pt;
      color: #666;
      float: right;
      font-style: italic;
      position: relative;
      top: 10px;
    }

    .campo-grupo .input-box .texto-valor {
      font-size: 11pt;
    }

    </style>
    </head>
    <body>
    <div class="recibo-container">
        <img class="marca-lateral" src="https://fraternity-images-birthday.s3.us-east-1.amazonaws.com/images-receipt/ICONO+LATERAL+IZQ-04.png" alt="">
        <div class="header">
        <img class="logo" src="https://fraternity-images-birthday.s3.us-east-1.amazonaws.com/images-receipt/LOGO-03.png" alt="Escudo de la Hermandad">
        <img class="membrete" src="https://fraternity-images-birthday.s3.us-east-1.amazonaws.com/images-receipt/MEMBRETE+TEXTO-04.png" alt="Hermandad">
        <div class="codigo-devoto">C\xF3digo Devoto<div class="codigo-box">${t.codDevoto}</div></div>
        </div>
        <div class="campos-principales">
          <div class="fila-campos">
              <div class="campo-grupo pequeno"><label>No. de Mesa</label><div class="input-box" style="text-align: center;"><span class="texto-variables">${t.numeroMesa}</span></div></div>
              <div class="campo-grupo pequeno"><label>Estatura</label><div class="input-box" style="text-align: center;"><span class="texto-variables">${t.estatura} M</span></div></div>
              <div class="campo-grupo pequeno"><label>No. de Recibo</label><div class="input-box" style="text-align: center;"><span class="numero-serie-variables">${t.numeroRecibo}</span></div></div>
          </div>
          <div class="fila-campos">
              <div class="campo-grupo"><label>Nombre</label><div class="input-box"><div class="texto-variables">${t.nombre}</div></div></div>
              <div class="campo-grupo"><label>Direcci\xF3n</label><div class="input-box"><div class="texto-variables">${t.direccion}</div></div></div>
          </div>
          <div class="fila-campos">
              <div class="campo-grupo"><label>Turno</label><div class="input-box"><div class="texto-variables">${t.turno} || Q. ${t.monto}<span class="fecha-hora-generacion">${r}</span></div></div></div>
          </div>
        </div>
        <section class="recomendacion">
        <h2>RECOMENDACI\xD3N GENERAL</h2>
        <div class="recomendacion-subtitulo">Para el cortejo procesional</div>
        <div class="recomendacion-items">
            <div class="recomendacion-item"><img src="https://fraternity-images-birthday.s3.us-east-1.amazonaws.com/images-receipt/ICONO+ZAPATO-03.png" alt=""><span>NO TENIS</span></div>
            <div class="recomendacion-item"><img src="https://fraternity-images-birthday.s3.us-east-1.amazonaws.com/images-receipt/ICONO+CELULAR-03.png" alt=""><span>NO CELULARES</span></div>
            <div class="recomendacion-item"><img src="https://fraternity-images-birthday.s3.us-east-1.amazonaws.com/images-receipt/ICONO+LENTES-03.png" alt=""><span>NO LENTES OSCUROS</span></div>
            <div class="recomendacion-item"><img src="https://fraternity-images-birthday.s3.us-east-1.amazonaws.com/images-receipt/ICONO+PAREJAS-03.png" alt=""><span>NO ANDAR EN PAREJAS<br> DENTRO DE FILAS</span></div>
        </div>
        <p class="recomendacion-final">Demostremos nuestra Fe, Devoci\xF3n y Penitencia por lo que nuestro comportamiento y obediencia depender\xE1 en gran medida la suntuosidad y m\xEDstica de nuestros cortejos procesionales.</p>
        </section>
    </div>
    </body>
    </html>`,e=document.createElement("iframe");e.style.position="absolute",e.style.width="0",e.style.height="0",e.style.border="none",document.body.appendChild(e);let m=e.contentWindow?.document;m&&(m.open(),m.write(i),m.close(),e.onload=()=>{e.contentWindow?.focus(),e.contentWindow?.print(),e.contentWindow.onafterprint=()=>{e.parentNode&&e.parentNode.removeChild(e)}})};var $=t=>{let r=`${new Date().toLocaleDateString("es-GT",{day:"2-digit",month:"2-digit",year:"numeric"})} ${new Date().toLocaleTimeString("es-GT",{hour:"2-digit",minute:"2-digit",hour12:!1})}`,i=`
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
              <div class="campo-grupo"><label>Nombre</label><div class="input-box"><span class="texto-variables">${t.nombre??""}</span></div></div>
              <div class="campo-grupo pequeno"><label>No. de Recibo</label><div class="input-box"><span class="numero-serie-variables texto-centrado">${t.numeroRecibo??""}</span></div></div>
          </div>
          <div class="fila-campos">
              <div class="campo-grupo"><label>Descripci\xF3n</label><div class="input-box"><span class="texto-variables">${t.descripcion??""}</span><span class="fecha-hora-generacion">${r}</span></div></div>
          </div>
          <div class="fila-campos">
              <div class="campo-grupo"><label>Ofrenda</label><div class="input-box"><span class="texto-variables">Q. ${t.monto??""}</span></div></div>
          </div>
        </div>
        <section class="agradecimiento">
        "Muchas gracias por su ofrenda y por su apoyo constante.<br>
        Su generosidad es una bendici\xF3n y nos anima a seguir adelante.<br>
        Oramos para que Dios le recompense en abundancia."
        </section>
    </div>
    </body>
    </html>`,e=document.createElement("iframe");e.style.position="absolute",e.style.width="0",e.style.height="0",e.style.border="none",document.body.appendChild(e);let m=e.contentWindow?.document;m&&(m.open(),m.write(i),m.close(),e.onload=()=>{e.contentWindow?.focus(),e.contentWindow?.print(),e.contentWindow.onafterprint=()=>{e.parentNode&&e.parentNode.removeChild(e)}})};var j=(t,r)=>r.turno_id;function F(t,r){if(t&1){let i=v();n(0,"button",7),u("click",function(){g(i);let m=c();return b(m.modalRef.close())}),o()}}function P(t,r){if(t&1&&(n(0,"div",20)(1,"div",21)(2,"h6",22),a(3),o(),n(4,"div",4)(5,"div",23)(6,"small",24),a(7,"Inscripciones"),o(),n(8,"p",25),a(9),o()(),n(10,"div",26)(11,"small",24),a(12,"Recaudado"),o(),n(13,"p",27),a(14),y(15,"number"),o()()()()()),t&2){let i=r.$implicit;s(2),C("title",i.turno_descripcion),s(),p(" ",i.turno_descripcion," "),s(6),d(i.total_inscripciones),s(5),p("Q. ",w(15,4,i.monto_total,"1.2-2"),"")}}function q(t,r){if(t&1&&(n(0,"div",8)(1,"div",9)(2,"h6",10),a(3,"Resumen General"),o(),n(4,"div",11)(5,"p",12)(6,"strong"),a(7,"Total de Inscripciones"),o(),l(8,"br"),n(9,"span",13),a(10),o()(),n(11,"p",14)(12,"strong"),a(13,"Total de Turnos"),o(),l(14,"br"),n(15,"span",15),a(16),o()()(),n(17,"div",16)(18,"strong"),a(19,"Total Recaudado"),o(),l(20,"br"),n(21,"span",17),a(22),y(23,"number"),o()()()(),n(24,"div",18)(25,"h6",10),a(26,"Detalle por Turno"),o(),n(27,"div",19),z(28,P,16,7,"div",20,j),o()()),t&2){let i=c();s(10),d(i.summaryData.total_inscripciones),s(6),d(i.summaryData.total_turnos),s(6),p("Q. ",w(23,3,i.getTotalGeneral(),"1.2-2"),""),s(6),_(i.summaryData.turnos)}}function G(t,r){if(t&1&&(n(0,"div",28)(1,"p")(2,"strong"),a(3,"Fecha y hora"),o(),l(4,"br"),a(5),o(),n(6,"p")(7,"strong"),a(8,"Nombre Devoto"),o(),l(9,"br"),a(10),o(),n(11,"p")(12,"strong"),a(13,"Turno"),o(),l(14,"br"),a(15),o(),n(16,"p")(17,"strong"),a(18,"Altura"),o(),l(19,"br"),a(20),o()(),n(21,"div",28)(22,"p")(23,"strong"),a(24,"N\xFAmero de recibo"),o(),l(25,"br"),a(26),o(),n(27,"p")(28,"strong"),a(29,"Direcci\xF3n"),o(),l(30,"br"),a(31),o(),n(32,"p")(33,"strong"),a(34,"Monto pagado"),o(),l(35,"br"),a(36),o(),n(37,"p")(38,"strong"),a(39,"N\xFAmero de mesa"),o(),l(40,"br"),a(41),o()()),t&2){let i=c();s(5),T("",i.date," ",i.hour,""),s(5),d(i.name),s(5),d(i.turn),s(5),p("",i.height," m."),s(6),d(i.noReceipt),s(5),d(i.address),s(5),p("Q. ",i.amount,""),s(5),d(i.noTable)}}function V(t,r){if(t&1){let i=v();n(0,"button",29),u("click",function(){g(i);let m=c();return b(m.modalRef.close())}),a(1," Cerrar "),o()}}function W(t,r){if(t&1){let i=v();n(0,"button",29),u("click",function(){g(i);let m=c();return b(m.reload())}),a(1," Cerrar "),o(),n(2,"button",30),u("click",function(){g(i);let m=c();return b(m.reload())}),a(3,"Nueva Solicitud"),o(),n(4,"button",31),u("click",function(){g(i);let m=c();return b(m.print())}),l(5,"i",32),o()}}var L=class t{constructor(r,i){this.modalRef=r;this.router=i}modalRef;router;noTable="";height="";noReceipt="";name="";address="";turn="";amount="";date="";hour="";idFraternity=0;fullDate="";codDevotee="";isReport=!1;summaryData={};isOffering=!1;print(){if(this.isOffering){let r={nombre:this.name,numeroRecibo:this.noReceipt,descripcion:"Ofrenda voluntaria.",monto:this.amount};r.turno=this.turn,$(r)}else{let r={numeroMesa:this.noTable,estatura:this.height,numeroRecibo:this.noReceipt,nombre:this.name,direccion:this.address,turno:this.turn,monto:this.amount,fecha:this.date,hora:this.hour,codDevoto:`${O.PREFIX_CODE_DEVOTEE}${this.codDevotee}`};this.idFraternity===1?A(r):this.idFraternity===2&&I(r)}}reload(){this.modalRef.close(),this.router.navigate(["/home"]).then(()=>{window.location.reload()})}getTotalGeneral(){return this.summaryData?.turnos?.reduce((r,i)=>r+i.monto_total,0)||0}static \u0275fac=function(i){return new(i||t)(x(M),x(N))};static \u0275cmp=E({type:t,selectors:[["app-modal-summary"]],decls:11,vars:4,consts:[[1,"modal-header"],["id","exampleModalLabel",1,"modal-title"],["type","button","aria-label","Close",1,"btn-close"],[1,"modal-body"],[1,"row"],[1,"modal-footer"],["type","button",1,"btn","btn-secondary"],["type","button","aria-label","Close",1,"btn-close",3,"click"],[1,"col-md-5"],[1,"border-end","pe-3"],[1,"text-uppercase","fw-bold","text-secondary","mb-3"],[1,"mb-4","p-3","bg-light","rounded"],[1,"mb-2"],[1,"fs-4","text-primary","fw-bold"],[1,"mb-0"],[1,"fs-4","text-success","fw-bold"],[1,"alert","alert-dark","mb-0","text-center"],[1,"fs-3","fw-bold"],[1,"col-md-7"],[1,"overflow-auto",2,"max-height","400px"],[1,"card","mb-2","border-start","border-primary","border-3"],[1,"card-body","p-3"],[1,"card-title","mb-2","text-truncate",3,"title"],[1,"col-6"],[1,"text-muted"],[1,"mb-0","fw-bold","text-primary"],[1,"col-6","text-end"],[1,"mb-0","fw-bold","text-success"],[1,"col"],["type","button",1,"btn","btn-secondary",3,"click"],["type","button",1,"btn","primary",3,"click"],["type","button","mdbRipple","",1,"btn","btn-dark","btn-floating",3,"click"],[1,"fas","fa-download"]],template:function(i,e){i&1&&(n(0,"div",0)(1,"h5",1),a(2),o(),h(3,F,1,0,"button",2),o(),n(4,"div",3)(5,"div",4),h(6,q,30,6)(7,G,42,9),o()(),n(8,"div",5),h(9,V,2,0,"button",6)(10,W,6,0),o()),i&2&&(s(2),p(" ",e.isReport?"":"Comprobante de turno"," "),s(),f(e.isReport?3:-1),s(3),f(e.isReport?6:7),s(3),f(e.isReport?9:10))},dependencies:[S,R,D,k],styles:[".btn[_ngcontent-%COMP%]{border-radius:50px;border:none;cursor:pointer;font-size:15px;transition:.2s ease}.primary[_ngcontent-%COMP%]{background:#fbd234;font-weight:700}"]})};export{L as a};
