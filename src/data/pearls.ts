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
