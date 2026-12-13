import { useRef } from 'react';
import { FiX } from 'react-icons/fi';

export function ProjectLogo({ logo }) {
  return (
    <span className="project-icon" aria-hidden="true">
      <img className={logo.dark ? 'project-logo-light' : undefined} src={logo.light} alt="" />
      {logo.dark && <img className="project-logo-dark" src={logo.dark} alt="" />}
    </span>
  );
}

function Screenshot({ screenshot, fullSize = false }) {
  return (
    <img
      src={fullSize ? screenshot.full : screenshot.preview}
      width={screenshot.width}
      height={screenshot.height}
      alt={screenshot.alt}
      decoding="async"
      loading={fullSize ? 'lazy' : undefined}
    />
  );
}

export function ProjectPreview({ screenshot }) {
  return <div className="showcase-preview"><Screenshot screenshot={screenshot} /></div>;
}

export function ProjectScreenshot({ screenshot, title }) {
  const viewer = useRef(null);
  const trigger = useRef(null);

  return (
    <>
      <button
        ref={trigger}
        className="screenshot-trigger"
        type="button"
        aria-label={`Enlarge ${title} screenshot`}
        aria-haspopup="dialog"
        onClick={() => viewer.current.showModal()}
      >
        <Screenshot screenshot={screenshot} />
      </button>
      <dialog
        ref={viewer}
        className="screenshot-dialog"
        aria-label={`${title} screenshot`}
        onClick={(event) => {
          if (event.target === event.currentTarget) viewer.current.close();
        }}
        onClose={() => trigger.current.focus({ preventScroll: true })}
      >
        <div className="screenshot-viewer">
          <button type="button" aria-label="Close screenshot" onClick={() => viewer.current.close()}>
            <FiX aria-hidden="true" />
          </button>
          <div className="screenshot-scroll" tabIndex={0} role="region" aria-label="Full screenshot">
            <Screenshot screenshot={screenshot} fullSize />
          </div>
        </div>
      </dialog>
    </>
  );
}
