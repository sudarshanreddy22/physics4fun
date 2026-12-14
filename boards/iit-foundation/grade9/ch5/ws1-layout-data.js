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
      "explanation": "<div>The two magnitudes are equal. Square both sides.</div><div>\\(\\displaystyle\\begin{aligned}|\\vec P+\\vec Q|^2&amp;=|\\vec P-\\vec Q|^2\\\\[5pt]P^2+Q^2+2PQ\\cos\\theta&amp;=P^2+Q^2-2PQ\\cos\\theta\\end{aligned}\\)</div><div>Cancel the common squared terms and bring the cosine terms together.</div><div>\\(\\displaystyle\\begin{aligned}2PQ\\cos\\theta&amp;=-2PQ\\cos\\theta\\\\[5pt]4PQ\\cos\\theta&amp;=0\\\\[5pt]\\cos\\theta&amp;=\\frac{0}{4PQ}\\\\[5pt]&amp;=0\\\\[5pt]\\theta&amp;=90^\\circ\\end{aligned}\\)</div><div>The vectors are perpendicular.</div>",
      "solutionSteps": [
        "The two magnitudes are equal. Square both sides.",
        "\\(\\displaystyle\\begin{aligned}|\\vec P+\\vec Q|^2&amp;=|\\vec P-\\vec Q|^2\\\\[5pt]P^2+Q^2+2PQ\\cos\\theta&amp;=P^2+Q^2-2PQ\\cos\\theta\\end{aligned}\\)",
        "Cancel the common squared terms and bring the cosine terms together.",
        "\\(\\displaystyle\\begin{aligned}2PQ\\cos\\theta&amp;=-2PQ\\cos\\theta\\\\[5pt]4PQ\\cos\\theta&amp;=0\\\\[5pt]\\cos\\theta&amp;=\\frac{0}{4PQ}\\\\[5pt]&amp;=0\\\\[5pt]\\theta&amp;=90^\\circ\\end{aligned}\\)",
        "The vectors are perpendicular."
      ],
      "solutionSimulation": "boards/iit-foundation/grade9/ch5/ws1-vector-simulation.html?v=20261214.5&model=%7B%22v%22%3A%5B%5B4%2C0%2C0%5D%2C%5B0%2C3%2C0%5D%5D%2C%22mode%22%3A%22both%22%2C%22angle%22%3A90%2C%22labels%22%3A%5B%22P%22%2C%22Q%22%5D%2C%22resultLabel%22%3A%22R%22%7D",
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
      "explanation": "<div>For two forces P and Q with angle θ between them, use the parallelogram law.</div><div>\\(R^2=P^2+Q^2+2PQ\\cos\\theta\\)</div><div>The largest value of cosine is 1, which occurs when the angle is zero.</div><div>\\(\\displaystyle\\begin{aligned}R_{\\max}&amp;=\\sqrt{P^2+Q^2+2PQ(1)}\\\\[5pt]&amp;=\\sqrt{(P+Q)^2}\\\\[5pt]&amp;=P+Q\\end{aligned}\\)</div><div>Thus a resultant cannot exceed the sum of the two magnitudes.</div>",
      "solutionSteps": [
        "For two forces P and Q with angle θ between them, use the parallelogram law.",
        "\\(R^2=P^2+Q^2+2PQ\\cos\\theta\\)",
        "The largest value of cosine is 1, which occurs when the angle is zero.",
        "\\(\\displaystyle\\begin{aligned}R_{\\max}&amp;=\\sqrt{P^2+Q^2+2PQ(1)}\\\\[5pt]&amp;=\\sqrt{(P+Q)^2}\\\\[5pt]&amp;=P+Q\\end{aligned}\\)",
        "Thus a resultant cannot exceed the sum of the two magnitudes."
      ],
      "solutionSimulation": "boards/iit-foundation/grade9/ch5/ws1-vector-simulation.html?v=20261214.5&model=%7B%22v%22%3A%5B%5B4%2C0%2C0%5D%2C%5B3%2C0%2C0%5D%5D%2C%22mode%22%3A%22sum%22%2C%22angle%22%3A0%2C%22sweep%22%3Atrue%2C%22labels%22%3A%5B%22P%22%2C%22Q%22%5D%2C%22resultLabel%22%3A%22R%22%7D",
      "vectorWorksheetLayout": true,
      "spatialSimulation": false,
      "solutionSummary": "Upper limit of the resultant of two forces."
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
      "explanation": "<div>Draw the two vectors and the resultant from the same origin. Their parallelogram forms a triangle with sides P, Q and R.</div><div>In that triangle, the greater side is opposite the greater angle.</div><div>\\(P&gt;Q\\implies\\theta_2&gt;\\theta_1\\)</div><div>The resultant is closer to the larger vector.</div>",
      "solutionSteps": [
        "Draw the two vectors and the resultant from the same origin. Their parallelogram forms a triangle with sides P, Q and R.",
        "In that triangle, the greater side is opposite the greater angle.",
        "\\(P&gt;Q\\implies\\theta_2&gt;\\theta_1\\)",
        "The resultant is closer to the larger vector."
      ],
      "solutionSimulation": "boards/iit-foundation/grade9/ch5/ws1-vector-simulation.html?v=20261214.5&model=%7B%22v%22%3A%5B%5B5%2C0%2C0%5D%2C%5B1.5000000000000004%2C2.598076211353316%2C0%5D%5D%2C%22mode%22%3A%22sum%22%2C%22angle%22%3A60%2C%22labels%22%3A%5B%22P%22%2C%22Q%22%5D%2C%22resultLabel%22%3A%22R%22%2C%22resultAngles%22%3Atrue%7D",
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
      "explanation": "<div>The parallelogram law gives</div><div>\\(R^2=P^2+Q^2+2PQ\\cos\\theta\\)</div><div>P and Q are magnitudes, so their product is positive. The resultant is largest when the cosine is largest.</div><div>\\(\\displaystyle\\begin{aligned}\\cos\\theta&amp;=1\\\\[5pt]\\theta&amp;=0^\\circ\\\\[5pt]R_{\\max}&amp;=\\sqrt{P^2+Q^2+2PQ}\\\\[5pt]&amp;=\\sqrt{(P+Q)^2}\\\\[5pt]&amp;=P+Q\\end{aligned}\\)</div><div>The two vectors must be parallel and point in the same direction.</div>",
      "solutionSteps": [
        "The parallelogram law gives",
        "\\(R^2=P^2+Q^2+2PQ\\cos\\theta\\)",
        "P and Q are magnitudes, so their product is positive. The resultant is largest when the cosine is largest.",
        "\\(\\displaystyle\\begin{aligned}\\cos\\theta&amp;=1\\\\[5pt]\\theta&amp;=0^\\circ\\\\[5pt]R_{\\max}&amp;=\\sqrt{P^2+Q^2+2PQ}\\\\[5pt]&amp;=\\sqrt{(P+Q)^2}\\\\[5pt]&amp;=P+Q\\end{aligned}\\)",
        "The two vectors must be parallel and point in the same direction."
      ],
      "solutionSimulation": "boards/iit-foundation/grade9/ch5/ws1-vector-simulation.html?v=20261214.5&model=%7B%22v%22%3A%5B%5B4%2C0%2C0%5D%2C%5B3%2C0%2C0%5D%5D%2C%22mode%22%3A%22sum%22%2C%22angle%22%3A0%2C%22labels%22%3A%5B%22P%22%2C%22Q%22%5D%2C%22resultLabel%22%3A%22R%22%7D",
      "vectorWorksheetLayout": true,
      "spatialSimulation": false,
      "solutionSummary": "Condition for maximum vector sum."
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
      "explanation": "<div>Subtraction is addition of the negative vector.</div><div>\\(\\vec A-\\vec B=\\vec A+(-\\vec B)\\)</div><div>Changing the order reverses the difference.</div><div>\\(\\vec B-\\vec A=-(\\vec A-\\vec B)\\)</div><div>So it is not commutative. Grouping also changes the result.</div><div>\\(\\displaystyle\\begin{aligned}(\\vec A-\\vec B)-\\vec C&amp;=\\vec A-\\vec B-\\vec C\\\\[5pt]\\vec A-(\\vec B-\\vec C)&amp;=\\vec A-\\vec B+\\vec C\\end{aligned}\\)</div><div>Thus subtraction is not generally associative either. Distributivity requires a separate multiplication operation.</div>",
      "solutionSteps": [
        "Subtraction is addition of the negative vector.",
        "\\(\\vec A-\\vec B=\\vec A+(-\\vec B)\\)",
        "Changing the order reverses the difference.",
        "\\(\\vec B-\\vec A=-(\\vec A-\\vec B)\\)",
        "So it is not commutative. Grouping also changes the result.",
        "\\(\\displaystyle\\begin{aligned}(\\vec A-\\vec B)-\\vec C&amp;=\\vec A-\\vec B-\\vec C\\\\[5pt]\\vec A-(\\vec B-\\vec C)&amp;=\\vec A-\\vec B+\\vec C\\end{aligned}\\)",
        "Thus subtraction is not generally associative either. Distributivity requires a separate multiplication operation."
      ],
      "solutionSimulation": "boards/iit-foundation/grade9/ch5/ws1-vector-simulation.html?v=20261214.5&model=%7B%22v%22%3A%5B%5B4%2C0%2C0%5D%2C%5B1.5000000000000004%2C2.598076211353316%2C0%5D%5D%2C%22mode%22%3A%22difference%22%2C%22angle%22%3A60%2C%22labels%22%3A%5B%22P%22%2C%22Q%22%5D%2C%22resultLabel%22%3A%22R%22%7D",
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
      "explanation": "<div>Take three vectors A, B and C. In head-to-tail addition, grouping does not change the starting and ending points.</div><div>\\(\\displaystyle\\begin{aligned}(\\vec A+\\vec B)+\\vec C&amp;=\\vec A+\\vec B+\\vec C\\\\[5pt]\\vec A+(\\vec B+\\vec C)&amp;=\\vec A+\\vec B+\\vec C\\end{aligned}\\)</div><div>The resultant is the same in both groupings, even when the vectors are not coplanar.</div>",
      "solutionSteps": [
        "Take three vectors A, B and C. In head-to-tail addition, grouping does not change the starting and ending points.",
        "\\(\\displaystyle\\begin{aligned}(\\vec A+\\vec B)+\\vec C&amp;=\\vec A+\\vec B+\\vec C\\\\[5pt]\\vec A+(\\vec B+\\vec C)&amp;=\\vec A+\\vec B+\\vec C\\end{aligned}\\)",
        "The resultant is the same in both groupings, even when the vectors are not coplanar."
      ],
      "solutionSimulation": "boards/iit-foundation/grade9/ch5/ws1-vector-simulation.html?v=20261214.5&model=%7B%22mode%22%3A%22polygon%22%2C%22v%22%3A%5B%5B4%2C0%2C0%5D%2C%5B0%2C3%2C0%5D%2C%5B-2%2C1%2C0%5D%5D%2C%22spatialExample%22%3A%5B%5B4%2C0%2C0%5D%2C%5B0%2C3%2C0%5D%2C%5B-2%2C1%2C2%5D%5D%2C%22allow3d%22%3Atrue%2C%22labels%22%3A%5B%22A%22%2C%22B%22%2C%22C%22%5D%2C%22resultLabel%22%3A%22R%22%7D",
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
      "explanation": "<div>Start with the equality in the first statement.</div><div>\\(\\displaystyle\\begin{aligned}\\vec P+\\vec Q&amp;=\\vec P-\\vec Q\\\\[5pt]\\cancel{\\vec P}+\\vec Q&amp;=\\cancel{\\vec P}-\\vec Q\\\\[5pt]\\vec Q&amp;=-\\vec Q\\\\[5pt]\\vec Q+\\vec Q&amp;=\\vec0\\\\[5pt]2\\vec Q&amp;=\\vec0\\\\[5pt]\\vec Q&amp;=\\frac{\\vec0}{2}\\\\[5pt]&amp;=\\vec0\\end{aligned}\\)</div><div>So Q is a null vector. The second statement alone does not specify an angle without specifying P.</div>",
      "solutionSteps": [
        "Start with the equality in the first statement.",
        "\\(\\displaystyle\\begin{aligned}\\vec P+\\vec Q&amp;=\\vec P-\\vec Q\\\\[5pt]\\cancel{\\vec P}+\\vec Q&amp;=\\cancel{\\vec P}-\\vec Q\\\\[5pt]\\vec Q&amp;=-\\vec Q\\\\[5pt]\\vec Q+\\vec Q&amp;=\\vec0\\\\[5pt]2\\vec Q&amp;=\\vec0\\\\[5pt]\\vec Q&amp;=\\frac{\\vec0}{2}\\\\[5pt]&amp;=\\vec0\\end{aligned}\\)",
        "So Q is a null vector. The second statement alone does not specify an angle without specifying P."
      ],
      "solutionSimulation": "boards/iit-foundation/grade9/ch5/ws1-vector-simulation.html?v=20261214.5&model=%7B%22v%22%3A%5B%5B4%2C0%2C0%5D%2C%5B0%2C0%2C0%5D%5D%2C%22mode%22%3A%22both%22%2C%22angle%22%3A0%2C%22labels%22%3A%5B%22P%22%2C%22Q%22%5D%2C%22resultLabel%22%3A%22R%22%7D",
      "vectorWorksheetLayout": true,
      "spatialSimulation": false,
      "solutionSummary": "Test the statements about vector sum and difference."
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
      "explanation": "<div>The difference of two vectors is the sum of the first and the negative of the second.</div><div>\\(\\displaystyle\\begin{aligned}|\\vec P-\\vec Q|&amp;=\\sqrt{P^2+Q^2-2PQ\\cos\\theta}\\end{aligned}\\)</div><div>For the largest magnitude, take θ = 180° so cos θ = −1.</div><div>\\(\\displaystyle\\begin{aligned}|\\vec P-\\vec Q|_{\\max}&amp;=\\sqrt{P^2+Q^2-2PQ(-1)}\\\\[5pt]&amp;=\\sqrt{P^2+Q^2+2PQ}\\\\[5pt]&amp;=\\sqrt{(P+Q)^2}\\\\[5pt]&amp;=P+Q\\end{aligned}\\)</div>",
      "solutionSteps": [
        "The difference of two vectors is the sum of the first and the negative of the second.",
        "\\(\\displaystyle\\begin{aligned}|\\vec P-\\vec Q|&amp;=\\sqrt{P^2+Q^2-2PQ\\cos\\theta}\\end{aligned}\\)",
        "For the largest magnitude, take θ = 180° so cos θ = −1.",
        "\\(\\displaystyle\\begin{aligned}|\\vec P-\\vec Q|_{\\max}&amp;=\\sqrt{P^2+Q^2-2PQ(-1)}\\\\[5pt]&amp;=\\sqrt{P^2+Q^2+2PQ}\\\\[5pt]&amp;=\\sqrt{(P+Q)^2}\\\\[5pt]&amp;=P+Q\\end{aligned}\\)"
      ],
      "solutionSimulation": "boards/iit-foundation/grade9/ch5/ws1-vector-simulation.html?v=20261214.5&model=%7B%22v%22%3A%5B%5B4%2C0%2C0%5D%2C%5B-3%2C0%2C0%5D%5D%2C%22mode%22%3A%22difference%22%2C%22angle%22%3A180%2C%22labels%22%3A%5B%22P%22%2C%22Q%22%5D%2C%22resultLabel%22%3A%22R%22%7D",
      "vectorWorksheetLayout": true,
      "spatialSimulation": false,
      "solutionSummary": "Maximum magnitude of a vector difference."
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
      "explanation": "<div>The angle is 120°, so the cosine is −1/2. Apply the sum formula.</div><div>\\(\\displaystyle\\begin{aligned}C^2&amp;=A^2+B^2+2AB\\cos120^\\circ\\\\[5pt]&amp;=A^2+B^2+\\cancel2 AB\\left(-\\frac1{\\cancel2}\\right)\\\\[5pt]&amp;=A^2+B^2-AB\\end{aligned}\\)</div><div>Apply the difference formula.</div><div>\\(\\displaystyle\\begin{aligned}|\\vec A-\\vec B|^2&amp;=A^2+B^2-2AB\\cos120^\\circ\\\\[5pt]&amp;=A^2+B^2-\\cancel2 AB\\left(-\\frac1{\\cancel2}\\right)\\\\[5pt]&amp;=A^2+B^2+AB\\end{aligned}\\)</div><div>Subtract the first squared magnitude from the second.</div><div>\\(\\displaystyle\\begin{aligned}|\\vec A-\\vec B|^2-C^2&amp;=AB+AB\\\\[5pt]&amp;=2AB&gt;0\\end{aligned}\\)</div><div>\\(C&lt;|\\vec A-\\vec B|\\)</div>",
      "solutionSteps": [
        "The angle is 120°, so the cosine is −1/2. Apply the sum formula.",
        "\\(\\displaystyle\\begin{aligned}C^2&amp;=A^2+B^2+2AB\\cos120^\\circ\\\\[5pt]&amp;=A^2+B^2+\\cancel2 AB\\left(-\\frac1{\\cancel2}\\right)\\\\[5pt]&amp;=A^2+B^2-AB\\end{aligned}\\)",
        "Apply the difference formula.",
        "\\(\\displaystyle\\begin{aligned}|\\vec A-\\vec B|^2&amp;=A^2+B^2-2AB\\cos120^\\circ\\\\[5pt]&amp;=A^2+B^2-\\cancel2 AB\\left(-\\frac1{\\cancel2}\\right)\\\\[5pt]&amp;=A^2+B^2+AB\\end{aligned}\\)",
        "Subtract the first squared magnitude from the second.",
        "\\(\\displaystyle\\begin{aligned}|\\vec A-\\vec B|^2-C^2&amp;=AB+AB\\\\[5pt]&amp;=2AB&gt;0\\end{aligned}\\)",
        "\\(C&lt;|\\vec A-\\vec B|\\)"
      ],
      "solutionSimulation": "boards/iit-foundation/grade9/ch5/ws1-vector-simulation.html?v=20261214.5&model=%7B%22v%22%3A%5B%5B4%2C0%2C0%5D%2C%5B-1.4999999999999993%2C2.598076211353316%2C0%5D%5D%2C%22mode%22%3A%22both%22%2C%22angle%22%3A120%2C%22labels%22%3A%5B%22A%22%2C%22B%22%5D%2C%22resultLabel%22%3A%22C%22%7D",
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
      "explanation": "<div>The resultant is largest when the vectors are parallel and smallest when they are opposite.</div><div>\\(\\displaystyle\\begin{aligned}R_{\\max}&amp;=P+Q\\\\[5pt]R_{\\min}&amp;=|P-Q|\\end{aligned}\\)</div><div>For example, if P = 4 and Q = 3 in opposite directions:</div><div>\\(\\displaystyle\\begin{aligned}R&amp;=|4-3|\\\\[5pt]&amp;=1\\end{aligned}\\)</div><div>The resultant can be smaller than either original magnitude.</div>",
      "solutionSteps": [
        "The resultant is largest when the vectors are parallel and smallest when they are opposite.",
        "\\(\\displaystyle\\begin{aligned}R_{\\max}&amp;=P+Q\\\\[5pt]R_{\\min}&amp;=|P-Q|\\end{aligned}\\)",
        "For example, if P = 4 and Q = 3 in opposite directions:",
        "\\(\\displaystyle\\begin{aligned}R&amp;=|4-3|\\\\[5pt]&amp;=1\\end{aligned}\\)",
        "The resultant can be smaller than either original magnitude."
      ],
      "solutionSimulation": "boards/iit-foundation/grade9/ch5/ws1-vector-simulation.html?v=20261214.5&model=%7B%22v%22%3A%5B%5B4%2C0%2C0%5D%2C%5B-3%2C0%2C0%5D%5D%2C%22mode%22%3A%22sum%22%2C%22angle%22%3A180%2C%22labels%22%3A%5B%22P%22%2C%22Q%22%5D%2C%22resultLabel%22%3A%22R%22%7D",
      "vectorWorksheetLayout": true,
      "spatialSimulation": false,
      "solutionSummary": "Bounds on the magnitude of a vector resultant."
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
      "explanation": "<div>The maximum resultant occurs when the forces act in the same direction. The minimum occurs when they act in opposite directions.</div><div>\\(\\displaystyle\\begin{aligned}R_{\\max}&amp;=P+Q\\\\[5pt]&amp;=10+6\\\\[5pt]&amp;=16\\,\\mathrm N\\\\[5pt]R_{\\min}&amp;=|P-Q|\\\\[5pt]&amp;=|10-6|\\\\[5pt]&amp;=4\\,\\mathrm N\\end{aligned}\\)</div><div>\\(4\\,\\mathrm N\\le R\\le16\\,\\mathrm N\\)</div><div>2 N is below the minimum, so it is impossible.</div>",
      "solutionSteps": [
        "The maximum resultant occurs when the forces act in the same direction. The minimum occurs when they act in opposite directions.",
        "\\(\\displaystyle\\begin{aligned}R_{\\max}&amp;=P+Q\\\\[5pt]&amp;=10+6\\\\[5pt]&amp;=16\\,\\mathrm N\\\\[5pt]R_{\\min}&amp;=|P-Q|\\\\[5pt]&amp;=|10-6|\\\\[5pt]&amp;=4\\,\\mathrm N\\end{aligned}\\)",
        "\\(4\\,\\mathrm N\\le R\\le16\\,\\mathrm N\\)",
        "2 N is below the minimum, so it is impossible."
      ],
      "solutionSimulation": "boards/iit-foundation/grade9/ch5/ws1-vector-simulation.html?v=20261214.5&model=%7B%22v%22%3A%5B%5B10%2C0%2C0%5D%2C%5B-6%2C0%2C0%5D%5D%2C%22mode%22%3A%22sum%22%2C%22angle%22%3A180%2C%22sweep%22%3Atrue%2C%22labels%22%3A%5B%22P%22%2C%22Q%22%5D%2C%22resultLabel%22%3A%22R%22%2C%22unit%22%3A%22N%22%7D",
      "vectorWorksheetLayout": true,
      "spatialSimulation": false,
      "solutionSummary": "Possible resultants of forces 10 N and 6 N."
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
      "explanation": "<div>Write the two vectors and add the corresponding components separately.</div><div>\\(\\displaystyle\\begin{aligned}\\vec P+\\vec Q&amp;=(4\\hat i+2\\hat j+6\\hat k)\\\\[5pt]&amp;\\quad+(\\hat i+3\\hat j-3\\hat k)\\\\[5pt]&amp;=(4+1)\\hat i+(2+3)\\hat j\\\\[5pt]&amp;\\quad+(6-3)\\hat k\\\\[5pt]&amp;=5\\hat i+5\\hat j+3\\hat k\\end{aligned}\\)</div><div>The x-components, y-components and z-components are 5, 5 and 3 respectively.</div>",
      "solutionSteps": [
        "Write the two vectors and add the corresponding components separately.",
        "\\(\\displaystyle\\begin{aligned}\\vec P+\\vec Q&amp;=(4\\hat i+2\\hat j+6\\hat k)\\\\[5pt]&amp;\\quad+(\\hat i+3\\hat j-3\\hat k)\\\\[5pt]&amp;=(4+1)\\hat i+(2+3)\\hat j\\\\[5pt]&amp;\\quad+(6-3)\\hat k\\\\[5pt]&amp;=5\\hat i+5\\hat j+3\\hat k\\end{aligned}\\)",
        "The x-components, y-components and z-components are 5, 5 and 3 respectively."
      ],
      "solutionSimulation": "boards/iit-foundation/grade9/ch5/ws1-vector-simulation.html?v=20261214.5&model=%7B%22mode%22%3A%22sum%22%2C%22v%22%3A%5B%5B4%2C2%2C6%5D%2C%5B1%2C3%2C-3%5D%5D%2C%22allow3d%22%3Atrue%2C%22labels%22%3A%5B%22P%22%2C%22Q%22%5D%2C%22resultLabel%22%3A%22R%22%7D",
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
      "explanation": "<div>Let the larger and smaller force magnitudes be \\(P,Q\\).</div><div>\\(\\displaystyle\\begin{aligned}R_{\\max}&amp;=P+Q\\\\[5pt]R_{\\min}&amp;=P-Q\\end{aligned}\\)</div><div>Substitute the given ratio and cross-multiply.</div><div>\\(\\displaystyle\\begin{aligned}\\frac{P+Q}{P-Q}&amp;=\\frac{4}{3}\\\\[5pt]3(P+Q)&amp;=4(P-Q)\\\\[5pt]3P+3Q&amp;=4P-4Q\\\\[5pt]3Q+4Q&amp;=4P-3P\\\\[5pt]7Q&amp;=1P\\\\[5pt]\\frac{P}{Q}&amp;=\\frac{7}{1}\\\\[5pt]P:Q&amp;=7:1\\end{aligned}\\)</div>",
      "solutionSteps": [
        "Let the larger and smaller force magnitudes be \\(P,Q\\).",
        "\\(\\displaystyle\\begin{aligned}R_{\\max}&amp;=P+Q\\\\[5pt]R_{\\min}&amp;=P-Q\\end{aligned}\\)",
        "Substitute the given ratio and cross-multiply.",
        "\\(\\displaystyle\\begin{aligned}\\frac{P+Q}{P-Q}&amp;=\\frac{4}{3}\\\\[5pt]3(P+Q)&amp;=4(P-Q)\\\\[5pt]3P+3Q&amp;=4P-4Q\\\\[5pt]3Q+4Q&amp;=4P-3P\\\\[5pt]7Q&amp;=1P\\\\[5pt]\\frac{P}{Q}&amp;=\\frac{7}{1}\\\\[5pt]P:Q&amp;=7:1\\end{aligned}\\)"
      ],
      "solutionSimulation": "boards/iit-foundation/grade9/ch5/ws1-vector-simulation.html?v=20261214.5&model=%7B%22v%22%3A%5B%5B7%2C0%2C0%5D%2C%5B1%2C0%2C0%5D%5D%2C%22mode%22%3A%22sum%22%2C%22angle%22%3A0%2C%22sweep%22%3Atrue%2C%22labels%22%3A%5B%22P%22%2C%22Q%22%5D%2C%22resultLabel%22%3A%22R%22%7D",
      "vectorWorksheetLayout": true,
      "spatialSimulation": false,
      "solutionSummary": "Force ratio when maximum : minimum resultant is 4 : 3."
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
      "explanation": "<div>Let the angle be θ. Substitute the magnitudes and resultant into the parallelogram formula.</div><div>\\(R^2=P^2+Q^2+2PQ\\cos\\theta\\)</div><div>\\(\\displaystyle\\begin{aligned}(\\sqrt{10}P)^2&amp;=(2P)^2+(\\sqrt2P)^2\\\\[5pt]&amp;\\quad+2(2P)(\\sqrt2P)\\cos\\theta\\\\[5pt]10P^2&amp;=4P^2+2P^2+4\\sqrt2P^2\\cos\\theta\\\\[5pt]&amp;=6P^2+4\\sqrt2P^2\\cos\\theta\\\\[5pt]4\\sqrt2P^2\\cos\\theta&amp;=10P^2-6P^2\\\\[5pt]&amp;=4P^2\\\\[5pt]\\cos\\theta&amp;=\\frac{\\cancel{4P^2}}{\\sqrt2\\cancel{4P^2}}\\\\[5pt]&amp;=\\frac1{\\sqrt2}\\\\[5pt]\\theta&amp;=45^\\circ\\end{aligned}\\)</div>",
      "solutionSteps": [
        "Let the angle be θ. Substitute the magnitudes and resultant into the parallelogram formula.",
        "\\(R^2=P^2+Q^2+2PQ\\cos\\theta\\)",
        "\\(\\displaystyle\\begin{aligned}(\\sqrt{10}P)^2&amp;=(2P)^2+(\\sqrt2P)^2\\\\[5pt]&amp;\\quad+2(2P)(\\sqrt2P)\\cos\\theta\\\\[5pt]10P^2&amp;=4P^2+2P^2+4\\sqrt2P^2\\cos\\theta\\\\[5pt]&amp;=6P^2+4\\sqrt2P^2\\cos\\theta\\\\[5pt]4\\sqrt2P^2\\cos\\theta&amp;=10P^2-6P^2\\\\[5pt]&amp;=4P^2\\\\[5pt]\\cos\\theta&amp;=\\frac{\\cancel{4P^2}}{\\sqrt2\\cancel{4P^2}}\\\\[5pt]&amp;=\\frac1{\\sqrt2}\\\\[5pt]\\theta&amp;=45^\\circ\\end{aligned}\\)"
      ],
      "solutionSimulation": "boards/iit-foundation/grade9/ch5/ws1-vector-simulation.html?v=20261214.5&model=%7B%22v%22%3A%5B%5B2%2C0%2C0%5D%2C%5B1.0000000000000002%2C1%2C0%5D%5D%2C%22mode%22%3A%22sum%22%2C%22angle%22%3A45%2C%22labels%22%3A%5B%22P%22%2C%22Q%22%5D%2C%22resultLabel%22%3A%22R%22%2C%22unit%22%3A%22P%22%7D",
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
      "explanation": "<div>For equal forces the resultant lies along the angle bisector.</div><div>\\(\\displaystyle\\begin{aligned}R&amp;=2P\\cos\\frac{\\theta}{2}\\\\[5pt]&amp;=2P\\cos\\frac{120^\\circ}{2}\\\\[5pt]&amp;=2P\\cos60^\\circ\\\\[5pt]&amp;=\\cancel2P\\times\\frac1{\\cancel2}\\\\[5pt]&amp;=P\\end{aligned}\\)</div><div>Since P = Q and R = P, all three magnitudes are equal.</div>",
      "solutionSteps": [
        "For equal forces the resultant lies along the angle bisector.",
        "\\(\\displaystyle\\begin{aligned}R&amp;=2P\\cos\\frac{\\theta}{2}\\\\[5pt]&amp;=2P\\cos\\frac{120^\\circ}{2}\\\\[5pt]&amp;=2P\\cos60^\\circ\\\\[5pt]&amp;=\\cancel2P\\times\\frac1{\\cancel2}\\\\[5pt]&amp;=P\\end{aligned}\\)",
        "Since P = Q and R = P, all three magnitudes are equal."
      ],
      "solutionSimulation": "boards/iit-foundation/grade9/ch5/ws1-vector-simulation.html?v=20261214.5&model=%7B%22v%22%3A%5B%5B4%2C0%2C0%5D%2C%5B-1.9999999999999991%2C3.464101615137755%2C0%5D%5D%2C%22mode%22%3A%22sum%22%2C%22angle%22%3A120%2C%22labels%22%3A%5B%22P%22%2C%22Q%22%5D%2C%22resultLabel%22%3A%22R%22%7D",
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
      "explanation": "<div>The angle between perpendicular vectors is 90°. Use the parallelogram law.</div><div>\\(\\displaystyle\\begin{aligned}R^2&amp;=P^2+Q^2+2PQ\\cos90^\\circ\\\\[5pt]&amp;=P^2+Q^2+2PQ(0)\\\\[5pt]&amp;=P^2+Q^2\\\\[5pt]R&amp;=\\sqrt{P^2+Q^2}\\end{aligned}\\)</div>",
      "solutionSteps": [
        "The angle between perpendicular vectors is 90°. Use the parallelogram law.",
        "\\(\\displaystyle\\begin{aligned}R^2&amp;=P^2+Q^2+2PQ\\cos90^\\circ\\\\[5pt]&amp;=P^2+Q^2+2PQ(0)\\\\[5pt]&amp;=P^2+Q^2\\\\[5pt]R&amp;=\\sqrt{P^2+Q^2}\\end{aligned}\\)"
      ],
      "solutionSimulation": "boards/iit-foundation/grade9/ch5/ws1-vector-simulation.html?v=20261214.5&model=%7B%22v%22%3A%5B%5B4%2C0%2C0%5D%2C%5B0%2C3%2C0%5D%5D%2C%22mode%22%3A%22sum%22%2C%22angle%22%3A90%2C%22labels%22%3A%5B%22P%22%2C%22Q%22%5D%2C%22resultLabel%22%3A%22R%22%7D",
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
      "explanation": "<div>Both vectors have magnitude P. Substitute Q = P in the resultant formula.</div><div>\\(\\displaystyle\\begin{aligned}R^2&amp;=P^2+P^2+2P^2\\cos\\theta\\\\[5pt]&amp;=2P^2(1+\\cos\\theta)\\end{aligned}\\)</div><div>Use the half-angle identity.</div><div>\\(1+\\cos\\theta=2\\cos^2\\frac\\theta2\\)</div><div>\\(\\displaystyle\\begin{aligned}R^2&amp;=2P^2\\left(2\\cos^2\\frac\\theta2\\right)\\\\[5pt]&amp;=4P^2\\cos^2\\frac\\theta2\\\\[5pt]R&amp;=2P\\cos\\frac\\theta2\\end{aligned}\\)</div>",
      "solutionSteps": [
        "Both vectors have magnitude P. Substitute Q = P in the resultant formula.",
        "\\(\\displaystyle\\begin{aligned}R^2&amp;=P^2+P^2+2P^2\\cos\\theta\\\\[5pt]&amp;=2P^2(1+\\cos\\theta)\\end{aligned}\\)",
        "Use the half-angle identity.",
        "\\(1+\\cos\\theta=2\\cos^2\\frac\\theta2\\)",
        "\\(\\displaystyle\\begin{aligned}R^2&amp;=2P^2\\left(2\\cos^2\\frac\\theta2\\right)\\\\[5pt]&amp;=4P^2\\cos^2\\frac\\theta2\\\\[5pt]R&amp;=2P\\cos\\frac\\theta2\\end{aligned}\\)"
      ],
      "solutionSimulation": "boards/iit-foundation/grade9/ch5/ws1-vector-simulation.html?v=20261214.5&model=%7B%22v%22%3A%5B%5B4%2C0%2C0%5D%2C%5B2.0000000000000004%2C3.4641016151377544%2C0%5D%5D%2C%22mode%22%3A%22sum%22%2C%22angle%22%3A60%2C%22sweep%22%3Atrue%2C%22labels%22%3A%5B%22P%E2%82%81%22%2C%22P%E2%82%82%22%5D%2C%22resultLabel%22%3A%22R%22%2C%22resultAngles%22%3Atrue%7D",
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
      "explanation": "<div>The maximum resultant occurs when the forces act in the same direction. The minimum occurs when they act in opposite directions.</div><div>\\(\\displaystyle\\begin{aligned}R_{\\max}&amp;=P+Q\\\\[5pt]&amp;=12+9\\\\[5pt]&amp;=21\\,\\mathrm N\\\\[5pt]R_{\\min}&amp;=|P-Q|\\\\[5pt]&amp;=|12-9|\\\\[5pt]&amp;=3\\,\\mathrm N\\end{aligned}\\)</div><div>Divide the maximum by the minimum.</div><div>\\(\\displaystyle\\begin{aligned}\\frac{R_{\\max}}{R_{\\min}}&amp;=\\frac{21}{3}\\\\[5pt]&amp;=\\frac{3\\times7}{3}\\\\[5pt]&amp;=7\\\\[5pt]R_{\\max}:R_{\\min}&amp;=7:1\\end{aligned}\\)</div>",
      "solutionSteps": [
        "The maximum resultant occurs when the forces act in the same direction. The minimum occurs when they act in opposite directions.",
        "\\(\\displaystyle\\begin{aligned}R_{\\max}&amp;=P+Q\\\\[5pt]&amp;=12+9\\\\[5pt]&amp;=21\\,\\mathrm N\\\\[5pt]R_{\\min}&amp;=|P-Q|\\\\[5pt]&amp;=|12-9|\\\\[5pt]&amp;=3\\,\\mathrm N\\end{aligned}\\)",
        "Divide the maximum by the minimum.",
        "\\(\\displaystyle\\begin{aligned}\\frac{R_{\\max}}{R_{\\min}}&amp;=\\frac{21}{3}\\\\[5pt]&amp;=\\frac{3\\times7}{3}\\\\[5pt]&amp;=7\\\\[5pt]R_{\\max}:R_{\\min}&amp;=7:1\\end{aligned}\\)"
      ],
      "solutionSimulation": "boards/iit-foundation/grade9/ch5/ws1-vector-simulation.html?v=20261214.5&model=%7B%22v%22%3A%5B%5B12%2C0%2C0%5D%2C%5B9%2C0%2C0%5D%5D%2C%22mode%22%3A%22sum%22%2C%22angle%22%3A0%2C%22sweep%22%3Atrue%2C%22labels%22%3A%5B%22P%22%2C%22Q%22%5D%2C%22resultLabel%22%3A%22R%22%2C%22unit%22%3A%22N%22%7D",
      "vectorWorksheetLayout": true,
      "spatialSimulation": false,
      "solutionSummary": "Maximum-to-minimum resultant ratio for 12 N and 9 N."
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
      "explanation": "<div>Find the angle between the force directions.</div><div>\\(\\displaystyle\\begin{aligned}\\theta&amp;=150^\\circ-30^\\circ\\\\[5pt]&amp;=120^\\circ\\end{aligned}\\)</div><div>Use the resultant magnitude formula.</div><div>\\(\\displaystyle\\begin{aligned}R^2&amp;=60^2+80^2+2(60)(80)\\cos120^\\circ\\\\[5pt]&amp;=3600+6400+\\cancel2(60)(80)\\left(-\\frac1{\\cancel2}\\right)\\\\[5pt]&amp;=3600+6400-4800\\\\[5pt]&amp;=10000-4800\\\\[5pt]&amp;=5200\\\\[5pt]R&amp;=\\sqrt{5200}\\\\[5pt]&amp;\\approx72.11\\,\\mathrm N\\end{aligned}\\)</div>",
      "solutionSteps": [
        "Find the angle between the force directions.",
        "\\(\\displaystyle\\begin{aligned}\\theta&amp;=150^\\circ-30^\\circ\\\\[5pt]&amp;=120^\\circ\\end{aligned}\\)",
        "Use the resultant magnitude formula.",
        "\\(\\displaystyle\\begin{aligned}R^2&amp;=60^2+80^2+2(60)(80)\\cos120^\\circ\\\\[5pt]&amp;=3600+6400+\\cancel2(60)(80)\\left(-\\frac1{\\cancel2}\\right)\\\\[5pt]&amp;=3600+6400-4800\\\\[5pt]&amp;=10000-4800\\\\[5pt]&amp;=5200\\\\[5pt]R&amp;=\\sqrt{5200}\\\\[5pt]&amp;\\approx72.11\\,\\mathrm N\\end{aligned}\\)"
      ],
      "solutionSimulation": "boards/iit-foundation/grade9/ch5/ws1-vector-simulation.html?v=20261214.5&model=%7B%22mode%22%3A%22sum%22%2C%22v%22%3A%5B%5B51.96152422706632%2C29.999999999999996%2C0%5D%2C%5B-69.2820323027551%2C39.99999999999999%2C0%5D%5D%2C%22angle%22%3A120%2C%22showComponents%22%3Atrue%2C%22labels%22%3A%5B%22F%E2%82%81%22%2C%22F%E2%82%82%22%5D%2C%22resultLabel%22%3A%22R%22%2C%22unit%22%3A%22N%22%2C%22showBearings%22%3Atrue%7D",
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
      "explanation": "<div>Let each force have magnitude F. Since the forces are perpendicular, use Pythagoras.</div><div>\\(\\displaystyle\\begin{aligned}R&amp;=\\sqrt{F^2+F^2}\\\\[5pt]&amp;=\\sqrt{2F^2}\\\\[5pt]&amp;=F\\sqrt2\\end{aligned}\\)</div><div>Substitute the given resultant and divide by the square root of 2.</div><div>\\(\\displaystyle\\begin{aligned}14.14&amp;=F\\sqrt2\\\\[5pt]F&amp;=\\frac{14.14}{\\sqrt2}\\\\[5pt]&amp;\\approx\\frac{14.14}{1.414}\\\\[5pt]&amp;\\approx10\\,\\mathrm N\\end{aligned}\\)</div>",
      "solutionSteps": [
        "Let each force have magnitude F. Since the forces are perpendicular, use Pythagoras.",
        "\\(\\displaystyle\\begin{aligned}R&amp;=\\sqrt{F^2+F^2}\\\\[5pt]&amp;=\\sqrt{2F^2}\\\\[5pt]&amp;=F\\sqrt2\\end{aligned}\\)",
        "Substitute the given resultant and divide by the square root of 2.",
        "\\(\\displaystyle\\begin{aligned}14.14&amp;=F\\sqrt2\\\\[5pt]F&amp;=\\frac{14.14}{\\sqrt2}\\\\[5pt]&amp;\\approx\\frac{14.14}{1.414}\\\\[5pt]&amp;\\approx10\\,\\mathrm N\\end{aligned}\\)"
      ],
      "solutionSimulation": "boards/iit-foundation/grade9/ch5/ws1-vector-simulation.html?v=20261214.5&model=%7B%22v%22%3A%5B%5B10%2C0%2C0%5D%2C%5B0%2C10%2C0%5D%5D%2C%22mode%22%3A%22sum%22%2C%22angle%22%3A90%2C%22labels%22%3A%5B%22F%E2%82%81%22%2C%22F%E2%82%82%22%5D%2C%22resultLabel%22%3A%22R%22%2C%22unit%22%3A%22N%22%7D",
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
      "explanation": "<div>Use the magnitude formula for the resultant.</div><div>\\(R^2=P^2+Q^2+2PQ\\cos\\theta\\)</div><div>Substitute the three magnitudes and simplify.</div><div>\\(\\displaystyle\\begin{aligned}25^2&amp;=7^2+24^2+2(7)(24)\\cos\\theta\\\\[5pt]625&amp;=49+576+336\\cos\\theta\\\\[5pt]336\\cos\\theta&amp;=625-625\\\\[5pt]&amp;=0\\\\[5pt]\\cos\\theta&amp;=\\frac0{336}\\\\[5pt]&amp;=0\\\\[5pt]\\theta&amp;=90^\\circ\\end{aligned}\\)</div>",
      "solutionSteps": [
        "Use the magnitude formula for the resultant.",
        "\\(R^2=P^2+Q^2+2PQ\\cos\\theta\\)",
        "Substitute the three magnitudes and simplify.",
        "\\(\\displaystyle\\begin{aligned}25^2&amp;=7^2+24^2+2(7)(24)\\cos\\theta\\\\[5pt]625&amp;=49+576+336\\cos\\theta\\\\[5pt]336\\cos\\theta&amp;=625-625\\\\[5pt]&amp;=0\\\\[5pt]\\cos\\theta&amp;=\\frac0{336}\\\\[5pt]&amp;=0\\\\[5pt]\\theta&amp;=90^\\circ\\end{aligned}\\)"
      ],
      "solutionSimulation": "boards/iit-foundation/grade9/ch5/ws1-vector-simulation.html?v=20261214.5&model=%7B%22v%22%3A%5B%5B7%2C0%2C0%5D%2C%5B0%2C24%2C0%5D%5D%2C%22mode%22%3A%22sum%22%2C%22angle%22%3A90%2C%22labels%22%3A%5B%22P%22%2C%22Q%22%5D%2C%22resultLabel%22%3A%22R%22%7D",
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
      "explanation": "<div>Choose the direction of u as the x-axis. The resultant is perpendicular to it, so the horizontal part is zero.</div><div>\\(\\displaystyle\\begin{aligned}u+v\\cos\\theta&amp;=0\\\\[5pt]\\cos\\theta&amp;=-\\frac uv&lt;0\\end{aligned}\\)</div><div>The perpendicular component of v equals the resultant.</div><div>\\(\\displaystyle\\begin{aligned}v\\sin\\theta&amp;=\\frac v2\\\\[5pt]\\sin\\theta&amp;=\\frac{\\cancel v}{2\\cancel v}\\\\[5pt]&amp;=\\frac12\\end{aligned}\\)</div><div>The possible angles are 30° and 150°. Cosine must be negative, so the angle is 150°.</div>",
      "solutionSteps": [
        "Choose the direction of u as the x-axis. The resultant is perpendicular to it, so the horizontal part is zero.",
        "\\(\\displaystyle\\begin{aligned}u+v\\cos\\theta&amp;=0\\\\[5pt]\\cos\\theta&amp;=-\\frac uv&lt;0\\end{aligned}\\)",
        "The perpendicular component of v equals the resultant.",
        "\\(\\displaystyle\\begin{aligned}v\\sin\\theta&amp;=\\frac v2\\\\[5pt]\\sin\\theta&amp;=\\frac{\\cancel v}{2\\cancel v}\\\\[5pt]&amp;=\\frac12\\end{aligned}\\)",
        "The possible angles are 30° and 150°. Cosine must be negative, so the angle is 150°."
      ],
      "solutionSimulation": "boards/iit-foundation/grade9/ch5/ws1-vector-simulation.html?v=20261214.5&model=%7B%22v%22%3A%5B%5B0.8660254037844386%2C0%2C0%5D%2C%5B-0.8660254037844387%2C0.49999999999999994%2C0%5D%5D%2C%22mode%22%3A%22sum%22%2C%22angle%22%3A150%2C%22showComponents%22%3Atrue%2C%22labels%22%3A%5B%22u%22%2C%22v%22%5D%2C%22resultLabel%22%3A%22R%22%7D",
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
      "explanation": "<div>The magnitude of the sum is equal to the difference of the magnitudes. Write the formula and square the given equality.</div><div>\\(\\displaystyle\\begin{aligned}A^2+B^2+2AB\\cos\\theta&amp;=(A-B)^2\\\\[5pt]&amp;=A^2+B^2-2AB\\end{aligned}\\)</div><div>Cancel the common squared terms.</div><div>\\(\\displaystyle\\begin{aligned}2AB\\cos\\theta&amp;=-2AB\\\\[5pt]\\cos\\theta&amp;=\\frac{-\\cancel{2AB}}{\\cancel{2AB}}\\\\[5pt]&amp;=-1\\\\[5pt]\\theta&amp;=180^\\circ\\end{aligned}\\)</div>",
      "solutionSteps": [
        "The magnitude of the sum is equal to the difference of the magnitudes. Write the formula and square the given equality.",
        "\\(\\displaystyle\\begin{aligned}A^2+B^2+2AB\\cos\\theta&amp;=(A-B)^2\\\\[5pt]&amp;=A^2+B^2-2AB\\end{aligned}\\)",
        "Cancel the common squared terms.",
        "\\(\\displaystyle\\begin{aligned}2AB\\cos\\theta&amp;=-2AB\\\\[5pt]\\cos\\theta&amp;=\\frac{-\\cancel{2AB}}{\\cancel{2AB}}\\\\[5pt]&amp;=-1\\\\[5pt]\\theta&amp;=180^\\circ\\end{aligned}\\)"
      ],
      "solutionSimulation": "boards/iit-foundation/grade9/ch5/ws1-vector-simulation.html?v=20261214.5&model=%7B%22v%22%3A%5B%5B4%2C0%2C0%5D%2C%5B-3%2C0%2C0%5D%5D%2C%22mode%22%3A%22sum%22%2C%22angle%22%3A180%2C%22labels%22%3A%5B%22P%22%2C%22Q%22%5D%2C%22resultLabel%22%3A%22R%22%7D",
      "vectorWorksheetLayout": true,
      "spatialSimulation": false,
      "solutionSummary": "Condition for the resultant to equal the difference of magnitudes."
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
      "explanation": "<div>Let P and Q be the greater and smaller forces. The maximum is their sum.</div><div>\\(\\displaystyle\\begin{aligned}P+Q&amp;=23\\\\[5pt]P^2+Q^2&amp;=17^2\\\\[5pt]&amp;=289\\end{aligned}\\)</div><div>Square the sum equation.</div><div>\\(\\displaystyle\\begin{aligned}(P+Q)^2&amp;=23^2\\\\[5pt]P^2+Q^2+2PQ&amp;=529\\\\[5pt]289+2PQ&amp;=529\\\\[5pt]2PQ&amp;=240\\\\[5pt]PQ&amp;=120\\end{aligned}\\)</div><div>Now calculate the difference.</div><div>\\(\\displaystyle\\begin{aligned}(P-Q)^2&amp;=P^2+Q^2-2PQ\\\\[5pt]&amp;=289-240\\\\[5pt]&amp;=49\\\\[5pt]P-Q&amp;=7\\end{aligned}\\)</div><div>Add the sum and difference equations.</div><div>\\(\\displaystyle\\begin{aligned}2P&amp;=23+7\\\\[5pt]&amp;=30\\\\[5pt]P&amp;=\\frac{30}2\\\\[5pt]&amp;=15\\,\\mathrm N\\end{aligned}\\)</div>",
      "solutionSteps": [
        "Let P and Q be the greater and smaller forces. The maximum is their sum.",
        "\\(\\displaystyle\\begin{aligned}P+Q&amp;=23\\\\[5pt]P^2+Q^2&amp;=17^2\\\\[5pt]&amp;=289\\end{aligned}\\)",
        "Square the sum equation.",
        "\\(\\displaystyle\\begin{aligned}(P+Q)^2&amp;=23^2\\\\[5pt]P^2+Q^2+2PQ&amp;=529\\\\[5pt]289+2PQ&amp;=529\\\\[5pt]2PQ&amp;=240\\\\[5pt]PQ&amp;=120\\end{aligned}\\)",
        "Now calculate the difference.",
        "\\(\\displaystyle\\begin{aligned}(P-Q)^2&amp;=P^2+Q^2-2PQ\\\\[5pt]&amp;=289-240\\\\[5pt]&amp;=49\\\\[5pt]P-Q&amp;=7\\end{aligned}\\)",
        "Add the sum and difference equations.",
        "\\(\\displaystyle\\begin{aligned}2P&amp;=23+7\\\\[5pt]&amp;=30\\\\[5pt]P&amp;=\\frac{30}2\\\\[5pt]&amp;=15\\,\\mathrm N\\end{aligned}\\)"
      ],
      "solutionSimulation": "boards/iit-foundation/grade9/ch5/ws1-vector-simulation.html?v=20261214.5&model=%7B%22v%22%3A%5B%5B15%2C0%2C0%5D%2C%5B0%2C8%2C0%5D%5D%2C%22mode%22%3A%22sum%22%2C%22angle%22%3A90%2C%22labels%22%3A%5B%22P%22%2C%22Q%22%5D%2C%22resultLabel%22%3A%22R%22%2C%22unit%22%3A%22N%22%7D",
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
      "explanation": "<div>Let P be the larger force and Q the smaller force.</div><div>\\(\\displaystyle\\begin{aligned}P+Q&amp;=10\\\\[5pt]P-Q&amp;=4\\end{aligned}\\)</div><div>Add the two equations; the Q terms cancel.</div><div>\\(\\displaystyle\\begin{aligned}P+\\cancel Q+P-\\cancel Q&amp;=10+4\\\\[5pt]2P&amp;=14\\\\[5pt]P&amp;=\\frac{14}2\\\\[5pt]&amp;=7\\,\\mathrm N\\end{aligned}\\)</div><div>Substitute P into the first equation.</div><div>\\(\\displaystyle\\begin{aligned}7+Q&amp;=10\\\\[5pt]Q&amp;=10-7\\\\[5pt]&amp;=3\\,\\mathrm N\\end{aligned}\\)</div>",
      "solutionSteps": [
        "Let P be the larger force and Q the smaller force.",
        "\\(\\displaystyle\\begin{aligned}P+Q&amp;=10\\\\[5pt]P-Q&amp;=4\\end{aligned}\\)",
        "Add the two equations; the Q terms cancel.",
        "\\(\\displaystyle\\begin{aligned}P+\\cancel Q+P-\\cancel Q&amp;=10+4\\\\[5pt]2P&amp;=14\\\\[5pt]P&amp;=\\frac{14}2\\\\[5pt]&amp;=7\\,\\mathrm N\\end{aligned}\\)",
        "Substitute P into the first equation.",
        "\\(\\displaystyle\\begin{aligned}7+Q&amp;=10\\\\[5pt]Q&amp;=10-7\\\\[5pt]&amp;=3\\,\\mathrm N\\end{aligned}\\)"
      ],
      "solutionSimulation": "boards/iit-foundation/grade9/ch5/ws1-vector-simulation.html?v=20261214.5&model=%7B%22v%22%3A%5B%5B7%2C0%2C0%5D%2C%5B3%2C0%2C0%5D%5D%2C%22mode%22%3A%22sum%22%2C%22angle%22%3A0%2C%22sweep%22%3Atrue%2C%22labels%22%3A%5B%22P%22%2C%22Q%22%5D%2C%22resultLabel%22%3A%22R%22%2C%22unit%22%3A%22N%22%7D",
      "vectorWorksheetLayout": true,
      "spatialSimulation": false,
      "solutionSummary": "Larger force from maximum 10 N and minimum 4 N."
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
      "explanation": "<div>Since the sum and difference are perpendicular, their dot product is zero.</div><div>\\((\\vec A+\\vec B)\\cdot(\\vec A-\\vec B)=0\\)</div><div>Expand the dot product.</div><div>\\(\\displaystyle\\begin{aligned}A^2-\\cancel{\\vec A\\cdot\\vec B}+\\cancel{\\vec B\\cdot\\vec A}-B^2&amp;=0\\\\[5pt]A^2-B^2&amp;=0\\\\[5pt]A^2&amp;=B^2\\\\[5pt]A&amp;=B\\end{aligned}\\)</div><div>Magnitudes are equal; the directions need not be the same.</div>",
      "solutionSteps": [
        "Since the sum and difference are perpendicular, their dot product is zero.",
        "\\((\\vec A+\\vec B)\\cdot(\\vec A-\\vec B)=0\\)",
        "Expand the dot product.",
        "\\(\\displaystyle\\begin{aligned}A^2-\\cancel{\\vec A\\cdot\\vec B}+\\cancel{\\vec B\\cdot\\vec A}-B^2&amp;=0\\\\[5pt]A^2-B^2&amp;=0\\\\[5pt]A^2&amp;=B^2\\\\[5pt]A&amp;=B\\end{aligned}\\)",
        "Magnitudes are equal; the directions need not be the same."
      ],
      "solutionSimulation": "boards/iit-foundation/grade9/ch5/ws1-vector-simulation.html?v=20261214.5&model=%7B%22v%22%3A%5B%5B4%2C0%2C0%5D%2C%5B2.0000000000000004%2C3.4641016151377544%2C0%5D%5D%2C%22mode%22%3A%22both%22%2C%22angle%22%3A60%2C%22labels%22%3A%5B%22P%22%2C%22Q%22%5D%2C%22resultLabel%22%3A%22R%22%7D",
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
      "explanation": "<div>Each vector and their sum has magnitude 1. Use the sum-and-difference identity.</div><div>\\(|\\vec A+\\vec B|^2+|\\vec A-\\vec B|^2=2(A^2+B^2)\\)</div><div>\\(\\displaystyle\\begin{aligned}1^2+|\\vec A-\\vec B|^2&amp;=2(1^2+1^2)\\\\[5pt]1+|\\vec A-\\vec B|^2&amp;=2(2)\\\\[5pt]&amp;=4\\\\[5pt]|\\vec A-\\vec B|^2&amp;=4-1\\\\[5pt]&amp;=3\\\\[5pt]|\\vec A-\\vec B|&amp;=\\sqrt3\\end{aligned}\\)</div>",
      "solutionSteps": [
        "Each vector and their sum has magnitude 1. Use the sum-and-difference identity.",
        "\\(|\\vec A+\\vec B|^2+|\\vec A-\\vec B|^2=2(A^2+B^2)\\)",
        "\\(\\displaystyle\\begin{aligned}1^2+|\\vec A-\\vec B|^2&amp;=2(1^2+1^2)\\\\[5pt]1+|\\vec A-\\vec B|^2&amp;=2(2)\\\\[5pt]&amp;=4\\\\[5pt]|\\vec A-\\vec B|^2&amp;=4-1\\\\[5pt]&amp;=3\\\\[5pt]|\\vec A-\\vec B|&amp;=\\sqrt3\\end{aligned}\\)"
      ],
      "solutionSimulation": "boards/iit-foundation/grade9/ch5/ws1-vector-simulation.html?v=20261214.5&model=%7B%22v%22%3A%5B%5B1%2C0%2C0%5D%2C%5B-0.4999999999999998%2C0.8660254037844387%2C0%5D%5D%2C%22mode%22%3A%22both%22%2C%22angle%22%3A120%2C%22labels%22%3A%5B%22P%22%2C%22Q%22%5D%2C%22resultLabel%22%3A%22R%22%7D",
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
      "explanation": "<div>Since one arrow points toward the common point, the directed angle is 180° − 60° = 120°.</div><div>For equal forces the resultant lies along the angle bisector.</div><div>\\(\\displaystyle\\begin{aligned}R&amp;=2F\\cos\\frac{\\theta}{2}\\\\[5pt]&amp;=2F\\cos\\frac{120^\\circ}{2}\\\\[5pt]&amp;=2F\\cos60^\\circ\\\\[5pt]&amp;=\\cancel2F\\times\\frac1{\\cancel2}\\\\[5pt]&amp;=F\\end{aligned}\\)</div><div>The resultant has the same magnitude as either force.</div>",
      "solutionSteps": [
        "Since one arrow points toward the common point, the directed angle is 180° − 60° = 120°.",
        "For equal forces the resultant lies along the angle bisector.",
        "\\(\\displaystyle\\begin{aligned}R&amp;=2F\\cos\\frac{\\theta}{2}\\\\[5pt]&amp;=2F\\cos\\frac{120^\\circ}{2}\\\\[5pt]&amp;=2F\\cos60^\\circ\\\\[5pt]&amp;=\\cancel2F\\times\\frac1{\\cancel2}\\\\[5pt]&amp;=F\\end{aligned}\\)",
        "The resultant has the same magnitude as either force."
      ],
      "solutionSimulation": "boards/iit-foundation/grade9/ch5/ws1-vector-simulation.html?v=20261214.5&model=%7B%22v%22%3A%5B%5B4%2C0%2C0%5D%2C%5B-2%2C-3.4641016151377544%2C0%5D%5D%2C%22mode%22%3A%22sum%22%2C%22angle%22%3A120%2C%22labels%22%3A%5B%22F%E2%82%81%22%2C%22F%E2%82%82%22%5D%2C%22resultLabel%22%3A%22R%22%2C%22compass%22%3Atrue%7D",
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
      "explanation": "<div>Since the resultant points north, the east-west components cancel. The eastward component of P balances the 10 N westward force.</div><div>\\(\\displaystyle\\begin{aligned}P\\sin30^\\circ&amp;=10\\\\[5pt]P\\times\\frac12&amp;=10\\\\[5pt]P&amp;=10\\times2\\\\[5pt]&amp;=20\\,\\mathrm N\\end{aligned}\\)</div><div>Only the northward component remains.</div><div>\\(\\displaystyle\\begin{aligned}R&amp;=P\\cos30^\\circ\\\\[5pt]&amp;=20\\times\\frac{\\sqrt3}{2}\\\\[5pt]&amp;=\\frac{\\cancel{20}^{10}\\sqrt3}{\\cancel2}\\\\[5pt]&amp;=10\\sqrt3\\,\\mathrm N\\end{aligned}\\)</div>",
      "solutionSteps": [
        "Since the resultant points north, the east-west components cancel. The eastward component of P balances the 10 N westward force.",
        "\\(\\displaystyle\\begin{aligned}P\\sin30^\\circ&amp;=10\\\\[5pt]P\\times\\frac12&amp;=10\\\\[5pt]P&amp;=10\\times2\\\\[5pt]&amp;=20\\,\\mathrm N\\end{aligned}\\)",
        "Only the northward component remains.",
        "\\(\\displaystyle\\begin{aligned}R&amp;=P\\cos30^\\circ\\\\[5pt]&amp;=20\\times\\frac{\\sqrt3}{2}\\\\[5pt]&amp;=\\frac{\\cancel{20}^{10}\\sqrt3}{\\cancel2}\\\\[5pt]&amp;=10\\sqrt3\\,\\mathrm N\\end{aligned}\\)"
      ],
      "solutionSimulation": "boards/iit-foundation/grade9/ch5/ws1-vector-simulation.html?v=20261214.5&model=%7B%22mode%22%3A%22sum%22%2C%22v%22%3A%5B%5B-10%2C0%2C0%5D%2C%5B10.000000000000002%2C17.32050807568877%2C0%5D%5D%2C%22angle%22%3A120%2C%22showComponents%22%3Atrue%2C%22labels%22%3A%5B%22F%E2%82%81%22%2C%22P%22%5D%2C%22resultLabel%22%3A%22R%22%2C%22compass%22%3Atrue%2C%22unit%22%3A%22N%22%2C%22showBearings%22%3Atrue%7D",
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
      "explanation": "<div>The two magnitudes are equal. Square both sides.</div><div>\\(\\displaystyle\\begin{aligned}|\\vec A+\\vec B|^2&amp;=|\\vec A-\\vec B|^2\\\\[5pt]A^2+B^2+2AB\\cos\\theta&amp;=A^2+B^2-2AB\\cos\\theta\\end{aligned}\\)</div><div>Cancel the common squared terms and bring the cosine terms together.</div><div>\\(\\displaystyle\\begin{aligned}2AB\\cos\\theta&amp;=-2AB\\cos\\theta\\\\[5pt]4AB\\cos\\theta&amp;=0\\\\[5pt]\\cos\\theta&amp;=\\frac{0}{4AB}\\\\[5pt]&amp;=0\\\\[5pt]\\theta&amp;=90^\\circ\\\\[5pt]&amp;=\\frac\\pi2\\end{aligned}\\)</div><div>The vectors are perpendicular.</div>",
      "solutionSteps": [
        "The two magnitudes are equal. Square both sides.",
        "\\(\\displaystyle\\begin{aligned}|\\vec A+\\vec B|^2&amp;=|\\vec A-\\vec B|^2\\\\[5pt]A^2+B^2+2AB\\cos\\theta&amp;=A^2+B^2-2AB\\cos\\theta\\end{aligned}\\)",
        "Cancel the common squared terms and bring the cosine terms together.",
        "\\(\\displaystyle\\begin{aligned}2AB\\cos\\theta&amp;=-2AB\\cos\\theta\\\\[5pt]4AB\\cos\\theta&amp;=0\\\\[5pt]\\cos\\theta&amp;=\\frac{0}{4AB}\\\\[5pt]&amp;=0\\\\[5pt]\\theta&amp;=90^\\circ\\\\[5pt]&amp;=\\frac\\pi2\\end{aligned}\\)",
        "The vectors are perpendicular."
      ],
      "solutionSimulation": "boards/iit-foundation/grade9/ch5/ws1-vector-simulation.html?v=20261214.5&model=%7B%22v%22%3A%5B%5B4%2C0%2C0%5D%2C%5B0%2C3%2C0%5D%5D%2C%22mode%22%3A%22both%22%2C%22angle%22%3A90%2C%22labels%22%3A%5B%22A%22%2C%22B%22%5D%2C%22resultLabel%22%3A%22R%22%7D",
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
      "explanation": "<div>The maximum resultant occurs when the forces act in the same direction. The minimum occurs when they act in opposite directions.</div><div>\\(\\displaystyle\\begin{aligned}R_{\\max}&amp;=P+Q\\\\[5pt]&amp;=10+15\\\\[5pt]&amp;=25\\\\[5pt]R_{\\min}&amp;=|P-Q|\\\\[5pt]&amp;=|10-15|\\\\[5pt]&amp;=5\\end{aligned}\\)</div><div>\\(5\\le R\\le25\\)</div><div>28 exceeds the maximum possible resultant.</div>",
      "solutionSteps": [
        "The maximum resultant occurs when the forces act in the same direction. The minimum occurs when they act in opposite directions.",
        "\\(\\displaystyle\\begin{aligned}R_{\\max}&amp;=P+Q\\\\[5pt]&amp;=10+15\\\\[5pt]&amp;=25\\\\[5pt]R_{\\min}&amp;=|P-Q|\\\\[5pt]&amp;=|10-15|\\\\[5pt]&amp;=5\\end{aligned}\\)",
        "\\(5\\le R\\le25\\)",
        "28 exceeds the maximum possible resultant."
      ],
      "solutionSimulation": "boards/iit-foundation/grade9/ch5/ws1-vector-simulation.html?v=20261214.5&model=%7B%22v%22%3A%5B%5B10%2C0%2C0%5D%2C%5B15%2C0%2C0%5D%5D%2C%22mode%22%3A%22sum%22%2C%22angle%22%3A0%2C%22sweep%22%3Atrue%2C%22labels%22%3A%5B%22P%22%2C%22Q%22%5D%2C%22resultLabel%22%3A%22R%22%7D",
      "vectorWorksheetLayout": true,
      "spatialSimulation": false,
      "solutionSummary": "Possible resultant range for vectors of magnitudes 10 and 15."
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
      "explanation": "<div>Use the magnitude formula for the resultant.</div><div>\\(R^2=P^2+Q^2+2PQ\\cos\\theta\\)</div><div>Substitute the three magnitudes and simplify.</div><div>\\(\\displaystyle\\begin{aligned}10^2&amp;=8^2+6^2+2(8)(6)\\cos\\theta\\\\[5pt]100&amp;=64+36+96\\cos\\theta\\\\[5pt]96\\cos\\theta&amp;=100-100\\\\[5pt]&amp;=0\\\\[5pt]\\cos\\theta&amp;=\\frac0{96}\\\\[5pt]&amp;=0\\\\[5pt]\\theta&amp;=90^\\circ\\end{aligned}\\)</div>",
      "solutionSteps": [
        "Use the magnitude formula for the resultant.",
        "\\(R^2=P^2+Q^2+2PQ\\cos\\theta\\)",
        "Substitute the three magnitudes and simplify.",
        "\\(\\displaystyle\\begin{aligned}10^2&amp;=8^2+6^2+2(8)(6)\\cos\\theta\\\\[5pt]100&amp;=64+36+96\\cos\\theta\\\\[5pt]96\\cos\\theta&amp;=100-100\\\\[5pt]&amp;=0\\\\[5pt]\\cos\\theta&amp;=\\frac0{96}\\\\[5pt]&amp;=0\\\\[5pt]\\theta&amp;=90^\\circ\\end{aligned}\\)"
      ],
      "solutionSimulation": "boards/iit-foundation/grade9/ch5/ws1-vector-simulation.html?v=20261214.5&model=%7B%22v%22%3A%5B%5B8%2C0%2C0%5D%2C%5B0%2C6%2C0%5D%5D%2C%22mode%22%3A%22sum%22%2C%22angle%22%3A90%2C%22labels%22%3A%5B%22P%22%2C%22Q%22%5D%2C%22resultLabel%22%3A%22R%22%7D",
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
      "explanation": "<div>The maximum resultant occurs when the forces act in the same direction. The minimum occurs when they act in opposite directions.</div><div>\\(\\displaystyle\\begin{aligned}R_{\\max}&amp;=P+Q\\\\[5pt]&amp;=7+5\\\\[5pt]&amp;=12\\,\\mathrm N\\\\[5pt]R_{\\min}&amp;=|P-Q|\\\\[5pt]&amp;=|7-5|\\\\[5pt]&amp;=2\\,\\mathrm N\\end{aligned}\\)</div><div>\\(2\\,\\mathrm N\\le3\\,\\mathrm N\\le12\\,\\mathrm N\\)</div><div>3 N lies inside the permitted range. The assertion is true, and the reason explains it.</div>",
      "solutionSteps": [
        "The maximum resultant occurs when the forces act in the same direction. The minimum occurs when they act in opposite directions.",
        "\\(\\displaystyle\\begin{aligned}R_{\\max}&amp;=P+Q\\\\[5pt]&amp;=7+5\\\\[5pt]&amp;=12\\,\\mathrm N\\\\[5pt]R_{\\min}&amp;=|P-Q|\\\\[5pt]&amp;=|7-5|\\\\[5pt]&amp;=2\\,\\mathrm N\\end{aligned}\\)",
        "\\(2\\,\\mathrm N\\le3\\,\\mathrm N\\le12\\,\\mathrm N\\)",
        "3 N lies inside the permitted range. The assertion is true, and the reason explains it."
      ],
      "solutionSimulation": "boards/iit-foundation/grade9/ch5/ws1-vector-simulation.html?v=20261214.5&model=%7B%22v%22%3A%5B%5B7%2C0%2C0%5D%2C%5B-4.642857142857143%2C1.8557687223952255%2C0%5D%5D%2C%22mode%22%3A%22sum%22%2C%22angle%22%3A158.2132107017382%2C%22sweep%22%3Afalse%2C%22note%22%3A%22Resultant%2B3%2BN%2Bis%2Bwithin%2Bthe%2Brange%2B2%E2%80%9312%2BN.%22%2C%22labels%22%3A%5B%22P%22%2C%22Q%22%5D%2C%22resultLabel%22%3A%22R%22%2C%22unit%22%3A%22N%22%7D",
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
      "explanation": "<div>Use the magnitude formula for the resultant.</div><div>\\(R^2=P^2+Q^2+2PQ\\cos\\theta\\)</div><div>Substitute the three magnitudes and simplify.</div><div>\\(\\displaystyle\\begin{aligned}13^2&amp;=12^2+5^2+2(12)(5)\\cos\\theta\\\\[5pt]169&amp;=144+25+120\\cos\\theta\\\\[5pt]120\\cos\\theta&amp;=169-169\\\\[5pt]&amp;=0\\\\[5pt]\\cos\\theta&amp;=\\frac0{120}\\\\[5pt]&amp;=0\\\\[5pt]\\theta&amp;=90^\\circ\\\\[5pt]&amp;=\\frac{\\pi}{2}\\end{aligned}\\)</div>",
      "solutionSteps": [
        "Use the magnitude formula for the resultant.",
        "\\(R^2=P^2+Q^2+2PQ\\cos\\theta\\)",
        "Substitute the three magnitudes and simplify.",
        "\\(\\displaystyle\\begin{aligned}13^2&amp;=12^2+5^2+2(12)(5)\\cos\\theta\\\\[5pt]169&amp;=144+25+120\\cos\\theta\\\\[5pt]120\\cos\\theta&amp;=169-169\\\\[5pt]&amp;=0\\\\[5pt]\\cos\\theta&amp;=\\frac0{120}\\\\[5pt]&amp;=0\\\\[5pt]\\theta&amp;=90^\\circ\\\\[5pt]&amp;=\\frac{\\pi}{2}\\end{aligned}\\)"
      ],
      "solutionSimulation": "boards/iit-foundation/grade9/ch5/ws1-vector-simulation.html?v=20261214.5&model=%7B%22v%22%3A%5B%5B12%2C0%2C0%5D%2C%5B0%2C5%2C0%5D%5D%2C%22mode%22%3A%22sum%22%2C%22angle%22%3A90%2C%22labels%22%3A%5B%22A%22%2C%22B%22%5D%2C%22resultLabel%22%3A%22C%22%7D",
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
      "explanation": "<div>Let the three equal magnitudes be A. Substitute into the resultant magnitude formula.</div><div>\\(\\displaystyle\\begin{aligned}A^2&amp;=A^2+A^2+2A^2\\cos\\theta\\\\[5pt]&amp;=2A^2+2A^2\\cos\\theta\\end{aligned}\\)</div><div>Divide every term by the nonzero magnitude squared.</div><div>\\(\\displaystyle\\begin{aligned}1&amp;=2+2\\cos\\theta\\\\[5pt]2\\cos\\theta&amp;=1-2\\\\[5pt]&amp;=-1\\\\[5pt]\\cos\\theta&amp;=-\\frac12\\\\[5pt]\\theta&amp;=120^\\circ\\end{aligned}\\)</div>",
      "solutionSteps": [
        "Let the three equal magnitudes be A. Substitute into the resultant magnitude formula.",
        "\\(\\displaystyle\\begin{aligned}A^2&amp;=A^2+A^2+2A^2\\cos\\theta\\\\[5pt]&amp;=2A^2+2A^2\\cos\\theta\\end{aligned}\\)",
        "Divide every term by the nonzero magnitude squared.",
        "\\(\\displaystyle\\begin{aligned}1&amp;=2+2\\cos\\theta\\\\[5pt]2\\cos\\theta&amp;=1-2\\\\[5pt]&amp;=-1\\\\[5pt]\\cos\\theta&amp;=-\\frac12\\\\[5pt]\\theta&amp;=120^\\circ\\end{aligned}\\)"
      ],
      "solutionSimulation": "boards/iit-foundation/grade9/ch5/ws1-vector-simulation.html?v=20261214.5&model=%7B%22v%22%3A%5B%5B4%2C0%2C0%5D%2C%5B-1.9999999999999991%2C3.464101615137755%2C0%5D%5D%2C%22mode%22%3A%22sum%22%2C%22angle%22%3A120%2C%22labels%22%3A%5B%22A%22%2C%22B%22%5D%2C%22resultLabel%22%3A%22C%22%7D",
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
      "explanation": "<div>For fixed nonzero magnitudes, use the magnitude formula.</div><div>\\(R^2=P^2+Q^2+2PQ\\cos\\theta\\)</div><div>As the angle increases from 0° to 180°, cosine decreases, so the resultant decreases.</div><div>\\(\\displaystyle\\begin{aligned}\\cos180^\\circ&amp;=-1\\\\[5pt]\\cos120^\\circ&amp;=-\\frac12\\\\[5pt]\\cos60^\\circ&amp;=\\frac12\\\\[5pt]\\cos0^\\circ&amp;=1\\end{aligned}\\)</div><div>Increasing resultant: antiparallel, 120°, 60°, parallel.</div>",
      "solutionSteps": [
        "For fixed nonzero magnitudes, use the magnitude formula.",
        "\\(R^2=P^2+Q^2+2PQ\\cos\\theta\\)",
        "As the angle increases from 0° to 180°, cosine decreases, so the resultant decreases.",
        "\\(\\displaystyle\\begin{aligned}\\cos180^\\circ&amp;=-1\\\\[5pt]\\cos120^\\circ&amp;=-\\frac12\\\\[5pt]\\cos60^\\circ&amp;=\\frac12\\\\[5pt]\\cos0^\\circ&amp;=1\\end{aligned}\\)",
        "Increasing resultant: antiparallel, 120°, 60°, parallel."
      ],
      "solutionSimulation": "boards/iit-foundation/grade9/ch5/ws1-vector-simulation.html?v=20261214.5&model=%7B%22v%22%3A%5B%5B4%2C0%2C0%5D%2C%5B3%2C0%2C0%5D%5D%2C%22mode%22%3A%22sum%22%2C%22angle%22%3A0%2C%22sweep%22%3Atrue%2C%22labels%22%3A%5B%22P%22%2C%22Q%22%5D%2C%22resultLabel%22%3A%22R%22%7D",
      "vectorWorksheetLayout": true,
      "spatialSimulation": false,
      "solutionSummary": "Order the resultants for included angles 0°, 60°, 120° and 180°."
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
      "explanation": "<div>When vectors point in the same direction, their magnitudes add. When they point in opposite directions, the smaller magnitude is subtracted from the larger.</div><div>\\(\\displaystyle\\begin{aligned}R&amp;=|P-Q|\\end{aligned}\\)</div><div>For example, 5 units east and 2 units west give 3 units east. The resultant follows the larger vector, not the smaller one.</div>",
      "solutionSteps": [
        "When vectors point in the same direction, their magnitudes add. When they point in opposite directions, the smaller magnitude is subtracted from the larger.",
        "\\(\\displaystyle\\begin{aligned}R&amp;=|P-Q|\\end{aligned}\\)",
        "For example, 5 units east and 2 units west give 3 units east. The resultant follows the larger vector, not the smaller one."
      ],
      "solutionSimulation": "boards/iit-foundation/grade9/ch5/ws1-vector-simulation.html?v=20261214.5&model=%7B%22v%22%3A%5B%5B5%2C0%2C0%5D%2C%5B-2%2C0%2C0%5D%5D%2C%22mode%22%3A%22sum%22%2C%22angle%22%3A180%2C%22labels%22%3A%5B%22P%22%2C%22Q%22%5D%2C%22resultLabel%22%3A%22R%22%7D",
      "vectorWorksheetLayout": true,
      "spatialSimulation": false,
      "solutionSummary": "Test statements about vector resultants."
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
      "explanation": "<div>Let the larger and smaller force magnitudes be \\(P,Q\\).</div><div>\\(\\displaystyle\\begin{aligned}R_{\\max}&amp;=P+Q\\\\[5pt]R_{\\min}&amp;=P-Q\\end{aligned}\\)</div><div>Substitute the given ratio and cross-multiply.</div><div>\\(\\displaystyle\\begin{aligned}\\frac{P+Q}{P-Q}&amp;=\\frac{7}{4}\\\\[5pt]4(P+Q)&amp;=7(P-Q)\\\\[5pt]4P+4Q&amp;=7P-7Q\\\\[5pt]4Q+7Q&amp;=7P-4P\\\\[5pt]11Q&amp;=3P\\\\[5pt]\\frac{P}{Q}&amp;=\\frac{11}{3}\\\\[5pt]P:Q&amp;=11:3\\end{aligned}\\)</div>",
      "solutionSteps": [
        "Let the larger and smaller force magnitudes be \\(P,Q\\).",
        "\\(\\displaystyle\\begin{aligned}R_{\\max}&amp;=P+Q\\\\[5pt]R_{\\min}&amp;=P-Q\\end{aligned}\\)",
        "Substitute the given ratio and cross-multiply.",
        "\\(\\displaystyle\\begin{aligned}\\frac{P+Q}{P-Q}&amp;=\\frac{7}{4}\\\\[5pt]4(P+Q)&amp;=7(P-Q)\\\\[5pt]4P+4Q&amp;=7P-7Q\\\\[5pt]4Q+7Q&amp;=7P-4P\\\\[5pt]11Q&amp;=3P\\\\[5pt]\\frac{P}{Q}&amp;=\\frac{11}{3}\\\\[5pt]P:Q&amp;=11:3\\end{aligned}\\)"
      ],
      "solutionSimulation": "boards/iit-foundation/grade9/ch5/ws1-vector-simulation.html?v=20261214.5&model=%7B%22v%22%3A%5B%5B11%2C0%2C0%5D%2C%5B3%2C0%2C0%5D%5D%2C%22mode%22%3A%22sum%22%2C%22angle%22%3A0%2C%22sweep%22%3Atrue%2C%22labels%22%3A%5B%22P%22%2C%22Q%22%5D%2C%22resultLabel%22%3A%22R%22%7D",
      "vectorWorksheetLayout": true,
      "spatialSimulation": false,
      "solutionSummary": "Force ratio from maximum-to-minimum resultant ratio 7 : 4."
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
      "explanation": "<div>Let P be the larger force and Q the smaller force.</div><div>\\(\\displaystyle\\begin{aligned}P+Q&amp;=23\\\\[5pt]P-Q&amp;=7\\end{aligned}\\)</div><div>Add the two equations; the Q terms cancel.</div><div>\\(\\displaystyle\\begin{aligned}P+\\cancel Q+P-\\cancel Q&amp;=23+7\\\\[5pt]2P&amp;=30\\\\[5pt]P&amp;=\\frac{30}2\\\\[5pt]&amp;=15\\end{aligned}\\)</div><div>Substitute P into the first equation.</div><div>\\(\\displaystyle\\begin{aligned}15+Q&amp;=23\\\\[5pt]Q&amp;=23-15\\\\[5pt]&amp;=8\\end{aligned}\\)</div><div>For perpendicular forces, apply Pythagoras.</div><div>\\(\\displaystyle\\begin{aligned}R&amp;=\\sqrt{P^2+Q^2}\\\\[5pt]&amp;=\\sqrt{15^2+8^2}\\\\[5pt]&amp;=\\sqrt{225+64}\\\\[5pt]&amp;=\\sqrt{289}\\\\[5pt]&amp;=17\\end{aligned}\\)</div>",
      "solutionSteps": [
        "Let P be the larger force and Q the smaller force.",
        "\\(\\displaystyle\\begin{aligned}P+Q&amp;=23\\\\[5pt]P-Q&amp;=7\\end{aligned}\\)",
        "Add the two equations; the Q terms cancel.",
        "\\(\\displaystyle\\begin{aligned}P+\\cancel Q+P-\\cancel Q&amp;=23+7\\\\[5pt]2P&amp;=30\\\\[5pt]P&amp;=\\frac{30}2\\\\[5pt]&amp;=15\\end{aligned}\\)",
        "Substitute P into the first equation.",
        "\\(\\displaystyle\\begin{aligned}15+Q&amp;=23\\\\[5pt]Q&amp;=23-15\\\\[5pt]&amp;=8\\end{aligned}\\)",
        "For perpendicular forces, apply Pythagoras.",
        "\\(\\displaystyle\\begin{aligned}R&amp;=\\sqrt{P^2+Q^2}\\\\[5pt]&amp;=\\sqrt{15^2+8^2}\\\\[5pt]&amp;=\\sqrt{225+64}\\\\[5pt]&amp;=\\sqrt{289}\\\\[5pt]&amp;=17\\end{aligned}\\)"
      ],
      "solutionSimulation": "boards/iit-foundation/grade9/ch5/ws1-vector-simulation.html?v=20261214.5&model=%7B%22v%22%3A%5B%5B15%2C0%2C0%5D%2C%5B0%2C8%2C0%5D%5D%2C%22mode%22%3A%22sum%22%2C%22angle%22%3A90%2C%22labels%22%3A%5B%22P%22%2C%22Q%22%5D%2C%22resultLabel%22%3A%22R%22%7D",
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
      "explanation": "<div>Use the resultant magnitude formula and substitute P = 20 N, Q = 25 N, R = 39 N.</div><div>\\(\\displaystyle\\begin{aligned}39^2&amp;=20^2+25^2+2(20)(25)\\cos\\theta\\\\[5pt]1521&amp;=400+625+1000\\cos\\theta\\\\[5pt]&amp;=1025+1000\\cos\\theta\\\\[5pt]1000\\cos\\theta&amp;=1521-1025\\\\[5pt]&amp;=496\\\\[5pt]\\cos\\theta&amp;=\\frac{496}{1000}\\\\[5pt]&amp;=0.496\\\\[5pt]\\theta&amp;=\\cos^{-1}(0.496)\\\\[5pt]&amp;\\approx60^\\circ\\end{aligned}\\)</div>",
      "solutionSteps": [
        "Use the resultant magnitude formula and substitute P = 20 N, Q = 25 N, R = 39 N.",
        "\\(\\displaystyle\\begin{aligned}39^2&amp;=20^2+25^2+2(20)(25)\\cos\\theta\\\\[5pt]1521&amp;=400+625+1000\\cos\\theta\\\\[5pt]&amp;=1025+1000\\cos\\theta\\\\[5pt]1000\\cos\\theta&amp;=1521-1025\\\\[5pt]&amp;=496\\\\[5pt]\\cos\\theta&amp;=\\frac{496}{1000}\\\\[5pt]&amp;=0.496\\\\[5pt]\\theta&amp;=\\cos^{-1}(0.496)\\\\[5pt]&amp;\\approx60^\\circ\\end{aligned}\\)"
      ],
      "solutionSimulation": "boards/iit-foundation/grade9/ch5/ws1-vector-simulation.html?v=20261214.5&model=%7B%22v%22%3A%5B%5B20%2C0%2C0%5D%2C%5B12.399999999999999%2C21.708063018150654%2C0%5D%5D%2C%22mode%22%3A%22sum%22%2C%22angle%22%3A60.26428689244719%2C%22labels%22%3A%5B%22P%22%2C%22Q%22%5D%2C%22resultLabel%22%3A%22R%22%2C%22unit%22%3A%22N%22%7D",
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
      "explanation": "<div>Both vectors and the resultant have unit magnitude.</div><div>\\(\\displaystyle\\begin{aligned}1^2&amp;=1^2+1^2+2(1)(1)\\cos\\theta\\\\[5pt]1&amp;=2+2\\cos\\theta\\\\[5pt]2\\cos\\theta&amp;=1-2\\\\[5pt]&amp;=-1\\\\[5pt]\\cos\\theta&amp;=-\\frac12\\\\[5pt]\\theta&amp;=120^\\circ\\\\[5pt]&amp;=\\frac{2\\pi}3\\end{aligned}\\)</div>",
      "solutionSteps": [
        "Both vectors and the resultant have unit magnitude.",
        "\\(\\displaystyle\\begin{aligned}1^2&amp;=1^2+1^2+2(1)(1)\\cos\\theta\\\\[5pt]1&amp;=2+2\\cos\\theta\\\\[5pt]2\\cos\\theta&amp;=1-2\\\\[5pt]&amp;=-1\\\\[5pt]\\cos\\theta&amp;=-\\frac12\\\\[5pt]\\theta&amp;=120^\\circ\\\\[5pt]&amp;=\\frac{2\\pi}3\\end{aligned}\\)"
      ],
      "solutionSimulation": "boards/iit-foundation/grade9/ch5/ws1-vector-simulation.html?v=20261214.5&model=%7B%22v%22%3A%5B%5B1%2C0%2C0%5D%2C%5B-0.4999999999999998%2C0.8660254037844387%2C0%5D%5D%2C%22mode%22%3A%22sum%22%2C%22angle%22%3A120%2C%22labels%22%3A%5B%22P%22%2C%22Q%22%5D%2C%22resultLabel%22%3A%22R%22%7D",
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
      "explanation": "<div>Let each force have magnitude F. Since the forces are perpendicular, use Pythagoras.</div><div>\\(\\displaystyle\\begin{aligned}R&amp;=\\sqrt{F^2+F^2}\\\\[5pt]&amp;=\\sqrt{2F^2}\\\\[5pt]&amp;=F\\sqrt2\\end{aligned}\\)</div><div>Substitute the given resultant and divide by the square root of 2.</div><div>\\(\\displaystyle\\begin{aligned}1414&amp;=F\\sqrt2\\\\[5pt]F&amp;=\\frac{1414}{\\sqrt2}\\\\[5pt]&amp;\\approx\\frac{1414}{1.414}\\\\[5pt]&amp;\\approx1000\\,\\mathrm N\\end{aligned}\\)</div>",
      "solutionSteps": [
        "Let each force have magnitude F. Since the forces are perpendicular, use Pythagoras.",
        "\\(\\displaystyle\\begin{aligned}R&amp;=\\sqrt{F^2+F^2}\\\\[5pt]&amp;=\\sqrt{2F^2}\\\\[5pt]&amp;=F\\sqrt2\\end{aligned}\\)",
        "Substitute the given resultant and divide by the square root of 2.",
        "\\(\\displaystyle\\begin{aligned}1414&amp;=F\\sqrt2\\\\[5pt]F&amp;=\\frac{1414}{\\sqrt2}\\\\[5pt]&amp;\\approx\\frac{1414}{1.414}\\\\[5pt]&amp;\\approx1000\\,\\mathrm N\\end{aligned}\\)"
      ],
      "solutionSimulation": "boards/iit-foundation/grade9/ch5/ws1-vector-simulation.html?v=20261214.5&model=%7B%22v%22%3A%5B%5B1000%2C0%2C0%5D%2C%5B0%2C1000%2C0%5D%5D%2C%22mode%22%3A%22sum%22%2C%22angle%22%3A90%2C%22labels%22%3A%5B%22P%22%2C%22Q%22%5D%2C%22resultLabel%22%3A%22R%22%2C%22unit%22%3A%22N%22%7D",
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
      "explanation": "<div>The vectors are perpendicular, so their resultant is given by Pythagoras.</div><div>\\(\\displaystyle\\begin{aligned}R^2&amp;=(P+Q)^2+(P-Q)^2\\\\[5pt]&amp;=P^2+2PQ+Q^2\\\\[5pt]&amp;\\quad+P^2-2PQ+Q^2\\\\[5pt]&amp;=2P^2+\\cancel{2PQ}-\\cancel{2PQ}+2Q^2\\\\[5pt]&amp;=2P^2+2Q^2\\\\[5pt]&amp;=2(P^2+Q^2)\\\\[5pt]R&amp;=\\sqrt{2(P^2+Q^2)}\\end{aligned}\\)</div>",
      "solutionSteps": [
        "The vectors are perpendicular, so their resultant is given by Pythagoras.",
        "\\(\\displaystyle\\begin{aligned}R^2&amp;=(P+Q)^2+(P-Q)^2\\\\[5pt]&amp;=P^2+2PQ+Q^2\\\\[5pt]&amp;\\quad+P^2-2PQ+Q^2\\\\[5pt]&amp;=2P^2+\\cancel{2PQ}-\\cancel{2PQ}+2Q^2\\\\[5pt]&amp;=2P^2+2Q^2\\\\[5pt]&amp;=2(P^2+Q^2)\\\\[5pt]R&amp;=\\sqrt{2(P^2+Q^2)}\\end{aligned}\\)"
      ],
      "solutionSimulation": "boards/iit-foundation/grade9/ch5/ws1-vector-simulation.html?v=20261214.5&model=%7B%22v%22%3A%5B%5B5%2C0%2C0%5D%2C%5B0%2C1%2C0%5D%5D%2C%22mode%22%3A%22sum%22%2C%22angle%22%3A90%2C%22labels%22%3A%5B%22P%20%2B%20Q%22%2C%22P%20%E2%88%92%20Q%22%5D%2C%22resultLabel%22%3A%22R%22%7D",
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
      "explanation": "<div>Let P be the larger force and Q the smaller force.</div><div>\\(\\displaystyle\\begin{aligned}P+Q&amp;=29\\\\[5pt]P-Q&amp;=5\\end{aligned}\\)</div><div>Add the two equations; the Q terms cancel.</div><div>\\(\\displaystyle\\begin{aligned}P+\\cancel Q+P-\\cancel Q&amp;=29+5\\\\[5pt]2P&amp;=34\\\\[5pt]P&amp;=\\frac{34}2\\\\[5pt]&amp;=17\\,\\mathrm N\\end{aligned}\\)</div><div>Substitute P into the first equation.</div><div>\\(\\displaystyle\\begin{aligned}17+Q&amp;=29\\\\[5pt]Q&amp;=29-17\\\\[5pt]&amp;=12\\,\\mathrm N\\end{aligned}\\)</div><div>Increase each force by 3 N.</div><div>\\(\\displaystyle\\begin{aligned}P'&amp;=17+3\\\\[5pt]&amp;=20\\,\\mathrm N\\\\[5pt]Q'&amp;=12+3\\\\[5pt]&amp;=15\\,\\mathrm N\\end{aligned}\\)</div><div>For perpendicular forces, apply Pythagoras.</div><div>\\(\\displaystyle\\begin{aligned}R&amp;=\\sqrt{P^2+Q^2}\\\\[5pt]&amp;=\\sqrt{20^2+15^2}\\\\[5pt]&amp;=\\sqrt{400+225}\\\\[5pt]&amp;=\\sqrt{625}\\\\[5pt]&amp;=25\\,\\mathrm N\\end{aligned}\\)</div>",
      "solutionSteps": [
        "Let P be the larger force and Q the smaller force.",
        "\\(\\displaystyle\\begin{aligned}P+Q&amp;=29\\\\[5pt]P-Q&amp;=5\\end{aligned}\\)",
        "Add the two equations; the Q terms cancel.",
        "\\(\\displaystyle\\begin{aligned}P+\\cancel Q+P-\\cancel Q&amp;=29+5\\\\[5pt]2P&amp;=34\\\\[5pt]P&amp;=\\frac{34}2\\\\[5pt]&amp;=17\\,\\mathrm N\\end{aligned}\\)",
        "Substitute P into the first equation.",
        "\\(\\displaystyle\\begin{aligned}17+Q&amp;=29\\\\[5pt]Q&amp;=29-17\\\\[5pt]&amp;=12\\,\\mathrm N\\end{aligned}\\)",
        "Increase each force by 3 N.",
        "\\(\\displaystyle\\begin{aligned}P'&amp;=17+3\\\\[5pt]&amp;=20\\,\\mathrm N\\\\[5pt]Q'&amp;=12+3\\\\[5pt]&amp;=15\\,\\mathrm N\\end{aligned}\\)",
        "For perpendicular forces, apply Pythagoras.",
        "\\(\\displaystyle\\begin{aligned}R&amp;=\\sqrt{P^2+Q^2}\\\\[5pt]&amp;=\\sqrt{20^2+15^2}\\\\[5pt]&amp;=\\sqrt{400+225}\\\\[5pt]&amp;=\\sqrt{625}\\\\[5pt]&amp;=25\\,\\mathrm N\\end{aligned}\\)"
      ],
      "solutionSimulation": "boards/iit-foundation/grade9/ch5/ws1-vector-simulation.html?v=20261214.5&model=%7B%22v%22%3A%5B%5B20%2C0%2C0%5D%2C%5B0%2C15%2C0%5D%5D%2C%22mode%22%3A%22sum%22%2C%22angle%22%3A90%2C%22labels%22%3A%5B%22P%22%2C%22Q%22%5D%2C%22resultLabel%22%3A%22R%22%2C%22unit%22%3A%22N%22%7D",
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
      "explanation": "<div>Use the magnitude formula for the resultant.</div><div>\\(R^2=P^2+Q^2+2PQ\\cos\\theta\\)</div><div>Substitute the three magnitudes and simplify.</div><div>\\(\\displaystyle\\begin{aligned}13^2&amp;=12^2+5^2+2(12)(5)\\cos\\theta\\\\[5pt]169&amp;=144+25+120\\cos\\theta\\\\[5pt]120\\cos\\theta&amp;=169-169\\\\[5pt]&amp;=0\\\\[5pt]\\cos\\theta&amp;=\\frac0{120}\\\\[5pt]&amp;=0\\\\[5pt]\\theta&amp;=90^\\circ\\end{aligned}\\)</div>",
      "solutionSteps": [
        "Use the magnitude formula for the resultant.",
        "\\(R^2=P^2+Q^2+2PQ\\cos\\theta\\)",
        "Substitute the three magnitudes and simplify.",
        "\\(\\displaystyle\\begin{aligned}13^2&amp;=12^2+5^2+2(12)(5)\\cos\\theta\\\\[5pt]169&amp;=144+25+120\\cos\\theta\\\\[5pt]120\\cos\\theta&amp;=169-169\\\\[5pt]&amp;=0\\\\[5pt]\\cos\\theta&amp;=\\frac0{120}\\\\[5pt]&amp;=0\\\\[5pt]\\theta&amp;=90^\\circ\\end{aligned}\\)"
      ],
      "solutionSimulation": "boards/iit-foundation/grade9/ch5/ws1-vector-simulation.html?v=20261214.5&model=%7B%22v%22%3A%5B%5B12%2C0%2C0%5D%2C%5B0%2C5%2C0%5D%5D%2C%22mode%22%3A%22sum%22%2C%22angle%22%3A90%2C%22labels%22%3A%5B%22A%22%2C%22B%22%5D%2C%22resultLabel%22%3A%22C%22%7D",
      "vectorWorksheetLayout": true,
      "spatialSimulation": false,
      "solutionSummary": "Included angle for A = 12, B = 5 and resultant C = 13."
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
      "explanation": "<div>The resultant is perpendicular to the 4 N force, so the components along that direction cancel.</div><div>\\(\\displaystyle\\begin{aligned}4+F\\cos120^\\circ&amp;=0\\\\[5pt]4+F\\left(-\\frac12\\right)&amp;=0\\\\[5pt]4-\\frac F2&amp;=0\\\\[5pt]\\frac F2&amp;=4\\\\[5pt]F&amp;=4\\times2\\\\[5pt]&amp;=8\\,\\mathrm N\\end{aligned}\\)</div>",
      "solutionSteps": [
        "The resultant is perpendicular to the 4 N force, so the components along that direction cancel.",
        "\\(\\displaystyle\\begin{aligned}4+F\\cos120^\\circ&amp;=0\\\\[5pt]4+F\\left(-\\frac12\\right)&amp;=0\\\\[5pt]4-\\frac F2&amp;=0\\\\[5pt]\\frac F2&amp;=4\\\\[5pt]F&amp;=4\\times2\\\\[5pt]&amp;=8\\,\\mathrm N\\end{aligned}\\)"
      ],
      "solutionSimulation": "boards/iit-foundation/grade9/ch5/ws1-vector-simulation.html?v=20261214.5&model=%7B%22v%22%3A%5B%5B4%2C0%2C0%5D%2C%5B-3.9999999999999982%2C6.92820323027551%2C0%5D%5D%2C%22mode%22%3A%22sum%22%2C%22angle%22%3A120%2C%22showComponents%22%3Atrue%2C%22labels%22%3A%5B%22P%22%2C%22Q%22%5D%2C%22resultLabel%22%3A%22R%22%2C%22unit%22%3A%22N%22%7D",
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
      "explanation": "<div>Let the magnitudes be P and Q. At 90°, the resultant formula gives</div><div>\\(\\displaystyle\\begin{aligned}(\\sqrt{10})^2&amp;=P^2+Q^2+2PQ(0)\\\\[5pt]P^2+Q^2&amp;=10\\end{aligned}\\)</div><div>At 60°, the cosine is 1/2.</div><div>\\(\\displaystyle\\begin{aligned}(\\sqrt{13})^2&amp;=P^2+Q^2+2PQ\\left(\\frac12\\right)\\\\[5pt]13&amp;=10+PQ\\\\[5pt]PQ&amp;=13-10\\\\[5pt]&amp;=3\\end{aligned}\\)</div><div>Use the square of their sum and difference.</div><div>\\(\\displaystyle\\begin{aligned}(P+Q)^2&amp;=10+2(3)\\\\[5pt]&amp;=16\\\\[5pt]P+Q&amp;=4\\\\[5pt](P-Q)^2&amp;=10-2(3)\\\\[5pt]&amp;=4\\\\[5pt]P-Q&amp;=2\\end{aligned}\\)</div><div>Take P as the larger force. Add the two equations.</div><div>\\(\\displaystyle\\begin{aligned}2P&amp;=4+2\\\\[5pt]&amp;=6\\\\[5pt]P&amp;=3\\,\\mathrm N\\\\[5pt]Q&amp;=4-3\\\\[5pt]&amp;=1\\,\\mathrm N\\end{aligned}\\)</div>",
      "solutionSteps": [
        "Let the magnitudes be P and Q. At 90°, the resultant formula gives",
        "\\(\\displaystyle\\begin{aligned}(\\sqrt{10})^2&amp;=P^2+Q^2+2PQ(0)\\\\[5pt]P^2+Q^2&amp;=10\\end{aligned}\\)",
        "At 60°, the cosine is 1/2.",
        "\\(\\displaystyle\\begin{aligned}(\\sqrt{13})^2&amp;=P^2+Q^2+2PQ\\left(\\frac12\\right)\\\\[5pt]13&amp;=10+PQ\\\\[5pt]PQ&amp;=13-10\\\\[5pt]&amp;=3\\end{aligned}\\)",
        "Use the square of their sum and difference.",
        "\\(\\displaystyle\\begin{aligned}(P+Q)^2&amp;=10+2(3)\\\\[5pt]&amp;=16\\\\[5pt]P+Q&amp;=4\\\\[5pt](P-Q)^2&amp;=10-2(3)\\\\[5pt]&amp;=4\\\\[5pt]P-Q&amp;=2\\end{aligned}\\)",
        "Take P as the larger force. Add the two equations.",
        "\\(\\displaystyle\\begin{aligned}2P&amp;=4+2\\\\[5pt]&amp;=6\\\\[5pt]P&amp;=3\\,\\mathrm N\\\\[5pt]Q&amp;=4-3\\\\[5pt]&amp;=1\\,\\mathrm N\\end{aligned}\\)"
      ],
      "solutionSimulation": "boards/iit-foundation/grade9/ch5/ws1-vector-simulation.html?v=20261214.5&model=%7B%22v%22%3A%5B%5B3%2C0%2C0%5D%2C%5B0.5000000000000001%2C0.8660254037844386%2C0%5D%5D%2C%22mode%22%3A%22sum%22%2C%22angle%22%3A60%2C%22sweep%22%3Atrue%2C%22startAngle%22%3A90%2C%22labels%22%3A%5B%22P%22%2C%22Q%22%5D%2C%22resultLabel%22%3A%22R%22%2C%22unit%22%3A%22N%22%7D",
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
      "explanation": "<div>Let the smaller force be P and the larger force be 2P. The component along P must cancel.</div><div>\\(\\displaystyle\\begin{aligned}P+2P\\cos\\theta&amp;=0\\\\[5pt]2P\\cos\\theta&amp;=-P\\\\[5pt]\\cos\\theta&amp;=\\frac{-\\cancel P}{2\\cancel P}\\\\[5pt]&amp;=-\\frac12\\\\[5pt]\\theta&amp;=120^\\circ\\end{aligned}\\)</div>",
      "solutionSteps": [
        "Let the smaller force be P and the larger force be 2P. The component along P must cancel.",
        "\\(\\displaystyle\\begin{aligned}P+2P\\cos\\theta&amp;=0\\\\[5pt]2P\\cos\\theta&amp;=-P\\\\[5pt]\\cos\\theta&amp;=\\frac{-\\cancel P}{2\\cancel P}\\\\[5pt]&amp;=-\\frac12\\\\[5pt]\\theta&amp;=120^\\circ\\end{aligned}\\)"
      ],
      "solutionSimulation": "boards/iit-foundation/grade9/ch5/ws1-vector-simulation.html?v=20261214.5&model=%7B%22v%22%3A%5B%5B4%2C0%2C0%5D%2C%5B-3.9999999999999982%2C6.92820323027551%2C0%5D%5D%2C%22mode%22%3A%22sum%22%2C%22angle%22%3A120%2C%22showComponents%22%3Atrue%2C%22labels%22%3A%5B%22P%22%2C%22Q%22%5D%2C%22resultLabel%22%3A%22R%22%7D",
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
      "explanation": "<div>Use the identity connecting vector sum and difference.</div><div>\\(|\\vec F_1+\\vec F_2|^2+|\\vec F_1-\\vec F_2|^2=2(F_1^2+F_2^2)\\)</div><div>\\(\\displaystyle\\begin{aligned}(\\sqrt3 F)^2+|\\vec F_1-\\vec F_2|^2&amp;=2(F^2+F^2)\\\\[5pt]3F^2+|\\vec F_1-\\vec F_2|^2&amp;=4F^2\\\\[5pt]|\\vec F_1-\\vec F_2|^2&amp;=4F^2-3F^2\\\\[5pt]&amp;=F^2\\\\[5pt]|\\vec F_1-\\vec F_2|&amp;=F\\end{aligned}\\)</div>",
      "solutionSteps": [
        "Use the identity connecting vector sum and difference.",
        "\\(|\\vec F_1+\\vec F_2|^2+|\\vec F_1-\\vec F_2|^2=2(F_1^2+F_2^2)\\)",
        "\\(\\displaystyle\\begin{aligned}(\\sqrt3 F)^2+|\\vec F_1-\\vec F_2|^2&amp;=2(F^2+F^2)\\\\[5pt]3F^2+|\\vec F_1-\\vec F_2|^2&amp;=4F^2\\\\[5pt]|\\vec F_1-\\vec F_2|^2&amp;=4F^2-3F^2\\\\[5pt]&amp;=F^2\\\\[5pt]|\\vec F_1-\\vec F_2|&amp;=F\\end{aligned}\\)"
      ],
      "solutionSimulation": "boards/iit-foundation/grade9/ch5/ws1-vector-simulation.html?v=20261214.5&model=%7B%22v%22%3A%5B%5B4%2C0%2C0%5D%2C%5B2.0000000000000004%2C3.4641016151377544%2C0%5D%5D%2C%22mode%22%3A%22both%22%2C%22angle%22%3A60%2C%22labels%22%3A%5B%22F%E2%82%81%22%2C%22F%E2%82%82%22%5D%2C%22resultLabel%22%3A%22R%22%7D",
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
      "explanation": "<div>Let P and Q be the smaller and larger magnitudes respectively.</div><div>\\(\\displaystyle\\begin{aligned}P+Q&amp;=18\\\\[5pt]R&amp;=12\\end{aligned}\\)</div><div>The resultant is perpendicular to P, so P and R form the two perpendicular sides of a right triangle. Q is its hypotenuse.</div><div>\\(\\displaystyle\\begin{aligned}Q^2&amp;=P^2+R^2\\\\[5pt]Q^2-P^2&amp;=R^2\\\\[5pt](Q-P)(Q+P)&amp;=12^2\\\\[5pt](Q-P)\\times18&amp;=144\\\\[5pt]Q-P&amp;=\\frac{144}{18}\\\\[5pt]&amp;=8\\end{aligned}\\)</div><div>Subtract the difference from the sum.</div><div>\\(\\displaystyle\\begin{aligned}2P&amp;=18-8\\\\[5pt]&amp;=10\\\\[5pt]P&amp;=\\frac{10}{2}\\\\[5pt]&amp;=5\\end{aligned}\\)</div><div>Now substitute P into the sum.</div><div>\\(\\displaystyle\\begin{aligned}Q&amp;=18-P\\\\[5pt]&amp;=18-5\\\\[5pt]&amp;=13\\end{aligned}\\)</div>",
      "solutionSteps": [
        "Let P and Q be the smaller and larger magnitudes respectively.",
        "\\(\\displaystyle\\begin{aligned}P+Q&amp;=18\\\\[5pt]R&amp;=12\\end{aligned}\\)",
        "The resultant is perpendicular to P, so P and R form the two perpendicular sides of a right triangle. Q is its hypotenuse.",
        "\\(\\displaystyle\\begin{aligned}Q^2&amp;=P^2+R^2\\\\[5pt]Q^2-P^2&amp;=R^2\\\\[5pt](Q-P)(Q+P)&amp;=12^2\\\\[5pt](Q-P)\\times18&amp;=144\\\\[5pt]Q-P&amp;=\\frac{144}{18}\\\\[5pt]&amp;=8\\end{aligned}\\)",
        "Subtract the difference from the sum.",
        "\\(\\displaystyle\\begin{aligned}2P&amp;=18-8\\\\[5pt]&amp;=10\\\\[5pt]P&amp;=\\frac{10}{2}\\\\[5pt]&amp;=5\\end{aligned}\\)",
        "Now substitute P into the sum.",
        "\\(\\displaystyle\\begin{aligned}Q&amp;=18-P\\\\[5pt]&amp;=18-5\\\\[5pt]&amp;=13\\end{aligned}\\)"
      ],
      "solutionSimulation": "boards/iit-foundation/grade9/ch5/ws1-vector-simulation.html?v=20261214.5&model=%7B%22v%22%3A%5B%5B5%2C0%2C0%5D%2C%5B-5%2C12%2C0%5D%5D%2C%22mode%22%3A%22sum%22%2C%22angle%22%3A112.61986494804043%2C%22showComponents%22%3Atrue%2C%22labels%22%3A%5B%22P%22%2C%22Q%22%5D%2C%22resultLabel%22%3A%22R%22%7D",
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
      "explanation": "<div>Let P and Q be the smaller and larger magnitudes respectively.</div><div>\\(\\displaystyle\\begin{aligned}P+Q&amp;=16\\\\[5pt]R&amp;=8\\end{aligned}\\)</div><div>The resultant is perpendicular to P, so P and R form the two perpendicular sides of a right triangle. Q is its hypotenuse.</div><div>\\(\\displaystyle\\begin{aligned}Q^2&amp;=P^2+R^2\\\\[5pt]Q^2-P^2&amp;=R^2\\\\[5pt](Q-P)(Q+P)&amp;=8^2\\\\[5pt](Q-P)\\times16&amp;=64\\\\[5pt]Q-P&amp;=\\frac{64}{16}\\\\[5pt]&amp;=4\\end{aligned}\\)</div><div>Subtract the difference from the sum.</div><div>\\(\\displaystyle\\begin{aligned}2P&amp;=16-4\\\\[5pt]&amp;=12\\\\[5pt]P&amp;=\\frac{12}{2}\\\\[5pt]&amp;=6\\,\\mathrm N\\end{aligned}\\)</div>",
      "solutionSteps": [
        "Let P and Q be the smaller and larger magnitudes respectively.",
        "\\(\\displaystyle\\begin{aligned}P+Q&amp;=16\\\\[5pt]R&amp;=8\\end{aligned}\\)",
        "The resultant is perpendicular to P, so P and R form the two perpendicular sides of a right triangle. Q is its hypotenuse.",
        "\\(\\displaystyle\\begin{aligned}Q^2&amp;=P^2+R^2\\\\[5pt]Q^2-P^2&amp;=R^2\\\\[5pt](Q-P)(Q+P)&amp;=8^2\\\\[5pt](Q-P)\\times16&amp;=64\\\\[5pt]Q-P&amp;=\\frac{64}{16}\\\\[5pt]&amp;=4\\end{aligned}\\)",
        "Subtract the difference from the sum.",
        "\\(\\displaystyle\\begin{aligned}2P&amp;=16-4\\\\[5pt]&amp;=12\\\\[5pt]P&amp;=\\frac{12}{2}\\\\[5pt]&amp;=6\\,\\mathrm N\\end{aligned}\\)"
      ],
      "solutionSimulation": "boards/iit-foundation/grade9/ch5/ws1-vector-simulation.html?v=20261214.5&model=%7B%22v%22%3A%5B%5B6%2C0%2C0%5D%2C%5B-5.999999999999998%2C8.000000000000002%2C0%5D%5D%2C%22mode%22%3A%22sum%22%2C%22angle%22%3A126.86989764584402%2C%22showComponents%22%3Atrue%2C%22labels%22%3A%5B%22P%22%2C%22Q%22%5D%2C%22resultLabel%22%3A%22R%22%2C%22unit%22%3A%22N%22%7D",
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
      "explanation": "<div>Use the magnitude formula for the resultant.</div><div>\\(R^2=P^2+Q^2+2PQ\\cos\\theta\\)</div><div>Substitute the three magnitudes and simplify.</div><div>\\(\\displaystyle\\begin{aligned}17^2&amp;=8^2+15^2+2(8)(15)\\cos\\theta\\\\[5pt]289&amp;=64+225+240\\cos\\theta\\\\[5pt]240\\cos\\theta&amp;=289-289\\\\[5pt]&amp;=0\\\\[5pt]\\cos\\theta&amp;=\\frac0{240}\\\\[5pt]&amp;=0\\\\[5pt]\\theta&amp;=90^\\circ\\end{aligned}\\)</div>",
      "solutionSteps": [
        "Use the magnitude formula for the resultant.",
        "\\(R^2=P^2+Q^2+2PQ\\cos\\theta\\)",
        "Substitute the three magnitudes and simplify.",
        "\\(\\displaystyle\\begin{aligned}17^2&amp;=8^2+15^2+2(8)(15)\\cos\\theta\\\\[5pt]289&amp;=64+225+240\\cos\\theta\\\\[5pt]240\\cos\\theta&amp;=289-289\\\\[5pt]&amp;=0\\\\[5pt]\\cos\\theta&amp;=\\frac0{240}\\\\[5pt]&amp;=0\\\\[5pt]\\theta&amp;=90^\\circ\\end{aligned}\\)"
      ],
      "solutionSimulation": "boards/iit-foundation/grade9/ch5/ws1-vector-simulation.html?v=20261214.5&model=%7B%22v%22%3A%5B%5B8%2C0%2C0%5D%2C%5B0%2C15%2C0%5D%5D%2C%22mode%22%3A%22sum%22%2C%22angle%22%3A90%2C%22labels%22%3A%5B%22P%22%2C%22Q%22%5D%2C%22resultLabel%22%3A%22R%22%2C%22unit%22%3A%22N%22%7D",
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
      "explanation": "<div>Let P and Q be the smaller and larger magnitudes respectively.</div><div>\\(\\displaystyle\\begin{aligned}P+Q&amp;=16\\\\[5pt]R&amp;=8\\end{aligned}\\)</div><div>The resultant is perpendicular to P, so P and R form the two perpendicular sides of a right triangle. Q is its hypotenuse.</div><div>\\(\\displaystyle\\begin{aligned}Q^2&amp;=P^2+R^2\\\\[5pt]Q^2-P^2&amp;=R^2\\\\[5pt](Q-P)(Q+P)&amp;=8^2\\\\[5pt](Q-P)\\times16&amp;=64\\\\[5pt]Q-P&amp;=\\frac{64}{16}\\\\[5pt]&amp;=4\\end{aligned}\\)</div><div>Subtract the difference from the sum.</div><div>\\(\\displaystyle\\begin{aligned}2P&amp;=16-4\\\\[5pt]&amp;=12\\\\[5pt]P&amp;=\\frac{12}{2}\\\\[5pt]&amp;=6\\,\\mathrm N\\end{aligned}\\)</div><div>Now substitute P into the sum.</div><div>\\(\\displaystyle\\begin{aligned}Q&amp;=16-P\\\\[5pt]&amp;=16-6\\\\[5pt]&amp;=10\\,\\mathrm N\\end{aligned}\\)</div>",
      "solutionSteps": [
        "Let P and Q be the smaller and larger magnitudes respectively.",
        "\\(\\displaystyle\\begin{aligned}P+Q&amp;=16\\\\[5pt]R&amp;=8\\end{aligned}\\)",
        "The resultant is perpendicular to P, so P and R form the two perpendicular sides of a right triangle. Q is its hypotenuse.",
        "\\(\\displaystyle\\begin{aligned}Q^2&amp;=P^2+R^2\\\\[5pt]Q^2-P^2&amp;=R^2\\\\[5pt](Q-P)(Q+P)&amp;=8^2\\\\[5pt](Q-P)\\times16&amp;=64\\\\[5pt]Q-P&amp;=\\frac{64}{16}\\\\[5pt]&amp;=4\\end{aligned}\\)",
        "Subtract the difference from the sum.",
        "\\(\\displaystyle\\begin{aligned}2P&amp;=16-4\\\\[5pt]&amp;=12\\\\[5pt]P&amp;=\\frac{12}{2}\\\\[5pt]&amp;=6\\,\\mathrm N\\end{aligned}\\)",
        "Now substitute P into the sum.",
        "\\(\\displaystyle\\begin{aligned}Q&amp;=16-P\\\\[5pt]&amp;=16-6\\\\[5pt]&amp;=10\\,\\mathrm N\\end{aligned}\\)"
      ],
      "solutionSimulation": "boards/iit-foundation/grade9/ch5/ws1-vector-simulation.html?v=20261214.5&model=%7B%22v%22%3A%5B%5B6%2C0%2C0%5D%2C%5B-5.999999999999998%2C8.000000000000002%2C0%5D%5D%2C%22mode%22%3A%22sum%22%2C%22angle%22%3A126.86989764584402%2C%22showComponents%22%3Atrue%2C%22labels%22%3A%5B%22P%22%2C%22Q%22%5D%2C%22resultLabel%22%3A%22R%22%2C%22unit%22%3A%22N%22%7D",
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
      "explanation": "<div>For a full circle of equally spaced forces, the number of forces would be</div><div>\\(\\displaystyle\\begin{aligned}n&amp;=\\frac{360^\\circ}{30^\\circ}\\\\[5pt]&amp;=12\\end{aligned}\\)</div><div>If all 12 forces of 5 N were present, the vector polygon would close and their sum would be zero.</div><div>\\(\\vec F_1+\\cdots+\\vec F_{12}=\\vec0\\)</div><div>Only 11 forces are present. Rearrange the equation for their sum.</div><div>\\(\\displaystyle\\begin{aligned}\\vec R+\\vec F_{12}&amp;=\\vec0\\\\[5pt]\\vec R&amp;=-\\vec F_{12}\\\\[5pt]|\\vec R|&amp;=|\\vec F_{12}|\\\\[5pt]&amp;=5\\,\\mathrm N\\end{aligned}\\)</div>",
      "solutionSteps": [
        "For a full circle of equally spaced forces, the number of forces would be",
        "\\(\\displaystyle\\begin{aligned}n&amp;=\\frac{360^\\circ}{30^\\circ}\\\\[5pt]&amp;=12\\end{aligned}\\)",
        "If all 12 forces of 5 N were present, the vector polygon would close and their sum would be zero.",
        "\\(\\vec F_1+\\cdots+\\vec F_{12}=\\vec0\\)",
        "Only 11 forces are present. Rearrange the equation for their sum.",
        "\\(\\displaystyle\\begin{aligned}\\vec R+\\vec F_{12}&amp;=\\vec0\\\\[5pt]\\vec R&amp;=-\\vec F_{12}\\\\[5pt]|\\vec R|&amp;=|\\vec F_{12}|\\\\[5pt]&amp;=5\\,\\mathrm N\\end{aligned}\\)"
      ],
      "solutionSimulation": "boards/iit-foundation/grade9/ch5/ws1-vector-simulation.html?v=20261214.5&model=%7B%22mode%22%3A%22polygon%22%2C%22v%22%3A%5B%5B5%2C0%2C0%5D%2C%5B4.330127018922194%2C2.4999999999999996%2C0%5D%2C%5B2.5000000000000004%2C4.330127018922193%2C0%5D%2C%5B0%2C5%2C0%5D%2C%5B-2.499999999999999%2C4.330127018922194%2C0%5D%2C%5B-4.330127018922194%2C2.4999999999999996%2C0%5D%2C%5B-5%2C0%2C0%5D%2C%5B-4.330127018922193%2C-2.5000000000000004%2C0%5D%2C%5B-2.500000000000002%2C-4.330127018922192%2C0%5D%2C%5B0%2C-5%2C0%5D%2C%5B2.5000000000000004%2C-4.330127018922193%2C0%5D%5D%2C%22labels%22%3A%5B%22F%E2%82%81%22%2C%22F%E2%82%82%22%2C%22F%E2%82%83%22%2C%22F%E2%82%84%22%2C%22F%E2%82%85%22%2C%22F%E2%82%86%22%2C%22F%E2%82%87%22%2C%22F%E2%82%88%22%2C%22F%E2%82%89%22%2C%22F%E2%82%81%E2%82%80%22%2C%22F%E2%82%81%E2%82%81%22%5D%2C%22resultLabel%22%3A%22R%22%2C%22unit%22%3A%22N%22%7D",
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
      "explanation": "<div>Let the force magnitudes be x and 2x. The angle is 120°.</div><div>\\(\\displaystyle\\begin{aligned}30^2&amp;=x^2+(2x)^2+2(x)(2x)\\cos120^\\circ\\\\[5pt]900&amp;=x^2+4x^2+4x^2\\left(-\\frac12\\right)\\\\[5pt]&amp;=x^2+4x^2-2x^2\\\\[5pt]&amp;=3x^2\\\\[5pt]x^2&amp;=\\frac{900}3\\\\[5pt]&amp;=300\\\\[5pt]x&amp;=\\sqrt{300}\\\\[5pt]&amp;=\\sqrt{100\\times3}\\\\[5pt]&amp;=10\\sqrt3\\\\[5pt]2x&amp;=2(10\\sqrt3)\\\\[5pt]&amp;=20\\sqrt3\\end{aligned}\\)</div>",
      "solutionSteps": [
        "Let the force magnitudes be x and 2x. The angle is 120°.",
        "\\(\\displaystyle\\begin{aligned}30^2&amp;=x^2+(2x)^2+2(x)(2x)\\cos120^\\circ\\\\[5pt]900&amp;=x^2+4x^2+4x^2\\left(-\\frac12\\right)\\\\[5pt]&amp;=x^2+4x^2-2x^2\\\\[5pt]&amp;=3x^2\\\\[5pt]x^2&amp;=\\frac{900}3\\\\[5pt]&amp;=300\\\\[5pt]x&amp;=\\sqrt{300}\\\\[5pt]&amp;=\\sqrt{100\\times3}\\\\[5pt]&amp;=10\\sqrt3\\\\[5pt]2x&amp;=2(10\\sqrt3)\\\\[5pt]&amp;=20\\sqrt3\\end{aligned}\\)"
      ],
      "solutionSimulation": "boards/iit-foundation/grade9/ch5/ws1-vector-simulation.html?v=20261214.5&model=%7B%22v%22%3A%5B%5B17.32050807568877%2C0%2C0%5D%2C%5B-17.320508075688764%2C30%2C0%5D%5D%2C%22mode%22%3A%22sum%22%2C%22angle%22%3A120%2C%22labels%22%3A%5B%22P%22%2C%22Q%22%5D%2C%22resultLabel%22%3A%22R%22%7D",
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
      "explanation": "<div>The resultant cannot be perpendicular to the 500 gram-weight force: the smaller force cannot cancel its component. It is perpendicular to the 250 gram-weight force.</div><div>\\(\\displaystyle\\begin{aligned}250+500\\cos\\theta&amp;=0\\\\[5pt]500\\cos\\theta&amp;=-250\\\\[5pt]\\cos\\theta&amp;=-\\frac{250}{500}\\\\[5pt]&amp;=-\\frac{\\cancel{250}}{2\\times\\cancel{250}}\\\\[5pt]&amp;=-\\frac12\\\\[5pt]\\theta&amp;=120^\\circ\\end{aligned}\\)</div>",
      "solutionSteps": [
        "The resultant cannot be perpendicular to the 500 gram-weight force: the smaller force cannot cancel its component. It is perpendicular to the 250 gram-weight force.",
        "\\(\\displaystyle\\begin{aligned}250+500\\cos\\theta&amp;=0\\\\[5pt]500\\cos\\theta&amp;=-250\\\\[5pt]\\cos\\theta&amp;=-\\frac{250}{500}\\\\[5pt]&amp;=-\\frac{\\cancel{250}}{2\\times\\cancel{250}}\\\\[5pt]&amp;=-\\frac12\\\\[5pt]\\theta&amp;=120^\\circ\\end{aligned}\\)"
      ],
      "solutionSimulation": "boards/iit-foundation/grade9/ch5/ws1-vector-simulation.html?v=20261214.5&model=%7B%22v%22%3A%5B%5B250%2C0%2C0%5D%2C%5B-249.9999999999999%2C433.01270189221935%2C0%5D%5D%2C%22mode%22%3A%22sum%22%2C%22angle%22%3A120%2C%22showComponents%22%3Atrue%2C%22labels%22%3A%5B%22P%22%2C%22Q%22%5D%2C%22resultLabel%22%3A%22R%22%2C%22unit%22%3A%22gf%22%7D",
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
      "explanation": "<div>Let P be the larger force and Q the smaller force.</div><div>\\(\\displaystyle\\begin{aligned}P+Q&amp;=10\\\\[5pt]P-Q&amp;=6\\end{aligned}\\)</div><div>Add the two equations; the Q terms cancel.</div><div>\\(\\displaystyle\\begin{aligned}P+\\cancel Q+P-\\cancel Q&amp;=10+6\\\\[5pt]2P&amp;=16\\\\[5pt]P&amp;=\\frac{16}2\\\\[5pt]&amp;=8\\,\\mathrm N\\end{aligned}\\)</div><div>Substitute P into the first equation.</div><div>\\(\\displaystyle\\begin{aligned}8+Q&amp;=10\\\\[5pt]Q&amp;=10-8\\\\[5pt]&amp;=2\\,\\mathrm N\\end{aligned}\\)</div><div>Increase both forces by 3 N.</div><div>\\(\\displaystyle\\begin{aligned}P'&amp;=8+3\\\\[5pt]&amp;=11\\,\\mathrm N\\\\[5pt]Q'&amp;=2+3\\\\[5pt]&amp;=5\\,\\mathrm N\\end{aligned}\\)</div><div>For perpendicular forces, apply Pythagoras.</div><div>\\(\\displaystyle\\begin{aligned}R&amp;=\\sqrt{P^2+Q^2}\\\\[5pt]&amp;=\\sqrt{11^2+5^2}\\\\[5pt]&amp;=\\sqrt{121+25}\\\\[5pt]&amp;=\\sqrt{146}\\\\[5pt]&amp;=\\sqrt{146}\\,\\mathrm N\\end{aligned}\\)</div>",
      "solutionSteps": [
        "Let P be the larger force and Q the smaller force.",
        "\\(\\displaystyle\\begin{aligned}P+Q&amp;=10\\\\[5pt]P-Q&amp;=6\\end{aligned}\\)",
        "Add the two equations; the Q terms cancel.",
        "\\(\\displaystyle\\begin{aligned}P+\\cancel Q+P-\\cancel Q&amp;=10+6\\\\[5pt]2P&amp;=16\\\\[5pt]P&amp;=\\frac{16}2\\\\[5pt]&amp;=8\\,\\mathrm N\\end{aligned}\\)",
        "Substitute P into the first equation.",
        "\\(\\displaystyle\\begin{aligned}8+Q&amp;=10\\\\[5pt]Q&amp;=10-8\\\\[5pt]&amp;=2\\,\\mathrm N\\end{aligned}\\)",
        "Increase both forces by 3 N.",
        "\\(\\displaystyle\\begin{aligned}P'&amp;=8+3\\\\[5pt]&amp;=11\\,\\mathrm N\\\\[5pt]Q'&amp;=2+3\\\\[5pt]&amp;=5\\,\\mathrm N\\end{aligned}\\)",
        "For perpendicular forces, apply Pythagoras.",
        "\\(\\displaystyle\\begin{aligned}R&amp;=\\sqrt{P^2+Q^2}\\\\[5pt]&amp;=\\sqrt{11^2+5^2}\\\\[5pt]&amp;=\\sqrt{121+25}\\\\[5pt]&amp;=\\sqrt{146}\\\\[5pt]&amp;=\\sqrt{146}\\,\\mathrm N\\end{aligned}\\)"
      ],
      "solutionSimulation": "boards/iit-foundation/grade9/ch5/ws1-vector-simulation.html?v=20261214.5&model=%7B%22v%22%3A%5B%5B11%2C0%2C0%5D%2C%5B0%2C5%2C0%5D%5D%2C%22mode%22%3A%22sum%22%2C%22angle%22%3A90%2C%22labels%22%3A%5B%22P%22%2C%22Q%22%5D%2C%22resultLabel%22%3A%22R%22%2C%22unit%22%3A%22N%22%7D",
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
      "explanation": "<div>The maximum resultant occurs for forces in the same direction.</div><div>\\(\\displaystyle\\begin{aligned}R_{\\max}&amp;=P+Q\\\\[5pt]&amp;=12+8\\\\[5pt]&amp;=20\\,\\mathrm N\\end{aligned}\\)</div>",
      "solutionSteps": [
        "The maximum resultant occurs for forces in the same direction.",
        "\\(\\displaystyle\\begin{aligned}R_{\\max}&amp;=P+Q\\\\[5pt]&amp;=12+8\\\\[5pt]&amp;=20\\,\\mathrm N\\end{aligned}\\)"
      ],
      "solutionSimulation": "boards/iit-foundation/grade9/ch5/ws1-vector-simulation.html?v=20261214.5&model=%7B%22v%22%3A%5B%5B12%2C0%2C0%5D%2C%5B8%2C0%2C0%5D%5D%2C%22mode%22%3A%22sum%22%2C%22angle%22%3A0%2C%22sweep%22%3Atrue%2C%22labels%22%3A%5B%22P%22%2C%22Q%22%5D%2C%22resultLabel%22%3A%22R%22%2C%22unit%22%3A%22N%22%7D",
      "vectorWorksheetLayout": true,
      "spatialSimulation": false,
      "solutionSummary": "Maximum resultant of 12 N and 8 N."
    }
  ]
};
