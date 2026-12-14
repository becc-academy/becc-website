import type { JSX } from 'react';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import { render, type RenderResult } from '@testing-library/react';

/** Render one page inside a router, the way the site mounts it. */
export const renderRoute = (element: JSX.Element, path = '/', url = path): RenderResult =>
  render(
    <MemoryRouter initialEntries={[url]}>
      <Routes>
        <Route path={path} element={element} />
      </Routes>
    </MemoryRouter>,
  );
