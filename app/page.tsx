const instagramUrl = "https://www.instagram.com/humberwie/";
const linkedinUrl =
  "https://www.linkedin.com/in/humberwie/?lipi=urn%3Ali%3Apage%3Ad_flagship3_profile_view_base_contact_details%3BjFkUQRasSmWFHARZZO8aMg%3D%3D";

const instagramPosts = [
  {
    url: "https://www.instagram.com/humberwie/p/DRcmI7pjlo_/",
    embed: "https://www.instagram.com/humberwie/p/DRcmI7pjlo_/embed/",
    label: "Humber WiE at the ONWiE Summit",
  },
  {
    url: "https://www.instagram.com/humberwie/reel/DWZnqXnARFU/",
    embed: "https://www.instagram.com/humberwie/reel/DWZnqXnARFU/embed/",
    label: "Information Systems conversation",
  },
  {
    url: "https://www.instagram.com/humberwie/p/DWH0IumkXEs/",
    embed: "https://www.instagram.com/humberwie/p/DWH0IumkXEs/embed/",
    label: "Chill and Build engineering event",
  },
  {
    url: "https://www.instagram.com/humberwie/p/DWC8GkTDoe3/",
    embed: "https://www.instagram.com/humberwie/p/DWC8GkTDoe3/embed/",
    label: "Join the Women in Engineering team",
  },
];

const initiatives = [
  {
    number: "01",
    title: "Mentorship",
    text: "Peer-to-peer and senior-student guidance that makes engineering feel more navigable.",
    tag: "Grow together",
  },
  {
    number: "02",
    title: "Skill Workshops",
    text: "Practical sessions that build technical confidence, career readiness, and leadership.",
    tag: "Build boldly",
  },
  {
    number: "03",
    title: "Industry Connections",
    text: "Guest speakers, networking, and professional conversations that open new pathways.",
    tag: "Meet your future",
  },
];

const team = [
  ["President", "Strategy & advocacy"],
  ["Events Team", "Experiences & logistics"],
  ["Media Team", "Stories & digital presence"],
  ["Internal Affairs", "Operations & finance"],
  ["Marketing Team", "Outreach & partnerships"],
  ["Year Representatives", "Your student voice"],
];

const resources = [
  {
    kicker: "Your next step",
    title: "Career support",
    text: "Explore career planning, job-search guidance, and work-integrated learning support.",
    href: "https://careers.humber.ca/",
  },
  {
    kicker: "Funding your future",
    title: "Scholarships",
    text: "Find awards, scholarships, and financial resources available to Humber students.",
    href: "https://humber.ca/admissions/student-fees-financial-resources/scholarships-bursaries.html",
  },
  {
    kicker: "You matter",
    title: "Health & wellness",
    text: "Connect with confidential health, counselling, and wellbeing services.",
    href: "https://humber.ca/student-life/health-wellness",
  },
  {
    kicker: "Stay connected",
    title: "Campus safety",
    text: "Access safety resources, emergency contacts, maps, and the Humber Guardian app.",
    href: "https://humber.ca/publicsafety/",
  },
];

export default function Home() {
  return (
    <main>
      <header className="site-header">
        <a className="brand" href="#home" aria-label="Humber Women in Engineering home">
          <span className="brand-logo-crop"><img src="/wie-logo-circle.png" alt="Humber Women in Engineering logo" /></span>
          <span>
            <strong>Women in Engineering</strong>
            <small>Humber Polytechnic</small>
          </span>
        </a>
        <nav aria-label="Main navigation">
          <a href="#about">About</a>
          <a href="#initiatives">Initiatives</a>
          <a href="#team">Our Team</a>
          <a href="#resources">Resources</a>
        </nav>
        <a className="nav-cta" href="#join">Join the community <span aria-hidden="true">↗</span></a>
      </header>

      <section className="hero" id="home">
        <div className="hero-grid">
          <div className="hero-copy">
            <div className="eyebrow"><span></span> Humber Polytechnic · Women in Engineering</div>
            <h1>Make space.<br /><em>Build what’s next.</em></h1>
            <p className="hero-lead">
              A community where women and underrepresented engineers connect, lead,
              and turn possibility into momentum.
            </p>
            <div className="hero-actions">
              <a className="button primary" href="mailto:humberwie@humber.ca?subject=Joining Humber WiE">
                Become a member <span aria-hidden="true">↗</span>
              </a>
              <a className="text-link" href="#initiatives">Explore what we do <span aria-hidden="true">↓</span></a>
            </div>
          </div>
          <div className="hero-art" aria-label="Engineering-inspired illustration">
            <div className="orbit orbit-one"></div>
            <div className="orbit orbit-two"></div>
            <div className="hero-badge">
              <span>WiE</span>
              <small>HUMBER</small>
            </div>
            <div className="spark spark-one">✦</div>
            <div className="spark spark-two">+</div>
            <div className="micro-label label-one">IDEAS / IMPACT</div>
            <div className="micro-label label-two">EST. BY STUDENTS</div>
          </div>
        </div>
        <div className="hero-strip">
          <span>Mentorship</span><i>✦</i><span>Connection</span><i>✦</i>
          <span>Confidence</span><i>✦</i><span>Opportunity</span>
        </div>
      </section>

      <section className="about section" id="about">
        <div className="section-index">01 / WHO WE ARE</div>
        <div className="about-grid">
          <h2>Engineering is better<br />when <em>everyone</em> belongs.</h2>
          <div>
            <p className="large-copy">
              Humber WiE is dedicated to empowering, supporting, and advocating for
              women and underrepresented individuals in engineering.
            </p>
            <p>
              Through mentorship, networking, workshops, and peer support, we create
              a welcoming place to build confidence, challenge stereotypes, and thrive
              academically and professionally.
            </p>
            <a className="arrow-link" href="#community">Meet the community <span>↗</span></a>
          </div>
        </div>
        <div className="values-grid">
          <article><b>01</b><h3>Inclusive by design</h3><p>Every identity, background, and level of experience is valued here.</p></article>
          <article><b>02</b><h3>Built on support</h3><p>We share knowledge, celebrate progress, and help each other move forward.</p></article>
          <article><b>03</b><h3>Driven by impact</h3><p>We turn ideas into opportunities for our members and the wider community.</p></article>
        </div>
      </section>

      <section className="initiatives section dark" id="initiatives">
        <div className="section-heading-row">
          <div>
            <div className="section-index light">02 / WHAT WE DO</div>
            <h2>From first sketch<br />to <em>real momentum.</em></h2>
          </div>
          <p>We create the practical, social, and professional experiences that help members find their people—and their path.</p>
        </div>
        <div className="initiative-list">
          {initiatives.map((item) => (
            <article key={item.number}>
              <span className="initiative-number">{item.number}</span>
              <div><h3>{item.title}</h3><p>{item.text}</p></div>
              <span className="pill">{item.tag}</span>
              <span className="round-arrow" aria-hidden="true">↗</span>
            </article>
          ))}
        </div>
        <div className="first-year-callout">
          <span className="callout-tag">NEW TO HUMBER?</span>
          <div>
            <h3>Your first year doesn’t have to feel like a solo project.</h3>
            <p>Find peers, ask the questions you’re actually thinking, and get guidance from students who have been there.</p>
          </div>
          <a href="mailto:humberwie@humber.ca?subject=First-year support">Connect with a mentor <span>↗</span></a>
        </div>
      </section>

      <section className="team section" id="team">
        <div className="section-index">03 / MEET THE TEAM</div>
        <div className="section-heading-row light-bg">
          <h2>Students building<br /><em>community.</em></h2>
          <p>Our executive team brings events, communications, partnerships, and member support to life.</p>
        </div>
        <div className="team-grid">
          {team.map(([role, focus], index) => (
            <article key={role}>
              <div className={`avatar avatar-${index + 1}`}><span>{String(index + 1).padStart(2, "0")}</span></div>
              <h3>{role}</h3>
              <p>{focus}</p>
            </article>
          ))}
        </div>
        <p className="team-note">Executive names and portraits can be added whenever your current roster is ready.</p>
      </section>

      <section className="community" id="community">
        <div className="instagram-heading">
          <div>
            <div className="section-index">04 / FROM OUR FEED</div>
            <h2>Follow us on Instagram <a href={instagramUrl} target="_blank" rel="noreferrer">@humberwie</a></h2>
          </div>
          <div className="instagram-controls">
            <span>Swipe to explore</span>
            <a href={linkedinUrl} target="_blank" rel="noreferrer">LinkedIn ↗</a>
          </div>
        </div>
        <div className="instagram-feed" aria-label="Latest Humber Women in Engineering Instagram posts">
          {instagramPosts.map((post) => (
            <article className="instagram-card" key={post.url}>
              <iframe
                src={post.embed}
                title={post.label}
                loading="lazy"
                allow="encrypted-media"
              />
              <a href={post.url} target="_blank" rel="noreferrer" aria-label={`Open ${post.label} on Instagram`}>
                View post on Instagram <span>↗</span>
              </a>
            </article>
          ))}
          <a className="instagram-more" href={instagramUrl} target="_blank" rel="noreferrer">
            <span>◎</span>
            <strong>See every<br />story, reel<br />and update.</strong>
            <small>Visit @humberwie ↗</small>
          </a>
        </div>
      </section>

      <section className="resources section" id="resources">
        <div className="section-index">05 / TOOLKIT</div>
        <div className="section-heading-row light-bg">
          <h2>Resources for the<br /><em>road ahead.</em></h2>
          <p>A practical starting point for your academic life, wellbeing, career, and safety at Humber.</p>
        </div>
        <div className="resource-grid">
          {resources.map((resource) => (
            <a key={resource.title} href={resource.href} target="_blank" rel="noreferrer">
              <small>{resource.kicker}</small>
              <h3>{resource.title}</h3>
              <p>{resource.text}</p>
              <span>Explore resource ↗</span>
            </a>
          ))}
        </div>
      </section>

      <section className="sponsor section" id="sponsorship">
        <div>
          <div className="section-index">06 / PARTNER WITH US</div>
          <h2>Help the next generation<br />engineer <em>without limits.</em></h2>
        </div>
        <div className="sponsor-copy">
          <p>Partner with Humber WiE to support workshops, mentorship, networking, and inclusive opportunities for future engineers.</p>
          <a className="button dark-button" href="mailto:humberwie@humber.ca?subject=Sponsorship inquiry">Start a conversation <span>↗</span></a>
        </div>
      </section>

      <section className="join" id="join">
        <div className="join-art" aria-hidden="true"><span>W</span><i>✦</i></div>
        <div className="join-copy">
          <span>READY WHEN YOU ARE</span>
          <h2>Bring your curiosity.<br /><em>We’ll build from there.</em></h2>
          <p>Join a community made for learning out loud, leading with confidence, and making engineering more inclusive.</p>
          <a className="button primary" href="mailto:humberwie@humber.ca?subject=I want to join Humber WiE">Join Humber WiE <span>↗</span></a>
        </div>
      </section>

      <footer>
        <div className="footer-main">
          <div className="footer-brand">
            <span className="footer-logo-crop"><img src="/wie-logo-circle.png" alt="Humber Women in Engineering logo" /></span>
            <div><strong>Women in Engineering</strong><span>Humber Polytechnic</span></div>
          </div>
          <div className="footer-links">
            <div><b>Explore</b><a href="#about">About</a><a href="#initiatives">Initiatives</a><a href="#team">Our Team</a><a href="#resources">Resources</a></div>
            <div><b>Connect</b><a href={instagramUrl} target="_blank" rel="noreferrer">Instagram</a><a href={linkedinUrl} target="_blank" rel="noreferrer">LinkedIn</a><a href="mailto:humberwie@humber.ca">Email us</a></div>
          </div>
          <img className="humber-logo" src="/humber-logo.png" alt="Humber Polytechnic" />
        </div>
        <div className="footer-bottom">
          <span>© 2026 Humber Women in Engineering</span>
          <a href="mailto:humberwie@humber.ca">humberwie@humber.ca</a>
          <span>Built by students, for students.</span>
        </div>
      </footer>
    </main>
  );
}
