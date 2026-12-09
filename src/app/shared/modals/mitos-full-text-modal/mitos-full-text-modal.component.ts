import { Component, inject } from '@angular/core';
import { ModalService } from '../../services/modal.service';
import { IMitos } from '../../interfaces/mitos/mitos.interface';

@Component({
  selector: 'app-mitos-full-text-modal',
  standalone: true,
  imports: [],
  templateUrl: './mitos-full-text-modal.component.html',
  styleUrl: './mitos-full-text-modal.component.css'
})
export class MitosFullTextModalComponent {
  modalService = inject(ModalService);
  modalRef: any;

  mitos = {};
  searchTerm = '';
  expanded = false;

  highlightedText = '';

  init(data: { text: string; searchTerm: string }) {

    console.log("MITOS FULL TEXT MODAL INIT", data);
    this.mitos = data.text;
    this.searchTerm = data.searchTerm;
    this.update();
  }

  update() {
    const base = this.mitos as string;

    if (!this.searchTerm) {
      this.highlightedText = base;
      return;
    }

    const escaped = this.searchTerm.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    const regex = new RegExp(escaped, 'gi');

    this.highlightedText = base.replace(regex, m => `<mark>${m}</mark>`);
  }
}
