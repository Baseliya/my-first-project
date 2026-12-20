import { lazy, Suspense } from 'react';
import { Route, Routes } from 'react-router-dom';
import { Layout } from './components/Layout';
import Home from './pages/Home';
import { DEMO_SECTIONS } from './data/demoFlag';

const Lazy = {
  About: lazy(() => import('./pages/About')),
  Teacher: lazy(() => import('./pages/TeacherPage')),
  Directions: lazy(() => import('./pages/Directions')),
  Direction: lazy(() => import('./pages/DirectionPage')),
  Discovery: lazy(() => import('./pages/Discovery')),
  Gallery: lazy(() => import('./pages/Gallery')),
  Tour: lazy(() => import('./pages/Tour')),
  Lab: lazy(() => import('./pages/Lab')),
  Events: lazy(() => import('./pages/Events')),
  Event: lazy(() => import('./pages/EventPage')),
  Success: lazy(() => import('./pages/Success')),
  Parents: lazy(() => import('./pages/Parents')),
  Admission: lazy(() => import('./pages/Admission')),
  Contacts: lazy(() => import('./pages/Contacts')),
  Arty: lazy(() => import('./pages/ArtyWorld')),
  Transparency: lazy(() => import('./pages/Transparency')),
  NotFound: lazy(() => import('./pages/NotFound')),
};

// Демо-розділи: у робочій збірці прапорець = false, тож і маршрути, і код цих сторінок у збірку не потрапляють.
const Demo = DEMO_SECTIONS ? {
  Cabinet: lazy(() => import('./pages/Cabinet')), Payment: lazy(() => import('./pages/Payment')), Crm: lazy(() => import('./pages/Crm')),
  LabGames: lazy(() => import('./pages/LabGames')), Admin: lazy(() => import('./pages/Admin')),
} : null;

export default function App() {
  return (
    <Suspense fallback={<div className="container section" role="status">Завантаження…</div>}>
      <Routes>
        <Route element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="about" element={<Lazy.About />} />
          <Route path="about/teachers/:slug" element={<Lazy.Teacher />} />
          <Route path="directions" element={<Lazy.Directions />} />
          <Route path="directions/:slug" element={<Lazy.Direction />} />
          <Route path="discovery" element={<Lazy.Discovery />} />
          <Route path="gallery" element={<Lazy.Gallery />} />
          <Route path="tour" element={<Lazy.Tour />} />
          <Route path="lab" element={<Lazy.Lab />} />
          <Route path="events" element={<Lazy.Events />} />
          <Route path="events/:id" element={<Lazy.Event />} />
          <Route path="success" element={<Lazy.Success />} />
          <Route path="parents" element={<Lazy.Parents />} />
          <Route path="admission" element={<Lazy.Admission />} />
          <Route path="contacts" element={<Lazy.Contacts />} />
          <Route path="arty" element={<Lazy.Arty />} />
          <Route path="transparency" element={<Lazy.Transparency />} />
          {Demo && <Route path="cabinet" element={<Demo.Cabinet />} />}
          {Demo && <Route path="payment" element={<Demo.Payment />} />}
          {Demo && <Route path="crm" element={<Demo.Crm />} />}
          {Demo && <Route path="lab/games" element={<Demo.LabGames />} />}
          {Demo && <Route path="lab/games/:id" element={<Demo.LabGames />} />}
          {Demo && <Route path="admin" element={<Demo.Admin />} />}
          <Route path="*" element={<Lazy.NotFound />} />
        </Route>
      </Routes>
    </Suspense>
  );
}
