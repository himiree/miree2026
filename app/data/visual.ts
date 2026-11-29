// Visual projects (2019–2022), carried over from the 2023 portfolio site.
// Copy is kept as it was written there; media are resized web copies of the originals.

export type VisualMedia = { src: string; w: number; h: number; video?: boolean; caption?: string };

export type VisualProject = {
  slug: string;
  title: string;
  year: string;
  tags: string[];
  /** Shown on the Visual list */
  summary: string;
  project: string;
  duration: string;
  award?: string;
  thumb: VisualMedia;
  /** Paragraphs on the project page */
  body: string[];
  media: VisualMedia[];
  /** Closing line under the media */
  outro?: string;
};

export const VISUAL_PROJECTS: VisualProject[] = [
  {
    "slug": "ridiculous",
    "title": "Ridiculous Car Crashing Newmedia Art Exhibition",
    "year": "2022",
    "tags": [
      "Visual Identity"
    ],
    "summary": "This fictional showcase exhibits digital artworks capturing silly but desperate moments on the road. Numerous social media channels are filled with funny memes, some of which even include car accidents. The sudden destruction is captured from the perspective of an observer or driver and shared through Social Media as entertainment. This giddy scene allows you to think about what social media might bring and how it works. Splintered fragments of demolition convey unpredictability, and stretched typefaces symbolize uncontrollable speed—Both characteristics are common to both social media and car crashes.",
    "project": "School team project (Creative directing 100% · Graphic 100% · Motion 40%)",
    "duration": "May–Jun 2022 (2 months)",
    "thumb": {
      "src": "/visual/ridiculous/thumb.webp",
      "w": 1600,
      "h": 1201
    },
    "body": [
      "This fictional showcase exhibits digital artworks capturing silly but desperate moments on the road. Numerous social media channels are filled with funny memes, some of which even include car accidents. The sudden destruction is captured from the perspective of an observer or driver and shared through Social Media as entertainment.",
      "This giddy scene allows you to consider what social media might bring and how it works. Splintered fragments of demolition convey unpredictability, and stretched typefaces symbolize uncontrollable speed—Both characteristics are common to both social media and car crashes.",
      "In addition to the simple function of restoration that shows you the scene that already happened, It performs the function of entertainment by being displayed and replicated. The witness or the person who was involved in the accident responds immediately in the clips, it takes the role to add a vivid sense of realism. Sometimes a background sound source is inserted for dramatic production. A car crash is a dangerous accident that could lead to death, but it all appears in the new media for fun. it's re-edited as an interest, an attraction. This is the familiar but also bizarre behavior of using new media."
    ],
    "media": [
      {
        "src": "/visual/ridiculous/01.webp",
        "w": 1920,
        "h": 1080
      },
      {
        "src": "/visual/ridiculous/02.webp",
        "w": 2000,
        "h": 1125
      },
      {
        "src": "/visual/ridiculous/03.gif",
        "w": 1440,
        "h": 2740
      },
      {
        "src": "/visual/ridiculous/04.webp",
        "w": 2000,
        "h": 1422
      },
      {
        "src": "/visual/ridiculous/05.webp",
        "w": 2000,
        "h": 1403
      },
      {
        "src": "/visual/ridiculous/06.webp",
        "w": 2000,
        "h": 1600
      },
      {
        "src": "/visual/ridiculous/07.webp",
        "w": 2000,
        "h": 1501
      },
      {
        "src": "/visual/ridiculous/08.mp4",
        "w": 1920,
        "h": 1080,
        "video": true,
        "caption": "Caution: This video may have high levels of noise or audio interference."
      },
      {
        "src": "/visual/ridiculous/09.webp",
        "w": 2000,
        "h": 6369
      },
      {
        "src": "/visual/ridiculous/10.webp",
        "w": 2000,
        "h": 1539
      },
      {
        "src": "/visual/ridiculous/11.webp",
        "w": 2000,
        "h": 1254
      },
      {
        "src": "/visual/ridiculous/12.webp",
        "w": 2000,
        "h": 1280
      },
      {
        "src": "/visual/ridiculous/13.webp",
        "w": 2000,
        "h": 1333
      },
      {
        "src": "/visual/ridiculous/14.webp",
        "w": 2000,
        "h": 1333
      },
      {
        "src": "/visual/ridiculous/15.webp",
        "w": 2000,
        "h": 1262
      },
      {
        "src": "/visual/ridiculous/16.gif",
        "w": 1920,
        "h": 1577
      }
    ],
    "award": "Asia Design Prize Winner (2023)"
  },
  {
    "slug": "typewood",
    "title": "Typewood - Font Search App",
    "year": "2022",
    "tags": [
      "UIUX",
      "Branding",
      "Visual Identity",
      "Prototyping"
    ],
    "summary": "Typewood is a font search mobile app service. In contemporary times, the importance of visually arranging letters and text has increased for individuals, especially for designers and also all technology users who need to communicate with digital environments. Typewood offers an enhanced experience for font searching, featuring image searches and tag searches based on font classification. Additionally, It provides a platform for professional typographers to actively communicate and exchange information regarding typography.",
    "project": "Solo project / BA degree show",
    "duration": "Apr–Sep 2022 (6 months)",
    "thumb": {
      "src": "/visual/typewood/thumb.webp",
      "w": 1600,
      "h": 1200
    },
    "body": [
      "Typewood is a font search mobile app service. In contemporary times, the importance of visually arranging letters and text has increased for individuals, especially for designers and also all technology users who need to communicate with digital environments. Typewood offers an enhanced experience for font searching, featuring image searches and tag searches based on font classification. Additionally, It provides a platform for professional typographers to actively communicate and exchange information regarding typography."
    ],
    "media": [
      {
        "src": "/visual/typewood/01.gif",
        "w": 1920,
        "h": 456
      },
      {
        "src": "/visual/typewood/02.webp",
        "w": 2000,
        "h": 3261
      },
      {
        "src": "/visual/typewood/03.webp",
        "w": 1920,
        "h": 1358
      },
      {
        "src": "/visual/typewood/04.webp",
        "w": 2000,
        "h": 1442
      },
      {
        "src": "/visual/typewood/05.webp",
        "w": 2000,
        "h": 4738
      },
      {
        "src": "/visual/typewood/06.webp",
        "w": 2000,
        "h": 480
      },
      {
        "src": "/visual/typewood/07.webp",
        "w": 2000,
        "h": 5406
      },
      {
        "src": "/visual/typewood/08.webp",
        "w": 2000,
        "h": 1644
      },
      {
        "src": "/visual/typewood/09.webp",
        "w": 2000,
        "h": 1858
      },
      {
        "src": "/visual/typewood/10.webp",
        "w": 2000,
        "h": 2040
      },
      {
        "src": "/visual/typewood/11.webp",
        "w": 2000,
        "h": 5749
      },
      {
        "src": "/visual/typewood/12.webp",
        "w": 2000,
        "h": 1500
      },
      {
        "src": "/visual/typewood/13.webp",
        "w": 1722,
        "h": 1150
      },
      {
        "src": "/visual/typewood/14.webp",
        "w": 2000,
        "h": 1125
      },
      {
        "src": "/visual/typewood/15.webp",
        "w": 2000,
        "h": 1500
      },
      {
        "src": "/visual/typewood/16.webp",
        "w": 2000,
        "h": 1333
      },
      {
        "src": "/visual/typewood/17.webp",
        "w": 2000,
        "h": 1125
      },
      {
        "src": "/visual/typewood/18.webp",
        "w": 2000,
        "h": 1125
      },
      {
        "src": "/visual/typewood/19.webp",
        "w": 2000,
        "h": 1125
      },
      {
        "src": "/visual/typewood/20.webp",
        "w": 2000,
        "h": 1125
      },
      {
        "src": "/visual/typewood/21.gif",
        "w": 1920,
        "h": 456
      }
    ]
  },
  {
    "slug": "paradise",
    "title": "The Paradise Lost with Climate Change",
    "year": "2019",
    "tags": [
      "Infographic",
      "Editorial"
    ],
    "summary": "The more the temperature of each year gets increased, The more the shape of the graph extends downwards. It seems like the land(= Paradise) is melting.",
    "project": "Solo project / Infographic, Editorial",
    "duration": "Mar–Jun 2019 (4 months)",
    "thumb": {
      "src": "/visual/paradise/thumb.webp",
      "w": 1600,
      "h": 1200
    },
    "body": [
      "The more the temperature of each year gets increased, The more the shape of the graph extends downwards. It seems like the land(= Paradise) is melting."
    ],
    "media": [
      {
        "src": "/visual/paradise/01.gif",
        "w": 341,
        "h": 477
      },
      {
        "src": "/visual/paradise/02.webp",
        "w": 2000,
        "h": 1448
      },
      {
        "src": "/visual/paradise/03.webp",
        "w": 2000,
        "h": 1119
      },
      {
        "src": "/visual/paradise/04.webp",
        "w": 2000,
        "h": 1333
      },
      {
        "src": "/visual/paradise/05.webp",
        "w": 2000,
        "h": 1333
      },
      {
        "src": "/visual/paradise/06.webp",
        "w": 2000,
        "h": 1333
      },
      {
        "src": "/visual/paradise/07.webp",
        "w": 2000,
        "h": 1333
      },
      {
        "src": "/visual/paradise/08.webp",
        "w": 2000,
        "h": 1333
      },
      {
        "src": "/visual/paradise/09.webp",
        "w": 1036,
        "h": 710
      }
    ],
    "outro": "Save our planet, it's the only one we've got."
  },
  {
    "slug": "surrealism",
    "title": "Surrealism Shock - Art Exhibition",
    "year": "2022",
    "tags": [
      "Visual Identity"
    ],
    "summary": "This is a conceptual redesign project for an art exhibition. There was a Surrealism art exhibition in Seoul. They brought classical Surrealism artworks from Boimans van Böningen Museum in Rotterdam, Netherlands for this exhibition. The poster and leaflets' primary theme is a surreal mood that is dreamy and unrealistic.",
    "project": "School solo project",
    "duration": "Mar–Apr 2022 (2 months)",
    "thumb": {
      "src": "/visual/surrealism/thumb.webp",
      "w": 1274,
      "h": 686
    },
    "body": [
      "This is a conceptual redesign project for an actual exhibition. There was a Surrealism art exhibition in Seoul. They brought classical Surrealism artworks from Boimans van Böningen Museum in Rotterdam, Netherlands for this exhibition. The poster and leaflets' primary theme is a surreal mood that is dreamy and unrealistic.",
      "The design concept reflects the painting style of Salvador Dali, a representative surrealist painter. Typography and a shimmering line across the poster flow vertically and stretch like his painting style. Also, the main color blue is associated with freedom, intuition, imagination, inspiration, and sensitivity. By using the gradient effect, it expresses a vague boundary between fantasy and reality."
    ],
    "media": [
      {
        "src": "/visual/surrealism/01.webp",
        "w": 2000,
        "h": 2252
      },
      {
        "src": "/visual/surrealism/02.webp",
        "w": 2000,
        "h": 2915
      },
      {
        "src": "/visual/surrealism/03.webp",
        "w": 2000,
        "h": 1333
      },
      {
        "src": "/visual/surrealism/04.webp",
        "w": 2000,
        "h": 1676
      },
      {
        "src": "/visual/surrealism/05.webp",
        "w": 2000,
        "h": 5061
      },
      {
        "src": "/visual/surrealism/06.webp",
        "w": 2000,
        "h": 2009
      },
      {
        "src": "/visual/surrealism/07.webp",
        "w": 2000,
        "h": 2999
      },
      {
        "src": "/visual/surrealism/08.webp",
        "w": 2000,
        "h": 1334
      },
      {
        "src": "/visual/surrealism/09.webp",
        "w": 2000,
        "h": 406
      }
    ],
    "award": "Graphis New Talent Awards 2023 Silver"
  },
  {
    "slug": "35hz",
    "title": "35Hz Coffee",
    "year": "2022",
    "tags": [
      "Branding"
    ],
    "summary": "Another fictional brand for a school branding project here. 35Hz is the numerical standard you can measure as the brain wave. It occurs when you focus on something significantly or solve a certain problem in activating creativity. You will love 35Hz-Coffee if you are a coffee junkie in a hectic city, the only coffee used by brainiacs. Make your day fruitful by enhancing the 35Hz-brain-wave energy.",
    "project": "School solo project",
    "duration": "Nov–Dec 2022 (2 months)",
    "thumb": {
      "src": "/visual/35hz/thumb.webp",
      "w": 1600,
      "h": 1142
    },
    "body": [
      "Another fictional brand for a school branding project here. 35Hz is the numerical standard you can measure as the brain wave. It occurs when you focus on something significantly or solve a certain problem in activating creativity. You will love 35Hz-Coffee if you are a coffee junkie in a hectic city, the only coffee used by brainiacs. Make your day fruitful by enhancing the 35Hz-brain-wave energy."
    ],
    "media": [
      {
        "src": "/visual/35hz/01.gif",
        "w": 1980,
        "h": 1800
      },
      {
        "src": "/visual/35hz/02.webp",
        "w": 2000,
        "h": 1271
      },
      {
        "src": "/visual/35hz/03.webp",
        "w": 2000,
        "h": 2332
      },
      {
        "src": "/visual/35hz/04.webp",
        "w": 2000,
        "h": 3820
      },
      {
        "src": "/visual/35hz/05.webp",
        "w": 1500,
        "h": 1250
      },
      {
        "src": "/visual/35hz/06.webp",
        "w": 2000,
        "h": 1442
      },
      {
        "src": "/visual/35hz/07.webp",
        "w": 1800,
        "h": 1500
      },
      {
        "src": "/visual/35hz/08.webp",
        "w": 2000,
        "h": 1389
      },
      {
        "src": "/visual/35hz/09.webp",
        "w": 2000,
        "h": 1333
      },
      {
        "src": "/visual/35hz/10.webp",
        "w": 2000,
        "h": 1407
      },
      {
        "src": "/visual/35hz/11.webp",
        "w": 2000,
        "h": 1429
      },
      {
        "src": "/visual/35hz/12.webp",
        "w": 2000,
        "h": 1339
      },
      {
        "src": "/visual/35hz/13.webp",
        "w": 2000,
        "h": 2000
      }
    ]
  }
];

export function getVisualProject(slug: string) {
  return VISUAL_PROJECTS.find((p) => p.slug === slug);
}
