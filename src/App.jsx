import {
  links,
  samosaChaat,
  nativeSpecZ,
  currentRole,
  year,
  introduction,
  pastRoles,
  education,
  paper,
} from './content';

const Arrow = () => (
  <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M7 17L17 7M8 7h9v9" />
  </svg>
);

const Header = () => (
  <header className="wrap header" id="top">
    <a className="wordmark" href="#top">
      manmohan<span className="amber">.</span>
    </a>
    <nav className="nav" aria-label="Sections">
      <a href="#models">Models</a>
      <a href="#work">Work</a>
      <a href="#research">Research</a>
      <a className="btn btn-outline btn-small" href="#contact">Get in touch</a>
    </nav>
  </header>
);

const Hero = () => (
  <section className="hero">
    <div className="hero-text">
      <div className="stack-lg">
        <p className="eyebrow violet">San Diego · AI researcher &amp; engineer</p>
        <h1 className="display hero-title">
          <span>By day I build agents.</span>{' '}
          <span>After hours I train</span>{' '}
          <span className="violet">models from scratch.</span>
        </h1>
        <p className="lede">{introduction}</p>
      </div>
      <div className="actions">
        <a className="btn btn-amber" href={links.chat}>
          Chat with samosaChaat <Arrow />
        </a>
        <a className="btn btn-outline" href="#contact">Get in touch</a>
      </div>
    </div>
    <figure className="portrait">
      <img
        src="/images/portrait.jpg"
        srcSet="/images/profile.webp 480w, /images/portrait.jpg 800w"
        sizes="(max-width: 760px) calc(100vw - 40px), 420px"
        width="800"
        height="800"
        alt="Manmohan Sharma sitting at a table under purple neon light, wearing a knit beanie"
      />
      <figcaption className="mono">
        <span>Lender Toolkit</span>
        <span>MSCS · USF</span>
      </figcaption>
    </figure>
  </section>
);

const Spectrum = () => (
  <svg
    className="spectrum"
    role="img"
    aria-label="A galaxy spectrum: a noisy line with sharp emission peaks, one section left blank for the model to reconstruct"
    viewBox="0 0 420 112"
    fill="none"
  >
    <path d="M0 78l12-4 10 6 12-9 10 5 9-3 6-52 6 54 12-5 11 7 12-8 10 4 8-2 5-30 5 31 12-3 10 5" stroke="#B6A6FF" strokeWidth="2" strokeLinejoin="round" />
    <path d="M197 76l14-5 12 6 14-8 12 5 14-6 12 4" stroke="#FFB454" strokeWidth="2" strokeDasharray="4 5" strokeLinejoin="round" />
    <path d="M275 72l12 5 10-7 8 3 6-44 6 46 12-6 11 5 12-7 10 6 12-4 16 3 20-2" stroke="#B6A6FF" strokeWidth="2" strokeLinejoin="round" />
    <path d="M0 104h420" stroke="#3A3360" />
  </svg>
);

const Models = () => (
  <section id="models" className="section">
    <div className="section-head">
      <h2 className="display section-title">Things I trained</h2>
      <a className="link muted" href={links.huggingFace}>Hugging Face ↗</a>
    </div>

    <article className="card card-split">
      <div className="card-main stack-md">
        <p className="eyebrow amber">Language model</p>
        <h3 className="display title-xl">samosaChaat</h3>
        <p className="body-lg">
          I trained a language model from scratch on 5.8 billion tokens, then taught it
          to use tools. Ask it a question and it can search the web or reach for a calculator.
        </p>
        <div className="actions actions-center">
          <a className="btn btn-light" href={links.chat}>Start chatting</a>
          <a className="link" href={samosaChaat.github}>GitHub</a>
          <a className="link" href={samosaChaat.weights}>Weights</a>
        </div>
      </div>
      <dl className="stats">
        {samosaChaat.stats.map((stat) => (
          <div className="tile" key={stat.label}>
            <dt>{stat.label}</dt>
            <dd className="display stat-value">{stat.value}</dd>
          </div>
        ))}
      </dl>
    </article>

    <article className="card stack-xl">
      <div className="card-split card-split-end">
        <div className="card-main stack-md">
          <p className="eyebrow violet">Astrophysics · foundation model</p>
          <h3 className="display title-lg">NativeSpecZ</h3>
          <p className="body-lg">
            What can a model learn from starlight? I trained two transformers on 97,000
            galaxy spectra from DESI to estimate redshift and reconstruct missing parts of a spectrum.
          </p>
        </div>
        <Spectrum />
      </div>
      <p className="body-lg comparison">
        Then I tested the smaller model on data from other telescopes. It beat AION-base
        on VIPERS, but the advantage reversed on SDSS.
      </p>
      <div className="results">
        {nativeSpecZ.results.map((result) => (
          <div className="tile tile-result" key={result.dataset}>
            <p className="mono small dim">{result.dataset}</p>
            <p className="display result-value">
              {result.ours} <span>vs {result.aion}</span>
            </p>
            <p className="small">{result.verdict}</p>
          </div>
        ))}
      </div>
      <div className="card-foot">
        <p className="small dim">
          Mean absolute redshift error. NativeSpecZ 76M vs AION-base. Lower is better.
        </p>
        <div className="link-row">
          {nativeSpecZ.models.map((model) => (
            <a className="link" href={model.href} key={model.href}>{model.label}</a>
          ))}
        </div>
      </div>
    </article>

    <div className="pair">
      <article className="card card-small stack-sm">
        <p className="eyebrow violet">Drug discovery</p>
        <h3 className="display title-md">AutoDock</h3>
        <p className="grow">
          I used GPU docking to compare how candidate molecules fit into a protein’s binding site.
        </p>
        <a className="link" href="https://github.com/manmohan659/autodock">GitHub</a>
      </article>
      <article className="card card-small card-dashed stack-sm">
        <p className="eyebrow violet">Model evaluation</p>
        <h3 className="display title-md">BrowserEval</h3>
        <p className="grow">I built a benchmark runner and reports to compare language models on accuracy, latency, token use and memory.</p>
        <div className="link-row">
          <a className="link" href="https://github.com/Cloud-Code-AI/BrowserEval/pull/10">Runner</a>
          <a className="link" href="https://github.com/Cloud-Code-AI/BrowserEval/pull/16">Reports</a>
        </div>
      </article>
    </div>
  </section>
);

const Work = () => (
  <section id="work" className="section">
    <h2 className="display section-title">Work</h2>

    <ol className="roles" aria-label="Employment history">
      {[currentRole, ...pastRoles].map((role) => (
        <li className="role" key={role.period} aria-current={role === currentRole ? 'true' : undefined}>
          <p className="mono small dim role-period">{role.period}</p>
          <div className="role-title">
            <h3 className="display">{role.title}</h3>
            <p className="dim">{role.place}</p>
          </div>
          <p className="role-summary">{role.summary}</p>
        </li>
      ))}
    </ol>
  </section>
);

const Research = () => (
  <section id="research" className="section research">
    <div className="research-paper stack-sm">
      <p className="eyebrow violet">Published research</p>
      <h2 className="display title-paper">{paper.title}</h2>
      <p className="paper-summary">{paper.summary}</p>
      <a className="link" href={paper.href}>Read the paper</a>
    </div>
    <div className="research-education stack-sm">
      <p className="eyebrow violet">Education</p>
      {education.map((item) => (
        <div key={item.degree}>
          <h3 className="degree">{item.degree}</h3>
          <p className="dim">{item.school}</p>
        </div>
      ))}
    </div>
  </section>
);

const Footer = () => (
  <footer id="contact" className="footer">
    <div className="wrap footer-inner">
      <h2 className="display footer-title">
        Building something with models? <span className="amber">Say hi.</span>
      </h2>
      <div className="actions">
        <a className="btn btn-amber" href={links.email}>Email me</a>
        <a className="btn btn-outline" href={links.github}>GitHub</a>
        <a className="btn btn-outline" href={links.huggingFace}>Hugging Face</a>
        <a className="btn btn-outline" href={links.linkedin}>LinkedIn</a>
        <a className="btn btn-outline" href={links.x}>X</a>
      </div>
      <p className="mono small dim copyright">© {year} Manmohan Sharma · San Diego</p>
    </div>
  </footer>
);

const App = () => (
  <>
    <Header />
    <main className="wrap">
      <Hero />
      <Models />
      <Work />
      <Research />
    </main>
    <Footer />
  </>
);

export default App;
