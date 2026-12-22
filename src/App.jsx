import { lazy, Suspense, useEffect, useState } from 'react'
import {
  Menu, X, ArrowRight, Download, Mail, MapPin, Send, Check,
  GraduationCap, Code2, BrainCircuit, AudioLines, Globe, ExternalLink, Award, Eye, BookOpen,
} from 'lucide-react'
import {
  FaGithub, FaLinkedin, FaWhatsapp, FaFacebook, FaReact, FaNodeJs, FaPython, FaDocker,
  FaHtml5, FaCss3Alt, FaJava, FaGitAlt,
} from 'react-icons/fa'
import { SiTypescript, SiJavascript, SiPostgresql, SiSupabase, SiCplusplus } from 'react-icons/si'
import profileImage from './assets/profile.png'
import resume from './assets/resume.pdf'
import Typewriter from './components/Typewriter'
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

const links = [['Home', '#home'], ['About', '#about'], ['Skills', '#skills'], ['Projects', '#projects'], ['Blog', '#blog'], ['Journey', '#journey'], ['Contact', '#contact']]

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

const roles = ['Computer Enigneering Student','Web Developer', 'Learnenr']

const heroStats = [['2027', 'Graduating'], ['B.E.', 'Computer Engineering'], ['AI', 'Final-year focus'], ['React', 'Main stack']]

// const focus = [
//   ['Web Development', 'Responsive, clean interfaces built with React and modern JavaScript.'],
//   ['AI & Machine Learning', 'Learning how intelligent systems work and applying them to real problems.'],
//   ['Speech Recognition', 'Audio feature extraction and speech-to-text for my final-year project.'],
// ]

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
  const [tab, setTab] = useState('Languages')
  const [j, setJ] = useState(0)
  const [status, setStatus] = useState('')
  const [resumeOpen, setResumeOpen] = useState(false)
  const [post, setPost] = useState(null)
  const [scrolled, setScrolled] = useState(false)
  const cur = journey[j]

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

  // reveal-on-scroll
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const sel = '.band .c3, .statement, .about > *, .chk li, .tabs, .stk, .title, .jny, .thumbs, .collab > *, #projects .c3, #blog .c3, .fg > *'
    const els = [...document.querySelectorAll(sel)]
    const io = new IntersectionObserver((entries) => {
      entries.forEach((en) => {
        if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target) }
      })
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' })
    els.forEach((el, i) => {
      el.classList.add('rv')
      el.style.setProperty('--d', `${(i % 4) * 0.09}s`)
      io.observe(el)
    })
    return () => io.disconnect()
  }, [])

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

  return (
    <>
      <div id="progress" aria-hidden="true" />
      <header className={`nav${scrolled ? ' scrolled' : ''}`}>
        <div className="wrap">
          <a href="#home" className="logo">Mukesh</a>
          <nav className={open ? 'open' : ''}>
            {links.map(([l, h]) => <a key={l} href={h} onClick={() => setOpen(false)}>{l}</a>)}
          </nav>
          <div className="nav-r">
            <button className="btn out plain nb" onClick={() => setResumeOpen(true)}><Eye size={14} /> Resume</button>
            <a href={resume} download="Mukesh_Resume.pdf" className="btn out icon nb" aria-label="Download resume" title="Download resume"><Download size={14} /></a>
            <a href="#contact" className="btn plain nb hide-sm">Get in touch</a>
            <button className="menu" onClick={() => setOpen(!open)} aria-label="Toggle menu" aria-expanded={open}>
              {open ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </div>
      </header>

      <main id="top">
        <div id="home" className="hero">
          <div className="wrap">
            <div className="hero-t">
              <h1><small>Hello!</small>I'm Mukesh Kumar Sah</h1>
              <p className="role">I'm <Typewriter words={roles} /></p>
              <p>I'm a computer engineering student who builds responsive web applications and explores AI, with a focus on speech recognition for online exam proctoring.</p>
              <div className="cta">
                <a href="#projects" className="btn">See my projects <span className="ar"><ArrowRight size={16} /></span></a>
                <button className="btn out plain" onClick={() => setResumeOpen(true)}><Eye size={16} /> View resume</button>
              </div>
              <p className="avail"><i /> Open to internships and junior roles</p>
            </div>
            <div className="hero-i">
              <i className="deco d1" /><i className="deco d2" />
              <div className="photo"><img src={profileImage} alt="Mukesh Kumar Sah" /></div>
              <ul className="hstats">
                {heroStats.map(([n, l]) => <li key={l}><strong>{n}</strong>{l}</li>)}
              </ul>
            </div>
          </div>
        </div>

        <div className="band">
          <div className="wrap">
            {/* <div className="cards3">
              {focus.map(([t, d]) => (
                <article className="c3" key={t}><h3>{t} <ArrowRight size={18} /></h3><p>{d}</p></article>
              ))}
            </div> */}
            <p className="statement">I build <span>clean web interfaces</span>, study <span>AI</span> and learn by shipping real projects. Here is what I have made so far.</p>
          </div>
        </div>

        <section id="about" className="sec">
          <div className="wrap about">
            <img src={profileImage} alt="Mukesh Kumar Sah" />
            <div>
              <small>HELLO THERE!</small>
              <h2>About me</h2>
              <ul className="chk">
                {['Responsive web interfaces', 'Final-year AI proctoring project', 'Hands-on learning with real projects', 'Computer Engineering, IOE Purwanchal', 'Clear and honest communication', 'Always learning something new'].map((t) => (
                  <li key={t}><Check size={18} /> {t}</li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        <section id="skills" className="sec" style={{ background: 'var(--mint2)' }}>
          <div className="wrap">
            <div className="title"><h2>Technology stack</h2><p>I pick the right tool for the problem, and keep learning new ones.</p></div>
            <div className="tabs" role="tablist">
              {Object.keys(stack).map((k) => (
                <button key={k} role="tab" aria-selected={tab === k} className="tab" onClick={() => setTab(k)}>{k}</button>
              ))}
            </div>
            <ul className="stk" key={tab}>
              {stack[tab].map(([I, n]) => <li key={n}><I />{n}</li>)}
            </ul>
          </div>
        </section>

        <section id="projects" className="sec">
          <div className="wrap">
            <div className="title"><h2>Projects</h2><p>A mix of finished work and ideas still in progress.</p></div>
            <div className="cards3" style={{ marginTop: 0 }}>
              {projects.map(({ icon: I, ...pr }) => (
                <article className="c3 proj" key={pr.title}>
                  <div className="shot">
                    {pr.image ? <img src={pr.image} alt={`${pr.title} screenshot`} /> : <I size={40} />}
                  </div>
                  <small className="ptype">{pr.type}{pr.status ? ` · ${pr.status}` : ''}</small>
                  <h3>{pr.title}</h3>
                  <p>{pr.text}</p>
                  <p className="ptech">{pr.tech.join(' · ')}</p>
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
              <a href={GITHUB} target="_blank" rel="noreferrer" className="btn out plain"><FaGithub size={16} /> See all my code on GitHub</a>
            </div>
          </div>
        </section>

        <section id="blog" className="sec" style={{ background: 'var(--mint2)' }}>
          <div className="wrap">
            <div className="title"><h2>Blog</h2><p>Short notes on AI, speech recognition and web development.</p></div>
            <div className="cards3" style={{ marginTop: 0 }}>
              {posts.map((p) => (
                <article className="c3 post-card" key={p.title}>
                  <small className="ptype">{p.tag} · {p.date} · {p.read} read</small>
                  <h3>{p.title}</h3>
                  <p>{p.excerpt}</p>
                  <button className="rlink" onClick={() => setPost(p)}><BookOpen size={15} /> Read article <ArrowRight size={14} /></button>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="journey" className="sec">
          <div className="wrap">
            <div className="title"><h2>My journey so far</h2><p>Select a step to read more about my education and growth.</p></div>
            <div className="jny">
              <div className="jcard"><GraduationCap size={30} /><b>{cur.title}</b><span>{cur.date}</span></div>
              <div className="jtext">
                <span className="q" aria-hidden="true">“</span>
                <h3>{cur.title}</h3>
                <small>{cur.place}</small>
                <p>{cur.text}</p>
              </div>
            </div>
            <div className="thumbs" role="tablist">
              {journey.map((x, i) => (
                <button key={x.title} role="tab" aria-selected={i === j} aria-label={x.title} onClick={() => setJ(i)}>{x.short}</button>
              ))}
            </div>
          </div>
        </section>

        {certificates.length > 0 && (
          <section className="sec">
            <div className="wrap">
              <div className="title"><h2>Certificates</h2><p>Courses and achievements I have completed.</p></div>
              <div className="cards3">
                {certificates.map((c) => (
                  <article className="c3" key={c.title}>
                    <h3><span><Award size={18} style={{ verticalAlign: -3, color: 'var(--g)' }} /> {c.title}</span></h3>
                    <p>{c.issuer}{c.year ? ` · ${c.year}` : ''}</p>
                    {c.link && <a className="more" href={c.link} target="_blank" rel="noreferrer">View certificate</a>}
                  </article>
                ))}
              </div>
            </div>
          </section>
        )}

        <section id="contact" className="sec">
          <div className="wrap collab">
            <div>
              <h2>Let's work together</h2>
              <p>Send a message about an internship, a project or a collaboration. I will reply as soon as I can.</p>
              <ul className="reach">
                <li><a href={`mailto:${EMAIL}`}><Mail size={18} /> {EMAIL}</a></li>
                <li><a href={WHATSAPP} target="_blank" rel="noreferrer"><FaWhatsapp size={18} /> Chat on WhatsApp</a></li>
                <li><span><MapPin size={18} /> Dharan, Nepal</span></li>
              </ul>
            </div>
            <form className="form" onSubmit={send}>
              <label>Name<input name="name" placeholder="Your name" required /></label>
              <label>Email<input name="email" type="email" placeholder="you@email.com" required /></label>
              <label className="full">Subject<input name="subject" placeholder="What is this about?" required /></label>
              <label className="full">Message<textarea name="message" rows="4" placeholder="Tell me more" required /></label>
              <button className="btn" type="submit" disabled={status === 'sending'}>{status === 'sending' ? 'Sending...' : 'Send message'} <span className="ar"><Send size={14} /></span></button>
              <p className="full fstatus" role="status" aria-live="polite">
                {status === 'sent' && 'Thanks! Your message was sent.'}
                {status === 'error' && `Something went wrong. Please email ${EMAIL} instead.`}
              </p>
            </form>
          </div>
        </section>
      </main>

      {post && <PostModal post={post} onClose={() => setPost(null)} />}

      {resumeOpen && (
        <Suspense fallback={null}>
          <ResumeModal src={resume} onClose={() => setResumeOpen(false)} />
        </Suspense>
      )}

      <footer>
        <div className="wrap fg">
          <div>
            <a href="#home" className="logo">Mukesh</a>
            <p>Computer engineering student at IOE Purwanchal Campus, Dharan. I build web applications, study AI and enjoy turning complex problems into simple interfaces.</p>
          </div>
          <div>
            <h4>Explore</h4>
            <ul>{links.map(([l, h]) => <li key={l}><a href={h}>{l}</a></li>)}</ul>
          </div>
          {/* <div>
            <h4>Focus</h4>
            <ul><li>Web development</li><li>AI & ML</li><li>Speech recognition</li><li>Software engineering</li></ul>
          </div> */}
          <div>
            <h4>Connect</h4>
            <ul>
              <li><a href={`mailto:${EMAIL}`}><Mail size={13} style={{ verticalAlign: -2 }} /> {EMAIL}</a></li>
              <li><a href={WHATSAPP} target="_blank" rel="noreferrer"><FaWhatsapp size={13} style={{ verticalAlign: -2 }} /> Chat on WhatsApp</a></li>
              <li><MapPin size={13} style={{ verticalAlign: -2 }} /> Dharan, Nepal</li>
            </ul>
            <div className="soc">
              <a href={GITHUB} target="_blank" rel="noreferrer" aria-label="GitHub"><FaGithub /></a>
              <a href={LINKEDIN} target="_blank" rel="noreferrer" aria-label="LinkedIn"><FaLinkedin /></a>
              <a href={WHATSAPP} target="_blank" rel="noreferrer" aria-label="WhatsApp"><FaWhatsapp /></a>
              <a href={FACEBOOK} target="_blank" rel="noreferrer" aria-label="Facebook"><FaFacebook /></a>
            </div>
          </div>
        </div>
        <div className="copy">© {new Date().getFullYear()} Mukesh Kumar Sah. All rights reserved.</div>
      </footer>
    </>
  )
}
