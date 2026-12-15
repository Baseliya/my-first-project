import { Link } from 'react-router-dom';
import { PageHero } from '../components/PageHero';
import { Photo } from '../components/Photo';
import { administration, teachers } from '../data/teachers';
import { aboutSections, mission } from '../data/about';
import { media } from '../data/media';
import { useSeo } from '../hooks/useSeo';

export default function About() {
  useSeo('Про школу', 'Місія, цінності, адміністрація та педагогічна команда Одеської школи мистецтв №16.');
  const t = Object.fromEntries(aboutSections.map((s) => [s.id, s.text]));
  return (
    <>
      <PageHero eyebrow="Про школу" title="Одеська школа мистецтв №16" lead="Академічні традиції мистецької освіти та сучасні технології — для творчого розвитку кожної дитини." />
      <section className="section" style={{ paddingTop: 0 }}>
        <div className="container bento">
          <article id="values" className="tile tile--plum c-8"><span className="eyebrow">Місія та цінності</span>{mission.map((p) => <p key={p} className="lead">{p}</p>)}</article>
          <article id="history" className="tile tile--lavender c-4"><span className="eyebrow">Історія школи</span><p>{t.history}</p></article>
          <article id="admin" className="tile tile--pearl c-6"><span className="eyebrow">Адміністрація</span>
            {administration.map((a) => <p key={a.name}><b>{a.name}</b><br /><span className="muted">{a.role}</span></p>)}</article>
          <article id="team" className="tile tile--rose c-6"><span className="eyebrow">Педагогічна команда</span><p>{t.team}</p>
            <ul className="plain">{teachers.map((x) => <li key={x.slug}><Link to={`/about/teachers/${x.slug}`}><b>{x.name}</b></Link>{x.subjects && <span className="muted"> — {x.subjects}</span>}</li>)}</ul>
          </article>
          <figure id="env" className="tile tile--photo c-7"><Photo media={media.corridorStand} position="center 35%" />
            <figcaption className="tile__cap"><span className="eyebrow">Освітнє середовище</span><h3>Простір, що надихає</h3><Link to="/tour" style={{ color: 'var(--lime)' }}>Дивитися ART TOUR</Link></figcaption></figure>
          <article id="traditions" className="tile tile--sand c-5"><span className="eyebrow">Традиції школи</span><p>{t.traditions}</p><Link to="/events" className="btn btn--plum btn--sm" style={{ alignSelf: 'flex-start' }}>Новини та події</Link></article>
        </div>
      </section>
    </>
  );
}
