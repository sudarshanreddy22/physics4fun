// Display overrides for Vectors-2 WS-1; each calculation is a continuous, student-friendly derivation.
window.p4fVectorWS1LayoutData = {
  "core": [
    {
      "no": 1,
      "question": "If \\(|\\vec{P}+\\vec{Q}|=|\\vec{P}-\\vec{Q}|\\), the nonzero vectors are",
      "options": {
        "A": "Parallel",
        "B": "At \\(45^{\\circ}\\)",
        "C": "Perpendicular",
        "D": "At \\(60^{\\circ}\\)"
      },
      "explanation": "<div>\\(\\displaystyle S=|\\vec P+\\vec Q|\\)</div><div>\\(\\displaystyle D=|\\vec P-\\vec Q|\\)</div><div>\\(\\displaystyle S=D\\)</div><div>\\(\\displaystyle S^2=D^2\\)</div><div>\\(\\displaystyle S^2=P^2+Q^2+2PQ\\cos\\theta\\)</div><div>\\(\\displaystyle D^2=P^2+Q^2-2PQ\\cos\\theta\\)</div><div>\\(\\displaystyle S^2-D^2=0\\)</div><div>\\(\\displaystyle X=P^2+Q^2\\)</div><div>\\(\\displaystyle Y=2PQ\\cos\\theta\\)</div><div>\\(\\displaystyle X+Y=X-Y\\)</div><div>\\(\\displaystyle \\cancel X+Y=\\cancel X-Y\\)</div><div>\\(\\displaystyle Y=-Y\\)</div><div>\\(\\displaystyle Y+Y=-Y+Y\\)</div><div>\\(\\displaystyle 2Y=0\\)</div><div>\\(\\displaystyle 2(2PQ\\cos\\theta)=0\\)</div><div>\\(\\displaystyle 4PQ\\cos\\theta=0\\)</div><div>\\(\\displaystyle \\cos\\theta=\\frac{0}{4PQ}\\)</div><div>\\(\\displaystyle =0\\)</div><div>\\(\\displaystyle \\theta=90^\\circ\\)</div><div>The vectors are perpendicular.</div>",
      "solutionSteps": [
        "\\(\\displaystyle S=|\\vec P+\\vec Q|\\)",
        "\\(\\displaystyle D=|\\vec P-\\vec Q|\\)",
        "\\(\\displaystyle S=D\\)",
        "\\(\\displaystyle S^2=D^2\\)",
        "\\(\\displaystyle S^2=P^2+Q^2+2PQ\\cos\\theta\\)",
        "\\(\\displaystyle D^2=P^2+Q^2-2PQ\\cos\\theta\\)",
        "\\(\\displaystyle S^2-D^2=0\\)",
        "\\(\\displaystyle X=P^2+Q^2\\)",
        "\\(\\displaystyle Y=2PQ\\cos\\theta\\)",
        "\\(\\displaystyle X+Y=X-Y\\)",
        "\\(\\displaystyle \\cancel X+Y=\\cancel X-Y\\)",
        "\\(\\displaystyle Y=-Y\\)",
        "\\(\\displaystyle Y+Y=-Y+Y\\)",
        "\\(\\displaystyle 2Y=0\\)",
        "\\(\\displaystyle 2(2PQ\\cos\\theta)=0\\)",
        "\\(\\displaystyle 4PQ\\cos\\theta=0\\)",
        "\\(\\displaystyle \\cos\\theta=\\frac{0}{4PQ}\\)",
        "\\(\\displaystyle =0\\)",
        "\\(\\displaystyle \\theta=90^\\circ\\)",
        "The vectors are perpendicular."
      ],
      "solutionSimulation": "boards/iit-foundation/grade9/ch5/ws1-vector-simulation.html?v=20261214.8&model=%7B%22v%22%3A%5B%5B4%2C0%2C0%5D%2C%5B0%2C3%2C0%5D%5D%2C%22mode%22%3A%22both%22%2C%22angle%22%3A90%2C%22labels%22%3A%5B%22P%22%2C%22Q%22%5D%2C%22resultLabel%22%3A%22R%22%7D",
      "vectorWorksheetLayout": true,
      "spatialSimulation": false,
      "solutionSummary": "Equal magnitudes of vector sum and difference — find the angle."
    },
    {
      "no": 2,
      "question": "The resultant of two forces cannot exceed",
      "options": {
        "A": "Average",
        "B": "Sum of magnitudes",
        "C": "Difference",
        "D": "None"
      },
      "explanation": "<div>For two forces P and Q with angle θ between them, use the parallelogram law.</div><div>\\(\\displaystyle R^2=P^2+Q^2+2PQ\\cos\\theta\\)</div><div>The largest value of cosine is 1, which occurs when the angle is zero.</div><div>\\(\\displaystyle R_{\\max}=\\sqrt{P^2+Q^2+2PQ(1)}\\)</div><div>\\(\\displaystyle =\\sqrt{(P+Q)^2}\\)</div><div>\\(\\displaystyle =P+Q\\)</div><div>Thus a resultant cannot exceed the sum of the two magnitudes.</div>",
      "solutionSteps": [
        "For two forces P and Q with angle θ between them, use the parallelogram law.",
        "\\(\\displaystyle R^2=P^2+Q^2+2PQ\\cos\\theta\\)",
        "The largest value of cosine is 1, which occurs when the angle is zero.",
        "\\(\\displaystyle R_{\\max}=\\sqrt{P^2+Q^2+2PQ(1)}\\)",
        "\\(\\displaystyle =\\sqrt{(P+Q)^2}\\)",
        "\\(\\displaystyle =P+Q\\)",
        "Thus a resultant cannot exceed the sum of the two magnitudes."
      ],
      "solutionSimulation": "boards/iit-foundation/grade9/ch5/ws1-vector-simulation.html?v=20261214.8&model=%7B%22v%22%3A%5B%5B4%2C0%2C0%5D%2C%5B3%2C0%2C0%5D%5D%2C%22mode%22%3A%22sum%22%2C%22angle%22%3A0%2C%22sweep%22%3Atrue%2C%22labels%22%3A%5B%22P%22%2C%22Q%22%5D%2C%22resultLabel%22%3A%22R%22%7D",
      "vectorWorksheetLayout": true,
      "spatialSimulation": false,
      "solutionSummary": "Upper limit of the resultant of two forces.",
      "flatDiagram": true
    },
    {
      "no": 3,
      "question": "The resultant makes angles \\(\\theta _1\\) with \\(\\vec{P}\\) and \\(\\theta _2\\) with \\(\\vec{Q}\\). For nonparallel vectors, which is true?",
      "options": {
        "A": "\\(\\theta _1&lt;\\theta _2\\) always",
        "B": "\\(\\theta _1&lt;\\theta _2\\) if \\(P&gt;Q\\)",
        "C": "\\(\\theta _1&lt;\\theta _2\\) if \\(P&lt;Q\\)",
        "D": "\\(\\theta _1&lt;\\theta _2\\) if \\(P=Q\\)"
      },
      "explanation": "<div>Draw the two vectors and the resultant from the same origin. Their parallelogram forms a triangle with sides P, Q and R.</div><div>For example, take a right triangle with perpendicular vectors.</div><div>\\(\\displaystyle P=4\\)</div><div>\\(\\displaystyle Q=3\\)</div><div>\\(\\displaystyle \\tan\\theta_1=\\frac34\\)</div><div>\\(\\displaystyle \\tan\\theta_2=\\frac43\\)</div><div>In that triangle, the greater side is opposite the greater angle.</div><div>\\(\\displaystyle P&gt;Q\\implies\\theta_2&gt;\\theta_1\\)</div><div>The resultant is closer to the larger vector.</div>",
      "solutionSteps": [
        "Draw the two vectors and the resultant from the same origin. Their parallelogram forms a triangle with sides P, Q and R.",
        "For example, take a right triangle with perpendicular vectors.",
        "\\(\\displaystyle P=4\\)",
        "\\(\\displaystyle Q=3\\)",
        "\\(\\displaystyle \\tan\\theta_1=\\frac34\\)",
        "\\(\\displaystyle \\tan\\theta_2=\\frac43\\)",
        "In that triangle, the greater side is opposite the greater angle.",
        "\\(\\displaystyle P&gt;Q\\implies\\theta_2&gt;\\theta_1\\)",
        "The resultant is closer to the larger vector."
      ],
      "solutionSimulation": "boards/iit-foundation/grade9/ch5/ws1-vector-simulation.html?v=20261214.8&model=%7B%22v%22%3A%5B%5B5%2C0%2C0%5D%2C%5B1.5000000000000004%2C2.598076211353316%2C0%5D%5D%2C%22mode%22%3A%22sum%22%2C%22angle%22%3A60%2C%22labels%22%3A%5B%22P%22%2C%22Q%22%5D%2C%22resultLabel%22%3A%22R%22%2C%22resultAngles%22%3Atrue%7D",
      "vectorWorksheetLayout": true,
      "spatialSimulation": false,
      "solutionSummary": "Angles made by the resultant with its two component vectors."
    },
    {
      "no": 4,
      "question": "Vector addition gives maximum magnitude when vectors are",
      "options": {
        "A": "Noncoplanar",
        "B": "Parallel in same direction",
        "C": "Orthogonal",
        "D": "Coplanar"
      },
      "explanation": "<div>\\(\\displaystyle R^2=P^2+Q^2+2PQ\\cos\\theta\\)</div><div>P and Q are magnitudes, so their product is positive. The resultant is largest when the cosine is largest.</div><div>\\(\\displaystyle \\cos\\theta=1\\)</div><div>\\(\\displaystyle \\theta=0^\\circ\\)</div><div>\\(\\displaystyle R_{\\max}=\\sqrt{P^2+Q^2+2PQ}\\)</div><div>\\(\\displaystyle =\\sqrt{(P+Q)^2}\\)</div><div>\\(\\displaystyle =P+Q\\)</div><div>The two vectors must be parallel and point in the same direction.</div>",
      "solutionSteps": [
        "\\(\\displaystyle R^2=P^2+Q^2+2PQ\\cos\\theta\\)",
        "P and Q are magnitudes, so their product is positive. The resultant is largest when the cosine is largest.",
        "\\(\\displaystyle \\cos\\theta=1\\)",
        "\\(\\displaystyle \\theta=0^\\circ\\)",
        "\\(\\displaystyle R_{\\max}=\\sqrt{P^2+Q^2+2PQ}\\)",
        "\\(\\displaystyle =\\sqrt{(P+Q)^2}\\)",
        "\\(\\displaystyle =P+Q\\)",
        "The two vectors must be parallel and point in the same direction."
      ],
      "solutionSimulation": "boards/iit-foundation/grade9/ch5/ws1-vector-simulation.html?v=20261214.8&model=%7B%22v%22%3A%5B%5B4%2C0%2C0%5D%2C%5B3%2C0%2C0%5D%5D%2C%22mode%22%3A%22sum%22%2C%22angle%22%3A0%2C%22labels%22%3A%5B%22P%22%2C%22Q%22%5D%2C%22resultLabel%22%3A%22R%22%7D",
      "vectorWorksheetLayout": true,
      "spatialSimulation": false,
      "solutionSummary": "Condition for maximum vector sum.",
      "flatDiagram": true
    },
    {
      "no": 5,
      "question": "Vector subtraction obeys which of these laws?",
      "options": {
        "A": "Commutative",
        "B": "Associative",
        "C": "Distributive",
        "D": "None"
      },
      "explanation": "<div>Subtraction is addition of the negative vector.</div><div>\\(\\displaystyle \\vec A-\\vec B=\\vec A+(-\\vec B)\\)</div><div>Changing the order reverses the difference.</div><div>\\(\\displaystyle \\vec B-\\vec A=-(\\vec A-\\vec B)\\)</div><div>So it is not commutative. Grouping also changes the result.</div><div>\\(\\displaystyle (\\vec A-\\vec B)-\\vec C=\\vec A-\\vec B-\\vec C\\)</div><div>\\(\\displaystyle \\vec A-(\\vec B-\\vec C)=\\vec A-\\vec B+\\vec C\\)</div><div>Thus subtraction is not generally associative either. Distributivity requires a separate multiplication operation.</div>",
      "solutionSteps": [
        "Subtraction is addition of the negative vector.",
        "\\(\\displaystyle \\vec A-\\vec B=\\vec A+(-\\vec B)\\)",
        "Changing the order reverses the difference.",
        "\\(\\displaystyle \\vec B-\\vec A=-(\\vec A-\\vec B)\\)",
        "So it is not commutative. Grouping also changes the result.",
        "\\(\\displaystyle (\\vec A-\\vec B)-\\vec C=\\vec A-\\vec B-\\vec C\\)",
        "\\(\\displaystyle \\vec A-(\\vec B-\\vec C)=\\vec A-\\vec B+\\vec C\\)",
        "Thus subtraction is not generally associative either. Distributivity requires a separate multiplication operation."
      ],
      "solutionSimulation": "boards/iit-foundation/grade9/ch5/ws1-vector-simulation.html?v=20261214.8&model=%7B%22v%22%3A%5B%5B4%2C0%2C0%5D%2C%5B1.5000000000000004%2C2.598076211353316%2C0%5D%5D%2C%22mode%22%3A%22difference%22%2C%22angle%22%3A60%2C%22labels%22%3A%5B%22P%22%2C%22Q%22%5D%2C%22resultLabel%22%3A%22R%22%7D",
      "vectorWorksheetLayout": true,
      "spatialSimulation": false,
      "solutionSummary": "Laws of vector subtraction."
    },
    {
      "no": 6,
      "question": "The associative law is obeyed by",
      "options": {
        "A": "Addition of vectors",
        "B": "Subtraction of vectors",
        "C": "Both",
        "D": "None"
      },
      "explanation": "<div>Take three vectors A, B and C. In head-to-tail addition, grouping does not change the starting and ending points.</div><div>\\(\\displaystyle (\\vec A+\\vec B)+\\vec C=\\vec A+\\vec B+\\vec C\\)</div><div>\\(\\displaystyle \\vec A+(\\vec B+\\vec C)=\\vec A+\\vec B+\\vec C\\)</div><div>The resultant is the same in both groupings, even when the vectors are not coplanar.</div>",
      "solutionSteps": [
        "Take three vectors A, B and C. In head-to-tail addition, grouping does not change the starting and ending points.",
        "\\(\\displaystyle (\\vec A+\\vec B)+\\vec C=\\vec A+\\vec B+\\vec C\\)",
        "\\(\\displaystyle \\vec A+(\\vec B+\\vec C)=\\vec A+\\vec B+\\vec C\\)",
        "The resultant is the same in both groupings, even when the vectors are not coplanar."
      ],
      "solutionSimulation": "boards/iit-foundation/grade9/ch5/ws1-vector-simulation.html?v=20261214.8&model=%7B%22mode%22%3A%22polygon%22%2C%22v%22%3A%5B%5B4%2C0%2C0%5D%2C%5B0%2C3%2C0%5D%2C%5B-2%2C1%2C0%5D%5D%2C%22spatialExample%22%3A%5B%5B4%2C0%2C0%5D%2C%5B0%2C3%2C0%5D%2C%5B-2%2C1%2C2%5D%5D%2C%22allow3d%22%3Atrue%2C%22labels%22%3A%5B%22A%22%2C%22B%22%2C%22C%22%5D%2C%22resultLabel%22%3A%22R%22%7D",
      "vectorWorksheetLayout": true,
      "spatialSimulation": true,
      "solutionSummary": "Associative law of vector addition."
    },
    {
      "no": 7,
      "question": "Choose the correct statement",
      "options": {
        "A": "If \\(\\vec{P}+\\vec{Q}=\\vec{P}-\\vec{Q}\\), \\(\\vec{Q}\\) is null",
        "B": "If \\(2P\\cos(\\frac{\\theta}{2})=\\sqrt{3}\\), \\(\\vec{P}\\) and \\(\\vec{Q}\\) must be perpendicular",
        "C": "Both",
        "D": "None"
      },
      "explanation": "<div>\\(\\displaystyle \\vec P+\\vec Q=\\vec P-\\vec Q\\)</div><div>\\(\\displaystyle \\cancel{\\vec P}+\\vec Q=\\cancel{\\vec P}-\\vec Q\\)</div><div>\\(\\displaystyle \\vec Q=-\\vec Q\\)</div><div>\\(\\displaystyle \\vec Q+\\vec Q=\\vec0\\)</div><div>\\(\\displaystyle 2\\vec Q=\\vec0\\)</div><div>\\(\\displaystyle \\vec Q=\\frac{\\vec0}{2}\\)</div><div>\\(\\displaystyle =\\vec0\\)</div><div>So Q is a null vector. The second statement alone does not specify an angle without specifying P.</div>",
      "solutionSteps": [
        "\\(\\displaystyle \\vec P+\\vec Q=\\vec P-\\vec Q\\)",
        "\\(\\displaystyle \\cancel{\\vec P}+\\vec Q=\\cancel{\\vec P}-\\vec Q\\)",
        "\\(\\displaystyle \\vec Q=-\\vec Q\\)",
        "\\(\\displaystyle \\vec Q+\\vec Q=\\vec0\\)",
        "\\(\\displaystyle 2\\vec Q=\\vec0\\)",
        "\\(\\displaystyle \\vec Q=\\frac{\\vec0}{2}\\)",
        "\\(\\displaystyle =\\vec0\\)",
        "So Q is a null vector. The second statement alone does not specify an angle without specifying P."
      ],
      "solutionSimulation": "boards/iit-foundation/grade9/ch5/ws1-vector-simulation.html?v=20261214.8&model=%7B%22v%22%3A%5B%5B4%2C0%2C0%5D%2C%5B0%2C0%2C0%5D%5D%2C%22mode%22%3A%22both%22%2C%22angle%22%3A0%2C%22labels%22%3A%5B%22P%22%2C%22Q%22%5D%2C%22resultLabel%22%3A%22R%22%7D",
      "vectorWorksheetLayout": true,
      "spatialSimulation": false,
      "solutionSummary": "Test the statements about vector sum and difference.",
      "flatDiagram": true
    },
    {
      "no": 8,
      "question": "Maximum magnitude of \\(|\\vec{P}-\\vec{Q}|\\) is",
      "options": {
        "A": "\\(P-Q\\)",
        "B": "\\(P+Q\\)",
        "C": "\\(P^{2}+Q^{2}\\)",
        "D": "\\(P^{2}-Q^{2}\\)"
      },
      "explanation": "<div>The difference of two vectors is the sum of the first and the negative of the second.</div><div>\\(\\displaystyle |\\vec P-\\vec Q|=\\sqrt{P^2+Q^2-2PQ\\cos\\theta}\\)</div><div>\\(\\displaystyle \\theta=180^\\circ\\)</div><div>\\(\\displaystyle \\cos\\theta=-1\\)</div><div>\\(\\displaystyle |\\vec P-\\vec Q|_{\\max}=\\sqrt{P^2+Q^2-2PQ(-1)}\\)</div><div>\\(\\displaystyle =\\sqrt{P^2+Q^2+2PQ}\\)</div><div>\\(\\displaystyle =\\sqrt{(P+Q)^2}\\)</div><div>\\(\\displaystyle =P+Q\\)</div>",
      "solutionSteps": [
        "The difference of two vectors is the sum of the first and the negative of the second.",
        "\\(\\displaystyle |\\vec P-\\vec Q|=\\sqrt{P^2+Q^2-2PQ\\cos\\theta}\\)",
        "\\(\\displaystyle \\theta=180^\\circ\\)",
        "\\(\\displaystyle \\cos\\theta=-1\\)",
        "\\(\\displaystyle |\\vec P-\\vec Q|_{\\max}=\\sqrt{P^2+Q^2-2PQ(-1)}\\)",
        "\\(\\displaystyle =\\sqrt{P^2+Q^2+2PQ}\\)",
        "\\(\\displaystyle =\\sqrt{(P+Q)^2}\\)",
        "\\(\\displaystyle =P+Q\\)"
      ],
      "solutionSimulation": "boards/iit-foundation/grade9/ch5/ws1-vector-simulation.html?v=20261214.8&model=%7B%22v%22%3A%5B%5B4%2C0%2C0%5D%2C%5B-3%2C0%2C0%5D%5D%2C%22mode%22%3A%22difference%22%2C%22angle%22%3A180%2C%22labels%22%3A%5B%22P%22%2C%22Q%22%5D%2C%22resultLabel%22%3A%22R%22%7D",
      "vectorWorksheetLayout": true,
      "spatialSimulation": false,
      "solutionSummary": "Maximum magnitude of a vector difference.",
      "flatDiagram": true
    },
    {
      "no": 9,
      "question": "If \\(\\vec{A}+\\vec{B}=\\vec{C}\\) and angle between \\(\\vec{A}\\) and \\(\\vec{B}\\) is \\(120^{\\circ}\\), C is",
      "options": {
        "A": "Equal to \\(|\\vec{A}-\\vec{B}|\\)",
        "B": "Less than \\(|\\vec{A}-\\vec{B}|\\)",
        "C": "Greater than \\(|\\vec{A}-\\vec{B}|\\)",
        "D": "May equal \\(|\\vec{A}-\\vec{B}|\\)"
      },
      "explanation": "<div>The angle is 120°, so the cosine is −1/2.</div><div>\\(\\displaystyle C^2=A^2+B^2+2AB\\cos120^\\circ\\)</div><div>\\(\\displaystyle =A^2+B^2+\\cancel2 AB\\left(-\\frac1{\\cancel2}\\right)\\)</div><div>\\(\\displaystyle =A^2+B^2-AB\\)</div><div>\\(\\displaystyle |\\vec A-\\vec B|^2=A^2+B^2-2AB\\cos120^\\circ\\)</div><div>\\(\\displaystyle =A^2+B^2-\\cancel2 AB\\left(-\\frac1{\\cancel2}\\right)\\)</div><div>\\(\\displaystyle =A^2+B^2+AB\\)</div><div>\\(\\displaystyle |\\vec A-\\vec B|^2-C^2=AB+AB\\)</div><div>\\(\\displaystyle =2AB&gt;0\\)</div><div>\\(\\displaystyle C&lt;|\\vec A-\\vec B|\\)</div>",
      "solutionSteps": [
        "The angle is 120°, so the cosine is −1/2.",
        "\\(\\displaystyle C^2=A^2+B^2+2AB\\cos120^\\circ\\)",
        "\\(\\displaystyle =A^2+B^2+\\cancel2 AB\\left(-\\frac1{\\cancel2}\\right)\\)",
        "\\(\\displaystyle =A^2+B^2-AB\\)",
        "\\(\\displaystyle |\\vec A-\\vec B|^2=A^2+B^2-2AB\\cos120^\\circ\\)",
        "\\(\\displaystyle =A^2+B^2-\\cancel2 AB\\left(-\\frac1{\\cancel2}\\right)\\)",
        "\\(\\displaystyle =A^2+B^2+AB\\)",
        "\\(\\displaystyle |\\vec A-\\vec B|^2-C^2=AB+AB\\)",
        "\\(\\displaystyle =2AB&gt;0\\)",
        "\\(\\displaystyle C&lt;|\\vec A-\\vec B|\\)"
      ],
      "solutionSimulation": "boards/iit-foundation/grade9/ch5/ws1-vector-simulation.html?v=20261214.8&model=%7B%22v%22%3A%5B%5B4%2C0%2C0%5D%2C%5B-1.4999999999999993%2C2.598076211353316%2C0%5D%5D%2C%22mode%22%3A%22both%22%2C%22angle%22%3A120%2C%22labels%22%3A%5B%22A%22%2C%22B%22%5D%2C%22resultLabel%22%3A%22C%22%7D",
      "vectorWorksheetLayout": true,
      "spatialSimulation": false,
      "solutionSummary": "Compare vector sum and difference for an included angle of 120°."
    },
    {
      "no": 10,
      "question": "If \\(\\vec{P}+\\vec{Q}=\\vec{R}\\), then",
      "options": {
        "A": "R always greater than P",
        "B": "R always \\(P+Q\\)",
        "C": "R never \\(P+Q\\)",
        "D": "R may be less than P or Q"
      },
      "explanation": "<div>The resultant is largest when the vectors are parallel and smallest when they are opposite.</div><div>\\(\\displaystyle R_{\\max}=P+Q\\)</div><div>\\(\\displaystyle R_{\\min}=|P-Q|\\)</div><div>Opposite directions, for example:</div><div>\\(\\displaystyle P=4\\)</div><div>\\(\\displaystyle Q=3\\)</div><div>\\(\\displaystyle R=|4-3|\\)</div><div>\\(\\displaystyle =1\\)</div><div>The resultant can be smaller than either original magnitude.</div>",
      "solutionSteps": [
        "The resultant is largest when the vectors are parallel and smallest when they are opposite.",
        "\\(\\displaystyle R_{\\max}=P+Q\\)",
        "\\(\\displaystyle R_{\\min}=|P-Q|\\)",
        "Opposite directions, for example:",
        "\\(\\displaystyle P=4\\)",
        "\\(\\displaystyle Q=3\\)",
        "\\(\\displaystyle R=|4-3|\\)",
        "\\(\\displaystyle =1\\)",
        "The resultant can be smaller than either original magnitude."
      ],
      "solutionSimulation": "boards/iit-foundation/grade9/ch5/ws1-vector-simulation.html?v=20261214.8&model=%7B%22v%22%3A%5B%5B4%2C0%2C0%5D%2C%5B-3%2C0%2C0%5D%5D%2C%22mode%22%3A%22sum%22%2C%22angle%22%3A180%2C%22labels%22%3A%5B%22P%22%2C%22Q%22%5D%2C%22resultLabel%22%3A%22R%22%7D",
      "vectorWorksheetLayout": true,
      "spatialSimulation": false,
      "solutionSummary": "Bounds on the magnitude of a vector resultant.",
      "flatDiagram": true
    },
    {
      "no": 11,
      "question": "Vector sum of forces \\(10\\,\\mathrm{N}\\) and \\(6\\,\\mathrm{N}\\) cannot be",
      "options": {
        "A": "\\(4\\,\\mathrm{N}\\)",
        "B": "\\(8\\,\\mathrm{N}\\)",
        "C": "\\(12\\,\\mathrm{N}\\)",
        "D": "\\(2\\,\\mathrm{N}\\)"
      },
      "explanation": "<div>The maximum resultant occurs when the forces act in the same direction. The minimum occurs when they act in opposite directions.</div><div>\\(\\displaystyle \\cos 0^\\circ=1\\)</div><div>\\(\\displaystyle R_{\\max}^2=P^2+Q^2+2PQ\\)</div><div>\\(\\displaystyle =(P+Q)^2\\)</div><div>\\(\\displaystyle R_{\\max}=P+Q\\)</div><div>\\(\\displaystyle =10+6\\)</div><div>\\(\\displaystyle =16\\,\\mathrm N\\)</div><div>\\(\\displaystyle R_{\\min}=|P-Q|\\)</div><div>\\(\\displaystyle =|10-6|\\)</div><div>\\(\\displaystyle =4\\,\\mathrm N\\)</div><div>\\(\\displaystyle 4\\,\\mathrm N\\le R\\le16\\,\\mathrm N\\)</div><div>2 N is below the minimum, so it is impossible.</div>",
      "solutionSteps": [
        "The maximum resultant occurs when the forces act in the same direction. The minimum occurs when they act in opposite directions.",
        "\\(\\displaystyle \\cos 0^\\circ=1\\)",
        "\\(\\displaystyle R_{\\max}^2=P^2+Q^2+2PQ\\)",
        "\\(\\displaystyle =(P+Q)^2\\)",
        "\\(\\displaystyle R_{\\max}=P+Q\\)",
        "\\(\\displaystyle =10+6\\)",
        "\\(\\displaystyle =16\\,\\mathrm N\\)",
        "\\(\\displaystyle R_{\\min}=|P-Q|\\)",
        "\\(\\displaystyle =|10-6|\\)",
        "\\(\\displaystyle =4\\,\\mathrm N\\)",
        "\\(\\displaystyle 4\\,\\mathrm N\\le R\\le16\\,\\mathrm N\\)",
        "2 N is below the minimum, so it is impossible."
      ],
      "solutionSimulation": "boards/iit-foundation/grade9/ch5/ws1-vector-simulation.html?v=20261214.8&model=%7B%22v%22%3A%5B%5B10%2C0%2C0%5D%2C%5B-6%2C0%2C0%5D%5D%2C%22mode%22%3A%22sum%22%2C%22angle%22%3A180%2C%22sweep%22%3Atrue%2C%22labels%22%3A%5B%22P%22%2C%22Q%22%5D%2C%22resultLabel%22%3A%22R%22%2C%22unit%22%3A%22N%22%7D",
      "vectorWorksheetLayout": true,
      "spatialSimulation": false,
      "solutionSummary": "Possible resultants of forces 10 N and 6 N.",
      "flatDiagram": true
    },
    {
      "no": 12,
      "question": "If \\(\\vec{P}=4\\hat{i}+2\\hat{j}+6\\hat{k}\\) and \\(\\vec{Q}=\\hat{i}+3\\hat{j}-3\\hat{k}\\), find \\(\\vec{P}+\\vec{Q}\\).",
      "options": {
        "A": "\\(5\\hat{i}+5\\hat{j}+3\\hat{k}\\)",
        "B": "\\(3\\hat{i}+5\\hat{j}-3\\hat{k}\\)",
        "C": "\\(5\\hat{i}-5\\hat{j}+3\\hat{k}\\)",
        "D": "\\(\\hat{i}-3\\hat{j}+3\\hat{k}\\)"
      },
      "explanation": "<div>\\(\\displaystyle R_x=4+1=5\\)</div><div>\\(\\displaystyle R_y=2+3=5\\)</div><div>\\(\\displaystyle R_z=6-3=3\\)</div><div>\\(\\displaystyle \\vec R=R_x\\hat i+R_y\\hat j+R_z\\hat k\\)</div><div>\\(\\displaystyle =5\\hat i+5\\hat j+3\\hat k\\)</div>",
      "solutionSteps": [
        "\\(\\displaystyle R_x=4+1=5\\)",
        "\\(\\displaystyle R_y=2+3=5\\)",
        "\\(\\displaystyle R_z=6-3=3\\)",
        "\\(\\displaystyle \\vec R=R_x\\hat i+R_y\\hat j+R_z\\hat k\\)",
        "\\(\\displaystyle =5\\hat i+5\\hat j+3\\hat k\\)"
      ],
      "solutionSimulation": "boards/iit-foundation/grade9/ch5/ws1-vector-simulation.html?v=20261214.8&model=%7B%22mode%22%3A%22sum%22%2C%22v%22%3A%5B%5B4%2C2%2C6%5D%2C%5B1%2C3%2C-3%5D%5D%2C%22allow3d%22%3Atrue%2C%22labels%22%3A%5B%22P%22%2C%22Q%22%5D%2C%22resultLabel%22%3A%22R%22%7D",
      "vectorWorksheetLayout": true,
      "spatialSimulation": true,
      "solutionSummary": "Add P and Q using their x, y and z components."
    },
    {
      "no": 13,
      "question": "Maximum and minimum resultants are in ratio \\(4:3\\). Forces are in ratio",
      "options": {
        "A": "\\(7:1\\)",
        "B": "\\(1:5\\)",
        "C": "\\(4:7\\)",
        "D": "\\(3:7\\)"
      },
      "explanation": "<div>Let the larger and smaller force magnitudes be \\(P,Q\\).</div><div>\\(\\displaystyle R_{\\max}=P+Q\\)</div><div>\\(\\displaystyle R_{\\min}=P-Q\\)</div><div>\\(\\displaystyle \\frac{P+Q}{P-Q}=\\frac{4}{3}\\)</div><div>\\(\\displaystyle 3(P+Q)=4(P-Q)\\)</div><div>\\(\\displaystyle 3P+3Q=4P-4Q\\)</div><div>\\(\\displaystyle 3Q+4Q=4P-3P\\)</div><div>\\(\\displaystyle 7Q=1P\\)</div><div>\\(\\displaystyle 1P=7Q\\)</div><div>\\(\\displaystyle \\frac{1P}{1Q}=\\frac{7Q}{1Q}\\)</div><div>\\(\\displaystyle \\frac{P}{Q}=\\frac{7}{1}\\)</div><div>\\(\\displaystyle P:Q=7:1\\)</div>",
      "solutionSteps": [
        "Let the larger and smaller force magnitudes be \\(P,Q\\).",
        "\\(\\displaystyle R_{\\max}=P+Q\\)",
        "\\(\\displaystyle R_{\\min}=P-Q\\)",
        "\\(\\displaystyle \\frac{P+Q}{P-Q}=\\frac{4}{3}\\)",
        "\\(\\displaystyle 3(P+Q)=4(P-Q)\\)",
        "\\(\\displaystyle 3P+3Q=4P-4Q\\)",
        "\\(\\displaystyle 3Q+4Q=4P-3P\\)",
        "\\(\\displaystyle 7Q=1P\\)",
        "\\(\\displaystyle 1P=7Q\\)",
        "\\(\\displaystyle \\frac{1P}{1Q}=\\frac{7Q}{1Q}\\)",
        "\\(\\displaystyle \\frac{P}{Q}=\\frac{7}{1}\\)",
        "\\(\\displaystyle P:Q=7:1\\)"
      ],
      "solutionSimulation": "boards/iit-foundation/grade9/ch5/ws1-vector-simulation.html?v=20261214.8&model=%7B%22v%22%3A%5B%5B7%2C0%2C0%5D%2C%5B1%2C0%2C0%5D%5D%2C%22mode%22%3A%22sum%22%2C%22angle%22%3A0%2C%22sweep%22%3Atrue%2C%22labels%22%3A%5B%22P%22%2C%22Q%22%5D%2C%22resultLabel%22%3A%22R%22%7D",
      "vectorWorksheetLayout": true,
      "spatialSimulation": false,
      "solutionSummary": "Force ratio when maximum : minimum resultant is 4 : 3.",
      "flatDiagram": true
    },
    {
      "no": 14,
      "question": "At what angle should forces 2P and \\(\\sqrt{2}\\) P act for resultant \\(\\sqrt{10}\\) P?",
      "options": {
        "A": "\\(45^{\\circ}\\)",
        "B": "\\(60^{\\circ}\\)",
        "C": "\\(90^{\\circ}\\)",
        "D": "\\(120^{\\circ}\\)"
      },
      "explanation": "<div>\\(\\displaystyle R^2=P^2+Q^2+2PQ\\cos\\theta\\)</div><div>\\(\\displaystyle (2P)^2=2^2P^2\\)</div><div>\\(\\displaystyle =4P^2\\)</div><div>\\(\\displaystyle (\\sqrt2P)^2=2P^2\\)</div><div>\\(\\displaystyle (\\sqrt{10}P)^2=10P^2\\)</div><div>\\(\\displaystyle (\\sqrt{10}P)^2=(2P)^2+(\\sqrt2P)^2\\)</div><div>\\(\\displaystyle \\quad+2(2P)(\\sqrt2P)\\cos\\theta\\)</div><div>\\(\\displaystyle 10P^2=4P^2+2P^2+4\\sqrt2P^2\\cos\\theta\\)</div><div>\\(\\displaystyle =6P^2+4\\sqrt2P^2\\cos\\theta\\)</div><div>\\(\\displaystyle 4\\sqrt2P^2\\cos\\theta=10P^2-6P^2\\)</div><div>\\(\\displaystyle =4P^2\\)</div><div>\\(\\displaystyle \\cos\\theta=\\frac{\\cancel{4P^2}}{\\sqrt2\\cancel{4P^2}}\\)</div><div>\\(\\displaystyle =\\frac1{\\sqrt2}\\)</div><div>\\(\\displaystyle \\theta=45^\\circ\\)</div>",
      "solutionSteps": [
        "\\(\\displaystyle R^2=P^2+Q^2+2PQ\\cos\\theta\\)",
        "\\(\\displaystyle (2P)^2=2^2P^2\\)",
        "\\(\\displaystyle =4P^2\\)",
        "\\(\\displaystyle (\\sqrt2P)^2=2P^2\\)",
        "\\(\\displaystyle (\\sqrt{10}P)^2=10P^2\\)",
        "\\(\\displaystyle (\\sqrt{10}P)^2=(2P)^2+(\\sqrt2P)^2\\)",
        "\\(\\displaystyle \\quad+2(2P)(\\sqrt2P)\\cos\\theta\\)",
        "\\(\\displaystyle 10P^2=4P^2+2P^2+4\\sqrt2P^2\\cos\\theta\\)",
        "\\(\\displaystyle =6P^2+4\\sqrt2P^2\\cos\\theta\\)",
        "\\(\\displaystyle 4\\sqrt2P^2\\cos\\theta=10P^2-6P^2\\)",
        "\\(\\displaystyle =4P^2\\)",
        "\\(\\displaystyle \\cos\\theta=\\frac{\\cancel{4P^2}}{\\sqrt2\\cancel{4P^2}}\\)",
        "\\(\\displaystyle =\\frac1{\\sqrt2}\\)",
        "\\(\\displaystyle \\theta=45^\\circ\\)"
      ],
      "solutionSimulation": "boards/iit-foundation/grade9/ch5/ws1-vector-simulation.html?v=20261214.8&model=%7B%22v%22%3A%5B%5B2%2C0%2C0%5D%2C%5B1.0000000000000002%2C1%2C0%5D%5D%2C%22mode%22%3A%22sum%22%2C%22angle%22%3A45%2C%22labels%22%3A%5B%22P%22%2C%22Q%22%5D%2C%22resultLabel%22%3A%22R%22%2C%22unit%22%3A%22P%22%7D",
      "vectorWorksheetLayout": true,
      "spatialSimulation": false,
      "solutionSummary": "Angle needed for resultant √10 P from forces 2P and √2 P."
    },
    {
      "no": 15,
      "question": "If \\(P=Q\\) and \\(\\theta =120\\)°, which is true?",
      "options": {
        "A": "\\(P=Q\\ne R\\)",
        "B": "\\(P=Q=R\\)",
        "C": "Both",
        "D": "None"
      },
      "explanation": "<div>For equal forces the resultant lies along the angle bisector.</div><div>\\(\\displaystyle \\frac{\\theta}{2}=\\frac{120^\\circ}{2}\\)</div><div>\\(\\displaystyle =60^\\circ\\)</div><div>\\(\\displaystyle R=2P\\cos\\frac{\\theta}{2}\\)</div><div>\\(\\displaystyle =2P\\cos\\frac{120^\\circ}{2}\\)</div><div>\\(\\displaystyle =2P\\cos60^\\circ\\)</div><div>\\(\\displaystyle =\\cancel2P\\times\\frac1{\\cancel2}\\)</div><div>\\(\\displaystyle =P\\)</div><div>All three magnitudes are equal.</div>",
      "solutionSteps": [
        "For equal forces the resultant lies along the angle bisector.",
        "\\(\\displaystyle \\frac{\\theta}{2}=\\frac{120^\\circ}{2}\\)",
        "\\(\\displaystyle =60^\\circ\\)",
        "\\(\\displaystyle R=2P\\cos\\frac{\\theta}{2}\\)",
        "\\(\\displaystyle =2P\\cos\\frac{120^\\circ}{2}\\)",
        "\\(\\displaystyle =2P\\cos60^\\circ\\)",
        "\\(\\displaystyle =\\cancel2P\\times\\frac1{\\cancel2}\\)",
        "\\(\\displaystyle =P\\)",
        "All three magnitudes are equal."
      ],
      "solutionSimulation": "boards/iit-foundation/grade9/ch5/ws1-vector-simulation.html?v=20261214.8&model=%7B%22v%22%3A%5B%5B4%2C0%2C0%5D%2C%5B-1.9999999999999991%2C3.464101615137755%2C0%5D%5D%2C%22mode%22%3A%22sum%22%2C%22angle%22%3A120%2C%22labels%22%3A%5B%22P%22%2C%22Q%22%5D%2C%22resultLabel%22%3A%22R%22%7D",
      "vectorWorksheetLayout": true,
      "spatialSimulation": false,
      "solutionSummary": "Equal vectors at an included angle of 120°."
    },
    {
      "no": 16,
      "question": "For perpendicular vectors \\(\\vec{P}\\) and \\(\\vec{Q}\\), R is",
      "options": {
        "A": "\\(P^{2}+Q^{2}\\)",
        "B": "\\(\\sqrt{P^{2}+Q^{2}}\\)",
        "C": "\\(P^{2}-Q^{2}\\)",
        "D": "\\(\\sqrt{P^{2}-Q^{2}}\\)"
      },
      "explanation": "<div>The angle between perpendicular vectors is 90°.</div><div>\\(\\displaystyle R^2=P^2+Q^2+2PQ\\cos90^\\circ\\)</div><div>\\(\\displaystyle =P^2+Q^2+2PQ(0)\\)</div><div>\\(\\displaystyle =P^2+Q^2\\)</div><div>\\(\\displaystyle R=\\sqrt{P^2+Q^2}\\)</div>",
      "solutionSteps": [
        "The angle between perpendicular vectors is 90°.",
        "\\(\\displaystyle R^2=P^2+Q^2+2PQ\\cos90^\\circ\\)",
        "\\(\\displaystyle =P^2+Q^2+2PQ(0)\\)",
        "\\(\\displaystyle =P^2+Q^2\\)",
        "\\(\\displaystyle R=\\sqrt{P^2+Q^2}\\)"
      ],
      "solutionSimulation": "boards/iit-foundation/grade9/ch5/ws1-vector-simulation.html?v=20261214.8&model=%7B%22v%22%3A%5B%5B4%2C0%2C0%5D%2C%5B0%2C3%2C0%5D%5D%2C%22mode%22%3A%22sum%22%2C%22angle%22%3A90%2C%22labels%22%3A%5B%22P%22%2C%22Q%22%5D%2C%22resultLabel%22%3A%22R%22%7D",
      "vectorWorksheetLayout": true,
      "spatialSimulation": false,
      "solutionSummary": "Resultant of perpendicular vectors."
    },
    {
      "no": 17,
      "question": "Resultant of equal vectors P at angle \\(\\theta \\) is",
      "options": {
        "A": "\\(2P \\cos (\\frac{\\theta}{2})\\)",
        "B": "\\(2P \\sin (\\frac{\\theta}{2})\\)",
        "C": "\\(2P \\cos \\theta \\)",
        "D": "\\(2P \\sin \\theta \\)"
      },
      "explanation": "<div>Both vectors have magnitude P.</div><div>\\(\\displaystyle R^2=P^2+P^2+2P^2\\cos\\theta\\)</div><div>\\(\\displaystyle =2P^2+2P^2\\cos\\theta\\)</div><div>\\(\\displaystyle =2P^2(1+\\cos\\theta)\\)</div><div>\\(\\displaystyle 1+\\cos\\theta=2\\cos^2\\frac\\theta2\\)</div><div>\\(\\displaystyle R^2=2P^2\\left(2\\cos^2\\frac\\theta2\\right)\\)</div><div>\\(\\displaystyle =4P^2\\cos^2\\frac\\theta2\\)</div><div>\\(\\displaystyle R=2P\\cos\\frac\\theta2\\)</div>",
      "solutionSteps": [
        "Both vectors have magnitude P.",
        "\\(\\displaystyle R^2=P^2+P^2+2P^2\\cos\\theta\\)",
        "\\(\\displaystyle =2P^2+2P^2\\cos\\theta\\)",
        "\\(\\displaystyle =2P^2(1+\\cos\\theta)\\)",
        "\\(\\displaystyle 1+\\cos\\theta=2\\cos^2\\frac\\theta2\\)",
        "\\(\\displaystyle R^2=2P^2\\left(2\\cos^2\\frac\\theta2\\right)\\)",
        "\\(\\displaystyle =4P^2\\cos^2\\frac\\theta2\\)",
        "\\(\\displaystyle R=2P\\cos\\frac\\theta2\\)"
      ],
      "solutionSimulation": "boards/iit-foundation/grade9/ch5/ws1-vector-simulation.html?v=20261214.8&model=%7B%22v%22%3A%5B%5B4%2C0%2C0%5D%2C%5B2.0000000000000004%2C3.4641016151377544%2C0%5D%5D%2C%22mode%22%3A%22sum%22%2C%22angle%22%3A60%2C%22sweep%22%3Atrue%2C%22labels%22%3A%5B%22P%E2%82%81%22%2C%22P%E2%82%82%22%5D%2C%22resultLabel%22%3A%22R%22%2C%22resultAngles%22%3Atrue%7D",
      "vectorWorksheetLayout": true,
      "spatialSimulation": false,
      "solutionSummary": "Resultant of two equal vectors at angle θ."
    },
    {
      "no": 18,
      "question": "For forces \\(12\\,\\mathrm{N}\\) and \\(9\\,\\mathrm{N}\\), ratio of maximum to minimum resultant is",
      "options": {
        "A": "\\(9:12\\)",
        "B": "\\(21:11\\)",
        "C": "\\(7:1\\)",
        "D": "\\(1:7\\)"
      },
      "explanation": "<div>The maximum resultant occurs when the forces act in the same direction. The minimum occurs when they act in opposite directions.</div><div>\\(\\displaystyle \\cos 0^\\circ=1\\)</div><div>\\(\\displaystyle R_{\\max}^2=P^2+Q^2+2PQ\\)</div><div>\\(\\displaystyle =(P+Q)^2\\)</div><div>\\(\\displaystyle R_{\\max}=P+Q\\)</div><div>\\(\\displaystyle =12+9\\)</div><div>\\(\\displaystyle =21\\,\\mathrm N\\)</div><div>\\(\\displaystyle R_{\\min}=|P-Q|\\)</div><div>\\(\\displaystyle =|12-9|\\)</div><div>\\(\\displaystyle =3\\,\\mathrm N\\)</div><div>\\(\\displaystyle \\frac{R_{\\max}}{R_{\\min}}=\\frac{21}{3}\\)</div><div>\\(\\displaystyle =\\frac{3\\times7}{3}\\)</div><div>\\(\\displaystyle =7\\)</div><div>\\(\\displaystyle R_{\\max}:R_{\\min}=7:1\\)</div>",
      "solutionSteps": [
        "The maximum resultant occurs when the forces act in the same direction. The minimum occurs when they act in opposite directions.",
        "\\(\\displaystyle \\cos 0^\\circ=1\\)",
        "\\(\\displaystyle R_{\\max}^2=P^2+Q^2+2PQ\\)",
        "\\(\\displaystyle =(P+Q)^2\\)",
        "\\(\\displaystyle R_{\\max}=P+Q\\)",
        "\\(\\displaystyle =12+9\\)",
        "\\(\\displaystyle =21\\,\\mathrm N\\)",
        "\\(\\displaystyle R_{\\min}=|P-Q|\\)",
        "\\(\\displaystyle =|12-9|\\)",
        "\\(\\displaystyle =3\\,\\mathrm N\\)",
        "\\(\\displaystyle \\frac{R_{\\max}}{R_{\\min}}=\\frac{21}{3}\\)",
        "\\(\\displaystyle =\\frac{3\\times7}{3}\\)",
        "\\(\\displaystyle =7\\)",
        "\\(\\displaystyle R_{\\max}:R_{\\min}=7:1\\)"
      ],
      "solutionSimulation": "boards/iit-foundation/grade9/ch5/ws1-vector-simulation.html?v=20261214.8&model=%7B%22v%22%3A%5B%5B12%2C0%2C0%5D%2C%5B9%2C0%2C0%5D%5D%2C%22mode%22%3A%22sum%22%2C%22angle%22%3A0%2C%22sweep%22%3Atrue%2C%22labels%22%3A%5B%22P%22%2C%22Q%22%5D%2C%22resultLabel%22%3A%22R%22%2C%22unit%22%3A%22N%22%7D",
      "vectorWorksheetLayout": true,
      "spatialSimulation": false,
      "solutionSummary": "Maximum-to-minimum resultant ratio for 12 N and 9 N.",
      "flatDiagram": true
    },
    {
      "no": 19,
      "question": "Forces \\(60\\,\\mathrm{N}\\) and \\(80\\,\\mathrm{N}\\) make angles \\(30^{\\circ}\\) and \\(150^{\\circ}\\) with x-axis. Resultant is nearly",
      "options": {
        "A": "\\(72\\,\\mathrm{N}\\)",
        "B": "\\(120\\,\\mathrm{N}\\)",
        "C": "\\(20\\,\\mathrm{N}\\)",
        "D": "\\(70\\,\\mathrm{N}\\)"
      },
      "explanation": "<div>\\(\\displaystyle \\theta=150^\\circ-30^\\circ\\)</div><div>\\(\\displaystyle =120^\\circ\\)</div><div>\\(\\displaystyle 60^2=60\\times60\\)</div><div>\\(\\displaystyle =3600\\)</div><div>\\(\\displaystyle 80^2=80\\times80\\)</div><div>\\(\\displaystyle =6400\\)</div><div>\\(\\displaystyle \\cos120^\\circ=-\\frac12\\)</div><div>\\(\\displaystyle R^2=60^2+80^2+2(60)(80)\\cos120^\\circ\\)</div><div>\\(\\displaystyle =10000+9600(-\\frac12)\\)</div><div>\\(\\displaystyle =10000-\\frac{9600}{2}\\)</div><div>\\(\\displaystyle =10000-4800\\)</div><div>\\(\\displaystyle =5200\\)</div><div>\\(\\displaystyle R=\\sqrt{5200}\\)</div><div>\\(\\displaystyle \\approx72.11\\,\\mathrm N\\)</div>",
      "solutionSteps": [
        "\\(\\displaystyle \\theta=150^\\circ-30^\\circ\\)",
        "\\(\\displaystyle =120^\\circ\\)",
        "\\(\\displaystyle 60^2=60\\times60\\)",
        "\\(\\displaystyle =3600\\)",
        "\\(\\displaystyle 80^2=80\\times80\\)",
        "\\(\\displaystyle =6400\\)",
        "\\(\\displaystyle \\cos120^\\circ=-\\frac12\\)",
        "\\(\\displaystyle R^2=60^2+80^2+2(60)(80)\\cos120^\\circ\\)",
        "\\(\\displaystyle =10000+9600(-\\frac12)\\)",
        "\\(\\displaystyle =10000-\\frac{9600}{2}\\)",
        "\\(\\displaystyle =10000-4800\\)",
        "\\(\\displaystyle =5200\\)",
        "\\(\\displaystyle R=\\sqrt{5200}\\)",
        "\\(\\displaystyle \\approx72.11\\,\\mathrm N\\)"
      ],
      "solutionSimulation": "boards/iit-foundation/grade9/ch5/ws1-vector-simulation.html?v=20261214.8&model=%7B%22mode%22%3A%22sum%22%2C%22v%22%3A%5B%5B51.96152422706632%2C29.999999999999996%2C0%5D%2C%5B-69.2820323027551%2C39.99999999999999%2C0%5D%5D%2C%22angle%22%3A120%2C%22showComponents%22%3Atrue%2C%22labels%22%3A%5B%22F%E2%82%81%22%2C%22F%E2%82%82%22%5D%2C%22resultLabel%22%3A%22R%22%2C%22unit%22%3A%22N%22%2C%22showBearings%22%3Atrue%7D",
      "vectorWorksheetLayout": true,
      "spatialSimulation": false,
      "solutionSummary": "Resultant of 60 N and 80 N at 30° and 150° to +x."
    },
    {
      "no": 20,
      "question": "Equal perpendicular forces have resultant \\(14.14\\,\\mathrm{N}\\). Each is",
      "options": {
        "A": "\\(20\\,\\mathrm{N}\\)",
        "B": "\\(10\\,\\mathrm{N}\\)",
        "C": "\\(4\\,\\mathrm{N}\\)",
        "D": "None"
      },
      "explanation": "<div>Let each force have magnitude F. Since the forces are perpendicular, use Pythagoras.</div><div>\\(\\displaystyle R=\\sqrt{F^2+F^2}\\)</div><div>\\(\\displaystyle =\\sqrt{2F^2}\\)</div><div>\\(\\displaystyle =F\\sqrt2\\)</div><div>\\(\\displaystyle 14.14=F\\sqrt2\\)</div><div>\\(\\displaystyle F\\sqrt2=14.14\\)</div><div>\\(\\displaystyle F=\\frac{14.14}{\\sqrt2}\\)</div><div>\\(\\displaystyle \\approx\\frac{14.14}{1.414}\\)</div><div>\\(\\displaystyle \\approx10\\,\\mathrm N\\)</div>",
      "solutionSteps": [
        "Let each force have magnitude F. Since the forces are perpendicular, use Pythagoras.",
        "\\(\\displaystyle R=\\sqrt{F^2+F^2}\\)",
        "\\(\\displaystyle =\\sqrt{2F^2}\\)",
        "\\(\\displaystyle =F\\sqrt2\\)",
        "\\(\\displaystyle 14.14=F\\sqrt2\\)",
        "\\(\\displaystyle F\\sqrt2=14.14\\)",
        "\\(\\displaystyle F=\\frac{14.14}{\\sqrt2}\\)",
        "\\(\\displaystyle \\approx\\frac{14.14}{1.414}\\)",
        "\\(\\displaystyle \\approx10\\,\\mathrm N\\)"
      ],
      "solutionSimulation": "boards/iit-foundation/grade9/ch5/ws1-vector-simulation.html?v=20261214.8&model=%7B%22v%22%3A%5B%5B10%2C0%2C0%5D%2C%5B0%2C10%2C0%5D%5D%2C%22mode%22%3A%22sum%22%2C%22angle%22%3A90%2C%22labels%22%3A%5B%22F%E2%82%81%22%2C%22F%E2%82%82%22%5D%2C%22resultLabel%22%3A%22R%22%2C%22unit%22%3A%22N%22%7D",
      "vectorWorksheetLayout": true,
      "spatialSimulation": false,
      "solutionSummary": "Find each of two equal perpendicular forces; resultant 14.14 N."
    },
    {
      "no": 21,
      "question": "Vectors 7 and 24 have resultant 25. Angle between them is",
      "options": {
        "A": "\\(30^{\\circ}\\)",
        "B": "\\(60^{\\circ}\\)",
        "C": "\\(90^{\\circ}\\)",
        "D": "\\(120^{\\circ}\\)"
      },
      "explanation": "<div>\\(\\displaystyle R^2=P^2+Q^2+2PQ\\cos\\theta\\)</div><div>\\(\\displaystyle 7^2=7\\times 7\\)</div><div>\\(\\displaystyle =49\\)</div><div>\\(\\displaystyle 24^2=24\\times 24\\)</div><div>\\(\\displaystyle =576\\)</div><div>\\(\\displaystyle 25^2=25\\times 25\\)</div><div>\\(\\displaystyle =625\\)</div><div>\\(\\displaystyle 2PQ=2\\times 7\\times 24\\)</div><div>\\(\\displaystyle =14\\times 24\\)</div><div>\\(\\displaystyle =336\\)</div><div>\\(\\displaystyle 25^2=7^2+24^2+2(7)(24)\\cos\\theta\\)</div><div>\\(\\displaystyle 625=49+576+336\\cos\\theta\\)</div><div>\\(\\displaystyle 625=625+336\\cos\\theta\\)</div><div>\\(\\displaystyle 336\\cos\\theta=625-625\\)</div><div>\\(\\displaystyle =0\\)</div><div>\\(\\displaystyle \\cos\\theta=\\frac0{336}\\)</div><div>\\(\\displaystyle =0\\)</div><div>\\(\\displaystyle \\theta=90^\\circ\\)</div>",
      "solutionSteps": [
        "\\(\\displaystyle R^2=P^2+Q^2+2PQ\\cos\\theta\\)",
        "\\(\\displaystyle 7^2=7\\times 7\\)",
        "\\(\\displaystyle =49\\)",
        "\\(\\displaystyle 24^2=24\\times 24\\)",
        "\\(\\displaystyle =576\\)",
        "\\(\\displaystyle 25^2=25\\times 25\\)",
        "\\(\\displaystyle =625\\)",
        "\\(\\displaystyle 2PQ=2\\times 7\\times 24\\)",
        "\\(\\displaystyle =14\\times 24\\)",
        "\\(\\displaystyle =336\\)",
        "\\(\\displaystyle 25^2=7^2+24^2+2(7)(24)\\cos\\theta\\)",
        "\\(\\displaystyle 625=49+576+336\\cos\\theta\\)",
        "\\(\\displaystyle 625=625+336\\cos\\theta\\)",
        "\\(\\displaystyle 336\\cos\\theta=625-625\\)",
        "\\(\\displaystyle =0\\)",
        "\\(\\displaystyle \\cos\\theta=\\frac0{336}\\)",
        "\\(\\displaystyle =0\\)",
        "\\(\\displaystyle \\theta=90^\\circ\\)"
      ],
      "solutionSimulation": "boards/iit-foundation/grade9/ch5/ws1-vector-simulation.html?v=20261214.8&model=%7B%22v%22%3A%5B%5B7%2C0%2C0%5D%2C%5B0%2C24%2C0%5D%5D%2C%22mode%22%3A%22sum%22%2C%22angle%22%3A90%2C%22labels%22%3A%5B%22P%22%2C%22Q%22%5D%2C%22resultLabel%22%3A%22R%22%7D",
      "vectorWorksheetLayout": true,
      "spatialSimulation": false,
      "solutionSummary": "Find the angle for magnitudes 7, 24 and resultant 25."
    },
    {
      "no": 22,
      "question": "Resultant of \\(\\vec{u}\\) and \\(\\vec{v}\\) is perpendicular to \\(\\vec{u}\\) and has magnitude v/2. Angle between them is",
      "options": {
        "A": "\\(150^{\\circ}\\)",
        "B": "\\(120^{\\circ}\\)",
        "C": "\\(90^{\\circ}\\)",
        "D": "\\(60^{\\circ}\\)"
      },
      "explanation": "<div>Choose the direction of u as the x-axis. The resultant is perpendicular to it, so the horizontal part is zero.</div><div>\\(\\displaystyle u+v\\cos\\theta=0\\)</div><div>\\(\\displaystyle v\\cos\\theta=0-u\\)</div><div>\\(\\displaystyle =-u\\)</div><div>\\(\\displaystyle \\cos\\theta=-\\frac uv&lt;0\\)</div><div>The perpendicular component of v equals the resultant.</div><div>\\(\\displaystyle v\\sin\\theta=\\frac v2\\)</div><div>\\(\\displaystyle \\sin\\theta=\\frac{\\cancel v}{2\\cancel v}\\)</div><div>\\(\\displaystyle =\\frac12\\)</div><div>The possible angles are 30° and 150°. Cosine must be negative, so the angle is 150°.</div>",
      "solutionSteps": [
        "Choose the direction of u as the x-axis. The resultant is perpendicular to it, so the horizontal part is zero.",
        "\\(\\displaystyle u+v\\cos\\theta=0\\)",
        "\\(\\displaystyle v\\cos\\theta=0-u\\)",
        "\\(\\displaystyle =-u\\)",
        "\\(\\displaystyle \\cos\\theta=-\\frac uv&lt;0\\)",
        "The perpendicular component of v equals the resultant.",
        "\\(\\displaystyle v\\sin\\theta=\\frac v2\\)",
        "\\(\\displaystyle \\sin\\theta=\\frac{\\cancel v}{2\\cancel v}\\)",
        "\\(\\displaystyle =\\frac12\\)",
        "The possible angles are 30° and 150°. Cosine must be negative, so the angle is 150°."
      ],
      "solutionSimulation": "boards/iit-foundation/grade9/ch5/ws1-vector-simulation.html?v=20261214.8&model=%7B%22v%22%3A%5B%5B0.8660254037844386%2C0%2C0%5D%2C%5B-0.8660254037844387%2C0.49999999999999994%2C0%5D%5D%2C%22mode%22%3A%22sum%22%2C%22angle%22%3A150%2C%22showComponents%22%3Atrue%2C%22labels%22%3A%5B%22u%22%2C%22v%22%5D%2C%22resultLabel%22%3A%22R%22%7D",
      "vectorWorksheetLayout": true,
      "spatialSimulation": false,
      "solutionSummary": "Angle when the resultant is perpendicular to u and has magnitude v/2."
    },
    {
      "no": 23,
      "question": "Magnitude of sum equals difference of magnitudes. Angle is",
      "options": {
        "A": "\\(0^{\\circ}\\)",
        "B": "\\(45^{\\circ}\\)",
        "C": "\\(90^{\\circ}\\)",
        "D": "\\(180^{\\circ}\\)"
      },
      "explanation": "<div>The magnitude of the sum is equal to the difference of the magnitudes.</div><div>\\(\\displaystyle A^2+B^2+2AB\\cos\\theta=(A-B)^2\\)</div><div>\\(\\displaystyle =A^2+B^2-2AB\\)</div><div>\\(\\displaystyle X=A^2+B^2\\)</div><div>\\(\\displaystyle X+2AB\\cos\\theta=X-2AB\\)</div><div>\\(\\displaystyle \\cancel X+2AB\\cos\\theta=\\cancel X-2AB\\)</div><div>\\(\\displaystyle 2AB\\cos\\theta=-2AB\\)</div><div>\\(\\displaystyle \\cos\\theta=\\frac{-\\cancel{2AB}}{\\cancel{2AB}}\\)</div><div>\\(\\displaystyle =-1\\)</div><div>\\(\\displaystyle \\theta=180^\\circ\\)</div>",
      "solutionSteps": [
        "The magnitude of the sum is equal to the difference of the magnitudes.",
        "\\(\\displaystyle A^2+B^2+2AB\\cos\\theta=(A-B)^2\\)",
        "\\(\\displaystyle =A^2+B^2-2AB\\)",
        "\\(\\displaystyle X=A^2+B^2\\)",
        "\\(\\displaystyle X+2AB\\cos\\theta=X-2AB\\)",
        "\\(\\displaystyle \\cancel X+2AB\\cos\\theta=\\cancel X-2AB\\)",
        "\\(\\displaystyle 2AB\\cos\\theta=-2AB\\)",
        "\\(\\displaystyle \\cos\\theta=\\frac{-\\cancel{2AB}}{\\cancel{2AB}}\\)",
        "\\(\\displaystyle =-1\\)",
        "\\(\\displaystyle \\theta=180^\\circ\\)"
      ],
      "solutionSimulation": "boards/iit-foundation/grade9/ch5/ws1-vector-simulation.html?v=20261214.8&model=%7B%22v%22%3A%5B%5B4%2C0%2C0%5D%2C%5B-3%2C0%2C0%5D%5D%2C%22mode%22%3A%22sum%22%2C%22angle%22%3A180%2C%22labels%22%3A%5B%22P%22%2C%22Q%22%5D%2C%22resultLabel%22%3A%22R%22%7D",
      "vectorWorksheetLayout": true,
      "spatialSimulation": false,
      "solutionSummary": "Condition for the resultant to equal the difference of magnitudes.",
      "flatDiagram": true
    },
    {
      "no": 24,
      "question": "Resultant at right angles is \\(17\\,\\mathrm{N}\\) and maximum is \\(23\\,\\mathrm{N}\\). Greater force is",
      "options": {
        "A": "\\(15\\,\\mathrm{N}\\)",
        "B": "\\(8\\,\\mathrm{N}\\)",
        "C": "\\(7\\,\\mathrm{N}\\)",
        "D": "\\(23\\,\\mathrm{N}\\)"
      },
      "explanation": "<div>Let P and Q be the greater and smaller forces. The maximum is their sum.</div><div>\\(\\displaystyle P+Q=23\\)</div><div>\\(\\displaystyle P^2+Q^2=17^2\\)</div><div>\\(\\displaystyle =289\\)</div><div>\\(\\displaystyle (P+Q)^2=23^2\\)</div><div>\\(\\displaystyle P^2+Q^2+2PQ=529\\)</div><div>\\(\\displaystyle 289+2PQ=529\\)</div><div>\\(\\displaystyle 2PQ=529-289\\)</div><div>\\(\\displaystyle 2PQ=240\\)</div><div>\\(\\displaystyle PQ=\\frac{240}{2}\\)</div><div>\\(\\displaystyle PQ=120\\)</div><div>\\(\\displaystyle (P-Q)^2=P^2+Q^2-2PQ\\)</div><div>\\(\\displaystyle =289-240\\)</div><div>\\(\\displaystyle =49\\)</div><div>\\(\\displaystyle P-Q=\\sqrt{49}\\)</div><div>\\(\\displaystyle P-Q=7\\)</div><div>\\(\\displaystyle P+\\cancel Q+P-\\cancel Q=23+7\\)</div><div>\\(\\displaystyle 2P=23+7\\)</div><div>\\(\\displaystyle =30\\)</div><div>\\(\\displaystyle P=\\frac{30}2\\)</div><div>\\(\\displaystyle =15\\,\\mathrm N\\)</div>",
      "solutionSteps": [
        "Let P and Q be the greater and smaller forces. The maximum is their sum.",
        "\\(\\displaystyle P+Q=23\\)",
        "\\(\\displaystyle P^2+Q^2=17^2\\)",
        "\\(\\displaystyle =289\\)",
        "\\(\\displaystyle (P+Q)^2=23^2\\)",
        "\\(\\displaystyle P^2+Q^2+2PQ=529\\)",
        "\\(\\displaystyle 289+2PQ=529\\)",
        "\\(\\displaystyle 2PQ=529-289\\)",
        "\\(\\displaystyle 2PQ=240\\)",
        "\\(\\displaystyle PQ=\\frac{240}{2}\\)",
        "\\(\\displaystyle PQ=120\\)",
        "\\(\\displaystyle (P-Q)^2=P^2+Q^2-2PQ\\)",
        "\\(\\displaystyle =289-240\\)",
        "\\(\\displaystyle =49\\)",
        "\\(\\displaystyle P-Q=\\sqrt{49}\\)",
        "\\(\\displaystyle P-Q=7\\)",
        "\\(\\displaystyle P+\\cancel Q+P-\\cancel Q=23+7\\)",
        "\\(\\displaystyle 2P=23+7\\)",
        "\\(\\displaystyle =30\\)",
        "\\(\\displaystyle P=\\frac{30}2\\)",
        "\\(\\displaystyle =15\\,\\mathrm N\\)"
      ],
      "solutionSimulation": "boards/iit-foundation/grade9/ch5/ws1-vector-simulation.html?v=20261214.8&model=%7B%22v%22%3A%5B%5B15%2C0%2C0%5D%2C%5B0%2C8%2C0%5D%5D%2C%22mode%22%3A%22sum%22%2C%22angle%22%3A90%2C%22labels%22%3A%5B%22P%22%2C%22Q%22%5D%2C%22resultLabel%22%3A%22R%22%2C%22unit%22%3A%22N%22%7D",
      "vectorWorksheetLayout": true,
      "spatialSimulation": false,
      "solutionSummary": "Greater force from perpendicular resultant 17 N and maximum 23 N."
    },
    {
      "no": 25,
      "question": "Maximum resultant \\(10\\,\\mathrm{N}\\), minimum \\(4\\,\\mathrm{N}\\). Larger force is",
      "options": {
        "A": "\\(5\\,\\mathrm{N}\\)",
        "B": "\\(7\\,\\mathrm{N}\\)",
        "C": "\\(3\\,\\mathrm{N}\\)",
        "D": "\\(14\\,\\mathrm{N}\\)"
      },
      "explanation": "<div>Let P be the larger force and Q the smaller force.</div><div>\\(\\displaystyle P+Q=10\\)</div><div>\\(\\displaystyle P-Q=4\\)</div><div>\\(\\displaystyle P+\\cancel Q+P-\\cancel Q=10+4\\)</div><div>\\(\\displaystyle P+P=10+4\\)</div><div>\\(\\displaystyle 2P=14\\)</div><div>\\(\\displaystyle P=\\frac{14}2\\)</div><div>\\(\\displaystyle =7\\,\\mathrm N\\)</div><div>\\(\\displaystyle 7+Q=10\\)</div><div>\\(\\displaystyle Q=10-7\\)</div><div>\\(\\displaystyle =3\\,\\mathrm N\\)</div>",
      "solutionSteps": [
        "Let P be the larger force and Q the smaller force.",
        "\\(\\displaystyle P+Q=10\\)",
        "\\(\\displaystyle P-Q=4\\)",
        "\\(\\displaystyle P+\\cancel Q+P-\\cancel Q=10+4\\)",
        "\\(\\displaystyle P+P=10+4\\)",
        "\\(\\displaystyle 2P=14\\)",
        "\\(\\displaystyle P=\\frac{14}2\\)",
        "\\(\\displaystyle =7\\,\\mathrm N\\)",
        "\\(\\displaystyle 7+Q=10\\)",
        "\\(\\displaystyle Q=10-7\\)",
        "\\(\\displaystyle =3\\,\\mathrm N\\)"
      ],
      "solutionSimulation": "boards/iit-foundation/grade9/ch5/ws1-vector-simulation.html?v=20261214.8&model=%7B%22v%22%3A%5B%5B7%2C0%2C0%5D%2C%5B3%2C0%2C0%5D%5D%2C%22mode%22%3A%22sum%22%2C%22angle%22%3A0%2C%22sweep%22%3Atrue%2C%22labels%22%3A%5B%22P%22%2C%22Q%22%5D%2C%22resultLabel%22%3A%22R%22%2C%22unit%22%3A%22N%22%7D",
      "vectorWorksheetLayout": true,
      "spatialSimulation": false,
      "solutionSummary": "Larger force from maximum 10 N and minimum 4 N.",
      "flatDiagram": true
    },
    {
      "no": 26,
      "question": "Vector sum is perpendicular to vector difference. Forces",
      "options": {
        "A": "Unequal in magnitude",
        "B": "Cannot be predicted",
        "C": "Equal vectors",
        "D": "Equal in magnitude"
      },
      "explanation": "<div>Since the sum and difference are perpendicular, their dot product is zero.</div><div>\\(\\displaystyle (\\vec A+\\vec B)\\cdot(\\vec A-\\vec B)=0\\)</div><div>\\(\\displaystyle A^2-\\cancel{\\vec A\\cdot\\vec B}+\\cancel{\\vec B\\cdot\\vec A}-B^2=0\\)</div><div>\\(\\displaystyle A^2-B^2=0\\)</div><div>\\(\\displaystyle A^2=B^2\\)</div><div>\\(\\displaystyle \\sqrt{A^2}=\\sqrt{B^2}\\)</div><div>\\(\\displaystyle A=B\\)</div><div>Magnitudes are equal; the directions need not be the same.</div>",
      "solutionSteps": [
        "Since the sum and difference are perpendicular, their dot product is zero.",
        "\\(\\displaystyle (\\vec A+\\vec B)\\cdot(\\vec A-\\vec B)=0\\)",
        "\\(\\displaystyle A^2-\\cancel{\\vec A\\cdot\\vec B}+\\cancel{\\vec B\\cdot\\vec A}-B^2=0\\)",
        "\\(\\displaystyle A^2-B^2=0\\)",
        "\\(\\displaystyle A^2=B^2\\)",
        "\\(\\displaystyle \\sqrt{A^2}=\\sqrt{B^2}\\)",
        "\\(\\displaystyle A=B\\)",
        "Magnitudes are equal; the directions need not be the same."
      ],
      "solutionSimulation": "boards/iit-foundation/grade9/ch5/ws1-vector-simulation.html?v=20261214.8&model=%7B%22v%22%3A%5B%5B4%2C0%2C0%5D%2C%5B2.0000000000000004%2C3.4641016151377544%2C0%5D%5D%2C%22mode%22%3A%22both%22%2C%22angle%22%3A60%2C%22labels%22%3A%5B%22P%22%2C%22Q%22%5D%2C%22resultLabel%22%3A%22R%22%7D",
      "vectorWorksheetLayout": true,
      "spatialSimulation": false,
      "solutionSummary": "Condition for vector sum and difference to be perpendicular."
    },
    {
      "no": 27,
      "question": "Sum of two unit vectors is a unit vector. Magnitude of difference is",
      "options": {
        "A": "\\(\\sqrt{3}\\)",
        "B": "\\(\\sqrt{2}\\)",
        "C": "\\(\\sqrt{5}\\)",
        "D": "\\(1/\\sqrt{2}\\)"
      },
      "explanation": "<div>Each vector and their sum has magnitude 1.</div><div>\\(\\displaystyle |\\vec A+\\vec B|^2+|\\vec A-\\vec B|^2=2(A^2+B^2)\\)</div><div>\\(\\displaystyle 1^2+|\\vec A-\\vec B|^2=2(1^2+1^2)\\)</div><div>\\(\\displaystyle 1+|\\vec A-\\vec B|^2=2(2)\\)</div><div>\\(\\displaystyle =4\\)</div><div>\\(\\displaystyle |\\vec A-\\vec B|^2=4-1\\)</div><div>\\(\\displaystyle =3\\)</div><div>\\(\\displaystyle |\\vec A-\\vec B|=\\sqrt3\\)</div>",
      "solutionSteps": [
        "Each vector and their sum has magnitude 1.",
        "\\(\\displaystyle |\\vec A+\\vec B|^2+|\\vec A-\\vec B|^2=2(A^2+B^2)\\)",
        "\\(\\displaystyle 1^2+|\\vec A-\\vec B|^2=2(1^2+1^2)\\)",
        "\\(\\displaystyle 1+|\\vec A-\\vec B|^2=2(2)\\)",
        "\\(\\displaystyle =4\\)",
        "\\(\\displaystyle |\\vec A-\\vec B|^2=4-1\\)",
        "\\(\\displaystyle =3\\)",
        "\\(\\displaystyle |\\vec A-\\vec B|=\\sqrt3\\)"
      ],
      "solutionSimulation": "boards/iit-foundation/grade9/ch5/ws1-vector-simulation.html?v=20261214.8&model=%7B%22v%22%3A%5B%5B1%2C0%2C0%5D%2C%5B-0.4999999999999998%2C0.8660254037844387%2C0%5D%5D%2C%22mode%22%3A%22both%22%2C%22angle%22%3A120%2C%22labels%22%3A%5B%22P%22%2C%22Q%22%5D%2C%22resultLabel%22%3A%22R%22%7D",
      "vectorWorksheetLayout": true,
      "spatialSimulation": false,
      "solutionSummary": "Difference of two unit vectors whose sum is a unit vector."
    },
    {
      "no": 28,
      "question": "Two forces F act as shown: one points east, the other toward the common point along a line \\(60^{\\circ}\\) above east. Resultant is",
      "options": {
        "A": "\\(F/2\\)",
        "B": "\\(F\\)",
        "C": "\\(\\sqrt{3} F\\)",
        "D": "\\(\\sqrt{5} F\\)"
      },
      "explanation": "<div>One arrow points towards the common point.</div><div>\\(\\displaystyle \\theta=180^\\circ-60^\\circ\\)</div><div>\\(\\displaystyle =120^\\circ\\)</div><div>For equal forces the resultant lies along the angle bisector.</div><div>\\(\\displaystyle \\frac{\\theta}{2}=\\frac{120^\\circ}{2}\\)</div><div>\\(\\displaystyle =60^\\circ\\)</div><div>\\(\\displaystyle R=2F\\cos\\frac{\\theta}{2}\\)</div><div>\\(\\displaystyle =2F\\cos\\frac{120^\\circ}{2}\\)</div><div>\\(\\displaystyle =2F\\cos60^\\circ\\)</div><div>\\(\\displaystyle =\\cancel2F\\times\\frac1{\\cancel2}\\)</div><div>\\(\\displaystyle =F\\)</div><div>The resultant has the same magnitude as either force.</div>",
      "solutionSteps": [
        "One arrow points towards the common point.",
        "\\(\\displaystyle \\theta=180^\\circ-60^\\circ\\)",
        "\\(\\displaystyle =120^\\circ\\)",
        "For equal forces the resultant lies along the angle bisector.",
        "\\(\\displaystyle \\frac{\\theta}{2}=\\frac{120^\\circ}{2}\\)",
        "\\(\\displaystyle =60^\\circ\\)",
        "\\(\\displaystyle R=2F\\cos\\frac{\\theta}{2}\\)",
        "\\(\\displaystyle =2F\\cos\\frac{120^\\circ}{2}\\)",
        "\\(\\displaystyle =2F\\cos60^\\circ\\)",
        "\\(\\displaystyle =\\cancel2F\\times\\frac1{\\cancel2}\\)",
        "\\(\\displaystyle =F\\)",
        "The resultant has the same magnitude as either force."
      ],
      "solutionSimulation": "boards/iit-foundation/grade9/ch5/ws1-vector-simulation.html?v=20261214.8&model=%7B%22v%22%3A%5B%5B4%2C0%2C0%5D%2C%5B-2%2C-3.4641016151377544%2C0%5D%5D%2C%22mode%22%3A%22sum%22%2C%22angle%22%3A120%2C%22labels%22%3A%5B%22F%E2%82%81%22%2C%22F%E2%82%82%22%5D%2C%22resultLabel%22%3A%22R%22%2C%22compass%22%3Atrue%7D",
      "vectorWorksheetLayout": true,
      "spatialSimulation": false,
      "solutionSummary": "Resultant of two equal forces in the given directions."
    },
    {
      "no": 29,
      "question": "\\(10\\,\\mathrm{N}\\) acts west and P N acts \\(30^{\\circ}\\) east of north. Resultant acts north. Find its magnitude.",
      "options": {
        "A": "\\(10\\sqrt{3} \\mathrm{N}\\)",
        "B": "\\(10\\,\\mathrm{N}\\)",
        "C": "\\(\\sqrt{3} \\mathrm{N}\\)",
        "D": "None"
      },
      "explanation": "<div>Since the resultant points north, the east-west components cancel. The eastward component of P balances the 10 N westward force.</div><div>\\(\\displaystyle P\\sin30^\\circ=10\\)</div><div>\\(\\displaystyle P\\times\\frac12=10\\)</div><div>\\(\\displaystyle \\frac P2=10\\)</div><div>\\(\\displaystyle 2\\times\\frac P2=2\\times10\\)</div><div>\\(\\displaystyle P=10\\times2\\)</div><div>\\(\\displaystyle =20\\,\\mathrm N\\)</div><div>Only the northward component remains.</div><div>\\(\\displaystyle R=P\\cos30^\\circ\\)</div><div>\\(\\displaystyle =20\\times\\frac{\\sqrt3}{2}\\)</div><div>\\(\\displaystyle =\\frac{\\cancel{20}^{10}\\sqrt3}{\\cancel2}\\)</div><div>\\(\\displaystyle =10\\sqrt3\\,\\mathrm N\\)</div>",
      "solutionSteps": [
        "Since the resultant points north, the east-west components cancel. The eastward component of P balances the 10 N westward force.",
        "\\(\\displaystyle P\\sin30^\\circ=10\\)",
        "\\(\\displaystyle P\\times\\frac12=10\\)",
        "\\(\\displaystyle \\frac P2=10\\)",
        "\\(\\displaystyle 2\\times\\frac P2=2\\times10\\)",
        "\\(\\displaystyle P=10\\times2\\)",
        "\\(\\displaystyle =20\\,\\mathrm N\\)",
        "Only the northward component remains.",
        "\\(\\displaystyle R=P\\cos30^\\circ\\)",
        "\\(\\displaystyle =20\\times\\frac{\\sqrt3}{2}\\)",
        "\\(\\displaystyle =\\frac{\\cancel{20}^{10}\\sqrt3}{\\cancel2}\\)",
        "\\(\\displaystyle =10\\sqrt3\\,\\mathrm N\\)"
      ],
      "solutionSimulation": "boards/iit-foundation/grade9/ch5/ws1-vector-simulation.html?v=20261214.8&model=%7B%22mode%22%3A%22sum%22%2C%22v%22%3A%5B%5B-10%2C0%2C0%5D%2C%5B10.000000000000002%2C17.32050807568877%2C0%5D%5D%2C%22angle%22%3A120%2C%22showComponents%22%3Atrue%2C%22labels%22%3A%5B%22F%E2%82%81%22%2C%22P%22%5D%2C%22resultLabel%22%3A%22R%22%2C%22compass%22%3Atrue%2C%22unit%22%3A%22N%22%2C%22showBearings%22%3Atrue%7D",
      "vectorWorksheetLayout": true,
      "spatialSimulation": false,
      "solutionSummary": "Northward resultant of a westward 10 N force and an oblique force."
    },
    {
      "no": 30,
      "question": "If \\(|\\vec{A}+\\vec{B}|=|\\vec{A}-\\vec{B}|\\), angle is",
      "options": {
        "A": "\\(0\\)",
        "B": "\\(\\frac{\\pi}{3}\\)",
        "C": "\\(\\frac{\\pi}{2}\\)",
        "D": "\\(\\frac{\\pi}{4}\\)"
      },
      "explanation": "<div>\\(\\displaystyle S=|\\vec A+\\vec B|\\)</div><div>\\(\\displaystyle D=|\\vec A-\\vec B|\\)</div><div>\\(\\displaystyle S=D\\)</div><div>\\(\\displaystyle S^2=D^2\\)</div><div>\\(\\displaystyle S^2=A^2+B^2+2AB\\cos\\theta\\)</div><div>\\(\\displaystyle D^2=A^2+B^2-2AB\\cos\\theta\\)</div><div>\\(\\displaystyle S^2-D^2=0\\)</div><div>\\(\\displaystyle X=A^2+B^2\\)</div><div>\\(\\displaystyle Y=2AB\\cos\\theta\\)</div><div>\\(\\displaystyle X+Y=X-Y\\)</div><div>\\(\\displaystyle \\cancel X+Y=\\cancel X-Y\\)</div><div>\\(\\displaystyle Y=-Y\\)</div><div>\\(\\displaystyle Y+Y=-Y+Y\\)</div><div>\\(\\displaystyle 2Y=0\\)</div><div>\\(\\displaystyle 2(2AB\\cos\\theta)=0\\)</div><div>\\(\\displaystyle 4AB\\cos\\theta=0\\)</div><div>\\(\\displaystyle \\cos\\theta=\\frac{0}{4AB}\\)</div><div>\\(\\displaystyle =0\\)</div><div>\\(\\displaystyle \\theta=90^\\circ\\)</div><div>\\(\\displaystyle =90\\times\\frac{\\pi}{180}\\)</div><div>\\(\\displaystyle =\\frac{\\pi}{2}\\)</div><div>The vectors are perpendicular.</div>",
      "solutionSteps": [
        "\\(\\displaystyle S=|\\vec A+\\vec B|\\)",
        "\\(\\displaystyle D=|\\vec A-\\vec B|\\)",
        "\\(\\displaystyle S=D\\)",
        "\\(\\displaystyle S^2=D^2\\)",
        "\\(\\displaystyle S^2=A^2+B^2+2AB\\cos\\theta\\)",
        "\\(\\displaystyle D^2=A^2+B^2-2AB\\cos\\theta\\)",
        "\\(\\displaystyle S^2-D^2=0\\)",
        "\\(\\displaystyle X=A^2+B^2\\)",
        "\\(\\displaystyle Y=2AB\\cos\\theta\\)",
        "\\(\\displaystyle X+Y=X-Y\\)",
        "\\(\\displaystyle \\cancel X+Y=\\cancel X-Y\\)",
        "\\(\\displaystyle Y=-Y\\)",
        "\\(\\displaystyle Y+Y=-Y+Y\\)",
        "\\(\\displaystyle 2Y=0\\)",
        "\\(\\displaystyle 2(2AB\\cos\\theta)=0\\)",
        "\\(\\displaystyle 4AB\\cos\\theta=0\\)",
        "\\(\\displaystyle \\cos\\theta=\\frac{0}{4AB}\\)",
        "\\(\\displaystyle =0\\)",
        "\\(\\displaystyle \\theta=90^\\circ\\)",
        "\\(\\displaystyle =90\\times\\frac{\\pi}{180}\\)",
        "\\(\\displaystyle =\\frac{\\pi}{2}\\)",
        "The vectors are perpendicular."
      ],
      "solutionSimulation": "boards/iit-foundation/grade9/ch5/ws1-vector-simulation.html?v=20261214.8&model=%7B%22v%22%3A%5B%5B4%2C0%2C0%5D%2C%5B0%2C3%2C0%5D%5D%2C%22mode%22%3A%22both%22%2C%22angle%22%3A90%2C%22labels%22%3A%5B%22A%22%2C%22B%22%5D%2C%22resultLabel%22%3A%22R%22%7D",
      "vectorWorksheetLayout": true,
      "spatialSimulation": false,
      "solutionSummary": "Angle when the vector sum and difference have equal magnitudes."
    },
    {
      "no": 31,
      "question": "Sum of vectors of magnitudes 10 and 15 can never be",
      "options": {
        "A": "\\(28\\)",
        "B": "\\(22\\)",
        "C": "\\(18\\)",
        "D": "\\(8\\)"
      },
      "explanation": "<div>The maximum resultant occurs when the forces act in the same direction. The minimum occurs when they act in opposite directions.</div><div>\\(\\displaystyle \\cos 0^\\circ=1\\)</div><div>\\(\\displaystyle R_{\\max}^2=P^2+Q^2+2PQ\\)</div><div>\\(\\displaystyle =(P+Q)^2\\)</div><div>\\(\\displaystyle R_{\\max}=P+Q\\)</div><div>\\(\\displaystyle =10+15\\)</div><div>\\(\\displaystyle =25\\)</div><div>\\(\\displaystyle R_{\\min}=|P-Q|\\)</div><div>\\(\\displaystyle =|10-15|\\)</div><div>\\(\\displaystyle =5\\)</div><div>\\(\\displaystyle 5\\le R\\le25\\)</div><div>28 exceeds the maximum possible resultant.</div>",
      "solutionSteps": [
        "The maximum resultant occurs when the forces act in the same direction. The minimum occurs when they act in opposite directions.",
        "\\(\\displaystyle \\cos 0^\\circ=1\\)",
        "\\(\\displaystyle R_{\\max}^2=P^2+Q^2+2PQ\\)",
        "\\(\\displaystyle =(P+Q)^2\\)",
        "\\(\\displaystyle R_{\\max}=P+Q\\)",
        "\\(\\displaystyle =10+15\\)",
        "\\(\\displaystyle =25\\)",
        "\\(\\displaystyle R_{\\min}=|P-Q|\\)",
        "\\(\\displaystyle =|10-15|\\)",
        "\\(\\displaystyle =5\\)",
        "\\(\\displaystyle 5\\le R\\le25\\)",
        "28 exceeds the maximum possible resultant."
      ],
      "solutionSimulation": "boards/iit-foundation/grade9/ch5/ws1-vector-simulation.html?v=20261214.8&model=%7B%22v%22%3A%5B%5B10%2C0%2C0%5D%2C%5B15%2C0%2C0%5D%5D%2C%22mode%22%3A%22sum%22%2C%22angle%22%3A0%2C%22sweep%22%3Atrue%2C%22labels%22%3A%5B%22P%22%2C%22Q%22%5D%2C%22resultLabel%22%3A%22R%22%7D",
      "vectorWorksheetLayout": true,
      "spatialSimulation": false,
      "solutionSummary": "Possible resultant range for vectors of magnitudes 10 and 15.",
      "flatDiagram": true
    },
    {
      "no": 32,
      "question": "Vectors 8 and 6 give resultant 10. Angle is",
      "options": {
        "A": "\\(\\cos ^{-1}(\\frac{3}{4})\\)",
        "B": "\\(\\cos ^{-1}(\\frac{4}{3})\\)",
        "C": "\\(\\cos ^{-1}(\\frac{7}{5})\\)",
        "D": "\\(90^{\\circ}\\)"
      },
      "explanation": "<div>\\(\\displaystyle R^2=P^2+Q^2+2PQ\\cos\\theta\\)</div><div>\\(\\displaystyle 8^2=8\\times 8\\)</div><div>\\(\\displaystyle =64\\)</div><div>\\(\\displaystyle 6^2=6\\times 6\\)</div><div>\\(\\displaystyle =36\\)</div><div>\\(\\displaystyle 10^2=10\\times 10\\)</div><div>\\(\\displaystyle =100\\)</div><div>\\(\\displaystyle 2PQ=2\\times 8\\times 6\\)</div><div>\\(\\displaystyle =16\\times 6\\)</div><div>\\(\\displaystyle =96\\)</div><div>\\(\\displaystyle 10^2=8^2+6^2+2(8)(6)\\cos\\theta\\)</div><div>\\(\\displaystyle 100=64+36+96\\cos\\theta\\)</div><div>\\(\\displaystyle 100=100+96\\cos\\theta\\)</div><div>\\(\\displaystyle 96\\cos\\theta=100-100\\)</div><div>\\(\\displaystyle =0\\)</div><div>\\(\\displaystyle \\cos\\theta=\\frac0{96}\\)</div><div>\\(\\displaystyle =0\\)</div><div>\\(\\displaystyle \\theta=90^\\circ\\)</div>",
      "solutionSteps": [
        "\\(\\displaystyle R^2=P^2+Q^2+2PQ\\cos\\theta\\)",
        "\\(\\displaystyle 8^2=8\\times 8\\)",
        "\\(\\displaystyle =64\\)",
        "\\(\\displaystyle 6^2=6\\times 6\\)",
        "\\(\\displaystyle =36\\)",
        "\\(\\displaystyle 10^2=10\\times 10\\)",
        "\\(\\displaystyle =100\\)",
        "\\(\\displaystyle 2PQ=2\\times 8\\times 6\\)",
        "\\(\\displaystyle =16\\times 6\\)",
        "\\(\\displaystyle =96\\)",
        "\\(\\displaystyle 10^2=8^2+6^2+2(8)(6)\\cos\\theta\\)",
        "\\(\\displaystyle 100=64+36+96\\cos\\theta\\)",
        "\\(\\displaystyle 100=100+96\\cos\\theta\\)",
        "\\(\\displaystyle 96\\cos\\theta=100-100\\)",
        "\\(\\displaystyle =0\\)",
        "\\(\\displaystyle \\cos\\theta=\\frac0{96}\\)",
        "\\(\\displaystyle =0\\)",
        "\\(\\displaystyle \\theta=90^\\circ\\)"
      ],
      "solutionSimulation": "boards/iit-foundation/grade9/ch5/ws1-vector-simulation.html?v=20261214.8&model=%7B%22v%22%3A%5B%5B8%2C0%2C0%5D%2C%5B0%2C6%2C0%5D%5D%2C%22mode%22%3A%22sum%22%2C%22angle%22%3A90%2C%22labels%22%3A%5B%22P%22%2C%22Q%22%5D%2C%22resultLabel%22%3A%22R%22%7D",
      "vectorWorksheetLayout": true,
      "spatialSimulation": false,
      "solutionSummary": "Angle for vectors 8 and 6 with resultant 10."
    },
    {
      "no": 33,
      "question": "Assertion: Forces \\(7\\,\\mathrm{N}\\) and \\(5\\,\\mathrm{N}\\) can have resultant \\(3\\,\\mathrm{N}\\). Reason: resultant lies between |\\(P-Q|\\) and \\(P+Q\\).",
      "options": {
        "A": "Both true and reason explains",
        "B": "Both true but reason does not explain",
        "C": "Assertion true reason false",
        "D": "Assertion false reason true"
      },
      "explanation": "<div>The maximum resultant occurs when the forces act in the same direction. The minimum occurs when they act in opposite directions.</div><div>\\(\\displaystyle \\cos 0^\\circ=1\\)</div><div>\\(\\displaystyle R_{\\max}^2=P^2+Q^2+2PQ\\)</div><div>\\(\\displaystyle =(P+Q)^2\\)</div><div>\\(\\displaystyle R_{\\max}=P+Q\\)</div><div>\\(\\displaystyle =7+5\\)</div><div>\\(\\displaystyle =12\\,\\mathrm N\\)</div><div>\\(\\displaystyle R_{\\min}=|P-Q|\\)</div><div>\\(\\displaystyle =|7-5|\\)</div><div>\\(\\displaystyle =2\\,\\mathrm N\\)</div><div>\\(\\displaystyle 2\\,\\mathrm N\\le3\\,\\mathrm N\\le12\\,\\mathrm N\\)</div><div>3 N lies inside the permitted range. The assertion is true, and the reason explains it.</div>",
      "solutionSteps": [
        "The maximum resultant occurs when the forces act in the same direction. The minimum occurs when they act in opposite directions.",
        "\\(\\displaystyle \\cos 0^\\circ=1\\)",
        "\\(\\displaystyle R_{\\max}^2=P^2+Q^2+2PQ\\)",
        "\\(\\displaystyle =(P+Q)^2\\)",
        "\\(\\displaystyle R_{\\max}=P+Q\\)",
        "\\(\\displaystyle =7+5\\)",
        "\\(\\displaystyle =12\\,\\mathrm N\\)",
        "\\(\\displaystyle R_{\\min}=|P-Q|\\)",
        "\\(\\displaystyle =|7-5|\\)",
        "\\(\\displaystyle =2\\,\\mathrm N\\)",
        "\\(\\displaystyle 2\\,\\mathrm N\\le3\\,\\mathrm N\\le12\\,\\mathrm N\\)",
        "3 N lies inside the permitted range. The assertion is true, and the reason explains it."
      ],
      "solutionSimulation": "boards/iit-foundation/grade9/ch5/ws1-vector-simulation.html?v=20261214.8&model=%7B%22v%22%3A%5B%5B7%2C0%2C0%5D%2C%5B-4.642857142857143%2C1.8557687223952255%2C0%5D%5D%2C%22mode%22%3A%22sum%22%2C%22angle%22%3A158.2132107017382%2C%22sweep%22%3Afalse%2C%22note%22%3A%22Resultant%2B3%2BN%2Bis%2Bwithin%2Bthe%2Brange%2B2%E2%80%9312%2BN.%22%2C%22labels%22%3A%5B%22P%22%2C%22Q%22%5D%2C%22resultLabel%22%3A%22R%22%2C%22unit%22%3A%22N%22%7D",
      "vectorWorksheetLayout": true,
      "spatialSimulation": false,
      "solutionSummary": "Can forces of 7 N and 5 N produce a resultant of 3 N?"
    },
    {
      "no": 34,
      "question": "Magnitudes of \\(\\vec{A}\\), \\(\\vec{B}\\), \\(\\vec{C}\\) are 12, 5, 13 and \\(\\vec{A}+\\vec{B}=\\vec{C}\\). Angle between \\(\\vec{A}\\) and \\(\\vec{B}\\) is",
      "options": {
        "A": "\\(0\\)",
        "B": "\\(\\pi \\)",
        "C": "\\(\\frac{\\pi}{2}\\)",
        "D": "\\(\\frac{\\pi}{4}\\)"
      },
      "explanation": "<div>\\(\\displaystyle R^2=P^2+Q^2+2PQ\\cos\\theta\\)</div><div>\\(\\displaystyle 12^2=12\\times 12\\)</div><div>\\(\\displaystyle =144\\)</div><div>\\(\\displaystyle 5^2=5\\times 5\\)</div><div>\\(\\displaystyle =25\\)</div><div>\\(\\displaystyle 13^2=13\\times 13\\)</div><div>\\(\\displaystyle =169\\)</div><div>\\(\\displaystyle 2PQ=2\\times 12\\times 5\\)</div><div>\\(\\displaystyle =24\\times 5\\)</div><div>\\(\\displaystyle =120\\)</div><div>\\(\\displaystyle 13^2=12^2+5^2+2(12)(5)\\cos\\theta\\)</div><div>\\(\\displaystyle 169=144+25+120\\cos\\theta\\)</div><div>\\(\\displaystyle 169=169+120\\cos\\theta\\)</div><div>\\(\\displaystyle 120\\cos\\theta=169-169\\)</div><div>\\(\\displaystyle =0\\)</div><div>\\(\\displaystyle \\cos\\theta=\\frac0{120}\\)</div><div>\\(\\displaystyle =0\\)</div><div>\\(\\displaystyle \\theta=90^\\circ\\)</div><div>\\(\\displaystyle =\\frac{\\pi}{2}\\)</div>",
      "solutionSteps": [
        "\\(\\displaystyle R^2=P^2+Q^2+2PQ\\cos\\theta\\)",
        "\\(\\displaystyle 12^2=12\\times 12\\)",
        "\\(\\displaystyle =144\\)",
        "\\(\\displaystyle 5^2=5\\times 5\\)",
        "\\(\\displaystyle =25\\)",
        "\\(\\displaystyle 13^2=13\\times 13\\)",
        "\\(\\displaystyle =169\\)",
        "\\(\\displaystyle 2PQ=2\\times 12\\times 5\\)",
        "\\(\\displaystyle =24\\times 5\\)",
        "\\(\\displaystyle =120\\)",
        "\\(\\displaystyle 13^2=12^2+5^2+2(12)(5)\\cos\\theta\\)",
        "\\(\\displaystyle 169=144+25+120\\cos\\theta\\)",
        "\\(\\displaystyle 169=169+120\\cos\\theta\\)",
        "\\(\\displaystyle 120\\cos\\theta=169-169\\)",
        "\\(\\displaystyle =0\\)",
        "\\(\\displaystyle \\cos\\theta=\\frac0{120}\\)",
        "\\(\\displaystyle =0\\)",
        "\\(\\displaystyle \\theta=90^\\circ\\)",
        "\\(\\displaystyle =\\frac{\\pi}{2}\\)"
      ],
      "solutionSimulation": "boards/iit-foundation/grade9/ch5/ws1-vector-simulation.html?v=20261214.8&model=%7B%22v%22%3A%5B%5B12%2C0%2C0%5D%2C%5B0%2C5%2C0%5D%5D%2C%22mode%22%3A%22sum%22%2C%22angle%22%3A90%2C%22labels%22%3A%5B%22A%22%2C%22B%22%5D%2C%22resultLabel%22%3A%22C%22%7D",
      "vectorWorksheetLayout": true,
      "spatialSimulation": false,
      "solutionSummary": "Angle between A and B with magnitudes 12, 5 and sum 13."
    },
    {
      "no": 35,
      "question": "If \\(\\vec{A}+\\vec{B}=\\vec{C}\\) and \\(|\\vec{A}|\\)=\\(|\\vec{B}|\\)=\\(|\\vec{C}|\\), angle between \\(\\vec{A}\\) and \\(\\vec{B}\\) is",
      "options": {
        "A": "\\(45^{\\circ}\\)",
        "B": "\\(60^{\\circ}\\)",
        "C": "\\(90^{\\circ}\\)",
        "D": "\\(120^{\\circ}\\)"
      },
      "explanation": "<div>Let the three equal magnitudes be A.</div><div>\\(\\displaystyle A^2=A^2+A^2+2A^2\\cos\\theta\\)</div><div>\\(\\displaystyle =2A^2+2A^2\\cos\\theta\\)</div><div>\\(\\displaystyle \\frac{A^2}{A^2}=\\frac{2A^2}{A^2}+\\frac{2A^2\\cos\\theta}{A^2}\\)</div><div>\\(\\displaystyle 1=2+2\\cos\\theta\\)</div><div>\\(\\displaystyle 2\\cos\\theta=1-2\\)</div><div>\\(\\displaystyle =-1\\)</div><div>\\(\\displaystyle \\cos\\theta=-\\frac12\\)</div><div>\\(\\displaystyle \\theta=120^\\circ\\)</div>",
      "solutionSteps": [
        "Let the three equal magnitudes be A.",
        "\\(\\displaystyle A^2=A^2+A^2+2A^2\\cos\\theta\\)",
        "\\(\\displaystyle =2A^2+2A^2\\cos\\theta\\)",
        "\\(\\displaystyle \\frac{A^2}{A^2}=\\frac{2A^2}{A^2}+\\frac{2A^2\\cos\\theta}{A^2}\\)",
        "\\(\\displaystyle 1=2+2\\cos\\theta\\)",
        "\\(\\displaystyle 2\\cos\\theta=1-2\\)",
        "\\(\\displaystyle =-1\\)",
        "\\(\\displaystyle \\cos\\theta=-\\frac12\\)",
        "\\(\\displaystyle \\theta=120^\\circ\\)"
      ],
      "solutionSimulation": "boards/iit-foundation/grade9/ch5/ws1-vector-simulation.html?v=20261214.8&model=%7B%22v%22%3A%5B%5B4%2C0%2C0%5D%2C%5B-1.9999999999999991%2C3.464101615137755%2C0%5D%5D%2C%22mode%22%3A%22sum%22%2C%22angle%22%3A120%2C%22labels%22%3A%5B%22A%22%2C%22B%22%5D%2C%22resultLabel%22%3A%22C%22%7D",
      "vectorWorksheetLayout": true,
      "spatialSimulation": false,
      "solutionSummary": "Angle between two equal vectors whose resultant has the same magnitude."
    }
  ],
  "optimal": [
    {
      "no": 1,
      "question": "Arrange resultants of two fixed nonzero vectors in increasing order: (a) parallel, (b) antiparallel, (c) \\(60^{\\circ}\\), (d) \\(120^{\\circ}\\).",
      "options": {
        "A": "b,d,c,a",
        "B": "a,b,d,c",
        "C": "c,d,b,a",
        "D": "c,d,a,b"
      },
      "explanation": "<div>\\(\\displaystyle R^2=P^2+Q^2+2PQ\\cos\\theta\\)</div><div>As the angle increases from 0° to 180°, cosine decreases, so the resultant decreases.</div><div>\\(\\displaystyle \\cos180^\\circ=-1\\)</div><div>\\(\\displaystyle \\cos120^\\circ=-\\frac12\\)</div><div>\\(\\displaystyle \\cos60^\\circ=\\frac12\\)</div><div>\\(\\displaystyle \\cos0^\\circ=1\\)</div><div>Increasing resultant: antiparallel, 120°, 60°, parallel.</div>",
      "solutionSteps": [
        "\\(\\displaystyle R^2=P^2+Q^2+2PQ\\cos\\theta\\)",
        "As the angle increases from 0° to 180°, cosine decreases, so the resultant decreases.",
        "\\(\\displaystyle \\cos180^\\circ=-1\\)",
        "\\(\\displaystyle \\cos120^\\circ=-\\frac12\\)",
        "\\(\\displaystyle \\cos60^\\circ=\\frac12\\)",
        "\\(\\displaystyle \\cos0^\\circ=1\\)",
        "Increasing resultant: antiparallel, 120°, 60°, parallel."
      ],
      "solutionSimulation": "boards/iit-foundation/grade9/ch5/ws1-vector-simulation.html?v=20261214.8&model=%7B%22v%22%3A%5B%5B4%2C0%2C0%5D%2C%5B3%2C0%2C0%5D%5D%2C%22mode%22%3A%22sum%22%2C%22angle%22%3A0%2C%22sweep%22%3Atrue%2C%22labels%22%3A%5B%22P%22%2C%22Q%22%5D%2C%22resultLabel%22%3A%22R%22%7D",
      "vectorWorksheetLayout": true,
      "spatialSimulation": false,
      "solutionSummary": "Order the resultants for included angles 0°, 60°, 120° and 180°.",
      "flatDiagram": true
    },
    {
      "no": 2,
      "question": "Choose the false statement.",
      "options": {
        "A": "Same direction: resultant has same direction",
        "B": "Opposite directions: resultant follows larger vector",
        "C": "Opposite directions: resultant follows smaller vector",
        "D": "None"
      },
      "explanation": "<div>When vectors point in the same direction, their magnitudes add. When they point in opposite directions, the smaller magnitude is subtracted from the larger.</div><div>\\(\\displaystyle R=|P-Q|\\)</div><div>\\(\\displaystyle R=|5-2|\\)</div><div>\\(\\displaystyle =|3|\\)</div><div>\\(\\displaystyle =3\\)</div><div>For example, 5 units east and 2 units west give 3 units east. The resultant follows the larger vector, not the smaller one.</div>",
      "solutionSteps": [
        "When vectors point in the same direction, their magnitudes add. When they point in opposite directions, the smaller magnitude is subtracted from the larger.",
        "\\(\\displaystyle R=|P-Q|\\)",
        "\\(\\displaystyle R=|5-2|\\)",
        "\\(\\displaystyle =|3|\\)",
        "\\(\\displaystyle =3\\)",
        "For example, 5 units east and 2 units west give 3 units east. The resultant follows the larger vector, not the smaller one."
      ],
      "solutionSimulation": "boards/iit-foundation/grade9/ch5/ws1-vector-simulation.html?v=20261214.8&model=%7B%22v%22%3A%5B%5B5%2C0%2C0%5D%2C%5B-2%2C0%2C0%5D%5D%2C%22mode%22%3A%22sum%22%2C%22angle%22%3A180%2C%22labels%22%3A%5B%22P%22%2C%22Q%22%5D%2C%22resultLabel%22%3A%22R%22%7D",
      "vectorWorksheetLayout": true,
      "spatialSimulation": false,
      "solutionSummary": "Test statements about vector resultants.",
      "flatDiagram": true
    },
    {
      "no": 3,
      "question": "Maximum and minimum resultants are in ratio \\(7:4\\). Find ratio of forces.",
      "options": {
        "A": "\\(1:7\\)",
        "B": "\\(11:3\\)",
        "C": "\\(3:1\\)",
        "D": "\\(6:7\\)"
      },
      "explanation": "<div>Let the larger and smaller force magnitudes be \\(P,Q\\).</div><div>\\(\\displaystyle R_{\\max}=P+Q\\)</div><div>\\(\\displaystyle R_{\\min}=P-Q\\)</div><div>\\(\\displaystyle \\frac{P+Q}{P-Q}=\\frac{7}{4}\\)</div><div>\\(\\displaystyle 4(P+Q)=7(P-Q)\\)</div><div>\\(\\displaystyle 4P+4Q=7P-7Q\\)</div><div>\\(\\displaystyle 4Q+7Q=7P-4P\\)</div><div>\\(\\displaystyle 11Q=3P\\)</div><div>\\(\\displaystyle 3P=11Q\\)</div><div>\\(\\displaystyle \\frac{3P}{3Q}=\\frac{11Q}{3Q}\\)</div><div>\\(\\displaystyle \\frac{P}{Q}=\\frac{11}{3}\\)</div><div>\\(\\displaystyle P:Q=11:3\\)</div>",
      "solutionSteps": [
        "Let the larger and smaller force magnitudes be \\(P,Q\\).",
        "\\(\\displaystyle R_{\\max}=P+Q\\)",
        "\\(\\displaystyle R_{\\min}=P-Q\\)",
        "\\(\\displaystyle \\frac{P+Q}{P-Q}=\\frac{7}{4}\\)",
        "\\(\\displaystyle 4(P+Q)=7(P-Q)\\)",
        "\\(\\displaystyle 4P+4Q=7P-7Q\\)",
        "\\(\\displaystyle 4Q+7Q=7P-4P\\)",
        "\\(\\displaystyle 11Q=3P\\)",
        "\\(\\displaystyle 3P=11Q\\)",
        "\\(\\displaystyle \\frac{3P}{3Q}=\\frac{11Q}{3Q}\\)",
        "\\(\\displaystyle \\frac{P}{Q}=\\frac{11}{3}\\)",
        "\\(\\displaystyle P:Q=11:3\\)"
      ],
      "solutionSimulation": "boards/iit-foundation/grade9/ch5/ws1-vector-simulation.html?v=20261214.8&model=%7B%22v%22%3A%5B%5B11%2C0%2C0%5D%2C%5B3%2C0%2C0%5D%5D%2C%22mode%22%3A%22sum%22%2C%22angle%22%3A0%2C%22sweep%22%3Atrue%2C%22labels%22%3A%5B%22P%22%2C%22Q%22%5D%2C%22resultLabel%22%3A%22R%22%7D",
      "vectorWorksheetLayout": true,
      "spatialSimulation": false,
      "solutionSummary": "Force ratio from maximum-to-minimum resultant ratio 7 : 4.",
      "flatDiagram": true
    },
    {
      "no": 4,
      "question": "Maximum and minimum resultants are 23 and 7 units. Resultant at right angles is",
      "options": {
        "A": "\\(14\\)",
        "B": "\\(15\\)",
        "C": "\\(16\\)",
        "D": "\\(17\\)"
      },
      "explanation": "<div>Let P be the larger force and Q the smaller force.</div><div>\\(\\displaystyle P+Q=23\\)</div><div>\\(\\displaystyle P-Q=7\\)</div><div>\\(\\displaystyle P+\\cancel Q+P-\\cancel Q=23+7\\)</div><div>\\(\\displaystyle P+P=23+7\\)</div><div>\\(\\displaystyle 2P=30\\)</div><div>\\(\\displaystyle P=\\frac{30}2\\)</div><div>\\(\\displaystyle =15\\)</div><div>\\(\\displaystyle 15+Q=23\\)</div><div>\\(\\displaystyle Q=23-15\\)</div><div>\\(\\displaystyle =8\\)</div><div>\\(\\displaystyle R=\\sqrt{P^2+Q^2}\\)</div><div>\\(\\displaystyle =\\sqrt{15^2+8^2}\\)</div><div>\\(\\displaystyle =\\sqrt{225+64}\\)</div><div>\\(\\displaystyle =\\sqrt{289}\\)</div><div>\\(\\displaystyle =17\\)</div>",
      "solutionSteps": [
        "Let P be the larger force and Q the smaller force.",
        "\\(\\displaystyle P+Q=23\\)",
        "\\(\\displaystyle P-Q=7\\)",
        "\\(\\displaystyle P+\\cancel Q+P-\\cancel Q=23+7\\)",
        "\\(\\displaystyle P+P=23+7\\)",
        "\\(\\displaystyle 2P=30\\)",
        "\\(\\displaystyle P=\\frac{30}2\\)",
        "\\(\\displaystyle =15\\)",
        "\\(\\displaystyle 15+Q=23\\)",
        "\\(\\displaystyle Q=23-15\\)",
        "\\(\\displaystyle =8\\)",
        "\\(\\displaystyle R=\\sqrt{P^2+Q^2}\\)",
        "\\(\\displaystyle =\\sqrt{15^2+8^2}\\)",
        "\\(\\displaystyle =\\sqrt{225+64}\\)",
        "\\(\\displaystyle =\\sqrt{289}\\)",
        "\\(\\displaystyle =17\\)"
      ],
      "solutionSimulation": "boards/iit-foundation/grade9/ch5/ws1-vector-simulation.html?v=20261214.8&model=%7B%22v%22%3A%5B%5B15%2C0%2C0%5D%2C%5B0%2C8%2C0%5D%5D%2C%22mode%22%3A%22sum%22%2C%22angle%22%3A90%2C%22labels%22%3A%5B%22P%22%2C%22Q%22%5D%2C%22resultLabel%22%3A%22R%22%7D",
      "vectorWorksheetLayout": true,
      "spatialSimulation": false,
      "solutionSummary": "Perpendicular resultant from maximum 23 and minimum 7 units."
    },
    {
      "no": 5,
      "question": "Forces \\(20\\,\\mathrm{N}\\) and \\(25\\,\\mathrm{N}\\) have resultant \\(39\\,\\mathrm{N}\\). Angle is approximately",
      "options": {
        "A": "\\(60^{\\circ}\\)",
        "B": "\\(45^{\\circ}\\)",
        "C": "\\(90^{\\circ}\\)",
        "D": "\\(30^{\\circ}\\)"
      },
      "explanation": "<div>\\(\\displaystyle R^2=P^2+Q^2+2PQ\\cos\\theta\\)</div><div>\\(\\displaystyle 20^2=20\\times 20\\)</div><div>\\(\\displaystyle =400\\)</div><div>\\(\\displaystyle 25^2=25\\times 25\\)</div><div>\\(\\displaystyle =625\\)</div><div>\\(\\displaystyle 39^2=39\\times 39\\)</div><div>\\(\\displaystyle =1521\\)</div><div>\\(\\displaystyle 2PQ=2\\times 20\\times 25\\)</div><div>\\(\\displaystyle =40\\times 25\\)</div><div>\\(\\displaystyle =1000\\)</div><div>\\(\\displaystyle 39^2=20^2+25^2+2(20)(25)\\cos\\theta\\)</div><div>\\(\\displaystyle 1521=400+625+1000\\cos\\theta\\)</div><div>\\(\\displaystyle =1025+1000\\cos\\theta\\)</div><div>\\(\\displaystyle 1000\\cos\\theta=1521-1025\\)</div><div>\\(\\displaystyle =496\\)</div><div>\\(\\displaystyle \\cos\\theta=\\frac{496}{1000}\\)</div><div>\\(\\displaystyle =0.496\\)</div><div>\\(\\displaystyle \\theta=\\cos^{-1}(0.496)\\)</div><div>\\(\\displaystyle \\approx60^\\circ\\)</div>",
      "solutionSteps": [
        "\\(\\displaystyle R^2=P^2+Q^2+2PQ\\cos\\theta\\)",
        "\\(\\displaystyle 20^2=20\\times 20\\)",
        "\\(\\displaystyle =400\\)",
        "\\(\\displaystyle 25^2=25\\times 25\\)",
        "\\(\\displaystyle =625\\)",
        "\\(\\displaystyle 39^2=39\\times 39\\)",
        "\\(\\displaystyle =1521\\)",
        "\\(\\displaystyle 2PQ=2\\times 20\\times 25\\)",
        "\\(\\displaystyle =40\\times 25\\)",
        "\\(\\displaystyle =1000\\)",
        "\\(\\displaystyle 39^2=20^2+25^2+2(20)(25)\\cos\\theta\\)",
        "\\(\\displaystyle 1521=400+625+1000\\cos\\theta\\)",
        "\\(\\displaystyle =1025+1000\\cos\\theta\\)",
        "\\(\\displaystyle 1000\\cos\\theta=1521-1025\\)",
        "\\(\\displaystyle =496\\)",
        "\\(\\displaystyle \\cos\\theta=\\frac{496}{1000}\\)",
        "\\(\\displaystyle =0.496\\)",
        "\\(\\displaystyle \\theta=\\cos^{-1}(0.496)\\)",
        "\\(\\displaystyle \\approx60^\\circ\\)"
      ],
      "solutionSimulation": "boards/iit-foundation/grade9/ch5/ws1-vector-simulation.html?v=20261214.8&model=%7B%22v%22%3A%5B%5B20%2C0%2C0%5D%2C%5B12.399999999999999%2C21.708063018150654%2C0%5D%5D%2C%22mode%22%3A%22sum%22%2C%22angle%22%3A60.26428689244719%2C%22labels%22%3A%5B%22P%22%2C%22Q%22%5D%2C%22resultLabel%22%3A%22R%22%2C%22unit%22%3A%22N%22%7D",
      "vectorWorksheetLayout": true,
      "spatialSimulation": false,
      "solutionSummary": "Angle for forces 20 N and 25 N with resultant 39 N."
    },
    {
      "no": 6,
      "question": "Two unit vectors have a unit resultant if angle is",
      "options": {
        "A": "\\(\\frac{\\pi}{3}\\)",
        "B": "\\(\\frac{\\pi}{4}\\)",
        "C": "\\(\\frac{\\pi}{2}\\)",
        "D": "\\(2\\frac{\\pi}{3}\\)"
      },
      "explanation": "<div>Both vectors and the resultant have unit magnitude.</div><div>\\(\\displaystyle 1^2=1^2+1^2+2(1)(1)\\cos\\theta\\)</div><div>\\(\\displaystyle 1=2+2\\cos\\theta\\)</div><div>\\(\\displaystyle 2\\cos\\theta=1-2\\)</div><div>\\(\\displaystyle =-1\\)</div><div>\\(\\displaystyle \\cos\\theta=-\\frac12\\)</div><div>\\(\\displaystyle \\theta=120^\\circ\\)</div><div>\\(\\displaystyle =\\frac{2\\pi}3\\)</div>",
      "solutionSteps": [
        "Both vectors and the resultant have unit magnitude.",
        "\\(\\displaystyle 1^2=1^2+1^2+2(1)(1)\\cos\\theta\\)",
        "\\(\\displaystyle 1=2+2\\cos\\theta\\)",
        "\\(\\displaystyle 2\\cos\\theta=1-2\\)",
        "\\(\\displaystyle =-1\\)",
        "\\(\\displaystyle \\cos\\theta=-\\frac12\\)",
        "\\(\\displaystyle \\theta=120^\\circ\\)",
        "\\(\\displaystyle =\\frac{2\\pi}3\\)"
      ],
      "solutionSimulation": "boards/iit-foundation/grade9/ch5/ws1-vector-simulation.html?v=20261214.8&model=%7B%22v%22%3A%5B%5B1%2C0%2C0%5D%2C%5B-0.4999999999999998%2C0.8660254037844387%2C0%5D%5D%2C%22mode%22%3A%22sum%22%2C%22angle%22%3A120%2C%22labels%22%3A%5B%22P%22%2C%22Q%22%5D%2C%22resultLabel%22%3A%22R%22%7D",
      "vectorWorksheetLayout": true,
      "spatialSimulation": false,
      "solutionSummary": "Angle between unit vectors whose resultant is a unit vector."
    },
    {
      "no": 7,
      "question": "Equal perpendicular forces give resultant \\(1414\\,\\mathrm{N}\\). Each is approximately",
      "options": {
        "A": "\\(1000\\,\\mathrm{N}\\)",
        "B": "\\(1000\\sqrt{3} \\mathrm{N}\\)",
        "C": "\\(500\\sqrt{3} \\mathrm{N}\\)",
        "D": "\\(500\\,\\mathrm{N}\\)"
      },
      "explanation": "<div>Let each force have magnitude F. Since the forces are perpendicular, use Pythagoras.</div><div>\\(\\displaystyle R=\\sqrt{F^2+F^2}\\)</div><div>\\(\\displaystyle =\\sqrt{2F^2}\\)</div><div>\\(\\displaystyle =F\\sqrt2\\)</div><div>\\(\\displaystyle 1414=F\\sqrt2\\)</div><div>\\(\\displaystyle F\\sqrt2=1414\\)</div><div>\\(\\displaystyle F=\\frac{1414}{\\sqrt2}\\)</div><div>\\(\\displaystyle \\approx\\frac{1414}{1.414}\\)</div><div>\\(\\displaystyle \\approx1000\\,\\mathrm N\\)</div>",
      "solutionSteps": [
        "Let each force have magnitude F. Since the forces are perpendicular, use Pythagoras.",
        "\\(\\displaystyle R=\\sqrt{F^2+F^2}\\)",
        "\\(\\displaystyle =\\sqrt{2F^2}\\)",
        "\\(\\displaystyle =F\\sqrt2\\)",
        "\\(\\displaystyle 1414=F\\sqrt2\\)",
        "\\(\\displaystyle F\\sqrt2=1414\\)",
        "\\(\\displaystyle F=\\frac{1414}{\\sqrt2}\\)",
        "\\(\\displaystyle \\approx\\frac{1414}{1.414}\\)",
        "\\(\\displaystyle \\approx1000\\,\\mathrm N\\)"
      ],
      "solutionSimulation": "boards/iit-foundation/grade9/ch5/ws1-vector-simulation.html?v=20261214.8&model=%7B%22v%22%3A%5B%5B1000%2C0%2C0%5D%2C%5B0%2C1000%2C0%5D%5D%2C%22mode%22%3A%22sum%22%2C%22angle%22%3A90%2C%22labels%22%3A%5B%22P%22%2C%22Q%22%5D%2C%22resultLabel%22%3A%22R%22%2C%22unit%22%3A%22N%22%7D",
      "vectorWorksheetLayout": true,
      "spatialSimulation": false,
      "solutionSummary": "Equal perpendicular forces with resultant 1414 N."
    },
    {
      "no": 8,
      "question": "Resultant of perpendicular vectors of magnitudes \\(P+Q\\) and \\(P-Q\\) is",
      "options": {
        "A": "\\(2\\sqrt{P^{2}+Q^{2}}\\)",
        "B": "\\(\\sqrt{2(P^{2}+Q^{2})}\\)",
        "C": "\\(\\sqrt{P^{2}-Q^{2}}\\)",
        "D": "\\(\\sqrt{P^{2}-Q^{2}-2}\\)"
      },
      "explanation": "<div>The vectors are perpendicular, so their resultant is given by Pythagoras.</div><div>\\(\\displaystyle R^2=(P+Q)^2+(P-Q)^2\\)</div><div>\\(\\displaystyle =P^2+2PQ+Q^2\\)</div><div>\\(\\displaystyle \\quad+P^2-2PQ+Q^2\\)</div><div>\\(\\displaystyle =2P^2+\\cancel{2PQ}-\\cancel{2PQ}+2Q^2\\)</div><div>\\(\\displaystyle =2P^2+2Q^2\\)</div><div>\\(\\displaystyle =2(P^2+Q^2)\\)</div><div>\\(\\displaystyle R=\\sqrt{2(P^2+Q^2)}\\)</div>",
      "solutionSteps": [
        "The vectors are perpendicular, so their resultant is given by Pythagoras.",
        "\\(\\displaystyle R^2=(P+Q)^2+(P-Q)^2\\)",
        "\\(\\displaystyle =P^2+2PQ+Q^2\\)",
        "\\(\\displaystyle \\quad+P^2-2PQ+Q^2\\)",
        "\\(\\displaystyle =2P^2+\\cancel{2PQ}-\\cancel{2PQ}+2Q^2\\)",
        "\\(\\displaystyle =2P^2+2Q^2\\)",
        "\\(\\displaystyle =2(P^2+Q^2)\\)",
        "\\(\\displaystyle R=\\sqrt{2(P^2+Q^2)}\\)"
      ],
      "solutionSimulation": "boards/iit-foundation/grade9/ch5/ws1-vector-simulation.html?v=20261214.8&model=%7B%22v%22%3A%5B%5B5%2C0%2C0%5D%2C%5B0%2C1%2C0%5D%5D%2C%22mode%22%3A%22sum%22%2C%22angle%22%3A90%2C%22labels%22%3A%5B%22P%20%2B%20Q%22%2C%22P%20%E2%88%92%20Q%22%5D%2C%22resultLabel%22%3A%22R%22%7D",
      "vectorWorksheetLayout": true,
      "spatialSimulation": false,
      "solutionSummary": "Resultant of perpendicular vectors of magnitudes P + Q and P − Q."
    },
    {
      "no": 9,
      "question": "Maximum and minimum resultants are \\(29\\,\\mathrm{N}\\) and \\(5\\,\\mathrm{N}\\). Each force is increased by \\(3\\,\\mathrm{N}\\) and applied at right angles. New resultant is",
      "options": {
        "A": "\\(35\\,\\mathrm{N}\\)",
        "B": "\\(25\\,\\mathrm{N}\\)",
        "C": "\\(\\sqrt{433} \\mathrm{N}\\)",
        "D": "\\(\\sqrt{423} \\mathrm{N}\\)"
      },
      "explanation": "<div>Let P be the larger force and Q the smaller force.</div><div>\\(\\displaystyle P+Q=29\\)</div><div>\\(\\displaystyle P-Q=5\\)</div><div>\\(\\displaystyle P+\\cancel Q+P-\\cancel Q=29+5\\)</div><div>\\(\\displaystyle P+P=29+5\\)</div><div>\\(\\displaystyle 2P=34\\)</div><div>\\(\\displaystyle P=\\frac{34}2\\)</div><div>\\(\\displaystyle =17\\,\\mathrm N\\)</div><div>\\(\\displaystyle 17+Q=29\\)</div><div>\\(\\displaystyle Q=29-17\\)</div><div>\\(\\displaystyle =12\\,\\mathrm N\\)</div><div>Increase each force by 3 N.</div><div>\\(\\displaystyle P'=17+3\\)</div><div>\\(\\displaystyle =20\\,\\mathrm N\\)</div><div>\\(\\displaystyle Q'=12+3\\)</div><div>\\(\\displaystyle =15\\,\\mathrm N\\)</div><div>\\(\\displaystyle R=\\sqrt{(P')^2+(Q')^2}\\)</div><div>\\(\\displaystyle =\\sqrt{20^2+15^2}\\)</div><div>\\(\\displaystyle =\\sqrt{400+225}\\)</div><div>\\(\\displaystyle =\\sqrt{625}\\)</div><div>\\(\\displaystyle =25\\,\\mathrm N\\)</div>",
      "solutionSteps": [
        "Let P be the larger force and Q the smaller force.",
        "\\(\\displaystyle P+Q=29\\)",
        "\\(\\displaystyle P-Q=5\\)",
        "\\(\\displaystyle P+\\cancel Q+P-\\cancel Q=29+5\\)",
        "\\(\\displaystyle P+P=29+5\\)",
        "\\(\\displaystyle 2P=34\\)",
        "\\(\\displaystyle P=\\frac{34}2\\)",
        "\\(\\displaystyle =17\\,\\mathrm N\\)",
        "\\(\\displaystyle 17+Q=29\\)",
        "\\(\\displaystyle Q=29-17\\)",
        "\\(\\displaystyle =12\\,\\mathrm N\\)",
        "Increase each force by 3 N.",
        "\\(\\displaystyle P'=17+3\\)",
        "\\(\\displaystyle =20\\,\\mathrm N\\)",
        "\\(\\displaystyle Q'=12+3\\)",
        "\\(\\displaystyle =15\\,\\mathrm N\\)",
        "\\(\\displaystyle R=\\sqrt{(P')^2+(Q')^2}\\)",
        "\\(\\displaystyle =\\sqrt{20^2+15^2}\\)",
        "\\(\\displaystyle =\\sqrt{400+225}\\)",
        "\\(\\displaystyle =\\sqrt{625}\\)",
        "\\(\\displaystyle =25\\,\\mathrm N\\)"
      ],
      "solutionSimulation": "boards/iit-foundation/grade9/ch5/ws1-vector-simulation.html?v=20261214.8&model=%7B%22v%22%3A%5B%5B20%2C0%2C0%5D%2C%5B0%2C15%2C0%5D%5D%2C%22mode%22%3A%22sum%22%2C%22angle%22%3A90%2C%22labels%22%3A%5B%22P%22%2C%22Q%22%5D%2C%22resultLabel%22%3A%22R%22%2C%22unit%22%3A%22N%22%7D",
      "vectorWorksheetLayout": true,
      "spatialSimulation": false,
      "solutionSummary": "New perpendicular resultant after increasing both forces by 3 N."
    },
    {
      "no": 10,
      "question": "\\(\\vec{A}+\\vec{B}=\\vec{C}\\) with magnitudes 12, 5, 13. Angle between \\(\\vec{A}\\) and \\(\\vec{B}\\) is",
      "options": {
        "A": "\\(60^{\\circ}\\)",
        "B": "\\(90^{\\circ}\\)",
        "C": "\\(120^{\\circ}\\)",
        "D": "None"
      },
      "explanation": "<div>\\(\\displaystyle R^2=P^2+Q^2+2PQ\\cos\\theta\\)</div><div>\\(\\displaystyle 12^2=12\\times 12\\)</div><div>\\(\\displaystyle =144\\)</div><div>\\(\\displaystyle 5^2=5\\times 5\\)</div><div>\\(\\displaystyle =25\\)</div><div>\\(\\displaystyle 13^2=13\\times 13\\)</div><div>\\(\\displaystyle =169\\)</div><div>\\(\\displaystyle 2PQ=2\\times 12\\times 5\\)</div><div>\\(\\displaystyle =24\\times 5\\)</div><div>\\(\\displaystyle =120\\)</div><div>\\(\\displaystyle 13^2=12^2+5^2+2(12)(5)\\cos\\theta\\)</div><div>\\(\\displaystyle 169=144+25+120\\cos\\theta\\)</div><div>\\(\\displaystyle 169=169+120\\cos\\theta\\)</div><div>\\(\\displaystyle 120\\cos\\theta=169-169\\)</div><div>\\(\\displaystyle =0\\)</div><div>\\(\\displaystyle \\cos\\theta=\\frac0{120}\\)</div><div>\\(\\displaystyle =0\\)</div><div>\\(\\displaystyle \\theta=90^\\circ\\)</div>",
      "solutionSteps": [
        "\\(\\displaystyle R^2=P^2+Q^2+2PQ\\cos\\theta\\)",
        "\\(\\displaystyle 12^2=12\\times 12\\)",
        "\\(\\displaystyle =144\\)",
        "\\(\\displaystyle 5^2=5\\times 5\\)",
        "\\(\\displaystyle =25\\)",
        "\\(\\displaystyle 13^2=13\\times 13\\)",
        "\\(\\displaystyle =169\\)",
        "\\(\\displaystyle 2PQ=2\\times 12\\times 5\\)",
        "\\(\\displaystyle =24\\times 5\\)",
        "\\(\\displaystyle =120\\)",
        "\\(\\displaystyle 13^2=12^2+5^2+2(12)(5)\\cos\\theta\\)",
        "\\(\\displaystyle 169=144+25+120\\cos\\theta\\)",
        "\\(\\displaystyle 169=169+120\\cos\\theta\\)",
        "\\(\\displaystyle 120\\cos\\theta=169-169\\)",
        "\\(\\displaystyle =0\\)",
        "\\(\\displaystyle \\cos\\theta=\\frac0{120}\\)",
        "\\(\\displaystyle =0\\)",
        "\\(\\displaystyle \\theta=90^\\circ\\)"
      ],
      "solutionSimulation": "boards/iit-foundation/grade9/ch5/ws1-vector-simulation.html?v=20261214.8&model=%7B%22v%22%3A%5B%5B12%2C0%2C0%5D%2C%5B0%2C5%2C0%5D%5D%2C%22mode%22%3A%22sum%22%2C%22angle%22%3A90%2C%22labels%22%3A%5B%22A%22%2C%22B%22%5D%2C%22resultLabel%22%3A%22C%22%7D",
      "vectorWorksheetLayout": true,
      "spatialSimulation": false,
      "solutionSummary": "Included angle for magnitudes 12 and 5 with resultant 13."
    },
    {
      "no": 11,
      "question": "Forces \\(4\\,\\mathrm{N}\\) and F act at \\(120^{\\circ}\\). Resultant is perpendicular to \\(4\\,\\mathrm{N}\\). Find F.",
      "options": {
        "A": "\\(4\\,\\mathrm{N}\\)",
        "B": "\\(6\\,\\mathrm{N}\\)",
        "C": "\\(8\\,\\mathrm{N}\\)",
        "D": "\\(12\\,\\mathrm{N}\\)"
      },
      "explanation": "<div>The resultant is perpendicular to the 4 N force, so the components along that direction cancel.</div><div>\\(\\displaystyle 4+F\\cos120^\\circ=0\\)</div><div>\\(\\displaystyle 4+F\\left(-\\frac12\\right)=0\\)</div><div>\\(\\displaystyle 4-\\frac F2=0\\)</div><div>\\(\\displaystyle \\frac F2=4\\)</div><div>\\(\\displaystyle F=4\\times2\\)</div><div>\\(\\displaystyle =8\\,\\mathrm N\\)</div>",
      "solutionSteps": [
        "The resultant is perpendicular to the 4 N force, so the components along that direction cancel.",
        "\\(\\displaystyle 4+F\\cos120^\\circ=0\\)",
        "\\(\\displaystyle 4+F\\left(-\\frac12\\right)=0\\)",
        "\\(\\displaystyle 4-\\frac F2=0\\)",
        "\\(\\displaystyle \\frac F2=4\\)",
        "\\(\\displaystyle F=4\\times2\\)",
        "\\(\\displaystyle =8\\,\\mathrm N\\)"
      ],
      "solutionSimulation": "boards/iit-foundation/grade9/ch5/ws1-vector-simulation.html?v=20261214.8&model=%7B%22v%22%3A%5B%5B4%2C0%2C0%5D%2C%5B-3.9999999999999982%2C6.92820323027551%2C0%5D%5D%2C%22mode%22%3A%22sum%22%2C%22angle%22%3A120%2C%22showComponents%22%3Atrue%2C%22labels%22%3A%5B%22P%22%2C%22Q%22%5D%2C%22resultLabel%22%3A%22R%22%2C%22unit%22%3A%22N%22%7D",
      "vectorWorksheetLayout": true,
      "spatialSimulation": false,
      "solutionSummary": "Unknown force at 120° to 4 N; resultant perpendicular to 4 N."
    },
    {
      "no": 12,
      "question": "Resultant at \\(60^{\\circ}\\) is \\(\\sqrt{13}\\) N and at \\(90^{\\circ}\\) is \\(\\sqrt{10}\\) N. Forces are",
      "options": {
        "A": "\\(7\\,\\mathrm{N}, 3\\,\\mathrm{N}\\)",
        "B": "\\(17\\,\\mathrm{N}, 5\\,\\mathrm{N}\\)",
        "C": "\\(3\\,\\mathrm{N}, 1\\,\\mathrm{N}\\)",
        "D": "\\(10\\,\\mathrm{N}, 6\\,\\mathrm{N}\\)"
      },
      "explanation": "<div>\\(\\displaystyle \\theta=90^\\circ\\)</div><div>\\(\\displaystyle (\\sqrt{10})^2=P^2+Q^2+2PQ(0)\\)</div><div>\\(\\displaystyle P^2+Q^2=10\\)</div><div>At 60°, the cosine is 1/2.</div><div>\\(\\displaystyle (\\sqrt{13})^2=P^2+Q^2+2PQ\\left(\\frac12\\right)\\)</div><div>\\(\\displaystyle 13=10+PQ\\)</div><div>\\(\\displaystyle PQ=13-10\\)</div><div>\\(\\displaystyle =3\\)</div><div>\\(\\displaystyle (P+Q)^2=10+2(3)\\)</div><div>\\(\\displaystyle =10+6\\)</div><div>\\(\\displaystyle =16\\)</div><div>\\(\\displaystyle P+Q=\\sqrt{16}\\)</div><div>\\(\\displaystyle P+Q=4\\)</div><div>\\(\\displaystyle (P-Q)^2=10-2(3)\\)</div><div>\\(\\displaystyle =4\\)</div><div>\\(\\displaystyle P-Q=\\sqrt4\\)</div><div>\\(\\displaystyle P-Q=2\\)</div><div>Take P as the larger force.</div><div>\\(\\displaystyle P+\\cancel Q+P-\\cancel Q=4+2\\)</div><div>\\(\\displaystyle 2P=4+2\\)</div><div>\\(\\displaystyle =6\\)</div><div>\\(\\displaystyle P=\\frac62\\)</div><div>\\(\\displaystyle P=3\\,\\mathrm N\\)</div><div>\\(\\displaystyle Q=4-3\\)</div><div>\\(\\displaystyle =1\\,\\mathrm N\\)</div>",
      "solutionSteps": [
        "\\(\\displaystyle \\theta=90^\\circ\\)",
        "\\(\\displaystyle (\\sqrt{10})^2=P^2+Q^2+2PQ(0)\\)",
        "\\(\\displaystyle P^2+Q^2=10\\)",
        "At 60°, the cosine is 1/2.",
        "\\(\\displaystyle (\\sqrt{13})^2=P^2+Q^2+2PQ\\left(\\frac12\\right)\\)",
        "\\(\\displaystyle 13=10+PQ\\)",
        "\\(\\displaystyle PQ=13-10\\)",
        "\\(\\displaystyle =3\\)",
        "\\(\\displaystyle (P+Q)^2=10+2(3)\\)",
        "\\(\\displaystyle =10+6\\)",
        "\\(\\displaystyle =16\\)",
        "\\(\\displaystyle P+Q=\\sqrt{16}\\)",
        "\\(\\displaystyle P+Q=4\\)",
        "\\(\\displaystyle (P-Q)^2=10-2(3)\\)",
        "\\(\\displaystyle =4\\)",
        "\\(\\displaystyle P-Q=\\sqrt4\\)",
        "\\(\\displaystyle P-Q=2\\)",
        "Take P as the larger force.",
        "\\(\\displaystyle P+\\cancel Q+P-\\cancel Q=4+2\\)",
        "\\(\\displaystyle 2P=4+2\\)",
        "\\(\\displaystyle =6\\)",
        "\\(\\displaystyle P=\\frac62\\)",
        "\\(\\displaystyle P=3\\,\\mathrm N\\)",
        "\\(\\displaystyle Q=4-3\\)",
        "\\(\\displaystyle =1\\,\\mathrm N\\)"
      ],
      "solutionSimulation": "boards/iit-foundation/grade9/ch5/ws1-vector-simulation.html?v=20261214.8&model=%7B%22v%22%3A%5B%5B3%2C0%2C0%5D%2C%5B0.5000000000000001%2C0.8660254037844386%2C0%5D%5D%2C%22mode%22%3A%22sum%22%2C%22angle%22%3A60%2C%22sweep%22%3Atrue%2C%22startAngle%22%3A90%2C%22labels%22%3A%5B%22P%22%2C%22Q%22%5D%2C%22resultLabel%22%3A%22R%22%2C%22unit%22%3A%22N%22%7D",
      "vectorWorksheetLayout": true,
      "spatialSimulation": false,
      "solutionSummary": "Find two forces using resultants at 60° and 90°."
    },
    {
      "no": 13,
      "question": "One force is double the other; resultant is perpendicular to smaller force. Angle is",
      "options": {
        "A": "\\(150^{\\circ}\\)",
        "B": "\\(120^{\\circ}\\)",
        "C": "\\(90^{\\circ}\\)",
        "D": "\\(60^{\\circ}\\)"
      },
      "explanation": "<div>Let the smaller force be P and the larger force be 2P. The component along P must cancel.</div><div>\\(\\displaystyle P+2P\\cos\\theta=0\\)</div><div>\\(\\displaystyle 2P\\cos\\theta=-P\\)</div><div>\\(\\displaystyle \\cos\\theta=\\frac{-\\cancel P}{2\\cancel P}\\)</div><div>\\(\\displaystyle =-\\frac12\\)</div><div>\\(\\displaystyle \\theta=120^\\circ\\)</div>",
      "solutionSteps": [
        "Let the smaller force be P and the larger force be 2P. The component along P must cancel.",
        "\\(\\displaystyle P+2P\\cos\\theta=0\\)",
        "\\(\\displaystyle 2P\\cos\\theta=-P\\)",
        "\\(\\displaystyle \\cos\\theta=\\frac{-\\cancel P}{2\\cancel P}\\)",
        "\\(\\displaystyle =-\\frac12\\)",
        "\\(\\displaystyle \\theta=120^\\circ\\)"
      ],
      "solutionSimulation": "boards/iit-foundation/grade9/ch5/ws1-vector-simulation.html?v=20261214.8&model=%7B%22v%22%3A%5B%5B4%2C0%2C0%5D%2C%5B-3.9999999999999982%2C6.92820323027551%2C0%5D%5D%2C%22mode%22%3A%22sum%22%2C%22angle%22%3A120%2C%22showComponents%22%3Atrue%2C%22labels%22%3A%5B%22P%22%2C%22Q%22%5D%2C%22resultLabel%22%3A%22R%22%7D",
      "vectorWorksheetLayout": true,
      "spatialSimulation": false,
      "solutionSummary": "Angle when one force is twice the other and the resultant is perpendicular to the smaller."
    },
    {
      "no": 14,
      "question": "Two vectors \\(\\vec{F}_1\\) and \\(\\vec{F}_2\\) each have magnitude F and sum magnitude \\(\\sqrt{3}\\) F. Find magnitude of \\(\\vec{F}_1-\\vec{F}_2\\).",
      "options": {
        "A": "\\(F\\)",
        "B": "\\(\\sqrt{2} F\\)",
        "C": "\\(\\sqrt{3} F\\)",
        "D": "\\(2F\\)"
      },
      "explanation": "<div>\\(\\displaystyle |\\vec F_1+\\vec F_2|^2+|\\vec F_1-\\vec F_2|^2=2(F_1^2+F_2^2)\\)</div><div>\\(\\displaystyle (\\sqrt3 F)^2+|\\vec F_1-\\vec F_2|^2=2(F^2+F^2)\\)</div><div>\\(\\displaystyle 3F^2+|\\vec F_1-\\vec F_2|^2=4F^2\\)</div><div>\\(\\displaystyle |\\vec F_1-\\vec F_2|^2=4F^2-3F^2\\)</div><div>\\(\\displaystyle =F^2\\)</div><div>\\(\\displaystyle |\\vec F_1-\\vec F_2|=F\\)</div>",
      "solutionSteps": [
        "\\(\\displaystyle |\\vec F_1+\\vec F_2|^2+|\\vec F_1-\\vec F_2|^2=2(F_1^2+F_2^2)\\)",
        "\\(\\displaystyle (\\sqrt3 F)^2+|\\vec F_1-\\vec F_2|^2=2(F^2+F^2)\\)",
        "\\(\\displaystyle 3F^2+|\\vec F_1-\\vec F_2|^2=4F^2\\)",
        "\\(\\displaystyle |\\vec F_1-\\vec F_2|^2=4F^2-3F^2\\)",
        "\\(\\displaystyle =F^2\\)",
        "\\(\\displaystyle |\\vec F_1-\\vec F_2|=F\\)"
      ],
      "solutionSimulation": "boards/iit-foundation/grade9/ch5/ws1-vector-simulation.html?v=20261214.8&model=%7B%22v%22%3A%5B%5B4%2C0%2C0%5D%2C%5B2.0000000000000004%2C3.4641016151377544%2C0%5D%5D%2C%22mode%22%3A%22both%22%2C%22angle%22%3A60%2C%22labels%22%3A%5B%22F%E2%82%81%22%2C%22F%E2%82%82%22%5D%2C%22resultLabel%22%3A%22R%22%7D",
      "vectorWorksheetLayout": true,
      "spatialSimulation": false,
      "solutionSummary": "Difference of two equal forces with sum magnitude √3 F."
    },
    {
      "no": 15,
      "question": "Sum of magnitudes is 18 and resultant is 12, perpendicular to one vector. Magnitudes are",
      "options": {
        "A": "\\(5,13\\)",
        "B": "\\(6,12\\)",
        "C": "\\(7,11\\)",
        "D": "\\(8,10\\)"
      },
      "explanation": "<div>Let P and Q be the smaller and larger magnitudes respectively.</div><div>\\(\\displaystyle P+Q=18\\)</div><div>\\(\\displaystyle R=12\\)</div><div>The resultant is perpendicular to P, so P and R form the two perpendicular sides of a right triangle. Q is its hypotenuse.</div><div>\\(\\displaystyle Q^2=P^2+R^2\\)</div><div>\\(\\displaystyle Q^2-P^2=R^2\\)</div><div>\\(\\displaystyle (Q-P)(Q+P)=12^2\\)</div><div>\\(\\displaystyle (Q-P)\\times18=144\\)</div><div>\\(\\displaystyle Q-P=\\frac{144}{18}\\)</div><div>\\(\\displaystyle =8\\)</div><div>\\(\\displaystyle (P+Q)-(Q-P)=18-8\\)</div><div>\\(\\displaystyle P+\\cancel Q-\\cancel Q+P=18-8\\)</div><div>\\(\\displaystyle 2P=18-8\\)</div><div>\\(\\displaystyle =10\\)</div><div>\\(\\displaystyle P=\\frac{10}{2}\\)</div><div>\\(\\displaystyle =5\\)</div><div>\\(\\displaystyle Q=18-P\\)</div><div>\\(\\displaystyle =18-5\\)</div><div>\\(\\displaystyle =13\\)</div>",
      "solutionSteps": [
        "Let P and Q be the smaller and larger magnitudes respectively.",
        "\\(\\displaystyle P+Q=18\\)",
        "\\(\\displaystyle R=12\\)",
        "The resultant is perpendicular to P, so P and R form the two perpendicular sides of a right triangle. Q is its hypotenuse.",
        "\\(\\displaystyle Q^2=P^2+R^2\\)",
        "\\(\\displaystyle Q^2-P^2=R^2\\)",
        "\\(\\displaystyle (Q-P)(Q+P)=12^2\\)",
        "\\(\\displaystyle (Q-P)\\times18=144\\)",
        "\\(\\displaystyle Q-P=\\frac{144}{18}\\)",
        "\\(\\displaystyle =8\\)",
        "\\(\\displaystyle (P+Q)-(Q-P)=18-8\\)",
        "\\(\\displaystyle P+\\cancel Q-\\cancel Q+P=18-8\\)",
        "\\(\\displaystyle 2P=18-8\\)",
        "\\(\\displaystyle =10\\)",
        "\\(\\displaystyle P=\\frac{10}{2}\\)",
        "\\(\\displaystyle =5\\)",
        "\\(\\displaystyle Q=18-P\\)",
        "\\(\\displaystyle =18-5\\)",
        "\\(\\displaystyle =13\\)"
      ],
      "solutionSimulation": "boards/iit-foundation/grade9/ch5/ws1-vector-simulation.html?v=20261214.8&model=%7B%22v%22%3A%5B%5B5%2C0%2C0%5D%2C%5B-5%2C12%2C0%5D%5D%2C%22mode%22%3A%22sum%22%2C%22angle%22%3A112.61986494804043%2C%22showComponents%22%3Atrue%2C%22labels%22%3A%5B%22P%22%2C%22Q%22%5D%2C%22resultLabel%22%3A%22R%22%7D",
      "vectorWorksheetLayout": true,
      "spatialSimulation": false,
      "solutionSummary": "Magnitudes with sum 18 and perpendicular resultant 12."
    },
    {
      "no": 16,
      "question": "Sum of magnitudes is \\(16\\,\\mathrm{N}\\); resultant \\(8\\,\\mathrm{N}\\) perpendicular to smaller force. Smaller force is",
      "options": {
        "A": "\\(2\\,\\mathrm{N}\\)",
        "B": "\\(4\\,\\mathrm{N}\\)",
        "C": "\\(6\\,\\mathrm{N}\\)",
        "D": "\\(7\\,\\mathrm{N}\\)"
      },
      "explanation": "<div>Let P and Q be the smaller and larger magnitudes respectively.</div><div>\\(\\displaystyle P+Q=16\\)</div><div>\\(\\displaystyle R=8\\)</div><div>The resultant is perpendicular to P, so P and R form the two perpendicular sides of a right triangle. Q is its hypotenuse.</div><div>\\(\\displaystyle Q^2=P^2+R^2\\)</div><div>\\(\\displaystyle Q^2-P^2=R^2\\)</div><div>\\(\\displaystyle (Q-P)(Q+P)=8^2\\)</div><div>\\(\\displaystyle (Q-P)\\times16=64\\)</div><div>\\(\\displaystyle Q-P=\\frac{64}{16}\\)</div><div>\\(\\displaystyle =4\\)</div><div>\\(\\displaystyle (P+Q)-(Q-P)=16-4\\)</div><div>\\(\\displaystyle P+\\cancel Q-\\cancel Q+P=16-4\\)</div><div>\\(\\displaystyle 2P=16-4\\)</div><div>\\(\\displaystyle =12\\)</div><div>\\(\\displaystyle P=\\frac{12}{2}\\)</div><div>\\(\\displaystyle =6\\,\\mathrm N\\)</div>",
      "solutionSteps": [
        "Let P and Q be the smaller and larger magnitudes respectively.",
        "\\(\\displaystyle P+Q=16\\)",
        "\\(\\displaystyle R=8\\)",
        "The resultant is perpendicular to P, so P and R form the two perpendicular sides of a right triangle. Q is its hypotenuse.",
        "\\(\\displaystyle Q^2=P^2+R^2\\)",
        "\\(\\displaystyle Q^2-P^2=R^2\\)",
        "\\(\\displaystyle (Q-P)(Q+P)=8^2\\)",
        "\\(\\displaystyle (Q-P)\\times16=64\\)",
        "\\(\\displaystyle Q-P=\\frac{64}{16}\\)",
        "\\(\\displaystyle =4\\)",
        "\\(\\displaystyle (P+Q)-(Q-P)=16-4\\)",
        "\\(\\displaystyle P+\\cancel Q-\\cancel Q+P=16-4\\)",
        "\\(\\displaystyle 2P=16-4\\)",
        "\\(\\displaystyle =12\\)",
        "\\(\\displaystyle P=\\frac{12}{2}\\)",
        "\\(\\displaystyle =6\\,\\mathrm N\\)"
      ],
      "solutionSimulation": "boards/iit-foundation/grade9/ch5/ws1-vector-simulation.html?v=20261214.8&model=%7B%22v%22%3A%5B%5B6%2C0%2C0%5D%2C%5B-5.999999999999998%2C8.000000000000002%2C0%5D%5D%2C%22mode%22%3A%22sum%22%2C%22angle%22%3A126.86989764584402%2C%22showComponents%22%3Atrue%2C%22labels%22%3A%5B%22P%22%2C%22Q%22%5D%2C%22resultLabel%22%3A%22R%22%2C%22unit%22%3A%22N%22%7D",
      "vectorWorksheetLayout": true,
      "spatialSimulation": false,
      "solutionSummary": "Smaller force with sum 16 N and perpendicular resultant 8 N."
    },
    {
      "no": 17,
      "question": "Forces \\(8\\,\\mathrm{N}\\) and \\(15\\,\\mathrm{N}\\) give resultant \\(17\\,\\mathrm{N}\\). Angle is",
      "options": {
        "A": "\\(60^{\\circ}\\)",
        "B": "\\(45^{\\circ}\\)",
        "C": "\\(90^{\\circ}\\)",
        "D": "\\(30^{\\circ}\\)"
      },
      "explanation": "<div>\\(\\displaystyle R^2=P^2+Q^2+2PQ\\cos\\theta\\)</div><div>\\(\\displaystyle 8^2=8\\times 8\\)</div><div>\\(\\displaystyle =64\\)</div><div>\\(\\displaystyle 15^2=15\\times 15\\)</div><div>\\(\\displaystyle =225\\)</div><div>\\(\\displaystyle 17^2=17\\times 17\\)</div><div>\\(\\displaystyle =289\\)</div><div>\\(\\displaystyle 2PQ=2\\times 8\\times 15\\)</div><div>\\(\\displaystyle =16\\times 15\\)</div><div>\\(\\displaystyle =240\\)</div><div>\\(\\displaystyle 17^2=8^2+15^2+2(8)(15)\\cos\\theta\\)</div><div>\\(\\displaystyle 289=64+225+240\\cos\\theta\\)</div><div>\\(\\displaystyle 289=289+240\\cos\\theta\\)</div><div>\\(\\displaystyle 240\\cos\\theta=289-289\\)</div><div>\\(\\displaystyle =0\\)</div><div>\\(\\displaystyle \\cos\\theta=\\frac0{240}\\)</div><div>\\(\\displaystyle =0\\)</div><div>\\(\\displaystyle \\theta=90^\\circ\\)</div>",
      "solutionSteps": [
        "\\(\\displaystyle R^2=P^2+Q^2+2PQ\\cos\\theta\\)",
        "\\(\\displaystyle 8^2=8\\times 8\\)",
        "\\(\\displaystyle =64\\)",
        "\\(\\displaystyle 15^2=15\\times 15\\)",
        "\\(\\displaystyle =225\\)",
        "\\(\\displaystyle 17^2=17\\times 17\\)",
        "\\(\\displaystyle =289\\)",
        "\\(\\displaystyle 2PQ=2\\times 8\\times 15\\)",
        "\\(\\displaystyle =16\\times 15\\)",
        "\\(\\displaystyle =240\\)",
        "\\(\\displaystyle 17^2=8^2+15^2+2(8)(15)\\cos\\theta\\)",
        "\\(\\displaystyle 289=64+225+240\\cos\\theta\\)",
        "\\(\\displaystyle 289=289+240\\cos\\theta\\)",
        "\\(\\displaystyle 240\\cos\\theta=289-289\\)",
        "\\(\\displaystyle =0\\)",
        "\\(\\displaystyle \\cos\\theta=\\frac0{240}\\)",
        "\\(\\displaystyle =0\\)",
        "\\(\\displaystyle \\theta=90^\\circ\\)"
      ],
      "solutionSimulation": "boards/iit-foundation/grade9/ch5/ws1-vector-simulation.html?v=20261214.8&model=%7B%22v%22%3A%5B%5B8%2C0%2C0%5D%2C%5B0%2C15%2C0%5D%5D%2C%22mode%22%3A%22sum%22%2C%22angle%22%3A90%2C%22labels%22%3A%5B%22P%22%2C%22Q%22%5D%2C%22resultLabel%22%3A%22R%22%2C%22unit%22%3A%22N%22%7D",
      "vectorWorksheetLayout": true,
      "spatialSimulation": false,
      "solutionSummary": "Angle between 8 N and 15 N giving resultant 17 N."
    },
    {
      "no": 18,
      "question": "Sum of magnitudes is \\(16\\,\\mathrm{N}\\); resultant \\(8\\,\\mathrm{N}\\) perpendicular to smaller force. Forces are",
      "options": {
        "A": "\\(6\\,\\mathrm{N}\\) and \\(10\\,\\mathrm{N}\\)",
        "B": "\\(8\\,\\mathrm{N}\\) and \\(8\\,\\mathrm{N}\\)",
        "C": "\\(4\\,\\mathrm{N}\\) and \\(12\\,\\mathrm{N}\\)",
        "D": "\\(2\\,\\mathrm{N}\\) and \\(4\\,\\mathrm{N}\\)"
      },
      "explanation": "<div>Let P and Q be the smaller and larger magnitudes respectively.</div><div>\\(\\displaystyle P+Q=16\\)</div><div>\\(\\displaystyle R=8\\)</div><div>The resultant is perpendicular to P, so P and R form the two perpendicular sides of a right triangle. Q is its hypotenuse.</div><div>\\(\\displaystyle Q^2=P^2+R^2\\)</div><div>\\(\\displaystyle Q^2-P^2=R^2\\)</div><div>\\(\\displaystyle (Q-P)(Q+P)=8^2\\)</div><div>\\(\\displaystyle (Q-P)\\times16=64\\)</div><div>\\(\\displaystyle Q-P=\\frac{64}{16}\\)</div><div>\\(\\displaystyle =4\\)</div><div>\\(\\displaystyle (P+Q)-(Q-P)=16-4\\)</div><div>\\(\\displaystyle P+\\cancel Q-\\cancel Q+P=16-4\\)</div><div>\\(\\displaystyle 2P=16-4\\)</div><div>\\(\\displaystyle =12\\)</div><div>\\(\\displaystyle P=\\frac{12}{2}\\)</div><div>\\(\\displaystyle =6\\,\\mathrm N\\)</div><div>\\(\\displaystyle Q=16-P\\)</div><div>\\(\\displaystyle =16-6\\)</div><div>\\(\\displaystyle =10\\,\\mathrm N\\)</div>",
      "solutionSteps": [
        "Let P and Q be the smaller and larger magnitudes respectively.",
        "\\(\\displaystyle P+Q=16\\)",
        "\\(\\displaystyle R=8\\)",
        "The resultant is perpendicular to P, so P and R form the two perpendicular sides of a right triangle. Q is its hypotenuse.",
        "\\(\\displaystyle Q^2=P^2+R^2\\)",
        "\\(\\displaystyle Q^2-P^2=R^2\\)",
        "\\(\\displaystyle (Q-P)(Q+P)=8^2\\)",
        "\\(\\displaystyle (Q-P)\\times16=64\\)",
        "\\(\\displaystyle Q-P=\\frac{64}{16}\\)",
        "\\(\\displaystyle =4\\)",
        "\\(\\displaystyle (P+Q)-(Q-P)=16-4\\)",
        "\\(\\displaystyle P+\\cancel Q-\\cancel Q+P=16-4\\)",
        "\\(\\displaystyle 2P=16-4\\)",
        "\\(\\displaystyle =12\\)",
        "\\(\\displaystyle P=\\frac{12}{2}\\)",
        "\\(\\displaystyle =6\\,\\mathrm N\\)",
        "\\(\\displaystyle Q=16-P\\)",
        "\\(\\displaystyle =16-6\\)",
        "\\(\\displaystyle =10\\,\\mathrm N\\)"
      ],
      "solutionSimulation": "boards/iit-foundation/grade9/ch5/ws1-vector-simulation.html?v=20261214.8&model=%7B%22v%22%3A%5B%5B6%2C0%2C0%5D%2C%5B-5.999999999999998%2C8.000000000000002%2C0%5D%5D%2C%22mode%22%3A%22sum%22%2C%22angle%22%3A126.86989764584402%2C%22showComponents%22%3Atrue%2C%22labels%22%3A%5B%22P%22%2C%22Q%22%5D%2C%22resultLabel%22%3A%22R%22%2C%22unit%22%3A%22N%22%7D",
      "vectorWorksheetLayout": true,
      "spatialSimulation": false,
      "solutionSummary": "Two forces with sum 16 N and perpendicular resultant 8 N."
    },
    {
      "no": 19,
      "question": "Eleven forces of \\(5\\,\\mathrm{N}\\) each act with successive angles of \\(30^{\\circ}\\). Resultant is",
      "options": {
        "A": "\\(15\\,\\mathrm{N}\\)",
        "B": "\\(55\\,\\mathrm{N}\\)",
        "C": "\\(5\\,\\mathrm{N}\\)",
        "D": "Zero"
      },
      "explanation": "<div>For a full circle of equally spaced forces, the number of forces would be</div><div>\\(\\displaystyle n=\\frac{360^\\circ}{30^\\circ}\\)</div><div>\\(\\displaystyle =\\frac{36}{3}\\)</div><div>\\(\\displaystyle =12\\)</div><div>If all 12 forces of 5 N were present, the vector polygon would close and their sum would be zero.</div><div>\\(\\displaystyle \\vec F_1+\\cdots+\\vec F_{12}=\\vec0\\)</div><div>Only 11 forces are present.</div><div>\\(\\displaystyle \\vec R+\\vec F_{12}=\\vec0\\)</div><div>\\(\\displaystyle \\vec R=-\\vec F_{12}\\)</div><div>\\(\\displaystyle |\\vec R|=|\\vec F_{12}|\\)</div><div>\\(\\displaystyle =5\\,\\mathrm N\\)</div>",
      "solutionSteps": [
        "For a full circle of equally spaced forces, the number of forces would be",
        "\\(\\displaystyle n=\\frac{360^\\circ}{30^\\circ}\\)",
        "\\(\\displaystyle =\\frac{36}{3}\\)",
        "\\(\\displaystyle =12\\)",
        "If all 12 forces of 5 N were present, the vector polygon would close and their sum would be zero.",
        "\\(\\displaystyle \\vec F_1+\\cdots+\\vec F_{12}=\\vec0\\)",
        "Only 11 forces are present.",
        "\\(\\displaystyle \\vec R+\\vec F_{12}=\\vec0\\)",
        "\\(\\displaystyle \\vec R=-\\vec F_{12}\\)",
        "\\(\\displaystyle |\\vec R|=|\\vec F_{12}|\\)",
        "\\(\\displaystyle =5\\,\\mathrm N\\)"
      ],
      "solutionSimulation": "boards/iit-foundation/grade9/ch5/ws1-vector-simulation.html?v=20261214.8&model=%7B%22mode%22%3A%22polygon%22%2C%22v%22%3A%5B%5B5%2C0%2C0%5D%2C%5B4.330127018922194%2C2.4999999999999996%2C0%5D%2C%5B2.5000000000000004%2C4.330127018922193%2C0%5D%2C%5B0%2C5%2C0%5D%2C%5B-2.499999999999999%2C4.330127018922194%2C0%5D%2C%5B-4.330127018922194%2C2.4999999999999996%2C0%5D%2C%5B-5%2C0%2C0%5D%2C%5B-4.330127018922193%2C-2.5000000000000004%2C0%5D%2C%5B-2.500000000000002%2C-4.330127018922192%2C0%5D%2C%5B0%2C-5%2C0%5D%2C%5B2.5000000000000004%2C-4.330127018922193%2C0%5D%5D%2C%22labels%22%3A%5B%22F%E2%82%81%22%2C%22F%E2%82%82%22%2C%22F%E2%82%83%22%2C%22F%E2%82%84%22%2C%22F%E2%82%85%22%2C%22F%E2%82%86%22%2C%22F%E2%82%87%22%2C%22F%E2%82%88%22%2C%22F%E2%82%89%22%2C%22F%E2%82%81%E2%82%80%22%2C%22F%E2%82%81%E2%82%81%22%5D%2C%22resultLabel%22%3A%22R%22%2C%22unit%22%3A%22N%22%7D",
      "vectorWorksheetLayout": true,
      "spatialSimulation": false,
      "solutionSummary": "Resultant of eleven 5 N forces at successive 30° intervals."
    },
    {
      "no": 20,
      "question": "Vectors in ratio \\(1:2\\) have resultant 30 at \\(120^{\\circ}\\). Magnitudes are",
      "options": {
        "A": "\\(10\\sqrt{3},20\\sqrt{3}\\)",
        "B": "\\(5\\sqrt{3},10\\sqrt{3}\\)",
        "C": "\\(\\sqrt{6},2\\sqrt{6}\\)",
        "D": "\\(2\\sqrt{3},4\\sqrt{3}\\)"
      },
      "explanation": "<div>Let the force magnitudes be x and 2x. The angle is 120°.</div><div>\\(\\displaystyle 30^2=x^2+(2x)^2+2(x)(2x)\\cos120^\\circ\\)</div><div>\\(\\displaystyle 900=x^2+4x^2+4x^2\\left(-\\frac12\\right)\\)</div><div>\\(\\displaystyle =x^2+4x^2-2x^2\\)</div><div>\\(\\displaystyle =5x^2-2x^2\\)</div><div>\\(\\displaystyle 3x^2=900\\)</div><div>\\(\\displaystyle x^2=\\frac{900}3\\)</div><div>\\(\\displaystyle =300\\)</div><div>\\(\\displaystyle x=\\sqrt{300}\\)</div><div>\\(\\displaystyle =\\sqrt{100\\times3}\\)</div><div>\\(\\displaystyle =10\\sqrt3\\)</div><div>\\(\\displaystyle 2x=2(10\\sqrt3)\\)</div><div>\\(\\displaystyle =20\\sqrt3\\)</div>",
      "solutionSteps": [
        "Let the force magnitudes be x and 2x. The angle is 120°.",
        "\\(\\displaystyle 30^2=x^2+(2x)^2+2(x)(2x)\\cos120^\\circ\\)",
        "\\(\\displaystyle 900=x^2+4x^2+4x^2\\left(-\\frac12\\right)\\)",
        "\\(\\displaystyle =x^2+4x^2-2x^2\\)",
        "\\(\\displaystyle =5x^2-2x^2\\)",
        "\\(\\displaystyle 3x^2=900\\)",
        "\\(\\displaystyle x^2=\\frac{900}3\\)",
        "\\(\\displaystyle =300\\)",
        "\\(\\displaystyle x=\\sqrt{300}\\)",
        "\\(\\displaystyle =\\sqrt{100\\times3}\\)",
        "\\(\\displaystyle =10\\sqrt3\\)",
        "\\(\\displaystyle 2x=2(10\\sqrt3)\\)",
        "\\(\\displaystyle =20\\sqrt3\\)"
      ],
      "solutionSimulation": "boards/iit-foundation/grade9/ch5/ws1-vector-simulation.html?v=20261214.8&model=%7B%22v%22%3A%5B%5B17.32050807568877%2C0%2C0%5D%2C%5B-17.320508075688764%2C30%2C0%5D%5D%2C%22mode%22%3A%22sum%22%2C%22angle%22%3A120%2C%22labels%22%3A%5B%22P%22%2C%22Q%22%5D%2C%22resultLabel%22%3A%22R%22%7D",
      "vectorWorksheetLayout": true,
      "spatialSimulation": false,
      "solutionSummary": "Two vectors in ratio 1 : 2 giving resultant 30 at 120°."
    },
    {
      "no": 21,
      "question": "Resultant of forces 500 gram-weight and 250 gram-weight is perpendicular to one of them. Angle is",
      "options": {
        "A": "\\(60^{\\circ}\\)",
        "B": "\\(120^{\\circ}\\)",
        "C": "\\(150^{\\circ}\\)",
        "D": "\\(0^{\\circ}\\)"
      },
      "explanation": "<div>The resultant cannot be perpendicular to the 500 gram-weight force: the smaller force cannot cancel its component. It is perpendicular to the 250 gram-weight force.</div><div>\\(\\displaystyle 250+500\\cos\\theta=0\\)</div><div>\\(\\displaystyle 500\\cos\\theta=-250\\)</div><div>\\(\\displaystyle \\cos\\theta=-\\frac{250}{500}\\)</div><div>\\(\\displaystyle =-\\frac{\\cancel{250}}{2\\times\\cancel{250}}\\)</div><div>\\(\\displaystyle =-\\frac12\\)</div><div>\\(\\displaystyle \\theta=120^\\circ\\)</div>",
      "solutionSteps": [
        "The resultant cannot be perpendicular to the 500 gram-weight force: the smaller force cannot cancel its component. It is perpendicular to the 250 gram-weight force.",
        "\\(\\displaystyle 250+500\\cos\\theta=0\\)",
        "\\(\\displaystyle 500\\cos\\theta=-250\\)",
        "\\(\\displaystyle \\cos\\theta=-\\frac{250}{500}\\)",
        "\\(\\displaystyle =-\\frac{\\cancel{250}}{2\\times\\cancel{250}}\\)",
        "\\(\\displaystyle =-\\frac12\\)",
        "\\(\\displaystyle \\theta=120^\\circ\\)"
      ],
      "solutionSimulation": "boards/iit-foundation/grade9/ch5/ws1-vector-simulation.html?v=20261214.8&model=%7B%22v%22%3A%5B%5B250%2C0%2C0%5D%2C%5B-249.9999999999999%2C433.01270189221935%2C0%5D%5D%2C%22mode%22%3A%22sum%22%2C%22angle%22%3A120%2C%22showComponents%22%3Atrue%2C%22labels%22%3A%5B%22P%22%2C%22Q%22%5D%2C%22resultLabel%22%3A%22R%22%2C%22unit%22%3A%22gf%22%7D",
      "vectorWorksheetLayout": true,
      "spatialSimulation": false,
      "solutionSummary": "Angle between 500 and 250 gram-weight forces for perpendicular resultant."
    },
    {
      "no": 22,
      "question": "Maximum and minimum resultants are \\(10\\,\\mathrm{N}\\) and \\(6\\,\\mathrm{N}\\). Each force increases by \\(3\\,\\mathrm{N}\\). Resultant at \\(90^{\\circ}\\) is",
      "options": {
        "A": "\\(46\\,\\mathrm{N}\\)",
        "B": "\\(\\sqrt{146} \\mathrm{N}\\)",
        "C": "\\(\\sqrt{164} \\mathrm{N}\\)",
        "D": "None"
      },
      "explanation": "<div>Let P be the larger force and Q the smaller force.</div><div>\\(\\displaystyle P+Q=10\\)</div><div>\\(\\displaystyle P-Q=6\\)</div><div>\\(\\displaystyle P+\\cancel Q+P-\\cancel Q=10+6\\)</div><div>\\(\\displaystyle P+P=10+6\\)</div><div>\\(\\displaystyle 2P=16\\)</div><div>\\(\\displaystyle P=\\frac{16}2\\)</div><div>\\(\\displaystyle =8\\,\\mathrm N\\)</div><div>\\(\\displaystyle 8+Q=10\\)</div><div>\\(\\displaystyle Q=10-8\\)</div><div>\\(\\displaystyle =2\\,\\mathrm N\\)</div><div>Increase both forces by 3 N.</div><div>\\(\\displaystyle P'=8+3\\)</div><div>\\(\\displaystyle =11\\,\\mathrm N\\)</div><div>\\(\\displaystyle Q'=2+3\\)</div><div>\\(\\displaystyle =5\\,\\mathrm N\\)</div><div>\\(\\displaystyle R=\\sqrt{(P')^2+(Q')^2}\\)</div><div>\\(\\displaystyle =\\sqrt{11^2+5^2}\\)</div><div>\\(\\displaystyle =\\sqrt{121+25}\\)</div><div>\\(\\displaystyle =\\sqrt{146}\\)</div><div>\\(\\displaystyle =\\sqrt{146}\\,\\mathrm N\\)</div>",
      "solutionSteps": [
        "Let P be the larger force and Q the smaller force.",
        "\\(\\displaystyle P+Q=10\\)",
        "\\(\\displaystyle P-Q=6\\)",
        "\\(\\displaystyle P+\\cancel Q+P-\\cancel Q=10+6\\)",
        "\\(\\displaystyle P+P=10+6\\)",
        "\\(\\displaystyle 2P=16\\)",
        "\\(\\displaystyle P=\\frac{16}2\\)",
        "\\(\\displaystyle =8\\,\\mathrm N\\)",
        "\\(\\displaystyle 8+Q=10\\)",
        "\\(\\displaystyle Q=10-8\\)",
        "\\(\\displaystyle =2\\,\\mathrm N\\)",
        "Increase both forces by 3 N.",
        "\\(\\displaystyle P'=8+3\\)",
        "\\(\\displaystyle =11\\,\\mathrm N\\)",
        "\\(\\displaystyle Q'=2+3\\)",
        "\\(\\displaystyle =5\\,\\mathrm N\\)",
        "\\(\\displaystyle R=\\sqrt{(P')^2+(Q')^2}\\)",
        "\\(\\displaystyle =\\sqrt{11^2+5^2}\\)",
        "\\(\\displaystyle =\\sqrt{121+25}\\)",
        "\\(\\displaystyle =\\sqrt{146}\\)",
        "\\(\\displaystyle =\\sqrt{146}\\,\\mathrm N\\)"
      ],
      "solutionSimulation": "boards/iit-foundation/grade9/ch5/ws1-vector-simulation.html?v=20261214.8&model=%7B%22v%22%3A%5B%5B11%2C0%2C0%5D%2C%5B0%2C5%2C0%5D%5D%2C%22mode%22%3A%22sum%22%2C%22angle%22%3A90%2C%22labels%22%3A%5B%22P%22%2C%22Q%22%5D%2C%22resultLabel%22%3A%22R%22%2C%22unit%22%3A%22N%22%7D",
      "vectorWorksheetLayout": true,
      "spatialSimulation": false,
      "solutionSummary": "New perpendicular resultant after adding 3 N to each force."
    },
    {
      "no": 23,
      "question": "Forces \\(12\\,\\mathrm{N}\\) and \\(8\\,\\mathrm{N}\\) act on a body. Maximum resultant is",
      "options": {
        "A": "\\(4\\,\\mathrm{N}\\)",
        "B": "\\(0\\,\\mathrm{N}\\)",
        "C": "\\(20\\,\\mathrm{N}\\)",
        "D": "\\(8\\,\\mathrm{N}\\)"
      },
      "explanation": "<div>The maximum resultant occurs for forces in the same direction.</div><div>\\(\\displaystyle \\cos 0^\\circ=1\\)</div><div>\\(\\displaystyle R_{\\max}^2=P^2+Q^2+2PQ\\)</div><div>\\(\\displaystyle =(P+Q)^2\\)</div><div>\\(\\displaystyle R_{\\max}=P+Q\\)</div><div>\\(\\displaystyle =12+8\\)</div><div>\\(\\displaystyle =20\\,\\mathrm N\\)</div>",
      "solutionSteps": [
        "The maximum resultant occurs for forces in the same direction.",
        "\\(\\displaystyle \\cos 0^\\circ=1\\)",
        "\\(\\displaystyle R_{\\max}^2=P^2+Q^2+2PQ\\)",
        "\\(\\displaystyle =(P+Q)^2\\)",
        "\\(\\displaystyle R_{\\max}=P+Q\\)",
        "\\(\\displaystyle =12+8\\)",
        "\\(\\displaystyle =20\\,\\mathrm N\\)"
      ],
      "solutionSimulation": "boards/iit-foundation/grade9/ch5/ws1-vector-simulation.html?v=20261214.8&model=%7B%22v%22%3A%5B%5B12%2C0%2C0%5D%2C%5B8%2C0%2C0%5D%5D%2C%22mode%22%3A%22sum%22%2C%22angle%22%3A0%2C%22sweep%22%3Atrue%2C%22labels%22%3A%5B%22P%22%2C%22Q%22%5D%2C%22resultLabel%22%3A%22R%22%2C%22unit%22%3A%22N%22%7D",
      "vectorWorksheetLayout": true,
      "spatialSimulation": false,
      "solutionSummary": "Maximum resultant of 12 N and 8 N.",
      "flatDiagram": true
    }
  ]
};
