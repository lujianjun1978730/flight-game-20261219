// LANTERN LINE catalogue: aircraft, the twelve-sortie board, refits, feats.
const plane = (id, name, desc, speed, fuel, hull, agility, color) =>
  ({ id, name, desc, speed, fuel, hull, agility, color });
export const AIRCRAFT = [
  plane('moth', 'Moth-9 Mailplane', 'Nimble canvas biplane. Forgiving stall, small tank.', 1.0, 70, 80, 1.25, '#e8b34b'),
  plane('heron', 'Heron Flying Boat', 'Water landings anywhere. Slow climb, huge cargo bay.', .92, 95, 100, .95, '#7fd4c1'),
  plane('kestrel', 'Kestrel Courier', 'Fast twin-tail. Burns fuel, shrugs off crosswind.', 1.22, 80, 85, 1.1, '#e06c5a'),
  plane('albatross', 'Albatross Night Freighter', 'Four engines, lit cockpit, flies through anything once.', 1.05, 130, 140, .8, '#b9c6e8'),
];
const run = (name, bay, job, rings, wind, storm, dist, reward, brief) =>
  ({ name, bay, job, rings, wind, storm, dist, reward, brief });
export const SORTIES = [
  run('First Post', 'Ember Bay', 'Mail drop', 5, 4, 0, 900, 120, 'Thread the dawn gates and drop the mail sack on the pier.'),
  run('Lighthouse Oil', 'Gullspire', 'Cargo drop', 6, 8, 0, 1100, 150, 'Oil drums for the lighthouse. Crosswind off the headland.'),
  run('Fever Run', 'Saltmarsh', 'Medevac pickup', 6, 10, 1, 1200, 190, 'Land on the marsh channel, take the doctor aboard, climb out.'),
  run('Front One', 'Nine Bays', 'Storm crossing', 8, 16, 1, 1500, 240, 'The first storm front closes the low fields. Stay in the lantern line.'),
  run('Glass Calm', 'Mirror Strait', 'Photo survey', 7, 3, 0, 1300, 210, 'Photograph every gate low and slow. Reflections lie about height.'),
  run('Night Mail', 'Vesper Roads', 'Night delivery', 8, 9, 0, 1600, 260, 'Follow the lit buoys. The bays are black glass tonight.'),
  run('Lightning Post', 'Cinder Reef', 'Urgent dispatch', 8, 14, 2, 1700, 320, 'Lightning walks the reef. A strike hurts one surface at a time.'),
  run('The Long Diversion', 'Outer Isles', 'Divert-or-push', 9, 18, 2, 2000, 380, 'Fuel says divert. The village says push. You decide, captain.'),
  run('Front Two', 'Widow Channel', 'Storm crossing', 10, 22, 2, 2100, 450, 'Second front. Gusts shove you off the line; correct early.'),
  run('Rescue at Gull Rock', 'Gull Rock', 'Sea rescue', 9, 15, 1, 1900, 430, 'A trawler is breaking up. Drop the raft inside the ring of foam.'),
  run('The Quiet Hour', 'Dawn Shelf', 'Dawn patrol', 10, 7, 0, 2200, 480, 'One calm hour before the last front. Bank fuel, bank altitude.'),
  run('Typhoon Post', 'Nine Bays', 'Final crossing', 12, 28, 3, 2600, 700, 'Typhoon No. 9 makes landfall at dusk. The last mail goes through you.'),
];
const REFIT_NAMES = [
  'Long-range tank', 'Reinforced hull', 'Storm compass', 'Feathered props',
  'Heated pitot', 'Cargo winch', 'Night lanterns', 'Crosswind rudder',
  'Lightning rods', 'Patch kit', 'Trim tabs', 'Aux fuel pump',
  'Rain visor', 'Signal flares', 'Ballast tanks', 'Silk control cables',
  'Storm shutters', 'Reserve magneto', 'Drop sight', 'Foam floats',
  'Engine cowls', 'Radio beacon', 'Ice guards', 'Captain’s thermos',
];
const REFIT_NOTES = [
  '+18 fuel', '+20 hull', 'gusts read earlier', 'less drag',
  'no icing stall', 'faster drops', 'night gates glow', 'crosswind halved',
  'lightning halved', 'repair mid-flight', 'steadier pitch', 'fuel sips slower',
  'clear view in rain', '+score on drops', 'water landing safer', 'agility up',
  'storm damage down', 'engine restarts', 'drop accuracy up', 'rough water ok',
  'engine damage down', 'divert fields marked', 'no wing ice', 'morale: +score',
];
export const REFITS = REFIT_NAMES.map((name, i) =>
  ({ name, cost: 60 + i * 15, desc: REFIT_NOTES[i] }));
export const FEATS = [
  'First Post', 'Clean Gates', 'Storm Runner', 'Deadstick Hero', 'Night Owl',
  'Fuel Miser', 'Ring Master', 'Soft Hands', 'Crosswind Ace', 'Lightning Rod',
  'Diverted Wisely', 'Pushed Through', 'Rescuer', 'Photo Finish', 'No Scratches',
  'Full Tank', 'Empty Tank', 'Low Pass', 'High Road', 'Perfect Drop',
  'Twelve Sorties', 'Three Fronts', 'All Aircraft', 'Refit Regular', 'Career Captain',
  'Dawn Patrol', 'Typhoon Post', 'Lantern Keeper', 'Mail Never Late', 'Legend of Nine Bays',
];
export const RANKS = ['Cadet', 'Postman', 'Courier', 'Storm Pilot', 'Captain', 'Lantern Keeper'];
