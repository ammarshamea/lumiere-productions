/* The hero signature: a beam searches the dark and finds the unlit tubes, the
   mark stamps down on them, and the neon catches. site.css runs the loop for as
   long as is-live is on #heroSig; with reduced motion it stays a still, lit mark. */

const SHAPES = ['l', 'body', 'accent', 'dot'];
const GLOW = { l: 1, body: 2, accent: 3, dot: 3 };   // the order the neon catches in

export default function HeroSignature({ live }) {
  return (
    <div className={live ? 'hero__sig is-live' : 'hero__sig'} id="heroSig" aria-hidden="true">
      <div className="hero__sig-float">
        <div className="fx fx--combo">
          <span className="cmb__ring"></span><span className="cmb__ring cmb__ring--b"></span>
          <svg className="cmb__stage" viewBox="0 0 1275 641.5">
            <defs>
              <radialGradient id="cmbCore"><stop offset=".62" stopColor="#fff"/><stop offset="1" stopColor="#fff" stopOpacity="0"/></radialGradient>
              <radialGradient id="cmbHalo"><stop offset="0" stopColor="#ffe033" stopOpacity=".36"/><stop offset="1" stopColor="#ffe033" stopOpacity="0"/></radialGradient>
              <mask id="cmbMask" maskUnits="userSpaceOnUse" x="-400" y="-400" width="2075" height="1441.5"><circle className="cmb__beam" r="160" fill="url(#cmbCore)"/></mask>
            </defs>
            <circle className="cmb__halo" r="250" fill="url(#cmbHalo)"/>
            <g mask="url(#cmbMask)">
              <g transform="translate(6 6)">
                {SHAPES.map(k => <use key={k} className="cmb__tube" href={'#lm-' + k}/>)}
              </g>
            </g>
          </svg>
          <svg className="cmb__neon" viewBox="0 0 1275 641.5">
            <g transform="translate(6 6)">
              {SHAPES.map(k => <use key={k} className={'cmb__glow cmb__glow--' + GLOW[k]} href={'#lm-' + k}/>)}
            </g>
          </svg>
          <svg className="cmb__mark" viewBox="0 0 1275 641.5"><use className="sig__ink" href="#lm-logo"/></svg>
        </div>
      </div>
    </div>
  );
}
