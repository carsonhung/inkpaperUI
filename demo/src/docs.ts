/** Page tools for the demo: jump bar and search, per-section code, copy buttons and the icon filter. */

type Say = (key: string) => string;

const DEMO_ONLY_ATTRIBUTES = ['data-i18n', 'data-i18n-label', 'data-i18n-placeholder', 'data-code'];
const COPIED_RESET_MS = 1500;

/** Sections that show an example: every section with a heading, outside dialogs. */
const exampleSections = (): HTMLElement[] =>
  [...document.querySelectorAll<HTMLElement>('main section[aria-labelledby]')].filter((section) => {
    const heading = document.getElementById(section.getAttribute('aria-labelledby')!);
    return heading?.classList.contains('ip-heading') && heading.closest('section') === section;
  });

function dedent(html: string): string {
  const lines = html.replace(/^\s*\n/, '').trimEnd().split('\n');
  const indents = lines.filter((line) => line.trim()).map((line) => line.match(/^ */)?.[0].length ?? 0);
  const cut = indents.length ? Math.min(...indents) : 0;
  return lines.map((line) => line.slice(cut)).join('\n');
}

/** Authored markup of each example, minus its heading and demo-only attributes. Call before widgets run. */
export function captureSnippets(): Map<HTMLElement, string> {
  const snippets = new Map<HTMLElement, string>();
  for (const section of exampleSections()) {
    if (section.dataset.code === 'off') continue;
    const clone = section.cloneNode(true) as HTMLElement;
    clone.querySelector(`#${section.getAttribute('aria-labelledby')}`)?.remove();
    for (const el of clone.querySelectorAll('*')) DEMO_ONLY_ATTRIBUTES.forEach((name) => el.removeAttribute(name));
    snippets.set(section, dedent(clone.innerHTML));
  }
  return snippets;
}

/** A Copy button and a live status line that copy `text()` to the clipboard. */
function copyButton(say: Say, text: () => string): HTMLElement[] {
  const button = document.createElement('button');
  button.type = 'button';
  button.className = 'ip-btn ip-btn-ghost ip-btn-sm';
  button.dataset.i18n = 'copyCode';
  button.textContent = say('copyCode');
  const status = document.createElement('span');
  status.className = 'ip-hint text-xs';
  status.setAttribute('role', 'status');
  button.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(text());
      status.textContent = say('copied');
    } catch (error) {
      console.error('[demo] copy failed', error);
      status.textContent = say('copyFailed');
    }
    window.setTimeout(() => (status.textContent = ''), COPIED_RESET_MS);
  });
  return [button, status];
}

/** Adds a Show code toggle under each example heading. */
export function codeToggles(snippets: Map<HTMLElement, string>, say: Say): void {
  let count = 0;
  for (const [section, source] of snippets) {
    const heading = document.getElementById(section.getAttribute('aria-labelledby')!)!;
    const id = `code-${++count}`;
    const toggle = document.createElement('button');
    toggle.type = 'button';
    toggle.className = 'ip-btn ip-btn-ghost ip-btn-sm';
    toggle.setAttribute('aria-expanded', 'false');
    toggle.setAttribute('aria-controls', id);
    toggle.dataset.i18n = 'showCode';
    toggle.textContent = say('showCode');

    const view = document.createElement('div');
    view.id = id;
    view.className = 'demo-snippet';
    view.hidden = true;
    const pre = document.createElement('pre');
    pre.className = 'demo-pre';
    pre.tabIndex = 0;
    const code = document.createElement('code');
    code.textContent = source;
    pre.append(code);
    const bar = document.createElement('div');
    bar.className = 'flex items-center gap-2';
    bar.append(...copyButton(say, () => source));
    view.append(bar, pre);

    toggle.addEventListener('click', () => {
      const open = view.hidden;
      view.hidden = !open;
      toggle.setAttribute('aria-expanded', String(open));
      toggle.dataset.i18n = open ? 'hideCode' : 'showCode';
      toggle.textContent = say(toggle.dataset.i18n);
    });

    const head = document.createElement('div');
    head.className = 'demo-section-head';
    heading.replaceWith(head);
    head.append(heading, toggle);
    head.after(view);
  }
}

/** Copy buttons on the Get started snippets. */
export function copySnippets(say: Say): void {
  for (const snippet of document.querySelectorAll<HTMLElement>('[aria-labelledby="start-title"] .demo-snippet')) {
    const pre = snippet.querySelector('pre')!;
    const bar = document.createElement('div');
    bar.className = 'flex items-center gap-2';
    bar.append(...copyButton(say, () => pre.textContent ?? ''));
    snippet.append(bar);
  }
}

/** Jump links to every example, and a search box that hides examples that do not match. */
export function jumpBar(snippets: Map<HTMLElement, string>, say: Say): { refresh: () => void } {
  const links = document.querySelector<HTMLElement>('[data-jump-links]')!;
  const search = document.querySelector<HTMLInputElement>('[data-section-search]')!;
  const status = document.querySelector<HTMLElement>('[data-search-status]')!;
  const groupHeadings = [...document.querySelectorAll<HTMLElement>('main > h2.ip-display, main > * > h2.ip-display')];
  const sections = exampleSections();

  const headingOf = (section: HTMLElement): HTMLElement => document.getElementById(section.getAttribute('aria-labelledby')!)!;

  const render = (): void => {
    links.replaceChildren(
      ...sections.map((section) => {
        const item = document.createElement('li');
        const link = document.createElement('a');
        const heading = headingOf(section);
        link.href = `#${heading.id}`;
        link.className = 'ip-chip';
        link.textContent = heading.textContent;
        link.hidden = section.hidden;
        item.hidden = section.hidden;
        item.append(link);
        return item;
      }),
    );
  };

  const filter = (): void => {
    const query = search.value.trim().toLowerCase();
    let shown = 0;
    for (const section of sections) {
      const haystack = `${headingOf(section).textContent} ${snippets.get(section) ?? ''}`.toLowerCase();
      section.hidden = query !== '' && !haystack.includes(query);
      if (!section.hidden) shown++;
    }
    for (const heading of groupHeadings) heading.hidden = query !== '';
    // Hide grid wrappers whose examples are all filtered out, so no empty gaps are left.
    for (const wrapper of document.querySelectorAll<HTMLElement>('main > div:has(> section[aria-labelledby])')) {
      wrapper.hidden = [...wrapper.querySelectorAll<HTMLElement>(':scope > section')].every((section) => section.hidden);
    }
    status.textContent = query === '' ? '' : shown === 0 ? say('noMatches') : say('matches').replace('{n}', String(shown));
    render();
  };

  search.addEventListener('input', filter);
  filter();
  return { refresh: filter };
}

/** Filters the icon grid by name and shows how many match. */
export function iconFilter(list: HTMLElement, say: Say): { refresh: () => void } {
  const search = document.querySelector<HTMLInputElement>('[data-icon-search]')!;
  const count = document.querySelector<HTMLElement>('[data-icon-count]')!;
  const refresh = (): void => {
    const query = search.value.trim().toLowerCase();
    const items = [...list.children] as HTMLElement[];
    let shown = 0;
    for (const item of items) {
      item.hidden = query !== '' && !(item.textContent ?? '').toLowerCase().includes(query);
      if (!item.hidden) shown++;
    }
    count.textContent = say('iconCount').replace('{n}', String(shown)).replace('{total}', String(items.length));
  };
  search.addEventListener('input', refresh);
  refresh();
  return { refresh };
}
