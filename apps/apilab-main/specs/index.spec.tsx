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
    expect(
      screen.getByRole('heading', { level: 2, name: 'Проекты' }),
    ).toBeTruthy();
  });

  it('should render the English page', () => {
    render(<EnglishPage />);
    expect(
      screen.getByRole('heading', { level: 3, name: "Hi! I'm Viktor" }),
    ).toBeTruthy();
    expect(
      screen.getByRole('heading', { level: 2, name: 'Projects' }),
    ).toBeTruthy();
  });

  it('should render the three skill groups', () => {
    render(<EnglishPage />);
    const skills = document.getElementById('skills');
    if (!skills) throw new Error('No skills section');

    const titles = Array.from(
      skills.querySelectorAll('.skills__group-title'),
      (title) => title.textContent,
    );
    expect(titles).toEqual([
      'Frontend',
      'Backend',
      'Infrastructure and testing',
    ]);
  });

  it('should render featured projects and architecture flow', () => {
    render(<EnglishPage />);
    const projects = document.getElementById('projects');
    if (!projects) throw new Error('No projects section');

    expect(
      screen.getByRole('heading', { level: 3, name: 'Filecab' }),
    ).toBeTruthy();
    expect(
      screen.getByRole('heading', { level: 3, name: 'Bsab Maps' }),
    ).toBeTruthy();
    expect(
      screen.getByRole('heading', { level: 3, name: 'Language School CRM' }),
    ).toBeTruthy();
  });

  it('should open project modal when clicking Details', () => {
    if (!HTMLDialogElement.prototype.showModal) {
      HTMLDialogElement.prototype.showModal = function () {
        this.setAttribute('open', '');
      };
    }
    if (!HTMLDialogElement.prototype.close) {
      HTMLDialogElement.prototype.close = function () {
        this.removeAttribute('open');
      };
    }

    render(<EnglishPage />);
    const detailsButtons = screen.getAllByRole('button', { name: 'Details' });
    fireEvent.click(detailsButtons[0]);

    expect(window.location.search).toContain('project=filecab');
    expect(
      screen.getByRole('heading', { level: 3, name: "How it's built" }),
    ).toBeTruthy();
  });

  it('should keep expanded experience after switching language', () => {
    const { rerender } = render(<Page />);

    fireEvent.click(toggle('extra-experience'));

    // Swapping the page under the same layout, like client-side navigation.
    rerender(withLayout(<EnglishPage />));

    expect(
      screen.getByRole('heading', { level: 3, name: "Hi! I'm Viktor" }),
    ).toBeTruthy();
    expect(toggle('extra-experience').getAttribute('aria-expanded')).toBe(
      'true',
    );
  });
});
