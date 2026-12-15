/* Pelican Vice — shared data: cast, rides, palette, barks, run tuning. */

export const PALETTE = {
  sun: 0xffcb6b,
  coral: 0xff6b5a,
  flamingo: 0xff4f9a,
  aqua: 0x2ed8c8,
  mint: 0x9be8c4,
  cream: 0xfff3dc,
  sand: 0xf3d3a2,
  navy: 0x14233d,
  asphalt: 0x4a5568,
  lilac: 0xc9a7eb,
};

export const CSS = {
  sun: '#FFCB6B',
  coral: '#FF6B5A',
  flamingo: '#FF4F9A',
  aqua: '#2ED8C8',
  mint: '#9BE8C4',
  cream: '#FFF3DC',
  sand: '#F3D3A2',
  navy: '#14233D',
  asphalt: '#4A5568',
  lilac: '#C9A7EB',
};

export const BIKES = {
  bomber: {
    id: 'bomber',
    name: 'Boardwalk Bomber',
    short: 'BOMBER',
    value: 0,
    heat: 0,
    maxSpeed: 18.5,
    accel: 8.2,
    brake: 15,
    handling: 2.55,
    boostMax: 1.0,
    boostForce: 8.5,
    color: 0x2ed8c8,
    accent: 0xff6b5a,
    desc: 'Your trustworthy beach cruiser. Smells like sunblock.',
  },
  fixie: {
    id: 'fixie',
    name: 'Flamingo Fixie',
    short: 'FIXIE',
    value: 480,
    heat: 0.85,
    maxSpeed: 23.5,
    accel: 10.2,
    brake: 13,
    handling: 3.25,
    boostMax: 1.0,
    boostForce: 9.5,
    color: 0xff4f9a,
    accent: 0xfff3dc,
    desc: 'No brakes, no gears, no fear. Mostly no brakes.',
  },
  tank: {
    id: 'tank',
    name: 'Tiki Tank',
    short: 'TANK',
    value: 760,
    heat: 1.15,
    maxSpeed: 25.5,
    accel: 6.8,
    brake: 17,
    handling: 2.05,
    boostMax: 1.0,
    boostForce: 10,
    color: 0xffcb6b,
    accent: 0x9be8c4,
    desc: 'A cargo bike with a tiki bar welded on. Surprisingly fast.',
  },
  tandem: {
    id: 'tandem',
    name: 'Rocket Tandem',
    short: 'TANDEM',
    value: 980,
    heat: 1.25,
    maxSpeed: 22,
    accel: 8.8,
    brake: 14,
    handling: 2.35,
    boostMax: 1.55,
    boostForce: 11.5,
    color: 0xc9a7eb,
    accent: 0x2ed8c8,
    desc: 'Two seats, one stolen rocket strapped to the back.',
  },
  goldwing: {
    id: 'goldwing',
    name: 'Gilded Gull',
    short: 'GULL',
    value: 1650,
    heat: 1.8,
    maxSpeed: 27,
    accel: 9.6,
    brake: 16,
    handling: 2.9,
    boostMax: 1.2,
    boostForce: 12,
    color: 0xffcb6b,
    accent: 0xfff3dc,
    desc: 'Solid gold. Terrible idea. The crown jewel of the coast.',
  },
  cop: {
    id: 'cop',
    name: 'SPB Patrol Cruiser',
    short: 'PATROL',
    value: 1250,
    heat: 2.2,
    maxSpeed: 25,
    accel: 9.2,
    brake: 16,
    handling: 2.75,
    boostMax: 1.0,
    boostForce: 10.5,
    color: 0x14233d,
    accent: 0xff4f9a,
    desc: 'Stolen from the Santa Pelicano Bike Patrol. Very naughty.',
  },
};

export const BIKE_ORDER = ['bomber', 'fixie', 'tank', 'tandem', 'goldwing', 'cop'];

export const STYLES = {
  player: { label: 'Marlon “The Beak” Vega', jacket: 0x2ed8c8, beak: 0xffa23f, accent: 0xff4f9a, hat: 'cap' },
  gus: { label: 'Big Gus Gular', jacket: 0xff6b5a, beak: 0xff9a3d, accent: 0xffcb6b, hat: 'chain' },
  pouchette: { label: 'Pouchette LaPouch', jacket: 0xff4f9a, beak: 0xffb45e, accent: 0xfff3dc, hat: 'sunhat' },
  steve: { label: 'Skeevy Steve', jacket: 0x9be8c4, beak: 0xd97a2e, accent: 0x14233d, hat: 'fanny' },
  mimi: { label: 'Mimi LaPouf', jacket: 0xc9a7eb, beak: 0xffa94d, accent: 0xfff3dc, hat: 'pearls' },
  cop: { label: 'SPB Bike Patrol', jacket: 0x14233d, beak: 0xffa23f, accent: 0x2ed8c8, hat: 'patrol' },
  racer: { label: 'Sunny Delight', jacket: 0xffcb6b, beak: 0xff8f2e, accent: 0x2ed8c8, hat: 'headband' },
  tourist: { label: 'Beach Tourist', jacket: 0x8fd7ff, beak: 0xffb45e, accent: 0xff6b5a, hat: 'visor' },
};

/* Ambient riders: style + their ride + barks. */
export const VICTIM_TEMPLATES = [
  { style: 'gus', bikeId: 'tank', speed: 8.2, quip: 'Hey! That’s my tiki tank, you feathered crook!' },
  { style: 'pouchette', bikeId: 'goldwing', speed: 10.5, quip: 'Do you KNOW what this cost? Call my lawyer. Call my other lawyer!' },
  { style: 'steve', bikeId: 'fixie', speed: 9.5, quip: 'I found that bike! In a dumpster! A very expensive dumpster!' },
  { style: 'mimi', bikeId: 'tandem', speed: 8.8, quip: 'This is a two-seater, you absolute menace!' },
  { style: 'racer', bikeId: 'fixie', speed: 12.2, quip: 'You want a race? Fine. You’re already losing!' },
  { style: 'tourist', bikeId: 'bomber', speed: 6.5, quip: 'I was told this was a family beach!' },
];

export const COP_NAMES = ['Officer Cletus', 'Deputy Dina', 'Sarge Beaksley', 'Cadet Plume'];
export const COP_TEMPLATES = [
  { style: 'cop', bikeId: 'cop', speed: 20.5, quip: 'Pull over! You’re wobbling dangerously!' },
];

export const COP_BARKS = [
  'Pull over! You’re wobbling dangerously!',
  'That bike has a serial number, you know!',
  'Stop in the name of the Santa Pelicano Bike Patrol!',
  'I’m gonna need to see a license for that beak!',
  'You can’t just collect bikes like seashells!',
  'Pedal away from the scene of the crime!',
  'I’ve been chasing you for six blocks and my helmet is full of sand!',
];

export const BUST_LINES = [
  'Booked for grand theft bicycle and excessive beak.',
  'The patrol impounded your ride. And your dignity.',
  'You’ve been Mirandized. The pelican version is mostly squawks.',
  'Wings cuffed. Bike gone. Sunblock confiscated.',
  'You’ll be out by sunset. The bikes won’t.',
];

export const STEAL_LINES = [
  'YOINK!', 'MINE NOW!', 'BEAKED IT!', 'THANK YOU, NEXT!', 'SORRY NOT SORRY!',
  'FREE RIDE!', 'NICE BIKE. MINE.', 'PELICAN’D!',
];

export const KICK_LINES = [
  'FEATHER SPRAY!', 'BYE, BIRDIE!', 'TOE PUNT!', 'FLOCK OFF!', 'SHOE PATROL!',
];

export const BANK_LINES = [
  'HAUL SECURED', 'CLEAN GETAWAY', 'THE PERCH APPROVES', 'CASH IN THE TAILFEATHERS',
];

export const RADIO_LINES = [
  'KPEL 88.8 — all sun, all the time.',
  'You’re riding the Coral Coast with Sandy Shore. Keep it breezy.',
  'Weather: 100% chance of pelicans. Traffic: also pelicans.',
  'That was “Sunburn On The Boardwalk.” Still stuck in your head. You’re welcome.',
  'Remember: a bike is just a friendship you can steal.',
];

export const OBJECTIVES = {
  steal: 'Steal a ride',
  stealMore: 'Steal another ride',
  escape: 'Lose the patrol',
  bank: 'Bank your haul at The Perch',
  bankReady: 'Bank your haul at The Perch',
  explore: 'Find golden feathers',
  cruise: 'Cruise the Coral Coast',
};

export const BUST_RADIUS = 3.4;
export const BANK_RADIUS = 7.5;
export const GRAB_RADIUS = 3.6;
export const KICK_RADIUS = 3.1;
export const HEAT_MAX = 5;

export const QUIPS_BY_STYLE = {
  gus: 'Big Gus is gonna remember this. Big Gus remembers everything.',
  pouchette: 'Pouchette is calling her lawyer. And her therapist.',
  steve: 'Steve is already looking for another dumpster bike.',
  mimi: 'Mimi’s hat is fine. Mimi’s dignity is not.',
  racer: 'Sunny will beat you next time. Probably. Maybe.',
  tourist: 'The tourist is going to write a very strongly worded review.',
  cop: 'The patrol will remember that kick.',
};
