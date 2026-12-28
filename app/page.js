
const services = [
  { number: "01", title: "Building Demolition", description: "Planned demolition of old buildings and structures.", image: "/images/demolition.jpg", alt: "Representative building demolition photograph" },
  { number: "02", title: "Excavation", description: "Earthwork, digging, land preparation and site clearance.", image: "/images/excavation.jpg", alt: "Representative excavation photograph" },
  { number: "03", title: "Debris Removal", description: "Removal and transportation of construction waste.", image: "/images/debris-removal.jpg", alt: "Representative construction debris removal photograph" },
  { number: "04", title: "Material Transportation", description: "Transportation using heavy-duty dump and tipper trucks.", image: "/images/dump-truck.jpg", alt: "Representative dump truck photograph" },
];

const equipment = [
  { name: "Excavators", image: "/images/heavy-machinery.jpg" },
  { name: "JCB / Backhoe Loaders", image: "/images/excavation.jpg" },
  { name: "Bulldozers", image: "/images/bulldozer.jpg" },
  { name: "Wheel Loaders", image: "/images/heavy-machinery.jpg" },
  { name: "Dump Trucks", image: "/images/dump-truck.jpg" },
  { name: "Tipper Trucks", image: "/images/dump-truck.jpg" },
];

const gallery = [
  { category: "01 / DEMOLITION", title: "Building Demolition", image: "/images/demolition.jpg" },
  { category: "02 / EXCAVATION", title: "Excavation Work", image: "/images/excavation.jpg" },
  { category: "03 / SITE CLEARING", title: "Site Clearing", image: "/images/debris-removal.jpg" },
  { category: "04 / HEAVY MACHINERY", title: "Heavy Machinery", image: "/images/heavy-machinery.jpg" },
];

// Add your actual video filenames inside public/videos/
const videos = [
  {
    title: "Construction Video 01",
    description: "Watch construction-related work and activities.",
    src: "/videos/video-1.mp4",
  },
  {
    title: "Construction Video 02",
    description: "Explore machinery and site activities.",
    src: "/videos/video-2.mp4",
  },
];

export default function Home() {
  return (
    <main>
      <div className="topbar">
        <div className="topbar-inner">
          <span className="top-location"><b>♦</b> Metravel, Karachi</span>
          <div className="top-phones">
            <a href="tel:+923012522727"><b>☎</b> 0301-2522727</a>
            <i />
            <a href="tel:+923012512732"><b>☎</b> 0301-2512732</a>
          </div>
          <strong className="top-slogan"><span>╱╱</span> Building a Stronger Tomorrow</strong>
        </div>
      </div>

      <header className="site-header">
        <a href="#home" className="brand" aria-label="Ahsan and Brothers home">
          <span className="brand-mark">A+B</span>
          <span className="brand-copy">
            <strong>AHSAN <i>&amp;</i> BROTHERS</strong>
            <small>CONSTRUCTION · DEMOLITION · EXCAVATION</small>
          </span>
        </a>

        <nav className="nav-links" aria-label="Main navigation">
          <a className="active" href="#home">Home</a>
          <a href="#services">Services</a>
          <a href="#equipment">Equipment</a>
          <a href="#projects">Projects</a>
          <a href="#videos">Videos</a>
          <a href="#contact">Contact</a>
        </nav>

        <a className="nav-button" href="#contact">Get a Quote <span>➜</span></a>
      </header>

      <section id="home" className="hero">
        <div className="hero-shade" />
        <div className="hero-content">
          <p className="eyebrow hero-eyebrow"><span /> CONSTRUCTION · DEMOLITION · EXCAVATION</p>
          <h1>We Clear the Way<br /><em>For What&apos;s Next.</em></h1>
          <p className="hero-description">
            Professional demolition, excavation, site clearing and debris transportation services. Reliable equipment for your project requirements.
          </p>
          <p className="urdu-text hero-urdu" lang="ur" dir="rtl">
            آپ کے منصوبے کے لیے قابلِ اعتماد تعمیراتی اور انہدامی خدمات
          </p>

          <div className="hero-actions">
            <a className="primary-button" href="#contact">Request a Quote <b>➜</b></a>
            <a className="secondary-button" href="#services">Explore Services <b>↓</b></a>
          </div>

          <div className="hero-benefits">
            <span><b>▣</b> Demolition</span>
            <i />
            <span><b>⚙</b> Heavy Equipment</span>
            <i />
            <span><b>⬡</b> Site Services</span>
          </div>

          <div className="hero-pagination">
            <strong>01 / 04</strong><span /><b>‹</b><b>›</b>
          </div>
        </div>

        <div className="hero-side-label">BUILT FOR THE TOUGH JOBS <span /></div>
      </section>

      <section id="services" className="services-section">
        <div className="services-intro">
          <p className="eyebrow dark-eyebrow">WHAT WE DO</p>
          <h2>Our <em>Services</em></h2>
          <p>Complete site preparation and construction support services for demolition, excavation and material removal.</p>
          <p className="urdu-text" lang="ur" dir="rtl">
            عمارتوں کا انہدام، کھدائی اور ملبہ ہٹانے کی خدمات
          </p>
          <a className="light-button" href="#contact">Discuss Your Project <b>➜</b></a>
        </div>

        <div className="service-grid">
          {services.map((service) => (
            <article className="service-card" key={service.number}>
              <div className="service-photo">
                <img src={service.image} alt={service.alt} />
                <span className="service-number">{service.number}</span>
                <div className="service-caption">
                  <h3>{service.title}</h3>
                  <p>{service.description}</p>
                </div>
                <a href="#contact" aria-label={`Enquire about ${service.title}`} className="round-arrow">➜</a>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section id="equipment" className="equipment-section">
        <div className="equipment-intro">
          <p className="eyebrow"><span /> OUR CAPABILITIES</p>
          <h2>Equipment<br />for <em>Every Job</em></h2>
          <p>Heavy machinery categories for demanding construction, demolition and site preparation work.</p>
          <p className="urdu-text" lang="ur" dir="rtl">
            ہر کام کے لیے مناسب بھاری مشینری
          </p>
          <a className="primary-button" href="#contact">Enquire About Equipment <b>➜</b></a>
        </div>

        <div className="equipment-grid">
          {equipment.map((item, index) => (
            <article className="equipment-card" key={item.name}>
              <img src={item.image} alt={`Representative ${item.name} photograph`} />
              <div className="equipment-caption">
                <h3>{item.name} <span>➜</span></h3>
                <b>0{index + 1}</b>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section id="projects" className="projects-section">
        <div className="projects-intro">
          <p className="eyebrow dark-eyebrow">OUR WORK</p>
          <h2>Projects &amp;<br /><em>Work Gallery</em></h2>
          <p>A look at the types of demolition, excavation and site-clearing work related to our services.</p>
          <p className="urdu-text" lang="ur" dir="rtl">
            ہمارے کام اور خدمات کی تصویری جھلک
          </p>
          <a className="dark-button" href="#contact">Start a Project <b>➜</b></a>
        </div>

        <div className="gallery-area">
          <p className="gallery-note">
            ⓘ &nbsp;Representative construction photographs. These are not confirmed photographs of completed Ahsan &amp; Brothers projects.
          </p>

          <div className="project-grid">
            {gallery.map((item) => (
              <article className="project-card" key={item.title}>
                <img src={item.image} alt={`Representative ${item.title} photograph`} />
                <div className="project-caption">
                  <span>{item.category}</span>
                  <h3>{item.title}</h3>
                  <b>➜</b>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Videos Section */}
      <section id="videos" className="videos-section">
        <div className="videos-intro">
          <p className="eyebrow">
            <span /> WATCH OUR VIDEOS
          </p>

          <h2>Work in <em>Action</em></h2>

          <p>
            Explore construction-related videos and get a closer look
            at the work and activities featured by Ahsan &amp; Brothers.
          </p>

          <p className="urdu-text" lang="ur" dir="rtl">
            ہمارے کام کی ویڈیوز دیکھیں
          </p>
        </div>

        <div className="videos-grid">
          {videos.map((video, index) => (
            <article className="video-card" key={video.src}>
              <div className="video-player">
                <video
                  controls
                  preload="metadata"
                  playsInline
                >
                  <source src={video.src} type="video/mp4" />
                  Your browser does not support HTML5 video.
                </video>
              </div>

              <div className="video-caption">
                <span>VIDEO 0{index + 1}</span>
                <h3>{video.title}</h3>
                <p>{video.description}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section id="contact" className="contact-section">
        <div className="contact-copy">
          <p className="eyebrow dark-eyebrow">LET&apos;S DISCUSS YOUR PROJECT</p>
          <h2>Ready to Get <em>Started?</em></h2>
          <p>Contact Ahsan &amp; Brothers for building demolition, excavation, debris removal and transportation services.</p>
          <p className="urdu-text" lang="ur" dir="rtl">
            اپنے منصوبے پر بات کرنے کے لیے آج ہی رابطہ کریں۔
          </p>
        </div>

        <div className="contact-actions">
          <a className="contact-call" href="tel:+923012522727">
            <b>☎</b>
            <span>Call Us<strong>0301-2522727</strong></span>
          </a>

          <a
            className="contact-whatsapp"
            href="https://wa.me/923162041946"
            target="_blank"
            rel="noopener noreferrer"
          >
            <b>◉</b> WhatsApp Us: 0316-2041946
          </a>

          <a className="contact-call" href="tel:+923012512732">
            <b>☎</b>
            <span>Call Us<strong>0301-2512732</strong></span>
          </a>

          <p className="contact-address">♦ &nbsp;Address: Karachi, Pakistan</p>
        </div>
      </section>

      <footer className="footer">
        <a href="#home" className="footer-brand">
          <span>A+B</span>
          <b>AHSAN &amp; BROTHERS
            <small>CONSTRUCTION · DEMOLITION · EXCAVATION</small>
          </b>
        </a>

        <p>
          Construction · Demolition · Excavation
          <br />
          <span className="footer-urdu" lang="ur" dir="rtl">
            تعمیرات · انہدام · کھدائی
          </span>
        </p>

        <p>© 2026 Ahsan &amp; Brothers. All rights reserved.</p>

        <div className="footer-social">
          <a
            href="https://wa.me/923162041946"
            aria-label="WhatsApp"
            target="_blank"
            rel="noopener noreferrer"
          >
            ◉
          </a>
          <a href="tel:+923012522727" aria-label="Call">
            ☎
          </a>
        </div>
      </footer>
    </main>
  );
}
