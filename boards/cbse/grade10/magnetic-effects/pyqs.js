/* PYQs - Magnetic Effects of Current | Grade 10 */
window.pyqsData = {};

/* ─────────────────────────── MCQ ─────────────────────────── */
window.pyqsData.mcq = [

  /* ── 2026 ── */
  {
    question: "During a lab experiment, Bhavna uses a solenoid connected to a battery. She notes down the following facts:<br>(i) The pattern of magnetic field lines inside the solenoid is similar to a bar magnet.<br>(ii) The north pole and south pole of the current-carrying solenoid can be identified by applying the right hand thumb rule.<br>(iii) A solenoid can be used to magnetise a piece of soft iron, making it an electromagnet.<br>Choose the option enlisting all the correct statements:",
    options: { A: "(i) and (iii)", B: "(ii) and (iii)", C: "(i) and (ii)", D: "(i), (ii) and (iii)" },
    answer: "D",
    set: "31/7/1",
    year: "2026",
    magneticSolution: true,
    explanation: "A current-carrying solenoid behaves like a bar magnet, with a north pole and a south pole. Curl your right-hand fingers in the direction of current; your thumb points towards the north pole. A soft iron core becomes magnetised, forming an electromagnet. All three statements are correct.",
    magneticLab: {"kind": "solenoid", "core": true}
  },

  /* ── 2025 ── */
  {
    question: "The strength of the magnetic field inside a current carrying long straight solenoid is:",
    options: { A: "maximum at its centre", B: "minimum at its centre", C: "maximum at the ends and minimum at its centre", D: "uniform throughout its length" },
    answer: "D",
    set: "31/S/1",
    year: "2025",
    magneticSolution: true,
    explanation: "Inside a long solenoid, magnetic field lines are nearly straight, parallel and equally spaced. This shows that its magnetic field is nearly uniform throughout the interior, away from the ends.",
    magneticLab: {"kind": "solenoid"}
  },
  {
    question: "Which one of the following statements is <b><i>not</i></b> true about a bar magnet?",
    options: { A: "It sets itself in north-south direction when suspended freely", B: "It has attractive power for iron filings", C: "It produces magnetic field lines", D: "The direction of magnetic field lines inside a bar magnet is from its north pole to its south pole" },
    answer: "D",
    set: "31/3/1",
    year: "2025",
    magneticSolution: true,
    explanation: "A bar magnet attracts iron filings, produces a magnetic field and aligns roughly north–south when freely suspended. Outside the magnet, field lines go from north to south. Inside, they go from south to north. So the last statement is false.",
    magneticLab: {"kind": "magnet"}
  },
  {
    question: "The strength of magnetic field produced inside a long straight current carrying solenoid does <b><i>not</i></b> depend upon:",
    options: { A: "number of turns in the solenoid", B: "direction of current flowing through the solenoid", C: "material of the core filled inside the solenoid", D: "radius of the coil of the solenoid" },
    answer: "B",
    set: "31/3/1",
    year: "2025",
    magneticSolution: true,
    explanation: "More turns packed into the same length and a suitable core make the field stronger. Reversing the current changes the field direction, not its strength. For an ideal long solenoid, changing the radius alone also does not change the interior field strength. Both B and D are valid under that assumption.",
    acceptedAnswers: ["B", "D"],
    magneticLab: {"kind": "solenoid", "strength": true}
  },
  {
    question: "The strength of magnetic field produced inside a long straight current carrying solenoid does <b><i>not</i></b> depend upon:",
    options: { A: "Area of cross-section of the tube of the solenoid", B: "Number of turns per unit length in the solenoid", C: "Direction of current flowing through the coil of the solenoid", D: "Material of the core of the solenoid" },
    answer: "A",
    set: "31/3/2",
    year: "2025",
    magneticSolution: true,
    explanation: "More turns packed into the same length and a soft iron core increase field strength. In an ideal long solenoid the cross-sectional area does not determine the interior field strength. Reversing the current changes its direction, not its strength. Both A and C are valid.",
    acceptedAnswers: ["A", "C"],
    magneticLab: {"kind": "solenoid", "strength": true}
  },
  {
    question: "In domestic electric circuits, the colour of insulation covers of wires in the cables of electric iron/electric toaster is generally:",
    options: { A: "red for live wire, green for neutral wire and black for earth wire", B: "red for live wire, black for neutral wire and green for earth wire", C: "green for live wire, black for neutral wire and red for earth wire", D: "green for live wire, red for neutral wire and black for earth wire" },
    answer: "B",
    set: "31/3/3",
    year: "2025",
    magneticSolution: true,
    explanation: "In the textbook colour convention used in this question, the live wire is red, neutral is black and earth is green. The earth wire protects a person if a fault makes the metal body live. Real wiring colours can differ; do not identify a live wire by colour alone."
  },
  {
    question: "A steady current flows through a thick horizontal straight wire from east to west. The direction of the magnetic field produced at a point above the wire is towards:",
    options: { A: "North", B: "South", C: "East", D: "West" },
    answer: "A",
    set: "31(B)",
    year: "2025",
    magneticSolution: true,
    explanation: "Point your right-hand thumb towards the west, along the current. Your curled fingers show the magnetic field direction. Directly above the wire, the field points towards the north.",
    magneticLab: {"kind": "wire", "reverse": true, "point": "above", "compass": true}
  },
  {
    question: "A uniform magnetic field:",
    options: { A: "always exerts a force on a current carrying conductor", B: "never exerts a force on a current carrying conductor", C: "exerts a force only when current flows through a conductor along the direction of the field", D: "exerts a force only when current flows through a conductor at right angles to the field" },
    answer: "D",
    set: "31(B)",
    year: "2025",
    magneticSolution: true,
    intendedAnswer: true,
    explanation: "A magnetic field produces no force when current flows parallel to it. The force is greatest when the current is at right angles. A slanted conductor can also experience a force, so D is the intended answer, but the word 'only' makes it scientifically incomplete.",
    magneticLab: {"kind": "angle"}
  },

  /* ── 2024 ── */
  {
    question: "The direction of magnetic field produced around a current carrying straight conductor is determined by using:",
    options: { A: "Fleming's left hand rule", B: "Left hand thumb rule", C: "Right hand thumb rule", D: "Fleming's right hand rule" },
    answer: "C",
    set: "2024C",
    year: "2024C",
    magneticSolution: true,
    explanation: "Hold the conductor in your right hand with your thumb pointing along the current. Your curled fingers show the direction of the magnetic field around the wire. This is called the Right-Hand Thumb Rule.",
    magneticLab: {"kind": "wire"}
  },
  {
    question: "When we connect too many electrical appliances to a single socket in a circuit having a fixed value of current rating:",
    options: { A: "the total resistance of the circuit increases", B: "the current drawn from the source decreases", C: "the current increases beyond the rated value", D: "each appliance starts drawing more and more current from the source" },
    answer: "C",
    set: "2024C",
    year: "2024C",
    magneticSolution: true,
    explanation: "When too many appliances are connected in parallel, more current is drawn from the supply. The total current may exceed the safe rating of the circuit. This is overloading."
  },
  {
    question: "The pattern of the magnetic field produced inside a current carrying solenoid is:",
    options: { A: "a", B: "b", C: "c", D: "d" },
    answer: "A",
	image: "https://raw.githubusercontent.com/sudarshanreddy22/physics4fun/refs/heads/main/images/cbse/class%2010/magnetic-effects/magnetic-effects-2024-mcq-filed_lines.png",
	imageWidth: "50%",
    set: "2024",
    year: "2024",
    magneticSolution: true,
    explanation: "Inside a long current-carrying solenoid, the field lines are straight, parallel and equally spaced. This represents a uniform magnetic field, as shown in diagram (a).",
    magneticLab: {"kind": "solenoid"}
  },
  {
    question: "Strength of magnetic field produced by a current carrying solenoid <b><u>DOES NOT</u></b> depend upon:",
    options: { A: "number of turns in the solenoid", B: "direction of the current flowing through it", C: "radius of solenoid", D: "material of core of the solenoid" },
    answer: "C",
    set: "2024",
    year: "2024",
    magneticSolution: true,
    explanation: "The number of turns packed along the solenoid and the core material affect field strength. For an ideal long solenoid, changing its radius alone does not affect the interior field strength. Reversing current only reverses field direction. Both B and C are valid.",
    acceptedAnswers: ["B", "C"],
    magneticLab: {"kind": "solenoid", "strength": true}
  },
  {
    question: "Study the following statements:<br>(a) A fuse in a circuit prevents damage to the circuit due to overloading.<br>(b) Total resistance in a circuit increases due to overloading.<br>(c) During short circuiting the current in the circuit abruptly increases.<br>(d) In order that each appliance has same current, they are connected in parallel to each other.<br>The correct statements are:",
    options: { A: "(a) and (b)", B: "(b) and (d)", C: "(a) and (c)", D: "(a), (c) and (d)" },
    answer: "C",
    set: "2024",
    year: "2024",
    magneticSolution: true,
    explanation: "A fuse melts and breaks the circuit when excessive current flows. During a short circuit, current rises suddenly. Overloading reduces the combined resistance of parallel appliances, and appliances connected in parallel do not necessarily draw equal current. Thus only statements (a) and (c) are correct."
  },
  {
    question: "A rectangular loop ABCD carrying a current I is situated near a straight conductor XY, such that the conductor is parallel to the side AB of the loop and is in the plane of the loop. If a steady current I is established in the conductor as shown, the conductor XY will:",
    options: { A: "remain stationary", B: "move towards the side AB of the loop", C: "move away from the side AB of the loop", D: "rotate about its axis" },
    answer: "B",
    image: "https://raw.githubusercontent.com/sudarshanreddy22/physics4fun/refs/heads/main/images/cbse/class%2010/magnetic-effects/magnetic-effects-2024-mcq-current-loop.png",
    imageWidth: "25%",
    set: "2024",
    year: "2024",
    magneticSolution: true,
    explanation: "Current flows in the same direction in XY and AB, so they attract. Current flows in opposite directions in XY and CD, so they repel. AB is closer to XY, so attraction is stronger. The free conductor moves towards AB.",
    magneticLab: {"kind": "loopWire"}
  },
  {
    question: "The current carrying device which produces a magnetic field similar to that of a bar magnet is:",
    options: { A: "A straight conductor", B: "A circular loop", C: "A solenoid", D: "A circular coil" },
    answer: "C",
    set: "2024",
    year: "2024",
    magneticSolution: true,
    explanation: "A solenoid is a coil with many closely spaced turns. When current passes through it, one end acts like a north pole and the other like a south pole. Its magnetic field resembles that of a bar magnet.",
    magneticLab: {"kind": "solenoid"}
  },
  {
    question: "A uniform magnetic field exists in the plane of paper as shown in the diagram. In this field, an electron (e⁻) and a positron (p⁺) enter as shown. The electron and positron experience forces:",
    options: { A: "both pointing into the plane of the paper", B: "both pointing out of the plane of the paper", C: "pointing into the plane of the paper and out of the plane of the paper respectively", D: "pointing out of the plane of the paper and into the plane of the paper respectively" },
    answer: "A",
    image: "https://raw.githubusercontent.com/sudarshanreddy22/physics4fun/refs/heads/main/images/cbse/class%2010/magnetic-effects/magnetic-effects-2024-mcq-electron-positron.png",
    imageWidth: "35%",
    set: "2024",
    year: "2024",
    magneticSolution: true,
    explanation: "An electron is negatively charged, so its conventional current direction is opposite to its motion. A positron is positively charged, so its current direction follows its motion. Both current directions are upwards. By Fleming’s Left-Hand Rule, both initially experience a force into the plane of the paper.",
    magneticLab: {"kind": "particle", "variant": "pair"}
  },
  {
    question: "A student has a long straight thick copper wire. If he passes a current in this wire he would get a magnetic field whose pattern must be:",
    options: { A: "radial lines originating from the wire", B: "concentric circles centred around the wire", C: "straight lines parallel to the wire", D: "straight lines perpendicular to the wire" },
    answer: "B",
    set: "2024",
    year: "2024",
    magneticSolution: true,
    explanation: "A straight current-carrying wire produces magnetic field lines that form concentric circles around the wire. The wire passes through the centre of each circle.",
    magneticLab: {"kind": "wire"}
  },
  {
    question: "The shape of magnetic field lines produced (i) inside a solenoid (ii) around a straight conductor, both carrying current of the same magnitude are, respectively:",
    options: { A: "(i) straight (ii) circular", B: "(i) circular (ii) circular", C: "(i) straight (ii) straight", D: "(i) circular (ii) straight" },
    answer: "A",
    set: "2024",
    year: "2024",
    magneticSolution: true,
    explanation: "Inside a solenoid, magnetic field lines are nearly straight and parallel. Around a straight current-carrying conductor, the field lines are circular.",
    magneticLab: {"kind": "compare"}
  },

  /* ── 2023 ── */
  {
    question: "The resultant magnetic field at point 'P' situated midway between two parallel wires (placed horizontally) each carrying a steady current I is:",
    options: { A: "in the same direction as the current in the wires", B: "in the vertically upward direction", C: "zero", D: "in the vertically downward direction" },
    answer: "C",
    image: "https://raw.githubusercontent.com/sudarshanreddy22/physics4fun/refs/heads/main/images/cbse/class%2010/magnetic-effects/magnetic-effects-2023-mcq-parallel-wires.png",
    imageWidth: "30%",
    set: "2023",
    year: "2023",
    magneticSolution: true,
    explanation: "Using the Right-Hand Thumb Rule, the upper wire produces a field into the paper at P. The lower wire produces a field out of the paper at P. The currents are equal and P is equally distant from both wires, so the fields cancel. The resultant magnetic field is zero.",
    magneticLab: {"kind": "parallel"}
  },
  {
    question: "The correct pattern of magnetic field lines of the field produced by a current carrying circular loop is:",
    options: { A: "(a)", B: "(b)", C: "(c)", D: "(d)" },
    answer: "C",
    image: "https://raw.githubusercontent.com/sudarshanreddy22/physics4fun/refs/heads/main/images/cbse/class%2010/magnetic-effects/magnetic-effects-2023-mcq-circular-coil.png",
    imageWidth: "55%",
    set: "2023",
    year: "2023",
    magneticSolution: true,
    explanation: "Each part of a current-carrying circular loop produces curved field lines. Near the centre, the field lines become almost straight and pass through the loop in the same direction. The current and field directions shown in diagram (c) agree with the Right-Hand Thumb Rule.",
    magneticLab: {"kind": "loop"}
  },
  {
    question: "For a current in a long straight solenoid, N and S poles are created at the two ends. Among the following statements, the <u>incorrect</u> statement is:",
    options: { A: "The magnetic field lines inside the solenoid are in the form of straight lines, which indicates that the magnetic field is uniform at all points inside the solenoid", B: "The strong magnetic field produced inside the solenoid can magnetize the soft iron placed inside it", C: "The pattern of the magnetic field associated with a current carrying solenoid is different from the pattern of the magnetic field around a bar magnet", D: "The N and S poles exchange positions when the direction of current through the solenoid is reversed" },
    answer: "C",
    set: "2023",
    year: "2023",
    magneticSolution: true,
    explanation: "The field of a current-carrying solenoid resembles the field of a bar magnet. It has two poles, an almost uniform interior field and can magnetise soft iron. Reversing current exchanges its poles. So the statement that their field patterns are different is incorrect.",
    magneticLab: {"kind": "solenoid", "core": true}
  },
  {
    question: "The magnetic field inside a long straight current carrying solenoid:",
    options: { A: "is zero", B: "decreases as we move towards its end", C: "increases as we move towards its end", D: "is same at all points" },
    answer: "D",
    set: "2023",
    year: "2023",
    magneticSolution: true,
    explanation: "Inside a long solenoid, magnetic field lines are nearly straight, parallel and equally spaced. This means the field strength is nearly the same throughout the interior, away from the ends.",
    magneticLab: {"kind": "solenoid"}
  },
  {
    question: "An alpha particle enters a uniform magnetic field as shown. The direction of force experienced by the alpha particle is:",
    options: { A: "towards right", B: "towards left", C: "into the page", D: "out of the page" },
    answer: "D",
    image: "https://raw.githubusercontent.com/sudarshanreddy22/physics4fun/refs/heads/main/images/cbse/class%2010/magnetic-effects/magnetic-effects-2023-31-4-3-mcq.png",
    imageWidth: "30%",
    set: "31/4/2",
    year: "2023",
    magneticSolution: true,
    explanation: "An alpha particle is positively charged, so its current direction is upwards, along its motion. The magnetic field points left. Using Fleming’s Left-Hand Rule, the thumb points towards you. Thus the initial force is out of the page.",
    magneticLab: {"kind": "particle", "variant": "alphaOut"}
  },
  {
    question: "An alpha particle enters a uniform magnetic field as shown. The direction of force experienced by the alpha particle is:",
    options: { A: "towards right", B: "towards left", C: "into the page", D: "out of the page" },
    answer: "D",
    image: "https://raw.githubusercontent.com/sudarshanreddy22/physics4fun/refs/heads/main/images/cbse/class%2010/magnetic-effects/magnetic-effects-2023-31-4-2-mcq.png",
    imageWidth: "30%",
    set: "31/4/3",
    year: "2023",
    magneticSolution: true,
    explanation: "The diagram already shows the alpha particle moving downwards. Interpreting the question as asking the direction of magnetic force, the current points down and the field points right. Fleming’s Left-Hand Rule gives a force out of the page.",
    magneticLab: {"kind": "particle", "variant": "alphaDown"}
  },
  {
    question: "A positron enters a uniform magnetic field at right angles to it as shown. The direction of force experienced by the positron will be:",
    options: { A: "to the right", B: "to the left", C: "into the page", D: "out of the page" },
    answer: "C",
    image: "https://raw.githubusercontent.com/sudarshanreddy22/physics4fun/refs/heads/main/images/cbse/class%2010/magnetic-effects/magnetic-effects-2023-mcq-magnetic-field.png",
    imageWidth: "30%",
    set: "2023",
    year: "2023",
    magneticSolution: true,
    explanation: "A positron is positively charged, so the current direction is the same as its upward motion. The magnetic field points right. Using Fleming’s Left-Hand Rule, the initial force points into the page.",
    magneticLab: {"kind": "particle", "variant": "positron"}
  },
  {
    question: "A constant current flows in a horizontal wire in the plane of the paper from east to west as shown in the figure. The direction of the magnetic field will be north to south at a point:",
    options: { A: "directly above the wire", B: "directly below the wire", C: "located in the plane of the paper on the north side of the wire", D: "located in the plane of the paper on the south side of the wire" },
    answer: "B",
    image: "https://raw.githubusercontent.com/sudarshanreddy22/physics4fun/refs/heads/main/images/cbse/class%2010/magnetic-effects/magnetic-effects-2023-mcq-straight-wire.png",
    imageWidth: "25%",
    set: "2023",
    year: "2023",
    magneticSolution: true,
    explanation: "Point your right-hand thumb towards the west, in the direction of current. Your curled fingers show that the field directly below the wire points south, while directly above it the field points north.",
    magneticLab: {"kind": "wire", "reverse": true, "point": "below", "compass": true}
  },
  {
    question: "An electron projected towards east is deflected towards south by a uniform magnetic field. The direction of the magnetic field is:",
    options: { A: "upwards", B: "downwards", C: "towards north", D: "towards west" },
    answer: "B",
    set: "2023",
    year: "2023",
    magneticSolution: true,
    explanation: "The electron moves east, so its conventional current points west. It is deflected south. Apply Fleming’s Left-Hand Rule with the middle finger pointing west and thumb pointing south. The forefinger points downwards, giving the direction of the magnetic field.",
    magneticLab: {"kind": "particle", "variant": "electronCompass"}
  },
  {
    question: "In domestic electric circuits the wiring with 15 A current rating is for the electric devices which have:",
    options: { A: "higher power ratings such as geyser", B: "lower power ratings such as fan", C: "metallic bodies and low power ratings", D: "non-metallic bodies and low power ratings" },
    answer: "A",
    set: "2023",
    year: "2023",
    magneticSolution: true,
    explanation: "High-power appliances such as a geyser draw more current than low-power appliances such as a fan. The higher-rated circuit is meant for these high-power appliances."
  },
  {
    question: "An electric kettle consumes 1 kW of electric power when operated at 220 V. The minimum rating of the fuse wire to be used for it is:",
    options: { A: "1 A", B: "2 A", C: "4 A", D: "5 A" },
    answer: "D",
    set: "2023",
    year: "2023",
    magneticSolution: true,
    explanation: "One thousand divided by two hundred and twenty gives a value between four and five. A fuse must allow normal current to flow. So option D is the smallest suitable rating."
  },

  /* ── 2021C ── */
  {
    question: "Magnetic needle is:",
    options: { A: "isolated north pole pivoted at its centre of mass", B: "isolated south pole pivoted at its centre of mass", C: "ordinary needle made of soft iron and pivoted at its centre of mass", D: "small bar magnet pivoted at its centre of mass" },
    answer: "D",
    set: "2021C",
    year: "2021C",
    magneticSolution: true,
    explanation: "A magnetic needle is a tiny bar magnet supported at its centre so that it can rotate freely. It has both a north and a south pole and aligns with the surrounding magnetic field.",
    magneticLab: {"kind": "compass"}
  },
  {
    question: "A freely suspended magnet always rests in geographically north and south direction because:",
    options: { A: "the Earth has two poles", B: "the Earth behaves as a huge magnet", C: "the magnetic north pole of the Earth magnet is located very close to its geographic north pole", D: "the magnetic south pole of the Earth magnet is located very close to its geographic south pole" },
    answer: "B",
    set: "2021C",
    year: "2021C",
    magneticSolution: true,
    explanation: "Earth behaves like a huge magnet and has a magnetic field around it. A freely suspended magnet aligns with this field and settles approximately in the north–south direction.",
    magneticLab: {"kind": "earth"}
  },
  {
    question: "When a current flows through a straight conductor, a magnetic field is produced around it. The correct statement(s) is/are:<br>(I) The direction of the magnetic field of a current carrying straight conductor is determined by right-hand thumb rule.<br>(II) A charged body placed in this field experiences a force whose direction is given by Fleming's left hand rule.<br>(III) The magnetic field lines around a current carrying straight conductor are in the form of concentric circles with the conductor as the centre.",
    options: { A: "I only", B: "III only", C: "I and II", D: "I and III" },
    answer: "D",
    set: "2021C",
    year: "2021C",
    magneticSolution: true,
    explanation: "A current-carrying straight wire produces circular magnetic field lines. The Right-Hand Thumb Rule gives their direction. A charged body merely placed in a magnetic field need not experience a force; it must move across the field. So only the first and third statements are correct.",
    magneticLab: {"kind": "wire"}
  },
  {
    question: "The strength of magnetic field of a current carrying solenoid is:",
    options: { A: "minimum at its ends", B: "uniform inside it at all points", C: "maximum at its centre", D: "zero at its centre" },
    answer: "B",
    set: "2021C",
    year: "2021C",
    magneticSolution: true,
    explanation: "Inside a long current-carrying solenoid, magnetic field lines are nearly parallel and equally spaced. This indicates an approximately uniform magnetic field throughout its interior, away from the ends.",
    magneticLab: {"kind": "solenoid"}
  },
  {
    question: "Which one of the following particles would NOT experience a force while moving perpendicular to a uniform magnetic field?",
    options: { A: "A neutron", B: "An alpha particle", C: "An electron", D: "A proton" },
    answer: "A",
    set: "2021C",
    year: "2021C",
    magneticSolution: true,
    explanation: "A neutron has no electric charge, so it does not experience the magnetic force on a moving electric charge. An electron, proton and alpha particle are charged and can experience a force when moving across the field.",
    magneticLab: {"kind": "particle", "variant": "neutron"}
  },

  /* ── 2020 ── */
  {
    question: "At the time of short circuit, the electric current in the circuit:",
    options: { A: "varies continuously", B: "does not change", C: "reduces substantially", D: "increases heavily" },
    answer: "D",
    set: "2020",
    year: "2020",
    magneticSolution: true,
    explanation: "A short circuit creates a very low-resistance path. The current rises suddenly and may damage the circuit. A fuse or circuit breaker interrupts the excessive current."
  }
];

/* ─────────────────────────── A&R ─────────────────────────── */
window.pyqsData.ar = [

  /* ── 2026 (existing – unchanged) ── */
  {
    assertion: "The bending of a straight wire in the form of a current-carrying circular coil will change the pattern of magnetic field around it.",
    reason: "Strength of the magnetic field depends upon number of turns of coil and current flowing through the coil.",
    answer: "B", set: "31/8/1", year: "2026"
  },
  {
    assertion: "Direction of force exerted on a current-carrying conductor placed in a magnetic field remains same if the directions of both magnetic field and current flowing through the conductor are reversed.",
    reason: "The direction of force exerted on a current-carrying conductor placed in an external magnetic field can be determined by using magnetic compass.",
    answer: "C", set: "31/2/1", year: "2026"
  },
  {
    assertion: "The needle of a compass, kept in an external magnetic field, always aligns itself in the North-South direction of the Earth.",
    reason: "The behaviour of the needle of the compass is similar to the behaviour of a freely suspended bar magnet.",
    answer: "C", set: "31/3/1", year: "2026"
  },
  {
    assertion: "With the help of a compass, magnetic field lines can be traced outside a bar magnet.",
    reason: "The north pole of a compass needle always points towards the south pole of the magnet when brought close to it.",
    answer: "A", set: "31/4/1", year: "2026"
  },
  {
    assertion: "The needle of a magnetic compass kept in a strong external magnetic field always aligns itself in the North-South direction on the Earth.",
    reason: "Behaviour of the needle of a compass is the same as that of a freely suspended bar magnet.",
    answer: "C", set: "31/5/1", year: "2026"
  },

  /* ── 2025 ── */
  {
    assertion: "No two magnetic field lines are found to cross each other.",
    reason: "The compass needle cannot point towards two directions at the point of intersection of two magnetic field lines.",
    answer: "A", set: "31/1/1", year: "2025"
  },
  {
    assertion: "Magnetic field lines around a bar magnet never intersect each other.",
    reason: "Magnetic field produced by a bar magnet is a quantity that has both magnitude and direction.",
    answer: "B", set: "31/3/1", year: "2025"
  },
  {
    assertion: "The pattern of the magnetic field of a solenoid carrying a current is similar to that of a bar magnet.",
    reason: "The pattern of the magnetic field around a current carrying conductor is independent of the shape of the conductor.",
    answer: "C", set: "31/5/1", year: "2025"
  },
  {
    assertion: "In the common domestic circuits the earth wire is connected to a metallic plate buried deep inside the earth.",
    reason: "Earth wire ensures that any leakage of current to the metallic body of the appliance keeps its potential to that of the earth, so the user may not get a shock.",
    answer: "A", set: "31/6/1", year: "2025"
  },

  /* ── 2024C ── */
  {
    assertion: "Magnetic field lines never intersect each other.",
    reason: "If two field lines intersect each other at a point then it would mean that at the point of intersection the resultant field has two directions, which is not possible.",
    answer: "A", set: "2024C", year: "2024C"
  },

  /* ── 2024 ── */
  {
    assertion: "Magnetic field lines never intersect each other.",
    reason: "If they intersect, then at the point of intersection, the compass needle would point towards two directions, which is not possible.",
    answer: "A", set: "2024", year: "2024"
  },
  {
    assertion: "The deflection of a compass needle placed near a current carrying wire decreases when the magnitude of an electric current in the wire is increased.",
    reason: "Strength of the magnetic field at a point due to a current carrying conductor increases on increasing the current in the conductor.",
    answer: "D", set: "2024", year: "2024"
  },
  {
    assertion: "The intensity of the magnetic field produced at the centre of a current carrying circular coil increases on increasing the number of turns in the coil.",
    reason: "The current that flows in each turn of the coil has the same magnitude and same direction and the magnetic field due to each turn just adds up.",
    answer: "A", set: "2024", year: "2024"
  },

  /* ── 2023C ── */
  {
    assertion: "A current carrying straight solenoid, when suspended freely rests in geographical north-south direction.",
    reason: "Earth behaves as a huge magnet which has the north pole towards the geographical south, whereas the current carrying solenoid behaves like a bar magnet.",
    answer: "A", set: "2023C", year: "2023C"
  },

  /* ── 2023 ── */
  {
    assertion: "A current carrying straight conductor experiences a force when placed perpendicular to the direction of magnetic field.",
    reason: "The net charge on a current carrying conductor is always zero.",
    answer: "B", set: "2023", year: "2023"
  },
  {
    assertion: "Magnetic field lines do not intersect each other.",
    reason: "Magnetic field lines are imaginary lines, the tangent to which at any point gives the direction of the field at that point.",
    answer: "B", set: "2023", year: "2023"
  },
  {
    assertion: "The strength of the magnetic field produced at the centre of a current carrying circular coil increases on increasing the number of turns in it.",
    reason: "The current in each circular turn has the same direction and the magnetic field due to each turn then just adds up.",
    answer: "A", set: "2023", year: "2023"
  },
  {
    assertion: "Two magnetic field lines around a current carrying straight wire do not intersect each other.",
    reason: "The magnitude of the magnetic field produced at a given point increases as the current through the wire increases.",
    answer: "B", set: "2023", year: "2023"
  },
  {
    assertion: "Magnetic fields interact with moving charges and not with charges at rest.",
    reason: "Charges produce magnetic field only when they move.",
    answer: "A", set: "2023", year: "2023"
  }
];

/* ─────────────────────────── 2 MARKS ─────────────────────────── */
window.pyqsData.two = [

  /* ── 2026 (existing – unchanged) ── */
  {
    question: "Draw the pattern of magnetic field produced by a current-carrying circular loop and name the factors on which the magnitude of the magnetic field due to a current-carrying circular coil depends.",
    answer: "The magnetic field lines around a current-carrying circular loop form concentric circular patterns near each part of the loop. At the centre, the field lines become nearly parallel and point in the same direction.<br><br><strong>Factors affecting the magnitude of magnetic field:</strong><br>1. Magnitude of current flowing through the coil.<br>2. Number of turns of the coil.<br>3. Radius (size) of the circular coil.",
    set: "31/7/1", year: "2026"
  },
  {
    question: "Draw the pattern of magnetic field lines produced by a straight current-carrying conductor and name the factors on which the magnitude of magnetic field due to it depends.",
    answer: "The magnetic field lines around a straight current-carrying conductor are concentric circles centred on the conductor. Their direction can be determined using the right-hand thumb rule.<br><br><strong>Factors affecting the magnitude of magnetic field:</strong><br>1. Magnitude of current flowing through the conductor.<br>2. Distance of the point from the conductor.",
    set: "31/7/2", year: "2026"
  },
  {
    question: "(a) Copy the diagrams 'a' and 'b' and mark the direction of the magnetic fields produced around the current-carrying conductors. <br>(b) Compare the strength of magnetic field at points (i) P and Q, and (ii) Q and R",
    image: "https://raw.githubusercontent.com/sudarshanreddy22/physics4fun/refs/heads/main/images/cbse/class%2010/magnetic-effects/magnetic-effects-2026-31-7-3-2m.png",
    imageWidth: "40%",
    answer: "",
    set: "31/7/3", year: "2026"
  },
  {
    question: "A fuse in electric circuit is rated 4 A. Can it be used with an electric heater of rating 2 kW, 200 V? Explain your answer.",
    answer: "",
    set: "31/4/1", year: "2026"
  },
  {
    question: "How is an electromagnet made? Write any two ways by which the strength of electromagnet can be increased.",
    answer: "",
    set: "31/4/1", year: "2026"
  },

  /* ── 2025 ── */
  {
    question: "In a straight conductor, the current is flowing vertically downwards. State the pattern of the magnetic field lines around the conductor. Name the rule which helps to determine the direction of the magnetic field.",
    answer: "",
    set: "31/4/1", year: "2025"
  },
  {
    question: "What are magnetic field lines? List two important properties of magnetic field lines.",
    answer: "",
    set: "31/4/1", year: "2025"
  },

  /* ── 2024 ── */
  {
    question: `<div class="q-part">(i) Two magnetic field lines do not intersect each other. Why?</div>
<div class="q-part">(ii) How is a uniform magnetic field in a given region represented? Draw a diagram in support of your answer.</div>`,
    answer: "",
    set: "2024", year: "2024"
  },
  {
    question: "Draw the pattern of magnetic field lines due to a current carrying straight conductor. Mark on it direction of current in the conductor and the direction of the magnetic field.",
    answer: "",
    set: "2024", year: "2024"
  },
  {
    question: "Write the shape of the magnetic field produced by a current carrying straight conductor. State the rule to find the direction of this field.",
    answer: "",
    set: "2024", year: "2024"
  },
  {
    question: "What will happen if an electric oven of rating 3 kW; 220 V is operated in a domestic electric circuit (220 V) that has a current rating of 10 A? Give reason to justify your answer.",
    answer: "",
    set: "2024", year: "2024"
  },

  /* ── 2023C ── */
  {
    question: "Differentiate between direct and alternating current. Name the type of current produced by the power plants in our country. Also state its frequency.",
    answer: "",
    set: "2023C", year: "2023C"
  },

  /* ── 2023 ── */
  {
    question: `<div class="q-part">(a) State Fleming's left-hand rule.</div>
<div class="q-part">(b) An electron enters a magnetic field at right angles to it as shown in the following diagram. Use Fleming's left-hand rule to determine the direction of force on the electron.</div>`,
    image: "https://raw.githubusercontent.com/sudarshanreddy22/physics4fun/refs/heads/main/images/cbse/class%2010/magnetic-effects/magnetic-effects-2023C-2m-magnetic-field.png",
    imageWidth: "30%",
    answer: "",
    set: "2023", year: "2023"
  },
  {
    question: "State the rule to determine the direction of a (a) magnetic field produced around a straight conductor carrying current and (b) force experienced by a current carrying conductor placed in a magnetic field.",
    answer: "",
    set: "2023", year: "2023"
  },
  {
    question: `<div class="q-part">(i) A magnetic compass shows a deflection when placed near a current carrying wire. How will the deflection of the compass get affected if the current in the wire is increased? Give reason.</div>
<div class="q-part">(ii) State Right hand thumb rule.</div>`,
    answer: "",
    set: "2022C", year: "2022C"
  },
  {
    question: "List two factors on which the strength of magnetic field at a point due to a current carrying straight conductor depends. State the rule that determines the direction of the magnetic field.",
    answer: "",
    set: "2022", year: "2022"
  },
  {
    question: `<div class="q-part">(i) Name and state the rule to determine the direction of force experienced by a current carrying straight conductor placed in a uniform magnetic field which is perpendicular to it.</div>
<div class="q-part">(ii) An alpha particle while passing through a magnetic field gets projected towards north. In which direction will an electron project when it passes through the same field in the same direction?</div>`,
    answer: "",
    set: "2022", year: "2022"
  },
  {
    question: `<div class="q-part">(i) What is a solenoid?</div>
<div class="q-part">(ii) Draw the pattern of magnetic field lines of the magnetic field produced by a solenoid through which a steady current flows.</div>`,
    answer: "",
    set: "2022", year: "2022"
  },
  {
    question: `<div class="q-part">(a) Name the poles P, Q, R and S of the magnets in the following figures 'a' and 'b'. [[image]]</div>
<div class="q-part">(b) State the inference drawn about the direction of magnetic field lines on the basis of these diagrams.</div>`,
    image: "https://raw.githubusercontent.com/sudarshanreddy22/physics4fun/refs/heads/main/images/cbse/class%2010/magnetic-effects/magnetic-effects-2022-2m-magnetic-poles.png",
    imageWidth: "40%",
    answer: "",
    set: "2022", year: "2022"
  },
  {
    question: "When is the force experienced by a current-carrying straight conductor placed in uniform magnetic field (a) Maximum; (b) Minimum?",
    answer: "",
    set: "2022", year: "2022"
  },
  {
    question: `<div class="q-part">As shown in the diagram an aluminum rod 'AB' is suspended horizontally between the two poles of a strong horse shoe magnet in such a way that the axis of rod is perpendicular to the lines of force. [[image]]</div>
<div class="q-part">State giving reason:</div>
<div class="q-subpart">(a) What is observed when a current is passed through the aluminum rod from end B to end A?</div>
<div class="q-subpart">(b) What change is observed in a situation in which the axis of the rod 'AB' is moved and aligned parallel to the magnetic field and current is passed in the rod?</div>`,
    image: "https://raw.githubusercontent.com/sudarshanreddy22/physics4fun/refs/heads/main/images/cbse/class%2010/magnetic-effects/magnetic-effects-2022-2m-foce-on-current-wire.png",
    imageWidth: "35%",
    answer: "",
    set: "2022", year: "2022"
  },

  /* ── 2019 ── */
  {
    question: "Draw magnetic field lines around a bar magnet.",
    answer: "",
    set: "2019", year: "2019"
  },
  {
    question: "Draw magnetic field lines in and around a current carrying straight solenoid.",
    answer: "",
    set: "2019", year: "2019"
  },
  {
    question: "List four properties of magnetic field lines.",
    answer: "",
    set: "2019", year: "2019"
  },

  /* ── 2014 ── */
  {
    question: `<div class="q-part">How is the strength of magnetic field near a straight current-conductor:</div>
<div class="q-subpart">(a) related to the strength of current in the conductor?</div>
<div class="q-subpart">(b) affected by changing the direction of flow of current in the conductor?</div>`,
    answer: "",
    set: "2014", year: "2014"
  },
  {
    question: "Why and when does a current carrying conductor kept in a magnetic field experience force? List the factors on which direction of this force depends.",
    answer: "",
    set: "2014", year: "2014"
  }
];

/* ─────────────────────────── 3 MARKS ─────────────────────────── */
window.pyqsData.three = [

  /* ── 2026 (existing – unchanged) ── */
  {
    question: "What is the use of fuse in domestic electric circuits? How is its role different from the role of a green coloured wire given in domestic electric circuits? What will happen if an electrician installs a fuse with higher-rated value than prescribed for a given electric circuit?",
    answer: "", set: "31/7/1", year: "2026"
  },
  {
    question: `<div class="q-part">(A) A vertical wire is carrying a current in the upward direction. It is placed in a magnetic field pointing towards the East direction. Find out the direction of force on the wire.</div>
<div class="q-part">(B) Out of the two current-carrying circular coils, coil 'A' has 10 turns while coil 'B' has 15 turns. Which of the two coils will produce a stronger magnetic field at its centre if the same current is flowing through both the coils? Explain with reason.</div>
<div class="q-part">(C) In the given figure, AB and CD are two magnetic field lines intersecting each other at point O. If a compass is placed at point O, what will happen? State your conclusions.</div>`,
    image: "https://raw.githubusercontent.com/sudarshanreddy22/physics4fun/refs/heads/main/images/cbse/class%2010/magnetic-effects/magnetic-effects-2026-31-8-1-3m.png",
    imageWidth: "30%",
    answer: "", set: "31/8/1", year: "2026"
  },
  {
    question: "Write any two precautions to be taken to avoid electrical accidents. State how these precautions prevent possible damage to the electric circuit.",
    answer: "", set: "31/8/1", year: "2026"
  },
  {
    question: `<div class="q-part">(a) Describe an activity to show that a current carrying conductor, placed in an external magnetic field experiences a force.</div>
<div class="q-part">(b) Imagine that you are sitting in a chamber with your back to one wall. An electron beam moving horizontally towards the front wall from the back wall is deflected by a strong magnetic field to your right side. Find the direction of the magnetic field.</div>`,
    answer: "", set: "31/1/1", year: "2026"
  },
  {
    question: `<div class="q-part">(a) The pattern of magnetic field due to a current carrying wire depends upon the shape made by that wire. Justify.</div>
<div class="q-part">(b) A current carrying straight wire AB is shown in the diagram. Out of X, Y and Z which point will show maximum magnetic field strength and why?</div>`,
    image: "https://raw.githubusercontent.com/sudarshanreddy22/physics4fun/refs/heads/main/images/cbse/class%2010/magnetic-effects/magnetic-effects-2026-31-1-1-3m.png",
    imageWidth: "30%",
    answer: "", set: "31/1/1", year: "2026"
  },
  {
    question: "[[image]] On the basis of the given circuit arrangement, answer the following questions:<br>(a) What happens to the rod AB when the key K is closed and why?<br>(b) Name and state the rule that determines this behaviour of the rod AB in the above situation.",
    image: "https://raw.githubusercontent.com/sudarshanreddy22/physics4fun/refs/heads/main/images/cbse/class%2010/magnetic-effects/magnetic-effects-2026-31-4-1-3m.png",
    imageWidth: "30%",
    answer: "", set: "31/4/1", year: "2026"
  },

 /* ── 2025 ── */
  {
    question: `<div class="q-part">As shown in the figure, a small aluminum rod AB is suspended horizontally between the poles of a strong horseshoe magnet. This rod is also connected with a battery and a key. Study the arrangement shown.</div>
     [[image]]
    <div class="q-part">(a) State Fleming's left-hand rule.</div>
    <div class="q-part">(b) Apply Fleming's left-hand rule to determine:</div>
    <div class="q-subpart">(i) What is observed when a current is passed from B to A in the rod?</div>
    <div class="q-subpart">(ii) What is observed when a current is passed from A to B in the rod?</div>
    <div class="q-subpart">(iii) What is observed when the rod AB is aligned parallel to the magnetic field and current is passed through it from B to A? Justify your answer in this case.</div>`,
    image: "https://raw.githubusercontent.com/sudarshanreddy22/physics4fun/refs/heads/main/images/cbse/class%2010/magnetic-effects/magnetic-effects-2025-31-S-1-3m-aluminium-rod.png",
    imageWidth: "30%",
    answer: "",
    set: "31/S/1",
    year: "2025"
  },
  {
    question: `<div class="q-part">(a) State the Right-hand thumb rule.</div>
<div class="q-part">(b) A steady current flows through a horizontal power line from east to west direction as shown in the figure. Apply right-hand thumb rule to determine the direction of magnetic field produced at a point directly above the wire. [[image]]</div>`,
    image: "https://raw.githubusercontent.com/sudarshanreddy22/physics4fun/refs/heads/main/images/cbse/class%2010/magnetic-effects/magnetic-effects-2025-31-S-2-3m-staright-wire.png",
    imageWidth: "30%",
    answer: "", set: "2025", year: "2025"
  },
  {
    question: `<div class="q-part">Consider a rectangular cardboard having two holes P and Q through which a current carrying circular loop has been inserted as shown in the diagram. [[image]]</div>
<div class="q-part">(a) Make this diagram on your answer sheet and draw three magnetic field lines, one each passing through the points 1 (near P), 2 (at the centre of the loop) and 3 (near Q).</div>
<div class="q-part">(b) List two factors on which the intensity of the magnetic field produced at the centre of the loop depends.</div>
<div class="q-part">(c) Name the rule you will apply to determine the direction of magnetic field produced due to a current carrying straight conductor.</div>`,
    image: "https://raw.githubusercontent.com/sudarshanreddy22/physics4fun/refs/heads/main/images/cbse/class%2010/magnetic-effects/magnetic-effects-2025-31-3-1-3m-circular-coil.png",
    imageWidth: "35%",
    answer: "", set: "31/3/1", year: "2025"
  },
  {
    question: `<div class="q-part">(a) Draw a labelled diagram to show the pattern of magnetic field lines on a horizontal white board due to a straight current carrying conductor passing perpendicular through its centre.</div>
<div class="q-part">(b) State the right hand thumb rule and check whether the directions marked on the diagram are in accordance with this rule.</div>`,
    answer: "", set: "31/3/2", year: "2025"
  },
  {
    question: `<div class="q-part">(a) Name and state the rule which determines the force on a current carrying conductor placed in a uniform magnetic field.</div>
    <div class="q-part">(b) Consider the following three diagrams in which the entry of a positive charge (+Q) in a magnetic field is shown. Identify giving reason the case in which the force experienced by the charge is (i) maximum (ii) minimum.</div>`,
    image: "https://raw.githubusercontent.com/sudarshanreddy22/physics4fun/refs/heads/main/images/cbse/class%2010/magnetic-effects/magnetic-effects-2025-31-3-3-3m-magnetic-field.PNG",
    imageWidth: "60%",
    answer: "", set: "31/3/3", year: "2025"
  },
  {
    question: `<div class="q-part">(a) "The third wire of earth connection is very important in domestic electric appliances." Justify this statement.</div>
<div class="q-part">(b) List two precautions to be taken to avoid the overloading of domestic electric circuits.</div>`,
    answer: "", set: "31/5/1", year: "2025"
  },
  {
    question: "What is short circuiting? State its possible causes. What is likely to happen if a domestic circuit gets short circuited? Give reason for the justification of your answer.",
    answer: "", set: "31/5/2", year: "2025"
  },
  {
    question: `<div class="q-part">Name and state the rule to determine the direction of a:</div>
<div class="q-subpart">(i) magnetic field produced around a straight conductor carrying a steady current.</div>
<div class="q-subpart">(ii) force experienced by a current carrying straight conductor placed perpendicular to a uniform magnetic field.</div>`,
    answer: "", set: "31(B)", year: "2025"
  },

  /* ── 2024C ── */
  {
    question: `<div class="q-part">(a) State (i) right-hand thumb rule, and (ii) Fleming's left-hand rule.</div>
<div class="q-part">(b) Using Fleming's left-hand rule determine the direction of force experienced by a proton, which enters vertically downwards in a uniform magnetic field acting horizontally from west to east. [[image]]</div>`,
    image: "https://raw.githubusercontent.com/sudarshanreddy22/physics4fun/refs/heads/main/images/cbse/class%2010/magnetic-effects/magnetic-effects-2024C-3m-magnetic-field.png",
    imageWidth: "30%",
    answer: "", set: "2024C", year: "2024C"
  },
  {
    question: `<div class="q-part">(a) Draw the pattern of magnetic field lines around a current carrying straight conductor through which current is flowing vertically upward. Mark the direction of the field lines.</div>
<div class="q-part">(b) An alpha particle enters a uniform magnetic field at right angles to it as shown in the diagram. [[image]]</div>
<div class="q-subpart">(i) Name the rule which can help in determining the direction of force acting on the alpha particle in this case.</div>
<div class="q-subpart">(ii) Apply this rule and find the direction of force on the alpha particle.</div>`,
    image: "https://raw.githubusercontent.com/sudarshanreddy22/physics4fun/refs/heads/main/images/cbse/class%2010/magnetic-effects/magnetic-effects-2024C-3m-magnetic-field2.png",
    imageWidth: "30%",
    answer: "", set: "2024C", year: "2024C"
  },

  /* ── 2024 ── */
  {
    question: `<div class="q-part">Name and state the rule to determine the direction of a:</div>
<div class="q-subpart">(i) magnetic field produced around a current carrying straight conductor.</div>
<div class="q-subpart">(ii) force experienced by a current carrying straight conductor placed in a magnetic field which is perpendicular to it.</div>`,
    answer: "", set: "2024", year: "2024"
  },
  {
    question: `<div class="q-part">(i) Name two safety measures commonly used in electric circuits and appliances.</div>
<div class="q-part">(ii) The power rating of an electric oven is 220 V; 2 kW. If it is used in a domestic electric circuit of current rating of 5 A, what result do you expect? Justify your answer with calculation.</div>`,
    answer: "", set: "2024", year: "2024"
  },
  {
    question: "Draw a diagram to show the pattern of magnetic field lines on a horizontal sheet of paper due to a straight conductor passing through its centre and carrying current vertically upward. Mark the direction of the current and the magnetic field lines.",
    answer: "", set: "2024", year: "2024"
  },
  {
    question: `<div class="q-part">(a) State Fleming's left hand rule. Apply this rule to determine the direction of force experienced by a straight current carrying conductor AB placed in a uniform magnetic field as shown in the figure. [[image]]</div>
<div class="q-part">(b) What will happen to an electron which enters in the same field in the same direction in which the current is flowing in the conductor AB? Give reason to justify your answer.</div>`,
    image: "https://raw.githubusercontent.com/sudarshanreddy22/physics4fun/refs/heads/main/images/cbse/class%2010/magnetic-effects/magnetic-effects-2024-3m-magnetic-field.png",
    imageWidth: "30%",
    answer: "", set: "2024", year: "2024"
  },
  {
    question: "Define the term solenoid. Draw the pattern of magnetic field lines around a current carrying solenoid. State how this magnetic field can be used to magnetise a piece of magnetic material.",
    answer: "", set: "2024", year: "2024"
  },
  {
    question: "Explain in brief the function of an electric fuse in a domestic circuit. An electric heater of current rating 3 kW; 220 V is to be operated in an electric circuit of rating 5 A. What should be the minimum rating of the fuse?",
    answer: "", set: "2024", year: "2024"
  },
  {
    question: `<div class="q-part">(a) A student fixes a sheet of white paper on a drawing board. He places a bar magnet in the centre of it. He sprinkles some iron filings uniformly around the bar magnet. Then he taps the board gently and observes that the iron filings arrange themselves in a particular pattern.</div>
<div class="q-subpart">(a) Why do iron filings arrange in a particular pattern?</div>
<div class="q-subpart">(b) What does the crowding of iron filings at the ends of the magnet indicate?</div>
<div class="q-subpart">(c) What do the lines, along which the iron filings align, represent?</div>
<div class="q-subpart">(d) If the student places a cardboard horizontally in a current carrying solenoid and repeats the above activity, in what pattern would the iron filings arrange? State the conclusion drawn from this observation.</div>`,
    answer: "", set: "2024", year: "2024"
  },
  {
    question: `<div class="q-part">(a) How is a solenoid prepared? Differentiate between a circular coil and a solenoid.</div>
<div class="q-part">(b) Draw the pattern of the magnetic field lines inside a current carrying solenoid. What does this pattern indicate?</div>`,
    answer: "", set: "2024", year: "2024"
  },
  {
    question: `<div class="q-part">(a) What happens when a bundle of wires of soft iron is placed inside the coil of a solenoid carrying a steady current? Name the device obtained. Why is it called so?</div>
<div class="q-part">(b) Draw the magnetic field lines inside a current carrying solenoid. What does this pattern of magnetic field lines indicate?</div>`,
    answer: "", set: "2024", year: "2024"
  },
  {
    question: `"Earth wire is a safety measure in domestic electric circuits." Justify this statement explaining its role in case of accidental leakage of electric appliances.`,
    answer: "", set: "2024", year: "2024"
  },
  {
    question: `<div class="q-part">(i) How does an electric fuse prevent the circuit and the appliances from possible damage due to short circuiting or overloading?</div>
<div class="q-part">(ii) How is the type of current used in household supply different from the one given by dry cells or storage batteries?</div>
<div class="q-part">(iii) For distant transmission of electric power, an alternating current (AC) is considered to be advantageous over direct current (DC). Why?</div>`,
    answer: "", set: "2024", year: "2024"
  },
  {
    question: `<div class="q-part">(i) A straight conductor is suspended horizontally with its axis perpendicular to the magnetic field of a strong horseshoe magnet. The conductor gets displaced towards the right when current is passed through it. What will happen to the displacement of the conductor if the:</div>
<div class="q-subpart">(1) Polarity of the horseshoe magnet is reversed?</div>
<div class="q-subpart">(2) Direction of current in the conductor is reversed?</div>
<div class="q-subpart">(3) Current through the conductor is increased?</div>
<div class="q-part">(ii) Name and state the rule for determining the direction of force on a current carrying conductor placed in a magnetic field.</div>`,
    answer: "", set: "2024", year: "2024"
  },

  /* ── 2023C ── */
  {
    question: `<div class="q-part">(i) Differentiate between a solenoid and a circular coil.</div>
<div class="q-part">(ii) Explain how a solenoid can be made in a school laboratory.</div>
<div class="q-part">(iii) Write one use of the strong magnetic field produced inside a current carrying solenoid.</div>`,
    answer: "", set: "2023C", year: "2023C"
  },

  /* ── 2023 ── */
  {
    question: `<div class="q-part">With the help of a labelled circuit diagram, illustrate the pattern of the magnetic field lines of the magnetic field produced around a straight current carrying conductor. Explain how the strength of magnetic field produced depends upon the current through the conductor.</div>
<div class="q-part">Based on the following diagrams, identify the case in which the force will be: [[image]]</div>
<div class="q-subpart">(1) maximum and (2) minimum respectively. Give reason for your answer.</div>`,
    image: "https://raw.githubusercontent.com/sudarshanreddy22/physics4fun/refs/heads/main/images/cbse/class%2010/magnetic-effects/magnetic-effects-2023-3m-magnetic-field.png",
    imageWidth: "45%",
    answer: "", set: "2023", year: "2023"
  },
  {
    question: "Explain the meaning of overloading of an electrical circuit. List two possible causes due to which overloading may occur in household circuits. Write one preventive measure that should be taken to avoid overloading of circuits.",
    answer: "", set: "2023", year: "2023"
  },
  {
    question: "What is a solenoid? Draw a diagram to show the pattern of magnetic field around a current carrying solenoid. Name the region of uniform magnetic field.",
    answer: "", set: "2023", year: "2023"
  },
  {
    question: `<div class="q-part">(a) List two factors on which the magnitude of magnetic field produced by a current carrying straight conductor depends.</div>
<div class="q-part">(b) State the rule which determines the direction of magnetic field in the above case.</div>
<div class="q-part">(c) Draw the pattern of magnetic field lines produced in this case.</div>`,
    answer: "", set: "2023", year: "2023"
  },
  {
    question: `<div class="q-part">(i) Why is an alternating current (A.C.) considered to be advantageous over direct current (D.C.) for the long distance transmission of electric power?</div>
<div class="q-part">(ii) How is the type of current used in household supply different from the one given by a battery of dry cells?</div>
<div class="q-part">(iii) How does an electric fuse prevent the electric circuit and the appliances from a possible damage due to short circuiting or overloading?</div>`,
    answer: "", set: "2023", year: "2023"
  },
  {
    question: `<div class="q-part">For the current carrying solenoid as shown below, draw magnetic field lines and giving reason explain that out of the three points A, B and C at which point the field strength is maximum and at which it is minimum. [[image]]</div>`,
    image: "https://raw.githubusercontent.com/sudarshanreddy22/physics4fun/refs/heads/main/images/cbse/class%2010/magnetic-effects/magnetic-effects-2023-3m-solenoid.png",
    imageWidth: "35%",
    answer: "", set: "2023", year: "2023"
  },
  {
    question: `<div class="q-part">(i) A straight cylindrical conductor is suspended with its axis perpendicular to the magnetic field of a horse-shoe magnet. The conductor gets displaced towards left when a current is passed through it. What will happen to the displacement of the conductor if the:</div>
<div class="q-subpart">(1) current through it is increased?</div>
<div class="q-subpart">(2) horse-shoe magnet is replaced by another stronger horse-shoe magnet?</div>
<div class="q-subpart">(3) direction of current through it is reversed?</div>
<div class="q-part">(ii) Name and state the rule for determining the direction of force on a current carrying conductor in a magnetic field.</div>`,
    answer: "", set: "2023", year: "2023"
  },
  {
    question: "Draw the pattern of the magnetic field produced around a vertical current carrying straight conductor passing through a horizontal cardboard. Mark the direction of current and the direction of the magnetic field lines.",
    answer: "", set: "2023", year: "2023"
  },
  {
    question: "What is a solenoid? When does a solenoid behave as a magnet? Draw the pattern of the magnetic field produced inside it showing the directions of the magnetic field lines.",
    answer: "", set: "2023", year: "2023"
  },
  {
    question: "What is a solenoid? How does a current carrying solenoid behave when suspended freely and why? Give its one main use.",
    answer: "", set: "2023", year: "2023"
  },
  {
    question: `<div class="q-part">(i) Draw the pattern of magnetic field lines of:</div>
<div class="q-subpart">(1) a current carrying solenoid</div>
<div class="q-subpart">(2) a bar magnet</div>
<div class="q-part">(ii) List two distinguishing features between the two fields.</div>`,
    answer: "", set: "2023", year: "2023"
  },

  /* ── 2022C ── */
  {
    question: `<div class="q-part">(i) What is a magnetic needle? Why does a magnetic needle get deflected when brought near a current carrying straight conductor?</div>
<div class="q-part">(ii) State right hand thumb rule.</div>`,
    answer: "", set: "2022C", year: "2022C"
  },
  {
    question: `<div class="q-part">(i) The magnetic field in a region is represented by equidistant parallel lines. What do such lines indicate?</div>
<div class="q-part">(ii) Imagine that you are sitting in an examination room with your back to one wall. An electron beam moving horizontally from the back wall towards the front wall is deflected towards your right by a strong magnetic field. Find the direction of the magnetic field.</div>
<div class="q-part">(iii) State the rule which you have applied in determining the direction of the magnetic field in this case.</div>`,
    answer: "", set: "2022C", year: "2022C"
  },

  /* ── 2022 ── */
  {
    question: "What is a Solenoid? Draw the pattern of the magnetic field lines around a current carrying solenoid. Mark on the pattern the region where the magnetic field is uniform.",
    answer: "", set: "2022", year: "2022"
  },
  {
    question: `<div class="q-part">(a) Draw the pattern of magnetic field lines around a bar magnet. Mark the position of North Pole, South Pole and the places where the magnetic field is strongest.</div>
<div class="q-part">(b) Why do the magnetic field lines not intersect each other?</div>`,
    answer: "", set: "2022", year: "2022"
  },
  {
    question: `<div class="q-part">(a) Draw the pattern of magnetic field lines produced by a current carrying circular loop showing the direction of current in the loop and the direction of the magnetic field lines.</div>
<div class="q-part">(b) State the rule which can be applied to know the direction of magnetic field lines in the above case.</div>`,
    answer: "", set: "2022", year: "2022"
  },
  {
    question: `<div class="q-part">(i) What is a Solenoid? What does the divergence of magnetic field lines near the ends of a current carrying solenoid indicate?</div>
<div class="q-part">(ii) How is an electromagnet made using a current carrying solenoid?</div>`,
    answer: "", set: "2022", year: "2022"
  },

  /* ── 2020C ── */
  {
    question: `<div class="q-part">Study the diagram given below and answer the questions that follow: [[image]]</div>
<div class="q-subpart">(a) Why do the iron filings arrange in such a pattern?</div>
<div class="q-subpart">(b) What does this pattern demonstrate?</div>
<div class="q-subpart">(c) Why do the iron filings near the bar magnet seem to align in the shape of closed curves?</div>`,
    image: "https://raw.githubusercontent.com/sudarshanreddy22/physics4fun/refs/heads/main/images/cbse/class%2010/magnetic-effects/magnetic-effects-2020C-3m-bar-magnet-field.png",
    imageWidth: "25%",
    answer: "", set: "2020C", year: "2020C"
  },

  /* ── 2020 ── */
  {
    question: "What is a solenoid? Draw the pattern of magnetic field lines due to a current carrying solenoid. What does the field pattern inside the solenoid indicate? State one use of this field.",
    answer: "", set: "2020", year: "2020"
  },
  {
    question: `<div class="q-part">Give reasons for the following:</div>
<div class="q-subpart">(i) There is either a convergence or a divergence of magnetic field lines near the ends of a current carrying straight solenoid.</div>
<div class="q-subpart">(ii) The current carrying solenoid when suspended freely rests along a particular direction.</div>
<div class="q-subpart">(iii) The burnt out fuse should be replaced by another fuse of identical rating.</div>`,
    answer: "", set: "2020", year: "2020"
  },
  {
    question: `<div class="q-part">(a) Draw the pattern of magnetic field lines due to a magnetic field through and around a current carrying circular loop.</div>
<div class="q-part">(b) Name and state the rule to find out the direction of magnetic field inside and around the loop.</div>`,
    answer: "", set: "2020", year: "2020"
  },
  {
    question: "What is a solenoid? What does the magnetic field pattern inside the solenoid indicate? State how this field can be utilised to make an electromagnet.",
    answer: "", set: "2020", year: "2020"
  },
  {
    question: "What is overloading and short circuiting? State the function of earth wire in a domestic circuit.",
    answer: "", set: "2020", year: "2020"
  },

  /* ── 2019C ── */
  {
    question: "Name two safety measures used in electric circuits and appliances. When does an electric short circuit occur and how can it be prevented? State briefly",
    answer: "", set: "2019C", year: "2019C"
  },
  {
    question: "The following diagram shows two parallel straight conductors carrying same current. Copy the diagram and draw the pattern of the magnetic field lines around them showing their direction. [[image]]",
    image: "https://raw.githubusercontent.com/sudarshanreddy22/physics4fun/refs/heads/main/images/cbse/class%2010/magnetic-effects/magnetic-effects-2019-3m-parallel-wires.png",
    imageWidth: "10%",
	answer: "", set: "2019C", year: "2019C"
  },
  
  
  {
    question: "State right-hand thumb rule to determine the direction of magnetic field around a current carrying conductor. Apply this rule to find the direction of magnetic field inside and outside a current-carrying solenoid.",
    answer: "", set: "2019C", year: "2019C"
  },

  /* ── 2019 ── */
  {
    question: `<div class="q-part">Draw the pattern of the field lines of the magnetic field around a current carrying straight conductor passing through and held perpendicular to a horizontal cardboard. State right-hand thumb rule and use it to mark the direction of the field lines.</div>
<div class="q-part">Magnetic field lines are shown in the given diagram. A student makes a statement that the magnetic field at 'A' is stronger than at 'B'. Justify this statement. Also redraw the diagram showing the direction of the field at A and B. [[image]]</div>`,
    answer: "", set: "2019", year: "2019"
  },
  {
    question: "We know that an electric current through a metallic conductor produces a magnetic field around it. Explain giving reason whether a similar magnetic field will be produced around a thin beam of moving alpha particles.",
    answer: "", set: "2019", year: "2019"
  },

  /* ── 2016 ── */
  {
    question: `<div class="q-part">State whether an alpha particle will experience any force in a magnetic field if (alpha particles are positively charged particles):</div>
<div class="q-subpart">(i) it is placed in the field at rest.</div>
<div class="q-subpart">(ii) it moves in the magnetic field parallel to field lines.</div>
<div class="q-subpart">(iii) it moves in a magnetic field perpendicular to field lines.</div>
<div class="q-part">Justify your answer in each case.</div>`,
    answer: "", set: "2016", year: "2016"
  },

  /* ── 2015 ── */
  {
    question: `<div class="q-part">What are magnetic field lines? Justify the following statements:</div>
<div class="q-subpart">(a) Two magnetic field lines never intersect each other.</div>
<div class="q-subpart">(b) Magnetic field lines are closed curves.</div>`,
    answer: "", set: "2015", year: "2015"
  },
  {
    question: `<div class="q-part">With the help of a diagram of experimental setup describe an activity to show that the force acting on a current carrying conductor placed in a magnetic field increases with increase in current.</div>
<div class="q-part">(a) An electric fuse of rating 3 A is connected in a circuit in which an electric iron of power 1.5 kW is connected which operates at 220 V. What would happen? Explain.</div>
<div class="q-part">(b) Which effect of electric current is utilised in the working of an electrical fuse?</div>
<div class="q-part">(c) Name two safety measures taken in domestic circuits.</div>`,
    answer: "", set: "2015", year: "2015"
  }
];

/* ─────────────────────────── 4 MARKS ─────────────────────────── */
window.pyqsData.four = [

  /* ── 2026 (existing – unchanged) ── */
  {
    question: `<div class="q-part">Read the following passage and answer the questions that follow:</div>
<div class="q-part">Bhoumik was playing with a magnetic compass near a current carrying spring-like device. He observed that the compass needle shows deflection whenever he goes close to the device. After observing it, he started running around the device. Now, he observed that the compass needle is continuously changing its direction and tries to orient itself along the North-South direction of the Earth.</div>
<div class="q-subpart">(i) What is the similarity in the behaviour of a freely suspended bar magnet and a magnetic compass?</div>
<div class="q-subpart">(ii) How can the magnitude and direction of the magnetic field of a solenoid be changed?</div>
<div class="q-subpart">(iii) (a) Compare the magnetic field due to a current-carrying solenoid and a current-carrying straight wire made by stretching a solenoid.</div>
<div class="q-part" style="text-align:center;font-weight:700;">OR</div>
<div class="q-subpart">(iii) (b) When a moving electron enters in a magnetic field, what will happen to its motion? State the law required to explain your observation of moving electron in a magnetic field.</div>`,
    set: "31(B)", year: "2026C"
  },
  {
    question: `<div class="q-part">Read the following passage and answer the questions that follow:</div>
<div class="q-part">H.C. Oersted demonstrated that every current-carrying wire produces magnetic field around it. The pattern of the magnetic field depends upon the geometrical structure the current carrying wire is folded into. When a current-carrying wire is kept in a magnetic field, it experiences a force. Magnitude of this force is maximum when direction of magnetic field is at right angles to the current-carrying wire. Some rules to determine the direction of magnetic field and force were given by scientists Maxwell and Fleming.</div>
<div class="q-subpart">(a) What is the direction of magnetic field inside and outside a solenoid?</div>
<div class="q-subpart">(b) Same electric current is flowing through three identical wires A, B and C. If wires A, B and C are making respectively angles 30°, 60° and 270° with the magnetic field, which of the wires will experience maximum force and why?</div>
<div class="q-subpart">(c) (i) Name and state the law which is required to find out the direction of force acting on a current carrying wire, kept in a magnetic field.</div>
<div class="q-part" style="text-align:center;font-weight:700;">OR</div>
<div class="q-subpart">(c) (ii) Name and state the law which is required to find out the direction of magnetic field around the current carrying straight conductor.</div>`,
    set: "31(B)", year: "2026"
  },

  /* ── 2025 ── */
  {
    question: `<div class="q-part">(i) Draw the pattern of the magnetic field lines for the two parallel straight conductors carrying current of same magnitude and in the same direction. [[image]]</div>
<div class="q-part">(ii) In our houses we receive A.C. electric power of 220 V. In electric iron or electric heater cables having three wires with insulation of three different colours come from the mains.</div>
<div class="q-subpart">(a) What are these three different wires called? Name them colourwise.</div>
<div class="q-subpart">(b) What is the potential difference between the red wire and the black wire?</div>
<div class="q-subpart">(c) What is the role of the wire with green insulation in case of accidental leakage of electric current to the metallic body of an electrical appliance?</div>`,
    image: "https://raw.githubusercontent.com/sudarshanreddy22/physics4fun/refs/heads/main/images/cbse/class%2010/magnetic-effects/magnetic-effects-2025-31-4-1-parallel-conductors.png",
    imageWidth: "30%",
    answer: "", set: "31/4/1", year: "2025"
  },
  {
    question: `<div class="q-part">By using the given experimental set-up, how can it be shown that: [[image]]</div>
<div class="q-subpart">(a) a force is exerted on the current-carrying conductor AB when it is placed in a magnetic field.</div>
<div class="q-subpart">(b) the direction of force can be reversed in two ways.</div>
<div class="q-part">(ii) When will the magnitude of the force be highest?</div>
<div class="q-part">(iii) State Fleming's left hand rule.</div>`,
    image: "https://raw.githubusercontent.com/sudarshanreddy22/physics4fun/refs/heads/main/images/cbse/class%2010/magnetic-effects/magnetic-effects-2025-31-4-1-setup.png",
    imageWidth: "35%",
    answer: "", set: "31/4/1", year: "2025"
  },

  /* ── 2022C (Case Based) ── */
  {
    question: `<div class="q-part">In our homes, we receive the supply of electric power through a main supply also called mains, either supported through overhead electric poles or by underground cables.</div>
<div class="q-subpart">(a) Write the colours of the insulation covers of the line wires through which supply comes to our homes.</div>
<div class="q-subpart">(b) What should be the current rating of the electric circuit (220 V) so that an electric iron of 1 kW power rating can be operated?</div>
<div class="q-subpart">(c) (i) What is the function of the earth wire? State the advantage of the earth wire in domestic electric appliances such as electric iron.</div>
<div class="q-part" style="text-align:center;font-weight:700;">OR</div>
<div class="q-subpart">(c) (ii) List two precautions to be taken to avoid electrical accidents. State how these precautions prevent possible damage to the circuit/appliance.</div>`,
    answer: "", set: "31/1/1", year: "2022C"
  },
  {
    question: `<div class="q-part">In order to obtain magnetic field lines around a bar magnet, a student performed an activity using a magnetic compass and a bar magnet. The magnet was placed on a sheet of paper. [[image]]</div>
<div class="q-subpart">(a) By convention, the field lines emerge from north and merge at south pole. Why? Give reason.</div>
<div class="q-subpart">(b) State the relationship between strength of the magnetic field and the degree of closeness of the field lines.</div>
<div class="q-subpart">(c) (A) (i) No two field lines can ever intersect each other. Give reason.<br>(ii) The magnetic field in a given region is uniform. Draw a diagram to represent it.</div>
<div class="q-part" style="text-align:center;font-weight:700;">OR</div>
<div class="q-subpart">(c) (B) Draw the pattern of the magnetic field lines through and around a current carrying solenoid. What does the pattern of field lines inside the solenoid represent?</div>`,
    image: "https://raw.githubusercontent.com/sudarshanreddy22/physics4fun/refs/heads/main/images/cbse/class%2010/magnetic-effects/magnetic-effects-2022c-bar-magnet-activity.png",
    imageWidth: "40%",
    answer: "", set: "31/1/1", year: "2022C"
  },
  {
    question: `<div class="q-part">A student was asked to perform an experiment to study the force on a current carrying conductor in a magnetic field. He took a small aluminum rod AB, a strong horseshoe magnet, a battery and a switch. [[image]]</div>
<div class="q-subpart">(i) Why does the rod get displaced on passing current through it?</div>
<div class="q-subpart">(ii) State the condition under which the displacement of the rod is largest for the same magnitude of current flowing through it.</div>
<div class="q-subpart">(iii) State the rule that determines the direction of the force on the conductor AB.</div>
<div class="q-subpart">(iv) If the U shaped magnet is held vertically and the aluminum rod is suspended horizontally with its end B towards due north, then on passing current through it from end A to end B, in which direction will the rod get displaced?</div>
<div class="q-subpart">(v) In the above experiment set up, when current is passed through the rod, it gets displaced towards the left. What will happen to the displacement if the polarity of the magnet is reversed?</div>
<div class="q-subpart">(vi) Name any two devices that use current carrying conductors and magnetic field.</div>
<div class="q-part" style="text-align:center;font-weight:700;">OR</div>
<div class="q-subpart">(vi) Draw the pattern of magnetic field lines produced around a current carrying straight conductor held vertically on a horizontal cardboard. Indicate the direction of the current and the magnetic field.</div>`,
    image: "https://raw.githubusercontent.com/sudarshanreddy22/physics4fun/refs/heads/main/images/cbse/class%2010/magnetic-effects/magnetic-effects-2022-aluminium-rod.png",
    imageWidth: "35%",
    answer: "", set: "31/2/3", year: "2022C"
  }
];

/* ─────────────────────────── 5 MARKS ─────────────────────────── */
window.pyqsData.five = [

  /* ── 2026 (existing – unchanged) ── */
  {
    question: `
      <div class="q-part">(i) State the rule which gives the direction of force acting on a current-carrying conductor placed in a magnetic field.</div>
      <div class="q-part">(ii) What is a fuse? Why is it called a safety device?</div>
      <div class="q-part">(iii) Why are electrical appliances with metallic bodies connected to the mains through a three-pin plug, whereas an electric bulb is connected with a two-pin plug?</div>
      <div class="q-part">(iv) What will be the direction of force experienced by the conductor AB due to the magnetic field, when current flows in the direction shown? Name the law you applied to find the direction.</div>
    `,
    image: "https://raw.githubusercontent.com/sudarshanreddy22/physics4fun/refs/heads/main/images/cbse/class%2010/magnetic-effects/magnetic-effects-2026-31-2-1-5m.png",
    imageWidth: "30%",
    answer: "", set: "31/2/1", year: "2026"
  },
  {
    question: `
      <div class="q-part">(i) Draw the pattern of magnetic field lines through and around a current-carrying circular loop.</div>
      <div class="q-part">(ii) State the rule to find out the direction of the magnetic field inside and around the circular loop.</div>
      <div class="q-part">(iii) Give reasons:</div>
      <div class="q-subpart">(I) Why should a burnt-out fuse be replaced by another fuse of identical rating only, in an electric circuit?</div>
      <div class="q-subpart">(II) Why is soft iron-core used in making an electromagnet?</div>
    `,
    answer: "", set: "31/2/1", year: "2026"
  },
  {
    question: `
      <div class="q-part">(i) State the rules to determine the following:</div>
      <div class="q-subpart">(I) Direction of magnetic field produced around a current-carrying straight conductor.</div>
      <div class="q-subpart">(II) Direction of force experienced by a current-carrying straight conductor placed in a magnetic field which is perpendicular to it.</div>
      <div class="q-part">(ii) (I) Draw the magnetic field lines due to a current-carrying solenoid.</div>
      <div class="q-part">(II) Three points A, B and C are marked in the given diagram of the current-carrying solenoid. Out of the three points A, B and C, at which point is the magnetic field strength maximum and at which point is it minimum?</div>
    `,
    image: "https://raw.githubusercontent.com/sudarshanreddy22/physics4fun/refs/heads/main/images/cbse/class%2010/magnetic-effects/magnetic-effects-2026-31-2-2-5m_1.png",
    imageWidth: "30%",
    answer: "", set: "31/2/2", year: "2026"
  },
  {
    question: `
      <div class="q-part">(i) (I) In the given circuit diagram, a battery B, a key K, a resistance R and a thick copper wire XY are connected in series and a compass is placed near the wire. What is the purpose of this arrangement?</div>
      <div class="q-part">(II) What conclusion do you draw from it? [[image]]</div>
      <div class="q-part">(ii) Give reasons:</div>
      <div class="q-subpart">(I) There is either a convergence or a divergence of magnetic field lines near the ends of a current-carrying straight solenoid.</div>
      <div class="q-subpart">(II) The current-carrying solenoid, when suspended freely, aligns along a particular direction.</div>
      <div class="q-subpart">(III) The burnt-out fuse should be replaced by another fuse of identical rating.</div>
    `,
    image: "https://raw.githubusercontent.com/sudarshanreddy22/physics4fun/refs/heads/main/images/cbse/class%2010/magnetic-effects/magnetic-effects-2026-31-2-2-5m_2.png",
    imageWidth: "40%",
    answer: "", set: "31/2/2", year: "2026"
  },
  {
    question: `[[image]]
      <div class="q-part">(i) The magnetic field lines due to two bar magnets X and Y are shown in the given diagram. If the magnet X is displaced towards magnet Y, will there be repulsion or attraction between them? Justify.</div>
      <div class="q-part">(ii) A metallic conductor is suspended perpendicular to the magnetic field of a horseshoe magnet. The conductor gets displaced towards the left when a current is passed through it. What will be the effect on displacement of conductor if the:</div>
      <div class="q-subpart">(I) Current through the conductor is increased?</div>
      <div class="q-subpart">(II) Horseshoe magnet is replaced by another stronger horseshoe magnet?</div>
      <div class="q-subpart">(III) Direction of current through the conductor is reversed?</div>
    `,
    image: "https://raw.githubusercontent.com/sudarshanreddy22/physics4fun/refs/heads/main/images/cbse/class%2010/magnetic-effects/magnetic-effects-2026-31-2-3-5m.png",
    imageWidth: "60%",
    answer: "", set: "31/2/3", year: "2026"
  },
  {
    question: `
      <div class="q-part">(i) Draw a schematic diagram of a domestic electric circuit which includes the following devices:</div>
      <div class="q-subpart">(I) A fuse</div>
      <div class="q-subpart">(II) A power meter</div>
      <div class="q-subpart">(III) One light point</div>
      <div class="q-subpart">(IV) A power plug</div>
      <div class="q-part">(ii) Why is it necessary to connect an earth wire to the electrical appliances having metallic covers?</div>
    `,
    answer: "", set: "31/2/3", year: "2026"
  },
  {
    question: `
      <div class="q-part">(i) What is a solenoid? Draw a diagram showing the magnetic field pattern due to a current-carrying solenoid inside and outside.</div>
      <div class="q-part">(ii) Name any two factors on which the magnitude of the magnetic field due to a current-carrying solenoid depends.</div>
      <div class="q-part">(iii) A current-carrying solenoid is stretched and converted into a straight wire carrying current. Draw a diagram showing the magnetic field pattern around it and mark the direction of the magnetic field.</div>`,
    answer: "", set: "31/3/1", year: "2026"
  },
  {
    question: `
    <div class="q-part">(i) With the help of a diagram, show that a current-carrying conductor placed in an external magnetic field experiences a force. Indicate the direction of the field, current and force clearly.</div>
    <div class="q-part">(ii) The diagram given below shows an electron moving in a uniform magnetic field.</div>
    [[image]]
    <div class="q-subpart">(I) What will be the direction of the force acting on the electron?</div>
    <div class="q-subpart">(II) What will happen to the direction of the force acting on the electron, if the direction of the magnetic field as well as the direction of motion of the electron, both are reversed?</div>
  `,
    image: "https://raw.githubusercontent.com/sudarshanreddy22/physics4fun/refs/heads/main/images/cbse/class%2010/magnetic-effects/magnetic-effects-2026-31-3-1-5m.png",
    imageWidth: "30%",
    answer: "", set: "31/3/1", year: "2026"
  },
  {
    question: `
      <div class="q-part">(i) Write the name and statement of the rule used to determine the direction of the:</div>
      <div class="q-subpart">(I) Force experienced by a straight current-carrying conductor placed in a uniform magnetic field perpendicular to the field.</div>
      <div class="q-subpart">(II) Magnetic field produced around a straight conductor carrying electric current.</div>
      <div class="q-part">(ii) Differentiate between the magnetic field due to a bar magnet and the magnetic field due to a current-carrying solenoid.</div>
    `,
    answer: "", set: "31/3/2", year: "2026"
  },
  {
    question: `
      <div class="q-part">(i) With the help of a diagram, describe an activity in brief to show that a current-carrying straight conductor produces a magnetic field around it.</div>
      <div class="q-part">(ii) Two straight current-carrying conductors (A) and (B) are shown in the figures below: [[image]]</div>
      <div class="q-subpart">(I) Mark the direction of the magnetic fields around these current-carrying conductors (A) and (B).</div>
      <div class="q-subpart">(II) Compare the strengths of magnetic fields produced (1) at Points P and Q and at (2) Points Q and R</div>
    `,
    image: "https://raw.githubusercontent.com/sudarshanreddy22/physics4fun/refs/heads/main/images/cbse/class%2010/magnetic-effects/magnetic-effects-2026-31-3-2-5m.png",
    imageWidth: "50%",
    answer: "", set: "31/3/2", year: "2026"
  },
  {
    question: `
      <div class="q-part">(i) A person was repairing an electric heater. He observed that there were three different connecting wires of three different colours in the cable attached to the heater.</div>
      <div class="q-subpart">(I) What are these three different wires called? Name them colourwise.</div>
      <div class="q-subpart">(II) What is the value of standard potential difference at which electricity is supplied in Indian homes for lighting?</div>
      <div class="q-part">(ii) What is the role of:</div>
      <div class="q-subpart">(I) Earthing</div>
      <div class="q-subpart">(II) Fuse</div>
      <div class="q-part">in domestic electric circuits?</div>
    `,
    answer: "", set: "31/3/3", year: "2026"
  },
  {
    question: `
      <div class="q-part">(i) Write the name and statement of the rule used to determine the direction of the:</div>
      <div class="q-subpart">(I) Force experienced by a straight current-carrying conductor placed in a uniform magnetic field perpendicular to the field.</div>
      <div class="q-subpart">(II) Magnetic field produced around a straight conductor carrying electric current.</div>
      <div class="q-part">(ii) Two straight current-carrying conductors (A) and (B) are shown in the figures below: [[image]]</div>
      <div class="q-subpart">(I) Mark the direction of the magnetic fields around these current-carrying conductors (A) and (B).</div>
      <div class="q-subpart">(II) Compare the strengths of magnetic fields produced at (1) points P and Q and (2) at points Q and R qualitatively.</div>
    `,
    image: "https://raw.githubusercontent.com/sudarshanreddy22/physics4fun/refs/heads/main/images/cbse/class%2010/magnetic-effects/magnetic-effects-2026-31-3-3-5m.png",
    imageWidth: "50%",
    answer: "", set: "31/3/3", year: "2026"
  },
  {
    question: `
      <div class="q-part">(i) Draw a diagram showing the magnetic field lines around a bar magnet. Write any two characteristics of magnetic field lines.</div>
      <div class="q-part">(ii) Write the statement of Right-Hand Thumb Rule.</div>
      <div class="q-part">(iii) The concentric circles representing the magnetic field around a current-carrying straight wire become larger and larger as we move away from the wire. How does the magnetic field change on these concentric circles?</div>
    `,
    answer: "", set: "31/5/1", year: "2026"
  },
  {
    question: `
      <div class="q-part">(i) Draw a diagram showing the magnetic field lines in and around the current-carrying solenoid. Write any two salient features of these lines.</div>
      <div class="q-part">(ii) What is an electromagnet and how is it made?</div>
    `,
    answer: "", set: "31/5/1", year: "2026"
  },
  {
    question: `
      <div class="q-part">(i) List any two features of the electric current used in the houses of India.</div>
      <div class="q-part">(ii) Write any two differences between direct current and alternating current.</div>
      <div class="q-part">(iii) How will you identify live wire and neutral wire in a domestic electric circuit?</div>
    `,
    answer: "", set: "31/5/2", year: "2026"
  },
  {
    question: `
      <div class="q-part">(i) Why is a fuse an important component in our electric circuits?</div>
      <div class="q-part">(ii) Distinguish between overloading and short-circuiting of a circuit.</div>
      <div class="q-part">(iii) Giving reason, explain what type of materials are used in fuse wires.</div>
    `,
    answer: "", set: "31/5/2", year: "2026"
  },
  {
    question: `
      <div class="q-part">(i) State the rule which gives the direction of force acting on a current-carrying conductor placed in a uniform magnetic field.</div>
      <div class="q-part">(ii) Name any two devices which work on the basis of an interaction between magnetic field and current-carrying conductor.[[image]]</div>
      <div class="q-part">(iii) Observe the given diagrams. Comment on the magnitude of force on electron in both the cases and give reason for your answer.</div>
    `,
    image: "https://raw.githubusercontent.com/sudarshanreddy22/physics4fun/refs/heads/main/images/cbse/class%2010/magnetic-effects/magnetic-effects-2026-31-5-3-5m_1.png",
    imageWidth: "50%",
    answer: "", set: "31/5/3", year: "2026"
  },
  {
    question: `
      <div class="q-part">(i) List three possible reasons of short-circuiting in an electric circuit.</div>
      <div class="q-part">(ii) In case of overload, will the fuse protect the given electric circuit from damage? Justify your answer.</div>
      <div class="q-part">(iii) For an electric heater rated as 220 V, 2200 W, what should be the minimum rating of fuse used with it?</div>
    `,
    image: "https://raw.githubusercontent.com/sudarshanreddy22/physics4fun/refs/heads/main/images/cbse/class%2010/magnetic-effects/magnetic-effects-2026-31-5-3-5m_2.png",
    imageWidth: "30%",
    answer: "", set: "31/5/3", year: "2026"
  },

  /* ── 2025 ── */
  {
    question: `
      <div class="q-part">(i) Define the term solenoid. Draw the pattern of the magnetic field lines in and around a current carrying straight solenoid. Mark on the pattern the (i) direction of the current, (ii) north pole and south pole.</div>
      <div class="q-part">(ii) How would you make an electromagnet using a current carrying solenoid?</div>
    `,
    answer: "", set: "31/2/1", year: "2025"
  },
  {
    question: `
      <div class="q-part">(a) What is a solenoid? When a current is passed through a long, hollow and straight solenoid, a magnetic field is produced. Where is the strength of the magnetic field greatest?</div>
      <div class="q-part">(b) State Fleming's Left Hand Rule. Apply this rule to solve the following problem:</div>
      <div class="q-part">A straight conductor is placed in east-west direction in a uniform magnetic field. If on passing current from east to west, the conductor moves towards north, what is the direction of the magnetic field?</div>
    `,
    answer: "", set: "2025", year: "2025"
  },

  /* ── 2024 ── */
  {
    question: `
      <div class="q-part">What are magnetic field lines? How is the direction of magnetic field at a point determined? Draw the pattern of magnetic field lines of the magnetic field produced (i) due to a current carrying solenoid and (ii) due to a bar magnet. List two similarities between them.</div>
    `,
    answer: "", set: "2024", year: "2024"
  },
  {
    question: `
      <div class="q-part">The given figure shows the current passing through the straight conductor XY. [[image]]</div>
      <div class="q-subpart">(i) Copy the diagram and draw the magnetic field lines when current flows from conductor X to Y.</div>
      <div class="q-subpart">(ii) Name and state the rule used in determining the direction of the magnetic field lines in the situation given above.</div>
      <div class="q-subpart">(iii) State Fleming's left hand rule. Using this rule, determine the direction of force applied on an electron entering a uniform magnetic field as shown in the diagram. [[image]]</div>
    `,
    image: "https://raw.githubusercontent.com/sudarshanreddy22/physics4fun/refs/heads/main/images/cbse/class%2010/magnetic-effects/magnetic-effects-2024-conductor-xy.png",
    imageWidth: "35%",
    answer: "", set: "2024", year: "2024"
  },
  {
    question: `
      <div class="q-part">(i) 'A current carrying straight conductor experiences a force perpendicular to its length and the magnetic field.' Design an activity for the verification of the above statement.</div>
      <div class="q-part">(a) What is an electromagnet? List any two uses.</div>
      <div class="q-part">(b) Draw a labelled diagram to show how an electromagnet is made.</div>
      <div class="q-part">(c) State the purpose of soft iron core used in making an electromagnet.</div>
      <div class="q-part">(d) List two ways of increasing the strength of an electromagnet if the material of the electromagnet is fixed.</div>
    `,
    answer: "", set: "2020", year: "2020"
  },

  /* ── 2023 ── */
  {
    question: `
      <div class="q-part">(a) State the rule used to find the force acting on a current carrying conductor placed in a magnetic field.</div>
      <div class="q-part">(b) Given below are three diagrams showing entry of an electron in a magnetic field. Identify the case in which the force will be: [[image]]</div>
      <div class="q-subpart">(1) maximum and (2) minimum respectively. Give reason for your answer.</div>
    `,
    image: "https://raw.githubusercontent.com/sudarshanreddy22/physics4fun/refs/heads/main/images/cbse/class%2010/magnetic-effects/magnetic-effects-2023-electron-three-cases.png",
    imageWidth: "50%",
    answer: "", set: "2023", year: "2023"
  },
  {
    question: `
      <div class="q-part">(i) A straight cylindrical conductor is suspended with its axis perpendicular to the magnetic field of a horse-shoe magnet. The conductor gets displaced towards the left when current is passed through it. What will happen to the displacement of the conductor if:</div>
      <div class="q-subpart">(1) current through it is increased?</div>
      <div class="q-subpart">(2) horse-shoe magnet is replaced by another stronger horse-shoe magnet?</div>
      <div class="q-subpart">(3) direction of current through it is reversed?</div>
      <div class="q-part">(ii) Name and state the rule for determining the direction of force on a current carrying conductor in a magnetic field.</div>
    `,
    answer: "", set: "2023", year: "2023"
  },

  /* ── 2020 ── */
  {
    question: `
      <div class="q-part">(a) Explain with the help of the pattern of magnetic field lines the distribution of magnetic field due to a current carrying a circular loop.</div>
      <div class="q-part">(b) Why is it that the magnetic field of a current carrying coil having n turns, is 'n' times as large as that produced by a single turn (loop)?</div>
    `,
    answer: "", set: "2020", year: "2020"
  },
  {
    question: `
      <div class="q-part">(a) State Fleming's Left-hand rule.</div>
      <div class="q-part">(b) List three characteristic features of the electric current used in our homes.</div>
      <div class="q-part">(c) What is a fuse? Why is it called a safety device?</div>
      <div class="q-part">(d) Why is it necessary to earth metallic electric appliances?</div>
    `,
    answer: "", set: "2020", year: "2020"
  },
  {
    question: `
      <div class="q-part">(a) State with reasons the mode of connecting all electrical appliances in common domestic electric circuits.</div>
      <div class="q-part">(b) Which two separate circuits are often used in domestic electric circuits and why?</div>
      <div class="q-part">(c) When does an electric short circuit occur? How can it be prevented?</div>
    `,
    answer: "", set: "2020", year: "2020"
  },

  /* ── 2019C / 2019 ── */
  {
    question: `
      <div class="q-part">(a) Why don't two magnetic field lines ever intersect each other? Explain.</div>
      <div class="q-part">(b) 'The magnetic field is said to be uniform inside a current carrying solenoid.' Why?</div>
      <div class="q-part">(c) State Fleming's left hand rule.</div>
      <div class="q-part">(d) Enlist two factors that enhance the power of commercial motors.</div>
    `,
    answer: "", set: "2019C", year: "2019C"
  },
  {
    question: `
      <div class="q-part">(a) With the help of labelled circuit diagram, describe an activity to illustrate the pattern of magnetic field lines due to a straight conductor carrying current.</div>
      <div class="q-part">(b) State right hand thumb rule and explain how this rule is useful to determine the direction of magnetic field in the above situation.</div>
    `,
    answer: "", set: "2019C", year: "2019C"
  },
  {
    question: `
      <div class="q-part">(a) Explain with the help of a diagram the distribution of magnetic field due to a current through a circular loop. Why is it that if a current carrying coil has n turns, the field produced is n times as large as that produced by a single turn?</div>
      <div class="q-part">(b) What does the direction of thumb indicate in the right hand thumb rule? In what way is this rule different from the Fleming's left hand rule?</div>
    `,
    answer: "", set: "2019C", year: "2019C"
  },
  {
    question: `
      <div class="q-part">What is a solenoid? Draw the pattern of magnetic field lines of:</div>
      <div class="q-subpart">(i) a current carrying solenoid and</div>
      <div class="q-subpart">(ii) a bar magnet.</div>
      <div class="q-part">List two distinguishing features between the two fields.</div>
    `,
    answer: "", set: "2019", year: "2019"
  },
  {
    question: `
      <div class="q-part">(a) Draw magnetic field lines produced around a current carrying straight conductor passing through a cardboard. Name, state and apply the rule to mark the direction of the field.</div>
      <div class="q-part">(b) How will the strength of the magnetic field change when the point where magnetic field is to be determined is moved away from the straight wire carrying current?</div>
    `,
    answer: "", set: "2019", year: "2019"
  },
  {
    question: `
      <div class="q-part">(a) Name and state the rule to determine the direction of force experienced by a current carrying straight conductor placed in a uniform magnetic field which is perpendicular to it.</div>
      <div class="q-part">(b) Draw a labelled diagram of an electric motor.</div>
    `,
    answer: "", set: "2019", year: "2019"
  },

  /* ── 2015 ── */
  {
    question: `
      <div class="q-part">(a) With the help of diagram of experimental setup describe an activity to show that the force acting on a current carrying conductor placed in a magnetic field increases when the current is increased.</div>
      <div class="q-part">(a) An electric fuse of rating 3 A is connected in a circuit in which an electric iron of power 1.5 kW is connected which operates at 220 V. What would happen?</div>
      <div class="q-part">(b) Which effect of electric current is utilised in the working of an electrical fuse?</div>
      <div class="q-part">(c) Name two safety measures taken in domestic circuits.</div>
    `,
    answer: "", set: "2015", year: "2015"
  },

  /* ── 2014 ── */
  {
    question: `
      <div class="q-part">(a) Explain why there are two separate circuits one for high power rating appliances and other for low power rating appliances.</div>
      <div class="q-part">(b) A domestic circuit has 5 A fuse. How many bulbs of rating 100 W, 220 V can be safely used in this circuit? Justify your answer.</div>
    `,
    answer: "", set: "2014", year: "2014"
  }
];
