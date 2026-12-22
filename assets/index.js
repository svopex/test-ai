// Vytvoří prvek s vlastnostmi a potomky; texty se vkládají bezpečně jako textové uzly.
function createElement(tag, properties = {}, ...children) {
  const element = Object.assign(document.createElement(tag), properties);
  element.append(...children);
  return element;
}

// Popisek testu společný pro nadpis i navigaci.
const testLabel = test => `${test.number}. ${test.title}`;

// Karta jedné verze: nadpis s názvem modelu a pod ním náhled s názvem verze jako odkaz na výsledek.
function createVersionCard(test, model, version) {
  const file = encodeURIComponent(version.file);
  const image = createElement('img', {
    src: `previews/${file}.jpg`, alt: `Náhled: ${test.title}, ${model.name}, ${version.name}`, loading: 'lazy'
  });
  const link = createElement('a', { href: `${file}.html` }, image, createElement('span', {}, version.name));
  return createElement('li', {}, createElement('h3', {}, model.name), link);
}

// Skupina všech verzí jednoho modelu; název modelu nese každá karta.
function createModelGroup(test, model) {
  const cards = model.versions.map(version => createVersionCard(test, model, version));
  return createElement('section', { className: 'model' }, createElement('ul', {}, ...cards));
}

// Celý test: nadpis se zadáním a pod ním jednotlivé modely.
function createTestSection(test) {
  const heading = createElement('div', { className: 'test-heading' },
    createElement('h2', {}, testLabel(test)), createElement('p', {}, test.description));
  return createElement('section', { className: 'test', id: test.id }, heading, ...test.models.map(model => createModelGroup(test, model)));
}

document.getElementById('tests').append(...TESTS.map(createTestSection));

// Navigace mezi testy má smysl, až když je jich víc.
if (TESTS.length > 1) {
  document.getElementById('testNav').append(...TESTS.map(test => createElement('a', { href: `#${test.id}` }, testLabel(test))));
}
