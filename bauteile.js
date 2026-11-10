// Profilstück (Halter der Abkantpresse) – reduzierte Fassung der Zeichnung „Profilstueck_3Ansichten“ (ohne Bohrungen Ø2,5)
// Koordinaten in mm: x nach rechts (Länge 70), y nach hinten (Breite 50), z nach oben (Höhe 30).
window.EXPLORER = {
  titel: 'Profilstück – das Original',
  untertitel: 'Vergleiche deine gerettete Seitenansicht mit dem Original. Tippe auf „Seitenansicht v. links“.',
  namenVerstecken: false,
  bauteile: [
    {
      name: 'Profilstück (Halter)',
      nummer: '1',
      zeichnung: 'Profilstueck_3Ansichten.png',
      elemente: [
        // U-Profil 50 × 30 × 4 aus der Seitenansicht, Länge 70
        { typ: 'prisma', ebene: 'yz', von: 0, bis: 70, profil: [
          [0, 0], [50, 0], [50, 30], [46, 30], [46, 4], [4, 4], [4, 30], [0, 30],
        ] },
        // Fase 15 × 15 links an beiden Schenkeln (Vorderansicht)
        { typ: 'prisma', ebene: 'xz', von: -1, bis: 51, op: 'minus', profil: [[-1, 14], [16, 31], [-1, 31]] },
        // Schenkel rechts auf 25 mm Länge bis auf den Boden abgesetzt (Vorderansicht: 25)
        { typ: 'quader', op: 'minus', pos: [45, -1, 4], mass: [26, 52, 27] },
        // Schlitz im Boden links: 20 breit, 22 lang (Draufsicht)
        { typ: 'quader', op: 'minus', pos: [-1, 15, -1], mass: [23, 20, 6] },
        // 90°-Ausklinkung im Boden rechts, Breite 42 an der Stirnseite (Draufsicht)
        { typ: 'prisma', ebene: 'xy', von: -1, bis: 5, op: 'minus', profil: [[71, 3], [49, 25], [71, 47]] },
      ],
    },
  ],
};
