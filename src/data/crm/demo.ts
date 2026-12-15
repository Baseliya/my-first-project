import type { Guardian, Payment, Student } from './types';

/** УМОВНІ ДЕМОНСТРАЦІЙНІ ДАНІ. Жодних реальних осіб, сум чи реквізитів. */
export const DEMO_FEE = 500; // умовна сума, не є розміром реальної плати
export const DEMO_REQUISITES = [
  ['Отримувач', 'Умовний отримувач (демо)'],
  ['IBAN', 'UA00 0000 0000 0000 0000 0000 00000'],
  ['Код отримувача', '00000000'],
  ['Призначення платежу', 'Батьківська плата, [ID учня], [місяць] (демо)'],
];
export const CURRENT_ACADEMIC_YEAR = '2026–2027';
export const ACADEMIC_YEARS = ['2026–2027', '2025–2026'];

const s = (n: number, directionId: Student['directionId'], grade: number, teacher: string, accountId: string, extra: Partial<Student> = {}): Student => ({
  id: `ART16-2026-${String(n).padStart(4, '0')}`, surname: 'Демонстраційний', name: `Учень-${String(n).padStart(2, '0')}`, patronymic: 'Умовович',
  directionId, grade, teacher, academicYear: CURRENT_ACADEMIC_YEAR, fee: DEMO_FEE, adjustments: [], accountId, ...extra,
});

export const students: Student[] = [
  s(1, 'piano', 2, 'Викладач-1', 'acc-a'),
  s(2, 'voice', 4, 'Викладач-2', 'acc-a'),
  s(3, 'guitar', 3, 'Викладач-3', 'acc-b'),
  s(4, 'accordion', 5, 'Викладач-4', 'acc-c'),
  s(5, 'ukulele', 1, 'Викладач-3', 'acc-d', { benefit: { kind: 'partial', percent: 50, from: '2026-09', to: '2027-05', note: 'Умовна пільга 50% (демо)' } }),
  s(6, 'visual', 2, 'Викладач-5', 'acc-e', { benefit: { kind: 'full', percent: 100, from: '2026-09', to: '2027-05', note: 'Умовне звільнення (демо)' } }),
  s(7, 'piano', 6, 'Викладач-1', 'acc-f', { adjustments: [{ month: '2026-11', amount: -100, reason: 'Умовний перерахунок за пропущені заняття (демо)' }] }),
  s(8, 'voice', 3, 'Викладач-2', 'acc-g'),
  s(9, 'visual', 4, 'Викладач-5', 'acc-h'),
  s(10, 'guitar', 7, 'Викладач-3', 'acc-i'),
];

export const guardians: Guardian[] = [
  { accountId: 'acc-a', displayName: 'Демо-батьки А (двоє дітей)', studentIds: [students[0].id, students[1].id] },
  { accountId: 'acc-b', displayName: 'Демо-батьки Б', studentIds: [students[2].id] },
];

const r = (name: string, hash: string, type = 'application/pdf') => ({ name, type, size: 180_000, hash });
const p = (n: number, studentId: string, date: string, amount: number, months: string[], status: Payment['status'], hash: string, extra: Partial<Payment> = {}): Payment => ({
  id: `pay-${n}`, studentId, date, amount, months, status, submittedAt: `${date}T10:00`, receipt: r(`kvytantsiia-${n}.pdf`, hash), ...extra,
});
const [s1, s2, s3, s4, s5, , s7, s8, s9] = students.map((x) => x.id);

export const initialPayments: Payment[] = [
  p(1, s1, '2026-09-05', 500, ['2026-09'], 'confirmed', 'h1', { confirmedBy: 'accountant' }),
  p(2, s1, '2026-10-04', 1000, ['2026-10', '2026-11'], 'confirmed', 'h2', { confirmedBy: 'accountant' }),
  p(3, s1, '2026-12-02', 500, ['2026-12'], 'received', 'h3'),
  p(4, s2, '2026-09-06', 500, ['2026-09'], 'confirmed', 'h4', { confirmedBy: 'accountant' }),
  p(5, s2, '2026-10-06', 300, ['2026-10'], 'confirmed', 'h5', { confirmedBy: 'accountant' }),          // часткова
  p(6, s2, '2026-11-07', 500, ['2026-11'], 'needs_clarification', 'h6', { staffComment: 'Не видно призначення платежу. Надішліть, будь ласка, чіткіше фото (демо).' }),
  p(7, s3, '2026-09-08', 600, ['2026-09'], 'confirmed', 'h7', { confirmedBy: 'chief' }),                // переплата
  p(8, s3, '2026-10-09', 500, ['2026-10'], 'pending', 'h8'),
  p(9, s3, '2026-10-09', 500, ['2026-10'], 'received', 'h8'),                                           // дублікат
  p(10, s4, '2026-09-10', 500, ['2026-09'], 'rejected', 'h10', { staffComment: 'Кошти за цим платежем не знайдено (демо).' }),
  p(11, s5, '2026-09-05', 250, ['2026-09'], 'confirmed', 'h11', { confirmedBy: 'accountant' }),         // пільгова
  p(12, s5, '2026-10-05', 250, ['2026-10'], 'confirmed', 'h12', { confirmedBy: 'accountant' }),
  p(13, s7, '2026-09-11', 500, ['2026-09'], 'confirmed', 'h13', { confirmedBy: 'accountant' }),
  p(14, s7, '2026-11-12', 400, ['2026-11'], 'confirmed', 'h14', { confirmedBy: 'accountant' }),         // після перерахунку
  p(15, s8, '2026-12-01', 500, ['2026-12'], 'pending', 'h15'),
  p(16, s9, '2026-09-03', 500, ['2026-09'], 'confirmed', 'h16', { confirmedBy: 'accountant' }),
];
