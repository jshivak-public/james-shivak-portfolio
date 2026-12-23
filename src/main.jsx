import React from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import App from './App.jsx';
import { currentPath, findProject } from './routes.js';
import './styles.css';

const root = document.getElementById('root');
const path = currentPath();
const view = <React.StrictMode><App initialPath={path}/></React.StrictMode>;
if (root.hasChildNodes() && document.body.dataset.route === (findProject(path)?.slug || path)) {
  hydrateRoot(root, view);
} else {
  createRoot(root).render(view);
}
