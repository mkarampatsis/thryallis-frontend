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

  mitos: IMitos = {
    org_owner: { id: "", name: "" },
    provision_org_owner_directory: [{ id: "", title: { el: "" } }],
    service_id: "",
    description: "",
    official_title: "",
    alternative_titles: [],
    application_type: "",
    application_submission_type: []
  };
  
  init(data: {mitos: IMitos}) {

    this.mitos = data.mitos
    console.log("MITOS FULL TEXT MODAL INIT", data.mitos);
  }  
}
