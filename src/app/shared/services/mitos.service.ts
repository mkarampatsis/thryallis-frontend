import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { IMitos } from '../interfaces/mitos/mitos.interface';
import { HttpClient } from '@angular/common/http';
import { environment } from 'src/environments/environment';

const APIPREFIX_MITOS = `${environment.apiUrl}/mitos`;

@Injectable({
  providedIn: 'root',
})
export class MitosService {
  http = inject(HttpClient);
  
  // From Mitos
  getAllMitosPagination(
    page: number,
    pageSize: number,
    filterModel: any,
    sortModel: any,
  ): Observable<{ rows: IMitos[]; total: number }> {
    const params = {
      page: page,
      pageSize: pageSize,
      filter: JSON.stringify(filterModel),
      sort: JSON.stringify(sortModel),
    };

    const url = `${APIPREFIX_MITOS}/all/pagination`;
    return this.http.get<{ rows: IMitos[]; total: number }>(url, { params });
  }
}
