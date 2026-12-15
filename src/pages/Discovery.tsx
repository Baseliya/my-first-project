import { PageHero } from '../components/PageHero';
import { DiscoveryQuiz } from '../components/DiscoveryQuiz';
import { useSeo } from '../hooks/useSeo';

export default function Discovery() {
  useSeo('ART DISCOVERY — відкрий свою перлину мистецтва', 'Інтерактивний тест для дітей та батьків: 8 запитань, 2–3 хвилини, без реєстрації. Рекомендація творчого напряму за інтересами.');
  return (
    <>
      <PageHero eyebrow="ART DISCOVERY 16" title="Відкрий свою перлину мистецтва" lead="Інтерактивний мінісервіс допоможе зробити перший усвідомлений крок у світ мистецтва." />
      <section className="section" style={{ paddingTop: 0 }}>
        <div className="container container--narrow">
          <div className="quiz-card"><DiscoveryQuiz /></div>
        </div>
      </section>
    </>
  );
}
