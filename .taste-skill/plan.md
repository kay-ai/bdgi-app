# BGDI website revamp: page plan (tasteskill 2.5)

Kind: service (page type service, site-kind other). Free debate, public speaking and STEM programmes for secondary school girls in Oyo and Osun; buyers are students, parents, schools, volunteers and donors. Main action: Join a programme.

Deal: hero `split` (deal.mjs), nav `nav-mega`, footer `footer-dark` (re-dealt: `footer-visit` needs a public street address BGDI has not given), close `close-photo`, rhythm `surface-pairs`, buttons `arrow`, compositions `bleed` and `strip`. Palette and fonts NOT dealt: the client asked to keep BGDI's cream, ink, gold and green and the current serif/sans pairing (client instruction wins over VI-02). Radius `round` (consumer, children). The 3D journey stays (client asked for it); it breaks motion.md "nothing moves on scroll" for kind other and is reported.

## Home, screens at 1440x900

1. hero `split` (1): h1 "Free debate training for girls", lead with 2,000 students / 85 schools since 2021, Join a programme + See our programmes; picture: a student at the lectern under the "I am a Black girl and my dreams are valid" banner (4:5, 628x716); float card: the next event from the database (omitted when none). Kind: use.
2. programmes `peek-list` (1): four programmes, a photograph per row. Kind: use.
3. students `wall` on the gold brand band (1): "2,000 students since 2021", one line, link to impact; six student portraits line to line. Kind: people.
4. competition `bleed` (1): head row "Ibadan Schools Debate Competition", one line, link; the full hall across the viewport. Kind: place.
5. reach on `surface` (1): Schools in Oyo and Osun, the tile map. Kind: diagram (still).
6. steps `strip` (1): "Join in four steps", four cards, a photograph per step (the form, the guardian, the group, the session). Kind: use.
7. people `pair` (1): volunteer coaches, two photographs of the volunteers, supported-by line. Kind: people.
8. stories (1, only when published).
9. close `close-photo` (1) then footer-dark: Join a free programme at your school; the group on stage line to line.

## Hero and navbar, revision 3 (user direction, after Dribbble research)
- Hero `hero-dream`: the catchphrase on the left six columns; on the right the logo's girl silhouette
  (mask cut from public/img/bgdi-logo.png → public/img/bgdi-girl-mask.png) on a gold disc, the lectern
  photograph ("I am a Black girl, and my dreams are valid") showing through her. Hard ink offset shadow.
- Navbar: a floating pill (the page shows round it); mega panels are a rounded card under it.
- Deviations from the skill, at the user's request: the hero is not a dealt hero (dealt: film, then photo;
  the user rejected split and photo); the h1 is the client's catchphrase, 66 characters on four lines.

## Site-wide, revision 4: the hero's language everywhere
- Coloured grounds and the footer are floating rounded panels (16px in from the viewport, radius 40).
- Page-head and split photographs use `Shape` (arch, drop, pebble) on a gold disc with the hard ink shadow.
- Sticker shadow on standalone photographs, the wall, step cards; cards and buttons take it on hover.
- Fields: 14px radius, gold shadow on focus; join chips are pills; the join header is the pill.
- FAQ rows are soft pills with a gold plus disc; reach map tiles are dots.

## Home, revision 6: "the simplicity and the boldness" (client brief, .taste-skill/client-brief.md)
- Display headings in Libre Franklin 800 (`.d-h1`, `.d-h2`); the footer name too. Serif stays for leads and the quote.
- Colour: ink as the deep ground; gold, green, coral (#f2694b) and sky (#5ab4e5) as solid blocks (the client likes colour).
- Sections: hero-bold (ink panel, the name in gold caps, the girl on a gold disc) · programmes (centred
  statement, three colour pills, accordion beside a circle photo) · impact (gold band, number tiles and
  student faces) · competition (green 50/50 band) · reach (map or circle photo) · steps (four colour blocks)
  · founder's message (ink quote band, circle portrait) · volunteers (sky 50/50 band) · stories · close.
- Removed home-only rules with no markup left: hero-dream, wall, bleed, step cards, photo pair, peek list.

## Home, revision 7: bold, simple, playful, interactive (replaces revision 6)
- White ground; gold, coral, sky, green as solid blocks; Libre Franklin 800 headlines.
- Sections: hero-play (catchphrase with marker and squiggle, HeroSlider) · numbers (CountUp in colour circles) · programmes (four colour cards) · steps (numbered circles on a dashed line) · founder · involved (three colour tiles).
- New: src/components/site/HeroSlider.tsx, CountUp.tsx. Deleted: ProgrammeList.tsx, journey/*.
