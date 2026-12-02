export type Era = {
  year: string
  title: string
  body: string
  attribution?: string
  details: string[]
  image: { src: string; alt: string }
}

export const eras: Era[] = [
  {
    year: '1955',
    title: 'The boy who wanted to create the most beautiful car in the world.',
    body: '"When you point a visionary bow to a star and let yourself float on the wings of the dream towards an unpredictable destination, thirsty of perfection and rebel to mediocrity, you carry with you the misterious spring of an ideal."',
    attribution: 'Josè Ingenieros, Argentinian writer',
    details: [
      'Horacio Pagani was born in Casilda, a small town in the Argentinian province of Santa Fe, in 1955.',
      'From the very first years of his life, drawing and building things with his hands were the way he made sense of the world, and a dream was already taking shape: to create the most beautiful car in the world.',
    ],
    image: {
      src: '/images/history/1955-boy.png',
      alt: 'Aged sepia portrait of a young boy in a dark jacket and striped tie',
    },
  },
  {
    year: '1967',
    title: 'Defeating dragons.',
    body: 'From an early age, Horacio was able to carve out its own intimate place in which he could focus on reading car magazines and sketching, inspired by what he read: just from one of these magazines, he was able to learn about the lives and businesses of the undisputed idol of all Argentinians, Juan Manuel Fangio.',
    details: [
      'Between the pages of those magazines, a young Horacio found heroes and a language of speed, craft and courage.',
      'He began shaping small models in wood and plaster, copying the cars he admired and, soon after, inventing his own.',
    ],
    image: {
      src: '/images/history/1967-models.png',
      alt: 'Five handmade miniature race car bodies in red, orange, white and striped liveries on a pale surface',
    },
  },
  {
    year: '1971',
    title: '"Gustavito" and the minibike.',
    body: "Horacio Pagani was about fourteen years old when he got a Sachs Televel engine from the 50s as a gift, damaged and out of use. Together with his friend Gustavo Marani, \"Gustavito\", they were planning to build a go-kart as they shared the same passion for cars, thus they went to Carcarañà, a small village in the surroundings, to purchase four small wheels. When they realized that with one single go-kart they couldn't have fun together, they soon gave way to the project of two minibikes.",
    details: [
      'The two friends spent entire afternoons restoring the engine, welding tubes and improvising solutions with whatever they could find.',
      'The minibike was the first machine Horacio built with his own hands, and the proof that an idea could become a working object.',
    ],
    image: {
      src: '/images/history/1971-minibike.png',
      alt: 'A small homemade grey minibike with tall handlebars parked on a lawn',
    },
  },
  {
    year: '1972',
    title: 'The first sketches.',
    body: 'His desk became a laboratory. Pencil, ruler and compass in hand, Horacio filled notebooks with lines of cars that did not exist yet, each one a little closer to the one he saw in his mind.',
    details: [
      'Sketching every night, he learned proportion, balance and the discipline of repeating a line until it felt right.',
      'It was the beginning of a method that would never change: draw first, then build.',
    ],
    image: {
      src: '/images/history/1972-sketches.png',
      alt: 'A wooden desk covered in pencil sketches of sports cars and drafting tools',
    },
  },
  {
    year: '1974 - 1975',
    title: 'Learning the craft.',
    body: 'Fibreglass, resin, moulds and patience. In a small workshop Horacio discovered how a drawing becomes a body, and how much a pair of stubborn hands can achieve with modest tools.',
    details: [
      'He taught himself the techniques of composite materials long before they became the language of high performance cars.',
      'Every failed mould was a lesson that he would carry into the Pagani atelier decades later.',
    ],
    image: {
      src: '/images/history/1974-workshop.png',
      alt: 'A young man in overalls shaping a car body mould in a small workshop',
    },
  },
  {
    year: '1977',
    title: 'A car of his own.',
    body: 'The first complete prototype rolled out of the garage: a lightweight single-seater with a hand-laid body. It was rough, loud and entirely his.',
    details: [
      'The project brought together everything he had learned: design, materials and mechanics in a single object.',
      'It convinced him that his future lay in building cars, wherever that would take him.',
    ],
    image: {
      src: '/images/history/1977-formula.png',
      alt: 'A handmade red open-wheel single-seater parked in front of a garage door',
    },
  },
  {
    year: '1978',
    title: 'Lines on paper.',
    body: 'Blueprints and design studies covered the walls. The dream of an Italian road ahead grew clearer, drawn one line at a time.',
    details: [
      'Studying the work of the great masters, Horacio began to see that engineering and art did not have to be separate disciplines.',
      'The conviction that science and beauty could walk hand in hand became the foundation of everything that followed.',
    ],
    image: {
      src: '/images/history/1978-drawings.png',
      alt: 'Black and white photograph of technical drawings of a wedge-shaped sports car pinned on a wall',
    },
  },
]
