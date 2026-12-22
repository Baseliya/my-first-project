import { PageHero } from '../components/PageHero';
import { contacts, site } from '../data/site';
import { safeUrl, telHref } from '../utils/safeUrl';
import { useSeo } from '../hooks/useSeo';

const Pending = () => <span className="muted">буде додано після підтвердження</span>;
export default function Contacts() {
  useSeo('Контакти', 'Одеська школа мистецтв №16: площа Молоді, 17, м. Одеса.');
  const rows: [string, string | null][] = [
    ['Телефон', contacts.phone], ['Електронна пошта', contacts.email], ['Графік роботи', contacts.workHours], ['Графік прийому громадян', contacts.receptionHours],
  ];
  return (
    <>
      <PageHero eyebrow="CONTACTS" title="Контакти" lead={site.officialName} />
      <section className="section" style={{ paddingTop: 0 }}>
        <div className="container bento">
          <article className="tile tile--plum c-5"><span className="eyebrow">Адреса</span><h3>{site.address}</h3>
            <a className="btn btn--lime btn--sm" style={{ alignSelf: 'flex-start' }} target="_blank" rel="noopener noreferrer" href={`https://www.openstreetmap.org/search?query=${encodeURIComponent('Одеса, площа Молоді, 17')}`}>Знайти на карті</a></article>
          <article className="tile tile--pearl c-7"><span className="eyebrow">Зв’язок</span>
            <dl className="dl">{rows.map(([k, v]) => <><dt key={k}>{k}</dt><dd>{k === 'Телефон' && telHref(v) ? <a href={telHref(v)!}>{v}</a> : (v ?? <Pending />)}</dd></>)}</dl></article>
          <article className="tile tile--lavender c-12"><span className="eyebrow">Офіційні соціальні мережі</span>
            <ul className="plain inline">{Object.entries(contacts.social).map(([k, v]) => <li key={k}>{safeUrl(v) ? <a href={safeUrl(v)!} target="_blank" rel="noopener noreferrer">{k}</a> : <span style={{ textTransform: 'capitalize' }}>{k}: <Pending /></span>}</li>)}</ul>
            <p style={{ fontSize: '.85rem', marginBottom: 0 }}>Непідтверджені контакти й посилання не вигадуємо. Додайте їх у <code>src/data/site.ts</code>.</p></article>
          {contacts.mapEmbedUrl && <iframe className="tile c-12" title="Карта розташування школи" src={contacts.mapEmbedUrl} loading="lazy" style={{ border: 0, minHeight: 360 }} />}
        </div>
      </section>
    </>
  );
}
