/* ============================================================================
   SITE CONTENT  -  edit this file to change text, skills, flying cards, work order, links.
   You never need to touch index.html. After editing: save / Commit, wait a minute, hard refresh (Ctrl+Shift+R).

   Text tricks:   *word* = coloured / italic word      **word** = bold word      |  = new line
   ============================================================================ */
window.SITE = {

  /* ---------- links ---------- */
  links: {
    behance:  "https://www.behance.net/tarunmalviya1",
    linkedin: "https://www.linkedin.com/in/tarunmalviyauxd",
    email:    "tarunmalviya283@gmail.com",
    phone:    "+919893124460",
    phoneText:"+91 98931 24460",
    location: "Bhopal, Madhya Pradesh, India",
    cv:       "Tarun-Malviya-CV.pdf"          /* put your real CV in the main folder and write its file name here */
  },

  /* ---------- first screen ---------- */
  hero: {"headline": "Make it *easy.*|Make it *human.*", "sub": "A *designer*|who also writes the **<code/>**", "name": "Tarun *Malviya*", "designation": "UI/UX Designer · Brand · Motion"},

  /* ---------- skills (ring section). Add / remove / reorder items freely ---------- */
  skills: {
    title:    "SKILLS",
    subtitle: "What I design and build with.",
    items: [
      {"title": "UI/UX Designer", "text": "Dashboards, mobile apps and websites, from wireframe to prototype.", "tags": ["Dashboards", "Mobile & web", "Design systems", "Prototyping"]},
      {"title": "UX Researcher", "text": "Talking to users, testing designs and fixing what does not work.", "tags": ["User research", "Usability testing", "Accessibility"]},
      {"title": "Front-end", "text": "I build what I design, enough to work closely with developers.", "tags": ["HTML", "CSS", "React", "Tailwind", "TypeScript (basic)"]},
      {"title": "Brand Designer", "text": "Identity, campaigns and print for institutions and clients.", "tags": ["Visual identity", "Campaigns", "Print", "Event branding"]},
      {"title": "Motion Designer", "text": "Motion graphics, video and AI-assisted visuals.", "tags": ["Motion graphics", "Video editing", "AI image & video"]},
      {"title": "Tools", "text": "Figma first, with the Adobe set and a few others around it.", "tags": ["Figma", "Framer", "Miro", "Photoshop", "Illustrator", "After Effects", "VS Code"]}
    ]
  },

  /* ---------- flying cards (the 3D cards around the model) ----------
     One line = one card. Delete a line = fewer cards. Copy a line = more cards. Any number works.
       image   : the picture file. They all live in  images/thumbnails/flying-cards/   (01 ... 18, file name = number-project-shape)
                 '' = coloured placeholder card.   Replace the file with your picture (same name), or write another path here.
                 Shortcuts: "cover" = that project's Work-card thumbnail, "screen:3" = 4th picture of its case study
       shape   : landscape 1600x988 | wide 1600x919 | classic 1600x1193 | portrait 1193x1600 | square 1600x1600 | reel 900x1600
                 (or any ratio like "4:5", "16:9"). Make your own pictures in that size.
       project : slug of a case study from data/projects.js (opens inside the site),
                 or a full link https://... (opens a new tab), or '' (card is not clickable)
       video   : optional mp4 -> the card becomes a reel (the image is its poster)                     */
  flying: [
    { image: "images/thumbnails/flying-cards/01-voltway-landscape.webp",    shape: "landscape", project: "voltway" },
    { image: "images/thumbnails/flying-cards/02-institutional-branding-portrait.webp", shape: "portrait", project: "institutional-branding" },
    { image: "images/thumbnails/flying-cards/03-campusflow-landscape.webp", shape: "landscape", project: "campusflow" },
    { image: "images/thumbnails/flying-cards/04-axle-wide.webp",            shape: "wide",     project: "axle" },
    { image: "images/thumbnails/flying-cards/05-orderme-portrait.webp",     shape: "portrait", project: "orderme" },
    { image: "images/thumbnails/flying-cards/06-hospital-queue-ux-landscape.webp", shape: "landscape", project: "hospital-queue-ux" },
    { image: "images/thumbnails/flying-cards/07-event-branding-portrait.webp", shape: "portrait", project: "event-branding" },
    { image: "images/thumbnails/flying-cards/08-ola-redesign-portrait.webp", shape: "portrait", project: "ola-redesign" },
    { image: "images/thumbnails/flying-cards/09-the-meridian-landscape.webp", shape: "landscape", project: "the-meridian" },
    { image: "images/thumbnails/flying-cards/10-kinetiq-wide.webp",         shape: "wide",     project: "kinetiq" },
    { image: "images/thumbnails/flying-cards/11-voltway-reel.webp",         shape: "reel",     project: "voltway" },
    { image: "images/thumbnails/flying-cards/12-motion-and-more-portrait.webp", shape: "portrait", project: "motion-and-more" },
    { image: "images/thumbnails/flying-cards/13-voltway-classic.webp",      shape: "classic",  project: "voltway" },
    { image: "images/thumbnails/flying-cards/14-axle-wide.webp",            shape: "wide",     project: "axle" },
    { image: "images/thumbnails/flying-cards/15-brand-identity-portrait.webp", shape: "portrait", project: "brand-identity" },
    { image: "images/thumbnails/flying-cards/16-the-meridian-classic.webp", shape: "classic",  project: "the-meridian" },
    { image: "images/thumbnails/flying-cards/17-kinetiq-wide.webp",         shape: "wide",     project: "kinetiq" },
    { image: "images/thumbnails/flying-cards/18-motion-and-more-classic.webp", shape: "classic",  project: "motion-and-more" }
  ],

  /* ---------- Work section ---------- */
  work: {
    title:    "Our Selected Projects",
    subtitle: "Mostly UX case studies, plus brand, motion and print. More on Behance.",
    /* the cards that are shown, in this order (slugs from data/projects.js). Remove a slug to hide a card. */
    order: ["voltway", "campusflow", "axle", "the-meridian", "hospital-queue-ux", "ola-redesign", "kinetiq", "orderme", "institutional-branding", "event-branding", "brand-identity", "motion-and-more"],
    /* the bar under the cards that opens Behance. show:false removes it */
    behbar: { show: true, text: "More projects on Behance" }
  },

  /* ---------- About ---------- */
  about: {
    label: "~/about",
    lead:  "7+ years of design experience, from brand identity to product UI.",
    role:  "UI/UX Designer · Brand · Motion",
    text:  "7+ years designing dashboards, mobile apps and websites in Figma, with HTML, CSS and React on the side. I lead a team of two to four designers.",
    stats: [
      {"n": 7, "suffix": "+", "text": "7+", "label": "years designing"},
      {"n": 45, "suffix": "+", "text": "45+", "label": "events a year"},
      {"n": 24, "suffix": "+", "text": "24+", "label": "client accounts"},
      {"n": 2, "suffix": "–4", "text": "2–4", "label": "designers led"}
    ]
  },

  /* ---------- Experience (tree). Each folder opens with +. ---------- */
  experience: {
    title: "~/experience",
    range: "7+ years · 2019 → present",
    cvLabel: "Download CV",
    items: [
      {"folder": "sagar-group/", "entries": [{"title": "Sagar Group of Institutions", "meta": "Feb 2025 – Present", "role": "Senior Visual & Brand Designer · SISTec Gandhi Nagar", "bullets": ["Leads a team of 2–4 designers", "45+ institutional events a year", "Admin dashboard concept presented to leadership"]}]},
      {"folder": "technogaze/", "entries": [{"title": "Technogaze Solutions", "meta": "Jan 2024 – Nov 2024", "role": "Visual Designer, Digital & Creative", "bullets": ["24+ client accounts: UI, reels and ad creatives", "Websites designed end to end in Figma"]}]},
      {"folder": "greenmax-systems/", "entries": [{"title": "Greenmax Systems", "meta": "Jul 2020 – Oct 2022", "role": "Creative & Brand Designer", "bullets": ["Brand and product design for Octell, Xclusy and Fentech Impex", "A+ listings for 15–20 Amazon products"]}]},
      {"folder": "freelance/", "entries": [{"title": "Freelance", "meta": "2020 – 2024", "role": "UI/UX & Visual Designer", "bullets": ["Brand and web UI for Auto Custody, Be Elegance, Graces Resort and Bastion Hotel"]}]},
      {"folder": "code-eye-technology/", "entries": [{"title": "Code Eye Technology", "meta": "Mar 2019 – Apr 2020", "role": "", "bullets": []}]},
      {"folder": "education/", "entries": [{"title": "B.Sc. Electronics", "meta": "2018", "role": "Barkatullah University, Bhopal", "bullets": []}, {"title": "Google UX Design Certificate", "meta": "Coursera", "role": "", "bullets": []}, {"title": "UX & Interaction Design", "meta": "IxDF", "role": "", "bullets": []}]}
    ]
  },

  /* ---------- footer ---------- */
  footer: {
    heading: "Let’s *talk*",
    ticker:  ["Tarun Malviya is a designer who also writes the code", "Based in Bhopal, India", "Make it easy. Make it human."],
    name:    "Tarun Malviya"
  }
};
