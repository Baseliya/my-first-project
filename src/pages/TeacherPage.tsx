import { useParams } from 'react-router-dom';
import { PageHero } from '../components/PageHero';
import { Photo } from '../components/Photo';
import { DemoNotice } from '../components/DemoNotice';
import { directions } from '../data/directions';
import { teachers } from '../data/teachers';
import { useSeo } from '../hooks/useSeo';
import NotFound from './NotFound';

export default function TeacherPage() {
  const { slug } = useParams();
  const t = teachers.find((x) => x.slug === slug);
  useSeo(t ? `${t.name} — викладач` : 'Викладача не знайдено');
  if (!t) return <NotFound />;
  return (
    <>
      <PageHero eyebrow="Педагогічна команда" title={t.name} lead={t.position} crumbs={[{ to: '/about', label: 'Про школу' }, { label: t.name }]} />
      <section className="section" style={{ paddingTop: 0 }}>
        <div className="container cols cols--side">
          <div className="prose">
            {t.isTemplate && <DemoNotice>Це шаблон персональної сторінки викладача. Не містить реальних даних: біографії, категорії та нагороди додаються лише з підтверджених джерел.</DemoNotice>}
            <h2>Про викладача</h2><p>{t.bio}</p>
            <h2>Напрями</h2>
            <p>{t.directionIds.length ? t.directionIds.map((id) => directions.find((d) => d.id === id)!.title).join(', ') : 'Напрями буде зазначено.'}</p>
            <h2>Досягнення учнів</h2><p className="muted">Розділ заповнюється після підтвердження даних (ART SUCCESS).</p>
          </div>
          <aside><div className="tile tile--pearl"><Photo media={t.photo} fallbackLabel="Фото викладача" /></div></aside>
        </div>
      </section>
    </>
  );
}
