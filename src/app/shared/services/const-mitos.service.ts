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
  };

  autoSizeStrategy:
    | SizeColumnsToFitGridStrategy
    | SizeColumnsToFitProvidedWidthStrategy
    | SizeColumnsToContentStrategy = { type: 'fitCellContents' };


  MITOS_COL_DEFS: ColDef[] = [
    { 
      field: 'org_owner.name', 
      headerName: 'Φορέας', 
      wrapText: true,
      autoHeight: true, 
      flex: 1, 
    },
    { 
      field: 'provision_org_owner_directory.name', 
      headerName: 'Μονάδα',
      valueGetter: (params) => {
        if (!params.data) return '';
        return params.data.provision_org_owner_directory.map((s: { name: string }) => s.name).join(', ');
      },  
      flex: 1,
      wrapText: true,
      autoHeight: true, 
    },
    {
      field: "official_title", 
      headerName: "Επίσημος Τίτλος",
      wrapText: true,
      autoHeight: true,  
      flex: 1
    },
    // { 
    //   field: 'alternative_titles', 
    //   headerName: 'Εναλλακτικοί Τίτλοι', 
    //   flex: 1,
    //   valueGetter: (params) => {
    //     if (!params.data) return '';
    //     return params.data.alternative_titles.join(', ');
    //   }, 
    //   wrapText: true,
    //   autoHeight: true,
    // },
    // { 
    //   field: 'description', 
    //   headerName: 'Περιγραφή', 
    //   flex: 1,
    //   cellRenderer: HtmlCellRenderer,
    //   autoHeight: true,
    // },
    { 
      field: 'application_type', 
      headerName: 'Είδος Αίτησης', 
      wrapText: true,
      autoHeight: true, 
      flex: 1, 
    },
    // { 
    //   field: 'application_submission_type', 
    //   headerName: 'Κατάθεση από (αίτηση)', 
    //   flex: 1,
    //   valueGetter: (params) => {
    //     if (!params.data) return '';
    //     return params.data.application_submission_type.join(', ');
    //   },
    //   wrapText: true,
    //   autoHeight: true,
    // }      
  ];
}
