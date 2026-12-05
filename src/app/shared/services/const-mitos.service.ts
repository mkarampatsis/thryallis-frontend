import { Injectable } from '@angular/core';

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
  };

  autoSizeStrategy:
    | SizeColumnsToFitGridStrategy
    | SizeColumnsToFitProvidedWidthStrategy
    | SizeColumnsToContentStrategy = { type: 'fitCellContents' };


  MITOS_COL_DEFS: ColDef[] = [
    { field: 'org_owner.name', headerName: 'Φορέας', flex: 1 },
    { field: 'provision_org_owner_directory.name', headerName: 'Μονάδα', flex: 1 },
     {field: "official_title", headerName: "Επίσημος Τίτλος", flex: 1},
    { 
      field: 'alternative_titles', 
      headerName: 'Εναλλακτικοί Τίτλοι', 
      flex: 1,
      valueGetter: (params) => {
        if (!params.data) return '';
        return params.data.join(', ');
      }, 
    },
    { field: 'application_type', headerName: 'Είδος Αίτησης', flex: 1 },
    { 
      field: 'application_submission_type', 
      headerName: 'Κατάθεση από (αίτηση)', 
      flex: 1,
      valueGetter: (params) => {
        if (!params.data) return '';
        return params.data.join(', ');
      },  
    }      
  ];
}
