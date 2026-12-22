// Seznam testů: test -> model -> verze modelu.
// Nový výsledek se přidá jako další položka ve versions:
//   name  název verze zobrazený pod náhledem
//   file  název HTML souboru v kořeni projektu bez přípony .html;
//         stejně se jmenuje náhled previews/<file>.jpg (16 : 9)
//   duration  jak dlouho si model test vytvářel (zapisuje se u každé verze)
const TESTS = [
  {
    id: 'starship',
    number: 1,
    title: 'Starship',
    description: '3D přenos startu rakety a zachycení prvního stupně rameny věže. Vše procedurálně v jednom HTML souboru.',
    models: [
      {
        name: 'Haiku 5.5',
        versions: [
          { name: 'extra high', file: '1_haiku5.5_starship', duration: '14 min 41 s' }
        ]
      },
      {
        name: 'Sonnet 5.6',
        versions: [
          { name: 'extra high', file: '1_sonnet5.6_starship', duration: '27 min 7 s' }
        ]
      },
      {
        name: 'Opus 5.6',
        versions: [
          { name: 'medium', file: '1_opus5.6-medium_starship', duration: '11 min 21 s' },
          { name: 'extra high', file: '1_opus5.6_starship', duration: '47 min 35 s' }
        ]
      }
    ]
  }
];
