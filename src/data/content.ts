/**
 * Copy for the home-page sections. Edit freely — components read from here.
 */

export const hero = {
  greeting: 'Hey, I’m Onur',
  subtitle: 'Mechanical engineering student at Western University',
  intro:
    'I race karts, run a small karting team, and like figuring out why cars do what they do. That curiosity is how I ended up writing a lap-time simulator in Python and working on a brake-bias system for Western Formula Racing.',
  photoNote: 'that’s me in #301!',
};

export const about = {
  paragraphs: [
    'I got into engineering through karting. Racing (and later starting my own team) made me want to know what actually makes a car fast: how the tires share their grip between braking and turning, and why some setups just feel better.',
    'Now I’m in first-year engineering at Western, learning the theory behind all of that. When a question sticks with me, I try to model it. That’s where my lap-time simulator came from, and it’s the same thinking I’m bringing to a brake-bias project for Western Formula Racing.',
    'Mechanical engineering is where I want to end up, ideally somewhere in automotive or motorsport.',
  ],
  facts: [
    { emoji: '🎓', text: 'Engineering, year 1 at Western' },
    { emoji: '📍', text: 'London, Ontario' },
    { emoji: '🏎️', text: 'Kart racer, #301' },
    { emoji: '🛠️', text: 'Mechanical engineering, vehicle dynamics, mechatronics' },
  ],
};
export interface MotorsportEntry {
  organization: string;
  role: string;
  context: string;
  description: string;
  highlights: string[];
  stats?: { value: string; label: string }[];
  competitions?: string[];
  projectSlug?: string;
}

export const motorsport: MotorsportEntry[] = [
  {
    organization: 'Soran Racing',
    role: 'Founder & Team Principal',
    context: 'Competitive kart racing · Canadian regional and national championships',
    description:
      'I started Soran Racing and run it as Team Principal. That means building the team, finding sponsors, and keeping race weekends organized.',
    stats: [
      { value: '5', label: 'Drivers' },
      { value: '$15,000+', label: 'Sponsorship secured' },
      { value: '9', label: 'Podium finishes' },
    ],
    highlights: [
      'Founded and manage a team of 5 drivers and 11 total members.',
      'Secured over $15,000 in sponsorship funding.',
      'Coordinate race operations and collaborative performance reviews.',
      'Contributed to 9 podium finishes.',
    ],
    competitions: ['TRAK', 'KartStars Canada', 'Ontario Interclub Challenge', 'Cup Karts North America'],
    projectSlug: 'soran-racing',
  },
  {
    organization: 'Western Formula Racing',
    role: 'Team Lead — Brake Bias Recruitment Project',
    context: 'Formula SAE · Western University · Sept 2026 – present',
    description:
      'I’m team lead on the 2027 brake-bias recruitment project, an electromechanical system for adjusting brake bias: steering-wheel buttons and a custom controller drive a stepper motor that turns the car’s existing Tilton cable adjuster, while the brakes themselves stay fully mechanical.',
    highlights: [
      'Designing the controller schematic in Altium Designer: an STM32G0B1CBT6 microcontroller and a DRV8825 stepper driver.',
      'Working through actuator selection, position feedback, manual fallback and failure modes.',
      'Researching braking configurations, wheel lockup, yaw stability and the FSAE braking rules.',
    ],
    projectSlug: 'electromechanical-brake-bias',
  },
];

export interface Skill {
  name: string;
  /** Slug of a project where the skill was applied (optional). */
  appliedIn?: string;
}

export interface SkillGroup {
  id: string;
  title: string;
  skills: Skill[];
}

/**
 * Only verified skills are listed. Add CAD, firmware, electronics or other languages
 * here once they have been used in real work. No proficiency ratings by design.
 */
export const skillGroups: SkillGroup[] = [
  {
    id: 'programming',
    title: 'Programming',
    skills: [{ name: 'Python', appliedIn: 'vehicle-dynamics-simulator' }],
  },
  {
    id: 'tools',
    title: 'Libraries & Development Tools',
    skills: [
      { name: 'NumPy', appliedIn: 'vehicle-dynamics-simulator' },
      { name: 'Matplotlib', appliedIn: 'vehicle-dynamics-simulator' },
      { name: 'Visual Studio Code' },
      { name: 'Altium Designer', appliedIn: 'electromechanical-brake-bias' },
    ],
  },
  {
    id: 'engineering',
    title: 'Engineering & Analysis',
    skills: [
      { name: 'Vehicle dynamics modeling', appliedIn: 'vehicle-dynamics-simulator' },
      { name: 'Tire-force modeling', appliedIn: 'vehicle-dynamics-simulator' },
      { name: 'Numerical optimization', appliedIn: 'vehicle-dynamics-simulator' },
      { name: 'Parametric analysis', appliedIn: 'vehicle-dynamics-simulator' },
      { name: 'Engineering data visualization', appliedIn: 'vehicle-dynamics-simulator' },
      { name: 'Brake-system research', appliedIn: 'electromechanical-brake-bias' },
      { name: 'Electrical schematic design', appliedIn: 'electromechanical-brake-bias' },
      { name: 'Embedded hardware design', appliedIn: 'electromechanical-brake-bias' },
      { name: 'Motor driver circuitry', appliedIn: 'electromechanical-brake-bias' },
      { name: 'Electromechanical system design', appliedIn: 'electromechanical-brake-bias' },
      { name: 'Component selection', appliedIn: 'electromechanical-brake-bias' },
    ],
  },
  {
    id: 'other',
    title: 'Other',
    skills: [
      { name: 'Microsoft Excel' },
      { name: 'Technical research', appliedIn: 'electromechanical-brake-bias' },
      { name: 'Engineering documentation' },
    ],
  },
];

export const contact = {
  intro:
    'I’m looking for internships in mechanical engineering (automotive, motorsport or aerospace would be amazing) and software. Email is the easiest way to reach me, and I reply quickly!',
};
