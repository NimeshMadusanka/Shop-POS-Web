export type OutletId = 'AHANGAMA' | 'HIRIKETIYA' | 'ARUGAM_BAY';
export type OpenOutletId = 'AHANGAMA' | 'HIRIKETIYA';
export type OutletScope = OutletId | 'combined';

// Open branches for sales, stock, and day-to-day work.
export const OUTLETS: OpenOutletId[] = ['AHANGAMA', 'HIRIKETIYA'];

// Closed for operations, still available on reports.
export const CLOSED_OUTLETS: OutletId[] = ['ARUGAM_BAY'];

export const REPORT_OUTLETS: OutletId[] = [...OUTLETS, ...CLOSED_OUTLETS];

export const DEFAULT_OUTLET: OpenOutletId = 'AHANGAMA';

export const OUTLET_META: Record<OutletId, { code: string; label: string }> = {
  AHANGAMA: { code: 'AHA', label: 'Ahangama' },
  HIRIKETIYA: { code: 'HIRI', label: 'Hiriketiya' },
  ARUGAM_BAY: { code: 'ARU', label: 'Arugam Bay (closed)' },
};

export const isOutletId = (value: unknown): value is OutletId =>
  typeof value === 'string' && REPORT_OUTLETS.includes(value as OutletId);

export const isOpenOutletId = (value: unknown): value is OpenOutletId =>
  typeof value === 'string' && OUTLETS.includes(value as OpenOutletId);

export const isClosedOutletId = (value: unknown): value is OutletId =>
  typeof value === 'string' && CLOSED_OUTLETS.includes(value as OutletId);

export const isReportPath = (pathname: string) =>
  [
    '/dashboard/analytics',
    '/dashboard/sales-report',
    '/dashboard/daily-report',
    '/dashboard/audit-log',
    '/dashboard/cashier/summary',
  ].some((path) => pathname === path || pathname.startsWith(`${path}/`));
