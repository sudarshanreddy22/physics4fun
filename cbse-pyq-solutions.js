/* CBSE Grade 10 PYQ explanations and selectively attached concept labs.
   Fingerprints prevent stale positional explanations if original questions are reordered or edited. */
(function(root){
'use strict';
const records={
  "light": [
    [
      "6eae770a",
      "For an equal-sized, real image, place the object at twice the focal length on one side of a convex lens. The inverted image forms at the same distance on the other side: 30 cm in front and 30 cm behind.",
      {
        "experiment": "lens",
        "setting": 1
      }
    ],
    [
      "3b75daae",
      "Negative magnification means the image is inverted and real. A magnitude greater than one means that it is enlarged. A concave mirror can do this when the object lies between the focus and centre of curvature.",
      {
        "experiment": "mirror",
        "setting": 0
      }
    ],
    [
      "623d23a2",
      "A real image is in front of the concave mirror. Combine the reciprocals of 30 and 60: one-thirtieth plus one-sixtieth equals one-twentieth. The focal length has magnitude 20 cm and is negative by the mirror sign convention."
    ],
    [
      "5784a4df",
      "A plane mirror always gives an upright virtual image of the same size as the object. Its magnification is positive one."
    ],
    [
      "83d4ee70",
      "Compare the refractive index of Y with that of X. Divide four-thirds by six-fifths: four-thirds multiplied by five-sixths gives ten-ninths."
    ],
    [
      "abfdfb8",
      "Parallel sunlight converges at the focus. A convex lens forms an upright virtual image only when the object is closer than its focus. Of the choices, 20 cm is inside the 25 cm focal length.",
      {
        "experiment": "lens",
        "setting": 0
      }
    ]
  ],
  "human-eye": [
    [
      "de9be55a",
      "Ciliary muscles change the shape of the eye lens, allowing a clear image of both near and distant objects to form on the retina."
    ],
    [
      "a122bc3c",
      "The deviation is the angle between the original direction of the incident ray (extended straight ahead) and the final direction of the emergent ray."
    ],
    [
      "d05ae9ed",
      "For a nearby object, ciliary muscles contract. The elastic lens becomes thicker and more curved, so it can bend the light more strongly onto the retina.",
      {
        "experiment": "eye",
        "variant": "accommodation",
        "setting": 1
      }
    ],
    [
      "13ee0a8c",
      "A prism bends violet the most and red the least. The order towards the base is red, orange, yellow, green, blue, indigo and violet. Option B follows that order."
    ],
    [
      "69e0bc5f",
      "Ray 1 is the less-deviated red ray; ray 2 is the more-deviated violet ray. The glass prism spreads white light into its colours because different colours bend by different amounts.",
      {
        "experiment": "prism",
        "variant": "spectrum"
      }
    ],
    [
      "bcfc843b",
      "Hypermetropia makes nearby objects difficult to focus on. Presbyopia is age-related loss of near focusing ability. Both may produce difficulty with near vision."
    ],
    [
      "6d8329ed",
      "The iris controls the size of the pupil. In bright light the pupil becomes smaller; in dim light it widens to admit more light.",
      {
        "experiment": "pupil"
      }
    ],
    [
      "3dc3180a",
      "As a person ages, ciliary muscles weaken and the lens loses flexibility. The eye gradually loses its ability to focus on nearby objects: presbyopia."
    ],
    [
      "920b2bc4",
      "A shorter eyeball can make nearby light focus behind the retina. A converging (convex) lens bends it inward before entering the eye, bringing the focus onto the retina.",
      {
        "experiment": "eye",
        "variant": "hyper",
        "setting": 0
      }
    ],
    [
      "49eb632",
      "Age-related weakness and reduced elasticity cause presbyopia. Bifocal spectacles can correct both distance and near vision when both corrections are needed."
    ],
    [
      "d49637d8",
      "Smoke particles scatter sunlight in many directions. Some scattered light reaches our eyes, making the beam visible."
    ],
    [
      "dfb1d44",
      "Angle 1 is between the incident ray and the normal at entry. Angle 6 is between the straight extension of the incident ray and the backward extension of the emergent ray.",
      null,
      "D"
    ],
    [
      "d24304a4",
      "The ciliary muscles contract or relax to alter the lens curvature so that the image stays focused on the retina."
    ],
    [
      "7856dfba",
      "Very fine particles scatter shorter wavelengths of visible light more strongly. Among these choices, blue is scattered most."
    ],
    [
      "5593203b",
      "Fine particles and molecules scatter shorter-wavelength blue light more strongly than longer-wavelength red light."
    ],
    [
      "d0adbbdf",
      "An elongated eyeball makes distant light focus in front of the retina. A concave (diverging) lens spreads the rays slightly before they enter the eye, allowing the focus to reach the retina.",
      {
        "experiment": "eye",
        "variant": "myopia",
        "setting": 0
      }
    ],
    [
      "f8166632",
      "The boy cannot focus comfortably on a nearby book. The eye lens has insufficient converging ability, so its focal length is too large."
    ],
    [
      "3250de5e",
      "The incident ray and its normal enclose angle b. The original straight ray direction and the emergent direction enclose angle e.",
      null,
      "C"
    ],
    [
      "425f88ec",
      "The iris is a muscular diaphragm. It changes the pupil size, thereby controlling the amount of light entering the eye."
    ],
    [
      "a9551078",
      "The largest change in optical density occurs as light enters the outer corneal surface from air, so most refraction happens there."
    ],
    [
      "f77bc631",
      "Ciliary muscles allow the lens curvature to increase for near objects and decrease for distant objects."
    ],
    [
      "9cde956f",
      "For distant objects the ciliary muscles relax. The lens becomes thin and its curvature is smallest, allowing clear distant vision."
    ],
    [
      "dd226c4d",
      "Starlight travels through air layers of changing density. Refraction keeps changing its apparent position and the light entering our eyes, making stars appear to twinkle.",
      {
        "experiment": "atmosphere",
        "variant": "twinkle"
      }
    ],
    [
      "80631d3d",
      "Tiny raindrops refract and disperse sunlight, reflect it internally, then refract it again on leaving. Different colours emerge in different directions, forming a rainbow.",
      {
        "experiment": "rainbow"
      }
    ],
    [
      "25cc33e7",
      "Angle 1 is measured between the incoming ray and first normal. Angle 2 is measured between the outgoing ray and second normal. They are incidence and emergence.",
      null,
      "B"
    ],
    [
      "61ec2f98",
      "Air molecules scatter blue light strongly in different directions. That scattered light reaches our eyes from across the clear sky.",
      {
        "experiment": "scattering"
      }
    ],
    [
      "115c8572",
      "Near the horizon, rays from the lower edge of the Sun are refracted more than those from the upper edge. The lower edge appears raised more, so the disc appears flattened."
    ],
    [
      "fbb8ebd8",
      "Very fine particles scatter blue light; atmospheric refraction causes early sunrise and delayed sunset. Violet bends most, not least. Only statements I and II are correct."
    ],
    [
      "f3581f09",
      "Scattering redirects light when it encounters particles. Different colours travelling at different speeds in air is not the explanation for scattering."
    ],
    [
      "bbe91b1",
      "The prism's base is at the top. Y is the less-deviated ray, red. Red is used for danger signals because it is scattered least.",
      null,
      "C"
    ],
    [
      "286946fc",
      "Near the horizon sunlight travels through a longer, denser path in the atmosphere. Much of the blue light is scattered away, so mainly red light reaches the observer. B, C and D are correct.",
      null,
      "B"
    ],
    [
      "4ed69b00",
      "In cataract the eye lens becomes cloudy or opaque, so light no longer reaches the retina clearly."
    ],
    [
      "b270fead",
      "At very high altitude there are fewer air molecules above the observer to scatter sunlight. The sky therefore looks darker."
    ],
    [
      "551527b7",
      "The retina is fixed at the back of the eye. Ciliary muscles change the lens focusing power, not the distance between lens and retina."
    ],
    [
      "485b7be8",
      "The ray is refracted at both faces and bends towards the base each time. Its final direction differs from the initial direction, so I, II and III are correct.",
      null,
      "A"
    ],
    [
      "2ddd5b57",
      "Diagram A is correct: the upside-down prism has its base above, and the ray bends towards that base at both surfaces.",
      null,
      "A"
    ],
    [
      "179dc7f9",
      "The incidence angle is between the incident ray and normal. The prism angle is at its apex, and deviation compares initial and emergent directions. Only the three marked i, A and D are correct.",
      null,
      "A"
    ],
    [
      "f5e1bad3",
      "On entering glass from air the ray bends towards the normal, making the refraction angle smaller. Incidence equals emergence in the special symmetric minimum-deviation case; option B is the intended answer for that case, not every prism orientation."
    ],
    [
      "fc93926d",
      "At the first surface the ray bends towards the normal; at the second it bends away from the normal. In both cases its direction turns towards the base of the prism.",
      {
        "experiment": "prism",
        "variant": "single"
      }
    ],
    [
      "9b27fe63",
      "At entry the ray bends towards the normal. At the second parallel face it bends away by the corresponding amount, emerging parallel to the incoming ray; the internal angle is smaller.",
      {
        "experiment": "slab"
      }
    ],
    [
      "fb57a218",
      "Follow the arrows from right to left. At the first surface p is incidence, at the second y is emergence, and z compares the extended original and final directions.",
      null,
      "C"
    ],
    [
      "fbf892a0",
      "A prism turns the ray towards its base at entry and exit, making the outgoing direction different from the original. All three observations are correct.",
      null,
      "D"
    ],
    [
      "3750804d",
      "The angle at the apex is correct. The emergence angle is correctly measured between the emergent ray and its normal. The incidence, refraction and deviation marks are misplaced.",
      null,
      "A"
    ],
    [
      "cf274765",
      "The incidence mark, refraction mark and apex angle are correct. The indicated emergence and deviation marks are interchanged or placed incorrectly.",
      null,
      "C"
    ],
    [
      "37631145",
      "Diagram II shows the ray bending towards the base on entering and again on emerging. The other diagrams show incorrect bending.",
      null,
      "B"
    ],
    [
      "1aa43c38",
      "A glass slab has parallel faces, so the emergent ray is parallel to the incident ray. The incidence and emergence angles are equal and greater than the internal refraction angle."
    ],
    [
      "62984ee1",
      "The angle of refraction is between the internal ray and entry normal; the prism angle is at the apex and deviation compares the two ray directions. Incidence and emergence are incorrectly measured from the faces.",
      null,
      "D"
    ],
    [
      "8e9d83dd",
      "An outline records the original position. If the prism moves during the experiment, it can be placed back on precisely that outline."
    ],
    [
      "327ec1bf",
      "The apex angle and incidence angle are correctly marked. Refraction, emergence and deviation are marked using the wrong lines.",
      null,
      "A"
    ],
    [
      "d2966dff",
      "A triangular prism has non-parallel faces. Refraction at both surfaces turns the emergent ray towards the thicker base."
    ],
    [
      "7e95b77d",
      "Air to glass bends towards the normal; glass to air bends away. Both changes turn the ray towards the prism base. Only observation (iii) is correct.",
      null,
      "B"
    ],
    [
      "2a46c5d7",
      "The incidence and emergence angles are taken from their respective normals. The other two marks do not show the refraction and deviation angles correctly.",
      null,
      "B"
    ],
    [
      "42d2a3bb",
      "Diagram A is correct. For the inverted prism, the incident and emergent rays bend towards the upper base at both surfaces.",
      null,
      "A"
    ],
    [
      "fbff4eda",
      "Because the prism faces are inclined to one another, the outgoing ray does not remain parallel to the incoming ray. It is deviated towards the base."
    ],
    [
      "24574acc",
      "Statements (a) and (b) are correct. The eyeball is about 2.3 cm across and the iris controls the pupil. Most refraction occurs at the cornea, and accommodation changes lens curvature rather than the lens-retina distance. Some of the source options are incomplete.",
      null,
      "A"
    ],
    [
      "81f55e47",
      "The pupil admits light and its size is controlled by the iris. Relaxed ciliary muscles give the eye lens its maximum focal length. Statements iii and iv are correct."
    ],
    [
      "1afed5b5",
      "The retina is the light-sensitive layer at the back of the eye. A real inverted image forms there and is converted into nerve signals."
    ],
    [
      "9121f7c8",
      "Light passes through the opening called the pupil. The iris regulates the opening's size."
    ],
    [
      "2fdd8b0d",
      "Ciliary muscles change the lens curvature and therefore its focal length, allowing accommodation."
    ],
    [
      "1830f9b8",
      "A negative power indicates a diverging concave lens, used for myopia. The magnitude of the focal length is four metres."
    ],
    [
      "649dc175",
      "In the usual bifocal correction for both problems, the upper concave part is used for distant vision and the lower convex part helps with reading and near vision."
    ],
    [
      "91f8d82c",
      "Dispersion means splitting white light into its component colours when they are refracted by different amounts."
    ],
    [
      "6e52f748",
      "P has the larger deviation, so it is violet. Q deviates less, so it is red.",
      null,
      "B"
    ],
    [
      "4b64c313",
      "Red bends the least in a glass prism, so glass has the smallest refractive index for red among these choices."
    ],
    [
      "75e04322",
      "In a raindrop sunlight refracts and disperses when entering, reflects internally, and refracts again when leaving. Internal reflection, rather than necessarily total internal reflection, is the relevant process."
    ],
    [
      "ecb03f99",
      "Sunlight separates into colours by refraction and dispersion, reflects inside a water drop, then refracts again on exit. The correct combination includes internal reflection."
    ],
    [
      "e1bbe2bd",
      "Each of the two non-parallel glass faces turns the ray towards the thicker base, even though the bending relative to the normal is different."
    ],
    [
      "baead996",
      "A water droplet separates the colours of sunlight like a tiny prism. Internal reflection also redirects those colours to the observer."
    ],
    [
      "82482fbf",
      "The two refracting faces of a triangular prism are not parallel. The emerging ray therefore makes an angle with the original direction."
    ],
    [
      "944fd830",
      "Fine dust particles preferentially scatter shorter wavelengths. Of the choices, blue light scatters most."
    ],
    [
      "4b0a321b",
      "The Moon has virtually no atmosphere to scatter sunlight across its sky. Thus the sky appears dark even when sunlight reaches the lunar surface."
    ],
    [
      "72e91165",
      "Changing density in the atmosphere repeatedly refracts starlight. This makes its brightness and apparent position fluctuate."
    ],
    [
      "2ded1122",
      "At noon sunlight travels through a relatively short atmospheric path, so less of its blue light is scattered away and the Sun looks approximately white."
    ]
  ],
  "electricity": [
    [
      "48910f06",
      "The ammeter must carry the same current as the resistor, so connect it in series. The voltmeter compares the potential difference across the resistor, so place it in parallel.",
      {
        "experiment": "meters"
      }
    ],
    [
      "8df453fd",
      "The same ideal battery supplies the same potential difference. Replacing 2 ohms with 8 ohms makes resistance four times larger, so the current falls to one-quarter.",
      {
        "experiment": "resistance"
      }
    ],
    [
      "15021a0b",
      "The electron has negative charge. For the stated positive potential difference, the signed change in electrical potential energy is negative, with magnitude 1.6 × 10⁻¹⁹ joule. This is the intended signed-work answer; work done by the electric field has the opposite sign."
    ],
    [
      "aee348a5",
      "Resistivity is a property of a material and depends on temperature. Changing only length, shape or thickness does not change its resistivity."
    ],
    [
      "313c774f",
      "Resistance increases with length and decreases with cross-sectional area. Doubling the length but making the radius four times larger gives the biggest reduction among these choices.",
      {
        "experiment": "wire",
        "variant": "geometry"
      }
    ],
    [
      "7b96fa9e",
      "500 milliamperes is half an ampere. Multiplying the supply voltage 220 by 0.5 gives 110 watts."
    ],
    [
      "67f54119",
      "Between the terminals there are two routes: one 12-ohm resistor and three in series giving 36 ohms. These routes are in parallel, giving 9 ohms overall.",
      {
        "experiment": "network",
        "variant": "square"
      }
    ],
    [
      "25dec7b8",
      "Alloys generally have higher resistivity than their constituent pure metals, so they oppose current more strongly."
    ],
    [
      "5a84ba74",
      "Stretching a wire to three times its length makes its area one-third if volume stays constant. The longer path and smaller area each triple resistance; together it becomes nine times.",
      {
        "experiment": "wire",
        "variant": "stretch"
      }
    ],
    [
      "b176a16f",
      "Here the wire is assumed to be cut into three equal lengths. Each piece has one-third of the original resistance; three such pieces in parallel reduce this to one-ninth. The ratio asked is nine."
    ],
    [
      "a0bbf562",
      "The rated bulb consumes 11 watts at 220 volts. Dividing the square of 220 by 11 gives its operating resistance of 4400 ohms."
    ],
    [
      "ab184c87",
      "Every bulb requires 4 volts. In series the supply voltage is shared equally, so divide 240 by 4: 60 identical bulbs. This is an idealised textbook calculation."
    ],
    [
      "cdfe0f3",
      "Compare length divided by the square of diameter. The four relative values are 1, 1, 1.5 and about 1.33. The third wire has the greatest resistance."
    ],
    [
      "d222bede",
      "Heat depends on the square of the current, resistance and time. Multiply 2 × 2 × 40 × 50. The result is 8000 joules, option B.",
      null,
      "B"
    ],
    [
      "9a987b7e",
      "For the same material, compare length against cross-sectional area. The first wire has twice the length and four times the area, giving half the original resistance; it is the least."
    ],
    [
      "20d3406f",
      "With current and time fixed, heat produced is proportional to resistance. Four times the initial heat means three times extra, an increase of 300 per cent.",
      {
        "experiment": "heating"
      }
    ],
    [
      "4af3d214",
      "The maximum resistance is obtained in series. Add the five resistances of one-fifth ohm to get one ohm."
    ],
    [
      "17170577",
      "The graph plots current vertically and voltage horizontally. At equal voltage the steepest line has the greatest current and least resistance. The shallowest line, R3, has the highest resistance.",
      {
        "experiment": "graph",
        "variant": "iv"
      }
    ],
    [
      "5ee83a17",
      "Electrical resistivity is expressed in ohm metre."
    ],
    [
      "5ce0ecb4",
      "To obtain minimum resistance, place all five identical resistors in parallel. Five 10-ohm resistors give 2 ohms.",
      {
        "experiment": "network",
        "variant": "seriesParallel"
      }
    ],
    [
      "4957c4a9",
      "Compare length divided by the square of diameter. The fourth wire has twice the length and sixteen times the area, giving the smallest resistance."
    ],
    [
      "c91b178d",
      "Trace the ideal connecting wires: the 2-, 3- and 6-ohm resistors all connect between the same two points. They are parallel, and their combined resistance is 1 ohm.",
      {
        "experiment": "network",
        "variant": "three"
      }
    ],
    [
      "ddcf3ae4",
      "In combination I, two 2-ohm resistors in parallel give 1 ohm. In II, three 3-ohm resistors in parallel also give 1 ohm. III gives 3 ohms and IV gives one-quarter ohm."
    ],
    [
      "654655cb",
      "Multiply the square of 5 by 20 and then by 30. The heat developed is 15000 joules."
    ],
    [
      "6484f70e",
      "Parallel branches have the same voltage. The lower-resistance branch carries three times the current of the 3-ohm branch. Of four equal shares of total current, one goes through 3 ohms: 0.25 ampere.",
      {
        "experiment": "network",
        "variant": "split"
      }
    ],
    [
      "3480210d",
      "The thinner wire has one-quarter of the area, so its resistance is four times 20, which is 80 ohms. Adding both series resistances gives 100 ohms."
    ],
    [
      "3daa0605",
      "A heating material needs high resistivity to produce heat and a high melting point to tolerate high temperature."
    ],
    [
      "27934b40",
      "Each coulomb receives 12 joules of energy across the stated potential difference. Three coulombs require 3 × 12, or 36 joules."
    ],
    [
      "cf94b986",
      "Potential difference tells us how much work is done per unit charge moved between two points."
    ],
    [
      "f77410e0",
      "There is only one path in series. The current through both bulbs is the same, so it remains 0.005 ampere."
    ],
    [
      "38de469f",
      "For a given transmitted power, a higher voltage allows a lower current. Lower current greatly reduces heating losses in transmission wires."
    ],
    [
      "65fbb2b1",
      "Heating elements must oppose current enough to heat up and withstand high temperatures without melting."
    ],
    [
      "483b88dd",
      "For a uniform wire, resistance depends on length, area and material (and temperature), not simply on whether it is bent into a different shape."
    ],
    [
      "ba3818ac",
      "With current and time unchanged, halving resistance halves the heat produced."
    ],
    [
      "eafdb83f",
      "The ideal textbook current for the two appliances is 7.5 plus 2.5, or 10 amperes. Among the listed fuse values, 15 amperes is the smallest rating above this; actual fuse selection requires equipment and wiring ratings."
    ],
    [
      "b7df3bf1",
      "In a series circuit the same current flows through each bulb. It is 0.06 ampere in the second bulb too."
    ],
    [
      "ce34058f",
      "In series four 8-ohm resistors give 32 ohms. In parallel they give 2 ohms. Divide 32 by 2 to get 16."
    ],
    [
      "2605b01a",
      "The scale has twenty equal divisions from zero to three, so each division is 0.15 volt. The pointer is at the twelfth division, reading 1.8 volts."
    ],
    [
      "d5845a1d",
      "A 100 per cent increase doubles the current. At constant resistance the power becomes four times, so the increase above the original is 300 per cent."
    ],
    [
      "f1bab394",
      "The ammeter measures the current passing through the resistor in series. The voltmeter measures potential difference between its two ends, in parallel."
    ],
    [
      "f81e9211",
      "Doubling the current produces four times the heat at fixed resistance and time. The additional heat is three times the original, or 300 per cent."
    ],
    [
      "84ed6c2d",
      "With current and time unchanged, half the resistance produces half the original heat."
    ],
    [
      "b55a1215",
      "Charge transferred is current multiplied by time. Work done is potential difference multiplied by charge. These are the two relationships in option B."
    ],
    [
      "770f0ecf",
      "Resistivity is measured in ohm metre."
    ],
    [
      "9b26db99",
      "A short circuit provides an almost resistance-free path. The current can become very large; a fuse or circuit breaker is intended to interrupt it.",
      {
        "experiment": "short"
      }
    ],
    [
      "ff981be0",
      "Both bulbs are on a single series path. The current through each is 1 ampere."
    ],
    [
      "874e52f4",
      "Maximum resistance requires a series connection. Four resistors of 2 ohms add up to 8 ohms."
    ],
    [
      "a3f05b6d",
      "Read the actual axes: current is vertical and voltage horizontal. At the same voltage, R2 carries least current, R3 carries most; R2 has the greatest resistance, then R1, then R3."
    ],
    [
      "6c16d54f",
      "For the same material and resistance, doubling length must be balanced by doubling cross-sectional area."
    ],
    [
      "7d1289d6",
      "In series add the four half-ohm resistances. The maximum is 2 ohms."
    ],
    [
      "b21b7dcf",
      "All five resistors in series give the greatest resistance. Five times one-fifth ohm is one ohm."
    ],
    [
      "b3f448fc",
      "At constant current and time, heat is proportional to resistance. Reducing resistance to half reduces the heat to half."
    ],
    [
      "5a91fd1b",
      "Power can be written as voltage times current, current squared times resistance, or voltage squared divided by resistance. Current times resistance squared is not power."
    ],
    [
      "443f5df4",
      "The second conductor is two-and-a-half times longer but must have half the resistance. Its cross-sectional area must be five times greater."
    ],
    [
      "f79d6bd7",
      "One milliampere is one-thousandth of an ampere; one microampere is one-millionth of an ampere."
    ],
    [
      "4030103a",
      "For the same material, a length two-and-a-half times greater combined with half the resistance requires five times the area."
    ],
    [
      "ff981be0",
      "Series-connected bulbs carry precisely the same current. The 40-watt bulb also carries 1 ampere."
    ],
    [
      "9c7ce724",
      "100 milliamperes is 0.1 ampere. Divide 4 volts by 0.1 ampere to find the resistance: 40 ohms."
    ]
  ]
};
// Targeted experiments are keyed to the validated source records, not the current list order.
// A null entry deliberately keeps a repeated question text-only.
const labOverrides={
  light:{
    1:{experiment:'lens',setting:1,focal:15,actualDistance:30},
    2:{experiment:'mirror',setting:2},
    3:{experiment:'mirror',setting:2,focal:20,actualDistance:30},
    6:{experiment:'lens',setting:4,focal:25,actualDistance:20}
  },
  'human-eye':{
    3:{experiment:'eye',variant:'accommodation',setting:1,spatial:true},
    5:{experiment:'prism',variant:'spectrum',spatial:true},
    7:{experiment:'pupil',spatial:false},
    9:{experiment:'eye',variant:'defects',setting:0,spatial:true},
    11:{experiment:'tyndall',setting:2},
    16:null,
    24:{experiment:'rainbow',step:2,spatial:true},
    26:{experiment:'scattering',setting:0},
    28:{experiment:'sunrise',setting:0},
    39:null
  },
  electricity:{
    1:{experiment:'meters',spatial:true},
    2:{experiment:'resistance',spatial:true},
    5:{experiment:'wire',variant:'radius',spatial:true},
    7:{experiment:'network',variant:'square',spatial:true},
    9:{experiment:'wire',variant:'stretch',spatial:true},
    10:{experiment:'cutWire',spatial:true},
    13:{experiment:'wire',variant:'maxDiameter',spatial:true},
    15:{experiment:'wire',variant:'minDiameter',spatial:true},
    16:{experiment:'heating',spatial:true},
    17:{experiment:'network',variant:'seriesParallel',count:5,resistorValue:.2,setting2:1,spatial:true},
    20:{experiment:'network',variant:'seriesParallel',count:5,resistorValue:10,spatial:true},
    21:{experiment:'wire',variant:'minDiameter2',spatial:true},
    22:{experiment:'network',variant:'three',spatial:true},
    23:{experiment:'network',variant:'combinations',spatial:true},
    25:{experiment:'network',variant:'split',spatial:true},
    26:{experiment:'network',variant:'wirePair',values:[20,80],setting2:1,spatial:true},
    37:{experiment:'network',variant:'seriesParallel',count:4,resistorValue:8,setting2:1,spatial:true},
    45:{experiment:'short',spatial:true},
    47:{experiment:'network',variant:'seriesParallel',count:4,resistorValue:2,setting2:1,spatial:true},
    49:{experiment:'wire',variant:'same',factorL:2,spatial:true},
    50:{experiment:'network',variant:'seriesParallel',count:4,resistorValue:.5,setting2:1,spatial:true},
    51:{experiment:'network',variant:'seriesParallel',count:5,resistorValue:.2,setting2:1,spatial:true},
    54:{experiment:'wire',variant:'half',factorL:2.5,spatial:true},
    56:{experiment:'wire',variant:'halfAlt',factorL:2.5,spatial:true}
  }
};
const fingerprint=q=>{let h=2166136261;for(const c of JSON.stringify([q.question,q.options,q.set||'',q.year||''])){h^=c.codePointAt(0);h=Math.imul(h,16777619)}return (h>>>0).toString(16)};
function apply(chapter,data){
  if(!records[chapter]||!Array.isArray(data?.mcq))return data;
  const lookup=new Map(records[chapter].map(row=>[row[0],row]));
  let misplacedFigure='';
  if(chapter==='human-eye'){
    const source=data.mcq.find(q=>fingerprint(q)===records[chapter][51][0]);
    const figures=source?.question.match(/<div class="q-image"[^>]*><img[^>]*><\/div>/g)||[];
    if(figures.length===2)misplacedFigure=figures[1];
  }
  const enriched=data.mcq.map(q=>{
    const row=lookup.get(fingerprint(q));
    if(!row)return q;
    const copy={...q,magneticSolution:true,explanation:row[1],...(row[2]?{magneticLab:{kind:'concept',...row[2]}}:{}),...(row[3]?{answer:row[3]}:{})};
    const number=records[chapter].indexOf(row)+1,override=labOverrides[chapter]?.[number];
    if(override===null)delete copy.magneticLab;
    else if(override)copy.magneticLab={kind:'concept',...override};
    // Shared eye correction and prism models cover the repeated concepts.
    if(chapter==='human-eye'&&number===16)copy.explanation+=' The corrective-eye simulation in Question 9 includes myopia as well as hypermetropia.';
    if(chapter==='human-eye'&&number===39)copy.explanation+=' Select the single ray in the prism simulation in Question 5 to explore both refractions.';
    if(chapter==='human-eye'&&row===records[chapter][37]||chapter==='electricity'&&[records[chapter][2],records[chapter][9]].includes(row))copy.intendedAnswer=true;
    // The source placed two consecutive question figures in Q52. Restore the second to Q53.
    if(chapter==='human-eye'&&row===records[chapter][51]){
      if(misplacedFigure)copy.question=copy.question.replace(misplacedFigure,'')
    }
    if(chapter==='human-eye'&&row===records[chapter][52]&&misplacedFigure)copy.question+=misplacedFigure;
    // Restore only the option printed in the source wording; do not invent missing alternatives.
    if(chapter==='human-eye'&&row===records[chapter][54]){
      copy.question=copy.question.replace(/^The lens system of /,'').replace(/— \( \(A\) \(a\) and \( b\) \( B\)$/,'—');
      copy.options={...copy.options,A:'(a) and (b)',B:'[Source option incomplete]',C:'(b), (c) and [source option incomplete]',D:'(a), (c) and (d)'};
      copy.intendedAnswer=true;
    }
    return copy;
  });
  return {...data,mcq:enriched};
}
root.P4FCBSEPYQSolutions={apply,fingerprint};
})(window);
