// Safe to edit by hand
// The menu's head: the site's own stacked TATE lockup, ink on sage, cream in dark
// (lightTable.css picks by the Studio's appearance). Folded, the menu shows public/favicon.svg.
import light from '../../assets/logo-light.svg?url';
import dark from '../../assets/logo-dark.svg?url';

export function Lockup() {
  return (
    <span className="lt-lockup" aria-hidden>
      <img className="lt-lockup__light" src={light} width={160} height={47} alt="" />
      <img className="lt-lockup__dark" src={dark} width={160} height={47} alt="" />
    </span>
  );
}
