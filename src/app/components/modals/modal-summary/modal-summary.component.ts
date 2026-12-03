import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { MdbModalRef } from 'mdb-angular-ui-kit/modal';
import { MdbRippleModule } from 'mdb-angular-ui-kit/ripple';
import { NewTemplateReceiptMen } from '../../../utils/NewTemplateReceiptMen';
import { NewTemplateReceiptWomen } from '../../../utils/NewTemplateReceiptWomen';
import { Constants } from '../../../utils/Constants';
import { TemplateReceiptOffering } from '../../../utils/TemplateReceiptOffering';

@Component({
    selector: 'app-modal-summary',
    imports: [CommonModule, MdbRippleModule],
    templateUrl: './modal-summary.component.html',
    styleUrl: './modal-summary.component.scss'
})
export class ModalSummaryComponent {
  noTable: string = '';
  height: string = '';
  noReceipt: string = '';
  name: string = '';
  address: string = '';
  turn: string = '';
  amount: string = '';
  date: string = '';
  hour: string = '';
  idFraternity: number = 0;
  fullDate: string = '';
  codDevotee: string = '';
  isReport: boolean = false;
  summaryData: any = {};
  isOffering: boolean = false;

  constructor(
    public modalRef: MdbModalRef<ModalSummaryComponent>,
    private router: Router
  ) {}

  print() {
    if (this.isOffering) {
      const info: any = {
        nombre: this.name,
        numeroRecibo: this.noReceipt,
        descripcion: 'Ofrenda voluntaria.',
        monto: this.amount,
      };
      info.turno = this.turn;
      TemplateReceiptOffering(info);
    } else {
      const info = {
        numeroMesa: this.noTable,
        estatura: this.height,
        numeroRecibo: this.noReceipt,
        nombre: this.name,
        direccion: this.address,
        turno: this.turn,
        monto: this.amount,
        fecha: this.date,
        hora: this.hour,
        codDevoto: `${Constants.PREFIX_CODE_DEVOTEE}${this.codDevotee}`,
      };
      if (this.idFraternity === 1) {
        NewTemplateReceiptMen(info);
      } else if (this.idFraternity === 2) {
        NewTemplateReceiptWomen(info);
      }
    }
  }

  reload() {
    this.modalRef.close();
    this.router.navigate(['/home']).then(() => {
      window.location.reload();
    });
  }

  getTotalGeneral(): number {
    return this.summaryData?.turnos?.reduce(
      (sum: number, turno: any) => sum + turno.monto_total, 
      0
    ) || 0;
  }
}
