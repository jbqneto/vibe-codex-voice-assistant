import './styles/global.css';

import { renderApp } from './App';

const rootElement = document.getElementById('app');

if (!rootElement) {
  throw new Error('Renderer root element "#app" was not found.');
}

void renderApp(rootElement);
