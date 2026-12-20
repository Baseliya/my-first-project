import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { PageHero } from '../components/PageHero';
import { PearlOrb } from '../components/PearlOrb';
import { useGames } from '../lab/GamesContext';
import { GamePlayer } from '../lab/GamePlayer';
import { visibleToStudents } from '../data/games/logic';
import { DIFFICULTY_LABEL, GRADES, SUBJECTS, TYPE_LABEL } from '../data/games/types';
import { pearls } from '../data/pearls';
import { site } from '../data/site';
import { useSeo } from '../hooks/useSeo';

export default function LabGames() {
  const { id } = useParams();
  const { games, earned } = useGames();
  const pub = visibleToStudents(games);
  const g = id ? pub.find((x) => x.id === id) : undefined;
  useSeo(g ? `${g.title} — ART LAB` : 'ART LAB · Ігри', 'Інтерактивні навчальні ігри школи мистецтв: вікторини, музична пам’ять, ритм, кольори.');
  const [grade, setGrade] = useState(''); const [subj, setSubj] = useState(''); const [diff, setDiff] = useState('');
  const list = pub.filter((x) => (!grade || x.grade === grade || x.grade === 'Усі класи') && (!subj || x.subject === subj) && (!diff || String(x.difficulty) === diff));
  const mine = pearls.filter((p) => earned[p.id]);

  if (!site.demoGamesEnabled) return (
    <>
      <PageHero eyebrow="ART LAB" title="Ігри та завдання" lead="Навчальні ігри з’являться тут найближчим часом." />
      <section className="section" style={{ paddingTop: 0 }}><div className="container"><p><Link to="/lab">← До ART LAB</Link></p></div></section>
    </>
  );
  if (id) return (
    <>
      <PageHero eyebrow="ART LAB · ІГРИ" title={g ? g.title : 'Гру не знайдено'} crumbs={[{ to: '/lab', label: 'ART LAB' }, { to: '/lab/games', label: 'Ігри' }, { label: g?.title ?? '—' }]} />
      <section className="section" style={{ paddingTop: 0 }}><div className="container">
        {g ? <GamePlayer game={g} /> : <p>Ця гра недоступна: її приховано, архівовано або ще не опубліковано. <Link to="/lab/games">До списку ігор</Link></p>}
      </div></section>
    </>
  );
  return (
    <>
      <PageHero eyebrow="ART LAB" title="Ігри та завдання" lead="Грай, вчись і збирай «Перлини мистецтва». Це демо: прогрес не зберігається після оновлення сторінки." crumbs={[{ to: '/lab', label: 'ART LAB' }, { label: 'Ігри' }]} />
      <section className="section" style={{ paddingTop: 0 }}><div className="container">
        <div className="filters">
          <label>Клас<select value={grade} onChange={(e) => setGrade(e.target.value)}><option value="">Усі</option>{GRADES.map((x) => <option key={x}>{x}</option>)}</select></label>
          <label>Предмет<select value={subj} onChange={(e) => setSubj(e.target.value)}><option value="">Усі</option>{SUBJECTS.map((x) => <option key={x}>{x}</option>)}</select></label>
          <label>Складність<select value={diff} onChange={(e) => setDiff(e.target.value)}><option value="">Будь-яка</option>{([1, 2, 3] as const).map((d) => <option key={d} value={d}>{DIFFICULTY_LABEL[d]}</option>)}</select></label>
        </div>
        {mine.length > 0 && <div className="tile tile--plum" style={{ marginBottom: 16 }}><span className="eyebrow">Мої перлини (демо)</span><div className="lab-pearls">{mine.map((p) => <PearlOrb key={p.id} pearl={p} size={64} label />)}</div></div>}
        <div className="bento">
          {list.map((x) => (
            <Link key={x.id} to={`/lab/games/${x.id}`} className="tile tile--pearl c-4 m-half lab-card-link">
              <span className="eyebrow">{TYPE_LABEL[x.type]}</span><h3>{x.title}</h3><p>{x.description}</p>
              <p className="muted" style={{ fontSize: '.82rem' }}>{x.subject} · {x.grade} · {DIFFICULTY_LABEL[x.difficulty]}</p>
            </Link>))}
          {list.length === 0 && <p>За цими умовами ігор немає. Спробуйте змінити фільтри.</p>}
        </div>
        <p className="muted" style={{ marginTop: 28, fontSize: '.85rem' }}>Для педагогів: <Link to="/admin">ART ADMIN — керування іграми (демо)</Link>.</p>
      </div></section>
    </>
  );
}
