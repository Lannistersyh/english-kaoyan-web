/* NCBI page footer, mirroring the bands used on PubMed record pages:
 * resource links + trademark note, FOLLOW NCBI banner, social row,
 * and the dark NLM address/legal footer. */
const XIcon = () => (
  <svg viewBox="0 0 40 37" aria-hidden="true"><path fillRule="evenodd" clipRule="evenodd" d="M6.067 7 16.878 20.899 6 32.2h4.2l8.4-9.1 7.068 9.1H34L22.8 17.5 31.9 7h-3.5l-7.7 8.4L14.401 7H6.068Zm3.601 1.734h3.265L29.733 30.466H26.57L9.668 8.734Z" fill="currentColor" /></svg>
)
const FacebookIcon = () => (
  <svg viewBox="0 0 300 300" aria-hidden="true"><path d="M210.5 115.12h-38.76V97.82c0-8.14 5.39-10 9.19-10h27.14V52l-39.32-.12c-35.66 0-42.42 26.68-42.42 43.77v19.48H99.09v36.32h27.24v109h45.41v-109h35Z" fill="currentColor" /></svg>
)
const LinkedInIcon = () => (
  <svg viewBox="0 0 300 300" aria-hidden="true"><path d="M101.64 243.37H57.79v-114h43.85Zm-22-131.54h-.26c-13.25 0-21.82-10.36-21.82-21.76 0-11.65 8.84-21.15 22.33-21.15S101.7 78.72 102 90.38c0 11.39-8.6 21.45-22.37 21.45Zm100.93 52.61A17.54 17.54 0 0 0 163 182v61.39h-43.82s.51-105.23 0-114H163v13a54.33 54.33 0 0 1 34.54-12.66c26 0 44.39 18.8 44.39 55.29v58.35H198.1V182a17.54 17.54 0 0 0-17.54-17.56Z" fill="currentColor" /></svg>
)
const GitHubIcon = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2a10 10 0 0 0-3.2 19.5c.5.1.7-.2.7-.5v-1.8c-2.8.6-3.4-1.3-3.4-1.3-.5-1.1-1.1-1.4-1.1-1.4-.9-.6.1-.6.1-.6 1 .1 1.5 1 1.5 1 .9 1.5 2.3 1.1 2.9.8.1-.6.3-1.1.6-1.3-2.2-.3-4.6-1.1-4.6-5 0-1.1.4-2 1-2.7-.1-.3-.4-1.3.1-2.7 0 0 .8-.3 2.7 1a9.4 9.4 0 0 1 5 0c1.9-1.3 2.7-1 2.7-1 .5 1.4.2 2.4.1 2.7.6.7 1 1.6 1 2.7 0 3.9-2.4 4.7-4.6 5 .4.3.7.9.7 1.8V21c0 .3.2.6.7.5A10 10 0 0 0 12 2Z" fill="currentColor" /></svg>
)
const RssIcon = () => (
  <svg viewBox="0 0 40 40" aria-hidden="true"><path d="M14 30a4 4 0 1 1-4-4 4 4 0 0 1 4 4Zm11 3A19 19 0 0 0 7.05 15a1 1 0 0 0-1 1v3a1 1 0 0 0 .93 1A14 14 0 0 1 20 33.07 1 1 0 0 0 21 34h3a1 1 0 0 0 1-1Zm9 0A28 28 0 0 0 7 6a1 1 0 0 0-1 1v3a1 1 0 0 0 1 1A23 23 0 0 1 29 33a1 1 0 0 0 1 1h3a1 1 0 0 0 1-1Z" fill="currentColor" /></svg>
)
const YouTubeIcon = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M21.6 7.2a2.5 2.5 0 0 0-1.8-1.8C18.2 5 12 5 12 5s-6.2 0-7.8.4A2.5 2.5 0 0 0 2.4 7.2 26 26 0 0 0 2 12a26 26 0 0 0 .4 4.8 2.5 2.5 0 0 0 1.8 1.8C5.8 19 12 19 12 19s6.2 0 7.8-.4a2.5 2.5 0 0 0 1.8-1.8A26 26 0 0 0 22 12a26 26 0 0 0-.4-4.8ZM10 15V9l5.2 3L10 15Z" fill="currentColor" /></svg>
)

export function PubmedFooter({ onSupport }: { onSupport: () => void }) {
  return (
    <footer className="pm-footer">
      <div className="pm-footer__links">
        <nav className="pm-footer__nav" aria-label="NCBI literature resources">
          <a href="https://www.ncbi.nlm.nih.gov/sites/entrez/">NCBI Literature Resources</a>
          <a href="https://www.ncbi.nlm.nih.gov/mesh/">MeSH</a>
          <a href="https://www.ncbi.nlm.nih.gov/pmc/">PMC</a>
          <a href="https://www.ncbi.nlm.nih.gov/books/">Bookshelf</a>
          <a href="https://www.nlm.nih.gov/web_policies.html">Disclaimer</a>
        </nav>
        <p className="pm-footer__note">
          The PubMed wordmark and PubMed logo are registered trademarks of the U.S. Department of Health and Human Services (HHS).
          Unauthorized use of these marks is strictly prohibited. This site is a personal English-study replica of the PubMed layout;
          all articles and questions here are original practice material.
        </p>
      </div>

      <div className="pm-footer__follow">FOLLOW NCBI</div>

      <div className="pm-footer__social" aria-label="Follow NCBI on social media">
        <span title="X"><XIcon /></span>
        <span title="Facebook"><FacebookIcon /></span>
        <span title="LinkedIn"><LinkedInIcon /></span>
        <span title="GitHub"><GitHubIcon /></span>
        <span title="RSS"><RssIcon /></span>
      </div>

      <div className="pm-footer__main">
        <div className="pm-footer__grid">
          <div className="pm-footer__col">
            <h3>Connect with NLM</h3>
            <div className="pm-footer__social-circles">
              <span title="X"><XIcon /></span>
              <span title="Facebook"><FacebookIcon /></span>
              <span title="YouTube"><YouTubeIcon /></span>
            </div>
          </div>
          <div className="pm-footer__col pm-footer__col--wide">
            <h3>National Library of Medicine</h3>
            <p>8600 Rockville Pike<br />Bethesda, MD 20894</p>
          </div>
          <div className="pm-footer__col">
            <a href="https://www.nlm.nih.gov/web_policies.html">Web Policies</a>
            <a href="https://www.nih.gov/institutes-nih/nih-office-director/office-communications-public-liaison/freedom-information-act-office">FOIA</a>
            <a href="https://www.hhs.gov/vulnerability-disclosure-policy/index.html">HHS Vulnerability Disclosure</a>
          </div>
          <div className="pm-footer__col">
            <button type="button" onClick={onSupport}>Help</button>
            <button type="button" onClick={onSupport}>Accessibility</button>
            <button type="button" onClick={onSupport}>Careers</button>
          </div>
        </div>
        <div className="pm-footer__legal">
          <a href="https://www.nlm.nih.gov/">NLM</a><span>|</span>
          <a href="https://www.nih.gov/">NIH</a><span>|</span>
          <a href="https://www.hhs.gov/">HHS</a><span>|</span>
          <a href="https://www.usa.gov/">USA.gov</a>
        </div>
      </div>
    </footer>
  )
}
