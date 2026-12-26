import React from 'react';
import { render, screen } from '@testing-library/react';
import Diagram from '../src/components/diagram/diagram';
import { DIAGRAMS, DIAGRAM_IDS } from '../src/components/diagram/specs';
import translations from '../src/components/diagram/translations.json';
import type { DiagramId } from '../src/components/diagram/model';

type Node = Record<string, unknown>;

const lookup = (path: string[]) =>
  path.reduce<unknown>(
    (node, key) => (node as Node | undefined)?.[key],
    translations,
  );

/** Every text key a diagram needs, as paths in translations.json. */
function requiredKeys(id: DiagramId) {
  const spec = DIAGRAMS[id];
  const keys: string[][] = [[id, 'title']];

  for (const item of spec.items) {
    if (item.kind === 'section') {
      keys.push([id, 'sections', item.id]);
      continue;
    }
    keys.push([id, 'cards', item.id, 'title'], [id, 'cards', item.id, 'text']);
    if (item.condition) keys.push([id, 'conditions', item.id]);
  }

  for (const connector of spec.connectors) {
    if ('label' in connector && connector.label) {
      keys.push([id, 'conditions', connector.label]);
    }
    if (connector.type === 'split') {
      for (const target of connector.to) {
        keys.push([id, 'conditions', target]);
      }
    }
  }

  return keys;
}

describe('Diagram', () => {
  it.each(DIAGRAM_IDS)('%s has all texts in ru and en', (id) => {
    for (const key of requiredKeys(id)) {
      const node = lookup(key) as Node | undefined;
      expect([key.join('.'), typeof node?.ru, typeof node?.en]).toEqual([
        key.join('.'),
        'string',
        'string',
      ]);
      expect((node?.ru as string).trim()).not.toBe('');
      expect((node?.en as string).trim()).not.toBe('');
    }
  });

  it.each(DIAGRAM_IDS)('%s has exactly one accent card', (id) => {
    const accents = DIAGRAMS[id].items.filter(
      (item) => item.kind === 'card' && item.accent,
    );
    expect(accents).toHaveLength(1);
  });

  it.each(DIAGRAM_IDS)('%s renders a named figure', (id) => {
    const { container } = render(<Diagram id={id} language="en" hideTitle />);
    const name = (translations[id].title as { en: string }).en;
    expect(screen.getByRole('figure', { name })).toBeTruthy();
    expect(
      container.querySelectorAll('.diagram__line:not([aria-hidden="true"])'),
    ).toHaveLength(0);
  });
});
