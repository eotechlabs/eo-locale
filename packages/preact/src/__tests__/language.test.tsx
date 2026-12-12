import { ComponentChild, h, render } from 'preact';
import { act } from 'preact/test-utils';
import { Text, TranslationsProvider, useTranslator } from '..';

const locales = [
  { language: 'en', messages: { hello: 'Hello' } },
  { language: 'fr', messages: { hello: 'Bonjour' } },
];

function ExplicitText({ language }: { language?: string }) {
  const translator = useTranslator(language);
  return <span>{translator.translate('hello')}</span>;
}

describe('@eo-locale/preact language', () => {
  let container: HTMLDivElement;

  const mount = (node: ComponentChild) => {
    act(() => {
      render(node, container);
    });
  };

  beforeEach(() => {
    container = document.createElement('div');
    document.body.appendChild(container);
  });

  afterEach(() => {
    mount(null);
    container.remove();
  });

  it('updates Text output when language changes on rerender', () => {
    mount(<TranslationsProvider language="en" locales={locales}><Text id="hello" /></TranslationsProvider>);
    expect(container.textContent).toBe('Hello');

    mount(<TranslationsProvider language="fr" locales={locales}><Text id="hello" /></TranslationsProvider>);
    expect(container.textContent).toBe('Bonjour');
  });

  it('uses explicit language in useTranslator', () => {
    mount(
      <TranslationsProvider language="en" locales={locales}>
        <Text id="hello" />|<ExplicitText language="fr" />
      </TranslationsProvider>,
    );
    expect(container.textContent).toBe('Hello|Bonjour');

    mount(
      <TranslationsProvider language="en" locales={locales}>
        <Text id="hello" />|<ExplicitText />
      </TranslationsProvider>,
    );
    expect(container.textContent).toBe('Hello|Hello');
  });
});
