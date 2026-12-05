import type { SiteRouteId } from "../../../content/routes.ts";

export interface PageStudy {
  title: string;
  description: string;
  meta: readonly string[];
  mediaId: string;
  imageAlt: string;
}

export interface PageStep {
  number: string;
  title: string;
  description: string;
  mediaId?: string;
}

interface PageHeroContent {
  hero: {
    titleLines: readonly [string, string];
    description: string;
  };
}

interface PageIntroduction {
  introduction: {
    kicker: string;
    title: string;
    body: string;
  };
}

export interface HomeSeoPageContent {
  hero: Pick<PageHeroContent["hero"], "description">;
}

export interface CategoryLandingPageContent extends PageHeroContent {
  categoryIndexTitle: string;
  introduction: {
    title: string;
  };
  summary: {
    body: string;
  };
}

export interface CategoryDetailPageContent
  extends PageHeroContent,
    PageIntroduction {
  studies: readonly PageStudy[];
  steps: readonly PageStep[];
}

export interface AboutPageContent extends PageHeroContent, PageIntroduction {
  studies: readonly PageStudy[];
}

export interface ContactPageContent extends PageHeroContent {
  introduction: {
    kicker: string;
    body: string;
  };
}

export type PageContent =
  | HomeSeoPageContent
  | CategoryLandingPageContent
  | CategoryDetailPageContent
  | AboutPageContent
  | ContactPageContent;

export const enPageContent = {
  "home": {
    "hero": {
      "description": "DRAUMIA designs complete, bespoke interiors—bringing space planning, custom millwork, furnishings, and architectural finishes together as one considered home."
    },
  },
  "furniture": {
  "categoryIndexTitle": "Distinct Expressions. Made for Living.",
    "hero": {
      "titleLines": [
        "Furniture",
        "Made to Belong"
      ],
      "description": "Curated and custom-made furniture considered around the room—its scale, architecture, materials and the way it will be lived in."
    },
    "introduction": {
      "title": "A room should feel complete, not simply furnished."
    },
    "summary": {
      "body": "At DRAUMIA, furniture begins with the room—not the catalogue. We consider scale, architecture, light, circulation and material before selecting, adapting or custom-making each piece. Upholstery, tables, storage, lighting and decorative elements are composed as part of one interior, so comfort, proportion and finish feel intentional. The result is a room that feels resolved, personal and naturally connected to the home around it."
    }
  },
  "furniture-organic-modern": {
    "hero": {
      "titleLines": [
        "Organic Modern",
        "Soft Forms, Grounded Living"
      ],
      "description": "Soft silhouettes, natural textures and warm timber shaped around calm, light-filled living."
    },
    "introduction": {
      "kicker": "Furniture Collection",
      "title": "Natural materials. Precise relationships.",
      "body": "Organic Modern is not defined by a single material or silhouette. It comes from the relationship between furniture, architecture, light and the space around them. At DRAUMIA, we shape those relationships through proportion, material, comfort and detail—selecting, adapting or custom-making pieces so the finished room feels natural rather than styled."
    },
    "studies": [
      {
        "title": "Grounded Proportions",
        "description": "Low-profile seating, substantial timber and filtered daylight give the room a grounded presence while preserving a sense of openness and ease.",
        "meta": [
          "Study 01",
          "ORGANIC MODERN LIVING"
        ],
        "mediaId": "gallery-01",
        "imageAlt": "Organic Modern editorial study showing form and proportion"
      },
      {
        "title": "Curves That Soften the Room",
        "description": "Generous curves, rounded tables and natural textures soften strong architectural lines, creating an easy transition between the interior and the landscape beyond.",
        "meta": [
          "Study 02",
          "ORGANIC MODERN COMPOSITION"
        ],
        "mediaId": "gallery-02",
        "imageAlt": "Organic Modern editorial study showing material and touch"
      },
      {
        "title": "Layers of Quiet",
        "description": "Pale timber, soft upholstery and tonal layering create warmth without visual weight, shaping a bedroom that feels restful, tactile and quietly resolved.",
        "meta": [
          "Study 03",
          "ORGANIC MODERN BEDROOM"
        ],
        "mediaId": "gallery-03",
        "imageAlt": "Organic Modern editorial study showing detail and rhythm"
      }
    ],
    "steps": [
      {
        "number": "01",
        "title": "Read the Room",
        "description": "We begin with architecture, natural light, views, circulation and everyday use before deciding what belongs in the space."
      },
      {
        "number": "02",
        "title": "Shape the Balance",
        "description": "Scale, silhouette, material warmth and negative space are considered together so every piece contributes without overwhelming the room."
      },
      {
        "number": "03",
        "title": "Refine the Experience",
        "description": "Upholstery, finishes, dimensions and tactile details are refined for comfort and character, allowing each piece to feel naturally at home in the interior."
      }
    ],
  },
  "furniture-modern-minimalism": {
    "hero": {
      "titleLines": [
        "Modern Minimalism",
        "Clarity, Made Livable"
      ],
      "description": "Clean lines, quiet materials and purposeful forms with nothing added without reason."
    },
    "introduction": {
      "kicker": "Furniture Collection",
      "title": "Fewer elements. Greater intention.",
      "body": "A refined minimalist interior depends on more than removing things. With fewer elements in view, every proportion, junction, material and finish carries greater weight. At DRAUMIA, we refine these relationships carefully—selecting, adapting or custom-making furniture so each piece earns its place and the room feels complete without excess."
    },
    "studies": [
      {
        "title": "Precision in Contrast",
        "description": "Low-profile seating, sculptural forms and a restrained monochrome palette create a strong visual centre while generous negative space keeps the room calm and balanced.",
        "meta": [
          "Study 01",
          "MINIMALIST LIVING ROOM"
        ],
        "mediaId": "gallery-01",
        "imageAlt": "Modern Minimalism editorial study showing form and proportion"
      },
      {
        "title": "Let Architecture Lead",
        "description": "When architecture carries the strongest gesture, furniture takes a quieter role. Carefully placed pieces preserve the openness of the room while allowing form, light and volume to remain the focus.",
        "meta": [
          "Study 02",
          "MINIMALIST ARCHITECTURAL INTERIOR"
        ],
        "mediaId": "gallery-02",
        "imageAlt": "Modern Minimalism editorial study showing material and touch"
      },
      {
        "title": "Quiet Comfort",
        "description": "Soft neutrals, warm textures and carefully scaled furniture bring comfort to a pared-back bedroom, proving that minimalism can feel restful without losing clarity.",
        "meta": [
          "Study 03",
          "MINIMALIST BEDROOM"
        ],
        "mediaId": "gallery-03",
        "imageAlt": "Modern Minimalism editorial study showing detail and rhythm"
      }
    ],
    "steps": [
      {
        "number": "01",
        "title": "Read the Room",
        "description": "We begin with architecture, natural light, views, circulation and everyday use before deciding what belongs in the space."
      },
      {
        "number": "02",
        "title": "Shape the Balance",
        "description": "Scale, silhouette, material warmth and negative space are considered together so every piece contributes without overwhelming the room."
      },
      {
        "number": "03",
        "title": "Refine the Experience",
        "description": "Upholstery, finishes, dimensions and tactile details are refined for comfort and character, allowing each piece to feel naturally at home in the interior."
      }
    ],
  },
  "furniture-refined-contemporary": {
    "hero": {
      "titleLines": [
        "Refined Contemporary",
        "Luxury, Held in Balance"
      ],
      "description": "Polished materials, tailored proportions and subtle contrast create an understated sense of luxury."
    },
    "introduction": {
      "kicker": "Furniture Collection",
      "title": "Refinement without excess.",
      "body": "Refined Contemporary is shaped by discernment rather than display. Rich materials, considered proportions and finely resolved details bring depth to the interior, while restraint keeps the overall expression calm and composed. The result is a home with presence and sophistication—formal enough to feel special, yet comfortable enough for everyday life."
    },
    "studies": [
      {
        "title": "Comfort at Grand Scale",
        "description": "Generous, low-profile seating brings intimacy to a soaring interior, balancing monumental stone, full-height glazing and sculptural light with a more human sense of comfort.",
        "meta": [
          "Study 01",
          "REFINED CONTEMPORARY LIVING"
        ],
        "mediaId": "gallery-01",
        "imageAlt": "Refined Contemporary editorial study showing form and proportion"
      },
      {
        "title": "Warmth Within Scale",
        "description": "Walnut architecture, expansive glazing and softly rounded seating temper the volume of a double-height room, creating grandeur without distance and warmth without visual heaviness.",
        "meta": [
          "Study 02",
          "REFINED CONTEMPORARY INTERIOR"
        ],
        "mediaId": "gallery-02",
        "imageAlt": "Refined Contemporary editorial study showing material and touch"
      },
      {
        "title": "A Sense of Occasion",
        "description": "A central fireplace, layered textures and carefully balanced seating give the room a quiet formality, creating an interior that feels composed and distinctive without becoming precious.",
        "meta": [
          "Study 03",
          "REFINED FIRESIDE LIVING"
        ],
        "mediaId": "gallery-03",
        "imageAlt": "Refined Contemporary editorial study showing detail and rhythm"
      }
    ],
    "steps": [
      {
        "number": "01",
        "title": "Read the Room",
        "description": "We begin with architecture, natural light, views, circulation and everyday use before deciding what belongs in the space."
      },
      {
        "number": "02",
        "title": "Shape the Balance",
        "description": "Scale, silhouette, material warmth and negative space are considered together so every piece contributes without overwhelming the room."
      },
      {
        "number": "03",
        "title": "Refine the Experience",
        "description": "Upholstery, finishes, dimensions and tactile details are refined for comfort and character, allowing each piece to feel naturally at home in the interior."
      }
    ],
  },
  "furniture-mid-century-modern": {
    "hero": {
      "titleLines": [
        "Mid-Century Modern",
        "Familiar Forms, Made Current"
      ],
      "description": "Sculptural silhouettes, warm woods and expressive details with enduring mid-century character."
    },
    "introduction": {
      "kicker": "Furniture Collection",
      "title": "Classic character, without the nostalgia.",
      "body": "Mid-Century Modern endures because its principles still feel relevant: clear proportions, honest materials, practical comfort and forms with personality. Rather than recreating a period interior, we carry those qualities forward—pairing familiar silhouettes and warm materials with contemporary architecture, scale and everyday living."
    },
    "studies": [
      {
        "title": "Materials with Memory",
        "description": "Warm timber, leather, stone and slender metal details bring depth and familiarity to an open-plan interior, giving classic mid-century materials a distinctly contemporary setting.",
        "meta": [
          "Study 01",
          "MID-CENTURY LIVING & DINING"
        ],
        "mediaId": "gallery-01",
        "imageAlt": "Mid-Century Modern editorial study showing form and proportion"
      },
      {
        "title": "Old and New, in Dialogue",
        "description": "A generous curved sofa set against rich timber joinery brings contemporary softness to a familiar material palette, allowing classic warmth and current forms to coexist without competing.",
        "meta": [
          "Study 02",
          "MID-CENTURY SOCIAL SPACE"
        ],
        "mediaId": "gallery-02",
        "imageAlt": "Mid-Century Modern editorial study showing material and touch"
      },
      {
        "title": "Vintage Character, Easy Living",
        "description": "Furniture, warm accents and broad glazing create a relaxed, light-filled interior, with mid-century references woven naturally into everyday life rather than staged as nostalgia.",
        "meta": [
          "Study 03",
          "MID-CENTURY CONTEMPORARY LIVING"
        ],
        "mediaId": "gallery-03",
        "imageAlt": "Mid-Century Modern editorial study showing detail and rhythm"
      }
    ],
    "steps": [
      {
        "number": "01",
        "title": "Read the Room",
        "description": "We begin with architecture, natural light, views, circulation and everyday use before deciding what belongs in the space."
      },
      {
        "number": "02",
        "title": "Shape the Balance",
        "description": "Scale, silhouette, material warmth and negative space are considered together so every piece contributes without overwhelming the room."
      },
      {
        "number": "03",
        "title": "Refine the Experience",
        "description": "Upholstery, finishes, dimensions and tactile details are refined for comfort and character, allowing each piece to feel naturally at home in the interior."
      }
    ],
  },
  "furniture-italian-modern": {
    "hero": {
      "titleLines": [
        "Italian Modern",
        "rchitectural Forms, Effortless Comfort"
      ],
      "description": "Architectural forms, tactile finishes and confident proportions balanced with effortless comfort."
    },
    "introduction": {
      "kicker": "Furniture Collection",
      "title": "Presence without formality.",
      "body": "Italian Modern brings together architectural scale and an instinctive sense of comfort. Bold silhouettes, expressive materials and generous proportions give each piece a distinct presence, while softness, tactility and thoughtful restraint keep the interior relaxed. The result feels sophisticated without becoming formal—confident, inviting and naturally suited to everyday life."
    },
    "studies": [
      {
        "title": "Generous by Design",
        "description": "Deep seating, low profiles and substantial forms create a strong sense of presence, while warm materials and sculptural lighting keep the room inviting, relaxed and distinctly residential.",
        "meta": [
          "Study 01",
          "ITALIAN MODERN LIVING"
        ],
        "mediaId": "gallery-01",
        "imageAlt": "Italian Modern editorial study showing form and proportion"
      },
      {
        "title": "Low Lines. Deep Comfort.",
        "description": "A low upholstered bed, dark timber and softly integrated lighting create an enveloping sense of calm, using horizontal proportions to make the bedroom feel grounded, intimate and deeply comfortable.",
        "meta": [
          "Study 02",
          "ITALIAN MODERN BEDROOM"
        ],
        "mediaId": "gallery-02",
        "imageAlt": "Italian Modern editorial study showing material and touch"
      },
      {
        "title": "Strong Forms. Open Horizons.",
        "description": "Substantial lounge seating is balanced by broad glazing, natural light and views beyond, allowing furniture with weight and character to sit comfortably within an open architectural setting.",
        "meta": [
          "Study 03",
          "ITALIAN MODERN INDOOR–OUTDOOR LIVING"
        ],
        "mediaId": "gallery-03",
        "imageAlt": "Italian Modern editorial study showing detail and rhythm"
      }
    ],
    "steps": [
      {
        "number": "01",
        "title": "Read the Room",
        "description": "We begin with architecture, natural light, views, circulation and everyday use before deciding what belongs in the space."
      },
      {
        "number": "02",
        "title": "Shape the Balance",
        "description": "Scale, silhouette, material warmth and negative space are considered together so every piece contributes without overwhelming the room."
      },
      {
        "number": "03",
        "title": "Refine the Experience",
        "description": "Upholstery, finishes, dimensions and tactile details are refined for comfort and character, allowing each piece to feel naturally at home in the interior."
      }
    ],
  },
  "furniture-bauhaus": {
    "hero": {
      "titleLines": [
        "Bauhaus",
        "Purpose, Given Form"
      ],
      "description": "Functional geometry, honest materials and disciplined composition, shaped by clarity and purpose."
    },
    "introduction": {
      "kicker": "Furniture Collection",
      "title": "Nothing without purpose.",
      "body": "Bauhaus is more than a visual language of geometry and primary colour. Its strength lies in the idea that function, construction and form should work as one. Materials are expressed honestly, structure is allowed to remain visible, and colour is used with intention. The result is direct and disciplined, yet practical enough to belong naturally in everyday life."
    },
    "studies": [
      {
        "title": "Color with Purpose",
        "description": "A cobalt sofa, graphic artwork and a disciplined black-and-white grid use colour as part of the composition, creating rhythm and identity without relying on decoration.",
        "meta": [
          "Study 01",
          "BAUHAUS LIVING ROOM"
        ],
        "mediaId": "gallery-01",
        "imageAlt": "Bauhaus editorial study showing form and proportion"
      },
      {
        "title": "Order in Everyday Life",
        "description": "Clear geometry, functional furniture and carefully placed blocks of colour bring structure to an open-plan interior, allowing practical living and strong visual character to coexist.",
        "meta": [
          "Study 02",
          "BAUHAUS OPEN-PLAN LIVING"
        ],
        "mediaId": "gallery-02",
        "imageAlt": "Bauhaus editorial study showing material and touch"
      },
      {
        "title": "Structure Made Visible",
        "description": "Tubular frames, glass surfaces, modular storage and dark leather express construction rather than conceal it, giving the room an architectural clarity rooted in material and function.",
        "meta": [
          "Study 03",
          "BAUHAUS LOUNGE"
        ],
        "mediaId": "gallery-03",
        "imageAlt": "Bauhaus editorial study showing detail and rhythm"
      }
    ],
    "steps": [
      {
        "number": "01",
        "title": "Read the Room",
        "description": "We begin with architecture, natural light, views, circulation and everyday use before deciding what belongs in the space."
      },
      {
        "number": "02",
        "title": "Shape the Balance",
        "description": "Scale, silhouette, material warmth and negative space are considered together so every piece contributes without overwhelming the room."
      },
      {
        "number": "03",
        "title": "Refine the Experience",
        "description": "Upholstery, finishes, dimensions and tactile details are refined for comfort and character, allowing each piece to feel naturally at home in the interior."
      }
    ],
  },
  "bespoke": {
  "categoryIndexTitle": "Designed Into the Home. Not Added After.",
  "hero": {
    "titleLines": [
      "Custom Interiors",
      "Made for the Way You Live"
    ],
    "description": "Cabinetry, kitchens, baths, doors, wall systems and architectural finishes—designed and coordinated specifically for your home, from first concept through production and installation."
  },
  "introduction": {
    "title": "Every detail, resolved as part of the whole."
  },
  "summary": {
    "body": "True bespoke work should feel inseparable from the home itself. Cabinetry aligns with the architecture. Storage follows daily routines. Materials repeat with purpose. Doors, panels, stone and built-in elements speak the same design language. By coordinating design, technical detailing, production and installation from the outset, DRAUMIA creates custom interiors that feel integrated rather than assembled—specific to the space, considered in use and unmistakably personal."
  }
  },
  "bespoke-interior-design": {
    "hero": {
      "titleLines": [
        "Interior Design",
        "Where Life Shapes the Space"
      ],
        "description": "Space planning, material direction, lighting and built-in elements developed together around the architecture and the way the home will be lived in."
    },
    "introduction": {
      "kicker": "Bespoke Service",
      "title": "Good design begins before anything is chosen.",
      "body": "Before selecting finishes or furniture, we study how the home needs to work—daily routines, circulation, scale, natural light, storage and the relationships between rooms.From there, space planning, materials, lighting, furnishings and custom elements are developed together, creating an interior that feels intuitive in use, cohesive in expression and personal to the people who live there."
    },
    "studies": [
      {
        "title": "Individual Pieces. One Composition",
        "description": "Art, sculptural furniture and custom elements are composed through proportion, contrast and visual rhythm, allowing distinct pieces to feel collected rather than disconnected.",
        "meta": [
          "Study 01",
          "INTERIOR DESIGN COMPOSITION"
        ],
        "mediaId": "gallery-01",
        "imageAlt": "Interior design study showing space planning and circulation"
      },
      {
        "title": "Give Every Space a Reason",
        "description": "A sculptural lounge piece, planting and filtered daylight transform a window-side corner into a private retreat, giving the space purpose, atmosphere and a character of its own.",
        "meta": [
          "Study 02",
          "INTERIOR DESIGN RETREAT"
        ],
        "mediaId": "gallery-02",
        "imageAlt": "Interior design study showing coordinated materials and atmosphere"
      },
      {
        "title": "Function with Character",
        "description": "A geometric desk, focused lighting and warm timber create a workspace that performs with clarity while retaining a strong and individual visual identity.",
        "meta": [
          "Study 03",
          "INTERIOR DESIGN WORKSPACE"
        ],
        "mediaId": "gallery-03",
        "imageAlt": "Interior design study showing furniture and finishing details"
      }
    ],
    "steps": [
      {
        "number": "01",
        "title": "Understand the Life",
        "description": "We begin with the people who will live there—their routines, priorities, preferences and the way each part of the home needs to work.",
        "mediaId": "gallery-01"
      },
      {
        "number": "02",
        "title": "Shape the Interior",
        "description": "Space planning, materials, lighting, furnishings and custom elements are developed together, building one clear design language across the home."
      },
      {
        "number": "03",
        "title": "Resolve the Details",
        "description": "Dimensions, specifications, material transitions and technical details are refined so the approved design can move confidently into production and installation."
      }
    ],
  },
  "bespoke-custom-cabinetry": {
    "hero": {
      "titleLines": [
        "Custom Cabinetry",
        "Built Into the Architecture"
      ],
        "description": "Wardrobes, vanities, media walls, storage and built-ins tailored to the room, the architecture and the routines they support."
    },
    "introduction": {
      "kicker": "Bespoke Service",
      "title": "Function, resolved into the architecture.",
      "body": "Custom cabinetry should do more than provide storage. It can define proportion, organize circulation, frame a room and create continuity between architecture and everyday use. At DRAUMIA, verified project dimensions, internal organization, materials, lighting and construction details are developed together—so cabinetry feels integral to the interior rather than added to it."
    },
    "studies": [
      {
        "title": "Storage That Defines the Space",
        "description": "Full-height cabinetry brings display, concealed storage, lighting and spatial structure together, turning functional millwork into an architectural feature of the room.",
        "meta": [
          "Study 01",
          "CUSTOM CABINETRY INTERIOR"
        ],
        "mediaId": "gallery-01",
        "imageAlt": "Custom cabinetry study showing layout and integrated storage"
      },
      {
        "title": "A Framework for the Room",
        "description": "Continuous cabinetry, open shelving and integrated lighting establish rhythm and proportion around the dining area, allowing storage and display to become part of the interior architecture.",
        "meta": [
          "Study 02",
          "CUSTOM CABINETRY GALLERY"
        ],
        "mediaId": "gallery-02",
        "imageAlt": "Custom cabinetry study showing coordinated materials and finishes"
      },
      {
        "title": "Storage, Visually Quiet",
        "description": "Full-height cabinetry, integrated appliances and recessed display niches organize the working functions of the space while keeping the overall architecture clean and composed.",
        "meta": [
          "Study 03",
          "INTEGRATED CABINETRY"
        ],
        "mediaId": "gallery-03",
        "imageAlt": "Custom cabinetry study showing hardware and integrated details"
      }
    ],
    "steps": [
      {
        "number": "01",
        "title": "Understand the Life",
        "description": "We begin with the people who will live there—their routines, priorities, preferences and the way each part of the home needs to work.",
        "mediaId": "gallery-01"
      },
      {
        "number": "02",
        "title": "Shape the Interior",
        "description": "Space planning, materials, lighting, furnishings and custom elements are developed together, building one clear design language across the home."
      },
      {
        "number": "03",
        "title": "Resolve the Details",
        "description": "Dimensions, specifications, material transitions and technical details are refined so the approved design can move confidently into production and installation."
      }
    ],
  },
  "bespoke-kitchens-and-bathrooms": {
    "hero": {
      "titleLines": [
        "Kitchens & Bathrooms",
        "Designed to Work Beautifully"
      ],
      "description": "Custom kitchens and bathrooms planned around movement, storage, durability, fixtures and the realities of everyday use."
    },
    "introduction": {
      "kicker": "Bespoke Service",
      "title": "The hardest-working rooms should also be the most considered.",
      "body": "Kitchens and baths bring together more systems, surfaces and daily routines than almost any other part of the home. We coordinate clearances, storage, appliances, plumbing, lighting, hardware, moisture-resistant materials and installation sequencing as one design—so the complexity disappears into spaces that feel intuitive, refined and reliable every day."
    },
    "studies": [
      {
        "title": "Compact by Scale. Complete in Function",
        "description": "Flush cabinetry, integrated appliances and carefully organized storage make efficient use of a compact footprint without sacrificing clarity, comfort or everyday performance.",
        "meta": [
          "Study 01",
          "TAILORED KITCHEN"
        ],
        "mediaId": "gallery-01",
        "imageAlt": "Kitchen and bathroom study showing layout and workflow"
      },
      {
        "title": "Function, Softened by Material",
        "description": "Walnut cabinetry, crisp work surfaces and integrated appliances balance warmth with precision, giving a highly functional kitchen a calm and distinctly residential character.",
        "meta": [
          "Study 02",
          "CONTEMPORARY KITCHEN"
        ],
        "mediaId": "gallery-02",
        "imageAlt": "Kitchen and bathroom study showing surfaces and fittings"
      },
      {
        "title": "Stone, Light and Ritual",
        "description": "A monolithic stone vanity, focused lighting and restrained fixtures turn an everyday routine into a calm, tactile experience, allowing material, proportion and atmosphere to carry the room.",
        "meta": [
          "Study 03",
          "CONTEMPORARY BATH"
        ],
        "mediaId": "gallery-03",
        "imageAlt": "Kitchen and bathroom study showing storage and detailing"
      }
    ],
    "steps": [
      {
        "number": "01",
        "title": "Understand the Life",
        "description": "We begin with the people who will live there—their routines, priorities, preferences and the way each part of the home needs to work.",
        "mediaId": "gallery-01"
      },
      {
        "number": "02",
        "title": "Shape the Interior",
        "description": "Space planning, materials, lighting, furnishings and custom elements are developed together, building one clear design language across the home."
      },
      {
        "number": "03",
        "title": "Resolve the Details",
        "description": "Dimensions, specifications, material transitions and technical details are refined so the approved design can move confidently into production and installation."
      }
    ],
  },
  "bespoke-architectural-finishes": {
    "hero": {
      "titleLines": [
        "Architectural Finishes",
        "Where Material Becomes Architecture"
      ],
      "description": "Stone, timber, metal, glass and decorative surfaces coordinated for continuity in tone, texture and architectural detail."
    },
    "introduction": {
      "kicker": "Bespoke Service",
      "title": "A finish is never just a surface.",
      "body": "Architectural finishes shape how a home looks, feels and ages over time. Their impact depends not only on the material itself, but on scale, grain, layout, junctions, edge conditions and the way light moves across the surface. At DRAUMIA, samples, stone layouts, grain direction, joint alignment, transitions and lighting conditions are reviewed together before production—so every finish performs as intended and belongs naturally within the wider interior."
    },
    "studies": [
      {
        "title": "Finish and Light, Resolved as One",
        "description": "Dark architectural surfaces, illuminated niches and precisely detailed junctions show how material and integrated lighting can work together as one continuous system.",
        "meta": [
          "Study 01",
          "ARCHITECTURAL FINISH SYSTEM"
        ],
        "mediaId": "gallery-01",
        "imageAlt": "Architectural finishes study showing a coordinated material palette"
      },
      {
        "title": "Texture Revealed by Light",
        "description": "Vertical fluting and warm mineral tones gain depth as raking light moves across the wall, allowing shadow and surface relief to become part of the architecture.",
        "meta": [
          "Study 02",
          "TEXTURED WALL FINISH"
        ],
        "mediaId": "gallery-02",
        "imageAlt": "Architectural finishes study showing junctions and material transitions"
      },
      {
        "title": "Depth Without Decoration",
        "description": "Varied dark tiles, subtle relief and controlled joint lines create tactile depth through surface alone, giving the wall presence without relying on applied ornament.",
        "meta": [
          "Study 03",
          "TEXTURED ARCHITECTURAL SURFACE"
        ],
        "mediaId": "gallery-03",
        "imageAlt": "Architectural finishes study showing finish and application details"
      }
    ],
    "steps": [
      {
        "number": "01",
        "title": "Understand the Life",
        "description": "We begin with the people who will live there—their routines, priorities, preferences and the way each part of the home needs to work.",
        "mediaId": "gallery-01"
      },
      {
        "number": "02",
        "title": "Shape the Interior",
        "description": "Space planning, materials, lighting, furnishings and custom elements are developed together, building one clear design language across the home."
      },
      {
        "number": "03",
        "title": "Resolve the Details",
        "description": "Dimensions, specifications, material transitions and technical details are refined so the approved design can move confidently into production and installation."
      }
    ],
  },
  "bespoke-door-and-wall-systems": {
    "hero": {
      "titleLines": [
        "Doors & Wall Systems",
        "Transitions, Built Into the Architecture "
      ],
      "description": "Interior doors, partitions, wall panels and integrated openings detailed as part of the architecture rather than treated as separate additions."
    },
    "introduction": {
      "kicker": "Bespoke Service",
      "title": "What separates spaces can also bring the whole home together.",
      "body": "Doors and wall systems do more than divide one room from another. Their height, proportion, transparency, material and method of opening influence how spaces connect, how light travels and how the home feels in motion. At DRAUMIA, door openings, panel layouts, hardware, clearances, finishes and privacy requirements are developed with the surrounding architecture—so each transition feels deliberate, precise and naturally part of the interior."
    },
    "studies": [
      {
        "title": "Closed for Calm. Open for Living",
        "description": "Full-height doors create a quiet, continuous surface when closed, while carefully planned interiors and integrated lighting reveal functional storage only when needed.",
        "meta": [
          "Study 01",
          "INTEGRATED DOOR SYSTEM"
        ],
        "mediaId": "gallery-01",
        "imageAlt": "Door and wall system study showing openings and movement"
      },
      {
        "title": "A Door as Part of the Architecture",
        "description": "Full-height patterned panels give a functional opening architectural presence, using proportion, material and detailing to make the door part of the room’s composition rather than a separate element.",
        "meta": [
          "Study 02",
          "BESPOKE DOOR SYSTEM"
        ],
        "mediaId": "gallery-02",
        "imageAlt": "Door and wall system study showing panels and integration"
      },
      {
        "title": "Privacy Without Closing Off the Light",
        "description": "Translucent wall elements define adjoining spaces while allowing daylight to pass through, creating privacy and separation without making the interior feel enclosed.",
        "meta": [
          "Study 03",
          "TRANSLUCENT WALL SYSTEM"
        ],
        "mediaId": "gallery-03",
        "imageAlt": "Door and wall system study showing hardware and alignment"
      }
    ],
    "steps": [
      {
        "number": "01",
        "title": "Understand the Life",
        "description": "We begin with the people who will live there—their routines, priorities, preferences and the way each part of the home needs to work.",
        "mediaId": "gallery-01"
      },
      {
        "number": "02",
        "title": "Shape the Interior",
        "description": "Space planning, materials, lighting, furnishings and custom elements are developed together, building one clear design language across the home."
      },
      {
        "number": "03",
        "title": "Resolve the Details",
        "description": "Dimensions, specifications, material transitions and technical details are refined so the approved design can move confidently into production and installation."
      }
    ],
  },
  "bespoke-project-coordination": {
    "hero": {
      "titleLines": [
        "Project Coordination",
        "One Vision. Carried Through to Completion"
      ],
      "description": "Drawings, specifications, production, delivery and installation aligned from approval through completion, keeping every detail consistent with the design."
    },
    "introduction": {
      "kicker": "Bespoke Service",
      "title": "The vision should not be lost between design and completion.",
      "body": "A successful interior depends on thousands of decisions continuing to agree with one another after the concept is approved. We coordinate drawings, verified dimensions, material approvals, technical requirements, production schedules, delivery and installation sequencing as one connected process. By keeping those decisions aligned, DRAUMIA protects the design intent through every handoff—so the finished home feels as resolved as it did on paper."
    },
    "studies": [
      {
        "title": "See the Whole Before It Is Built",
        "description": "A coordinated three-dimensional model brings rooms, cabinetry, furniture, lighting and technical systems into one view, allowing proportions, interfaces and spatial relationships to be resolved before production begins.",
        "meta": [
          "Study 01",
          "DESIGN COORDINATION MODEL"
        ],
        "mediaId": "gallery-01",
        "imageAlt": "Project coordination study showing drawings and specifications"
      },
      {
        "title": "From Design to Buildable Detail",
        "description": "Exploded models and technical studies clarify how architectural layers, cabinetry, finishes, lighting and systems come together, translating design intent into a coordinated solution that can be produced and installed with precision.",
        "meta": [
          "Study 02",
          "TECHNICAL COORDINATION STUDY"
        ],
        "mediaId": "gallery-02",
        "imageAlt": "Project coordination study showing production and quality control"
      },
      {
        "title": "A Clear Path to Completion",
        "description": "Approvals, samples, production, site verification, delivery and installation are sequenced through one project framework, keeping decisions visible and every stage aligned with the design.",
        "meta": [
          "Study 03",
          "PROJECT DELIVERY FRAMEWORK"
        ],
        "mediaId": "gallery-03",
        "imageAlt": "Project coordination study showing site and installation planning"
      }
    ],
    "steps": [
      {
        "number": "01",
        "title": "Understand the Life",
        "description": "We begin with the people who will live there—their routines, priorities, preferences and the way each part of the home needs to work.",
        "mediaId": "gallery-01"
      },
      {
        "number": "02",
        "title": "Shape the Interior",
        "description": "Space planning, materials, lighting, furnishings and custom elements are developed together, building one clear design language across the home."
      },
      {
        "number": "03",
        "title": "Resolve the Details",
        "description": "Dimensions, specifications, material transitions and technical details are refined so the approved design can move confidently into production and installation."
      }
    ],
  },
  "projects": {
  "categoryIndexTitle": "Each place asks for a different answer.",
    "hero": {
      "titleLines": [
        "Projects",
        "Spaces, Fully Resolved"
      ],
      "description": "Residential and commercial interiors shaped through architecture, custom cabinetry, finishes and furniture—coordinated as one complete environment from first concept through installation."
    },
    "introduction": {
      "title": "Every project should feel specific to its place—and complete in itself."
    },
    "summary": {
      "body": "We do not begin with a predetermined look. We begin with the architecture, context, light, scale, function and the people who will use the space. From there, interior design, custom cabinetry, architectural finishes and furniture are developed as one connected composition, then carried through production, delivery and installation with the same attention to proportion, material and detail. The result is not a collection of separate ideas, but an interior that feels coherent, distinctive and entirely at home in its setting."
    }
  },
  "projects-villas-and-estates": {
    "hero": {
      "titleLines": [
        "Villas & Estates",
        "Scale, Made Personal"
      ],
      "description": "Large-scale homes considered across architecture, landscape, entertaining and everyday life, with every room connected through one coherent design language."
    },
    "introduction": {
      "kicker": "Project Approach",
      "title": "A larger home should still feel close to the people who live there.",
      "body": "Scale introduces possibility, but also complexity. Longer sightlines, greater distances between rooms, multiple living zones and a wider range of materials can easily make a residence feel fragmented. We bring interior planning, custom cabinetry, architectural finishes and furniture into one considered framework—balancing proportion, circulation, views, privacy and daily routines so expansive spaces remain intuitive, personal and easy to live in."
    },
    "studies": [
      {
        "title": "An Arrival with Presence",
        "description": "Layered stone, warm timber and controlled lighting give the entrance a clear sense of occasion, while restrained detailing keeps the experience composed rather than formal.",
        "meta": [
          "Study 01",
          "PRIVATE RESIDENCE ARRIVAL"
        ],
        "mediaId": "gallery-01",
        "imageAlt": "Villa or estate interior showing arrival and framed landscape views"
      },
      {
        "title": "Designed for Gathering",
        "description": "A generous dining setting opens naturally toward the garden and terrace, bringing entertaining, everyday meals and indoor–outdoor living into one connected social space.",
        "meta": [
          "Study 02",
          "GARDEN DINING"
        ],
        "mediaId": "gallery-02",
        "imageAlt": "Villa interior connected to an outdoor terrace and landscape"
      },
      {
        "title": "Privacy, Quietly Elevated",
        "description": "Stone surfaces, generous proportions and carefully controlled daylight shape the bathroom as a private retreat—calm in atmosphere, refined in material and effortless in use.",
        "meta": [
          "Study 03",
          "PRIMARY BATH"
        ],
        "mediaId": "gallery-03",
        "imageAlt": "Large villa bathroom with stone surfaces, a freestanding bath and generous daylight"
      },
      {
        "title": "Rest, Without Excess",
        "description": "Warm joinery, soft textiles and integrated lighting give the bedroom depth and intimacy, creating a quieter counterpoint to the scale of the wider residence.",
        "meta": [
          "Study 04",
          "PRIMARY BEDROOM"
        ],
        "mediaId": "gallery-04",
        "imageAlt": "Villa interior showing continuous stone timber and textile finishes"
      }
    ],
    "steps": [
      {
        "number": "01",
        "title": "Read the Context",
        "description": "We begin with the architecture, site, views, natural light, household routines and the way different parts of the residence need to connect.",
        "mediaId": "gallery-01"
      },
      {
        "number": "02",
        "title": "Compose the Whole",
        "description": "Planning, materials, cabinetry, furniture and architectural details are developed together so individual rooms form one coherent interior."
      },
      {
        "number": "03",
        "title": "Carry It Through",
        "description": "Dimensions, finishes, technical details, production, delivery and installation are coordinated to preserve the design intent through completion."
      }
    ],
  },
  "projects-urban-residences": {
    "hero": {
      "titleLines": [
        "Urban Residences",
        "More from Every Square Foot"
      ],
      "description": "Apartments, penthouses and city homes planned with particular attention to proportion, storage, circulation and custom detail—making every part of the interior feel deliberate."
    },
    "introduction": {
      "kicker": "In the city, every decision matters more.",
      "title": "Urban homes often ask more of less space. Circulation, storage, furniture, lighting and everyday routines all compete within a tighter footprint, which means small decisions can have a disproportionate effect on how the home feels and functions. At DRAUMIA, we resolve these relationships together. Space planning, custom cabinetry, furniture, materials and lighting are considered as one connected interior—using every area with intention while preserving openness, comfort and visual calm. The goal is not simply to fit more into the home, but to make the space feel more generous than its dimensions suggest."
    },
    "studies": [
      {
        "title": "Comfort Without Excess",
        "description": "A carefully scaled bedroom combines integrated bedside details, layered textiles and controlled lighting to create comfort and intimacy without adding unnecessary visual weight.",
        "meta": [
          "Study 01",
          "URBAN BEDROOM"
        ],
        "mediaId": "gallery-01",
        "imageAlt": "Apartment interior showing efficient planning and clear circulation"
      },
      {
        "title": "Make the Edge of the Room Work Harder",
        "description": "Built-in window seating, concealed storage and a compact table transform otherwise unused perimeter space into a comfortable place for reading, working or everyday pause.",
        "meta": [
          "Study 02",
          "URBAN WINDOW RETREAT"
        ],
        "mediaId": "gallery-02",
        "imageAlt": "Apartment showing integrated full-height cabinetry and concealed storage"
      },
      {
        "title": "Storage That Disappears Into the Architecture",
        "description": "Flush cabinetry and concealed storage keep daily necessities close at hand while allowing the entrance to remain calm, ordered and visually continuous.",
        "meta": [
          "Study 03",
          "URBAN ENTRY"
        ],
        "mediaId": "gallery-03",
        "imageAlt": "Apartment interior showing natural light and a coordinated material palette"
      },
      {
        "title": "One Space. Several Ways to Live",
        "description": "Dining, living and integrated storage are composed within one clear plan, allowing a compact interior to support everyday life, entertaining and changing routines without feeling crowded.",
        "meta": [
          "Study 04",
          "URBAN LIVING & DINING"
        ],
        "mediaId": "gallery-04",
        "imageAlt": "Apartment interior with proportioned furniture supporting flexible daily use"
      }
    ],
    "steps": [
      {
        "number": "01",
        "title": "Read the Context",
        "description": "We begin with the architecture, site, views, natural light, household routines and the way different parts of the residence need to connect.",
        "mediaId": "gallery-01"
      },
      {
        "number": "02",
        "title": "Compose the Whole",
        "description": "Planning, materials, cabinetry, furniture and architectural details are developed together so individual rooms form one coherent interior."
      },
      {
        "number": "03",
        "title": "Carry It Through",
        "description": "Dimensions, finishes, technical details, production, delivery and installation are coordinated to preserve the design intent through completion."
      }
    ],
  },
  "projects-commercial-interiors": {
    "hero": {
      "titleLines": [
        "Commercial Interiors",
        "Identity, Made Spatial"
      ],
      "description": "Workplaces, retail and client-facing environments designed to express identity, support movement and perform with clarity through everyday use."
    },
    "introduction": {
      "kicker": "Project Approach",
      "title": "A commercial interior should do more than look distinctive.",
      "body": "It should communicate who the brand is, guide how people move, support the people who work there and create an experience that feels considered from arrival onward. At DRAUMIA, we bring space planning, custom elements, architectural finishes, furniture and lighting into one coordinated interior. Brand expression is balanced with circulation, comfort, durability and operational needs, so the space does not simply photograph well—it continues to work clearly and confidently every day."
    },
    "studies": [
      {
        "title": "Privacy, Without Losing Light",
        "description": "Textured glass filters daylight into the guest room while creating a sense of separation and intimacy, allowing privacy, atmosphere and visual identity to work together without making the space feel enclosed.",
        "meta": [
          "Study 01",
          "HOSPITALITY GUEST ROOM"
        ],
        "mediaId": "gallery-01",
        "imageAlt": "Commercial interior showing brand identity through material and space"
      },
      {
        "title": "Space That Sets the Tone",
        "description": "Sculptural architecture, controlled daylight and restrained furnishings create a client-facing environment with immediate presence, giving waiting, meeting and presentation spaces a clear and memorable identity.",
        "meta": [
          "Study 02",
          "COMMERCIAL CLIENT LOUNGE"
        ],
        "mediaId": "gallery-02",
        "imageAlt": "Commercial interior showing customer circulation and staff work areas"
      },
      {
        "title": "Arrival as an Experience",
        "description": "A sequence of dark surfaces, framed views and precisely controlled light builds anticipation through movement, turning arrival into a deliberate part of the brand experience rather than simply a point of entry.",
        "meta": [
          "Study 03",
          "COMMERCIAL ARRIVAL"
        ],
        "mediaId": "gallery-03",
        "imageAlt": "Commercial interior showing durable finishes and furniture"
      },
      {
        "title": "Designed to Make People Stay",
        "description": "Low seating, tactile materials and layered ambient light create a warmer, more intimate hospitality setting—balancing visual character with the comfort needed for longer conversations, socialising and pause.",
        "meta": [
          "Study 04",
          "HOSPITALITY LOUNGE"
        ],
        "mediaId": "gallery-04",
        "imageAlt": "Commercial interior showing custom fixtures signage and lighting details"
      }
    ],
    "steps": [
      {
        "number": "01",
        "title": "Read the Context",
        "description": "We begin with the architecture, site, views, natural light, household routines and the way different parts of the residence need to connect.",
        "mediaId": "gallery-01"
      },
      {
        "number": "02",
        "title": "Compose the Whole",
        "description": "Planning, materials, cabinetry, furniture and architectural details are developed together so individual rooms form one coherent interior."
      },
      {
        "number": "03",
        "title": "Carry It Through",
        "description": "Dimensions, finishes, technical details, production, delivery and installation are coordinated to preserve the design intent through completion."
      }
    ],
  },
  "materials": {
  "categoryIndexTitle": "Material quality is more than what you see.",
    "hero": {
      "titleLines": [
        "Materials",
        "Chosen with Purpose"
      ],
      "description": "Wood, stone, metal, glass, leather and textiles selected for how they look, feel, perform and live together over time."
    },
    "introduction": {
      "title": "The right material changes more than the surface."
    },
    "summary": {
      "body": "Material decisions begin early in every DRAUMIA project because they influence far more than appearance. We compare samples in context, study how stone veining and timber grain will run across larger surfaces, coordinate adjoining finishes and consider how every material will be touched, cleaned, exposed to light and experienced over time. Colour and texture matter, but so do junctions, edge details, reflectivity, maintenance and ageing. By resolving these relationships as part of the wider interior, we create material palettes that feel layered without becoming busy, refined without becoming precious, and natural to the home rather than applied to it."
    }
  },
  "materials-wood-and-veneer": {
    "hero": {
      "titleLines": [
        "Wood & Veneer",
        "Natural Warmth. Precisely Composed"
      ],
      "description": "Solid timber and natural veneers selected for grain, tone, movement and consistency, bringing warmth and continuity across furniture, cabinetry and architectural elements."
    },
    "introduction": {
      "kicker": "Material Guidance",
      "title": "Wood should feel natural, never incidental.",
      "body": "Wood brings warmth almost instinctively, but the quality of a timber interior depends on far more than species or colour. Grain direction, cut, veneer matching, sheen, edge treatment and the way adjoining surfaces meet all influence how the material is ultimately read. At DRAUMIA, these decisions are considered together from the outset, allowing timber to move coherently across furniture, cabinetry and architectural surfaces rather than appearing as a series of unrelated finishes. The result is warmth with structure—natural in character, precise in execution and consistent at every scale."
    },
    "studies": [
      {
        "title": "Rhythm in the Grain",
        "description": "Vertical timber fluting, tonal variation and a darker outer frame give the cabinet depth and rhythm, allowing the natural movement of the wood to become part of the composition rather than simply its finish.",
        "meta": [
          "Study 01",
          "FLUTED TIMBER CABINET"
        ],
        "mediaId": "gallery-01",
        "imageAlt": "Wood and veneer material study showing different grain patterns and timber cuts"
      },
      {
        "title": "Structure, Softened by Leather",
        "description": "A substantial timber frame gives the sofa architectural definition, while rich leather upholstery introduces softness, tactility and the character that develops naturally through everyday use.",
        "meta": [
          "Study 02",
          "TIMBER & LEATHER SOFA"
        ],
        "mediaId": "gallery-02",
        "imageAlt": "Wood veneer study showing coordinated grain direction and panel matching"
      },
      {
        "title": "Joinery That Belongs to the Room",
        "description": "Continuous timber joinery brings the bed, headboard and bedside surface into one integrated composition, allowing furniture and architecture to meet without a visible break in the design language.",
        "meta": [
          "Study 03",
          "INTEGRATED BEDROOM JOINERY"
        ],
        "mediaId": "gallery-03",
        "imageAlt": "Wood and veneer study showing finish samples and edge details"
      }
    ],
    "steps": [
      {
        "number": "01",
        "title": "Select for the Setting",
        "description": "We consider the space, design direction, tactility, durability, maintenance and environmental conditions together, selecting materials that are right for the project and balancing appearance, performance and long-term use.",
        "mediaId": "gallery-01"
      },
      {
        "number": "02",
        "title": "Coordinate the Material Language",
        "description": "Samples are reviewed in context and in relation to one another—tone, texture, sheen, scale, reflectivity and adjoining surfaces are considered together to create a material language that feels coherent, layered and intentional."
      },
      {
        "number": "03",
        "title": "Resolve for Production",
        "description": "Before fabrication, we define material layouts, transitions, surface treatments, edge conditions, junctions and installation details so the character established during design carries through to the finished interior with the same level of precision."
      }
    ],
  },
  "materials-stone-and-sintered-surfaces": {
    "hero": {
      "titleLines": [
        "Stone & Sintered Surfaces",
        "Natural Character. Outstanding Durability"
      ],
      "description": "Natural stone and engineered surfaces considered for pattern, scale, edge condition, durability and application—from sculptural focal points to hardworking everyday surfaces."
    },
    "introduction": {
      "kicker": "Material Guidance",
      "title": "Stone is never just about the pattern.",
      "body": "Natural stone carries variation, depth and a character that cannot be repeated exactly. Sintered surfaces offer a different kind of control, combining refined visual qualities with dependable performance across demanding applications. At DRAUMIA, we consider more than colour or veining. Slab scale, pattern movement, surface finish, thickness, edge profiles, junctions, maintenance and the relationship between adjoining planes are resolved together. Whether the material becomes a sculptural focal point or a quiet working surface, the aim is the same: to let its character feel intentional, while ensuring it performs naturally within the life of the space."
    },
    "studies": [
      {
        "title": "Mass, Balanced with Precision",
        "description": "Thick layers of textured stone are grounded by a precisely formed metal base, allowing natural weight and irregularity to sit within a controlled architectural composition.",
        "meta": [
          "Study 01",
          "STONE FURNITURE DETAIL"
        ],
        "mediaId": "gallery-01",
        "imageAlt": "Stone and sintered stone study showing natural veining and surface variation"
      },
      {
        "title": "Veining That Follows the Form",
        "description": "Carefully planned stone veining continues across the worktop and vertical faces of the island, allowing pattern, proportion and fabrication to read as one continuous volume.",
        "meta": [
          "Study 02",
          "STONE KITCHEN ISLAND"
        ],
        "mediaId": "gallery-02",
        "imageAlt": "Stone material study showing slab scale and surface applications"
      },
      {
        "title": "Surface, Seen in Context",
        "description": "Large-format samples reveal how tone, texture, reflectivity and surface character change under consistent light, allowing stone and sintered options to be compared as part of the wider material palette.",
        "meta": [
          "Study 03",
          "STONE & SINTERED SURFACE STUDY"
        ],
        "mediaId": "gallery-03",
        "imageAlt": "Stone and sintered stone study showing edge profiles joints and finishes"
      }
    ],
    "steps": [
      {
        "number": "01",
        "title": "Select for the Setting",
        "description": "We consider the space, design direction, tactility, durability, maintenance and environmental conditions together, selecting materials that are right for the project and balancing appearance, performance and long-term use.",
        "mediaId": "gallery-01"
      },
      {
        "number": "02",
        "title": "Coordinate the Material Language",
        "description": "Samples are reviewed in context and in relation to one another—tone, texture, sheen, scale, reflectivity and adjoining surfaces are considered together to create a material language that feels coherent, layered and intentional."
      },
      {
        "number": "03",
        "title": "Resolve for Production",
        "description": "Before fabrication, we define material layouts, transitions, surface treatments, edge conditions, junctions and installation details so the character established during design carries through to the finished interior with the same level of precision."
      }
    ],
  },
  "materials-metal": {
    "hero": {
      "titleLines": [
        "Metal",
        "Precision in Every Line"
      ],
      "description": "Metal finishes and profiles used with precision to define edges, frame openings, support structure and introduce controlled contrast throughout the interior."
    },
    "introduction": {
      "kicker": "Material Guidance",
      "title": "Metal has its greatest impact when it is used with restraint.",
      "body": "Metal can be structural, decorative or almost invisible—but even a small amount can change how an interior is read. A slender frame can sharpen a transition. A polished surface can introduce lightness. A darkened finish can add depth without visual weight. And when metal becomes part of furniture, lighting or architectural detailing, its precision can give softer materials a clearer sense of structure. At DRAUMIA, we consider alloy, finish, sheen, profile, proportion, fabrication method, fixing and adjoining materials together. The aim is not to make metal dominant, but to use it exactly where it adds definition, contrast and permanence to the wider interior."
    },
    "studies": [
      {
        "title": "Structure Made Visually Light",
        "description": "Polished tubular frames give the lounge chairs a precise structural outline while allowing the soft upholstery to remain visually generous, creating a balance between engineered clarity and relaxed comfort.",
        "meta": [
          "Study 01",
          "CHROME & UPHOLSTERY"
        ],
        "mediaId": "gallery-01",
        "imageAlt": "Metal material study showing profiles trims and structural proportions"
      },
      {
        "title": "Strength Without Visual Weight",
        "description": "Exposed tubular steel supports a sculptural upholstered form with minimal interruption, allowing the structural logic of the chair to become part of its character rather than something concealed.",
        "meta": [
          "Study 02",
          "TUBULAR STEEL SEATING"
        ],
        "mediaId": "gallery-02",
        "imageAlt": "Metal material study showing brushed polished and patinated finishes"
      },
      {
        "title": "Metal That Shapes the Light",
        "description": "A folded metal housing conceals the light source while controlling the direction and spread of illumination, turning a precise architectural detail into both fixture and atmosphere.",
        "meta": [
          "Study 03",
          "ARCHITECTURAL METAL LIGHTING"
        ],
        "mediaId": "gallery-03",
        "imageAlt": "Metal material study showing fabricated corners junctions and fixings"
      }
    ],
    "steps": [
      {
        "number": "01",
        "title": "Select for the Setting",
        "description": "We consider the space, design direction, tactility, durability, maintenance and environmental conditions together, selecting materials that are right for the project and balancing appearance, performance and long-term use.",
        "mediaId": "gallery-01"
      },
      {
        "number": "02",
        "title": "Coordinate the Material Language",
        "description": "Samples are reviewed in context and in relation to one another—tone, texture, sheen, scale, reflectivity and adjoining surfaces are considered together to create a material language that feels coherent, layered and intentional."
      },
      {
        "number": "03",
        "title": "Resolve for Production",
        "description": "Before fabrication, we define material layouts, transitions, surface treatments, edge conditions, junctions and installation details so the character established during design carries through to the finished interior with the same level of precision."
      }
    ],
  },
  "materials-leather-and-textiles": {
    "hero": {
      "titleLines": [
        "Leather & Textiles",
        "Comfort Begins with Every Touch"
      ],
      "description": "Leather, woven fabrics and performance textiles selected for touch, comfort, durability and the way they soften and balance harder architectural materials."
    },
    "introduction": {
      "kicker": "Material Guidance",
      "title": "The materials we touch most deserve the most consideration.",
      "body": "Leather and textiles form the most tactile layer of an interior. They shape how furniture feels, how color is softened, how sound is absorbed and how a room becomes more comfortable to live in. But their quality depends on more than appearance alone. Texture, weave, weight, stretch, stitching, seam placement, wear resistance, light exposure and maintenance all influence how a material performs and how it changes through use. At DRAUMIA, these qualities are considered together with furniture form, construction and the wider material palette. Upholstery is selected and detailed not simply to look refined when new, but to remain comfortable, composed and appropriate to the way the space will actually be lived in. The result is softness with structure—materials that feel personal from the first touch and continue to develop character over time."
    },
    "studies": [
      {
        "title": "Precision at the Seam",
        "description": "Carefully controlled stitching, leather wrapping and edge detailing bring tailored precision to a soft upholstered junction, showing how craftsmanship is often most visible in the smallest transitions.",
        "meta": [
          "Study 01",
          "LEATHER UPHOLSTERY DETAIL"
        ],
        "mediaId": "gallery-01",
        "imageAlt": "Leather and textile material study showing tactile upholstery samples"
      },
      {
        "title": "Warmth That Deepens with Time",
        "description": "Cognac leather and dark timber give the sofa warmth and visual substance, while carefully resolved upholstery allows the material to soften and develop character naturally through everyday use.",
        "meta": [
          "Study 02",
          "LEATHER & TIMBER SOFA"
        ],
        "mediaId": "gallery-02",
        "imageAlt": "Leather and textile study showing coordinated colors patterns and weaves"
      },
      {
        "title": "A Palette of Touch and Tone",
        "description": "Woven fabrics, leather swatches and complementary finishes are reviewed together for color, texture, sheen and performance, creating a tactile palette that feels layered without becoming visually busy.",
        "meta": [
          "Study 03",
          "TEXTILE & LEATHER PALETTE"
        ],
        "mediaId": "gallery-03",
        "imageAlt": "Upholstery material study showing seams piping and leather details"
      }
    ],
    "steps": [
      {
        "number": "01",
        "title": "Select for the Setting",
        "description": "We consider the space, design direction, tactility, durability, maintenance and environmental conditions together, selecting materials that are right for the project and balancing appearance, performance and long-term use.",
        "mediaId": "gallery-01"
      },
      {
        "number": "02",
        "title": "Coordinate the Material Language",
        "description": "Samples are reviewed in context and in relation to one another—tone, texture, sheen, scale, reflectivity and adjoining surfaces are considered together to create a material language that feels coherent, layered and intentional."
      },
      {
        "number": "03",
        "title": "Resolve for Production",
        "description": "Before fabrication, we define material layouts, transitions, surface treatments, edge conditions, junctions and installation details so the character established during design carries through to the finished interior with the same level of precision."
      }
    ],
  },
  "materials-glass": {
    "hero": {
      "titleLines": [
        "Glass",
        "Light, Privacy and Depth"
      ],
      "description": "Clear, tinted, textured and translucent glass used to carry light, shape privacy, define boundaries and create visual depth without adding unnecessary weight."
    },
    "introduction": {
      "kicker": "Material Guidance",
      "title": "reshapes space by changing how light moves through it.",
      "body": "Glass can divide a room without making it feel closed, extend a sightline without adding physical space, and introduce privacy while still allowing daylight to travel. Its effect depends on far more than transparency alone. Texture, tint, reflectivity, panel scale, thickness, edge treatment, framing and the way glass meets adjoining materials all influence how it is experienced. At DRAUMIA, these decisions are considered together with safety requirements, hardware, lighting and installation tolerances from the outset. Whether glass is used as a partition, furniture element, reflective surface or architectural feature, the intention is the same: to make light, privacy and spatial depth feel deliberately composed rather than technically added."
    },
    "studies": [
      {
        "title": "Light, Softened Through Texture",
        "description": "Reeded and patterned glass diffuse visibility while allowing daylight to move between spaces, creating privacy and separation without interrupting the sense of openness.",
        "meta": [
          "Study 01",
          "TEXTURED GLASS PARTITION"
        ],
        "mediaId": "gallery-01",
        "imageAlt": "Glass material study showing clear translucent and patterned samples"
      },
      {
        "title": "Transparency, Given Structure",
        "description": "A clear glass plane rests across precisely resolved metal supports, allowing transparency, balance and carefully detailed junctions to define the piece without adding visual heaviness.",
        "meta": [
          "Study 02",
          "GLASS FURNITURE DETAIL"
        ],
        "mediaId": "gallery-02",
        "imageAlt": "Glass material study showing textured tinted and reflective finishes"
      },
      {
        "title": "Reflection That Extends the Room",
        "description": "Full-height reflective glass multiplies light and views across a narrow passage, making the space feel broader and more continuous while maintaining a calm architectural surface.",
        "meta": [
          "Study 03",
          "REFLECTIVE GLASS INTERIOR"
        ],
        "mediaId": "gallery-03",
        "imageAlt": "Glass material study showing framing edges and hardware details"
      }
    ],
    "steps": [
      {
        "number": "01",
        "title": "Select for the Setting",
        "description": "We consider the space, design direction, tactility, durability, maintenance and environmental conditions together, selecting materials that are right for the project and balancing appearance, performance and long-term use.",
        "mediaId": "gallery-01"
      },
      {
        "number": "02",
        "title": "Coordinate the Material Language",
        "description": "Samples are reviewed in context and in relation to one another—tone, texture, sheen, scale, reflectivity and adjoining surfaces are considered together to create a material language that feels coherent, layered and intentional."
      },
      {
        "number": "03",
        "title": "Resolve for Production",
        "description": "Before fabrication, we define material layouts, transitions, surface treatments, edge conditions, junctions and installation details so the character established during design carries through to the finished interior with the same level of precision."
      }
    ],
  },
  "materials-innovative-materials": {
    "hero": {
      "titleLines": [
        "Innovative Materials",
        "Explore Materials, Expand Possibilities"
      ],
      "description": "Engineered, composite and next-generation materials evaluated for appearance, technical performance, maintenance, longevity and responsible sourcing."
    },
    "introduction": {
      "kicker": "Material Guidance",
      "title": "Truly valuable innovations should improve everyday use.",
      "body": "A material should not be specified simply because it is new. Emerging surfaces, composites and hybrid materials can offer greater flexibility, lighter construction, new forms, improved durability or visual effects that conventional materials cannot achieve in the same way. But every advantage needs to be considered alongside how the material feels, performs, ages, is maintained and connects with the rest of the interior. At DRAUMIA, we assess material composition, fabrication, structural behaviour, finish quality, tolerances, maintenance and long-term suitability before introducing a new material into a project. The aim is not novelty for its own sake, but a clear design advantage—something that makes the interior more resolved, more functional or more expressive without compromising how it lives over time."
    },
    "studies": [
      {
        "title": "Strength with Less Visual Weight",
        "description": "Fine metal mesh and a precisely folded frame create a structure that feels light and transparent while retaining clear structural definition, showing how engineered materials can reduce visual mass without losing presence.",
        "meta": [
          "Study 01",
          "LIGHTWEIGHT MATERIAL ASSEMBLY"
        ],
        "mediaId": "gallery-01",
        "imageAlt": "Advanced material study showing engineered surfaces for different applications"
      },
      {
        "title": "Natural and Engineered, in Deliberate Contrast",
        "description": "Mineral texture meets vivid translucent resin in one precisely resolved object, using contrast in weight, opacity and colour to explore possibilities that neither material could create alone.",
        "meta": [
          "Study 02",
          "COMPOSITE MATERIAL STUDY"
        ],
        "mediaId": "gallery-02",
        "imageAlt": "Advanced material study showing surface textures colors and edge quality"
      },
      {
        "title": "Weight, Made to Appear Effortless",
        "description": "An irregular natural stone element is balanced against transparent structural supports, creating an unexpected relationship between mass and lightness while keeping the material junctions deliberately precise.",
        "meta": [
          "Study 03",
          "HYBRID MATERIAL OBJECT"
        ],
        "mediaId": "gallery-03",
        "imageAlt": "Advanced material study showing durable and responsibly considered surface options"
      }
    ],
    "steps": [
      {
        "number": "01",
        "title": "Select for the Setting",
        "description": "We consider the space, design direction, tactility, durability, maintenance and environmental conditions together, selecting materials that are right for the project and balancing appearance, performance and long-term use.",
        "mediaId": "gallery-01"
      },
      {
        "number": "02",
        "title": "Coordinate the Material Language",
        "description": "Samples are reviewed in context and in relation to one another—tone, texture, sheen, scale, reflectivity and adjoining surfaces are considered together to create a material language that feels coherent, layered and intentional."
      },
      {
        "number": "03",
        "title": "Resolve for Production",
        "description": "Before fabrication, we define material layouts, transitions, surface treatments, edge conditions, junctions and installation details so the character established during design carries through to the finished interior with the same level of precision."
      }
    ],
  },
  "about": {
    "hero": {
      "titleLines": [
        "One Vision",
        "Every Detail Connected"
      ],
      "description": "DRAUMIA brings interior design, bespoke fabrication, architectural finishes and furniture into one coordinated process—carrying a clear design vision from first concept through production, delivery and installation."
    },
    "introduction": {
      "kicker": "About DRAUMIA",
      "title": "We bring the whole interior under one direction.",
      "body": "A well-resolved interior depends on more than individual pieces. Architecture, cabinetry, furniture, materials, lighting and technical details all need to speak the same language—and remain aligned as the project moves from design into production and installation. DRAUMIA brings these decisions together from the outset, creating one coordinated framework for the whole interior rather than treating each element as a separate package."
    },
    "studies": [
      {
        "title": "Decisions Made Together",
        "description": "Plans, samples, materials and technical options are reviewed together, allowing aesthetic, functional and production decisions to develop within one coordinated conversation.",
        "meta": [
          "Study 01",
          "DESIGN DEVELOPMENT"
        ],
        "mediaId": "gallery-01",
        "imageAlt": "DRAUMIA whole-home interior showing coordinated furniture cabinetry and finishes"
      },
      {
        "title": "Design Tested in the Real Space",
        "description": "Site reviews bring dimensions, materials, circulation and installation conditions into direct conversation with the design, allowing decisions to be refined against the place where they will ultimately live.",
        "meta": [
          "Study 02",
          "CLIENT & SITE REVIEW"
        ],
        "mediaId": "gallery-02",
        "imageAlt": "DRAUMIA interior designed around daily routines comfort and personal use"
      },
      {
        "title": "Architecture, Interior and Landscape Considered Together",
        "description": "Sightlines, arrival, interior planning and the relationship to the landscape are considered as one continuous experience, allowing the home to feel connected beyond the boundaries of individual rooms.",
        "meta": [
          "Study 03",
          "WHOLE-HOME INTEGRATION"
        ],
        "mediaId": "gallery-03",
        "imageAlt": "DRAUMIA interior connecting architecture, landscape and living spaces"
      }
    ],
  },
  "contact": {
    "hero": {
      "titleLines": [
        "Tell Us About",
        "Your Project"
      ],
      "description": "Share the location, scope, timeline and priorities of your project. We will review the details and outline the most appropriate next step."
    },
    "introduction": {
      "kicker": "Project Enquiries",
      "body": "Whether you are planning a whole-home interior, custom cabinetry, furniture or a coordinated renovation, tell us what you are working on and where you are in the process. Floor plans, reference images and target dates are helpful."
    },
  },
} as const satisfies Readonly<Record<SiteRouteId, PageContent>>;
