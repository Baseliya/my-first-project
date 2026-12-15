import type { DirectionId } from './types';

// «Перлини мистецтва» — символічні творчі нагороди (не оцінка здібностей).
export interface Pearl {
  id: string;
  name: string;
  directionId: DirectionId;
  /** Кольори сфери: [світла, основна, темна]. */
  colors: [string, string, string];
  meaning: string;
}

export const pearls: Pearl[] = [
  { id: 'harmony', name: 'Перлина гармонії', directionId: 'piano', colors: ['#EDE8F7', '#A69ABF', '#6E618C'], meaning: 'Для тих, хто чує красу у поєднанні звуків.' },
  { id: 'rhythm', name: 'Перлина ритму', directionId: 'guitar', colors: ['#FBE3EF', '#DFA0BF', '#A8628A'], meaning: 'Для тих, хто відчуває пульс музики.' },
  { id: 'sun', name: 'Сонячна перлина', directionId: 'ukulele', colors: ['#F1F8D2', '#C5DB74', '#8FA640'], meaning: 'Для тих, хто дарує навколо радість і світло.' },
  { id: 'sound', name: 'Перлина звучання', directionId: 'accordion', colors: ['#FFFFFF', '#F6F1EA', '#C9B8A6'], meaning: 'Для тих, кому до душі багатоголосся та виразність.' },
  { id: 'voice', name: 'Перлина голосу', directionId: 'voice', colors: ['#FBE3EF', '#DFA0BF', '#A69ABF'], meaning: 'Для тих, хто хоче заговорити музикою.' },
  { id: 'color', name: 'Перлина кольору', directionId: 'visual', colors: ['#F1F8D2', '#A69ABF', '#DFA0BF'], meaning: 'Для тих, хто бачить світ у барвах і формах.' },
];

export const getPearlByDirection = (id: DirectionId) => pearls.find((p) => p.directionId === id)!;
export const explorerPearl = {
  id: 'explorer' as string, name: 'Перлина дослідника',
  colors: ['#FFFFFF', '#DFA0BF', '#A69ABF'] as [string, string, string],
};

/** Яскраві кольори перлин для великої смуги внизу головної — кольори маскота Арті (фіолет, лайм, помаранч, рожевий). */
export const vividColors: Record<string, [string, string, string]> = {
  harmony: ['#F1DDFF', '#A24FE0', '#5A1C8C'],
  rhythm: ['#FFE3F2', '#F2559F', '#A82A6E'],
  sun: ['#FAFFB8', '#C6E322', '#74920C'],
  sound: ['#FFF0C4', '#FFA31A', '#C25E06'],
  voice: ['#FFDDF6', '#D653D0', '#7B2FA0'],
  color: ['#E9FFA6', '#9B5BF0', '#F5A524'],
};
