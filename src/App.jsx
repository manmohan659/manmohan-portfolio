import {
  links,
  samosaChaat,
  nativeSpecZ,
  lennySteps,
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
  <header className="wrap header">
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
        <p className="eyebrow violet">San Francisco · AI researcher, full-stack engineer</p>
        <h1 className="display hero-title">
          By day I build agents. After hours I train{' '}
          <span className="violet">models from scratch.</span>
        </h1>
        <p className="lede">
          I&apos;m Manmohan Sharma. At Lender Toolkit I build Lenny, the agent that gets a mortgage
          file ready to close. The rest of the time goes to a 1.38B parameter chat model, a
          foundation model for galaxy spectra and a drug discovery system.
        </p>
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
        width="800"
        height="800"
        alt="Manmohan Sharma sitting at a table under purple neon light, wearing a knit beanie"
      />
      <figcaption className="mono">
        <span>Engineer at Lender Toolkit</span>
        <span>MS in AI, USF</span>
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
      <a className="link muted" href={links.huggingFace}>Everything on Hugging Face</a>
    </div>

    <article className="card card-split">
      <div className="card-main stack-md">
        <p className="eyebrow amber">Language model · live</p>
        <h3 className="display title-xl">samosaChaat</h3>
        <p className="body-lg">
          A conversational model trained from scratch on 8× H100 GPUs. It searches the web, uses a
          calculator, can think out loud before answering, and knows a lot about Indian street
          food.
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
            <dd className="display stat-value">{stat.value}</dd>
            <dt>{stat.label}</dt>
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
            Give it the spectrum of a galaxy and it tells you how far away the galaxy is, or fills
            in the parts of the spectrum that are missing. Trained from scratch on 97,332 DESI
            spectra, in a 76M and a 296M parameter version.
          </p>
        </div>
        <Spectrum />
      </div>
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
          Redshift error (MAE) for the 76M model against AION-base. Lower is better.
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
          An autonomous system that hunts for molecules against the KRAS G12C cancer mutation,
          using GPU-accelerated docking steered by an AI-driven genetic algorithm.
        </p>
        <a className="link" href="https://github.com/manmohan659/autodock">GitHub</a>
      </article>
      <article className="card card-small card-dashed stack-sm">
        <p className="eyebrow violet">Circuit design</p>
        <h3 className="display title-md">DALL Concept Model</h3>
        <p className="grow">LLM techniques applied to circuit design optimization problems.</p>
        <span className="mono small amber status">In progress</span>
      </article>
    </div>
  </section>
);

const Work = () => (
  <section id="work" className="section">
    <h2 className="display section-title">Day job</h2>

    <article className="card card-violet stack-lg">
      <div className="lenny">
        <div className="lenny-head stack-xs">
          <p className="mono small">Feb 2026 – now · Lender Toolkit</p>
          <h3 className="display title-lenny">Lenny, the agent that closes loans</h3>
          <p className="strong">Full Stack Engineer</p>
        </div>
        <div className="lenny-body">
          <p>
            A loan officer says &quot;get the Smith file ready to close&quot; and one agent does the
            rest. It writes a plan on a Deep Agents harness over LangGraph, hands noisy work to
            subagents for guidelines, documents, income, title and conditions, and leaves
            fixed-order work to deterministic pipelines.
          </p>
          <p>
            Every tool call passes the same permission check as the person using it. Loans take
            weeks, so state is checkpointed in Postgres and the agent keeps a notebook per loan.
            Thumbs-downs, edited drafts and rejected approvals become test cases the next version
            is scored against.
          </p>
        </div>
      </div>
      <ol className="steps" aria-label="How a request moves through Lenny">
        {lennySteps.map((step, index) => (
          <li key={step}>
            <span className="mono">{String(index + 1).padStart(2, '0')}</span>
            {step}
          </li>
        ))}
      </ol>
    </article>

    <div className="roles">
      {pastRoles.map((role) => (
        <div className="role" key={role.period}>
          <p className="mono small dim role-period">{role.period}</p>
          <div className="role-title">
            <h3 className="display">{role.title}</h3>
            <p className="dim">{role.place}</p>
          </div>
          <p className="role-summary">{role.summary}</p>
        </div>
      ))}
    </div>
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
      <p className="mono small dim copyright">© 2026 Manmohan Sharma · San Francisco</p>
    </div>
  </footer>
);

const App = () => (
  <>
    <Header />
    <main id="top" className="wrap">
      <Hero />
      <Models />
      <Work />
      <Research />
    </main>
    <Footer />
  </>
);

export default App;
