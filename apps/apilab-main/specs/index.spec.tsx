import React from 'react';
import {
  fireEvent,
  render as baseRender,
  screen,
} from '@testing-library/react';
import * as Tooltip from '@radix-ui/react-tooltip';
import Page from '../src/app/page';
import EnglishPage from '../src/app/en/page';
import { ExpandedStateProvider } from '../src/hooks/use-expanded-state';

jest.mock('next/navigation', () => ({
  useRouter: () => ({ push: jest.fn(), prefetch: jest.fn() }),
}));

// Mirrors the providers from the root layout.
const withLayout = (ui: React.ReactElement) => (
  <Tooltip.Provider>
    <ExpandedStateProvider>{ui}</ExpandedStateProvider>
  </Tooltip.Provider>
);

const render = (ui: React.ReactElement) => baseRender(withLayout(ui));

const toggle = (controls: string) => {
  const button = document.querySelector(`[aria-controls="${controls}"]`);
  if (!button) throw new Error(`No toggle for #${controls}`);
  return button;
};

describe('Page', () => {
  it('should render the Russian page', () => {
    render(<Page />);
    expect(
      screen.getByRole('heading', { level: 3, name: 'Привет! Я Виктор' }),
    ).toBeTruthy();
  });

  it('should render the English page', () => {
    render(<EnglishPage />);
    expect(
      screen.getByRole('heading', { level: 3, name: "Hi! I'm Viktor" }),
    ).toBeTruthy();
  });

  it('should render core skills and categorized additional skills', () => {
    render(<EnglishPage />);
    const skills = document.getElementById('skills');
    if (!skills) throw new Error('No skills section');

    const core = Array.from(
      skills.querySelectorAll('.skills__row > .skills__item'),
      (item) => item.textContent,
    );
    expect(core).toEqual([
      'TypeScript', 'JavaScript', 'Angular', 'React', 'Next.js', 'RxJS',
    ]);

    const categories = Array.from(
      skills.querySelectorAll('.skills__category-title'),
      (title) => title.textContent,
    );
    expect(categories).toEqual([
      'Frontend & State Management',
      'Architecture & Build Tools',
      'Testing & UI Development',
      'Backend & Infrastructure',
      'Real-time Communication',
    ]);

    // Every listed skill has an icon, and removed skills are gone.
    const items = skills.querySelectorAll('.skills__list-item');
    expect(items).toHaveLength(25);
    items.forEach((item) => expect(item.querySelector('svg')).toBeTruthy());
    expect(skills.textContent).not.toMatch(/npm|ESLint|Prettier/);
  });

  it('should keep expanded sections after switching language', () => {
    const { rerender } = render(<Page />);
    const sections = ['other-skills', 'extra-experience', 'extra-projects'];

    sections.forEach((id) => fireEvent.click(toggle(id)));

    // Swapping the page under the same layout, like client-side navigation.
    rerender(withLayout(<EnglishPage />));

    expect(screen.getByRole('heading', { level: 3, name: "Hi! I'm Viktor" })).toBeTruthy();
    sections.forEach((id) =>
      expect(toggle(id).getAttribute('aria-expanded')).toBe('true'),
    );
  });
});
