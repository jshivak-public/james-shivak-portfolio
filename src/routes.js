import { featured } from './caseStudies.js';
import { additional } from './additional.js';

export const projects = [...featured, ...additional];
export const projectPath = project => '/projects/' + project.slug;
export const findProject = path => projects.find(project => projectPath(project) === path.replace(/\/$/, ''));
const origin = 'https://james-shivak-portfolio.vercel.app';

export const offline = typeof location !== 'undefined' && location.protocol === 'file:';
export const asset = url => offline && url?.startsWith('/') ? '.' + url : url;
export const projectHref = project => offline ? '?project=' + project.slug : projectPath(project);
export const homeHref = anchor => (offline ? 'preview.html' : '/') + (anchor ? '#' + anchor : '');

export function currentPath() {
  if (!offline) return window.location.pathname;
  const slug = new URLSearchParams(location.search).get('project');
  return slug ? '/projects/' + slug : '/';
}

export function metadata(path) {
  const project = findProject(path);
  const home = path === '/';
  const title = home ? 'James Shivak | Embedded Systems, FPGA & Robotics' :
    project ? (project.slug === 'cnh' ? 'CNH Industrial · ' : '') + project.title + ' | James Shivak' : 'Page not found | James Shivak';
  const description = home ?
    'James Shivak, Computer Engineering student at UIUC. Embedded firmware, FPGA design, real-time control, robotics, and computer vision projects.' :
    project?.short || 'This page could not be found.';
  const image = project?.media[0];
  return {
    title, description,
    url: origin + (project ? projectPath(project) : path),
    image: origin + (image?.poster || image?.src || '/social-preview.png'),
    alt: image?.alt || 'James Shivak · Computer Engineering at UIUC'
  };
}
