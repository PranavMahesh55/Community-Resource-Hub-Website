import { createBrowserRouter } from 'react-router';
import { Root } from './pages/Root';
import { Home } from './pages/Home';
import { Resources } from './pages/Resources';
import { Events } from './pages/Events';
import { Submit } from './pages/Submit';
import { Guide } from './pages/Guide';
import { Discover } from './pages/Discover';
import { NotFound } from './pages/NotFound';

export const router = createBrowserRouter([
  {
    path: '/',
    Component: Root,
    children: [
      { index: true, Component: Home },
      { path: 'resources', Component: Resources },
      { path: 'events', Component: Events },
      { path: 'guide', Component: Guide },
      { path: 'submit', Component: Submit },
      { path: 'discover', Component: Discover },
      { path: '*', Component: NotFound },
    ],
  },
]);
