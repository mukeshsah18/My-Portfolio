
import Search from './components/Search'
import { lazy, Suspense, useEffect, useState } from 'react'
import {
  Menu, X, Copy, ArrowUp, ArrowUpRight, CircleCheck, Database, Sun, Moon, ArrowRight, Download, Mail, MapPin, Send, Check,
  Code2, BrainCircuit, AudioLines, Globe, ExternalLink, Award, Eye, BookOpen,
} from 'lucide-react'
import {
  FaGithub, FaLinkedin, FaWhatsapp, FaFacebook, FaReact, FaNodeJs, FaPython, FaDocker,
  FaHtml5, FaCss3Alt, FaJava, FaGitAlt,
} from 'react-icons/fa'
import { SiTypescript, SiJavascript, SiPostgresql, SiSupabase, SiCplusplus } from 'react-icons/si'
import profileImage from './assets/profile.webp'
import logo from './assets/logo.svg'
import resume from './assets/resume.pdf'
import qr from './assets/qr.svg'
const ResumeModal = lazy(() => import('./components/ResumeModal'))
import PostModal from './components/PostModal'

const EMAIL = 'mukeshsahnp18@gmail.com'
const GITHUB = 'https://github.com/mukeshsah18'
const LINKEDIN = 'https://www.linkedin.com/in/mukeshsahnp18/'
const FACEBOOK = 'https://www.facebook.com/mukesh.kumar.sah.01'
const WHATSAPP = 'https://wa.me/9779828799438'
// Paste your Formspree (or similar) endpoint here, e.g. 'https://formspree.io/f/abcd1234'.
// While empty, the contact form falls back to opening the visitor's email app.
const FORM_ENDPOINT = ''

const links = [['Home', '#home'], ['About', '#about'], ['Focus', '#focus'], ['Projects', '#projects'], ['Stack', '#skills'], ['Articles', '#blog'], ['Journey', '#journey'], ['Contact', '#contact']]

// Blog posts. These are starter articles: replace or add your own (title, tag, date, read time, excerpt, body paragraphs).
const posts = [
  {
    tag: 'AI & Speech', date: 'Dec 2026', read: '3 min',
    title: 'How speech recognition turns sound into text',
    excerpt: 'From a microphone signal to MFCC features to words: a short tour of how a computer learns to listen.',
    body: [
      'Speech recognition starts with sound. A microphone records changes in air pressure as a signal, and the computer samples that signal thousands of times per second to turn it into a long list of numbers.',
      'Raw samples are hard for a model to learn from, so the audio is cut into very short frames, usually around 20 to 25 milliseconds, and converted into features such as spectrograms or MFCCs. These describe how the energy is spread across frequencies in a way that is close to how human hearing works. In Python, libraries like Librosa make this feature extraction simple.',
      'A neural network then maps the sequence of features to characters or words, and a language model helps pick the most likely sentence when sounds are ambiguous. Results depend heavily on clean audio, varied training data, and how well the system handles accents and background noise.',
    ],
  },
  {
    tag: 'AI & Education', date: 'Dec 2026', read: '3 min',
    title: 'Online exams and AI proctoring: what it can and cannot do',
    excerpt: 'Why remote exams need extra checks, how several signals work better than one, and why humans stay in the loop.',
    body: [
      'When an exam moves online, there is no invigilator in the room, so integrity has to be checked in other ways. A proctoring system watches signals during the test and flags unusual behaviour for a person to review.',
      'AI can combine several signals: the camera (is a face present, is more than one person visible, where is the head turned), the screen (tab or window switching), and the audio (speech or other voices nearby). Using more than one signal, often called a multimodal approach, helps reduce the false alarms that any single signal would produce on its own.',
      'A good system flags rather than punishes. A flag should lead to human review, and the design needs to respect privacy and consent, and to work fairly across different lighting, skin tones, accents and internet connections.',
    ],
  },
  {
    tag: 'Web Development', date: 'Dec 2026', read: '3 min',
    title: 'React basics: the three ideas worth learning first',
    excerpt: 'Components, props and state, and the habits that keep a small React project easy to grow.',
    body: [
      'React builds a screen out of components: small, reusable functions that return markup. Instead of one huge page, you break the interface into pieces such as a navbar, a card, or a form, and combine them.',
      'Props are the inputs a component receives from its parent, and state is data that changes over time and makes the component update when it does. A useful habit is to keep state as close as possible to where it is used, and only lift it up when several components need to share it.',
      'Hooks like useState and useEffect let function components hold state and run side effects, such as fetching data. Always clean up what an effect starts, like timers or event listeners. The fastest way to learn is to build small projects and read the errors carefully.',
    ],
  },
]

const tiles = [['Web', 'React · Node.js'], ['AI & ML', 'Python'], ['Speech', 'Librosa · MFCC'], ['Data', 'PostgreSQL · Supabase']]

const focus = [
  { icon: Globe, title: 'Web development', tag: 'React · JavaScript', text: 'Responsive, clean interfaces built with React and modern JavaScript.', points: ['Reusable components', 'Mobile-friendly layouts', 'Accessible controls'], flow: ['UI', 'State', 'API'] },
  { icon: BrainCircuit, title: 'AI & machine learning', tag: 'Python · ML', text: 'Learning how intelligent systems work and applying them to real problems.', points: ['Model fundamentals', 'Working with data', 'Multimodal ideas'], flow: ['Data', 'Model', 'Result'] },
  { icon: AudioLines, title: 'Speech recognition', tag: 'Librosa · Audio', text: 'Audio feature extraction and speech-to-text for my final-year project.', points: ['Framing and MFCCs', 'Spectrogram features', 'Exam proctoring use'], flow: ['Audio', 'MFCC', 'Text'] },
  { icon: Database, title: 'Backend & databases', tag: 'Node.js · PostgreSQL', text: 'Server code and data storage behind the web apps I build and study.', points: ['Node.js services', 'PostgreSQL and Supabase', 'Git and Docker tooling'], flow: ['Request', 'Server', 'Database'] },
]

const stack = {
  Languages: [[SiJavascript, 'JavaScript'], [SiTypescript, 'TypeScript'], [FaPython, 'Python'], [FaJava, 'Java'], [SiCplusplus, 'C / C++'], [FaHtml5, 'HTML5'], [FaCss3Alt, 'CSS3']],
  Frameworks: [[FaReact, 'React.js'], [FaNodeJs, 'Node.js']],
  Databases: [[SiPostgresql, 'PostgreSQL'], [SiSupabase, 'Supabase']],
  'AI & ML': [[BrainCircuit, 'Machine Learning'], [AudioLines, 'Librosa'], [FaPython, 'Python']],
  Tools: [[FaGitAlt, 'Git'], [FaGithub, 'GitHub'], [FaDocker, 'Docker']],
}

// For each project, add: github (repo URL), demo (live URL) and image (import a screenshot from ./assets).
// Links and screenshots only appear once you fill them in.
const projects = [
  {
    type: 'Frontend', icon: Globe, github: '', demo: '', image: '', title: 'Personal Portfolio Website', tech: ['React.js', 'JavaScript', 'CSS'],
    text: 'A responsive portfolio showcasing my education, technical skills, projects and journey as an aspiring Computer Engineer.'
  },
  {
    type: 'Full Stack', icon: Code2, github: '', demo: '', image: '', status: 'In progress', title: 'Online Examination Portal', tech: ['React.js', 'Node.js', 'Database'],
    text: 'A full-stack web application concept designed to support online examinations, digital assessments and examination management.'
  },
  {
    type: 'Artificial Intelligence', icon: BrainCircuit, github: '', demo: '', image: '', status: 'In progress', title: 'AI Examination Proctoring System', tech: ['Python', 'AI / ML', 'Speech Recognition', 'Librosa'],
    text: 'Final-year project: a multimodal AI framework for real-time online exam proctoring and cheating detection. My contribution is speech recognition.'
  },
]

const journey = [
  {
    short: 'B.E.', date: '2023 – 2027 (expected)', title: 'Bachelor in Computer Engineering', place: 'IOE Purwanchal Campus, Dharan-8 · Tribhuvan University',
    text: 'Studying computer engineering with an interest in software development, artificial intelligence and emerging technologies.'
  },
  {
    short: 'DEV', date: 'Ongoing', title: 'Personal projects & development', place: 'Independent learning',
    text: 'Building practical projects with React.js, JavaScript and modern web technologies to strengthen frontend and problem-solving skills.'
  },
  {
    short: 'AI', date: 'Ongoing', title: 'Technical learning', place: 'Self development',
    text: 'Expanding knowledge in Artificial Intelligence, Machine Learning and Cybersecurity through structured learning and hands-on practice.'
  },
  {
    short: '+2', date: 'SEE & Higher Secondary (+2)', title: 'Science: Mathematics and Computer Science', place: 'Mithila Institute of Technology',
    text: 'Completed school and higher secondary education in the Faculty of Science.'
  },
]

// Add real certificates here, e.g. { title: 'Course name', issuer: 'Platform', year: '2026', link: 'https://...' }
// The section stays hidden while this list is empty.
const certificates = []

export default function App() {
  const [open, setOpen] = useState(false)
  const [tab, setTab] = useState('All')
  const [status, setStatus] = useState('')
  const [resumeOpen, setResumeOpen] = useState(false)
  const [post, setPost] = useState(null)
  const [scrolled, setScrolled] = useState(false)
  const [copied, setCopied] = useState('')
  const [filter, setFilter] = useState('All')
  const [topic, setTopic] = useState('All')
  const [theme, setTheme] = useState(() => {
    try { return localStorage.getItem('site-theme') || 'light' } catch { return 'light' }
  })

  useEffect(() => {
    document.documentElement.dataset.theme = theme
    try { localStorage.setItem('site-theme', theme) } catch { /* storage blocked */ }
  }, [theme])

  // scroll progress bar + nav shadow
  useEffect(() => {
    const bar = document.getElementById('progress')
    const onScroll = () => {
      const h = document.documentElement
      const max = h.scrollHeight - h.clientHeight
      if (bar) bar.style.transform = `scaleX(${max > 0 ? h.scrollTop / max : 0})`
      setScrolled(h.scrollTop > 8)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const copy = (text) => navigator.clipboard?.writeText(text).then(() => { setCopied(text); setTimeout(() => setCopied(''), 1500) })
  const copyBtn = (text) => (
    <button className="copybtn" onClick={() => copy(text)} aria-label={`Copy ${text}`}>{copied === text ? <Check size={14} /> : <Copy size={14} />}</button>
  )
  const jump = (id) => () => { window.location.hash = ''; window.location.hash = id }
  const searchItems = [
    ...links.map(([title, h]) => ({ title, type: 'Section', words: '', go: jump(h) })),
    ...projects.map((p) => ({ title: p.title, type: 'Project', words: `${p.text} ${p.tech.join(' ')}`, go: () => { setFilter('All'); jump('#projects')() } })),
    ...posts.map((p) => ({ title: p.title, type: 'Article', words: `${p.tag} ${p.excerpt}`, go: () => setPost(p) })),
    ...Object.entries(stack).flatMap(([group, list]) => list.map(([, title]) => ({ title, type: 'Skill', words: group, go: () => { setTab(group); jump('#skills')() } }))),
  ].filter((x, i, all) => all.findIndex((y) => y.title === x.title && y.type === x.type) === i)
  const shownProjects = projects.filter((p) => filter === 'All' || p.type === filter)
  const shownPosts = posts.filter((p) => topic === 'All' || p.tag === topic)
  const tools = Object.entries(stack)
    .filter(([k]) => tab === 'All' || k === tab)
    .flatMap(([k, list]) => list.map(([I, n]) => [I, n, k]))
    .filter((x, i, all) => all.findIndex((y) => y[1] === x[1]) === i)

  const send = async (e) => {
    e.preventDefault()
    const form = e.currentTarget
    const f = new FormData(form)
    if (!FORM_ENDPOINT) {
      const body = `Name: ${f.get('name')}\nEmail: ${f.get('email')}\n\n${f.get('message')}`
      window.location.href = `mailto:${EMAIL}?subject=${encodeURIComponent(f.get('subject'))}&body=${encodeURIComponent(body)}`
      return
    }
    setStatus('sending')
    try {
      const r = await fetch(FORM_ENDPOINT, { method: 'POST', body: f, headers: { Accept: 'application/json' } })
      if (r.ok) { setStatus('sent'); form.reset() } else setStatus('error')
    } catch { setStatus('error') }
  }

  const filters = (options, value, set) => (
    <div className="filters">
      {options.map((o) => <button key={o} aria-pressed={value === o} onClick={() => set(o)}>{o}</button>)}
    </div>
  )

  const head = (kicker, title, text, extra) => (
    <div className="head">
      <div><small className="kicker">{kicker}</small><h2>{title}</h2></div>
      <div className="aside"><p>{text}</p>{extra}</div>
    </div>
  )

  return (
    <>
      <div id="progress" aria-hidden="true" />
      <header className={`nav${scrolled ? ' scrolled' : ''}`}>
        <div className="wrap">
          <a href="#home" className="logo"><img src={logo} alt="" /><span>Mukesh<small>Computer Engineering Student</small></span></a>
          <nav className={open ? 'open' : ''}>
            {links.map(([l, h]) => <a key={l} href={h} onClick={() => setOpen(false)}>{l}</a>)}
          </nav>
          <div className="nav-r">
            <Search items={searchItems} />
            <button className="round" onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')} aria-label="Switch color theme">
              {theme === 'dark' ? <Sun size={16} /> : <Moon size={16} />}
            </button>
            <button className="btn sm" onClick={() => setResumeOpen(true)}><Eye size={14} /> Resume</button>
            <a href="#contact" className="btn sm hide-sm">Contact me <ArrowUpRight size={14} /></a>
            <button className="round menu" onClick={() => setOpen(!open)} aria-label="Toggle menu" aria-expanded={open}>
              {open ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </div>
      </header>

      <main>
        <div id="home" className="hero">
          <div className="wrap">
            <div>
              <h1>Building Web Apps and <em>AI &amp; Speech</em> Projects.</h1>
              <p className="lead">I'm Mukesh Kumar Sah, a computer engineering student. I build responsive web applications and explore AI, with a focus on speech recognition for online exam proctoring.</p>
              <div className="cta">
                <a href="#contact" className="btn">Get in touch <ArrowRight size={16} /></a>
                <a href="#blog" className="btn out"><BookOpen size={16} /> Read my articles</a>
              </div>
              <ul className="tiles">
                {tiles.map(([t, d]) => <li key={t}><CircleCheck size={16} /><div><strong>{t}</strong>{d}</div></li>)}
              </ul>
            </div>
            <div className="side">
              <aside className="card access">
                <div className="bar"><h3>Get direct access</h3><span className="badge">Open to internships</span></div>
                <div className="row"><i><Mail size={17} /></i><a href={`mailto:${EMAIL}`}>{EMAIL}</a>{copyBtn(EMAIL)}</div>
                <div className="row"><i><FaWhatsapp size={17} /></i><a href={WHATSAPP} target="_blank" rel="noreferrer">+977 9828799438</a>{copyBtn('+977 9828799438')}</div>
                <div className="row"><i><FaGithub size={17} /></i><a href={GITHUB} target="_blank" rel="noreferrer">GitHub Profile</a>{copyBtn(GITHUB)}</div>
                <div className="row"><i><FaLinkedin size={17} /></i><a href={LINKEDIN} target="_blank" rel="noreferrer">LinkedIn profile</a>{copyBtn(LINKEDIN)}</div>
                <div className="row"><i><MapPin size={17} /></i><span>Dharan, Nepal</span></div>
              </aside>
              <a className="banner" href={resume} download="Mukesh_Resume.pdf"><Download size={20} /><span><b>Download my resume</b>Education, skills and projects in one PDF.</span></a>
            </div>
          </div>
        </div>

        <section id="about" className="about-sec">
          <div className="wrap">
            <small className="kicker">About me</small>
            <h2>Hello, I'm Mukesh</h2>
            <div className="card about">
              <img src={profileImage} alt="Mukesh" />
              <div>
                <p>I'm studying computer engineering at IOE Purwanchal Campus, graduating in 2027. I learn by building real projects and turning complex problems into simple interfaces.</p>
                <ul className="chk">
                  {['Responsive web interfaces', 'Final-year AI proctoring project', 'Hands-on learning', 'Clear and honest communication'].map((t) => (
                    <li key={t}><CircleCheck size={16} /> {t}</li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        <section id="focus" className="sec white">
          <div className="wrap">
            {head('01 / Focus areas', 'Four areas. One habit: keep building.', 'What I am putting my time into, from the interface down to the database.')}
            <div className="grid two">
              {focus.map(({ icon: I, ...f }) => (
                <article className="card" key={f.title}>
                  <div className="ctop"><i className="ibox"><I size={20} /></i><div><small>{f.tag}</small><h3>{f.title}</h3></div></div>
                  <p>{f.text}</p>
                  <ul className="points">{f.points.map((p) => <li key={p}>{p}</li>)}</ul>
                  <a className="btn sm end" href="#contact"><Mail size={14} /> Connect</a>
                  <div className="flow">{f.flow.map((n) => <span key={n}>{n}</span>)}</div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="journey" className="sec white">
          <div className="wrap">
            {head('02 / Journey', 'My journey so far', 'Education and self-directed learning.')}
            <ol className="grid two">
              {journey.map((x) => (
                <li className="card" key={x.title}>
                  <small className="tag">{x.date}</small>
                  <h3>{x.title}</h3>
                  <b>{x.place}</b>
                  <p>{x.text}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section id="blog" className="sec">
          <div className="wrap">
            {head('03 / Articles & notes', 'Writing from my desk', 'Short notes on AI, speech recognition and web development.', filters(['All', ...new Set(posts.map((p) => p.tag))], topic, setTopic))}
            <div className="grid two">
              {shownPosts.map((p, i) => (
                <article className={`card${i === 0 ? ' feature' : ''}`} key={p.title}>
                  <div className="bar"><span className="badge">{p.tag}</span><small>{p.read} read</small></div>
                  <h3>{p.title}</h3>
                  <p>{p.excerpt}</p>
                  <button className="rlink" onClick={() => setPost(p)}>Read article <ArrowRight size={14} /></button>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="projects" className="sec">
          <div className="wrap">
            {head('04 / Projects', 'What I am building', 'A mix of finished work and ideas still in progress.', filters(['All', ...projects.map((p) => p.type)], filter, setFilter))}
            <div className="grid">
              {shownProjects.map(({ icon: I, ...pr }) => (
                <article className="card proj" key={pr.title}>
                  {pr.image && <img className="shot" src={pr.image} alt={`${pr.title} screenshot`} />}
                  <div className="bar"><i className="ibox"><I size={20} /></i><span className="badge">{pr.type}{pr.status ? `, ${pr.status.toLowerCase()}` : ''}</span></div>
                  <h3>{pr.title}</h3>
                  <p>{pr.text}</p>
                  <ul className="chips">{pr.tech.map((t) => <li key={t}>{t}</li>)}</ul>
                  {(pr.github || pr.demo) && (
                    <div className="plinks">
                      {pr.github && <a href={pr.github} target="_blank" rel="noreferrer"><FaGithub /> Code</a>}
                      {pr.demo && <a href={pr.demo} target="_blank" rel="noreferrer"><ExternalLink size={15} /> Live demo</a>}
                    </div>
                  )}
                </article>
              ))}
            </div>
            <div className="more">
              <a href={GITHUB} target="_blank" rel="noreferrer" className="btn out"><FaGithub size={16} /> See all my code on GitHub</a>
            </div>
          </div>
        </section>

        <section id="skills" className="sec">
          <div className="wrap">
            {head('05 / Technology stack', 'Tools I work with', 'Tools I use and am learning.', filters(['All', ...Object.keys(stack)], tab, setTab))}
            <ul className="stk">
              {tools.map(([I, n, k]) => <li className="card" key={n}><I /><div><strong>{n}</strong><span>{k}</span></div></li>)}
            </ul>
          </div>
        </section>

        {certificates.length > 0 && (
          <section className="sec">
            <div className="wrap">
              {head('Certificates', 'Certificates', 'Courses and achievements I have completed.')}
              <div className="grid">
                {certificates.map((c) => (
                  <article className="card" key={c.title}>
                    <h3><Award size={18} /> {c.title}</h3>
                    <p>{c.issuer}{c.year ? `, ${c.year}` : ''}</p>
                    {c.link && <a className="rlink" href={c.link} target="_blank" rel="noreferrer">View certificate</a>}
                  </article>
                ))}
              </div>
            </div>
          </section>
        )}

        <section id="contact" className="sec">
          <div className="wrap collab">
            <div className="card">
              <small className="kicker">Direct channels</small>
              <h3 className="ptitle">Reach me here</h3>
              {[[Mail, EMAIL, 'Internships and projects', `mailto:${EMAIL}`], [FaWhatsapp, 'WhatsApp', 'Quick questions', WHATSAPP], [FaGithub, 'GitHub', 'Code and projects', GITHUB], [FaLinkedin, 'LinkedIn', 'Professional profile', LINKEDIN], [FaFacebook, 'Facebook', 'Social', FACEBOOK]].map(([I, t, d, href]) => (
                <a className="chan" key={t} href={href} target="_blank" rel="noreferrer"><i><I size={16} /></i><span><b>{t}</b>{d}</span><ArrowUpRight size={15} /></a>
              ))}
            </div>
            <div className="card">
              <small className="kicker">Send a message</small>
              <h3 className="ptitle">Tell me about your project</h3>
              <form className="form" onSubmit={send}>
                <label>Name<input name="name" placeholder="Your name" required /></label>
                <label>Email<input name="email" type="email" placeholder="you@email.com" required /></label>
                <label className="full">Subject<input name="subject" placeholder="What is this about?" required /></label>
                <label className="full">Message<textarea name="message" rows="4" placeholder="Tell me more" required /></label>
                <button className="btn" type="submit" disabled={status === 'sending'}>{status === 'sending' ? 'Sending...' : 'Send message'} <Send size={14} /></button>
                <p className="full fstatus" role="status" aria-live="polite">
                  {status === 'sent' && 'Thanks! Your message was sent.'}
                  {status === 'error' && `Something went wrong. Please email ${EMAIL} instead.`}
                </p>
              </form>
            </div>
          </div>
        </section>
      </main>

      <a className="float" href={WHATSAPP} target="_blank" rel="noreferrer" aria-label="Chat on WhatsApp"><FaWhatsapp size={18} /> WhatsApp me</a>

      {post && <PostModal post={post} onClose={() => setPost(null)} />}

      {resumeOpen && (
        <Suspense fallback={null}>
          <ResumeModal src={resume} onClose={() => setResumeOpen(false)} />
        </Suspense>
      )}

      <footer>
        <div className="wrap fg">
          <div>
            <a href="#home" className="logo"><img src={logo} alt="" />Mukesh</a>
            <p>Computer engineering student at IOE Purwanchal Campus, Dharan. I build web applications, study AI and enjoy turning complex problems into simple interfaces.</p>
            <div className="soc">
              <a href={GITHUB} target="_blank" rel="noreferrer" aria-label="GitHub"><FaGithub /></a>
              <a href={LINKEDIN} target="_blank" rel="noreferrer" aria-label="LinkedIn"><FaLinkedin /></a>
              <a href={WHATSAPP} target="_blank" rel="noreferrer" aria-label="WhatsApp"><FaWhatsapp /></a>
              <a href={FACEBOOK} target="_blank" rel="noreferrer" aria-label="Facebook"><FaFacebook /></a>
            </div>
          </div>
          <div>
            <h4>Explore</h4>
            <ul>{links.map(([l, h]) => <li key={l}><a href={h}>{l}</a></li>)}</ul>
          </div>
          <div>
            <h4>Focus</h4>
            <ul><li>Web development</li><li>AI & ML</li><li>Speech recognition</li><li>Software engineering</li></ul>
          </div>
          <div className="card qr">
            <img src={qr} alt="QR code for mukeshsah1.com.np" />
            <p>Scan to visit <b>mukeshsah1.com.np</b></p>
          </div>
        </div>
        <div className="copy">© {new Date().getFullYear()} Mukesh. All rights reserved. <a href="#home">Top <ArrowUp size={12} /></a></div>
      </footer>
    </>
  )
}
