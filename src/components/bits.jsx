// Small pieces used all over the page.

export const Arrow = ({ back = false }) => (
  <svg className={back ? 'arr arr--back' : 'arr'} viewBox="0 0 24 24" aria-hidden="true"><path d="M4 12h15M13 6l6 6-6 6"/></svg>
);

export const Cross = () => (
  <svg className="arr" viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>
);

export const Play = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5v14l11-7z"/></svg>
);

// The signature, drawn from the shapes in LogoDefs.
export const Logo = props => (
  <svg viewBox="0 0 1275 641.5" {...props}><use href="#lm-logo"/></svg>
);

export const Eyebrow = ({ children, className = '', style }) => (
  <p className={('eyebrow ' + className).trim()} style={style}><span className="eyebrow__dot"></span><span>{children}</span></p>
);
