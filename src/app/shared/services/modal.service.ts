import { Injectable, inject } from '@angular/core';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';

import { ILegalAct } from '../interfaces/legal-act/legal-act.interface';
import { ILegalProvision } from '../interfaces/legal-provision/legal-provision.interface';
import { IOrganizationUnit } from '../interfaces/organization-unit';

import { Observable, take } from 'rxjs';

import { SelectLegalActionModalComponent } from 'src/app/shared/modals/select-legal-action-modal/select-legal-action-modal.component';
import { SelectLegalProvisionModalComponent } from 'src/app/shared/modals/select-legal-provision-modal/select-legal-provision-modal.component';
import { ShowLegalProvisionComponent } from 'src/app/shared/modals/show-legal-provision/show-legal-provision.component';
import { PdfViewerComponent } from 'src/app/shared/modals/pdf-viewer/pdf-viewer.component';
import { SelectOrganizationModalComponent } from 'src/app/shared/modals/select-organization-modal/select-organization-modal.component';
import { YesNoComponent } from 'src/app/shared/modals/yes-no/yes-no.component';
import { OrganizationDetailsComponent } from 'src/app/shared/modals/organization-details/organization-details.component';
import { OrganizationUnitDetailsComponent } from 'src/app/shared/modals/organization-unit-details/organization-unit-details.component';
import { OrganizationTreeModalComponent } from 'src/app/shared/modals/organization-tree-modal/organization-tree-modal.component';
import { FileUploadComponent } from 'src/app/shared/modals/file-upload/file-upload.component';
import { ForeasEditComponent } from 'src/app/shared/modals/foreas-edit/foreas-edit.component';
import { BackendErrorComponent } from 'src/app/shared/modals/backend-error/backend-error.component';
import { RemitModalComponent } from 'src/app/shared/modals/remit-modal/remit-modal.component';
import { LegalProvisionModalComponent } from 'src/app/shared/modals/legal-provision-modal/legal-provision-modal.component';
import { LegalActModalComponent } from 'src/app/shared/modals/legal-act-modal/legal-act-modal.component';
import { IRemit } from '../interfaces/remit/remit.interface';
import { MonadaEditComponent } from '../modals/monada-edit/monada-edit.component';
import { UserAccessesComponent } from '../modals/user-accesses/user-accesses.component';
import { IUser } from '../interfaces/auth';
import { RemitDetailsComponent } from '../modals/remit-details/remit-details.component';
import { LogDetailsComponent } from '../modals/log-details/log-details.component';
import { HelpboxAnswerComponent } from '../modals/helpbox-answer/helpbox-answer.component';
import { FaqAnswerComponent } from '../modals/faq-answer/faq-answer.component';
import { IGeneralInfo } from '../interfaces/helpbox/helpbox.interface';
import { GeneralInfoModalComponent } from '../modals/general-info-modal/general-info-modal.component';
import { OrganizationUnitsByOrganizationCodeComponent } from '../modals/organization-units-by-organization-code/organization-units-by-organization-code.component';
import { FaciltySpaceComponent } from '../modals/facilty-space/facilty-space.component';
import { ShowResourcesDetailsComponent } from '../modals/show-resources-details/show-resources-details.component';
import { IFacility, ISpace } from '../interfaces/facility/facility';
import { ShowResourcesDetailsSpaceComponent } from '../modals/show-resources-details-space/show-resources-details-space.component';
import { ShowResourcesDetailsEquipmentComponent } from '../modals/show-resources-details-equipment/show-resources-details-equipment.component';
import { OtaEditComponent } from '../modals/ota-edit/ota-edit.component';
import { IOta } from '../interfaces/ota/ota.interface';
import { IInstructionProvision } from '../interfaces/instruction-provision/instruction-provision.interface';
import { ShowInstructionProvisionComponent } from '../modals/show-instruction-provision/show-instruction-provision.component';
import { InstructionProvisionModalComponent } from '../modals/instruction-provision-modal/instruction-provision-modal.component';
import { SelectInstructionActionModalComponent } from '../modals/select-instruction-action-modal/select-instruction-action-modal.component';
import { SelectInstructionProvisionModalComponent } from '../modals/select-instruction-provision-modal/select-instruction-provision-modal.component';
import { InstructionActModalComponent } from '../modals/instruction-act-modal/instruction-act-modal.component';
import { IInstructionAct } from '../interfaces/instruction-act/instruction-act.interface';
import { OtaDetailsComponent } from '../modals/ota-details/ota-details.component';
import { RemitFullTextModalComponent } from '../modals/remit-full-text-modal/remit-full-text-modal.component';
import { UserAccessesGsisComponent } from '../modals/user-accesses-gsis/user-accesses-gsis.component';
import { LogDetailsByIdComponent } from '../modals/log-details-by-id/log-details-by-id.component';
import { MitosFullTextModalComponent } from '../modals/mitos-full-text-modal/mitos-full-text-modal.component';
import { IMitos } from '../interfaces/mitos/mitos.interface';

@Injectable({
  providedIn: 'root',
})
export class ModalService {
  modalService = inject(NgbModal);

  showOrganizationDetails(organizationCode: string) {
    const modalRef = this.modalService.open(OrganizationDetailsComponent, {
      fullscreen: 'lg',
      size: 'xl',
      centered: true,
    });
    modalRef.componentInstance.organizationCode = organizationCode;
    modalRef.componentInstance.modalRef = modalRef;
  }

  showOrganizationUnitDetails(organizationUnitCode: string) {
    const modalRef = this.modalService.open(OrganizationUnitDetailsComponent, {
      size: 'xl',
      centered: true,
    });
    modalRef.componentInstance.organizationalUnitCode = organizationUnitCode;
    modalRef.componentInstance.modalRef = modalRef;
  }

  showOrganizationTree(organizationCode: string) {
    const modalRef = this.modalService.open(OrganizationTreeModalComponent, {
      size: 'xl',
      centered: true,
    });
    modalRef.componentInstance.organizationCode = organizationCode;
    modalRef.componentInstance.modalRef = modalRef;
  }

  uploadFile() {
    const modalRef = this.modalService.open(FileUploadComponent, {
      size: 'xl',
      centered: true,
    });
    modalRef.componentInstance.modalRef = modalRef;
  }

  foreasEdit(foreas_id: string) {
    const modalRef = this.modalService.open(ForeasEditComponent, {
      size: 'xl',
      centered: true,
      backdrop: 'static',
    });
    modalRef.componentInstance.foreas_id = foreas_id;
    modalRef.componentInstance.modalRef = modalRef;
  }

  monadaEdit(monada_id: string) {
    const modalRef = this.modalService.open(MonadaEditComponent, {
      size: 'xl',
      centered: true,
      backdrop: 'static',
    });
    modalRef.componentInstance.monada_id = monada_id;
    modalRef.componentInstance.modalRef = modalRef;
  }

  showBackendError(message: string) {
    const modalRef = this.modalService.open(BackendErrorComponent, {
      size: 'md',
      centered: true,
    });
    modalRef.componentInstance.message = message;
    modalRef.componentInstance.modalRef = modalRef;
  }

  showInstructionProvision(instructionProvision: IInstructionProvision) {
    const modalRef = this.modalService.open(ShowInstructionProvisionComponent, {
      size: 'xl',
      centered: true,
    });
    modalRef.componentInstance.instructionProvision = instructionProvision;
    modalRef.componentInstance.modalRef = modalRef;
  }

  showLegalProvision(legalProvision: ILegalProvision) {
    const modalRef = this.modalService.open(ShowLegalProvisionComponent, {
      size: 'xl',
      centered: true,
    });
    modalRef.componentInstance.legalProvision = legalProvision;
    modalRef.componentInstance.modalRef = modalRef;
  }

  newRemit(organizationalUnit: { preferredLabel: string; code: string }) {
    const modalRef = this.modalService.open(RemitModalComponent, {
      size: 'xl',
      centered: true,
      backdrop: 'static',
    });
    modalRef.componentInstance.modalRef = modalRef;
    modalRef.componentInstance.organizationalUnit = organizationalUnit;
  }

  editRemit(organizationalUnit: { preferredLabel: string; code: string }, remit: IRemit) {
    const modalRef = this.modalService.open(RemitModalComponent, {
      size: 'xl',
      centered: true,
      backdrop: 'static',
    });
    modalRef.componentInstance.modalRef = modalRef;
    modalRef.componentInstance.organizationalUnit = organizationalUnit;
    modalRef.componentInstance.remit = remit;
  }

  showFullRemitText(data: { text: string; searchTerm: string }) {
    const modalRef = this.modalService.open(RemitFullTextModalComponent, { 
      size: 'lg',
      centered: true,
      backdrop: 'static', 
  });
    modalRef.componentInstance.modalRef = modalRef;
    modalRef.componentInstance.init(data);
  }

  newInstructionProvision() {
    const modalRef = this.modalService.open(InstructionProvisionModalComponent, {
      size: 'xl',
      centered: true,
      backdrop: 'static',
    });
    modalRef.componentInstance.modalRef = modalRef;

    return modalRef.dismissed.pipe(take(1)) as Observable<{
      instructionProvision: IInstructionProvision;
    }>;
  }

  newLegalProvision() {
    const modalRef = this.modalService.open(LegalProvisionModalComponent, {
      size: 'xl',
      centered: true,
      backdrop: 'static',
    });
    modalRef.componentInstance.modalRef = modalRef;

    return modalRef.dismissed.pipe(take(1)) as Observable<{
      legalProvision: ILegalProvision;
    }>;
  }

  editInstructionProvision(instructionProvision: IInstructionProvision) {
    const modalRef = this.modalService.open(InstructionProvisionModalComponent, {
      size: 'xl',
      centered: true,
      backdrop: 'static',
    });
    modalRef.componentInstance.modalRef = modalRef;
    modalRef.componentInstance.instructionProvision = instructionProvision;

    return modalRef.dismissed.pipe(take(1)) as Observable<{
      instructionProvision: IInstructionProvision;
    }>;
  }

  editLegalProvision(legalProvision: ILegalProvision) {
    const modalRef = this.modalService.open(LegalProvisionModalComponent, {
      size: 'xl',
      centered: true,
      backdrop: 'static',
    });
    modalRef.componentInstance.modalRef = modalRef;
    modalRef.componentInstance.legalProvision = legalProvision;

    return modalRef.dismissed.pipe(take(1)) as Observable<{
      legalProvision: ILegalProvision;
    }>;
  }

  newInstructionAct() {
    const modalRef = this.modalService.open(InstructionActModalComponent, {
      size: 'xl',
      centered: true,
      backdrop: 'static',
    });
    modalRef.componentInstance.modalRef = modalRef;
    return modalRef.dismissed.pipe(take(1)) as Observable<boolean>;
  }

  newLegalAct() {
    const modalRef = this.modalService.open(LegalActModalComponent, {
      size: 'xl',
      centered: true,
      backdrop: 'static',
    });
    modalRef.componentInstance.modalRef = modalRef;
    return modalRef.dismissed.pipe(take(1)) as Observable<boolean>;
  }

  editInstructionAct(instructionAct: IInstructionAct) {
    const modalRef = this.modalService.open(InstructionActModalComponent, {
      size: 'xl',
      centered: true,
      backdrop: 'static',
    });
    modalRef.componentInstance.modalRef = modalRef;
    modalRef.componentInstance.instructionAct = instructionAct;
    return modalRef.dismissed.pipe(take(1)) as Observable<boolean>;
  }

  editLegalAct(legalAct: ILegalAct) {
    const modalRef = this.modalService.open(LegalActModalComponent, {
      size: 'xl',
      centered: true,
      backdrop: 'static',
    });
    modalRef.componentInstance.modalRef = modalRef;
    modalRef.componentInstance.legalAct = legalAct;
    return modalRef.dismissed.pipe(take(1)) as Observable<boolean>;
  }

  selectOrganization() {
    const modalRef = this.modalService.open(SelectOrganizationModalComponent, {
      size: 'xl',
      centered: true,
    });
    modalRef.componentInstance.modalRef = modalRef;
    return modalRef.dismissed.pipe(take(1)) as Observable<string>;
  }

  selectInstructionAct() {
    const modalRef = this.modalService.open(SelectInstructionActionModalComponent, {
      fullscreen: 'lg',
      size: 'xl',
      centered: true,
    });
    modalRef.componentInstance.modalRef = modalRef;
    return modalRef.dismissed.pipe(take(1)) as Observable<string>;
  }

  selectInstructionProvision() {
    const modalRef = this.modalService.open(SelectInstructionProvisionModalComponent, {
      fullscreen: 'lg',
      size: 'xl',
      centered: true,
    });
    modalRef.componentInstance.modalRef = modalRef;
    return modalRef.dismissed.pipe(take(1)) as Observable<IInstructionProvision[]>;
  }

  selectLegalAct() {
    const modalRef = this.modalService.open(SelectLegalActionModalComponent, {
      fullscreen: 'lg',
      size: 'xl',
      centered: true,
    });
    modalRef.componentInstance.modalRef = modalRef;
    return modalRef.dismissed.pipe(take(1)) as Observable<string>;
  }

  selectLegalProvision() {
    const modalRef = this.modalService.open(SelectLegalProvisionModalComponent, {
      fullscreen: 'lg',
      size: 'xl',
      centered: true,
    });
    modalRef.componentInstance.modalRef = modalRef;
    return modalRef.dismissed.pipe(take(1)) as Observable<ILegalProvision[]>;
  }

  showPdfViewer(pdfURL: HTMLAnchorElement) {
    const modalRef = this.modalService.open(PdfViewerComponent, {
      size: 'xl',
      centered: true,
    });
    modalRef.componentInstance.pdfURL = pdfURL;
    modalRef.componentInstance.modalRef = modalRef;
  }

  userAccesses(user: IUser) {
    const modalRef = this.modalService.open(UserAccessesComponent, {
      size: 'xl',
      centered: true,
    });
    modalRef.componentInstance.user = user;
    modalRef.componentInstance.modalRef = modalRef;
    return modalRef.dismissed.pipe(take(1)) as Observable<boolean>;
  }

  userAccessesGSIS(user: IUser) {
    const modalRef = this.modalService.open(UserAccessesGsisComponent, {
      size: 'xl',
      centered: true,
    });
    modalRef.componentInstance.user = user;
    modalRef.componentInstance.modalRef = modalRef;
    return modalRef.dismissed.pipe(take(1)) as Observable<boolean>;
  }

  getUserConsent(prompt: string) {
    const modalRef = this.modalService.open(YesNoComponent, {
      size: 'lg',
      centered: true,
      backdrop: 'static',
    });
    modalRef.componentInstance.modalRef = modalRef;
    modalRef.componentInstance.prompt = prompt;
    return modalRef.dismissed.pipe(take(1)) as Observable<boolean>;
  }

  showRemitDetails(data: { organizationCode: string; remitId: string }) {
    const modalRef = this.modalService.open(RemitDetailsComponent, {
      size: 'xl',
      centered: true,
    });
    modalRef.componentInstance.data = data;
    modalRef.componentInstance.modalRef = modalRef;
  }

  showChangeDetails(code) {
    const modalRef = this.modalService.open(LogDetailsComponent, {
      size: 'xl',
      centered: true,
    });
    modalRef.componentInstance.code = code;
    modalRef.componentInstance.modalRef = modalRef;
  }

  showChangeDetailsById(id: string) {
    const modalRef = this.modalService.open(LogDetailsByIdComponent, {
      size: 'xl',
      centered: true,
    });
    modalRef.componentInstance.id = id;
    modalRef.componentInstance.modalRef = modalRef;
  }

  showHelpboxAnswer(id: string) {
    const modalRef = this.modalService.open(HelpboxAnswerComponent, {
      size: 'xl',
      centered: true,
    });
    modalRef.componentInstance.helpboxId = id;
    modalRef.componentInstance.modalRef = modalRef;
  }

  showFaqAnswer(data: any) {
    const modalRef = this.modalService.open(FaqAnswerComponent, {
      size: 'xl',
      centered: true,
    });
    modalRef.componentInstance.data = data;
    modalRef.componentInstance.modalRef = modalRef;
  }

  generalInfoModal(data: IGeneralInfo) {
    const modalRef = this.modalService.open(GeneralInfoModalComponent, {
      size: 'xl',
      centered: true,
    });
    modalRef.componentInstance.data = data;
    modalRef.componentInstance.modalRef = modalRef;
  }

  showOrganizationUnitsByOrganizationCode(code: string) {
    const modalRef = this.modalService.open(OrganizationUnitsByOrganizationCodeComponent, {
      size: 'xl',
      centered: true,
    });
    modalRef.componentInstance.code = code;
    modalRef.componentInstance.modalRef = modalRef;
    return modalRef.dismissed.pipe(take(1)) as Observable<IOrganizationUnit>;
  }

  addFaciltySpace(facility: IFacility) {
    const modalRef = this.modalService.open(FaciltySpaceComponent, {
      size: 'xl',
      centered: true,
    });
    modalRef.componentInstance.facility = facility;
    modalRef.componentInstance.modalRef = modalRef;
    return modalRef.dismissed.pipe(take(1)) as Observable<ISpace>;
  }

  modifyFaciltySpace(space: ISpace, readOnly: boolean) {
    const modalRef = this.modalService.open(FaciltySpaceComponent, {
      size: 'xl',
      centered: true,
    });
    modalRef.componentInstance.space = space;
    modalRef.componentInstance.readOnly = readOnly;
    modalRef.componentInstance.modalRef = modalRef;
    return modalRef.dismissed.pipe(take(1)) as Observable<ISpace>;
  }

  // Resources modals
  showResourcesDetails(code: string) {
    const modalRef = this.modalService.open(ShowResourcesDetailsComponent, {
      size: 'xl',
      centered: true,
    });
    modalRef.componentInstance.code = code;
    modalRef.componentInstance.modalRef = modalRef;
    // return modalRef.dismissed.pipe(take(1)) as Observable<IOrganizationUnit>;
  }

  showResourcesSpaceDetails(code: string) {
    const modalRef = this.modalService.open(ShowResourcesDetailsSpaceComponent, {
      size: 'xl',
      centered: true,
    });
    modalRef.componentInstance.code = code;
    modalRef.componentInstance.modalRef = modalRef;
  }

  showResourcesEquipemntDetails(code: string) {
    const modalRef = this.modalService.open(ShowResourcesDetailsEquipmentComponent, {
      size: 'xl',
      centered: true,
    });
    modalRef.componentInstance.code = code;
    modalRef.componentInstance.modalRef = modalRef;
  }

  otaEdit(data: IOta, updateMode: boolean) {
    const modalRef = this.modalService.open(OtaEditComponent, {
      size: 'xl',
      centered: true,
    });
    modalRef.componentInstance.data = data;
    modalRef.componentInstance.updateMode = updateMode;
    modalRef.componentInstance.modalRef = modalRef;
    return modalRef.dismissed.pipe(take(1)) as Observable<boolean>;
  }

  showOtaDetails(data: IOta ) {
    const modalRef = this.modalService.open(OtaDetailsComponent, {
      size: 'xl',
      centered: true,
    });
    modalRef.componentInstance.data = data;
    modalRef.componentInstance.modalRef = modalRef;
  }  

  // Mitos
  showFullMitosText(data: { mitos: IMitos }) {
    const modalRef = this.modalService.open(MitosFullTextModalComponent, { 
      size: 'lg',
      centered: true,
      backdrop: 'static', 
  });
    modalRef.componentInstance.modalRef = modalRef;
    modalRef.componentInstance.init(data);
  }
}

