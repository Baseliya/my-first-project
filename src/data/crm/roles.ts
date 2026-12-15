import type { Role } from './types';

export type Perm = 'registry' | 'amounts' | 'receipts' | 'confirm' | 'editFees' | 'export' | 'comment' | 'audit' | 'users' | 'ownOnly';

export const ROLE_LABEL: Record<Role, string> = {
  parent: 'Батьки / законні представники', director: 'Директор', chief: 'Головний бухгалтер',
  accountant: 'Уповноважений працівник бухгалтерії', deputy: 'Заступник директора', admin: 'Адміністратор системи', teacher: 'Викладач',
};

/** Матриця прав (демо). Реальні права перевіряє СЕРВЕР для кожного запису, не інтерфейс. */
export const PERMS: Record<Role, Perm[]> = {
  parent: ['ownOnly'],
  director: ['registry', 'amounts', 'receipts', 'export', 'audit'],
  chief: ['registry', 'amounts', 'receipts', 'confirm', 'editFees', 'export', 'comment', 'audit'],
  accountant: ['registry', 'amounts', 'receipts', 'confirm', 'export', 'comment'],
  deputy: ['registry', 'amounts'],
  admin: ['users', 'audit'],
  teacher: [],
};
export const can = (role: Role | null, p: Perm) => !!role && PERMS[role].includes(p);

export const PERM_LABEL: [Perm, string][] = [
  ['registry', 'Фінансовий реєстр'], ['amounts', 'Суми та нарахування'], ['receipts', 'Перегляд квитанцій'],
  ['confirm', 'Підтвердження платежів'], ['editFees', 'Зміна розміру плати / реквізитів'], ['export', 'Експорт Excel / PDF'],
  ['comment', 'Службові коментарі'], ['audit', 'Журнал дій'], ['users', 'Керування обліковими записами, резервні копії'],
  ['ownOnly', 'Лише власні діти та платежі'],
];
