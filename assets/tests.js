// Seznam testů: test -> model -> verze modelu.
// Nový výsledek se přidá jako další položka ve versions:
//   name  název verze zobrazený pod náhledem
//   file  název HTML souboru v kořeni projektu bez přípony .html;
//         stejně se jmenuje náhled previews/<file>.jpg (16 : 9)
const TESTS = [
  {
    id: 'starship',
    number: 1,
    title: 'Starship',
    description: '3D přenos startu rakety a zachycení prvního stupně rameny věže. Three.js, vše procedurálně v jednom souboru.',
    models: [
      {
        name: 'Claude Opus',
        versions: [
          { name: 'Opus 5.6, medium', file: '1_opus5.6-medium_starship' }
        ]
      }
    ]
  }
];
