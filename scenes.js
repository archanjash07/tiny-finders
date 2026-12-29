// box = [left, top, width, height] as fractions (0 to 1) of the picture.
const table = [
  { name: 'bottle', emoji: '🍾', box: [0.08, 0.1, 0.22, 0.22] },
  { name: 'apple', emoji: '🍎', box: [0.62, 0.08, 0.22, 0.22] },
  { name: 'spoon', emoji: '🥄', box: [0.38, 0.4, 0.22, 0.22] },
  { name: 'cup', emoji: '☕', box: [0.7, 0.46, 0.22, 0.22] },
  { name: 'bread', emoji: '🍞', box: [0.1, 0.64, 0.22, 0.22] },
  { name: 'banana', emoji: '🍌', box: [0.5, 0.72, 0.22, 0.22] },
];

export const scenes = ['bottle', 'banana', 'cup'].map((name) => ({
  aspect: 0.8, // width / height
  items: table,
  target: table.find((i) => i.name === name),
}));

// For a real picture, add an entry like this:
// { image: require('./assets/table.jpg'), aspect: 1.5,
//   target: { name: 'bottle', box: [0.42, 0.2, 0.08, 0.3] } }
