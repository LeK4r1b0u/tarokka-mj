const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");
const assert = require("node:assert/strict");
const { webcrypto } = require("node:crypto");

const source = fs.readFileSync(path.resolve(__dirname, "../src/App.jsx"), "utf8");

function section(start, end) {
  const startIndex = source.indexOf(start);
  const endIndex = source.indexOf(end);
  assert.ok(startIndex >= 0 && endIndex > startIndex, `Section introuvable : ${start}`);
  return source.slice(startIndex, endIndex);
}

const deckCode = section("const POSITIONS", "function loadLocal");
const engineCode = section("function randomValue", "function formatDate");
const csvCode = section("function csvCell", "function deckPayload");
const contentCode = section("function deckPayload", "function Icon");
const context = { console, crypto: webcrypto, Uint32Array };
vm.createContext(context);
vm.runInContext(
  `${deckCode}\n${engineCode}\n${csvCode}\n${contentCode}\n` +
  "globalThis.api = { BASE_DECK, POSITIONS, createReading, deckPayload, deckCsvPayload, parseDeckImport };",
  context,
);

const { BASE_DECK, POSITIONS, createReading, deckPayload, deckCsvPayload, parseDeckImport } = context.api;

assert.equal(BASE_DECK.length, 54);
assert.equal(BASE_DECK.filter((card) => card.pack === "common").length, 40);
assert.equal(BASE_DECK.filter((card) => card.pack === "high").length, 14);
assert.equal(new Set(BASE_DECK.map((card) => card.id)).size, 54);
assert.ok(BASE_DECK.every((card) => card.name && card.omen && card.description));
assert.equal(BASE_DECK.filter((card) => card.suit === "special").length, 14);
assert.deepEqual(
  Array.from(BASE_DECK.filter((card) => card.pack === "high"), (card) => card.id),
  Array.from({ length: 14 }, (_, index) => `high-special-${index + 1}`),
);
assert.equal(BASE_DECK[0].name, "La Vengeresse");
assert.equal(BASE_DECK.find((card) => card.id === "high-special-14").name, "Les Brumes");
assert.ok(!BASE_DECK.some((card) => ["high-special-rouge", "high-special-noir"].includes(card.id)));
assert.ok(!BASE_DECK.some((card) => /^high-(swords|glyphs|coins|stars)-/.test(card.id)));

for (let index = 0; index < 1000; index += 1) {
  const reading = createReading(BASE_DECK);
  assert.equal(reading.entries.length, 5);
  assert.equal(new Set(reading.entries.map((entry) => entry.card.id)).size, 5);
  assert.deepEqual(
    [...reading.entries].map((entry) => entry.card.pack),
    ["common", "common", "common", "high", "high"],
  );
  assert.deepEqual(
    [...reading.entries].map((entry) => entry.positionId),
    [...POSITIONS].map((position) => position.id),
  );
}

const payload = deckPayload(BASE_DECK);
assert.equal(payload.cards.length, 54);
const fromJson = parseDeckImport(JSON.stringify(payload));
assert.equal(Object.keys(fromJson).length, 54);

const csv = deckCsvPayload(BASE_DECK);
const fromCsv = parseDeckImport(`\uFEFF${csv}`);
assert.equal(Object.keys(fromCsv).length, 54);
assert.deepEqual(Object.keys(fromCsv), Object.keys(fromJson));
assert.equal(fromCsv["common-swords-A"].name, fromJson["common-swords-A"].name);

const finalJson = JSON.parse(fs.readFileSync(path.resolve(__dirname, "../content/tarokka-modele-descriptions.json"), "utf8"));
const finalCsv = fs.readFileSync(path.resolve(__dirname, "../content/tarokka-modele-descriptions.csv"), "utf8");
const fromFinalJson = parseDeckImport(JSON.stringify(finalJson));
const fromFinalCsv = parseDeckImport(finalCsv);
assert.equal(Object.keys(fromFinalJson).length, 54);
assert.equal(Object.keys(fromFinalCsv).length, 54);
for (const card of BASE_DECK) {
  for (const field of ["name", "omen", "description", "note"]) {
    assert.equal(fromFinalJson[card.id][field], card[field], `JSON ${card.id} ${field}`);
    assert.equal(fromFinalCsv[card.id][field], card[field], `CSV ${card.id} ${field}`);
  }
}

const multilineCsv = '"id","name","omen","description","note"\r\n' +
  '"common-swords-A","As des Épées","Un présage","Ligne 1, avec virgule\nLigne ""2"" entre guillemets","Note MJ"';
const multiline = parseDeckImport(multilineCsv)["common-swords-A"];
assert.equal(multiline.description, 'Ligne 1, avec virgule\nLigne "2" entre guillemets');

const semicolonCsv = '"id";"name";"omen";"description";"note"\r\n' +
  '"common-swords-A";"La Vengeresse";"Un présage";"Ligne 1; avec point-virgule\nLigne ""2"" entre guillemets";"Note MJ"';
const semicolon = parseDeckImport(semicolonCsv)["common-swords-A"];
assert.equal(semicolon.name, "La Vengeresse");
assert.equal(semicolon.description, 'Ligne 1; avec point-virgule\nLigne "2" entre guillemets');

const partial = parseDeckImport('"id","description"\n"common-swords-A","Description partielle"');
assert.deepEqual(Object.keys(partial["common-swords-A"]), ["description"]);
assert.equal(partial["common-swords-A"].description, "Description partielle");

assert.throws(() => parseDeckImport('{"cards":[{"id":"inconnu","description":"Test"}]}'), /identifiant inconnu/);
assert.throws(() => parseDeckImport('{"cards":[{"id":"common-swords-A","description":"A"},{"id":"common-swords-A","description":"B"}]}'), /dupliqué/);
assert.throws(() => parseDeckImport('{"cards":[{"id":"common-swords-A","description":42}]}'), /doit être du texte/);
assert.throws(() => parseDeckImport('"id","description"\n"common-swords-A","Guillemet non fermé'), /guillemet non fermé/);

console.log("OK : 54 cartes finalisées, 40 communes et 14 arcanes, 1000 tirages, imports JSON et CSV à virgules ou points-virgules validés.");
