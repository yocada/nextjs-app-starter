import { render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import Home from '../src/app/page';

describe('landing page', () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('renders the starter name as the page heading', () => {
    render(<Home />);

    expect(
      screen.getByRole('heading', { name: 'DQS/Next.js Application Starter', level: 1 }),
    ).toBeTruthy();
  });

  it('communicates the purpose and the intentionally limited scope', () => {
    render(<Home />);

    expect(screen.getByText(/punto de partida para nuevas aplicaciones web/i)).toBeTruthy();
    expect(screen.getByText(/únicamente los módulos que necesite/i)).toBeTruthy();
    expect(screen.getByText(/no contiene decisiones de dominio/i)).toBeTruthy();
  });

  it('renders without making external requests', () => {
    const fetchMock = vi
      .spyOn(globalThis, 'fetch')
      .mockRejectedValue(new Error('Network disabled'));

    render(<Home />);

    expect(screen.getByRole('heading', { level: 1 })).toBeTruthy();
    expect(fetchMock).not.toHaveBeenCalled();
  });
});
