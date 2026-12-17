import { InjectionToken } from '@angular/core';
import { Observable } from 'rxjs';

/** Replace the fake provider with an SAP/Spartacus adapter without changing pages. */
export interface ApiPort {
  list<T extends { id?: string }>(resource: string, seed: T[]): Observable<T[]>;
  create<T extends { id?: string }>(resource: string, record: T): Observable<T>;
  update<T extends { id?: string }>(resource: string, id: string, changes: Partial<T>): Observable<T>;
  delete<T extends { id?: string }>(resource: string, id: string): Observable<void>;
}

export const API_PORT = new InjectionToken<ApiPort>('API_PORT');
