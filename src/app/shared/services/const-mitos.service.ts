import { Injectable } from '@angular/core';

import {
  ColDef,
  SizeColumnsToContentStrategy,
  SizeColumnsToFitGridStrategy,
  SizeColumnsToFitProvidedWidthStrategy
} from 'ag-grid-community';
import { MitosHTMLCellRendererShowButtonComponent } from '../components/mitos-html-cell-renderer-show-button/mitos-html-cell-renderer-show-button.component';

@Injectable({
  providedIn: 'root'
})
export class ConstMitosService {

  defaultColDef = {
    resizable: true,
    filter: true,
    sortable: true,
    floatingFilter: true,
    wrapHeaderText: true,
    autoHeaderHeight: true,
    wrapText: true,
  };

  autoSizeStrategy:
    | SizeColumnsToFitGridStrategy
    | SizeColumnsToFitProvidedWidthStrategy
    | SizeColumnsToContentStrategy = { type: 'fitCellContents' };


  MITOS_COL_DEFS: ColDef[] = [
    {
      field: "service_id", 
      headerName: "Κωδικός Διαδικασίας",
      flex: 0.5
    },
    {
      field: "official_title", 
      headerName: "Επίσημος Τίτλος Διαδικασίας",
      flex: 1
    },
     { 
      field: 'description', 
      headerName: 'Περιγραφή Διαδικασίας', 
      flex: 2,
    },
    { 
      field: 'org_owner.name', 
      headerName: 'Φορέας Διαδικασίας', 
      flex: 1, 
    },
    { 
      field: 'provision_org_owner_directory', 
      headerName: 'Μονάδες Διαδικασίας',
      valueGetter: (params) => {
        if (!params.data) return '';
        return params.data.provision_org_owner_directory.map((org: { title: { el: string } }) => org.title.el).join(', ');
      },  
      flex: 1,
    }, 
    {
      field: 'description',
      headerName: '',
      flex: 0.5,
      cellRenderer: MitosHTMLCellRendererShowButtonComponent,
      cellStyle: { 'white-space': 'normal', 'display': 'flex', 'justify-content': 'center', 'align-items': 'center' },
      filter: false,
      sortable: false,
    },       
  ];
}
