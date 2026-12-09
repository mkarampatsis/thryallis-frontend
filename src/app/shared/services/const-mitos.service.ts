import { Injectable } from '@angular/core';
import { HtmlCellRenderer, } from 'src/app/components/mitos/mitos.component';

import {
  ColDef,
  SizeColumnsToContentStrategy,
  SizeColumnsToFitGridStrategy,
  SizeColumnsToFitProvidedWidthStrategy
} from 'ag-grid-community';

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
    autoHeight: true, 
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
      flex: 1,
      cellRenderer: HtmlCellRenderer
    },
    { 
      field: 'org_owner.name', 
      headerName: 'Φορέας Διαδικασίας', 
      flex: 1, 
    },
    { 
      field: 'provision_org_owner_directory', 
      headerName: 'Μονάδα Διαδικασίας',
      valueGetter: (params) => {
        if (!params.data) return '';
        return params.data.provision_org_owner_directory.map((org: { title: { el: string } }) => org.title.el).join(', ');
      },  
      flex: 1,
    },        
  ];
}
