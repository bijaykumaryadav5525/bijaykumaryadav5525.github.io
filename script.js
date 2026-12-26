const NAV_LINKS = [
  ["About", "#about"],
  ["Skills", "#skills"],
  ["Projects", "#projects"],
  ["Certificates", "#certifications"],
  ["Experience", "#experience"],
  ["Writing", "#blog"],
  ["Contact", "#contact"],
];

const SKILL_GROUPS = [
  {
    title: "Networking",
    icon: "fa-network-wired",
    tags: ["OSI Model", "TCP/IP", "IPv4 & IPv6", "Subnetting", "VLAN", "DHCP", "DNS", "Wireless networks", "Troubleshooting"],
  },
  {
    title: "Cybersecurity",
    icon: "fa-shield-halved",
    tags: ["Vulnerability assessment", "Network scanning", "Enumeration", "Web security", "SIEM", "IS audit", "Virtual labs"],
  },
  {
    title: "Programming & operating systems",
    icon: "fa-code",
    tags: ["Python", "Java", "HTML", "CSS", "JavaScript", "Windows", "Kali Linux", "Debian"],
  },
  {
    title: "Tools & cloud",
    icon: "fa-toolbox",
    tags: ["Wireshark", "Cisco Packet Tracer", "VirtualBox", "Git", "Arduino", "AWS fundamentals"],
  },
  {
    title: "Systems administration",
    icon: "fa-server",
    tags: ["Active Directory", "Windows Server", "Access control", "Permissions", "Remote access", "System support"],
  },
  {
    title: "Security labs & home lab",
    icon: "fa-flask",
    tags: ["VirtualBox", "Packet Tracer", "Wireshark", "Linux hardening", "Lab documentation"],
  },
];

const PROJECTS = [
  {
    title: "Gym Management System",
    icon: "fa-dumbbell",
    category: "Application",
    color: "#0e9c88",
    tech: "Java · Swing · OOP",
    description: "A desktop application for member registration, payment tracking, and attendance management.",
    link: "https://github.com/bijaykumaryadav5525/Gym-management-system-java",
  },
  {
    title: "WeCare Beauty Store Inventory",
    icon: "fa-store",
    category: "Inventory",
    color: "#d77d45",
    tech: "Python · File I/O",
    description: "An inventory tool with invoice generation, price markups, and a buy-three-get-one offer.",
    link: "https://github.com/bijaykumaryadav5525/WeCare-Beauty-Store-Inventory-Python-File-I-O-",
  },
  {
    title: "E-Commerce Website",
    icon: "fa-cart-shopping",
    category: "Web development",
    color: "#6f70c8",
    tech: "HTML · CSS · JavaScript",
    description: "A web development project with a product catalog, shopping cart, and authentication demo.",
    link: "https://github.com/bijaykumaryadav5525/E-Commerce-Website-Web-Development-",
  },
  {
    title: "SQL Injection Detection",
    icon: "fa-database",
    category: "Security lab",
    color: "#c69235",
    tech: "Python · Security lab",
    description: "An educational security lab for learning about injection vulnerabilities and detection.",
    link: "https://github.com/bijaykumaryadav5525/sql-injection-project-",
  },
  {
    title: "Radar Launcher (IoT)",
    icon: "fa-microchip",
    category: "IoT experiment",
    color: "#627f9b",
    tech: "Arduino · Embedded C++",
    description: "A sensor-and-servo Arduino experiment demonstrating radar-style object detection and movement.",
    link: "https://github.com/bijaykumaryadav5525/arduino-radar-missile-launcher",
  },
];

const CASE_STUDIES = [
  {
    title: "SolarWinds supply-chain attack",
    icon: "fa-globe",
    description: "Lessons from the 2020 compromise of SolarWinds' software build process and trusted updates.",
    tags: ["Supply chain", "Security"],
    link: "assets/case-studies/solarwind_case_stydy.html",
  },
  {
    title: "Stuxnet and cyber-physical systems",
    icon: "fa-microchip",
    description: "A look at how Stuxnet targeted industrial control systems and changed cyber-warfare discussions.",
    tags: ["Industrial security", "Malware"],
    link: "assets/case-studies/Stuxnet_Case_Studies.html",
  },
  {
    title: "Risk & crisis management",
    icon: "fa-briefcase",
    description: "Incident response, stakeholder communication, and continuity planning during a phishing incident.",
    tags: ["Incident response", "Risk"],
    link: "assets/case-studies/Risk_Crisis (two case studies).html",
  },
  {
    title: "DDoS attack analysis",
    icon: "fa-server",
    description: "An overview of denial-of-service tactics and practical approaches to service resilience.",
    tags: ["DDoS", "Resilience"],
    link: "assets/case-studies/Shai_Hulud_Case_Study.html",
  },
];

const EXPERIENCE = {
  role: "Network & Security Intern",
  company: "Techno Planet Pvt. Ltd.",
  companyLink: "https://tknoplanet.com/",
  location: "Sanepa, Lalitpur, Nepal",
  period: "2026 – Present",
  points: [
    "Assist with the setup and troubleshooting of routers, switches, wireless access points, and firewalls.",
    "Support IP addressing, VLAN configuration, and wired and wireless connectivity.",
    "Help apply firewall rules, access controls, and device-hardening practices.",
    "Observe client network infrastructure and assist with on-site installation and support.",
  ],
};

const BLOG_POSTS = [
  {
    date: "CCNA lab series",
    title: "VLAN basics: creation, assignment, and deletion",
    description: "A practical lab covering VLAN setup, switch-port assignments, and trunk links.",
    tags: ["CCNA", "VLAN", "Packet Tracer"],
    platform: "LinkedIn",
    icon: "fa-linkedin-in",
    link: "https://www.linkedin.com/posts/bijay-kumar-yadav-6a2b3b369_ccna-cisco-networking-activity-7491845467207544833-xIvH",
  },
  {
    date: "Walkthrough",
    title: "Kioptrix: Level 1 — beginner walkthrough",
    description: "Notes on approaching a beginner-friendly security lab and understanding each step.",
    tags: ["Walkthrough", "CTF", "Learning"],
    platform: "Medium",
    icon: "fa-medium",
    link: "https://medium.com/@bjxyz98/kioptrix-level-1-1-complete-beginner-walkthrough-98e66fb3d17b",
  },
  {
    date: "Hacker101",
    title: "Source-code enumeration: a place to start",
    description: "An introduction to source-code enumeration for people beginning their bug-bounty journey.",
    tags: ["Source code", "Enumeration", "Hacker101"],
    platform: "Medium",
    icon: "fa-medium",
    link: "https://medium.com/@bjxyz98/hacker101-source-code-enumeration-a-little-something-to-get-you-started-b2c50fcbedb5",
  },
  {
    date: "Linux & networking",
    title: "30 Linux commands that changed how I see networks",
    description: "A personal introduction to useful Linux commands and the network details they reveal.",
    tags: ["Linux", "Networking", "Commands"],
    platform: "Medium",
    icon: "fa-medium",
    link: "https://medium.com/@bjxyz98/i-thought-linux-was-just-a-black-screen-until-these-30-commands-changed-how-i-see-networks-e7fbd5ae3964",
  },
  {
    date: "Networking & security",
    title: "DNS, subnetting, TCP/UDP, and the CIA triad",
    description: "A beginner-friendly overview of networking foundations and core security concepts.",
    tags: ["Networking", "OSI model", "Security"],
    platform: "Medium",
    icon: "fa-medium",
    link: "https://medium.com/@bjxyz98/networking-security-101-dns-osi-model-subnetting-tcp-udp-and-the-cia-triad-explained-5bb5d83f28f1",
  },
];

const CERTIFICATIONS = [
  ["AWS Cloud Architecting", "AWS Academy"],
  ["AWS Cloud Foundations", "AWS Academy"],
  ["IT Security Foundations: Network Security", "LinkedIn Learning"],
  ["Firewall Administration Essential Training", "LinkedIn Learning"],
  ["SIEM for Log Management", "Islington College"],
  ["IS Audit", "Islington College"],
  ["Networking Basics", "Cisco Networking Academy"],
  ["Introduction to Cybersecurity", "Cisco Networking Academy"],
];

const EDUCATION = [
  {
    image: "assets/images/islington.jpg",
    icon: "fa-building-columns",
    title: "BSc (Hons) Computer Networking & IT Security",
    institute: "Islington College · London Metropolitan University",
    meta: "Kathmandu · 2024 – Present",
    link: "https://islington.edu.np/",
  },
  {
    image: "assets/images/kmc.jpg",
    icon: "fa-school",
    title: "School Leaving Certificate",
    institute: "Kathmandu Model College · NEB",
    meta: "Kathmandu · 2023 – 2024",
    link: "https://ktmmodelcollege.edu.np/",
  },
  {
    image: "assets/images/shree shards.avif",
    icon: "fa-graduation-cap",
    title: "Secondary Education Examination",
    institute: "Shree Sharda Namuna Academy · NEB",
    meta: "Siraha · 2023",
    link: "https://www.facebook.com/coolrajesh36",
  },
];

const SOCIAL_LINKS = [
  ["fa-github", "https://github.com/bijaykumaryadav5525", "GitHub"],
  ["fa-linkedin-in", "https://www.linkedin.com/in/bijay-kumar-yadav-6a2b3b369/", "LinkedIn"],
  ["fa-medium", "https://medium.com/@bjxyz98", "Medium"],
  ["fa-facebook-f", "https://www.facebook.com/bijay.yadav.57459", "Facebook"],
  ["fa-instagram", "https://www.instagram.com/bijayyadav413/", "Instagram"],
];

const escapeHTML = (value) =>
  String(value).replace(/[&<>"']/g, (character) => {
    const entities = { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" };
    return entities[character];
  });

const localAssetUrl = (path) => path.split("/").map(encodeURIComponent).join("/");
const renderTags = (tags) => tags.map((tag) => `<span class="tag">${escapeHTML(tag)}</span>`).join("");
const externalLinkAttributes = 'target="_blank" rel="noopener noreferrer"';

function renderSectionHeader(targetId, icon, tag, title, accent, description) {
  const target = document.getElementById(targetId);
  target.innerHTML = `
    <div class="section-header">
      <span class="section-eyebrow"><i class="fa-solid ${icon}" aria-hidden="true"></i> ${escapeHTML(tag)}</span>
      <h2>${escapeHTML(title)} ${accent ? `<span>${escapeHTML(accent)}</span>` : ""}</h2>
      <p>${escapeHTML(description)}</p>
    </div>`;
}

function renderNavigation() {
  const links = NAV_LINKS
    .map(([label, href]) => `<li><a href="${escapeHTML(href)}">${escapeHTML(label)}</a></li>`)
    .join("");
  document.getElementById("desktop-links").innerHTML = links;
  document.getElementById("mobile-links").innerHTML = links;
  document.getElementById("footer-links").innerHTML = [
    ...NAV_LINKS,
    ["Case studies", "#case-studies"],
    ["Education", "#education"],
  ]
    .map(([label, href]) => `<li><a href="${escapeHTML(href)}">${escapeHTML(label)}</a></li>`)
    .join("");
}

function renderSkills() {
  document.getElementById("skills-list").innerHTML = SKILL_GROUPS.map((group) => `
    <article class="glass-card skill-card">
      <h3><i class="fa-solid ${group.icon}" aria-hidden="true"></i> ${escapeHTML(group.title)}</h3>
      <div class="tags">${renderTags(group.tags)}</div>
    </article>`).join("");
}

function renderProjects() {
  document.getElementById("projects-list").innerHTML = PROJECTS.map((project, index) => `
    <article class="glass-card project-card${index === 0 ? " project-card-featured" : ""}">
      <div class="project-showcase" style="--project-color: ${project.color}">
        <span class="project-category">${index === 0 ? "Featured project" : escapeHTML(project.category)}</span>
        <i class="fa-solid ${project.icon} project-icon" aria-hidden="true"></i>
      </div>
      <div class="project-copy">
        <span class="project-tech">${escapeHTML(project.tech)}</span>
        <h3>${escapeHTML(project.title)}</h3>
        <p>${escapeHTML(project.description)}</p>
        <a class="project-link" href="${escapeHTML(project.link)}" ${externalLinkAttributes}>
          View project <i class="fa-solid fa-arrow-up-right-from-square" aria-hidden="true"></i>
        </a>
      </div>
    </article>`).join("");
}

function renderCaseStudies() {
  document.getElementById("case-list").innerHTML = CASE_STUDIES.map((study) => `
    <a class="glass-card case-card" href="${localAssetUrl(study.link)}">
      <div class="case-icon"><i class="fa-solid ${study.icon}" aria-hidden="true"></i></div>
      <h3>${escapeHTML(study.title)}</h3>
      <p>${escapeHTML(study.description)}</p>
      <div class="tags">${renderTags(study.tags)}</div>
    </a>`).join("");
}

function renderExperience() {
  document.getElementById("experience-list").innerHTML = `
    <article class="glass-card experience-card">
      <div class="experience-top">
        <h3>${escapeHTML(EXPERIENCE.role)}</h3>
        <a class="company" href="${escapeHTML(EXPERIENCE.companyLink)}" ${externalLinkAttributes}>
          ${escapeHTML(EXPERIENCE.company)}
          <i class="fa-solid fa-arrow-up-right-from-square" aria-hidden="true"></i>
        </a>
      </div>
      <div class="experience-meta">
        <span><i class="fa-solid fa-location-dot" aria-hidden="true"></i> ${escapeHTML(EXPERIENCE.location)}</span>
        <span><i class="fa-solid fa-calendar-days" aria-hidden="true"></i> ${escapeHTML(EXPERIENCE.period)}</span>
      </div>
      <ul>${EXPERIENCE.points.map((point) => `<li>${escapeHTML(point)}</li>`).join("")}</ul>
    </article>`;
}

function renderBlogPosts() {
  document.getElementById("blog-list").innerHTML = BLOG_POSTS.map((post) => `
    <article class="glass-card blog-card">
      <div class="blog-meta"><i class="fa-brands ${post.icon}" aria-hidden="true"></i> ${escapeHTML(post.date)}</div>
      <h3><a href="${escapeHTML(post.link)}" ${externalLinkAttributes}>${escapeHTML(post.title)}</a></h3>
      <p>${escapeHTML(post.description)}</p>
      <div class="tags">${renderTags(post.tags)}</div>
      <a class="company" href="${escapeHTML(post.link)}" ${externalLinkAttributes}>
        Read on ${escapeHTML(post.platform)} <i class="fa-solid fa-arrow-right" aria-hidden="true"></i>
      </a>
    </article>`).join("");
}

function renderCertifications() {
  const profileLink = "https://www.linkedin.com/in/bijay-kumar-yadav-6a2b3b369/";
  document.getElementById("cert-list").innerHTML = CERTIFICATIONS.map(([name, organization]) => `
    <a class="glass-card cert-card" href="${profileLink}" ${externalLinkAttributes}>
      <span class="issuer-badge">${escapeHTML(organization)}</span>
      <strong>${escapeHTML(name)}</strong>
      <i class="fa-solid fa-arrow-up-right-from-square cert-link-icon" aria-hidden="true"></i>
    </a>`).join("");
}

function renderEducation() {
  document.getElementById("education-list").innerHTML = EDUCATION.map((item) => `
    <a class="glass-card education-card" href="${escapeHTML(item.link)}" ${externalLinkAttributes}>
      <img src="${localAssetUrl(item.image)}" alt="${escapeHTML(item.institute)}" loading="lazy">
      <div class="edu-icon"><i class="fa-solid ${item.icon}" aria-hidden="true"></i></div>
      <h3>${escapeHTML(item.title)}</h3>
      <div class="institute">${escapeHTML(item.institute)}</div>
      <div class="meta">${escapeHTML(item.meta)}</div>
    </a>`).join("");
}

function renderSocialLinks() {
  document.getElementById("social-links").innerHTML = SOCIAL_LINKS.map(([icon, href, label]) => `
    <a href="${escapeHTML(href)}" ${externalLinkAttributes} aria-label="${escapeHTML(label)}">
      <i class="fa-brands ${icon}" aria-hidden="true"></i>
    </a>`).join("");
}

function renderPortfolio() {
  renderNavigation();
  renderSectionHeader("skills-header", "fa-microchip", "Expertise", "Core", "skills", "Tools and topics I'm learning as I build a foundation in networking and security.");
  renderSectionHeader("projects-header", "fa-folder-open", "Selected work", "Projects", "", "Small applications and hands-on experiments from my learning journey.");
  renderSectionHeader("case-header", "fa-magnifying-glass-chart", "Research", "Case", "studies", "Security incidents and ideas I have explored in more detail.");
  renderSectionHeader("experience-header", "fa-briefcase", "Career", "Practical", "experience", "What I'm learning through hands-on work with networks and infrastructure.");
  renderSectionHeader("blog-header", "fa-pen-fancy", "Learning notes", "Writing", " & ideas", "Walkthroughs and notes on networking, Linux, and cybersecurity.");
  renderSectionHeader("cert-header", "fa-certificate", "Continuous learning", "Courses &", "certificates", "Selected training and learning milestones.");
  renderSectionHeader("education-header", "fa-graduation-cap", "Academic path", "Education", "", "The studies that support my interest in networks and security.");

  renderSkills();
  renderProjects();
  renderCaseStudies();
  renderExperience();
  renderBlogPosts();
  renderCertifications();
  renderEducation();
  renderSocialLinks();
}

function setupNavigation() {
  const header = document.getElementById("site-header");
  const menu = document.getElementById("mobile-nav");
  const toggle = document.getElementById("menu-toggle");
  const backToTop = document.getElementById("back-to-top");

  const setMenuOpen = (open) => {
    menu.classList.toggle("open", open);
    toggle.setAttribute("aria-expanded", String(open));
    toggle.setAttribute("aria-label", open ? "Close navigation menu" : "Open navigation menu");
    toggle.innerHTML = `<i class="fa-solid fa-${open ? "xmark" : "bars"}" aria-hidden="true"></i>`;
  };

  toggle.addEventListener("click", () => {
    setMenuOpen(toggle.getAttribute("aria-expanded") !== "true");
  });

  menu.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => setMenuOpen(false));
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && menu.classList.contains("open")) {
      setMenuOpen(false);
      toggle.focus();
    }
  });

  const updateScrollControls = () => {
    header.classList.toggle("scrolled", window.scrollY > 24);
    backToTop.classList.toggle("visible", window.scrollY > 500);
  };

  window.addEventListener("scroll", updateScrollControls, { passive: true });
  updateScrollControls();

  backToTop.addEventListener("click", () => {
    const behavior = window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth";
    window.scrollTo({ top: 0, behavior });
  });
}

renderPortfolio();
setupNavigation();
document.getElementById("current-year").textContent = String(new Date().getFullYear());
