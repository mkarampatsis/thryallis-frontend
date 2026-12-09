import { CommonModule, NgIf } from '@angular/common';
import { Component, inject } from '@angular/core';
import { AgGridAngular, ICellRendererAngularComp } from 'ag-grid-angular';
import { ColDef, GridApi, GridReadyEvent, IDatasource, IGetRowsParams } from 'ag-grid-community';
import { firstValueFrom } from 'rxjs';
import { Subject } from 'rxjs/internal/Subject';
import { IMitos } from 'src/app/shared/interfaces/mitos/mitos.interface';
import { IOrganizationList } from 'src/app/shared/interfaces/organization/organization-list.interface';
import { GridLoadingOverlayComponent } from 'src/app/shared/modals/grid-loading-overlay/grid-loading-overlay.component';
import { ConstMitosService } from 'src/app/shared/services/const-mitos.service';
import { MitosService } from 'src/app/shared/services/mitos.service';
import { ActivatedRoute } from '@angular/router';
import { OnDestroy } from '@angular/core';
import { Subscription } from 'rxjs';


@Component({
  selector: 'app-mitos',
  standalone: true,
  imports: [CommonModule, AgGridAngular, GridLoadingOverlayComponent],
  templateUrl: './mitos.component.html',
  styleUrl: './mitos.component.css',
})
export class MitosComponent implements OnDestroy {
  mitosService = inject(MitosService);
  constMitosService = inject(ConstMitosService);
  private route = inject(ActivatedRoute);
  private queryParamsSub?: Subscription;

  defaultColDef = this.constMitosService.defaultColDef;
  colDefs: ColDef[] = this.constMitosService.MITOS_COL_DEFS;
  autoSizeStrategy = this.constMitosService.autoSizeStrategy;

  loadingOverlayComponent = GridLoadingOverlayComponent;
  loadingOverlayComponentParams = { loadingMessage: 'Αναζήτηση διαδικασιών...' };

  gridApi!: GridApi<IMitos[]>;
  private filterChange$ = new Subject<void>();
  private sortChange$ = new Subject<void>();

  onGridReady(params: GridReadyEvent<IMitos[]>): void {
    this.gridApi = params.api;

    this.restoreGridState();

    this.queryParamsSub = this.route.queryParamMap.subscribe(params => {
      const column = params.get('filterColumn');
      const value = params.get('filterValue');

      if (column && value !== null) {
        this.applyRouteFilter(column, value);
      }
    });

    const datasource: IDatasource = {
      getRows: async (p: IGetRowsParams) => {
        this.gridApi.showLoadingOverlay();

        const page = p.startRow / 50 + 1;
        const pageSize = 50;

        try {
          const response = await firstValueFrom(
            this.mitosService.getAllMitosPagination(page, pageSize, p.filterModel, p.sortModel),
          );
          const transformedRows = response.rows.map((org: IMitos) => ({
            ...org,
          }));

          this.gridApi.hideOverlay();
          
          p.successCallback(transformedRows, response.total);
        } catch (err) {
          console.error('Error fetching data:', err);
          this.gridApi.showNoRowsOverlay();
          p.failCallback();
        }
      },
    };

    this.gridApi.setGridOption('datasource', datasource);
  }

  onCellClicked(event: any): void {
    // if (event.colDef.field == "preferredLabel") {
    //   this.modalService.showOrganizationDetails(event.data.code);
    // } else if (event.colDef.field == "subOrganizationOf.preferredLabel") {
    //   this.modalService.showOrganizationDetails(event.data.subOrganizationOf.code);
    // } 
    console.log(event);
    const url = `https://id.mitos.gov.gr/${event.data.service_id}`;
    window.open(url, '_blank', 'noopener,noreferrer');
  }

  onFilterChanged() {
    this.filterChange$.next();
  }

  onSortChanged() {
    this.sortChange$.next();
  }

  onColumnStateChanged() {
    this.saveGridState();
  }

  private saveGridState() {
    if (!this.gridApi) return;

    const filterModel = this.gridApi.getFilterModel();
    const columnState = this.gridApi.getColumnState();
    const sortModel = (this.gridApi as any).getSortModel?.();

    const state = {
      filterModel,
      columnState,
      sortModel,
    };

    localStorage.setItem('orgGridState', JSON.stringify(state));
  }

  private restoreGridState() {
    const savedState = localStorage.getItem('orgGridState');
    if (!savedState) return;

    try {
      const { filterModel, columnState, sortModel } = JSON.parse(savedState);

      setTimeout(() => {
        if (this.gridApi) {
          if (filterModel) this.gridApi.setFilterModel(filterModel);
          if (columnState) this.gridApi.applyColumnState({ state: columnState, applyOrder: true });

          (this.gridApi as any).setSortModel?.(sortModel);

          this.gridApi.refreshInfiniteCache?.(); // if using infinite model
          this.gridApi.refreshServerSide?.({ purge: true });
        }
      }, 200);
    } catch (err) {
      console.error('Failed to restore grid state:', err);
    }
  }

  resetGridState() {
    localStorage.removeItem('orgGridState');

    if (this.gridApi) {
      this.gridApi.setFilterModel(null);
      (this.gridApi as any).setSortModel?.(null);
      this.gridApi.applyColumnState({ state: [], applyOrder: true });

      this.gridApi.refreshInfiniteCache?.();
      this.gridApi.refreshServerSide?.({ purge: true });
    }
  }
 
  private applyRouteFilter(column: string, value: string): void {
    // Use the AG Grid column IDs (colId/field) defined in MITOS_COL_DEFS.
    const allowedColumns = ['org_owner.name', 'provision_org_directory'];

    if (!allowedColumns.includes(column)) {
      return;
    }

    this.gridApi.setFilterModel({
      [column]: {
        filterType: 'text',
        type: 'contains',
        filter: value,
      },
    });

    // The filter model change should trigger a new request for the datasource.
    this.gridApi.onFilterChanged();
  }
  
  ngOnDestroy(): void {
    this.queryParamsSub?.unsubscribe();
  }
}

@Component({
  selector: 'app-html-cell-renderer',
  standalone: true,
  imports: [NgIf],
  template: `
    <div
      [innerHTML]="shortText"
      *ngIf="!showFullText"></div>
    <div
      [innerHTML]="params.value"
      *ngIf="showFullText"></div>
    <button
      class="btn btn-info btn-sm mb-2"
      *ngIf="isLongText"
      (click)="toggleText()">
      {{ showFullText ? 'Σύμπτυξη' : 'Περισσότερα' }}
    </button>
  `,
})
export class HtmlCellRenderer implements ICellRendererAngularComp {
  params: any;
  showFullText = false;
  shortText = '';
  isLongText = false;

  agInit(params: any): void {
    this.params = params;
    const value = params.value ?? '';
    if (typeof value === 'string' && value.length > 500) {
      this.shortText = this.params.value.substr(0, 500);
      this.isLongText = true;
      // console.log("1 T>>>",this.shortText, this.isLongText)
    } else {
      this.shortText = this.params.value;
      // console.log("1 F>>>",this.shortText, this.isLongText)
    }
  }

  refresh(params: any): boolean {
    this.params = params;
    const value = params.value ?? '';
    if (typeof value === 'string' && value.length > 500) {
      this.shortText = this.params.value.substr(0, 500);
      this.isLongText = true;
    } else {
      this.shortText = this.params.value;
    }
    this.showFullText = false; // Reset the text display state
    return true;
  }

  toggleText(): void {
    this.showFullText = !this.showFullText;
  }
}
