import { Link } from 'react-router-dom';
import { PageHero } from '../components/PageHero';
import { useSeo } from '../hooks/useSeo';
export default function NotFound() {
  useSeo('Сторінку не знайдено');
  return <PageHero title="Сторінку не знайдено" lead={<>Можливо, адресу змінено. <Link to="/" style={{ color: 'var(--lime)' }}>Повернутися на головну</Link></>} />;
}
