import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ICellRendererAngularComp } from 'ag-grid-angular';
import { ModalService } from '../../services/modal.service';
import { NgbTooltip } from '@ng-bootstrap/ng-bootstrap';

@Component({
  selector: 'app-mitos-html-cell-renderer-show-button',
  standalone: true,
  imports: [CommonModule, NgbTooltip],
  templateUrl: './mitos-html-cell-renderer-show-button.component.html',
  styleUrl: './mitos-html-cell-renderer-show-button.component.css'
})
export class MitosHTMLCellRendererShowButtonComponent {
  params: any;
  isLongText = false;
  
  modalService = inject(ModalService);
  
  agInit(params: any): void {
    this.params = params;
    const value = typeof params.value === 'string' ? params.value : '';
    
    if (value.length > 300) {
      this.isLongText = true;
    } else {
      this.isLongText = false;
    }
  }

  refresh(params: any): boolean {
    this.agInit(params);
    return true;
  }
  
  openMitosURL(){
    const url = `https://id.mitos.gov.gr/${this.params.data.service_id}`;
    window.open(url, '_blank', 'noopener,noreferrer');
  }

  toggleText(): void {
    this.modalService.showFullMitosText({ mitos: this.params.data });
  }
}
