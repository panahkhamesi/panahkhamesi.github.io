// Update the TODO fields here. Empty fields are hidden unless a fallback is supplied.
window.portfolioContent = {
  artist: "Panah Khamesi",
  nameFa: "", // TODO: Persian spelling of the artist's name
  instagram: "", // TODO: full Instagram profile URL
  email: "", // TODO: commission and purchase email address
  location: "", // TODO: artist location
  siteUrl: "", // TODO: deployed site URL, including any project folder and trailing slash
  portrait: { src: "", alt: "", width: 0, height: 0 }, // TODO: photo path, alt text and pixel dimensions
  tagline: "", // TODO: one-line studio tagline
  process: "", // TODO: short description of the making process
  bio: "", // TODO: short artist biography
  // Draft to review: ["Tell me what you have in mind", "Discuss the piece and its details", "Confirm the commission"].
  commissionSteps: [], // TODO: add the custom-order steps in order
  // Optional room fields: year, heightCm, size, materials and price.
  pieces: [
    {
      id: "melting-clock", title: "The melting clock", catalogue: "01",
      photos: [4, 3, 5], cover: 4, angles: ["Front", "Three-quarter", "Detail"],
      day: ["#e8cdd0", "#34201e", "#7a2e3a"], night: ["#332127", "#f7e7dd", "#e6aeb9"],
      swatch: "#a45264", annotation: "Any clock that finds its way into his hands begins to melt. :)"
    },
    {
      id: "starry-night", title: "Starry Night", catalogue: "02",
      photos: [13, 14], cover: 13, angles: ["Full figure", "Painting detail"],
      day: ["#d0dce6", "#1b293a", "#344d69"], night: ["#222c3b", "#eaf0f7", "#f1ca7d"],
      swatch: "#6e8fb0", annotation: "He lifts The Starry Night above his head, waiting to see delight and wonder reflected in your eyes…"
    },
    {
      id: "sunflowers", title: "Sunflowers", catalogue: "03",
      photos: [30, 31], cover: 30, angles: ["Full figure", "Painting detail"],
      day: ["#ebd8ae", "#302620", "#5e4122"], night: ["#352e24", "#fff0d0", "#edc47a"],
      swatch: "#d9a441", annotation: "Some paintings are more than works of art; they are pieces of the artist's soul."
    },
    {
      id: "flower-crown", title: "The flower crown", catalogue: "04",
      photos: [25, 26], cover: 25, angles: ["Flower crown", "Straw hat"],
      day: ["#d5ded2", "#243224", "#435b44"], night: ["#27342d", "#e9f4e5", "#c3d7b6"],
      swatch: "#6f8f6a", annotation: "Two different worlds, brought together by one shared passion: a boundless love for painting."
    },
    {
      id: "at-the-easel", title: "At the easel", catalogue: "05",
      photos: [6, 7, 8], cover: 6, angles: ["Full scene", "Side", "Bust detail"],
      day: ["#d8d4d1", "#2a2423", "#58424b"], night: ["#312d31", "#f7edf2", "#dabdca"],
      swatch: "#71636e", annotation: "I imagined myself watching Vincent van Gogh in his studio, as he quietly sculpted a bust of himself…",
      study: {
        title: "Inside the miniature studio",
        overview: { id: "whole-work", title: "The whole work", photo: 6,
          caption: "A painter reaches past a portrait bust. Behind the stool, flowers fill an easel. Two more paintings rest on the tiled floor." },
        details: [
          { id: "portrait-bust", title: "The portrait bust", photo: 8, pin: [0.48, 0.39], region: [0.43, 0.17, 0.46, 0.50],
            caption: "Light catches the ridges of the beard and the planes of the cheek. The gray surface stands out against the warm paint behind it." },
          { id: "flower-painting", title: "Flowers on the easel", photo: 6, pin: [0.29, 0.44], region: [0.18, 0.27, 0.25, 0.34],
            caption: "A pale vase sits beneath the clustered flower heads. From this angle, the little canvas can be seen almost to its lower edge." },
          { id: "floor-canvases", title: "Beneath the stool", photo: 7, pin: [0.35, 0.78], region: [0.19, 0.62, 0.31, 0.27],
            caption: "A dark portrait leans against the front leg. Through the gap beneath the stool, a second canvas shows a swirl of blue sky." }
        ]
      }
    }
  ],
  photos: {
    1: [3648, 4559, "Detail of a wide-brimmed hat and blue overalls on a figure holding a small picture", "1794136938077-01.jpeg"],
    2: [3392, 4237, "Full-length figure in a dark hat and blue overalls on a round base", "1794137250696-01.jpeg"],
    3: [3648, 5472, "Angled view of a mustached figure in patterned shorts holding a melting clock", "1794151760713-01.jpeg"],
    4: [3648, 5472, "Full-length figure in a striped jacket and blue boots cradling a melting clock", "1794151814900-01.jpeg"],
    5: [3648, 5472, "Close-up of the clock tucked under the figure’s arm", "1794151900592-01.jpeg"],
    6: [3648, 4557, "A painter beside a small bust on a stool and an easel with a flower painting", "1795513184764-01.jpeg"],
    7: [3648, 4557, "Side view of the miniature studio with the painter reaching toward the bust", "1795513225970-01.jpeg"],
    8: [3648, 4557, "Close-up of the gray bust against the painted flowers on the easel", "1795513331403-01.jpeg"],
    9: [3648, 4557, "Full-length view of a mustached figure lifting a framed portrait", "1795540214418-01.jpeg"],
    10: [3648, 4557, "Close-up of the raised frame and the figure’s painted mustache", "1795540270211-01.jpeg"],
    11: [3648, 4561, "A figure raising a frame beside a figure in a green head covering", "1795540340098-01.jpeg"],
    12: [3648, 4557, "Seated figure in a plum dress and green head covering holding a portrait", "1795540432435-01.jpeg"],
    13: [3485, 4354, "Full-length figure in a green vest raising a miniature Starry Night", "1795540484040-01.jpeg"],
    14: [3648, 4557, "Close-up of the painted night sky between the figure’s raised hands", "1795540532295-01.jpeg"],
    15: [3648, 4557, "A red-bearded figure standing beside a suitcase stacked with paintings", "1795540849007-01.jpeg"],
    16: [2964, 3707, "Small canvases leaning against a pink suitcase at the figure’s boot", "1795540884760-01.jpeg"],
    17: [3356, 4199, "An ear surrounded by painted flowers on a miniature easel", "1795540993758-01.jpeg"],
    18: [3648, 4557, "Angled view of a standing figure with a cane beside a seated figure", "1795541078687-01.jpeg"],
    19: [3239, 4047, "Front view of the pair with the seated figure’s crossed legs visible", "1795541314097-01.jpeg"],
    20: [3456, 4316, "Portrait bust of a bearded man in an ochre hat and blue jacket", "1795541414280-01.jpeg"],
    21: [3648, 4557, "Front view of a red-haired portrait bust with a cat curled around the shoulders", "1795547178859-01.jpeg"],
    22: [3204, 4008, "Three-quarter view of the portrait bust and the cat’s striped tail", "1795547274976-01.jpeg"],
    23: [3648, 4557, "A hat-wearing figure standing beside a chair and small paintings", "1795551344369-01.jpeg"],
    24: [3532, 4413, "A red-bearded figure in a tall hat and patterned coat holding a small portrait", "1795551526389-01.jpeg"],
    25: [3648, 4557, "Close-up of the flower-crowned bust with the straw-hatted bust behind it", "1795551824058-01.jpeg"],
    26: [3377, 4219, "The straw-hatted bust in focus with the flower-crowned bust behind it", "1795551856110-01.jpeg"],
    27: [3351, 4185, "Front view of a red-bearded portrait bust in a jacket and waistcoat", "1795551916257-01.jpeg"],
    28: [3366, 4204, "Angled view of the red-bearded portrait bust against a dark background", "1795552152084-01.jpeg"],
    29: [3392, 4237, "A figure in a long coat lifting a small painting above its hat", "1795552454036-01.jpeg"],
    30: [3648, 5472, "Full-length figure in blue and burgundy holding a miniature Sunflowers", "IMG_4352.JPG"],
    31: [3648, 5472, "Close-up of the miniature Sunflowers against a blue sweater and burgundy overalls", "IMG_4359.JPG"]
  },
  strings: {
    en: {
      skip: "Skip to content", nav: "Main navigation", navWork: "Work", navAbout: "About",
      navContact: "Contact", by: "by {name}", medium: "Hand-sculpted · Hand-painted",
      heroCaption: "The melting clock", view: "View the work", commission: "Commission a piece",
      work: "Selected Work", workIntro: "Famous artists reimagined as everyday people, with tiny painted canvases and a few playful details.",
      contactPending: "Contact details coming soon.", other: "Other work", craft: "The details",
      detailRegion: "Craft photos", about: "About {name}", portraitPending: "Artist portrait",
      bioPending: "Artist bio coming soon.",
      contact: "Commission a piece", email: "Email Panah Khamesi", instagram: "Instagram",
      close: "Close gallery", previous: "Previous photo", next: "Next photo", photoCount: "{current} of {total}",
      open: "View photos of {title}", size: "Size", materials: "Materials", price: "Price",
      piecePending: "Size and materials to come", languageName: "English"
    },
    fa: null // TODO: add Persian strings using the English keys; the language toggle then appears.
  },
  // TODO: optional localized tagline, bio, process, location, commissionSteps, portrait alt,
  // piece captions (pieces by index), detail captions (details by index) and photo descriptions (photoAlt by photo number).
  translations: { fa: {} }
};

{
  const museum = window.portfolioContent;
  museum.archive = [
    [1, "The picture in hand"], [2, "Hat and overalls"], [9, "A portrait held aloft"],
    [10, "The raised frame"], [11, "Two figures with portraits"], [12, "Portrait in hand"],
    [15, "The suitcase of paintings", "An artist always has something to show, even if the whole world passes them by without a glance."], [16, "Canvases at the painter’s feet"],
    [17, "The flower-framed ear", "For those who truly listen when others need to be heard."], [18, "The seated pair"], [19, "The seated pair, front view"],
    [20, "The straw hat"], [21, "Portrait with a cat"], [22, "Portrait with a cat, angled view"],
    [23, "Beside the chair", "It seems he is still searching for a place to share fragments of his world…"], [24, "The tall hat", "This time, it seems the Mad Hatter himself has styled Vincent van Gogh."], [27, "The red-bearded bust", "Inspired by the image of Vincent van Gogh, yet free from the constraints of likeness."],
    [28, "The red-bearded bust, angled view"], [29, "Painting held overhead", "Some dreams are so vast that they can only be held above our heads."]
  ].map(([photo, caption, note]) => ({ photo, caption, note }));
  museum.loupes = [
    { photo: 31, caption: "Sunflowers", point: [48, 57] },
    { photo: 14, caption: "Starry Night", point: [50, 20] },
    { photo: 8, caption: "The studio bust", point: [60, 42], study: { work: "at-the-easel", view: "portrait-bust" } }
  ];
  // Pin positions follow the portrait order in each photograph, in percentages.
  museum.pair = [
    { photo: 25, pins: [[37, 19], [73, 28]], title: "The flower crown", caption: "Frida — a woman whose pain could never diminish the power of her presence." },
    { photo: 26, pins: [[76, 29], [33, 34]], title: "The straw hat", caption: "A broad ochre brim frames the second portrait." }
  ];
  Object.assign(museum.strings.en, {
    museum: "The Tiny Museum of Tiny Masters",
    heroLine: "Famous artists, small enough for a desk.",
    heroBy: "by {name}", navWork: "Rooms", navContact: "Gift shop",
    enter: "Enter the museum", shopLink: "Visit the gift shop", opening: "Opening hours · Your local time",
    hang: "Hanging the exhibits", skipDoors: "Skip the doors", timeButton: "A very soft clock",
    roomMap: "Room map", roomIndex: "Museum directory", roomCount: "Room {current} / {total}",
    catalogue: "Cat. {number}", room: "Room {number}", exhibit: "Enter the exhibit",
    views: "All exhibit photographs", year: "Year", heightCm: "Height", ruler: "Height in cm",
    exhibitPrevious: "Previous exhibit", exhibitNext: "Next exhibit", close: "Leave exhibit",
    previous: "Previous photograph", next: "Next photograph", angleCount: "{angle} · {current} / {total}",
    closer: "Look Closer", closerIntro: "A closer look at what fits on a tiny canvas.",
    zoomPhoto: "Magnify {title}", touchZoomHelp: "Hold a photo, then slide to explore.",
    pairLoadError: "The photograph could not load. Select the portrait to try again.",
    photoLoadError: "Photograph unavailable", retryPhoto: "Retry photograph",
    pair: "The Pair", pairIntro: "Vincent van Gogh and Frida Kahlo, seen together.",
    archive: "The Archive", archiveIntro: "Drag the top photo away.", archivePrints: "Archive prints",
    shuffle: "Shuffle the prints", archiveCount: "{current} / {total}",
    archiveAnnouncement: "{current} of {total}. {caption}",
    gift: "The gift shop", giftIntro: "Have a masterpiece in mind? There’s room for a small one.",
    contactPending: "The gift shop is between opening hours. Please check back for contact details.",
    admit: "Admit one", ticketTitle: "Commission enquiry", nameLabel: "Name", emailLabel: "Email",
    pieceLabel: "Which masterpiece should we shrink?", messageLabel: "Message",
    submitTicket: "Tear off & email", ticketSubject: "Commission enquiry for Panah Khamesi",
    ticketSent: "Your ticket is ready in your email app.",
    daylight: "Daylight", afterHours: "After hours", theme: "Gallery lighting",
    footer: "Please do not touch (but do ask to buy).", copyright: "© 2026 Panah Khamesi",
    viewCursor: "view", dragCursor: "drag", up: "Back to entrance",
    roomArrow: "↓", folio: "Museum catalogue", handMade: "Hand-sculpted & hand-painted"
  });
}
