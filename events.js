// The timeline, shown in this order. Each { ... } block is one event.
//   year:  required, shown large on the screen
//   tray:  optional, a shorter version of the year for the little slide
//   date:  optional, e.g. "14 June" or "Summer"
//   title: required
//   story: optional
//   photo: optional, a file in the photos folder, e.g. "photos/8.jpg"
//   alt:   optional, a short description of the photo
//   credit, creditLink: optional, for photos that aren't the family's own
const EVENTS = [
  // 1
  { year: 1974, title: "Paul is born",
    story: "Stepping Hill Hospital, Stockport.",
    photo: "photos/1.jpg", alt: "Stepping Hill Hospital in more recent years, with its welcome sign in front" },
  // 2
  { year: "Mid 1970s", tray: "70s", title: "Leaves first home",
    story: "The new house is where Grandad still resides!" },
  // 3
  { year: "Late 1970s", tray: "70s", title: "Accidentally drinks antifreeze",
    story: "It was in a lemonade bottle. Doh! Gets his stomach pumped." },
  // 4
  { year: 1979, title: "Welcome, Melanie!",
    story: "First sibling is born." },
  // 5
  { year: 1984, title: "Welcome, Simon!",
    story: "Second sibling is born." },
  // 6
  { year: 1987, date: "31 March", title: "Werneth goes up in flames",
    story: "The school is set on fire by arsonists. No school, YAY!!" },
  // 7
  { year: 1993, date: "September", title: "Moves to Sheffield",
    story: "Off to study biochemistry.",
    photo: "photos/7.jpg", alt: "A young man in a green T-shirt leaning on a corridor wall with one foot up on the door opposite" },
  // 8
  { year: "1993–1996", tray: "93–96", title: "Lucky escape…",
    photo: "photos/8.jpg", alt: "A performer in a green tartan coat on stage with a band, seen from the crowd" },
  // 9
  { year: 1996, date: "May", title: "City relegated to the Championship",
    story: "Whoops!",
    photo: "photos/9.jpg", alt: "Dejected City players in the tunnel" },
  // 10
  { year: 1996, date: "July", title: "Graduates from university",
    photo: "photos/10.jpg", alt: "A 1990s student room with club posters, biochemistry textbooks and a messy desk" },
  // 11
  { year: 1996, date: "September", title: "Starts his PhD",
    story: "Nerd." },
  // 12
  { year: 1998, date: "May", title: "It gets worse",
    story: "City are relegated to League One.",
    photo: "photos/12.jpg", alt: "Two City fans in the stands with their heads in their hands" },
  // 13
  { year: 2000, title: "Becomes Dr Thaw" },
  // 14
  { year: 2002, date: "April", title: "Back at the top!",
    story: "City are promoted to the Prem for the last time (for now)." },
  // 15
  { year: 2004, title: "Favourite son is born",
    story: "Stepping Hill Hospital, Stockport.",
    photo: "photos/15.jpg", alt: "A small boy lying across his dad's shoulders with his arms round his neck" },
  // 16
  { year: 2007, date: "June", title: "Starts at MDL" },
  // 17
  { year: 2007, title: "The sequel arrives",
    story: "Stepping Hill Hospital, Stockport.",
    photo: "photos/17.jpg", alt: "A grinning small boy beside his sleeping baby brother" },
  // 18
  { year: 2009, date: "May", title: "Moves to Ely" },
  // 19
  { year: 2012, date: "13 May", title: "City win the title",
    story: "In dramatic fashion.",
    photo: "photos/19.jpg", alt: "City players celebrating as the Premier League trophy is lifted" },
  // 20
  { year: 2013, date: "February", title: "Moves to current abode" },
  // 21
  { year: 2023, date: "10 June", title: "City win the treble",
    story: "Who would've thought!",
    photo: "photos/21.jpg", alt: "Three City players, seen from behind, holding up the three treble trophies at the parade" },
  // 22
  { year: 2026, title: "Turns 52 today!" }
];
