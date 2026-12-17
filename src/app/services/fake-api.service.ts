import { Injectable } from '@angular/core';
import { Observable, defer, delay, map } from 'rxjs';
import { ApiPort } from './api-port';
import { readBrowserStorage, writeBrowserStorage } from './browser-storage';

const STORAGE_PREFIX = 'shree-demo-api:';
const DEMO_LATENCY_MS = 120;

/** Browser-backed fake REST API. Data is namespaced by resource and survives refreshes. */
@Injectable({ providedIn: 'root' })
export class FakeApiService implements ApiPort {
  list<T extends { id?: string }>(resource: string, seed: T[]): Observable<T[]> {
    return defer(() => {
      const key = this.storageKey(resource);
      const raw = readBrowserStorage(key);
      if (raw === null) {
        const initial = seed.map((item, index) => this.withId(item, resource, index));
        writeBrowserStorage(key, JSON.stringify(initial));
        return [initial as T[]];
      }
      try {
        const parsed = JSON.parse(raw) as T[];
        return [parsed.map((item, index) => this.withId(item, resource, index))];
      } catch {
        const initial = seed.map((item, index) => this.withId(item, resource, index));
        writeBrowserStorage(key, JSON.stringify(initial));
        return [initial as T[]];
      }
    }).pipe(delay(DEMO_LATENCY_MS));
  }

  create<T extends { id?: string }>(resource: string, record: T): Observable<T> {
    return this.readStored<T>(resource).pipe(
      map(records => {
        const created = { ...record, id: record.id || this.newId() } as T;
        records.unshift(created);
        this.write(resource, records);
        return created;
      }),
      delay(DEMO_LATENCY_MS)
    );
  }

  update<T extends { id?: string }>(resource: string, id: string, changes: Partial<T>): Observable<T> {
    return this.readStored<T>(resource).pipe(
      map(records => {
        const index = records.findIndex(record => record.id === id);
        if (index < 0) throw new Error(`Record ${id} was not found in ${resource}.`);
        records[index] = { ...records[index], ...changes, id };
        this.write(resource, records);
        return records[index];
      }),
      delay(DEMO_LATENCY_MS)
    );
  }

  delete<T extends { id?: string }>(resource: string, id: string): Observable<void> {
    return this.readStored<T>(resource).pipe(
      map(records => {
        const next = records.filter(record => record.id !== id);
        if (next.length === records.length) throw new Error(`Record ${id} was not found in ${resource}.`);
        this.write(resource, next);
      }),
      delay(DEMO_LATENCY_MS)
    );
  }

  private readStored<T extends { id?: string }>(resource: string): Observable<T[]> {
    return this.list<T>(resource, []);
  }

  private storageKey(resource: string): string { return `${STORAGE_PREFIX}${resource}`; }

  private write<T>(resource: string, records: T[]): void {
    writeBrowserStorage(this.storageKey(resource), JSON.stringify(records));
  }

  private withId<T extends { id?: string }>(record: T, resource: string, index: number): T {
    return record.id ? record : { ...record, id: `${resource}-${index + 1}` };
  }

  private newId(): string {
    return globalThis.crypto?.randomUUID?.() ?? `demo-${Date.now()}-${Math.random().toString(36).slice(2, 9)}`;
  }
}
