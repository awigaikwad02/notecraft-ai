import type { Notes } from '../lib/types'

/**
 * Precomputed notes for the two sample upload files in public/samples.
 * They are written in advance from the text of those files, so clicking a
 * sample shows a polished result instantly, with no API or live model involved.
 * Visitors' own uploads still go through the in-browser organizer.
 */

export interface SampleFile {
  id: string
  label: string
  fileName: string
  path: string
  type: string
  kind: 'pdf' | 'image'
  pages: number
  notes: Notes
}

const waterCycle: Notes = {
  id: 'sample-water-cycle',
  title: 'The Water Cycle',
  subtitle: 'Study notes for the sample textbook PDF (Chapter 3)',
  overview:
    'The water cycle is the continuous movement of water between the oceans, the atmosphere and the land, driven by energy from the Sun and by gravity. Water evaporates and transpires, condenses into clouds, falls as precipitation, and is then collected, stored underground or carried away as runoff. Understanding the cycle matters because it controls fresh-water supply, shapes weather and climate, and moves heat around the planet.',
  readMinutes: 7,
  keyConcepts: [
    { term: 'Evapotranspiration', explanation: 'Evaporation from surfaces plus transpiration from plants: the two ways water vapor enters the air.' },
    { term: 'Dew point', explanation: 'The temperature at which rising, cooling air can no longer hold its water vapor, so condensation begins.' },
    { term: 'Condensation nuclei', explanation: 'Tiny particles of dust or salt that water vapor condenses onto to form cloud droplets.' },
    { term: 'Infiltration', explanation: 'Water soaking from the surface into the soil, which can recharge groundwater.' },
    { term: 'Surface runoff', explanation: 'Water flowing over land into streams and rivers when the ground cannot absorb it fast enough.' },
    { term: 'Closed system', explanation: 'The total amount of water on Earth stays almost constant; it only changes state and location.' },
  ],
  sections: [
    {
      id: 'evaporation',
      heading: 'Evaporation and Transpiration',
      simple: 'The Sun heats water so it turns into invisible vapor and rises into the air. Plants also "breathe out" water vapor through their leaves.',
      sourceRef: 'Page 1 · Section 3.1',
      blocks: [
        { type: 'definition', term: 'Evaporation', text: 'The process in which liquid water changes into water vapor when it absorbs heat energy.' },
        { type: 'definition', term: 'Transpiration', text: 'The release of water vapor from the leaves of plants through small pores called **stomata**.' },
        { type: 'p', text: 'Most evaporation happens from the surface of the **oceans**, which cover about **71%** of the Earth. Together, evaporation and transpiration are called **evapotranspiration**.' },
        { type: 'list', items: ['**Higher temperature** gives more energy to escape as vapor', '**Dry air** has more room to absorb moisture', '**Wind** removes moist air from the surface so more water can evaporate'] },
        { type: 'callout', tone: 'example', title: 'The drying puddle', text: 'A puddle dries much faster on a hot, windy afternoon than on a cool, still morning, because all three factors favor evaporation.' },
      ],
    },
    {
      id: 'condensation',
      heading: 'Condensation and Cloud Formation',
      simple: 'When warm, moist air rises it cools down, and the vapor turns back into tiny droplets around specks of dust or salt. Billions of droplets make a cloud.',
      sourceRef: 'Page 1 · Section 3.2',
      blocks: [
        { type: 'definition', term: 'Condensation', text: 'The change of water vapor back into liquid water droplets when air cools.' },
        { type: 'list', ordered: true, items: ['Warm, moist air rises', 'Rising air expands and cools', 'At its **dew point**, vapor condenses onto **condensation nuclei** (dust or salt)', 'Billions of droplets together form a **cloud**'] },
        {
          type: 'table',
          title: 'Three common cloud types',
          headers: ['Cloud', 'How it forms', 'Made of'],
          rows: [
            ['Cumulus', 'Warm air rises quickly on sunny days', 'Water droplets'],
            ['Stratus', 'A large mass of air cools slowly, in flat layers', 'Water droplets'],
            ['Cirrus', 'Forms high in the atmosphere', 'Ice crystals'],
          ],
        },
        { type: 'callout', tone: 'tip', title: 'Remember the cloud names', text: '*Cumulus* = heaped up (puffy), *Stratus* = spread out (layers), *Cirrus* = curl of hair (wispy and high).' },
      ],
    },
    {
      id: 'precipitation',
      heading: 'Precipitation',
      simple: 'Cloud droplets bump into each other and grow. When they get too heavy to float, they fall as rain, snow, sleet or hail.',
      sourceRef: 'Page 2 · Section 3.3',
      blocks: [
        { type: 'definition', term: 'Precipitation', text: 'Any form of water that falls from clouds to the ground, including rain, snow, sleet and hail.' },
        { type: 'p', text: 'Precipitation happens when cloud droplets **collide and grow** until they are too heavy to stay in the air. The **type** of precipitation depends mainly on the **temperature of the air** between the cloud and the ground.' },
        { type: 'formula', label: 'Cause and effect chain', expr: 'collisions → bigger droplets → too heavy → precipitation', note: 'Air temperature on the way down decides rain, snow, sleet or hail.' },
      ],
    },
    {
      id: 'collection',
      heading: 'Collection, Infiltration and Runoff',
      simple: 'Fallen water ends up in oceans, lakes and rivers, soaks into the ground, or flows over the surface. Concrete cities make more water run off, which can cause floods.',
      sourceRef: 'Page 2 · Section 3.4',
      blocks: [
        { type: 'definition', term: 'Infiltration', text: 'The movement of water from the surface into the soil.' },
        { type: 'definition', term: 'Groundwater', text: 'Water that soaks deep into the ground and is stored in porous rocks called **aquifers**.' },
        { type: 'definition', term: 'Surface runoff', text: 'Water that flows over the land into streams and rivers when the ground cannot absorb it fast enough.' },
        { type: 'callout', tone: 'warning', title: 'Human impact', text: 'Cities covered in concrete and tarmac reduce infiltration and increase surface runoff, which raises the risk of flooding.' },
        { type: 'callout', tone: 'example', title: 'Slowing the water down', text: 'Many cities now use **green roofs** and **permeable paving** so that more rain soaks in instead of rushing into drains.' },
      ],
    },
  ],
  comparison: {
    title: 'Stage-by-stage summary',
    headers: ['Stage', 'What happens', 'Driven by'],
    rows: [
      ['Evaporation / transpiration', 'Liquid water becomes vapor', 'Heat from the Sun'],
      ['Condensation', 'Vapor cools into droplets → clouds', 'Rising, cooling air'],
      ['Precipitation', 'Heavy droplets fall as rain, snow, sleet or hail', 'Gravity'],
      ['Collection / infiltration / runoff', 'Water is stored, soaks in or flows away', 'Gravity and the ground surface'],
    ],
  },
  takeaways: [
    'The Sun’s energy drives evaporation and transpiration; gravity brings water back down.',
    'Cooling air causes condensation onto dust or salt particles, which forms clouds.',
    'Air temperature between cloud and ground decides the type of precipitation.',
    'After falling, water is stored, infiltrates to become groundwater, or becomes runoff.',
    'Urban surfaces increase runoff and flood risk; green roofs and permeable paving help.',
    'The water cycle is a closed system: Earth’s total water stays almost constant.',
  ],
  revisionQuestions: [
    'Explain the difference between evaporation and transpiration.',
    'Describe the steps that turn rising warm air into a cloud.',
    'Why does a puddle dry faster on a hot, windy day?',
    'What decides whether precipitation falls as rain or snow?',
    'Explain how cities increase flood risk, and two ways to reduce it.',
  ],
  flashcards: [
    { front: 'What is evaporation?', back: 'Liquid water changing into water vapor when it absorbs heat energy.' },
    { front: 'Through which pores do plants release water vapor?', back: 'Stomata, in the leaves. This process is transpiration.' },
    { front: 'What is evapotranspiration?', back: 'Evaporation and transpiration together.' },
    { front: 'What percentage of the Earth do oceans cover?', back: 'About 71 percent.' },
    { front: 'What are condensation nuclei?', back: 'Tiny particles of dust or salt that water vapor condenses onto.' },
    { front: 'Which cloud type is made of ice crystals?', back: 'Cirrus, which forms high in the atmosphere.' },
    { front: 'What decides the type of precipitation?', back: 'Mainly the temperature of the air between the cloud and the ground.' },
    { front: 'What is an aquifer?', back: 'Porous rock that stores groundwater.' },
    { front: 'Why do cities increase flooding?', back: 'Concrete and tarmac reduce infiltration, so more water becomes surface runoff.' },
  ],
  quiz: [
    { q: 'Which process releases water vapor from plant leaves?', options: ['Condensation', 'Transpiration', 'Infiltration', 'Precipitation'], answer: 1, explanation: 'Transpiration is the release of water vapor from leaves through stomata.' },
    { q: 'What happens when rising air cools to its dew point?', options: ['Water vapor condenses into droplets', 'Water infiltrates the soil', 'Evaporation speeds up', 'Ice melts into rain'], answer: 0, explanation: 'At the dew point, vapor condenses onto condensation nuclei, forming cloud droplets.' },
    { q: 'Which clouds form in flat layers when a large mass of air cools slowly?', options: ['Cumulus', 'Cirrus', 'Stratus', 'All of them'], answer: 2, explanation: 'Stratus clouds form in flat layers from slowly cooling air.' },
    { q: 'Which condition makes evaporation SLOWER?', options: ['High temperature', 'Windy weather', 'Dry air', 'Cool, still air'], answer: 3, explanation: 'Evaporation increases with heat, dry air and wind, so cool, still air slows it down.' },
    { q: 'Where is groundwater stored?', options: ['In clouds', 'In porous rocks called aquifers', 'In the stomata of plants', 'On concrete surfaces'], answer: 1, explanation: 'Water that soaks deep into the ground is stored in aquifers.' },
    { q: 'Why is the water cycle described as a closed system?', options: ['Water only moves in one direction', 'It stops in winter', 'Earth’s total amount of water stays almost constant', 'Only oceans take part'], answer: 2, explanation: 'Water changes state and place, but the total amount on Earth stays almost constant.' },
  ],
  sources: ['water-cycle-sample.pdf: “Chapter 3: The Water Cycle” (NoteCraft sample file, 2 pages)'],
  origin: 'demo',
}

const plateTectonics: Notes = {
  id: 'sample-plate-tectonics',
  title: 'Plate Tectonics',
  subtitle: 'Study notes for the sample photo of a textbook page',
  overview:
    'Plate tectonics is the theory that Earth’s outer shell is split into large, rigid plates that move slowly over the mantle, only a few centimeters a year. Most geological action happens where plates meet. At divergent boundaries plates move apart and new crust forms, at convergent boundaries they collide and one may subduct, and at transform boundaries they slide past each other, often causing earthquakes.',
  readMinutes: 5,
  keyConcepts: [
    { term: 'Tectonic plate', explanation: 'A large, rigid piece of Earth’s outer shell that moves slowly over the mantle.' },
    { term: 'Plate boundary', explanation: 'The zone where two plates meet; classified by how the plates move relative to each other.' },
    { term: 'Subduction', explanation: 'One plate sinking beneath another at a convergent boundary.' },
    { term: 'Rate of movement', explanation: 'A few centimeters per year, about as fast as fingernails grow.' },
  ],
  sections: [
    {
      id: 'theory',
      heading: 'The Theory of Plate Tectonics',
      simple: 'The ground beneath us is broken into giant pieces like a cracked eggshell, and those pieces slide very slowly over the hot layer below.',
      sourceRef: 'Photo · paragraph 1',
      blocks: [
        { type: 'definition', term: 'Plate tectonics', text: 'The theory that the outer shell of the Earth is divided into large, rigid plates that move slowly over the mantle.' },
        { type: 'p', text: 'The plates move only **a few centimeters each year**. That is slow on a human timescale, but over millions of years it reshapes continents and oceans.' },
        { type: 'callout', tone: 'example', title: 'How fast is “slow”?', text: 'Plates move about as fast as your fingernails grow.' },
      ],
    },
    {
      id: 'boundaries',
      heading: 'Types of Plate Boundary',
      simple: 'Plates can pull apart, push together, or scrape sideways past each other. Each kind of meeting point creates different landforms and hazards.',
      sourceRef: 'Photo · “Types of Plate Boundary”',
      blocks: [
        { type: 'definition', term: 'Divergent boundary', text: 'A place where two plates move apart and new crust is created, such as the **Mid-Atlantic Ridge**.' },
        { type: 'definition', term: 'Convergent boundary', text: 'A place where two plates move towards each other. One plate may sink beneath the other in a process called **subduction**.' },
        { type: 'definition', term: 'Transform boundary', text: 'A place where two plates slide past each other, which often causes **earthquakes**, as along the **San Andreas Fault**.' },
        { type: 'callout', tone: 'tip', title: 'Memory aid', text: '**D**ivergent = **D**ivide (apart) · **C**onvergent = **C**ollide (together) · **T**ransform = **T**raverse (sideways).' },
      ],
    },
  ],
  comparison: {
    title: 'Plate boundaries compared',
    headers: ['Boundary', 'Plate movement', 'Result', 'Example'],
    rows: [
      ['Divergent', 'Move apart', 'New crust is created', 'Mid-Atlantic Ridge'],
      ['Convergent', 'Move towards each other', 'One plate may subduct', 'n/a (not given in source)'],
      ['Transform', 'Slide past each other', 'Frequent earthquakes', 'San Andreas Fault'],
    ],
  },
  takeaways: [
    'Earth’s outer shell is made of large, rigid plates moving over the mantle.',
    'Plates move only a few centimeters per year, about as fast as fingernails grow.',
    'Divergent boundaries create new crust, e.g. the Mid-Atlantic Ridge.',
    'At convergent boundaries one plate may sink beneath the other (subduction).',
    'Transform boundaries slide sideways and often cause earthquakes, e.g. the San Andreas Fault.',
  ],
  revisionQuestions: [
    'State the theory of plate tectonics in one sentence.',
    'Compare divergent and convergent boundaries.',
    'Explain why transform boundaries are associated with earthquakes.',
    'What is subduction, and at which boundary does it happen?',
  ],
  flashcards: [
    { front: 'What is plate tectonics?', back: 'The theory that Earth’s outer shell is divided into large, rigid plates that move slowly over the mantle.' },
    { front: 'How fast do plates move?', back: 'A few centimeters per year, about as fast as fingernails grow.' },
    { front: 'What happens at a divergent boundary?', back: 'Plates move apart and new crust is created.' },
    { front: 'Example of a divergent boundary?', back: 'The Mid-Atlantic Ridge.' },
    { front: 'What is subduction?', back: 'One plate sinking beneath another at a convergent boundary.' },
    { front: 'Which boundary often causes earthquakes, e.g. the San Andreas Fault?', back: 'A transform boundary, where plates slide past each other.' },
  ],
  quiz: [
    { q: 'Over which layer do tectonic plates move?', options: ['The core', 'The mantle', 'The atmosphere', 'The ocean floor'], answer: 1, explanation: 'The plates are rigid pieces of the outer shell that move slowly over the mantle.' },
    { q: 'At which boundary is new crust created?', options: ['Transform', 'Convergent', 'Divergent', 'None of them'], answer: 2, explanation: 'At divergent boundaries plates move apart and new crust forms, as at the Mid-Atlantic Ridge.' },
    { q: 'What is subduction?', options: ['Plates sliding sideways', 'One plate sinking beneath another', 'New crust forming', 'A type of earthquake scale'], answer: 1, explanation: 'Subduction is one plate sinking beneath the other at a convergent boundary.' },
    { q: 'The San Andreas Fault is an example of which boundary?', options: ['Transform', 'Divergent', 'Convergent', 'Mid-ocean ridge'], answer: 0, explanation: 'Along the San Andreas Fault plates slide past each other: a transform boundary.' },
    { q: 'Roughly how fast do plates move?', options: ['A few meters per day', 'A few kilometers per year', 'A few centimeters per year', 'They do not move'], answer: 2, explanation: 'Plates move only a few centimeters each year, about as fast as fingernails grow.' },
  ],
  sources: ['plate-tectonics-photo.png: photo of a printed textbook page (NoteCraft sample file)'],
  origin: 'demo',
}

export const sampleFiles: SampleFile[] = [
  { id: 'water-cycle', label: 'Textbook PDF', fileName: 'water-cycle-sample.pdf', path: `${import.meta.env.BASE_URL}samples/water-cycle-sample.pdf`, type: 'application/pdf', kind: 'pdf', pages: 2, notes: waterCycle },
  { id: 'plate-tectonics', label: 'Photo of a page', fileName: 'plate-tectonics-photo.png', path: `${import.meta.env.BASE_URL}samples/plate-tectonics-photo.png`, type: 'image/png', kind: 'image', pages: 1, notes: plateTectonics },
]
