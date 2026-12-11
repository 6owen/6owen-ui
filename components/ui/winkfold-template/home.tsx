import catalog from "./avatars.json";
import Hero from "./components/hero";

const byId = new Map(catalog.map((face) => [face.id, face]));
const face = (id: string) => {
  const asset = byId.get(id);
  if (!asset) throw new Error(`Unknown hero avatar: ${id}`);
  return asset;
};

const openingFaces = [
  "doodles/winking", "blocks/bright-eyed", "profiles/blue-boater",
  "bloom/chuckle", "doodles/heart-eyes", "blocks/cheeky-bleb", "profiles/yellow-bow",
  "doodles/sunglasses", "profiles/tabby-cat",
].map(face);
const openingSet = new Set(openingFaces);

const pieces = [
  "blocks/cheeky-bleb", "doodles/starry-grin", "profiles/flower-bob",
  "blocks/zen-bliss", "bloom/wink", "profiles/yellow-bow",
  "blocks/ecstatic-pop", "doodles/beaming", "profiles/tabby-cat",
  "bloom/chuckle", "doodles/sparkling", "profiles/floppy-dog", "blocks/manic-glee",
  "doodles/sunglasses", "profiles/blue-boater", "blocks/bright-eyed",
  "doodles/tongue-out", "profiles/round-frames", "doodles/winking",
  "blocks/wink-swagger",
].map(face);

const packs = ["doodles", "blocks", "profiles", "bloom"].map((pack) => catalog.filter((a) => a.pack === pack));
const mixed = Array.from({ length: Math.max(...packs.map((p) => p.length)) }, (_, i) =>
  packs.flatMap((p) => (p[i] ? [p[i]] : []))
).flat();
const lineup = [...openingFaces, ...mixed.filter((a) => !openingSet.has(a))];

export function Home() {
  return <Hero faces={lineup} pieces={pieces} packageName="@winkfold/avatars" titleSponsor={null} />;
}
