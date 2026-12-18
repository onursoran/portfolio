import type { Media, Project, SchematicItem } from './types';

/**
 * Engineering projects. The order here is the order shown on the site.
 *
 * To add images: drop files into /public/images/<project>/ and set `src` on the matching
 * Media object (the `slot` field suggests a filename). Media with no `src` renders as a
 * labeled placeholder, so nothing is ever shown that does not exist.
 *
 * Content rule: only document work that has actually been done. Use milestones with
 * state 'planned' / 'in-progress' for everything else.
 */

/** A Soran Racing photo: 2000 px full size (lightbox) plus a 900 px copy for the grid. */
const photo = (name: string, alt: string, caption?: string): Media => ({
  src: `images/soran-racing/${name}.jpg`,
  caption,
  srcSet: `images/soran-racing/${name}-900.jpg 900w, images/soran-racing/${name}.jpg 2000w`,
  sizes: '(min-width: 900px) 33vw, 100vw',
  alt,
  width: 2000,
  height: 1333,
  aspect: '3/2',
});

/** A page from the sponsorship proposal: 1200 px full size plus a 600 px copy for the grid. */
const proposalPage = (name: string, alt: string, caption: string): Media => ({
  src: `images/soran-racing/${name}.jpg`,
  srcSet: `images/soran-racing/${name}-600.jpg 600w, images/soran-racing/${name}.jpg 1200w`,
  sizes: '(min-width: 900px) 33vw, 100vw',
  alt,
  caption,
  width: 1200,
  height: 1553,
  aspect: '3/4',
});

/* -------------------------------------------------------------------------- */
/* P-01 · Western Formula Racing — Electromechanical Brake Bias System         */
/* -------------------------------------------------------------------------- */

/**
 * Schematic viewer items. ONLY add authentic Altium screenshots/exports that Onur has
 * supplied and is allowed to publish. Never generate or mock up schematic images.
 *
 * To add one:
 *   1. Export the sheet (or a cropped region) from Altium as a PNG, ideally 2400 px wide or more.
 *   2. Save it in public/images/brake-bias/ under the file name in `src` below.
 *   3. Uncomment `src` (and set width/height to the image's real pixel size).
 * Items without `src` are hidden, and the whole viewer stays hidden until one has an image.
 * Optional `annotations` add numbered markers: x/y are percentages of the image size.
 */
const schematics: SchematicItem[] = [
  {
    category: 'Microcontroller',
    title: 'STM32G0B1CBT6 microcontroller',
    media: {
      // src: 'images/brake-bias/schematic-microcontroller.png',
      alt: 'Altium schematic of the STM32G0B1CBT6 microcontroller with its supply, decoupling and signal connections.',
      width: 2400,
      height: 1600,
    },
    what: 'Connects the STM32G0B1CBT6 to its 3.3 V supply, analog reference and decoupling capacitors, and assigns the GPIO pins for the motor control signals.',
    why: 'The microcontroller turns a button press into step and direction commands, so it needs clean power and clearly assigned pins.',
    problem: 'Turning a driver request into a controlled, limited movement of the balance bar.',
  },
  {
    category: 'Motor driver',
    title: 'DRV8825 stepper driver',
    media: {
      // src: 'images/brake-bias/schematic-motor-driver.png',
      alt: 'Altium schematic of the DRV8825 stepper motor driver with its control, charge-pump, current-sensing and decoupling components.',
      width: 2400,
      height: 1600,
    },
    what: 'The DRV8825PWPR with its STEP/DIR inputs, enable, reset and sleep lines, fault output, charge-pump capacitors and decoupling.',
    why: 'The driver switches and regulates current in the motor windings, which the microcontroller cannot do on its own.',
    problem: 'Driving a bipolar stepper motor from simple logic-level commands.',
  },
  {
    category: 'Motor connector',
    title: 'Motor connector',
    media: {
      // src: 'images/brake-bias/schematic-motor-connector.png',
      alt: 'Altium schematic of the Molex Micro-Fit 3.0 four-pin motor connector wired to the two motor windings.',
      width: 1600,
      height: 1200,
    },
    what: 'The Molex Micro-Fit 3.0 connector (43045-0412) carrying the two independent motor windings.',
    why: 'The motor has to plug into the board through a connector rated for the job.',
    problem: 'Getting a four-wire bipolar motor connected to the driver outputs.',
  },
  {
    category: 'Current regulation',
    title: 'Current-sense and reference circuit',
    media: {
      // src: 'images/brake-bias/schematic-current-regulation.png',
      alt: 'Altium schematic detail of the DRV8825 current-sensing resistors and current-reference voltage divider.',
      width: 1600,
      height: 1200,
    },
    what: 'Current-sensing resistors and the voltage divider that sets the driver’s current reference.',
    why: 'The driver uses these to limit the current in each winding.',
    problem: 'Keeping the motor current at a set level instead of whatever the supply allows.',
  },
  {
    category: 'Programming interface',
    title: 'SWD programming header',
    media: {
      // src: 'images/brake-bias/schematic-swd.png',
      alt: 'Altium schematic of the SWD programming and debugging connection to the microcontroller.',
      width: 1600,
      height: 1200,
    },
    what: 'The SWD connection used to program and debug the microcontroller.',
    why: 'Firmware has to be loaded and debugged on the actual board.',
    problem: 'Being able to develop and fix firmware once the board exists.',
  },
  {
    category: 'Power supply',
    title: 'Power supply',
    media: {
      // src: 'images/brake-bias/schematic-power-supply.png',
      alt: 'Altium schematic of the controller board power supply.',
      width: 2400,
      height: 1600,
    },
    what: 'Power supply for the board (sheet created, design still to come).',
    why: 'The microcontroller and the motor driver need their supply voltages from the car’s electrical system.',
    problem: 'Powering the board safely from the car.',
  },
];

const brakeBias: Project = {
  slug: 'electromechanical-brake-bias',
  index: 'P-01',
  title: 'Electromechanical Brake Bias System',
  organization: 'Western Formula Racing',
  category: 'Mechatronics · Brake Systems',
  summary:
    'Designing a custom STM32-based controller in Altium to adjust brake bias from the steering wheel, using a stepper motor and the car’s existing mechanical cable adjuster.',
  intro:
    'I’m designing a system that lets the driver adjust brake bias directly from the steering wheel. Two buttons send commands to a custom STM32-based controller, which drives a stepper motor connected to the existing Tilton flexible cable adjuster. The challenge is integrating electronics into a mechanically actuated braking system while keeping mechanical braking completely independent.',
  status: {
    label: 'In progress',
    tone: 'active',
    note: 'Electrical schematic development and mechanical system design.',
  },
  role: 'Team Lead — Brake Bias Recruitment Project',
  context: 'Formula SAE · 2027 recruitment project',
  timeline: 'September 2026 – Present',
  tags: ['Altium Designer', 'STM32', 'PCB Design', 'Mechatronics', 'Formula SAE', 'Stepper Motor Control', 'Vehicle Dynamics'],
  cover: { kind: 'visual', visual: 'brake-bias-mechanism', label: 'Concept · bias adjustment from the steering wheel' },
  contributionSummary:
    'Leading the project and designing the STM32 and DRV8825 controller schematic in Altium, alongside the actuator, feedback and safety research.',
  contributions: [
    'Team lead on Western Formula Racing’s 2027 brake-bias recruitment project: an electromechanical system to adjust brake bias from the steering wheel.',
    'Designing a custom STM32-based motor controller in Altium Designer.',
    'Designing the DRV8825 bipolar stepper driver schematic, including current regulation, the charge pump, power decoupling and the motor connections.',
    'Developing the architecture that links two steering-wheel buttons to the mechanical balance bar.',
    'Investigating actuator sizing, torque requirements, packaging in the pedal box and position feedback.',
    'Working through manual fallback options and what should happen when the electronics fail.',
    'Comparing braking configurations by how they affect wheel lockup, tire traction use and yaw stability.',
    'Using my vehicle dynamics simulator to study how brake-force distribution relates to the grip each axle has available.',
  ],
  sections: [
    {
      id: 'interactive-demo',
      title: 'Interactive System Demonstration',
      blocks: [
        {
          type: 'paragraph',
          text: 'Here’s the whole idea in one picture. Press a bias button and follow the command from the wheel to the balance bar. Then press the brake pedal to see how the new lever arms split the pedal force between the two master cylinders.',
        },
        { type: 'demo', demo: 'brake-bias-system' },
      ],
    },
    {
      id: 'engineering-problem',
      title: 'Engineering Problem',
      blocks: [
        {
          type: 'paragraph',
          text: 'Brake bias is the share of total braking force sent to the front axle versus the rear. It decides how close each axle runs to its traction limit under braking. Because load transfers forward as the car decelerates, the bias that makes best use of the available grip changes with deceleration level, track conditions and setup.',
        },
        {
          type: 'paragraph',
          text: 'On the current car, bias is set by a balance bar in the pedal box and changed by hand through a Tilton remote cable adjuster. I want the driver to be able to change it from the steering wheel instead: a motor turns that same cable, and the pedal-to-master-cylinder path stays exactly as it is.',
        },
        {
          type: 'equation',
          label: 'Eq. 1',
          expression: 'ΔF_{z} = m · a_{x} · h / L',
          caption:
            'Longitudinal load transfer under braking (standard relation). m — vehicle mass, a_x — deceleration, h — centre-of-gravity height, L — wheelbase.',
        },
        {
          type: 'equation',
          label: 'Eq. 2',
          expression: 'F_{x,f} / F_{x,total} = ( b + h · a_{x} / g ) / L',
          caption:
            'Idealised front-axle share of braking force when both axles reach the same friction utilisation. b — distance from the CG to the rear axle. Shown for context; no vehicle parameters are assumed.',
        },
        {
          type: 'callout',
          tone: 'note',
          text: 'The adjuster changes how braking force is split between axles. It never generates braking force itself — the driver’s pedal input remains the only source of brake pressure.',
        },
      ],
    },
    {
      id: 'system-architecture',
      title: 'System Architecture',
      blocks: [
        {
          type: 'paragraph',
          text: 'The system has two paths that only meet at the balance bar. The **adjustment path** is electrical up to the motor and mechanical after it, and all it can do is move the bar. The **braking path** is purely mechanical and hydraulic, and it works the same whether the electronics are on, off or broken.',
        },
        { type: 'demo', demo: 'brake-bias-architecture' },
        { type: 'subheading', text: 'How the balance bar splits the force' },
        {
          type: 'paragraph',
          text: 'In a balance-bar system, the brake pedal pushes on a bar that pivots between two master-cylinder pushrods, one for each hydraulic circuit. Moving the pivot along a threaded rod changes the lever arms and therefore the force split. The Tilton remote cable adjuster rotates that threaded rod through a flexible cable, which is what lets the bias be changed away from the pedal box.',
        },
        {
          type: 'equation',
          label: 'Eq. 3',
          expression: 'F_{front} / F_{rear} = d_{rear} / d_{front}',
          caption:
            'Ideal balance-bar force split from moment balance about the pivot: the pushrod closer to the pivot receives the larger share. d — distance from the pivot to each master-cylinder clevis (friction and bar angle neglected).',
        },
        {
          type: 'paragraph',
          text: 'The resulting front-to-rear brake torque ratio also depends on master-cylinder bore, caliper piston area, effective rotor radius and pad friction, so the balance bar is one term in the overall bias rather than the whole story.',
        },
      ],
    },
    {
      id: 'electrical-design',
      title: 'Electrical System Design',
      blocks: [
        {
          type: 'paragraph',
          text: 'Once the mechanical concept was settled enough to design around (a motor turning the existing cable, brakes left fully mechanical), I started on the electronics. The controller is a custom board I’m designing in Altium Designer, split into three schematic sheets.',
        },
        {
          type: 'stats',
          items: [
            { value: '22', label: 'Components' },
            { value: '3', label: 'Schematic sheets' },
            { value: '4-wire', label: 'Bipolar motor interface' },
          ],
        },
        {
          type: 'facts',
          items: [
            { label: 'Microcontroller', value: 'STM32G0B1CBT6' },
            { label: 'Stepper driver', value: 'Texas Instruments DRV8825PWPR' },
            { label: 'Motor connector', value: 'Molex Micro-Fit 3.0 · 43045-0412' },
            { label: 'Tool', value: 'Altium Designer' },
          ],
        },
        {
          type: 'callout',
          tone: 'note',
          text: 'These figures describe the **current schematic revision** and will change as the design develops. Nothing has been laid out, built or tested yet.',
        },
        {
          type: 'table',
          caption: 'Schematic documents in the current revision.',
          columns: ['Sheet', 'What’s on it', 'State'],
          rows: [
            ['BrakeBias_Controller.SchDoc', 'Microcontroller, programming interface and control signals', 'Initial schematic drawn; verification in progress'],
            ['MotorDriver.SchDoc', 'Stepper motor driver, current regulation and motor connections', 'Initial schematic drawn; verification in progress'],
            ['PowerSupply.SchDoc', 'Power supply', 'Sheet created for the upcoming power supply design'],
          ],
        },
        {
          type: 'expandable',
          summary: 'Microcontroller',
          meta: 'BrakeBias_Controller.SchDoc',
          blocks: [
            {
              type: 'paragraph',
              text: 'The STM32G0B1CBT6 is the brain of the board. It will read the wheel buttons and turn each request into step and direction commands for the motor driver. So far the sheet covers:',
            },
            {
              type: 'list',
              items: [
                '**Power:** the 3.3 V supply connections and supply decoupling capacitors.',
                '**Analog reference:** the analog voltage reference connections.',
                '**Programming:** an SWD interface for programming and debugging.',
                '**GPIO allocation:** pins assigned to the motor control signals in the table below.',
              ],
            },
          ],
        },
        {
          type: 'expandable',
          summary: 'Stepper motor driver',
          meta: 'MotorDriver.SchDoc',
          blocks: [
            {
              type: 'paragraph',
              text: 'The Texas Instruments DRV8825PWPR does the part the microcontroller shouldn’t: switching current through the motor windings and keeping it regulated. The microcontroller only has to say “take a step, this direction”. The preliminary design includes:',
            },
            {
              type: 'list',
              items: [
                '**STEP and DIR** inputs from the microcontroller.',
                '**Enable, reset and sleep** circuitry, plus the **fault** output back to the microcontroller.',
                '**Charge-pump capacitors** the driver needs for its internal gate drive.',
                '**Current regulation:** current-sensing resistors and a voltage divider that sets the current reference.',
                '**Decoupling:** ceramic decoupling capacitors and bulk supply capacitance.',
                '**Full-step configuration**, with hardware pull-up and pull-down resistors so the control pins sit in a known state.',
              ],
            },
            {
              type: 'callout',
              tone: 'caution',
              text: 'This is a preliminary design. It still has to be checked against the datasheet and the final motor choice.',
            },
          ],
        },
        {
          type: 'expandable',
          summary: 'Motor interface',
          meta: 'Molex Micro-Fit 3.0',
          blocks: [
            {
              type: 'list',
              items: [
                'Molex Micro-Fit 3.0 connector, part number `43045-0412`.',
                'Four-wire bipolar stepper connection: two independent windings, two wires each.',
                'I imported the connector’s component library and integrated it into the schematic.',
              ],
            },
          ],
        },
        {
          type: 'expandable',
          summary: 'How I’m building the schematic',
          meta: 'Workflow',
          blocks: [
            {
              type: 'list',
              items: [
                '**Multi-sheet organisation:** one sheet per job (controller, motor driver, power), so each part of the circuit can be read on its own.',
                '**Net naming:** signals are named for what they do, like `MOTOR_STEP`, instead of being left as anonymous wires.',
                '**Cross-sheet connections:** the control signals link the controller sheet to the driver sheet.',
                '**Component libraries:** importing and managing parts such as the Molex connector.',
                '**Datasheets:** working out each part’s required supporting components from its datasheet.',
                '**Electrical rule checking** and **footprint assignment and verification:** in progress.',
              ],
            },
          ],
        },
        { type: 'subheading', text: 'Motor control signals' },
        {
          type: 'table',
          caption: 'Signals between the microcontroller and the driver, as named in the schematic. These are intended functions; the circuit has not been validated yet.',
          columns: ['Signal', 'Function', 'What it’s for'],
          rows: [
            ['MOTOR_STEP', 'Step command', 'Each pulse asks the driver to move the motor one step.'],
            ['MOTOR_DIR', 'Rotation direction', 'Sets which way the next steps turn the motor.'],
            ['MOTOR_EN_N', 'Driver enable (active low)', 'Lets firmware switch the driver outputs on or off.'],
            ['MOTOR_SLEEP_N', 'Sleep control (active low)', 'Puts the driver into low-power sleep when it isn’t needed.'],
            ['MOTOR_RESET_N', 'Driver reset (active low)', 'Resets the driver’s internal logic to a known state.'],
            ['MOTOR_FAULT_N', 'Fault indication (active low)', 'Lets the driver tell the microcontroller something has gone wrong.'],
          ],
        },
        { type: 'schematics', items: schematics },
      ],
    },
    {
      id: 'design-decisions',
      title: 'Engineering Decisions and Trade-offs',
      blocks: [
        {
          type: 'paragraph',
          text: 'These are the main choices I’m working through. For each one: what I’m trying to achieve, what I compared, where I’m heading for now, and what still has to be proven. Where I say “current direction”, it’s what I’m designing around today, not a final decision.',
        },
        {
          type: 'expandable',
          summary: 'Mechanical versus electromechanical adjustment',
          meta: 'Decision 01',
          blocks: [
            {
              type: 'paragraph',
              text: '**Objective:** let the driver change bias easily while driving, without adding any risk to the brakes themselves.',
            },
            {
              type: 'table',
              columns: ['Option', 'Upsides', 'Downsides'],
              rows: [
                ['Existing manual adjustment', 'Simple, already on the car, no electrical dependency.', 'The driver has to reach the adjuster by hand; harder to change accurately while driving.'],
                ['Motorized adjustment', 'Buttons on the wheel; the setting can be tracked and repeated.', 'Adds a board, wiring and new electrical failure modes.'],
                ['Hybrid (motor plus manual backup)', 'Keeps the wheel buttons and still allows adjustment if the electronics fail.', 'The most mechanical complexity; the fallback must never disengage by itself.'],
              ],
            },
            {
              type: 'list',
              items: [
                '**Current direction:** motorized adjustment through the existing cable, with a manual fallback under investigation (Decision 06).',
                '**Open questions:** button placement and ergonomics on the wheel; getting the button signals across the steering wheel’s quick-release; reliability of the added parts.',
                '**Validation needed:** bench test over the full adjustment range, then driver feedback.',
              ],
            },
          ],
        },
        {
          type: 'expandable',
          summary: 'Actuator selection',
          meta: 'Decision 02',
          blocks: [
            {
              type: 'paragraph',
              text: '**Objective:** turn the cable reliably against the adjuster’s torque, to a known position, in a package that fits the pedal box.',
            },
            {
              type: 'table',
              columns: ['Option', 'Upsides', 'Downsides'],
              rows: [
                ['Stepper motor', 'Moves in fixed steps, so position can be estimated by counting them; holds position while powered; simple STEP/DIR drivers.', 'Can miss steps under too much load without knowing it; torque drops with speed; draws current while holding.'],
                ['Geared DC motor with encoder', 'High torque for its size; the encoder measures real motor position.', 'Needs a closed position loop in firmware; the gearbox adds backlash.'],
                ['Servo actuator', 'Position control built in; compact.', 'Rotation range may not cover the adjuster’s full travel; less control over how it behaves.'],
              ],
            },
            {
              type: 'list',
              items: [
                '**Current direction:** a bipolar stepper motor with the DRV8825 driver. The motor itself is not selected yet.',
                '**Why a stepper for now:** step counting gives a position estimate without extra hardware, the driver interface is simple, and holding torque helps keep the setting from creeping.',
                '**Open questions:** the torque it actually needs (Eq. 4) depends on the adjuster’s operating torque, which still has to be measured; whether missed steps are a real risk with the cable load; holding current and heat.',
                '**Validation needed:** measure the adjuster torque, then bench test step accuracy through the cable.',
              ],
            },
          ],
        },
        {
          type: 'expandable',
          summary: 'Retaining the existing Tilton cable',
          meta: 'Decision 03',
          blocks: [
            {
              type: 'paragraph',
              text: '**Objective:** add motorized adjustment while changing as little of the proven brake hardware as possible.',
            },
            {
              type: 'list',
              items: [
                '**Why keep it:** it already works with the balance bar, and because the cable is flexible the motor can go wherever there’s room instead of right at the pedal box.',
                '**Torsional compliance:** the cable twists a little before the far end starts to move, so motor rotation and bar movement won’t match exactly.',
                '**Backlash:** reversing direction takes up slack before anything moves.',
                '**Positioning uncertainty:** both effects mean counting motor steps doesn’t tell me exactly where the bar is (see Position Feedback below).',
                '**Failure modes:** a broken cable or a slipping end fitting loses remote adjustment, but the bar stays where it was and braking is unaffected.',
                '**Validation needed:** measure twist and backlash across the range, in both directions.',
              ],
            },
          ],
        },
        {
          type: 'expandable',
          summary: 'Custom embedded controller',
          meta: 'Decision 04',
          blocks: [
            {
              type: 'paragraph',
              text: '**Objective:** a controller that can handle button input, motor control, limits and fault handling, and that can grow with the project.',
            },
            {
              type: 'paragraph',
              text: 'I’ve preliminarily selected the STM32G0B1CBT6 microcontroller and the DRV8825 driver, which splits the job in two. The microcontroller handles the high-level logic: reading buttons, tracking position, enforcing limits and reacting to faults. The driver handles motor winding current regulation, the fast, power-handling part that firmware shouldn’t have to do.',
            },
            {
              type: 'list',
              items: [
                '**Development flexibility:** the behaviour lives in firmware, so I can change it without changing the hardware.',
                '**Electrical integration:** one board for control and drive, designed around this system’s signals.',
                '**Component count:** 22 parts in the current revision; every part is one more thing to place, source and verify.',
                '**Thermal management:** the driver dissipates heat while holding the motor, which will need checking in the layout.',
                '**PCB complexity:** a custom board means layout, fabrication and bring-up, all still ahead.',
                '**Validation needed:** electrical rule check, layout review, bring-up, and a thermal check at holding current.',
              ],
            },
          ],
        },
        {
          type: 'expandable',
          summary: 'Position feedback strategy',
          meta: 'Decision 05',
          blocks: [
            {
              type: 'paragraph',
              text: '**Objective:** know the actual balance-bar position, not just what the controller asked for. The further from the motor I measure, the more failure modes I can catch, but the harder the sensor is to package.',
            },
            {
              type: 'table',
              columns: ['Where I measure', 'What it can catch', 'What it would miss'],
              rows: [
                ['Open-loop step counting', 'Nothing physical; it’s an estimate of what should have happened.', 'Missed steps, cable twist, backlash, coupler slip, manual changes, position after power loss.'],
                ['Motor shaft encoder', 'Missed steps and a stalled motor.', 'Cable twist, backlash, coupler slip and anything else after the motor.'],
                ['Adjuster output position', 'Everything up to the adjuster, including cable twist and backlash.', 'Problems between the adjuster and the bar itself.'],
                ['Direct balance-bar position', 'The quantity that actually sets the bias.', 'Very little, but it’s the hardest to package next to the pedals.'],
              ],
            },
            {
              type: 'list',
              items: [
                '**Current direction:** still open, and one of the main questions I’m working on (see Position Feedback below).',
                '**Validation needed:** compare the sensor reading with measured bar position on the bench.',
              ],
            },
          ],
        },
        {
          type: 'expandable',
          summary: 'Manual fallback',
          meta: 'Decision 06',
          blocks: [
            {
              type: 'paragraph',
              text: '**Objective:** if the electronics fail, the bias can still be adjusted by hand. These are concepts I’m investigating, not chosen designs.',
            },
            {
              type: 'table',
              columns: ['Concept', 'Upsides', 'Concerns'],
              rows: [
                ['Disengageable mechanical clutch', 'Switch to manual without tools.', 'More parts in a tight space; it must never slip or disengage by itself.'],
                ['Pull-pin dog coupler', 'Simple, positive engagement that’s easy to check by eye.', 'The pin has to be retained so it can’t work loose; it needs to be reachable.'],
                ['Removable motor, refit the manual knob', 'No extra mechanism in normal running.', 'The slowest option; needs time, possibly tools, and somewhere to keep the knob.'],
              ],
            },
            {
              type: 'list',
              items: [
                '**Key risk for all three:** unintended disengagement. Losing the motor connection mid-session must never move the bar.',
                '**Validation needed:** packaging check in CAD, then engagement and vibration testing on the bench.',
              ],
            },
          ],
        },
      ],
    },
    {
      id: 'mechanical-actuation',
      title: 'Mechanical Design and Actuation',
      blocks: [
        {
          type: 'paragraph',
          text: 'Mechanically, the motor replaces the hand on the adjuster. It has to turn the cable against the adjuster’s operating torque over the full range of travel, and fit in a pedal box that’s already full of pedals, master cylinders and the driver’s feet. Actuator selection is framed by a simple sizing relation, with every term still to be measured or specified:',
        },
        {
          type: 'equation',
          label: 'Eq. 4',
          expression: 'τ_{actuator} ≥ SF · ( τ_{adjuster} + τ_{cable} )',
          caption:
            'Available actuator torque must exceed the adjuster operating torque plus cable losses, with a safety factor SF. Values to be determined.',
        },
        {
          type: 'list',
          items: [
            'Measure the adjuster’s operating torque and how far the bar moves per turn.',
            'Estimate cable losses along the routing the motor would need.',
            'Find a mounting location for the motor and a cable route that clears pedal travel.',
            'Design the coupling between the motor and the cable end, together with the manual fallback (Decision 06).',
          ],
        },
        {
          type: 'callout',
          tone: 'note',
          text: 'Mechanical CAD hasn’t started yet. It comes once the torque, travel and packaging requirements are pinned down.',
        },
      ],
    },
    {
      id: 'position-feedback',
      title: 'Position Feedback and Control Strategy',
      blocks: [
        { type: 'question', text: 'How do I know the balance bar actually moved?' },
        {
          type: 'paragraph',
          text: 'When the controller sends steps, all it really knows is what it asked for. The balance bar sits at the far end of a motor, a coupler and a flexible cable, and several things can make the commanded position and the real one disagree:',
        },
        {
          type: 'list',
          items: [
            '**Missed steps:** if the load is more than the motor can deliver, it skips steps and the controller doesn’t notice.',
            '**Cable torsion:** the cable twists before the far end moves.',
            '**Backlash:** slack is taken up every time the direction reverses.',
            '**Coupler slip:** the connection between motor and cable could slip.',
            '**Manual intervention:** someone turns the adjuster by hand, e.g. using the fallback.',
            '**Power loss:** a step count kept in memory is gone after a restart.',
          ],
        },
        {
          type: 'paragraph',
          text: 'That’s why I’m investigating closed-loop position verification: measure the mechanical position, compare it with the target, and act on the difference. The loop below is what I’m working towards. None of it is implemented yet.',
        },
        {
          type: 'diagram',
          visual: 'brake-bias-control-loop',
          caption: 'Proposed control loop. The position measurement closes the loop around the whole mechanism, not just the motor. Planned, not implemented.',
        },
        { type: 'subheading', text: 'Planned firmware and safety functions' },
        {
          type: 'table',
          caption: 'All planned. No firmware has been written yet.',
          columns: ['Function', 'Purpose'],
          rows: [
            ['Button debouncing', 'One press counts as one request.'],
            ['Incremental movement', 'Each press moves the bar a small, fixed amount.'],
            ['Position calibration', 'Establish a known reference position.'],
            ['Adjustment limits', 'Never drive the bar past the ends of its range.'],
            ['Motor fault detection', 'React when the driver reports a fault (MOTOR_FAULT_N).'],
            ['Position plausibility monitoring', 'Flag when measured and expected positions disagree.'],
            ['Unintended movement prevention', 'The motor only moves on a valid driver request.'],
            ['Adjustment inhibition during braking', 'Don’t move the bar while the brake pedal is pressed.'],
            ['Power-loss behaviour', 'The bar stays where it is, and position is re-established on restart.'],
          ],
        },
      ],
    },
    {
      id: 'system-requirements',
      title: 'System Requirements',
      blocks: [
        {
          type: 'paragraph',
          text: 'The requirements below are derived from the project brief and the Formula SAE rules. They are development objectives; quantitative targets will be defined as the research and design work progresses.',
        },
        {
          type: 'table',
          caption: 'Requirements matrix (qualitative). Quantitative targets will be set as the design develops.',
          columns: ['ID', 'Requirement', 'Source', 'Verification (planned)'],
          rows: [
            ['R-01', 'Adjust front/rear bias by driving the existing Tilton cable adjuster', 'Project brief', 'Bench test'],
            ['R-02', 'Package within the existing pedal box without interfering with pedal travel', 'Project brief', 'CAD clearance check'],
            ['R-03', 'Provide position feedback of the adjuster setting', 'Project brief', 'Bench test'],
            ['R-04', 'Leave the mechanical, driver-actuated hydraulic braking path unchanged', 'FSAE rules', 'Design review'],
            ['R-05', 'Define safe system behaviour on electrical power loss', 'Project brief', 'Fault-injection test'],
            ['R-06', 'Integrate mechanical, electrical and firmware subsystems', 'Project brief', 'Integration review'],
            ['R-07', 'Let the driver adjust bias from buttons on the steering wheel', 'System concept', 'Bench test, driver review'],
          ],
        },
      ],
    },
    {
      id: 'design-constraints',
      title: 'Design Constraints',
      blocks: [
        {
          type: 'table',
          columns: ['Constraint', 'Description', 'Design implication'],
          rows: [
            ['Packaging', 'Must fit within the existing pedal-box envelope.', 'Actuator size, mounting and cable routing must clear pedal sweep and the driver’s feet.'],
            ['Interface', 'Works through the existing Tilton cable adjuster.', 'No direct manipulation of the balance bar; actuator output must match the adjuster input.'],
            ['Mechanical fail-safe', 'Braking must remain fully functional regardless of actuator state.', 'Actuator failure modes cannot affect the hydraulic path.'],
            ['Electrical', 'Power supply, wiring and behaviour on power loss.', 'Defined fault response; known bias position after a power cycle.'],
            ['Regulatory', 'Must comply with Formula SAE braking rules.', 'Brake-by-wire is not permitted; the system may only adjust the split.'],
          ],
        },
      ],
    },
    {
      id: 'braking-configurations',
      title: 'Braking Configuration Research',
      blocks: [
        {
          type: 'paragraph',
          text: 'Alongside the design, I compared the braking architectures used in Formula SAE and their effect on hydraulic complexity, force distribution and how adjustable bias can be.',
        },
        {
          type: 'table',
          caption: 'Qualitative comparison — research in progress.',
          columns: ['Configuration', 'Principle', 'Bias adjustment', 'Hydraulic complexity'],
          rows: [
            ['Dual master cylinder + balance bar', 'One master cylinder per circuit (front / rear) linked by a balance bar.', 'Balance-bar pivot position (current baseline).', 'Lower'],
            ['Four master cylinders', 'Additional master cylinders to split circuits further.', 'Depends on linkage arrangement — under investigation.', 'Higher'],
            ['Independent-wheel braking concepts', 'Brake force controlled per wheel.', 'Per-wheel; regulatory feasibility to be confirmed.', 'Highest'],
          ],
        },
        {
          type: 'list',
          items: [
            '**Tire traction utilisation** — how bias determines which axle reaches its friction limit first as deceleration increases.',
            '**Wheel-lockup behaviour** — front lockup costs steering control; rear lockup removes the rear axle’s lateral grip.',
            '**Yaw stability** — rear-biased braking tends to destabilise the car under braking, especially combined with cornering.',
            '**Force distribution** — how load transfer (Eq. 1) shifts the ideal bias (Eq. 2) with deceleration.',
          ],
        },
      ],
    },
    {
      id: 'safety-regulatory',
      title: 'Safety and Regulatory Considerations',
      blocks: [
        {
          type: 'paragraph',
          text: 'The Formula SAE rules require a hydraulic braking system acting on all four wheels, operated by a single control, with two independent hydraulic circuits — and they prohibit brake-by-wire. An electromechanical adjuster is therefore limited to changing the split of a driver-generated force; it can never be in the force path.',
        },
        {
          type: 'callout',
          tone: 'caution',
          text: 'Rule interpretations here are summaries, and compliance hasn’t been confirmed. Every design decision will be checked against the exact wording of the competition-year FSAE rulebook.',
        },
        {
          type: 'table',
          caption: 'Failure scenarios under evaluation. Responses are design intent and will be validated.',
          columns: ['Scenario', 'Concern', 'Design intent'],
          rows: [
            ['Electrical power loss', 'Actuator stops at an arbitrary position.', 'Braking unaffected; bias remains at its last mechanical setting.'],
            ['Actuator or controller fault', 'Unintended bias change while braking.', 'Bound the adjustment range and rate; detect and stop on fault.'],
            ['Feedback sensor fault', 'Reported bias does not match actual bias.', 'Detect implausible readings; report to driver.'],
            ['Cable or mechanical failure', 'Loss of remote adjustment.', 'Balance bar keeps its current setting; car remains drivable.'],
          ],
        },
      ],
    },
    {
      id: 'simulation-integration',
      title: 'Vehicle Dynamics Simulation',
      blocks: [
        {
          type: 'paragraph',
          text: 'My Python vehicle dynamics simulator models how lateral force demand reduces the longitudinal force a tire can deliver. That relationship is directly relevant to bias: under braking, each axle’s available longitudinal force depends on its normal load and on how much lateral grip it is already using.',
        },
        {
          type: 'list',
          items: [
            'Estimate how the ideal bias range shifts with deceleration level and CG parameters.',
            'Study combined braking and cornering, where the available longitudinal force is reduced.',
            'Use the results to inform the required adjustment range of the system.',
          ],
        },
        {
          type: 'figure',
          media: {
            src: 'images/simulator/brake-bias-study.png',
            alt: 'Three plots from the simulator: ideal front braking percentage rising with deceleration, maximum deceleration peaking near 70% front bias, and front and rear axle utilization at a fixed 60% front bias.',
            caption: 'From the simulator’s straight-line brake-bias study (illustrative car parameters, not the Western Formula Racing car): the ideal front share rises with deceleration, so a fixed bias is ideal at only one deceleration, which is the case for an adjustable system.',
            width: 2400,
            height: 768,
            aspect: '2400/768',
          },
        },
        {
          type: 'related',
          slug: 'vehicle-dynamics-simulator',
          text: 'See the simulator case study for the models and architecture.',
        },
      ],
    },
    {
      id: 'progress',
      title: 'Development Progress and Next Steps',
      blocks: [
        { type: 'subheading', text: 'Done so far' },
        {
          type: 'milestones',
          items: [
            { label: 'Initial brake-bias research', state: 'complete' },
            { label: 'Alternative braking architecture investigation', state: 'complete' },
            { label: 'Preliminary system architecture', state: 'complete' },
            { label: 'Preliminary microcontroller selection', state: 'complete' },
            { label: 'Preliminary stepper driver selection', state: 'complete' },
            { label: 'Initial microcontroller schematic', state: 'complete' },
            { label: 'Initial stepper driver schematic', state: 'complete' },
            { label: 'Motor connector integration', state: 'complete' },
            { label: 'Multi-sheet schematic organisation', state: 'complete' },
          ],
        },
        { type: 'subheading', text: 'Working on now' },
        {
          type: 'milestones',
          items: [
            { label: 'Electrical schematic verification', state: 'in-progress' },
            { label: 'Component footprint assignment', state: 'in-progress' },
            { label: 'Electrical rule checking', state: 'in-progress' },
            { label: 'Motor sizing and torque requirements', state: 'in-progress' },
            { label: 'Mechanical packaging investigation', state: 'in-progress' },
            { label: 'Position feedback investigation', state: 'in-progress' },
            { label: 'Regulatory review', state: 'in-progress' },
            { label: 'Failure-mode investigation', state: 'in-progress' },
          ],
        },
        { type: 'subheading', text: 'Planned' },
        {
          type: 'milestones',
          items: [
            { label: 'Power supply circuit design', state: 'planned' },
            { label: 'Steering-wheel input circuitry', state: 'planned' },
            { label: 'Position sensor integration', state: 'planned' },
            { label: 'Final actuator selection', state: 'planned' },
            { label: 'Mechanical CAD development', state: 'planned' },
            { label: 'PCB layout and routing', state: 'planned' },
            { label: 'Embedded firmware development', state: 'planned' },
            { label: 'PCB fabrication and assembly', state: 'planned' },
            { label: 'Hardware bring-up', state: 'planned' },
            { label: 'Bench testing', state: 'planned' },
            { label: 'Position calibration', state: 'planned' },
            { label: 'Fault injection testing', state: 'planned' },
            { label: 'Mechanical integration', state: 'planned' },
            { label: 'System validation', state: 'planned' },
          ],
        },
      ],
    },
  ],
};

/* -------------------------------------------------------------------------- */
/* P-02 · Vehicle Dynamics & Lap-Time Simulator                               */
/* -------------------------------------------------------------------------- */

/** A simulator figure, shown at its exact pixel ratio so the plot is never cropped. */
const plot = (file: string, width: number, height: number, alt: string, caption: string): Media => ({
  src: `images/simulator/${file}`,
  alt,
  caption,
  width,
  height,
  aspect: `${width}/${height}`,
});

const simulator: Project = {
  slug: 'vehicle-dynamics-simulator',
  index: 'P-02',
  title: 'Vehicle Dynamics & Lap-Time Simulator',
  category: 'Computational Modeling · Software',
  summary:
    'A Python simulator that drives a car around a track (even real ones like Monza) to compare braking setups: fixed bias, passive valves, and braking each wheel on its own.',
  status: {
    label: 'Developed',
    tone: 'complete',
    note: 'Source code is public on GitHub.',
  },
  role: 'Independent project — sole developer',
  timeline: 'Independent',
  tags: ['Python', 'NumPy', 'Matplotlib', 'Vehicle dynamics', 'Lap-time simulation', 'Brake systems', 'Unit testing'],
  cover: {
    kind: 'image',
    media: {
      src: 'images/simulator/app-overview.jpg',
      alt: 'Screenshot of the simulator’s browser app: input panel on the left, the Monza track map and a top view of the car with tire-force arrows on the right.',
      width: 1200,
      height: 750,
      aspect: '1200/750',
    },
  },
  repoUrl: 'https://github.com/onursoran/vehicle-laptime-simulator',
  stats: [
    { value: '100+', label: 'Automated tests' },
    { value: '6', label: 'Braking systems compared' },
    { value: '3', label: 'Real circuits' },
  ],
  contributionSummary:
    'Designed and implemented the simulator independently — vehicle and tire models, equilibrium and lap-time solvers, braking-system models, a local browser app, plots and a test suite of over 100 tests.',
  contributions: [
    'Designed and implemented the simulator independently in Python (about 3,200 lines plus tests).',
    'Built a four-wheel vehicle model with longitudinal and lateral load transfer, aerodynamic downforce and combined tire-grip limits.',
    'Wrote a quasi-steady equilibrium solver that balances forces and yaw moment at every point on the lap.',
    'Implemented a closed-lap speed-profile solver for synthetic tracks and real circuit layouts (Monza, Montreal, Barcelona-Catalunya).',
    'Modeled and compared six braking systems, including passive hydraulic valves and limited independent wheel braking.',
    'Built a local browser app to run comparisons and play back laps, and a suite of over 100 automated tests including analytical checks.',
  ],
  sections: [
    {
      id: 'problem-motivation',
      title: 'Problem and Motivation',
      blocks: [
        {
          type: 'paragraph',
          text: 'A tire produces cornering force and braking force from the same contact patch, and the total is limited by friction. So the way braking force is shared between the four wheels matters most where a car is braking and turning at the same time. The question this simulator investigates: **over a full lap, how much does the braking strategy actually change lap time — and what does each strategy cost in steering and stability?**',
        },
        {
          type: 'paragraph',
          text: 'It started as a study of the friction circle and brake bias in a straight line, and grew into a lap-time tool that compares conventional front/rear braking with passive valves and limited independent wheel braking. It supports my work on the Western Formula Racing brake-bias project.',
        },
      ],
    },
    {
      id: 'capabilities',
      title: 'What It Does',
      blocks: [
        {
          type: 'list',
          items: [
            '**Tracks** — synthetic oval, technical loop, figure-eight and circle, plus approximate 2020 layouts of **Monza, Montreal and Barcelona-Catalunya** from the open TUM racetrack database, smoothed with a periodic cubic spline.',
            '**Vehicle** — four-wheel load transfer, speed-dependent downforce, rear-wheel-drive force and power limits, steering and sideslip limits, and a check that the car body stays within the road corridor.',
            '**Braking systems** — conventional two-master-cylinder braking, fixed passive valves on one wheel or one side, limited independent left/right assistance, and an experimental inside-rear “fiddle brake”.',
            '**Car profiles** — an illustrative Formula Student car, plus a profile built from my team’s car data (kept private, so the public code only includes the illustrative car).',
            '**Outputs** — lap time, speed profile, steering demand, braking zones (light, medium, hard), CSV/JSON exports and plots, through either the command line or a local browser app.',
          ],
        },
      ],
    },
    {
      id: 'app',
      title: 'The App',
      blocks: [
        {
          type: 'paragraph',
          text: 'I also built a small browser app on top of the simulator, so I can pick a track and car settings, run a comparison and play the lap back without touching the command line. It runs on my own computer, and these screenshots are from a real run on Monza with all six braking systems.',
        },
        {
          type: 'figure',
          media: {
            src: 'images/simulator/app-overview.jpg',
            alt: 'The simulator app: comparison inputs on the left; on the right the predicted lap time, the Monza track with braking zones marked, and a top view of the car with arrows for each tire’s force.',
            caption: 'The app after a Monza run: inputs on the left, the lap time, braking zones on the track, and live tire forces on the car.',
            width: 1200,
            height: 750,
            aspect: '1200/750',
          },
        },
        {
          type: 'gallery',
          items: [
            {
              src: 'images/simulator/app-results.jpg',
              alt: 'Results panel: lap time 236.909 s, the Monza track map, a car diagram with force arrows, a playback slider and a table of load, force and grip used at each wheel.',
              caption: 'Scrubbing through the lap: wheel loads, forces and grip used at a braking zone.',
              width: 878,
              height: 935,
              aspect: '878/935',
            },
            {
              src: 'images/simulator/app-comparison.jpg',
              alt: 'Comparison panel: a table of lap times for six braking systems and a speed trace for the whole lap.',
              caption: 'All six braking systems on the same lap, with the speed trace underneath.',
              width: 878,
              height: 520,
              aspect: '878/520',
            },
          ],
        },
      ],
    },
    {
      id: 'mathematical-models',
      title: 'Vehicle and Tire Models',
      blocks: [
        {
          type: 'paragraph',
          text: 'Each tire’s lateral force rises linearly with slip angle and saturates at the friction limit. When a wheel is braking, the lateral force it can still produce is capped by the friction circle:',
        },
        {
          type: 'equation',
          label: 'Eq. 1 — Lateral capacity under braking',
          expression: '| F_{y} | ≤ √( ( μ · F_{z} )^{2} − F_{x}^{2} )',
          caption: 'F_x — longitudinal (braking) force, F_z — normal load, μ — friction coefficient.',
        },
        {
          type: 'paragraph',
          text: 'Normal loads come from four-wheel longitudinal and lateral load transfer. In a straight line the axle loads are:',
        },
        {
          type: 'equation',
          label: 'Eq. 2 — Axle normal loads under braking',
          expression: 'F_{z,front} = m·g·b/L + m·d·h/L,     F_{z,rear} = m·g·a/L − m·d·h/L',
          caption: 'd — deceleration, h — CG height, a / b — CG to front / rear axle, L — wheelbase.',
        },
        {
          type: 'paragraph',
          text: 'At every point on the lap, a solver adjusts brake or drive actuation, steering angle and sideslip until the forces and yaw moment balance:',
        },
        {
          type: 'equation',
          label: 'Eq. 3 — Force and yaw equilibrium',
          expression: 'Σ F_{x} = m·a_{x},     Σ F_{y} = m·a_{y},     Σ ( x·F_{y} − y·F_{x} ) = I_{z}·ṙ',
          caption: 'Summed over all four tires in body coordinates; I_z — yaw inertia, ṙ — yaw acceleration.',
        },
        {
          type: 'paragraph',
          text: 'This matters for braking strategies: any yaw moment from braking one wheel harder than the other must be balanced by the tires’ lateral forces and steering. It is not counted as a free gain.',
        },
        { type: 'demo', demo: 'friction-circle' },
        {
          type: 'code',
          language: 'python',
          caption: 'Excerpt from tire_model.py: scaling a requested force back onto the friction circle.',
          code: `def apply_friction_circle(req_longitudinal_force_n, req_lateral_force_n, maximum_tire_force_n):
    combined_force_magnitude_n = math.hypot(req_lateral_force_n, req_longitudinal_force_n)
    if combined_force_magnitude_n <= maximum_tire_force_n:
        return req_longitudinal_force_n, req_lateral_force_n

    scale_factor = maximum_tire_force_n / combined_force_magnitude_n

    actual_longitudinal_force_n = (req_longitudinal_force_n * scale_factor)
    actual_lateral_force_n = (req_lateral_force_n * scale_factor)

    return actual_longitudinal_force_n, actual_lateral_force_n`,
        },
      ],
    },
    {
      id: 'lap-time-solver',
      title: 'Lap-Time Solver',
      blocks: [
        {
          type: 'pipeline',
          steps: [
            { title: 'Track geometry', description: 'Spline centerline, curvature and its rate of change, road width.' },
            { title: 'Corner speed limits', description: 'Highest speed with a feasible equilibrium at each point.' },
            { title: 'Braking pass', description: 'Backward pass: the latest braking each corner allows.' },
            { title: 'Acceleration pass', description: 'Forward pass: drive force, power and grip limits.' },
            { title: 'Closed-lap check', description: 'Every segment re-checked at start, midpoint and end.' },
            { title: 'Analysis', description: 'Lap time, braking zones, steering demand, plots and exports.' },
          ],
        },
        {
          type: 'equation',
          label: 'Eq. 4 — Segment acceleration and time',
          expression: 'a = ( V_{end}^{2} − V_{start}^{2} ) / ( 2·Δs ),     Δt = 2·Δs / ( V_{start} + V_{end} ),     T_{lap} = Σ Δt',
          caption: 'A lap time is returned only if the whole closed profile, including the start/finish seam, passes the equilibrium checks.',
        },
      ],
    },
    {
      id: 'results-visualization',
      title: 'Results',
      blocks: [
        {
          type: 'paragraph',
          text: 'Monza with the illustrative Formula Student car (fixed driving line, 12 m road). The six braking systems produce nearly identical laps; the differences come only from the braking zones.',
        },
        {
          type: 'table',
          caption: 'Monza (2020 layout), illustrative car, 60% front braking preference. Regenerated from the current code.',
          columns: ['Braking system', 'Lap time', 'vs conventional'],
          rows: [
            ['Independent 50% assistance', '236.818 s', '−0.091 s'],
            ['Conventional front/rear', '236.909 s', '—'],
            ['Rear-left valve', '236.926 s', '+0.017 s'],
            ['Rear-right valve', '236.938 s', '+0.029 s'],
            ['Fixed-left valves', '237.033 s', '+0.124 s'],
            ['Fixed-right valves', '237.052 s', '+0.143 s'],
          ],
        },
        {
          type: 'callout',
          tone: 'caution',
          title: 'How to read these numbers',
          text: 'These are comparative research estimates from a quasi-steady model with assumed tire and brake parameters, not predicted real lap times. Differences of a tenth of a second over a 237-second lap can be smaller than the uncertainty from tire, hardware and driver assumptions.',
        },
        {
          type: 'figure',
          media: plot('monza-lap-comparison.png', 2080, 1280, 'Four plots for Monza: the track map, speed profiles of the six braking systems, cumulative time difference against conventional braking, and steering demand along the lap.', 'Monza lap comparison: track, speed profile, time difference against conventional braking, and steering demand.'),
        },
        {
          type: 'figure',
          media: plot('monza-braking-zones.png', 2080, 800, 'Monza track map colored by braking intensity, next to a plot of deceleration along the lap for each braking system.', 'Braking zones at Monza, classified as light (below 0.3 g), medium or hard (0.7 g and above).'),
        },
      ],
    },
    {
      id: 'braking-studies',
      title: 'Braking Studies',
      blocks: [
        {
          type: 'paragraph',
          text: 'Before the lap model, two focused studies looked at single operating points. The straight-line study finds the front braking fraction that uses both axles’ grip equally; the four-wheel study shows how much braking is available while cornering under different allocation strategies.',
        },
        {
          type: 'figure',
          media: plot('brake-bias-study.png', 2400, 768, 'Three plots: ideal front braking percentage rising with deceleration, maximum deceleration peaking near 70% front bias, and front and rear axle utilization at a fixed 60% front bias.', 'Straight-line brake bias: the ideal front share rises with deceleration, so a fixed bias is ideal at only one deceleration.'),
        },
        {
          type: 'figure',
          media: plot('four-wheel-study.png', 2560, 880, 'Three plots: highest feasible braking deceleration against lateral acceleration for four strategies, wheel normal loads in a left turn, and the achievable yaw-moment range.', 'Braking while cornering: available deceleration falls as lateral demand rises; independent wheel braking adds capacity but also yaw moment that must be controlled.'),
        },
      ],
    },
    {
      id: 'verification',
      title: 'Verification',
      blocks: [
        {
          type: 'list',
          items: [
            '**Over 100 automated tests**, all passing: an analytical constant-radius circle lap, force and yaw closure, load conservation, and acceleration, braking and closed-lap constraints.',
            '**Consistency checks**: zero assistance reproduces the conventional baseline exactly, and mirrored tracks with swapped valves give matching results.',
            '**Result audit**: a validation script re-checks exported laps against the current source fingerprint and declared limits.',
            '**Mesh refinement**: tracks re-run at 2 m, 1 m and 0.5 m spacing to check numerical sensitivity.',
          ],
        },
      ],
    },
    {
      id: 'brake-bias-relationship',
      title: 'Relationship to Brake-Bias Design',
      blocks: [
        {
          type: 'paragraph',
          text: 'The straight-line study shows why a fixed bias can only be ideal at one deceleration, and the lap model shows how small, and how track-dependent, the gains from smarter brake allocation can be. Both feed directly into the requirements for an adjustable brake-bias system.',
        },
        {
          type: 'related',
          slug: 'electromechanical-brake-bias',
          text: 'See how this feeds into the electromechanical brake-bias project.',
        },
      ],
    },
    {
      id: 'limitations',
      title: 'Limitations and Future Improvements',
      blocks: [
        { type: 'paragraph', text: '**Limitations of the current model**' },
        {
          type: 'list',
          items: [
            'Quasi-steady: each point is a balanced operating state, so transient roll, sideslip and yaw are not integrated over the lap.',
            'Linear, saturating tire model with no load sensitivity; it can hold a saturated force but does not simulate a locked wheel.',
            'Fixed driving line on a flat track (no elevation or banking), not an optimized racing line.',
            'Brake hydraulics are idealized: no compliance, hysteresis, delay or temperature effects.',
            'Not validated against measured car or tire data.',
          ],
        },
        { type: 'paragraph', text: '**Candidate improvements**' },
        {
          type: 'list',
          items: [
            'Transient simulation by integrating the yaw and sideslip states through the lap.',
            'Nonlinear tire model with load sensitivity, fitted to tire data.',
            'Racing-line optimization instead of a fixed centerline.',
            'Validation against data logged on the Western Formula Racing car.',
          ],
        },
      ],
    },
    {
      id: 'repository',
      title: 'GitHub Repository',
      blocks: [
        {
          type: 'links',
          items: [
            {
              label: 'Source code on GitHub',
              href: 'https://github.com/onursoran/vehicle-laptime-simulator',
              description: 'Public version with the illustrative car profile; team-specific car data is kept private.',
            },
          ],
        },
      ],
    },
  ],
};

/* -------------------------------------------------------------------------- */
/* P-03 · Soran Racing                                                         */
/* -------------------------------------------------------------------------- */

const soranRacing: Project = {
  slug: 'soran-racing',
  index: 'P-03',
  title: 'Soran Racing',
  category: 'Motorsport · Leadership',
  summary:
    'The kart racing team I started and run. We race in Canadian regional and national championships, and I handle the team, the sponsors and the race-weekend planning.',
  status: { label: 'Active', tone: 'ongoing' },
  role: 'Founder & Team Principal',
  context: 'Canadian regional and national karting championships',
  tags: ['Team leadership', 'Sponsorship', 'Race operations', 'Performance review', 'Karting'],
  cover: {
    kind: 'image',
    media: {
      src: 'images/soran-racing/team-01.jpg',
      alt: 'The Soran Racing team kneeling in front of their karts in the paddock.',
      width: 940,
      height: 627,
      aspect: '3/2',
    },
  },
  stats: [
    { value: '5', label: 'Drivers' },
    { value: '$15,000+', label: 'Sponsorship secured' },
    { value: '9', label: 'Podium finishes' },
  ],
  contributionSummary:
    'Founded the team, secured over $15,000 in sponsorship, and coordinate race operations and collaborative performance reviews.',
  contributions: [
    'Founded Soran Racing and manage a team of 5 drivers and 11 total members.',
    'Secured over $15,000 in sponsorship funding.',
    'Coordinate race operations across championship events.',
    'Lead collaborative performance reviews with drivers and team members.',
    'Contributed to 9 podium finishes.',
  ],
  sections: [
    {
      id: 'overview',
      title: 'Overview',
      blocks: [
        {
          type: 'paragraph',
          text: 'Soran Racing is a competitive kart racing team I founded and lead as Team Principal; Stanley Houtorski joined as co-founder. The team competes in Canadian regional and national karting championships, and my role covers the organisation behind the drivers: building the team, funding it, and making sure it operates well on race weekends.',
        },
        {
          type: 'links',
          items: [
            {
              label: 'Soran Racing on Instagram',
              href: 'https://www.instagram.com/soranracing/',
              description: 'Race-weekend photos and team updates.',
            },
          ],
        },
      ],
    },
    {
      id: 'team',
      title: 'Team at a Glance',
      blocks: [
        {
          type: 'stats',
          items: [
            { value: '5', label: 'Drivers' },
            { value: '11', label: 'Team members' },
            { value: '$15,000+', label: 'Sponsorship secured' },
            { value: '9', label: 'Podium finishes' },
          ],
        },
      ],
    },
    {
      id: 'championships',
      title: 'Championships',
      blocks: [
        {
          type: 'list',
          items: ['TRAK', 'KartStars Canada', 'Ontario Interclub Challenge', 'Cup Karts North America'],
        },
        {
          type: 'table',
          caption: 'Selected results.',
          columns: ['Event', 'Championship', 'Driver', 'Result'],
          rows: [['2025 Race 8', 'TRAK', 'Stefano Rea', 'P2']],
        },
      ],
    },
    {
      id: 'leadership',
      title: 'Leadership and Operations',
      blocks: [
        {
          type: 'list',
          items: [
            '**Team building** — founded the team and manage 5 drivers within an 11-person organisation.',
            '**Sponsorship** — secured more than $15,000 in sponsorship funding to support the racing program.',
            '**Race operations** — coordinate the team’s operations at championship events.',
            '**Performance reviews** — run collaborative reviews with drivers and team members to identify where performance can improve.',
          ],
        },
      ],
    },
    {
      id: 'connection-to-engineering',
      title: 'Connection to Engineering',
      blocks: [
        {
          type: 'paragraph',
          text: 'Soran Racing is where my interest in vehicle performance became an interest in engineering. Reviewing performance with drivers kept raising questions about grip, braking and balance — the same questions I now study through my vehicle dynamics simulator and the Western Formula Racing brake-bias project.',
        },
        {
          type: 'related',
          slug: 'vehicle-dynamics-simulator',
          text: 'Explore the vehicle dynamics simulator.',
        },
      ],
    },
    {
      id: 'sponsorship',
      title: 'Sponsorship Proposal',
      blocks: [
        {
          type: 'paragraph',
          text: 'The team approaches sponsors with a season proposal that sets out what partners receive: tiered **Bronze, Gold and Platinum** packages, social-media and on-track exposure, and planned logo placements on the drivers’ race suits. Selected pages from the 2025 proposal:',
        },
        {
          type: 'gallery',
          items: [
            proposalPage('sponsorship-cover', 'Cover of the Soran Racing 2025 sponsorship proposal, with two team karts on track.', 'Cover'),
            proposalPage('sponsorship-packages', 'Package options page comparing Platinum, Gold and Bronze sponsorship tiers: logo size, digital media, banner, gear, paddock access and uniform placement.', 'Package options'),
            proposalPage('sponsorship-logo-locations', 'Race-suit diagrams from the front, side and back showing where Gold and Platinum sponsor logos are placed.', 'Logo locations on race suits'),
          ],
        },
        {
          type: 'callout',
          tone: 'note',
          text: 'The 2025 proposal lists four drivers. The team has since added a fifth driver for the current season.',
        },
      ],
    },
    {
      id: 'gallery',
      title: 'Gallery',
      blocks: [
        {
          type: 'gallery',
          items: [
            {
              src: 'images/soran-racing/team-01.jpg',
              alt: 'Five Soran Racing team members kneeling on the grass in front of their karts in the paddock.',
              caption: 'The Soran Racing team in the paddock',
              width: 940,
              height: 627,
              aspect: '3/2',
            },
            photo('karting-04', 'Onur Kaan Soran in kart number 301 cornering, with another kart and the paddock buildings in the background.', 'Onur Kaan Soran · #301'),
            photo('karting-01', 'Nicolas Hulley in kart number 399 cornering in front of a red-and-black tyre wall, with another kart close behind.', 'Nicolas Hulley · #399'),
            photo('karting-02', 'Stanley Houtorski in kart number 343 turning into a corner past red-and-white kerbs.', 'Stanley Houtorski · #343'),
            photo('karting-03', 'Stefano Rea in kart number 255, racing wheel to wheel with another kart through a corner.', 'Stefano Rea · #255'),
            {
              src: 'images/soran-racing/results-01.jpg',
              alt: 'Stefano Rea smiling on the podium holding a trophy after finishing second.',
              caption: 'Stefano Rea · P2, 2025 TRAK Race 8',
              width: 544,
              height: 363,
              aspect: '3/2',
            },
          ],
        },
      ],
    },
    {
      id: 'instagram',
      title: 'On Instagram',
      blocks: [{ type: 'instagram', postId: 'DWUJhZKlbcV', caption: 'Soran Racing’s 2026 driver lineup announcement.' }],
    },
  ],
};

export const projects: Project[] = [brakeBias, simulator, soranRacing];

export function getProject(slug: string | undefined): Project | undefined {
  return projects.find((p) => p.slug === slug);
}
