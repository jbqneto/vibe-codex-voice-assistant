import { APP_NAME } from '../shared/constants/app';

export const renderApp = async (container: HTMLElement): Promise<void> => {
  const loopStages = [
    'Listen for a spoken command',
    'Convert speech into a final transcript',
    'Route the request into a Codex task or local action',
    'Monitor execution and approvals',
    'Summarize the result and speak it back',
  ];

  const systemBoundaries = [
    {
      name: 'Main',
      description: 'Window lifecycle, privileged Electron behavior, IPC registration, native integrations.',
    },
    {
      name: 'Preload',
      description: 'Small safe bridge. Exposes only explicit capabilities to the renderer surface.',
    },
    {
      name: 'Renderer',
      description: 'UI-only layer for status, controls, and the operator-facing interface.',
    },
    {
      name: 'Core',
      description: 'Contracts and orchestration rules for voice handling and task execution.',
    },
    {
      name: 'Infrastructure',
      description: 'Concrete adapters such as Chromium speech implementations and future transports.',
    },
  ];

  const buildStatus = [
    { label: 'Current phase', value: 'Bootstrap architecture' },
    { label: 'Voice adapters', value: 'Contracts + placeholders' },
    { label: 'Codex API', value: 'Not implemented yet' },
    { label: 'Development model', value: 'Guided and human-led' },
  ];

  container.innerHTML = `
    <main class="app-shell app-shell--loading">
      <section class="hero-panel skeleton-block skeleton-block--hero"></section>
      <section class="detail-grid">
        <div class="skeleton-block"></div>
        <div class="skeleton-block"></div>
        <div class="skeleton-block"></div>
      </section>
    </main>
  `;

  try {
    const version = await window.appApi.getAppVersion();

    container.innerHTML = `
      <main class="app-shell">
        <section class="hero-grid">
          <div class="hero-copy">
            <p class="eyebrow">Local voice-driven coding assistant</p>
            <h1>${APP_NAME}</h1>
            <p class="lead">
              A local-first desktop cockpit for capturing spoken coding intent, routing it through explicit services, and keeping the developer in control of the whole loop.
            </p>

            <div class="hero-actions">
              <div class="primary-chip">
                <span class="chip-dot"></span>
                Human-led architecture
              </div>
              <div class="secondary-chip">Electron ${version}</div>
            </div>
          </div>

          <aside class="hero-panel">
            <div class="panel-header">
              <p class="panel-kicker">Session surface</p>
              <strong class="panel-title">Boot sequence</strong>
            </div>

            <div class="command-preview">
              <div class="command-preview__topline">
                <span class="signal signal--live"></span>
                Voice loop
              </div>
              <p class="command-preview__prompt">"Start listening, convert to text, execute, then speak the result."</p>
              <div class="command-preview__status">
                <span>Renderer ready</span>
                <span>Preload bridge active</span>
              </div>
            </div>

            <div class="status-stack">
              ${buildStatus
                .map(
                  (item) => `
                    <div class="status-row">
                      <span class="status-row__label">${item.label}</span>
                      <strong class="status-row__value">${item.value}</strong>
                    </div>
                  `,
                )
                .join('')}
            </div>
          </aside>
        </section>

        <section class="overview-grid">
          <article class="section-card section-card--wide">
            <div class="section-card__header">
              <p class="section-kicker">Interaction loop</p>
              <h2>Designed around one continuous cycle</h2>
            </div>
            <div class="timeline">
              ${loopStages
                .map(
                  (stage, index) => `
                    <div class="timeline-item">
                      <span class="timeline-item__index">0${index + 1}</span>
                      <p class="timeline-item__text">${stage}</p>
                    </div>
                  `,
                )
                .join('')}
            </div>
          </article>

          <article class="section-card">
            <div class="section-card__header">
              <p class="section-kicker">Current build</p>
              <h2>What exists now</h2>
            </div>
            <ul class="bullet-list">
              <li>Electron Forge + TypeScript scaffold</li>
              <li>Separated main, preload, renderer, core, infrastructure, and shared layers</li>
              <li>Minimal window.appApi bridge for renderer-safe data access</li>
              <li>Speech contract interfaces and placeholder Chromium adapters</li>
            </ul>
          </article>
        </section>

        <section class="architecture-section">
          <div class="section-heading">
            <p class="section-kicker">Boundaries</p>
            <h2>Intentional separation between interface and execution</h2>
          </div>

          <div class="boundary-grid">
            ${systemBoundaries
              .map(
                (boundary) => `
                  <article class="boundary-card">
                    <p class="boundary-card__name">${boundary.name}</p>
                    <p class="boundary-card__description">${boundary.description}</p>
                  </article>
                `,
              )
              .join('')}
          </div>
        </section>
      </main>
    `;
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Unknown renderer startup failure.';

    container.innerHTML = `
      <main class="app-shell">
        <section class="error-panel">
          <p class="eyebrow">Renderer error</p>
          <h1>${APP_NAME}</h1>
          <p class="lead">
            The preload bridge did not return the initial application status.
          </p>
          <pre class="error-message">${message}</pre>
        </section>
      </main>
    `;
  }
};
