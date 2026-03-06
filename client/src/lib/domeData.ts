// All 22 domes for the SuperAdobe complex
// Positions are in meters, origin at center of 100m x 100m (1 hectare) lot
// The lot boundary runs from (0,0) to (100,100)

export interface Dome {
  id: string;
  diameter: number;
  height: number;
  x: number; // center x in meters from lot origin
  y: number; // center y in meters from lot origin
  label: string;
  function: string;
  cluster: string;
  innerRadius: number;
  floorArea: number;
  volume: number;
  bagWidth: string;
  wallWidth: number;
  courses: number;
  color: string;
}

export interface Connection {
  from: string;
  to: string;
}

const PI = 3.14;

function makeDome(
  id: string, diameter: number, x: number, y: number,
  label: string, fn: string, cluster: string
): Dome {
  const r = diameter / 2;
  const wallThickness = diameter === 3 ? 0.30 : diameter === 6 ? 0.40 : 0.45;
  const innerR = Math.round((r - wallThickness) * 100) / 100;
  const height = Math.round(diameter * 0.7 * 10) / 10;
  const innerH = Math.round((height - wallThickness) * 100) / 100;
  return {
    id, diameter, height,
    x, y,
    label, function: fn, cluster,
    innerRadius: innerR,
    floorArea: Math.round(PI * innerR * innerR * 10) / 10,
    volume: Math.round((2 / 3) * PI * innerR * innerR * innerH * 10) / 10,
    bagWidth: diameter === 3 ? '14" (35cm)' : diameter === 6 ? '18" (45cm)' : '20" (50cm)',
    wallWidth: wallThickness,
    courses: Math.round(height / 0.11),
    color: diameter === 9 ? '#C2703E' : diameter === 6 ? '#D4A574' : '#A89279',
  };
}

// Layout scaled to fit within 100m x 100m lot
// Center of lot is at (50, 50)
export const domes: Dome[] = [
  // Main Living Cluster (center of lot)
  makeDome('D1',  9, 50,  48,  'Great Hall',       'Main Living',      'Main Living'),
  makeDome('D2',  6, 38,  49,  'Kitchen & Dining', 'Kitchen & Dining', 'Main Living'),
  makeDome('D3',  6, 62,  49,  'Master Bedroom',   'Master Bedroom',   'Main Living'),
  makeDome('D4',  3, 42,  56,  'Pantry',           'Pantry',           'Main Living'),
  makeDome('D5',  3, 58,  56,  'Walk-in Closet',   'Walk-in Closet',   'Main Living'),
  // Guest Cluster (north)
  makeDome('D6',  6, 44,  64,  'Guest Bedroom 1',  'Guest Bedroom 1',  'Guest'),
  makeDome('D7',  6, 58,  66,  'Guest Bedroom 2',  'Guest Bedroom 2',  'Guest'),
  makeDome('D8',  3, 51,  58,  'Bathroom 1',       'Bathroom 1',       'Guest'),
  makeDome('D9',  3, 38,  58,  'Bathroom 2',       'Bathroom 2',       'Guest'),
  // Workshop Cluster (west)
  makeDome('D10', 9, 22,  47,  'Workshop & Studio','Workshop & Studio','Workshop'),
  makeDome('D11', 3, 30,  52,  'Storage',          'Storage',          'Workshop'),
  makeDome('D12', 3, 30,  42,  'Tool Room',        'Tool Room',        'Workshop'),
  // Community Cluster (east)
  makeDome('D13', 9, 78,  47,  'Community Room',   'Community Room',   'Community'),
  makeDome('D14', 6, 75,  58,  'Library & Study',  'Library & Study',  'Community'),
  makeDome('D15', 3, 72,  40,  'Bathroom 3',       'Bathroom 3',       'Community'),
  // Entry Cluster (south)
  makeDome('D16', 6, 46,  38,  'Entry Foyer',      'Entry Foyer',      'Entry'),
  makeDome('D17', 3, 54,  38,  'Coat Room',        'Coat Room',        'Entry'),
  makeDome('D18', 3, 38,  40,  'Utility Room',     'Utility Room',     'Entry'),
  // Garden & Wellness (north)
  makeDome('D19', 6, 32,  68,  'Greenhouse Dome',  'Greenhouse',       'Garden'),
  makeDome('D20', 3, 66,  72,  'Meditation Dome',  'Meditation',       'Garden'),
  makeDome('D21', 3, 20,  56,  'Kiln Room',        'Kiln Room',        'Workshop'),
  makeDome('D22', 6, 50,  74,  'Guest Suite',      'Guest Suite',      'Garden'),
];

export const connections: Connection[] = [
  { from: 'D1', to: 'D2' }, { from: 'D1', to: 'D3' },
  { from: 'D1', to: 'D4' }, { from: 'D1', to: 'D5' },
  { from: 'D1', to: 'D8' }, { from: 'D1', to: 'D16' },
  { from: 'D1', to: 'D17' },
  { from: 'D2', to: 'D4' }, { from: 'D2', to: 'D9' },
  { from: 'D2', to: 'D11' }, { from: 'D2', to: 'D18' },
  { from: 'D3', to: 'D5' }, { from: 'D3', to: 'D15' },
  { from: 'D4', to: 'D6' }, { from: 'D5', to: 'D7' },
  { from: 'D6', to: 'D8' }, { from: 'D6', to: 'D9' },
  { from: 'D6', to: 'D19' },
  { from: 'D7', to: 'D8' }, { from: 'D7', to: 'D20' },
  { from: 'D10', to: 'D11' }, { from: 'D10', to: 'D12' },
  { from: 'D10', to: 'D21' },
  { from: 'D13', to: 'D14' }, { from: 'D13', to: 'D15' },
  { from: 'D13', to: 'D3' },
  { from: 'D14', to: 'D7' }, { from: 'D14', to: 'D20' },
  { from: 'D16', to: 'D18' }, { from: 'D16', to: 'D17' },
  { from: 'D19', to: 'D22' }, { from: 'D22', to: 'D6' },
  { from: 'D22', to: 'D7' },
];

export const clusters = [
  { name: 'Main Living', color: '#C2703E', domes: ['D1','D2','D3','D4','D5','D16','D17','D18'] },
  { name: 'Guest', color: '#D4A574', domes: ['D6','D7','D8','D9'] },
  { name: 'Workshop', color: '#8B6F47', domes: ['D10','D11','D12','D21'] },
  { name: 'Community', color: '#B8860B', domes: ['D13','D14','D15'] },
  { name: 'Garden & Wellness', color: '#6B8E5A', domes: ['D19','D20','D22'] },
];

export const LOT_SIZE = 100; // 1 hectare = 100m x 100m

export const wallLayers = [
  { name: 'Interior Plaster', thickness: 3, material: 'Earth + lime plaster', color: '#E8DCC8' },
  { name: 'SuperAdobe Wall', thickness: 40, material: 'Earthbag + barbed wire', color: '#8B7355' },
  { name: 'Exterior Plaster', thickness: 4, material: '85% earth + 15% cement', color: '#C0B090' },
  { name: 'Reptile Veneer', thickness: 4, material: 'Earth-cement balls', color: '#A09070' },
];

export const materials = [
  { name: 'SuperAdobe Bag (14")', quantity: '~1,200 yards', notes: 'For 3m domes' },
  { name: 'SuperAdobe Bag (18")', quantity: '~3,500 yards', notes: 'For 6m domes' },
  { name: 'SuperAdobe Bag (20")', quantity: '~2,800 yards', notes: 'For 9m domes' },
  { name: '4-Point Barbed Wire', quantity: '~15,000 m', notes: 'Two strands per course' },
  { name: 'Fill Earth', quantity: '~450 m³', notes: 'On-site soil preferred' },
  { name: 'Cement (for plaster)', quantity: '~8,000 kg', notes: '15% of plaster mix' },
  { name: 'Lime (for interior)', quantity: '~1,500 kg', notes: 'Interior plaster' },
  { name: 'Gravel (foundation)', quantity: '~60 m³', notes: 'Rubble trench fill' },
  { name: 'Moisture Barrier', quantity: '~200 m²', notes: 'Polyethylene sheeting' },
];

export const constructionSteps = [
  { step: 1, title: 'Site Preparation', desc: 'Clear and level the 1-hectare lot. Mark dome positions using compass stakes.' },
  { step: 2, title: 'Foundation Trenches', desc: 'Excavate rubble trench foundations (80cm deep minimum) for all 22 domes.' },
  { step: 3, title: 'Moisture Barrier', desc: 'Install polyethylene sheeting at grade level between foundation and first course.' },
  { step: 4, title: 'Central Dome (D1)', desc: 'Begin with the 9m Great Hall dome. Fill bags in place, tamp each course, lay barbed wire.' },
  { step: 5, title: 'Cluster Expansion', desc: 'Build adjacent domes outward from center. Each course steps inward ~2cm (corbelling).' },
  { step: 6, title: 'Passageway Arches', desc: 'Cut through adjoining walls and construct reinforced catenary arches (1.2m × 1.8m).' },
  { step: 7, title: 'Door & Window Openings', desc: 'Form arched openings: doors 0.9m × 2.0m, windows 0.6m × 0.8m with arch lintels.' },
  { step: 8, title: 'Plastering & Finish', desc: 'Apply interior earth-lime plaster, exterior 85/15 earth-cement plaster, and reptile veneer.' },
];

// Summary stats
export const stats = {
  totalDomes: 22,
  large9m: 3,
  medium6m: 8,
  small3m: 11,
  totalFloorArea: 376,
  totalVolume: 1078,
  passageways: 33,
  totalBagLength: 7517,
  lotSize: '1 hectare (100m × 100m)',
};
