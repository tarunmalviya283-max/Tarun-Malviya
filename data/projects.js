/* ============================================================================
   CASE STUDIES  (what opens when someone clicks a Work card or a flying card)
   Which cards show in the Work section, and in which order: data/site.js -> work.order

   Every project (copy a block to add one, delete a block to remove one):
     t          title in the case study          k       small label (UX case study, Brand & print ...)
     d          one line under the title
     cardTitle / cardLabel / card   only if the Work CARD should say something different from t / k / d
     thumb      Work card picture, 4:5 portrait, 1200 x 1500 px, kept in images/thumbnails/work-cards/   ('' = coloured placeholder card)
     tone       "dark" = white text on the card, "light" = black text
     focus      which part of the thumb stays visible, e.g. "50% 50%"  (x y)
     behance    "View on Behance" button link for THIS project
     proto      "Open prototype" button. "" = button shows "link coming soon".
                Delete the whole "proto" line for graphic projects = no prototype button.
     client, role, tools, year   small details on the left
     mono, grad, tags            used only for the coloured placeholder card
     quote      one big quote             stats    [["36","Screens designed"], ...]
     sections   [["Problem","text"], ["Approach","text"] ...]    any names, any number
     blocks     [["Main flow",["step 1","step 2"]], ...]          numbered lists
     imgs       pictures / videos on the right, in this order:
                ["images/axle/01.webp", width, height, "full", "i"]
                   width, height = real pixel size of the file
                   layout: "full" (full width) | "g2" (2 in a row) | "g3" (3 in a row)
                   type:   "i" image | "v" video (mp4, muted, loops)
     links      extra buttons: [["Live site","https://..."]]
   ============================================================================ */
window.PROJECTS={
 "voltway": {
  "t": "Voltway",
  "k": "UX case study",
  "d": "Find working EV chargers and see range at a glance.",
  "thumb": "images/thumbnails/work-cards/voltway.webp",
  "tone": "light",
  "focus": "50% 50%",
  "behance": "https://www.behance.net/tarunmalviya1",
  "proto": "",
  "client": "",
  "role": "Sole designer",
  "tools": "Figma, Prototype",
  "year": "2025",
  "quote": "Charging you can trust.",
  "stats": [
   ["36", "Screens designed"],
   ["4", "Tabs, one loop"],
   ["7", "Steps in the main flow"]
  ],
  "sections": [
   ["Problem", "Finding a charger is easy. Knowing it works, is free and will still be there when you arrive is not."],
   ["Approach", "Structured the app around four tabs (Home, Routes, Saved, Profile) and one main loop: find, trust, route, arrive, charge, pay, receipt."],
   ["Solution", "A nearby-stations map with price per kWh, rating, plug types and availability on every card, plus range and battery for your own car on the home screen."],
   ["Outcome", "A full prototype from first search to receipt, with the structure, flows and UI documented in one case study."]
  ],
  "blocks": [
   ["Main flow", ["Find a station nearby", "Trust: status, price, rating", "Route there", "Arrive", "Charge", "Pay", "Receipt"]],
   ["Four tabs", ["Home: search, nearby stations, your car", "Routes: destination, battery check, charging stops", "Saved: stations and places", "Profile: vehicles, wallet, transactions"]]
  ],
  "imgs": [
   ["images/voltway/01.webp", 2000, 1334, "full", "i"],
   ["images/voltway/02.webp", 2000, 1868, "full", "i"],
   ["images/voltway/03.webp", 2000, 2111, "full", "i"],
   ["images/voltway/04.webp", 2000, 1511, "full", "i"],
   ["images/voltway/05.webp", 2000, 1565, "full", "i"],
   ["images/voltway/06.webp", 603, 1311, "g3", "i"],
   ["images/voltway/07.webp", 603, 1311, "g3", "i"],
   ["images/voltway/08.webp", 603, 1311, "g3", "i"],
   ["images/voltway/09.webp", 603, 2474, "g3", "i"],
   ["images/voltway/10.webp", 603, 1311, "g3", "i"],
   ["images/voltway/11.webp", 603, 1311, "g3", "i"],
   ["images/voltway/12.webp", 603, 1311, "g3", "i"],
   ["images/voltway/13.webp", 603, 1311, "g3", "i"],
   ["images/voltway/14.webp", 603, 1311, "g3", "i"],
   ["images/voltway/15.webp", 603, 1311, "g3", "i"],
   ["images/voltway/16.webp", 603, 1311, "g3", "i"],
   ["images/voltway/17.webp", 603, 1311, "g3", "i"],
   ["images/voltway/18.webp", 603, 1311, "g3", "i"],
   ["images/voltway/19.webp", 603, 1311, "g3", "i"],
   ["images/voltway/20.webp", 603, 1727, "g3", "i"],
   ["images/voltway/21.webp", 603, 1727, "g3", "i"],
   ["images/voltway/22.webp", 603, 1311, "g3", "i"],
   ["images/voltway/23.webp", 603, 1797, "g3", "i"],
   ["images/voltway/24.webp", 603, 1311, "g3", "i"],
   ["images/voltway/25.webp", 900, 988, "g2", "i"],
   ["images/voltway/26.webp", 795, 1332, "g2", "i"],
   ["images/voltway/27.webp", 840, 364, "g2", "i"],
   ["images/voltway/28.webp", 812, 832, "g2", "i"],
   ["images/voltway/29.webp", 776, 872, "g2", "i"],
   ["images/voltway/30.webp", 772, 872, "g2", "i"],
   ["images/voltway/31.webp", 884, 1036, "g2", "i"],
   ["images/voltway/32.webp", 601, 1044, "g2", "i"],
   ["images/voltway/33.webp", 812, 2127, "g2", "i"],
   ["images/voltway/34.webp", 812, 536, "g2", "i"],
   ["images/voltway/35.webp", 623, 675, "g2", "i"],
   ["images/voltway/36.webp", 820, 942, "g2", "i"]
  ],
  "links": []
 },
 "campusflow": {
  "t": "CampusFlow",
  "k": "UX case study",
  "d": "One dashboard for campus events and facilities.",
  "thumb": "images/thumbnails/work-cards/campusflow.webp",
  "tone": "light",
  "focus": "25% 50%",
  "behance": "https://www.behance.net/tarunmalviya1",
  "proto": "",
  "client": "",
  "role": "UX/UI designer",
  "tools": "Figma",
  "year": "2025",
  "quote": "One place for what is happening on campus and what is available.",
  "sections": [
   ["Problem", "Event bookings and facility use are tracked in different places, so clashes and gaps are common."],
   ["Approach", "Mapped how admin staff book halls, labs and events today."],
   ["Solution", "A single dashboard for events, facilities and counts, with a clear weekly view."],
   ["Outcome", "A concept that makes conflicts visible before they happen."]
  ],
  "blocks": [
   ["Process", ["Staff workflow mapping", "Dashboard structure", "Visual design", "Prototype review"]]
  ],
  "imgs": [
   ["images/campusflow/01.webp", 1400, 749, "full", "i"],
   ["images/campusflow/02.webp", 1400, 736, "full", "i"],
   ["images/campusflow/03.webp", 1400, 1471, "full", "i"],
   ["images/campusflow/04.webp", 1400, 1838, "full", "i"],
   ["images/campusflow/05.webp", 1400, 2754, "full", "i"],
   ["images/campusflow/06.webp", 1400, 1838, "full", "i"],
   ["images/campusflow/07.webp", 1400, 1770, "full", "i"],
   ["images/campusflow/08.webp", 1400, 1823, "full", "i"],
   ["images/campusflow/09.webp", 1400, 2843, "full", "i"],
   ["images/campusflow/10.webp", 1400, 1719, "full", "i"],
   ["images/campusflow/11.webp", 1400, 1556, "full", "i"]
  ],
  "links": []
 },
 "axle": {
  "t": "Axle",
  "k": "UX case study",
  "d": "Fleet, routes and loads on one screen.",
  "thumb": "images/thumbnails/work-cards/axle.webp",
  "tone": "light",
  "focus": "50% 50%",
  "behance": "https://www.behance.net/tarunmalviya1",
  "proto": "",
  "client": "",
  "role": "UI/UX designer",
  "tools": "Figma",
  "year": "2025",
  "quote": "Fleet, routes and loads on one screen.",
  "sections": [
   ["Problem", "Fleet teams check vehicle status, route and what is loaded in different places."],
   ["Solution", "A desktop dashboard with fleet counts at the top, a trailer load layout, a route map, driver and compliance details and a truck list on one screen."],
   ["Outcome", "A dense but readable view of one truck from cab to cargo."]
  ],
  "blocks": [
   ["On the screen", ["Fleet totals and utilisation in the top bar", "Trailer load layout", "Route map with stops", "Driver and compliance panel", "Truck list to switch vehicles"]]
  ],
  "imgs": [
   ["images/axle/01.webp", 1400, 1095, "full", "i"],
   ["images/axle/02.webp", 2000, 1197, "full", "i"],
   ["images/axle/03.webp", 2000, 1629, "full", "i"],
   ["images/axle/04.webp", 2000, 1535, "full", "i"],
   ["images/axle/05.webp", 2000, 1251, "full", "i"]
  ],
  "links": []
 },
 "the-meridian": {
  "t": "The Meridian",
  "k": "UI case study",
  "d": "Browsing and shortlisting homes, made simple.",
  "cardLabel": "UX case study",
  "thumb": "images/thumbnails/work-cards/the-meridian.webp",
  "tone": "dark",
  "focus": "80% 50%",
  "behance": "https://www.behance.net/tarunmalviya1",
  "proto": "",
  "client": "",
  "role": "UI designer",
  "tools": "Figma",
  "year": "2025",
  "quote": "Glass UI for browsing, shortlisting and advertising homes.",
  "sections": [
   ["Brief", "A real estate dashboard for desktop with a glass UI, in light and dark modes."],
   ["System", "A lime and navy colour palette, a serif display face paired with a clean sans, and reusable components: sidebar, top bar, details card, ad card, map and consultant card."],
   ["Outcome", "A consistent system, shown with a motion walkthrough and the full set of screens."]
  ],
  "blocks": [
   ["Components", ["Sidebar", "Top bar", "Details card", "Ad card", "Map", "Consultant card"]]
  ],
  "imgs": [
   ["images/the-meridian/01.webp", 2000, 1882, "full", "i"],
   ["videos/the-meridian-02.mp4", 1400, 896, "full", "v"],
   ["images/the-meridian/03.webp", 2000, 1707, "full", "i"],
   ["images/the-meridian/04.webp", 2000, 1615, "full", "i"],
   ["images/the-meridian/05.webp", 2000, 1189, "full", "i"],
   ["images/the-meridian/06.webp", 2000, 643, "full", "i"]
  ],
  "links": []
 },
 "hospital-queue-ux": {
  "t": "Hospital Queue UX",
  "k": "UX case study",
  "d": "A token display that shows patients their turn.",
  "thumb": "images/thumbnails/work-cards/hospital-queue-ux.webp",
  "tone": "dark",
  "focus": "22% 50%",
  "behance": "https://www.behance.net/tarunmalviya1",
  "proto": "",
  "client": "",
  "role": "UX/UI designer",
  "tools": "Figma",
  "year": "2025",
  "quote": "A waiting room that tells you your turn, not just a number.",
  "sections": [
   ["Problem", "Patients in hospital queues do not know when they will be called and keep asking at the desk."],
   ["Approach", "Designed for glanceability from a distance, in a noisy waiting room."],
   ["Solution", "A token display with a large now-serving number, next tokens and counter names in high contrast."],
   ["Outcome", "A screen readable from across the room."]
  ],
  "blocks": [
   ["Process", ["Waiting room observation notes", "Typography and contrast tests at distance", "Display layouts for 1920x1080 screens"]]
  ],
  "imgs": [
   ["images/hospital-queue-ux/01.webp", 1400, 900, "full", "i"]
  ],
  "links": []
 },
 "ola-redesign": {
  "t": "OLA Home Screen Redesign",
  "k": "UI design",
  "d": "A new look for the OLA app home screen.",
  "cardTitle": "OLA Redesign",
  "card": "A new look for the OLA home screen.",
  "thumb": "images/thumbnails/work-cards/ola-redesign.webp",
  "tone": "dark",
  "focus": "50% 50%",
  "behance": "https://www.behance.net/tarunmalviya1",
  "proto": "",
  "mono": "OLA",
  "grad": ["#0b1a5c", "#060a22"],
  "tags": ["Mobile", "Home screen", "Redesign"],
  "sections": [
   ["Brief", "A redesign of the OLA app home screen."]
  ],
  "imgs": [
   ["images/ola-redesign/01.jpg", 600, 750, "full", "i"]
  ],
  "links": []
 },
 "kinetiq": {
  "t": "Kinetiq K1",
  "k": "UI design",
  "d": "Dashboard for an electric motorbike: range, battery, tyres and ride modes.",
  "card": "Dashboard for an electric motorbike.",
  "thumb": "images/thumbnails/work-cards/kinetiq.webp",
  "tone": "dark",
  "focus": "50% 50%",
  "behance": "https://www.behance.net/tarunmalviya1",
  "proto": "",
  "client": "",
  "role": "UI designer",
  "tools": "Figma",
  "year": "2025",
  "quote": "Range, battery, tyres and ride modes at a glance.",
  "sections": [
   ["Brief", "A dashboard for an electric motorbike, the Kinetiq K1."],
   ["Solution", "A large daily distance figure, three ride modes (Eco, Road, Sport), cards for battery, stability, tyre pressure and engine temperature, and swipe to lock or unlock the bike."],
   ["Details", "Dark UI with a green accent, with the motorbike as the visual centre of the screen."]
  ],
  "blocks": [
   ["On the screen", ["Today's rides distance", "Ride mode switch", "Battery and regen level", "Stability with lean angle", "Tyre pressure and engine temperature"]]
  ],
  "imgs": [
   ["images/kinetiq/01.webp", 1890, 1260, "full", "i"],
   ["images/kinetiq/02.webp", 1890, 1260, "full", "i"]
  ],
  "links": []
 },
 "orderme": {
  "t": "OrderMe",
  "k": "UI design",
  "d": "A grocery ordering app for quick everyday shopping.",
  "thumb": "images/thumbnails/work-cards/orderme.webp",
  "tone": "dark",
  "focus": "50% 50%",
  "behance": "https://www.behance.net/tarunmalviya1",
  "proto": "",
  "mono": "OM",
  "grad": ["#1b1d22", "#0c0d10"],
  "tags": ["Mobile app", "Grocery", "Shopping"],
  "sections": [
   ["Brief", "A grocery ordering app: shop by category and order in a few taps."]
  ],
  "imgs": [
   ["images/orderme/01.jpg", 600, 750, "full", "i"]
  ],
  "links": []
 },
 "institutional-branding": {
  "t": "Institutional Branding",
  "k": "Brand & print",
  "d": "Flex, calendars and badges for an institution.",
  "thumb": "images/thumbnails/work-cards/institutional-branding.webp",
  "tone": "dark",
  "focus": "50% 50%",
  "behance": "https://www.behance.net/tarunmalviya1",
  "client": "SISTec – Gandhi Nagar",
  "role": "Graphic designer",
  "tools": "Illustrator, Photoshop, CorelDRAW",
  "mono": "IB",
  "grad": ["#3a1a5e", "#0d0716"],
  "tags": ["Flex", "Calendar", "Badges"],
  "quote": "Dense subjects, made readable from the other side of a hall.",
  "stats": [
   ["5", "Flex designs"],
   ["12", "Months on one sheet"],
   ["3", "Badge sets"]
  ],
  "sections": [
   ["Brief", "Large-format and everyday print for the admission season and academic events: flex infographics, a one-sheet admission calendar and identity badges."],
   ["Approach", "One type system across the flex series so the five pieces read as a set, a boxed date design for quick scanning on the calendar, and every badge name checked against its source list before print."],
   ["Output", "Print-ready files for each piece."]
  ],
  "blocks": [
   ["Includes", ["Infographic flex series, 6 x 4 ft, five designs", "Admission calendar 2027, twelve months on one sheet", "Badges for the Student Activity Council, the IT department and first-year clubs"]]
  ],
  "imgs": [
   ["images/institutional-branding/01.webp", 1400, 2029, "full", "i"],
   ["images/institutional-branding/02.webp", 1400, 1971, "full", "i"],
   ["images/institutional-branding/03.webp", 1400, 2282, "full", "i"],
   ["images/institutional-branding/04.webp", 1400, 2100, "full", "i"],
   ["images/institutional-branding/05.webp", 1400, 3591, "full", "i"]
  ],
  "links": []
 },
 "event-branding": {
  "t": "Event Branding",
  "k": "Brand & print",
  "d": "Banners, stage graphics and route maps.",
  "card": "Banners, stage graphics and route maps.",
  "thumb": "images/thumbnails/work-cards/event-branding.webp",
  "tone": "dark",
  "focus": "50% 50%",
  "behance": "https://www.behance.net/tarunmalviya1",
  "client": "SISTec – Gandhi Nagar",
  "role": "Graphic designer",
  "tools": "Illustrator, Photoshop",
  "mono": "8ft",
  "grad": ["#3a1a5e", "#0d0716"],
  "tags": ["Banners", "Maps", "Large format"],
  "quote": "Big prints that need to be clear in a second.",
  "sections": [
   ["Brief", "A rural outreach visit banner (8 ft x 4 ft) and a bus routes map flex covering the towns the college buses serve."],
   ["Approach", "Strong hierarchy for viewing distance, and map screenshots redrawn into one clean route diagram."],
   ["Output", "Large-format print files."]
  ],
  "blocks": [
   ["Includes", ["Rural outreach visit banner, landscape 8 x 4 ft", "Bus routes map flex for six routes"]]
  ],
  "imgs": [
   ["images/event-branding/01.webp", 1400, 785, "full", "i"],
   ["images/event-branding/02.webp", 1400, 523, "full", "i"],
   ["images/event-branding/03.webp", 1400, 717, "full", "i"],
   ["images/event-branding/04.webp", 1400, 800, "full", "i"],
   ["images/event-branding/05.webp", 1400, 800, "full", "i"],
   ["images/event-branding/06.webp", 1400, 800, "full", "i"],
   ["images/event-branding/07.webp", 1400, 511, "full", "i"],
   ["images/event-branding/08.webp", 1400, 313, "full", "i"],
   ["images/event-branding/09.webp", 1400, 800, "full", "i"],
   ["images/event-branding/10.webp", 1100, 619, "full", "i"],
   ["images/event-branding/11.webp", 1100, 629, "full", "i"]
  ],
  "links": []
 },
 "brand-identity": {
  "t": "BeElegance & Bastion",
  "k": "Brand identity",
  "d": "Brand identity for two freelance clients.",
  "thumb": "images/thumbnails/work-cards/brand-identity.webp",
  "tone": "dark",
  "focus": "50% 50%",
  "behance": "https://www.behance.net/tarunmalviya1",
  "client": "Be Elegance, Bastion Hotel",
  "role": "Freelance designer",
  "mono": "B",
  "grad": ["#1d3a2b", "#08120d"],
  "tags": ["Brand identity", "Freelance"],
  "sections": [
   ["Brief", "Brand identity work for Be Elegance and Bastion Hotel."],
   ["Scope", "Brand identity and marketing systems, with creative direction owned end to end."]
  ],
  "imgs": [
   ["images/brand-identity/01.webp", 1400, 2447, "full", "i"],
   ["images/brand-identity/02.webp", 1400, 2223, "full", "i"],
   ["images/brand-identity/03.webp", 1400, 3773, "full", "i"]
  ],
  "links": []
 },
 "motion-and-more": {
  "t": "Motion, Reels & E-commerce",
  "k": "Motion & e-commerce",
  "d": "Motion, reels, thumbnails and product listings.",
  "thumb": "images/thumbnails/work-cards/motion-and-more.webp",
  "tone": "dark",
  "focus": "50% 50%",
  "behance": "https://www.behance.net/tarunmalviya1",
  "client": "Agency, in-house and freelance work",
  "mono": "M",
  "grad": ["#0e2a1a", "#050a07"],
  "tags": ["Motion graphics", "Reels", "YouTube", "E-commerce"],
  "sections": [
   ["Brief", "Short-form and listing work: motion graphics, reels and ad creatives, YouTube thumbnail systems (including Nonstop Cricket), and A+ listing design for 15–20 Amazon products."]
  ],
  "blocks": [
   ["Includes", ["Motion graphics", "Instagram reels and ad creatives", "YouTube thumbnails, Nonstop Cricket", "E-commerce product listing (A+ content)", "Octell powerbank visuals"]]
  ],
  "imgs": [
   ["images/motion-and-more/01.jpg", 600, 750, "full", "i"]
  ],
  "links": []
 }
};
