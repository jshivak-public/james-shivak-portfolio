import React, { useEffect, useRef, useState } from 'react';
import { asset, homeHref, projects } from './routes.js';
import { Icon, ProjectLink, SocialLinks } from './Links.jsx';
import Diagram from './Diagrams.jsx';

function Tags({ items }) {
  return <ul className="tag-row" aria-label="Technologies">
    {items.map(tag => <li key={tag}>{tag}</li>)}
  </ul>;
}

function ProjectVisual({ project, media = project.media[0], priority, card }) {
  if (!media) return <div className="project-visual"><img src={asset('/board.svg')} alt="Illustration of an FPGA board" loading="lazy"/></div>;
  const video = media.type === 'video';
  const preview = video && card;
  return <div className={'project-visual visual-' + project.slug + (media.fit === 'contain' ? ' contain' : '')}>
    {video && !card
      ? <video controls playsInline muted loop preload="metadata" aria-label={media.alt} poster={asset(media.poster)} src={asset(media.src)}/>
      : <img src={asset(preview ? media.poster : media.src)} alt={card ? '' : media.alt}
          loading={priority ? 'eager' : 'lazy'} style={{objectPosition: media.position}}/>}
  </div>;
}

export function ProjectCard({ project, priority = false, compact = false }) {
  return <article className="project-card">
    <ProjectLink project={project} className="project-click">
      <ProjectVisual project={project} priority={priority} card/>
      <div className="card-copy">
        {!compact && <p className="eyebrow">{project.eyebrow}
          {project.status && <span className="status">{project.status}</span>}
        </p>}
        <h3>{project.title}<Icon name="upRight"/></h3>
        <p className="project-short">{project.short}</p>
        {!compact && <Tags items={project.tags.slice(0,4)}/>}
      </div>
    </ProjectLink>
    {project.slug === 'sign-quest' && <a className="external" href={project.url} target="_blank" rel="noreferrer">{project.linkLabel}<Icon name="upRight"/></a>}
  </article>;
}

function Metrics({ items }) {
  return <dl className={'outcomes' + (items.length === 3 ? ' three' : '')} aria-label="Key engineering metrics">
    {items.map(([metric,label]) => <div key={label}><dt>{label}</dt><dd>{metric}</dd></div>)}
  </dl>;
}

function Section({ title, children }) {
  return <section className="detail-grid"><h2>{title}</h2><div>{children}</div></section>;
}

function ImageLightbox({ media, onClose }) {
  const ref = useRef(null);
  useEffect(() => {
    const dialog = ref.current;
    dialog.showModal();
    return () => dialog.close();
  }, []);
  return <dialog className="lightbox" ref={ref} aria-label={media.caption}
    onCancel={onClose} onClick={e => { if (e.target === e.currentTarget) onClose(); }}>
    <button className="lightbox-close" type="button" onClick={onClose} aria-label="Close enlarged image">×</button>
    <img src={asset(media.src)} alt={media.alt}/>
    <p>{media.caption}</p>
  </dialog>;
}

function MediaFigure({ media, project, enlarge, hero = false }) {
  const visual = <ProjectVisual media={media} project={project} priority={hero}/>;
  return <figure>
    {media.type === 'video' ? visual :
      <button type="button" className="media-button" onClick={() => enlarge(media)} aria-label={'Enlarge ' + media.caption}>
        {visual}
        <svg className="zoom" aria-hidden="true" viewBox="0 0 24 24" stroke="currentColor" fill="none" strokeWidth="1.8">
          <path d="M4 10V4h6m4 0h6v6M4 14v6h6m4 0h6v-6"/>
        </svg>
      </button>}
    <figcaption>{media.caption}</figcaption>
  </figure>;
}

export function ProjectPage({ project }) {
  const [lightbox, setLightbox] = useState(null);
  const next = projects[(projects.indexOf(project) + 1) % projects.length];
  const [hero, ...gallery] = project.media;
  const featured = !!project.diagram;
  const backTo = featured ? 'work' : 'projects';

  return <main className="detail-page shell">
    <nav className="detail-nav" aria-label="Project navigation">
      <a href={homeHref(backTo)}><Icon name="back"/> All projects</a>
      <SocialLinks compact/>
    </nav>
    <article className="detail">
      <header className="detail-hero">
        <div className="detail-hero-copy">
          <p className="eyebrow">{project.eyebrow}
            {project.status && <span className="status">{project.status}</span>}
          </p>
          <h1 tabIndex="-1">{project.title}</h1>
          <div className="detail-meta"><strong>{project.role}</strong>{project.dates && <span>{project.dates}</span>}</div>
          <Tags items={project.tags}/>
          {project.url && <a className="external" target="_blank" rel="noreferrer" href={project.url}>{project.linkLabel}<Icon name="upRight"/></a>}
        </div>
        {hero ? <MediaFigure project={project} media={hero} enlarge={setLightbox} hero/> : <ProjectVisual project={project}/>}
      </header>
      <Metrics items={project.outcomes}/>
      <Section title="Project overview"><p>{project.intro}</p></Section>
      <Section title="Engineering challenge"><p>{project.problem}</p></Section>
      {featured && <Section title="System architecture"><Diagram id={project.diagram}/></Section>}
      <Section title={featured ? 'Technical implementation' : 'What I built'}>
        {featured ? project.built.map(([label, text, diagram]) =>
          <div className="implementation" key={label}><h3>{label}</h3><p>{text}</p>
            {diagram && <Diagram id={diagram}/>}
          </div>) : <ul className="built-list">{project.built.map(line => <li key={line}>{line}</li>)}</ul>}
      </Section>
      {featured && <Section title="Testing and validation"><p>{project.testing}</p></Section>}
      {gallery.length > 0 && <section className="gallery-section">
        <h2>{featured && project.slug !== 'sign-quest' ? 'Project evidence' : 'Gallery'}</h2>
        <div className="gallery-grid">
          {gallery.map(media => <MediaFigure project={project} key={media.src} media={media} enlarge={setLightbox}/>)}
        </div>
      </section>}
      {featured && <Section title="Results and lessons learned"><p>{project.results}</p></Section>}
      {(project.url || project.note) && <Section title={project.url ? 'Project links' : 'Project notes'}>
        {project.note && <p>{project.note}</p>}
        {project.url && <a className="external" target="_blank" rel="noreferrer" href={project.url}>{project.linkLabel}<Icon name="upRight"/></a>}
        {project.upstream && <div><a className="external" target="_blank" rel="noreferrer" href={project.upstream}>Upstream MiSTer GBA core<Icon name="upRight"/></a></div>}
      </Section>}
      <div className="next-project">
        <p className="eyebrow">Next project</p>
        <ProjectLink project={next}>{next.title} <Icon name="upRight"/></ProjectLink>
      </div>
    </article>
    {lightbox && <ImageLightbox media={lightbox} onClose={() => setLightbox(null)}/>}
  </main>;
}
