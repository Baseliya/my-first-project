// ART CRM 16 — типи (ДЕМОНСТРАЦІЙНА модель). У продакшні ці сутності живуть у захищеній БД на сервері.
import type { DirectionId } from '../types';

export type Role = 'parent' | 'director' | 'chief' | 'accountant' | 'deputy' | 'admin' | 'teacher';

/** Статус квитанції (документа), яку надіслали батьки. */
export type ReceiptState = 'received' | 'pending' | 'confirmed' | 'needs_clarification' | 'rejected';

/** Статус оплати за місяць (похідний від нарахування та ПІДТВЕРДЖЕНИХ платежів). */
export type PayStatus =
  | 'no_receipt' | 'received' | 'pending' | 'confirmed' | 'partial' | 'overpaid'
  | 'needs_clarification' | 'not_confirmed' | 'benefit' | 'exempt';

export interface Benefit { kind: 'partial' | 'full'; percent: number; from: string; to: string; note: string }
export interface Adjustment { month: string; amount: number; reason: string } // перерахунок: + додатково, − зменшення

export interface Student {
  id: string;            // унікальний ідентифікатор
  surname: string; name: string; patronymic: string;
  directionId: DirectionId;
  grade: number;
  teacher: string;
  academicYear: string;
  fee: number;           // УМОВНА щомісячна плата (демо)
  benefit?: Benefit;
  adjustments: Adjustment[];
  accountId: string;     // обліковий запис батьків
}

export interface Receipt { name: string; type: string; size: number; hash: string; previewUrl?: string }
export interface Payment {
  id: string; studentId: string;
  date: string;          // дата платежу (вказують батьки)
  amount: number;        // сума (вказують батьки)
  months: string[];      // 'YYYY-MM'
  receipt: Receipt;
  status: ReceiptState;
  submittedAt: string;
  parentNote?: string;
  staffComment?: string; // видно батькам, якщо потрібне уточнення
  confirmedAmount?: number; // фактично підтверджена сума (після звірки)
  confirmedBy?: string;
}
export interface Guardian { accountId: string; displayName: string; studentIds: string[] }
export interface AuditEntry { at: string; role: Role | 'system'; action: string; target: string }
