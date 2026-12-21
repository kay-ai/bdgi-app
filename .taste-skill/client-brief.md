# BGDI website rebuild: client brief and taste profile

Source: the client's Google Doc "REBUILD BGDI" (read 2026-12-20). Its one line of direction:
**"REBUILD BGDI WEBSITE: the simplicity and the boldness."**

The client named **Fòs Feminista and Women Donors Network as her two favourites**, so those two
carry the most weight below.

## Sample sites

| # | Site | Weight |
|---|---|---|
| 1 | https://fosfeminista.org/ | favourite |
| 2 | https://womendonorsnetwork.org/ | favourite |
| 3 | https://womendeliver.org/ | reference |
| 4 | https://www.educationaboveall.org/ | reference |
| 5 | https://www.africancollab.org/ | reference |
| 6 | https://labhya.org/program | reference |
| 7 | https://www.mulagofoundation.org/ | reference |
| 8 | https://reaccion.org.py/ | reference |

## What each site does (studied at 1456 px wide)

- **Fòs Feminista** (favourite). Full-bleed photo hero of women and girls under a dark wash, with a
  heavy rounded geometric sans headline (Isidora 700, about 57 px) set left, and one pill button.
  A white rounded panel rides up over the bottom of the hero: a centred statement, one sentence,
  then three pill buttons in three bright colours (green, coral, yellow). Below that, an accordion
  of four focus areas beside a big circle-cropped photo. Then news cards with photos, a deep purple
  rounded band holding a large quote beside a circle portrait, and "Issues" as colourful pills.
  Warm cream page ground. Plain top nav, with Donate as a solid pill.
- **Women Donors Network** (favourite). Deep navy hero. A huge condensed uppercase display line
  ("BRING YOUR CURIOSITY", in mint), then a light serif sentence (Spectral) under it, a short
  paragraph and two buttons. On the right, cut-out photos of real women layered on bright
  geometric blocks. Sections alternate grounds: white, then periwinkle, then cream. The four
  "pillar" cards are solid colour blocks (navy, periwinkle, mint, amber), each with a square colour
  chip. 50/50 bands put a colour field with an uppercase headline beside a full-bleed photo.
  The nav is a light pill, with Join and Donate as separate buttons.
- **Women Deliver.** Cream ground with deep indigo type. Heavy sans headlines (Graphik Bold).
  Text-left/photo-right blocks with rounded photos. A deep indigo "What we work on" band with
  rounded list rows, each with a colour blob.
- **Education Above All.** Red brand band, a full-bleed photo hero, and big impact numbers as
  solid colour tiles (lime, purple, orange) with heavy numerals. Curvy brand ribbons.
- **African Collaborative.** Full-bleed documentary photo hero with condensed caps (Bayard).
  A dark green rounded panel of five big impact numbers on a mustard band. Cream ground.
- **Labhya.** Calm, airy. Full-bleed classroom photo with the headline over the light part.
  50/50 photo and text blocks, with the photo bled to the page edge and rounded on one corner.
- **Mulago.** A huge black sans statement with hand-drawn circles round key words. A logo grid of
  partners. Cream ground with a soft orange glow.
- **reAcción.** Dated: a photo slider and line illustrations. The weakest of the set.

## Taste profile

**What recurs (the client's taste):**

1. **Bold type.** Headlines are heavy sans (700 and up) or condensed caps, set large. Body text
   stays plain. Six of eight sites do this; both favourites do it.
2. **Real people, big.** Documentary photos of women and girls, full-bleed or in large rounded or
   circle frames. Never stock.
3. **One deep ground plus bright blocks.** A deep base colour (navy, purple, indigo, dark green)
   carries the hero or a band. Two to four bright accents show up as solid blocks: buttons, stat
   tiles, pillar cards, pills.
4. **Rounded, simple shapes.** Rounded panels and cards, pill buttons, circle-cropped photos.
5. **Impact as big numbers.** Four of eight sites give the numbers their own colour tiles or band.
6. **Simple layout rhythm.** One idea per band. The grounds alternate (deep, cream, colour,
   white). 50/50 photo and colour bands. Short copy.
7. **Plain navigation.** A logo, five or six words, and Donate as the one solid button.

**What she is clearly drawn to (from the two favourites):** a dark, confident hero with a huge
headline. Colour used as blocks, not tints. A warm cream page. Photos of real women and girls cut
into rounded and circle shapes. Pill buttons in more than one bright colour. A big quote band.

**What none of them do:**
- No 3D, WebGL, parallax or scroll-jacking. Motion is limited to hovers and the odd slider.
- No gradients or glassmorphism. No dark drop shadows.
- No eyebrow or kicker badges as decoration. WDN has small uppercase labels, but they are quiet.
- No dense text walls on the home page.
- No illustration in place of photos (except reAcción, the weakest site).

## How this maps to BGDI (decisions)

- Keep BGDI's own colours: ink, gold, cream and green. **Ink is the deep ground**, as the logo is
  gold-in-black (it plays the role of WDN's navy and Fòs's purple). She likes colour, so **gold and
  green are joined by a coral (#f2694b) and a sky blue (#5ab4e5)** as solid blocks (pills, number
  tiles, step cards, the volunteers band). No violet.
- Keep Libre Franklin and Source Serif 4. **Headlines move to Libre Franklin 800**, BGDI's own face
  at its heaviest, for the boldness. Serif stays for leads and quotes, like WDN's Spectral sentence.
- Keep the loved hero (the logo's girl silhouette, with the lectern photo seen through her, on a
  gold disc). Restage it on the deep ink ground, like WDN's cut-outs on a navy hero. The org name
  is set in huge uppercase, like the boxed "THE / DREAM" in the logo.
- ~~Keep the 3D paper-plane journey.~~ Removed in revision 7 at the user's request.

## Revision 7 (20 Dec 2026): the user's review of the first rebuild

The user's verdict on revision 6: the hero was weak, too much of the old page was kept, the cream
ground should go (white suggested), the paper plane should go. Kept: the new colours. The client's
own words for the site: **bold, simple (content not jam-packed), playful and interactive**, and she
will like **sliding images**. So the concept changed whole:

- **White ground** site-wide (`--p-bg: #ffffff`), colour only as solid blocks: gold, coral, sky, green.
- **Hero:** the catchphrase huge in Libre Franklin 800, "quality education" on a gold marker that
  draws in, "gender-balanced society" over a coral wavy underline; one button, one link; under it a
  **photo slider** (swipe, arrows, dots, autoplay with a pause button; rests on hover, focus, a
  hidden tab and reduced motion). The silhouette hero and the dark panel are gone.
- **Six screens, few words each:** numbers counting up in colour circles · four programme colour
  cards · four steps on a dashed line · the founder's message beside a circle portrait with colour
  dots · "Be part of the dream", three big colour action tiles.
- **Playful hover:** cards hop up, arrows turn, number circles spin a little, colour rings grow,
  buttons bounce; all still under reduced motion.
- Dropped from home (still on their own pages): competition band, reach map, impact wall,
  stories, partners, the closing photo, the paper plane (`three` uninstalled; D-011 withdrawn).
- Sites behind it: Fòs Feminista (huge sans headline, colour blocks, plain white), Women Donors
  Network (one strong statement a screen, generous space, the founder's voice).

## Revision 8 (21 Dec 2026): font, shapes, the brief's copy

All eight samples studied again. Taken from them:
- **Font:** Nunito (headings, heavy and rounded, like Fòs's Isidora and Women Deliver's geometric
  sans) and Nunito Sans (text). Both carry the Yoruba subsets.
- **Shapes and lines** at the edges of every site section: a thick coral ribbon (Women Deliver,
  Education Above All), hand-drawn loops and a curly arrow (Mulago), a squiggle, zigzag, dot grid,
  half disc, ring, plus and blob (Fòs's flat shapes). **No stars** (the user: they "scream AI").
- **Hero:** a gold loop draws itself round "Dream" (Mulago's circled words).
- **Copy from the brief** on About (who we are, vision, mission option 1, values, ARTS, thematic
  areas, SDG priorities), home and About figures (20,000+, 1,742+, 88, 6), the six programmes and
  their write-ups (`src/content/programmes.ts`), team titles, footer and meta.
- **Pictures:** the doc links six Drive folders (PICTURES, NSDC, MILNYA, OYOPAL, Partners,
  Reports) that the text export hid. Not downloaded yet: waiting for the user's go-ahead.

## Brief content not yet on the site (for later pages; not part of this home rebuild)

The doc also carries a full content rewrite: About, Vision, Mission (two options), Values, the
ARTS focus, SDG priorities, and new programmes (NSDC, the Media and Information Literacy
Fellowship, EduTracka, the Oyo Policy and Advocacy Lab, Climate Education, Debate Coach). It also
has outcome figures (20,000+ people reached, 1,742+ students trained, 88 schools, 6 geopolitical
zones), team names, Partners, downloadable Reports, Shop, Join us and Donate. There is also a
long DebateClass funding proposal. The doc's own headline is "Transforming Communities Through
Education and Empowerment". On instruction, the home hero keeps the catchphrase instead. The
"PICTURES FOR THE WEBSITE" heading links a Drive folder (see revision 8).

The home page uses one line from this content: the founder's message, credited to Karimot
Odebode, Founder.

## Revision 9: the brief's Drive photographs and partner logos (21 December 2026)

- Downloaded from the brief's Drive folders (PICTURES, NSDC, MILNYA, OYOPAL, PARTNERS); the REPORTS folder was not opened.
- 16 photographs, resized to 2048 px and stripped of metadata, are in public/img/bgdi/brief/. They are used in the hero slider (7 slides), the NSDC, fellowship, Oyo Lab, climate and debate-coach cards, and About's "Who we are".
- 21 partner logos are in public/img/partners/, listed in src/content/partners.ts, and shown as a tile grid on the home page. The WhatsApp-named files' partner names were read from the logos themselves; confirm the spellings (FHF, Speakin' Fingers, Oyo Insight).
- Several photographs carry a "©FotoNugget / Black Girl's Dream Initiative" mark; the footer credit names FotoNugget.

## Revision 10: four hero options for the client (21 December 2026)

- The home hero renders one of six layouts, picked by `?hero=` (1 when absent). After the client chooses, keep that one and delete the other three branches in page.tsx and their CSS block ("Home hero: four layouts", which also holds 5 and 6).
  1. Bar: the catchphrase alone, the photographs sliding full width, the intro and the coach button in the bar under them.
  2. Split: the words on the left, one photograph at a time on the right in front of a coral blob.
  3. Over the photograph: one wide photograph at a time, the words in white on a dark fade.
  4. Centred: the words down the middle, the photographs sliding underneath, centred.
  5. After Fòs Feminista: photographs edge to edge under a wavy top and a dark wash, the words on them, and a white card rising over the bottom with a line about BGDI and three colour links.
  6. After Women Donors Network: a dark panel, the catchphrase very large in gold capitals, and a collage of three photographs (circle, arch, rounded frame) among striped colour blocks with a vertical tagline.
- Option 4 also has a coral arch and a sky leaf with a green dot in the side space (1200 px and wider).

## Revision 11: design settings panel (temporary)
- A round settings button on the right edge opens `src/components/site/DesignPanel.tsx`: picture tiles in fold-out sections (one open at a time) for hero layout 1-6 (thumbnails in `public/img/design-panel/`), heading font (8 playful Google fonts after the samples: Nunito, Fredoka, Baloo 2, Bagel Fat One, Lilita One, Anton, Gluten, Shrikhand), text font (Nunito Sans, Inter, DM Sans, Work Sans), heading size (5 steps), shapes (minimal to very dense), colours, buttons, hero heading highlight, motion.
- Shown in development; on a deployed site it appears after opening any page with `?design=on` (remembered per browser; `?design=off` hides it).
- Save keeps the choice in the browser; Copy, Download (bgdi-design-settings.json) and Email hand the settings over.
- To make the choice permanent: apply the settings in code, then delete DesignPanel.tsx, its Suspense mount in the (site) layout, the "Design panel" CSS block in globals.css, and the motion check in HeroSlider.

- Fonts are self-hosted in `public/fonts` (Nunito and Nunito Sans in globals.css; the panel's fonts in `public/fonts/panel.css`), so no page or build reaches Google Fonts.
