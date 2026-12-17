window.mockTestData = {
  "title": "Exponents and Powers",
  "duration": 20,
  "sets": [
    {
      "worksheet": "Chapter Review",
      "title": "Set 1",
      "duration": 20,
      "questions": [
        {
          "topic": "Repeated multiplication",
          "question": "Write \\(2 \\times 2 \\times 2 \\times 2\\) as a power with base 2.",
          "options": {
            "A": "\\(2^{5}\\)",
            "B": "\\(2^{3}\\)",
            "C": "\\(2^{4}\\)",
            "D": "\\(2^{6}\\)"
          },
          "answer": "C",
          "explanation": "2 occurs as a factor 4 times, so the power is \\(2^{4}\\).",
          "difficulty": "Easy"
        },
        {
          "topic": "Order of operations",
          "question": "Evaluate \\(2^{2}+3 \\times 2\\).",
          "options": {
            "A": "\\(10\\)",
            "B": "\\(14\\)",
            "C": "\\(11\\)",
            "D": "\\(7\\)"
          },
          "answer": "A",
          "explanation": "\\(2^{2}+3 \\times 2=4+6=10\\)",
          "difficulty": "Easy"
        },
        {
          "topic": "Zero exponent",
          "question": "Find \\(2^{0}+3^{1}+4^{0}\\).",
          "options": {
            "A": "\\(3\\)",
            "B": "\\(4\\)",
            "C": "\\(9\\)",
            "D": "\\(5\\)"
          },
          "answer": "D",
          "explanation": "Each nonzero base raised to zero gives 1. \\(1+3+1=5\\)",
          "difficulty": "Easy"
        },
        {
          "topic": "Product rule",
          "question": "Simplify \\(p^{3} \\cdot p^{4}\\).",
          "options": {
            "A": "\\(p^{12}\\)",
            "B": "\\(p^{7}\\)",
            "C": "\\(p^{1}\\)",
            "D": "\\(p^{8}\\)"
          },
          "answer": "B",
          "explanation": "Add the exponents of the same base. \\(p^{3+4}=p^{7}\\)",
          "difficulty": "Easy"
        },
        {
          "topic": "Quotient rule",
          "question": "Which power of 3 equals \\(\\frac{3^{8}}{3^{2}}\\)?",
          "options": {
            "A": "\\(3^{10}\\)",
            "B": "\\(3^{2}\\)",
            "C": "\\(3^{6}\\)",
            "D": "\\(3^{8}\\)"
          },
          "answer": "C",
          "explanation": "Subtract the lower exponent. \\(3^{8-2}=3^{6}\\)",
          "difficulty": "Easy"
        },
        {
          "topic": "Signs",
          "question": "Evaluate \\((-2)^{4}\\).",
          "options": {
            "A": "\\(-16\\)",
            "B": "\\(8\\)",
            "C": "\\(-8\\)",
            "D": "\\(16\\)"
          },
          "answer": "D",
          "explanation": "An even number of negative factors gives a positive product. \\(2^{4}=16\\).",
          "difficulty": "Moderate"
        },
        {
          "topic": "Negative exponents",
          "question": "Which fraction equals \\(2^{-3}\\)?",
          "options": {
            "A": "\\(\\frac{1}{8}\\)",
            "B": "\\(\\frac{1}{4}\\)",
            "C": "\\(-\\frac{1}{8}\\)",
            "D": "\\(\\frac{1}{9}\\)"
          },
          "answer": "A",
          "explanation": "\\(2^{-3}=\\frac{1}{2^{3}}=\\frac{1}{8}\\)",
          "difficulty": "Moderate"
        },
        {
          "topic": "Power of a product",
          "question": "Expand \\((2p^{3})^2\\).",
          "options": {
            "A": "\\(2p^{6}\\)",
            "B": "\\(4p^{5}\\)",
            "C": "\\(4p^{6}\\)",
            "D": "\\(4p^{9}\\)"
          },
          "answer": "C",
          "explanation": "Square both factors. \\(2^{2}p^{3 \\times 2}=4p^{6}\\)",
          "difficulty": "Moderate"
        },
        {
          "topic": "Powers of ten",
          "question": "Which number is \\(2.3 \\times 10^{4}\\)?",
          "options": {
            "A": "\\(2300\\)",
            "B": "\\(23000\\)",
            "C": "\\(230000\\)",
            "D": "\\(230\\)"
          },
          "answer": "B",
          "explanation": "Move the decimal point 4 places to the right to get 23000.",
          "difficulty": "Moderate"
        },
        {
          "topic": "Roots",
          "question": "Find the positive value of \\(9^{1/2}+8^{1/3}\\).",
          "options": {
            "A": "\\(5\\)",
            "B": "\\(1\\)",
            "C": "\\(11\\)",
            "D": "\\(6\\)"
          },
          "answer": "A",
          "explanation": "The square root of 9 is 3 and the cube root of 8 is 2. Their sum is 5.",
          "difficulty": "Moderate"
        },
        {
          "topic": "Missing exponent",
          "question": "Find \\(k\\) if \\(2^{k} \\times 2^{3}=2^{9}\\).",
          "options": {
            "A": "\\(5\\)",
            "B": "\\(9\\)",
            "C": "\\(12\\)",
            "D": "\\(6\\)"
          },
          "answer": "D",
          "explanation": "\\(k+3=9,\\quad k=9-3=6\\)",
          "difficulty": "Moderate"
        },
        {
          "topic": "Growth",
          "question": "A sheet is folded in half at each fold. Starting with one layer, how many layers are there after 4 folds?",
          "options": {
            "A": "\\(9\\)",
            "B": "\\(16\\)",
            "C": "\\(8\\)",
            "D": "\\(32\\)"
          },
          "answer": "B",
          "explanation": "Start at 1 and double 4 times. \\(1 \\times 2^{4}=16\\)",
          "difficulty": "Moderate"
        },
        {
          "topic": "Common base",
          "question": "Solve \\(4^{k}=2^{8}\\) for \\(k\\).",
          "options": {
            "A": "\\(8\\)",
            "B": "\\(6\\)",
            "C": "\\(5\\)",
            "D": "\\(4\\)"
          },
          "answer": "D",
          "explanation": "\\(4^{k}=(2^{2})^k=2^{2k}\\). Hence \\(2k=8,\\quad k=4\\).",
          "difficulty": "Challenging"
        },
        {
          "topic": "Fractional exponents",
          "question": "Evaluate \\(8^{2/3}\\).",
          "options": {
            "A": "\\(2\\)",
            "B": "\\(8\\)",
            "C": "\\(4\\)",
            "D": "\\(5\\)"
          },
          "answer": "C",
          "explanation": "Take the cube root first, then square it. \\((\\sqrt[3]{8})^2=2^{2}=4\\)",
          "difficulty": "Challenging"
        },
        {
          "topic": "Combined laws",
          "question": "For \\(p\\ne 0\\), simplify \\(\\frac{(p^{3})^3}{p^{4} \\cdot p^{2}}\\).",
          "options": {
            "A": "\\(p^{3}\\)",
            "B": "\\(p^{5}\\)",
            "C": "\\(p^{15}\\)",
            "D": "\\(p^{7}\\)"
          },
          "answer": "A",
          "explanation": "Multiply exponents in the numerator and add them in the denominator. \\(\\frac{p^{9}}{p^{6}}=p^{9-6}=p^{3}\\)",
          "difficulty": "Challenging"
        }
      ]
    },
    {
      "worksheet": "Chapter Review",
      "title": "Set 2",
      "duration": 20,
      "questions": [
        {
          "topic": "Squares",
          "question": "A square board has 12 rows of 12 tiles. Which expression counts all the tiles?",
          "options": {
            "A": "\\(12^3\\)",
            "B": "\\(12^2\\)",
            "C": "\\(2^{12}\\)",
            "D": "\\(12+12\\)"
          },
          "answer": "B",
          "explanation": "Each of the 12 rows has 12 tiles, so the total is \\(12\\times12=12^2\\).",
          "difficulty": "Easy"
        },
        {
          "topic": "Order of operations",
          "question": "Evaluate \\(3^{2}+4 \\times 2\\).",
          "options": {
            "A": "\\(26\\)",
            "B": "\\(15\\)",
            "C": "\\(13\\)",
            "D": "\\(17\\)"
          },
          "answer": "D",
          "explanation": "\\(3^{2}+4 \\times 2=9+8=17\\)",
          "difficulty": "Easy"
        },
        {
          "topic": "Zero exponent",
          "question": "Find \\(3^{0}+4^{1}+5^{0}\\).",
          "options": {
            "A": "\\(4\\)",
            "B": "\\(5\\)",
            "C": "\\(6\\)",
            "D": "\\(12\\)"
          },
          "answer": "C",
          "explanation": "Each nonzero base raised to zero gives 1. \\(1+4+1=6\\)",
          "difficulty": "Easy"
        },
        {
          "topic": "Product rule",
          "question": "Simplify \\(q^{4} \\cdot q^{5}\\).",
          "options": {
            "A": "\\(q^{9}\\)",
            "B": "\\(q^{20}\\)",
            "C": "\\(q^{1}\\)",
            "D": "\\(q^{10}\\)"
          },
          "answer": "A",
          "explanation": "Add the exponents of the same base. \\(q^{4+5}=q^{9}\\)",
          "difficulty": "Easy"
        },
        {
          "topic": "Quotient rule",
          "question": "Which power of 4 equals \\(\\frac{4^{10}}{4^{3}}\\)?",
          "options": {
            "A": "\\(4^{13}\\)",
            "B": "\\(4^{7}\\)",
            "C": "\\(4^{2}\\)",
            "D": "\\(4^{10}\\)"
          },
          "answer": "B",
          "explanation": "Subtract the lower exponent. \\(4^{10-3}=4^{7}\\)",
          "difficulty": "Easy"
        },
        {
          "topic": "Signs",
          "question": "Evaluate \\((-3)^{3}\\).",
          "options": {
            "A": "\\(27\\)",
            "B": "\\(9\\)",
            "C": "\\(-27\\)",
            "D": "\\(-9\\)"
          },
          "answer": "C",
          "explanation": "An odd number of negative factors gives a negative product. \\(3^{3}=27\\).",
          "difficulty": "Moderate"
        },
        {
          "topic": "Negative exponents",
          "question": "Which fraction equals \\(3^{-3}\\)?",
          "options": {
            "A": "\\(\\frac{1}{9}\\)",
            "B": "\\(-\\frac{1}{27}\\)",
            "C": "\\(\\frac{1}{28}\\)",
            "D": "\\(\\frac{1}{27}\\)"
          },
          "answer": "D",
          "explanation": "\\(3^{-3}=\\frac{1}{3^{3}}=\\frac{1}{27}\\)",
          "difficulty": "Moderate"
        },
        {
          "topic": "Power of a product",
          "question": "Expand \\((3q^{4})^2\\).",
          "options": {
            "A": "\\(3q^{8}\\)",
            "B": "\\(9q^{8}\\)",
            "C": "\\(9q^{6}\\)",
            "D": "\\(9q^{16}\\)"
          },
          "answer": "B",
          "explanation": "Square both factors. \\(3^{2}q^{4 \\times 2}=9q^{8}\\)",
          "difficulty": "Moderate"
        },
        {
          "topic": "Powers of ten",
          "question": "Which number is \\(3.4 \\times 10^{5}\\)?",
          "options": {
            "A": "\\(340000\\)",
            "B": "\\(34000\\)",
            "C": "\\(3400000\\)",
            "D": "\\(3400\\)"
          },
          "answer": "A",
          "explanation": "Move the decimal point 5 places to the right to get 340000.",
          "difficulty": "Moderate"
        },
        {
          "topic": "Roots",
          "question": "Find the positive value of \\(16^{1/2}+27^{1/3}\\).",
          "options": {
            "A": "\\(1\\)",
            "B": "\\(19\\)",
            "C": "\\(8\\)",
            "D": "\\(7\\)"
          },
          "answer": "D",
          "explanation": "The square root of 16 is 4 and the cube root of 27 is 3. Their sum is 7.",
          "difficulty": "Moderate"
        },
        {
          "topic": "Missing exponent",
          "question": "Find \\(k\\) if \\(3^{k} \\times 3^{4}=3^{11}\\).",
          "options": {
            "A": "\\(6\\)",
            "B": "\\(11\\)",
            "C": "\\(7\\)",
            "D": "\\(15\\)"
          },
          "answer": "C",
          "explanation": "\\(k+4=11,\\quad k=11-4=7\\)",
          "difficulty": "Moderate"
        },
        {
          "topic": "Growth",
          "question": "A colony doubles each hour. Starting with one cell, how many cells are there after 5 hours?",
          "options": {
            "A": "\\(32\\)",
            "B": "\\(11\\)",
            "C": "\\(16\\)",
            "D": "\\(64\\)"
          },
          "answer": "A",
          "explanation": "Start at 1 and double 5 times. \\(1 \\times 2^{5}=32\\)",
          "difficulty": "Moderate"
        },
        {
          "topic": "Common base",
          "question": "Solve \\(9^{k}=3^{10}\\) for \\(k\\).",
          "options": {
            "A": "\\(10\\)",
            "B": "\\(8\\)",
            "C": "\\(5\\)",
            "D": "\\(6\\)"
          },
          "answer": "C",
          "explanation": "\\(9^{k}=(3^{2})^k=3^{2k}\\). Hence \\(2k=10,\\quad k=5\\).",
          "difficulty": "Challenging"
        },
        {
          "topic": "Reciprocals",
          "question": "Evaluate \\(\\left(\\frac{2}{3}\\right)^{-2}\\).",
          "options": {
            "A": "\\(\\frac{3}{2}\\)",
            "B": "\\(\\frac{9}{4}\\)",
            "C": "\\(\\frac{4}{9}\\)",
            "D": "\\(-\\frac{4}{9}\\)"
          },
          "answer": "B",
          "explanation": "Invert the fraction and square both parts. \\((3/2)^2=9/4\\).",
          "difficulty": "Challenging"
        },
        {
          "topic": "Combined laws",
          "question": "For \\(q\\ne 0\\), simplify \\(\\frac{(q^{4})^3}{q^{5} \\cdot q^{3}}\\).",
          "options": {
            "A": "\\(q^{7}\\)",
            "B": "\\(q^{20}\\)",
            "C": "\\(q^{9}\\)",
            "D": "\\(q^{4}\\)"
          },
          "answer": "D",
          "explanation": "Multiply exponents in the numerator and add them in the denominator. \\(\\frac{q^{12}}{q^{8}}=q^{12-8}=q^{4}\\)",
          "difficulty": "Challenging"
        }
      ]
    },
    {
      "worksheet": "Chapter Review",
      "title": "Set 3",
      "duration": 20,
      "questions": [
        {
          "topic": "Comparing powers",
          "question": "Which expression has the greatest value?",
          "options": {
            "A": "\\(3^4\\)",
            "B": "\\(4^3\\)",
            "C": "\\(2^6\\)",
            "D": "\\(5^2\\)"
          },
          "answer": "A",
          "explanation": "The values are 81, 64, 64 and 25. The greatest is 81.",
          "difficulty": "Easy"
        },
        {
          "topic": "Order of operations",
          "question": "Evaluate \\(4^{2}+5 \\times 2\\).",
          "options": {
            "A": "\\(42\\)",
            "B": "\\(19\\)",
            "C": "\\(26\\)",
            "D": "\\(21\\)"
          },
          "answer": "C",
          "explanation": "\\(4^{2}+5 \\times 2=16+10=26\\)",
          "difficulty": "Easy"
        },
        {
          "topic": "Zero exponent",
          "question": "Find \\(4^{0}+5^{1}+6^{0}\\).",
          "options": {
            "A": "\\(5\\)",
            "B": "\\(7\\)",
            "C": "\\(6\\)",
            "D": "\\(15\\)"
          },
          "answer": "B",
          "explanation": "Each nonzero base raised to zero gives 1. \\(1+5+1=7\\)",
          "difficulty": "Easy"
        },
        {
          "topic": "Product rule",
          "question": "Simplify \\(r^{5} \\cdot r^{6}\\).",
          "options": {
            "A": "\\(r^{30}\\)",
            "B": "\\(r^{1}\\)",
            "C": "\\(r^{12}\\)",
            "D": "\\(r^{11}\\)"
          },
          "answer": "D",
          "explanation": "Add the exponents of the same base. \\(r^{5+6}=r^{11}\\)",
          "difficulty": "Easy"
        },
        {
          "topic": "Quotient rule",
          "question": "Which power of 5 equals \\(\\frac{5^{12}}{5^{4}}\\)?",
          "options": {
            "A": "\\(5^{8}\\)",
            "B": "\\(5^{16}\\)",
            "C": "\\(5^{2}\\)",
            "D": "\\(5^{12}\\)"
          },
          "answer": "A",
          "explanation": "Subtract the lower exponent. \\(5^{12-4}=5^{8}\\)",
          "difficulty": "Easy"
        },
        {
          "topic": "Signs",
          "question": "Evaluate \\((-4)^{5}\\).",
          "options": {
            "A": "\\(1024\\)",
            "B": "\\(-1024\\)",
            "C": "\\(20\\)",
            "D": "\\(-20\\)"
          },
          "answer": "B",
          "explanation": "An odd number of negative factors gives a negative product. \\(4^{5}=1024\\).",
          "difficulty": "Moderate"
        },
        {
          "topic": "Negative exponents",
          "question": "Which fraction equals \\(4^{-3}\\)?",
          "options": {
            "A": "\\(\\frac{1}{16}\\)",
            "B": "\\(-\\frac{1}{64}\\)",
            "C": "\\(\\frac{1}{64}\\)",
            "D": "\\(\\frac{1}{65}\\)"
          },
          "answer": "C",
          "explanation": "\\(4^{-3}=\\frac{1}{4^{3}}=\\frac{1}{64}\\)",
          "difficulty": "Moderate"
        },
        {
          "topic": "Power of a product",
          "question": "Expand \\((4r^{5})^2\\).",
          "options": {
            "A": "\\(16r^{10}\\)",
            "B": "\\(4r^{10}\\)",
            "C": "\\(16r^{7}\\)",
            "D": "\\(16r^{25}\\)"
          },
          "answer": "A",
          "explanation": "Square both factors. \\(4^{2}r^{5 \\times 2}=16r^{10}\\)",
          "difficulty": "Moderate"
        },
        {
          "topic": "Powers of ten",
          "question": "Which number is \\(4.5 \\times 10^{6}\\)?",
          "options": {
            "A": "\\(450000\\)",
            "B": "\\(45000000\\)",
            "C": "\\(45000\\)",
            "D": "\\(4500000\\)"
          },
          "answer": "D",
          "explanation": "Move the decimal point 6 places to the right to get 4500000.",
          "difficulty": "Moderate"
        },
        {
          "topic": "Roots",
          "question": "Find the positive value of \\(25^{1/2}+64^{1/3}\\).",
          "options": {
            "A": "\\(1\\)",
            "B": "\\(29\\)",
            "C": "\\(9\\)",
            "D": "\\(10\\)"
          },
          "answer": "C",
          "explanation": "The square root of 25 is 5 and the cube root of 64 is 4. Their sum is 9.",
          "difficulty": "Moderate"
        },
        {
          "topic": "Missing exponent",
          "question": "Find \\(k\\) if \\(4^{k} \\times 4^{5}=4^{13}\\).",
          "options": {
            "A": "\\(7\\)",
            "B": "\\(8\\)",
            "C": "\\(13\\)",
            "D": "\\(18\\)"
          },
          "answer": "B",
          "explanation": "\\(k+5=13,\\quad k=13-5=8\\)",
          "difficulty": "Moderate"
        },
        {
          "topic": "Growth",
          "question": "A branch splits into two at each stage. Starting with one tip, how many tips are there after 6 stages?",
          "options": {
            "A": "\\(13\\)",
            "B": "\\(32\\)",
            "C": "\\(128\\)",
            "D": "\\(64\\)"
          },
          "answer": "D",
          "explanation": "Start at 1 and double 6 times. \\(1 \\times 2^{6}=64\\)",
          "difficulty": "Moderate"
        },
        {
          "topic": "Common base",
          "question": "Solve \\(16^{k}=4^{12}\\) for \\(k\\).",
          "options": {
            "A": "\\(12\\)",
            "B": "\\(6\\)",
            "C": "\\(10\\)",
            "D": "\\(7\\)"
          },
          "answer": "B",
          "explanation": "\\(16^{k}=(4^{2})^k=4^{2k}\\). Hence \\(2k=12,\\quad k=6\\).",
          "difficulty": "Challenging"
        },
        {
          "topic": "Area",
          "question": "A square has side \\(2^4\\) cm. How many square centimetres are in its area?",
          "options": {
            "A": "\\(256\\)",
            "B": "\\(32\\)",
            "C": "\\(64\\)",
            "D": "\\(128\\)"
          },
          "answer": "A",
          "explanation": "Area equals side times side. \\(2^4\\times2^4=2^8=256\\).",
          "difficulty": "Challenging"
        },
        {
          "topic": "Combined laws",
          "question": "For \\(r\\ne 0\\), simplify \\(\\frac{(r^{5})^3}{r^{6} \\cdot r^{4}}\\).",
          "options": {
            "A": "\\(r^{9}\\)",
            "B": "\\(r^{25}\\)",
            "C": "\\(r^{5}\\)",
            "D": "\\(r^{11}\\)"
          },
          "answer": "C",
          "explanation": "Multiply exponents in the numerator and add them in the denominator. \\(\\frac{r^{15}}{r^{10}}=r^{15-10}=r^{5}\\)",
          "difficulty": "Challenging"
        }
      ]
    },
    {
      "worksheet": "Chapter Review",
      "title": "Set 4",
      "duration": 20,
      "questions": [
        {
          "topic": "Base and exponent",
          "question": "In which expression is 7 the exponent and 3 the base?",
          "options": {
            "A": "\\(7^3\\)",
            "B": "\\(3\\times7\\)",
            "C": "\\(7+3\\)",
            "D": "\\(3^7\\)"
          },
          "answer": "D",
          "explanation": "The base is the repeated factor. The exponent tells us to use 3 seven times.",
          "difficulty": "Easy"
        },
        {
          "topic": "Order of operations",
          "question": "Evaluate \\(5^{2}+6 \\times 2\\).",
          "options": {
            "A": "\\(62\\)",
            "B": "\\(37\\)",
            "C": "\\(23\\)",
            "D": "\\(31\\)"
          },
          "answer": "B",
          "explanation": "\\(5^{2}+6 \\times 2=25+12=37\\)",
          "difficulty": "Easy"
        },
        {
          "topic": "Zero exponent",
          "question": "Find \\(5^{0}+6^{1}+7^{0}\\).",
          "options": {
            "A": "\\(8\\)",
            "B": "\\(6\\)",
            "C": "\\(7\\)",
            "D": "\\(18\\)"
          },
          "answer": "A",
          "explanation": "Each nonzero base raised to zero gives 1. \\(1+6+1=8\\)",
          "difficulty": "Easy"
        },
        {
          "topic": "Product rule",
          "question": "Simplify \\(s^{6} \\cdot s^{7}\\).",
          "options": {
            "A": "\\(s^{42}\\)",
            "B": "\\(s^{1}\\)",
            "C": "\\(s^{13}\\)",
            "D": "\\(s^{14}\\)"
          },
          "answer": "C",
          "explanation": "Add the exponents of the same base. \\(s^{6+7}=s^{13}\\)",
          "difficulty": "Easy"
        },
        {
          "topic": "Quotient rule",
          "question": "Which power of 6 equals \\(\\frac{6^{14}}{6^{5}}\\)?",
          "options": {
            "A": "\\(6^{19}\\)",
            "B": "\\(6^{2}\\)",
            "C": "\\(6^{14}\\)",
            "D": "\\(6^{9}\\)"
          },
          "answer": "D",
          "explanation": "Subtract the lower exponent. \\(6^{14-5}=6^{9}\\)",
          "difficulty": "Easy"
        },
        {
          "topic": "Signs",
          "question": "Evaluate \\((-5)^{2}\\).",
          "options": {
            "A": "\\(25\\)",
            "B": "\\(-25\\)",
            "C": "\\(10\\)",
            "D": "\\(-10\\)"
          },
          "answer": "A",
          "explanation": "An even number of negative factors gives a positive product. \\(5^{2}=25\\).",
          "difficulty": "Moderate"
        },
        {
          "topic": "Negative exponents",
          "question": "Which fraction equals \\(5^{-3}\\)?",
          "options": {
            "A": "\\(\\frac{1}{25}\\)",
            "B": "\\(\\frac{1}{125}\\)",
            "C": "\\(-\\frac{1}{125}\\)",
            "D": "\\(\\frac{1}{126}\\)"
          },
          "answer": "B",
          "explanation": "\\(5^{-3}=\\frac{1}{5^{3}}=\\frac{1}{125}\\)",
          "difficulty": "Moderate"
        },
        {
          "topic": "Power of a product",
          "question": "Expand \\((5s^{6})^2\\).",
          "options": {
            "A": "\\(5s^{12}\\)",
            "B": "\\(25s^{8}\\)",
            "C": "\\(25s^{36}\\)",
            "D": "\\(25s^{12}\\)"
          },
          "answer": "D",
          "explanation": "Square both factors. \\(5^{2}s^{6 \\times 2}=25s^{12}\\)",
          "difficulty": "Moderate"
        },
        {
          "topic": "Powers of ten",
          "question": "Which number is \\(5.6 \\times 10^{7}\\)?",
          "options": {
            "A": "\\(5600000\\)",
            "B": "\\(560000000\\)",
            "C": "\\(56000000\\)",
            "D": "\\(560000\\)"
          },
          "answer": "C",
          "explanation": "Move the decimal point 7 places to the right to get 56000000.",
          "difficulty": "Moderate"
        },
        {
          "topic": "Roots",
          "question": "Find the positive value of \\(36^{1/2}+125^{1/3}\\).",
          "options": {
            "A": "\\(1\\)",
            "B": "\\(11\\)",
            "C": "\\(41\\)",
            "D": "\\(12\\)"
          },
          "answer": "B",
          "explanation": "The square root of 36 is 6 and the cube root of 125 is 5. Their sum is 11.",
          "difficulty": "Moderate"
        },
        {
          "topic": "Missing exponent",
          "question": "Find \\(k\\) if \\(5^{k} \\times 5^{6}=5^{15}\\).",
          "options": {
            "A": "\\(9\\)",
            "B": "\\(8\\)",
            "C": "\\(15\\)",
            "D": "\\(21\\)"
          },
          "answer": "A",
          "explanation": "\\(k+6=15,\\quad k=15-6=9\\)",
          "difficulty": "Moderate"
        },
        {
          "topic": "Growth",
          "question": "A file is copied so the total doubles each round. Starting with one file, how many files are there after 7 rounds?",
          "options": {
            "A": "\\(15\\)",
            "B": "\\(64\\)",
            "C": "\\(128\\)",
            "D": "\\(256\\)"
          },
          "answer": "C",
          "explanation": "Start at 1 and double 7 times. \\(1 \\times 2^{7}=128\\)",
          "difficulty": "Moderate"
        },
        {
          "topic": "Common base",
          "question": "Solve \\(25^{k}=5^{14}\\) for \\(k\\).",
          "options": {
            "A": "\\(7\\)",
            "B": "\\(14\\)",
            "C": "\\(12\\)",
            "D": "\\(8\\)"
          },
          "answer": "A",
          "explanation": "\\(25^{k}=(5^{2})^k=5^{2k}\\). Hence \\(2k=14,\\quad k=7\\).",
          "difficulty": "Challenging"
        },
        {
          "topic": "Error analysis",
          "question": "Mira writes \\(2^3+2^3=2^6\\). Which power should replace \\(2^6\\)?",
          "options": {
            "A": "\\(2^5\\)",
            "B": "\\(2^9\\)",
            "C": "\\(2^3\\)",
            "D": "\\(2^4\\)"
          },
          "answer": "D",
          "explanation": "Adding two equal terms doubles one term. \\(2\\times2^3=2^4\\).",
          "difficulty": "Challenging"
        },
        {
          "topic": "Combined laws",
          "question": "For \\(s\\ne 0\\), simplify \\(\\frac{(s^{6})^3}{s^{7} \\cdot s^{5}}\\).",
          "options": {
            "A": "\\(s^{11}\\)",
            "B": "\\(s^{6}\\)",
            "C": "\\(s^{30}\\)",
            "D": "\\(s^{13}\\)"
          },
          "answer": "B",
          "explanation": "Multiply exponents in the numerator and add them in the denominator. \\(\\frac{s^{18}}{s^{12}}=s^{18-12}=s^{6}\\)",
          "difficulty": "Challenging"
        }
      ]
    },
    {
      "worksheet": "Chapter Review",
      "title": "Set 5",
      "duration": 20,
      "questions": [
        {
          "topic": "Prime factors",
          "question": "Which product gives the prime factorisation of 72?",
          "options": {
            "A": "\\(2^4\\times3\\)",
            "B": "\\(2\\times3^4\\)",
            "C": "\\(2^3\\times3^2\\)",
            "D": "\\(2^2\\times3^3\\)"
          },
          "answer": "C",
          "explanation": "Divide 72 by 2 three times to get 9. Then \\(9=3^2\\), so \\(72=2^3\\times3^2\\).",
          "difficulty": "Easy"
        },
        {
          "topic": "Order of operations",
          "question": "Evaluate \\(6^{2}+7 \\times 2\\).",
          "options": {
            "A": "\\(50\\)",
            "B": "\\(86\\)",
            "C": "\\(27\\)",
            "D": "\\(43\\)"
          },
          "answer": "A",
          "explanation": "\\(6^{2}+7 \\times 2=36+14=50\\)",
          "difficulty": "Easy"
        },
        {
          "topic": "Zero exponent",
          "question": "Find \\(6^{0}+7^{1}+8^{0}\\).",
          "options": {
            "A": "\\(7\\)",
            "B": "\\(8\\)",
            "C": "\\(21\\)",
            "D": "\\(9\\)"
          },
          "answer": "D",
          "explanation": "Each nonzero base raised to zero gives 1. \\(1+7+1=9\\)",
          "difficulty": "Easy"
        },
        {
          "topic": "Product rule",
          "question": "Simplify \\(t^{7} \\cdot t^{8}\\).",
          "options": {
            "A": "\\(t^{56}\\)",
            "B": "\\(t^{15}\\)",
            "C": "\\(t^{1}\\)",
            "D": "\\(t^{16}\\)"
          },
          "answer": "B",
          "explanation": "Add the exponents of the same base. \\(t^{7+8}=t^{15}\\)",
          "difficulty": "Easy"
        },
        {
          "topic": "Quotient rule",
          "question": "Which power of 7 equals \\(\\frac{7^{16}}{7^{6}}\\)?",
          "options": {
            "A": "\\(7^{22}\\)",
            "B": "\\(7^{2}\\)",
            "C": "\\(7^{10}\\)",
            "D": "\\(7^{16}\\)"
          },
          "answer": "C",
          "explanation": "Subtract the lower exponent. \\(7^{16-6}=7^{10}\\)",
          "difficulty": "Easy"
        },
        {
          "topic": "Signs",
          "question": "Evaluate \\((-6)^{4}\\).",
          "options": {
            "A": "\\(-1296\\)",
            "B": "\\(24\\)",
            "C": "\\(-24\\)",
            "D": "\\(1296\\)"
          },
          "answer": "D",
          "explanation": "An even number of negative factors gives a positive product. \\(6^{4}=1296\\).",
          "difficulty": "Moderate"
        },
        {
          "topic": "Negative exponents",
          "question": "Which fraction equals \\(6^{-3}\\)?",
          "options": {
            "A": "\\(\\frac{1}{216}\\)",
            "B": "\\(\\frac{1}{36}\\)",
            "C": "\\(-\\frac{1}{216}\\)",
            "D": "\\(\\frac{1}{217}\\)"
          },
          "answer": "A",
          "explanation": "\\(6^{-3}=\\frac{1}{6^{3}}=\\frac{1}{216}\\)",
          "difficulty": "Moderate"
        },
        {
          "topic": "Power of a product",
          "question": "Expand \\((6t^{7})^2\\).",
          "options": {
            "A": "\\(6t^{14}\\)",
            "B": "\\(36t^{9}\\)",
            "C": "\\(36t^{14}\\)",
            "D": "\\(36t^{49}\\)"
          },
          "answer": "C",
          "explanation": "Square both factors. \\(6^{2}t^{7 \\times 2}=36t^{14}\\)",
          "difficulty": "Moderate"
        },
        {
          "topic": "Powers of ten",
          "question": "Which number is \\(6.7 \\times 10^{8}\\)?",
          "options": {
            "A": "\\(67000000\\)",
            "B": "\\(670000000\\)",
            "C": "\\(6700000000\\)",
            "D": "\\(6700000\\)"
          },
          "answer": "B",
          "explanation": "Move the decimal point 8 places to the right to get 670000000.",
          "difficulty": "Moderate"
        },
        {
          "topic": "Roots",
          "question": "Find the positive value of \\(49^{1/2}+216^{1/3}\\).",
          "options": {
            "A": "\\(13\\)",
            "B": "\\(1\\)",
            "C": "\\(55\\)",
            "D": "\\(14\\)"
          },
          "answer": "A",
          "explanation": "The square root of 49 is 7 and the cube root of 216 is 6. Their sum is 13.",
          "difficulty": "Moderate"
        },
        {
          "topic": "Missing exponent",
          "question": "Find \\(k\\) if \\(6^{k} \\times 6^{7}=6^{17}\\).",
          "options": {
            "A": "\\(9\\)",
            "B": "\\(17\\)",
            "C": "\\(24\\)",
            "D": "\\(10\\)"
          },
          "answer": "D",
          "explanation": "\\(k+7=17,\\quad k=17-7=10\\)",
          "difficulty": "Moderate"
        },
        {
          "topic": "Growth",
          "question": "A pattern doubles its dots each step. Starting with one dot, how many dots are there after 8 steps?",
          "options": {
            "A": "\\(17\\)",
            "B": "\\(256\\)",
            "C": "\\(128\\)",
            "D": "\\(512\\)"
          },
          "answer": "B",
          "explanation": "Start at 1 and double 8 times. \\(1 \\times 2^{8}=256\\)",
          "difficulty": "Moderate"
        },
        {
          "topic": "Common base",
          "question": "Solve \\(36^{k}=6^{16}\\) for \\(k\\).",
          "options": {
            "A": "\\(16\\)",
            "B": "\\(14\\)",
            "C": "\\(9\\)",
            "D": "\\(8\\)"
          },
          "answer": "D",
          "explanation": "\\(36^{k}=(6^{2})^k=6^{2k}\\). Hence \\(2k=16,\\quad k=8\\).",
          "difficulty": "Challenging"
        },
        {
          "topic": "Place value",
          "question": "How many zeros are at the end of \\(2^7\\times5^5\\) in decimal form?",
          "options": {
            "A": "\\(12\\)",
            "B": "\\(2\\)",
            "C": "\\(5\\)",
            "D": "\\(7\\)"
          },
          "answer": "C",
          "explanation": "Pair each 5 with a 2. This gives \\(2^2\\times10^5=400000\\), with five final zeros.",
          "difficulty": "Challenging"
        },
        {
          "topic": "Combined laws",
          "question": "For \\(t\\ne 0\\), simplify \\(\\frac{(t^{7})^3}{t^{8} \\cdot t^{6}}\\).",
          "options": {
            "A": "\\(t^{7}\\)",
            "B": "\\(t^{13}\\)",
            "C": "\\(t^{35}\\)",
            "D": "\\(t^{15}\\)"
          },
          "answer": "A",
          "explanation": "Multiply exponents in the numerator and add them in the denominator. \\(\\frac{t^{21}}{t^{14}}=t^{21-14}=t^{7}\\)",
          "difficulty": "Challenging"
        }
      ]
    },
    {
      "worksheet": "WS-1",
      "title": "Set 1",
      "duration": 20,
      "questions": [
        {
          "topic": "Product rule",
          "question": "Simplify: \\(p^{4}p^{2}\\)",
          "options": {
            "A": "\\(p^{7}\\)",
            "B": "\\(p^{6}\\)",
            "C": "\\(p^{5}\\)",
            "D": "\\(p^{8}\\)"
          },
          "answer": "B",
          "explanation": "\\(p^{4}p^{2}\\)\n\\(p^{4+2}\\)\n\\(p^{6}\\)",
          "difficulty": "Easy"
        },
        {
          "topic": "Quotient rule",
          "question": "Simplify: \\(\\frac{p^{8}}{p^{3}}\\)",
          "options": {
            "A": "\\(p^{5}\\)",
            "B": "\\(p^{6}\\)",
            "C": "\\(p^{4}\\)",
            "D": "\\(p^{7}\\)"
          },
          "answer": "A",
          "explanation": "\\(\\frac{p^{8}}{p^{3}}\\)\n\\(p^{8-3}\\)\n\\(p^{5}\\)",
          "difficulty": "Easy"
        },
        {
          "topic": "Power rule",
          "question": "Simplify: \\((p^{6})^{4}\\)",
          "options": {
            "A": "\\(p^{25}\\)",
            "B": "\\(p^{23}\\)",
            "C": "\\(p^{26}\\)",
            "D": "\\(p^{24}\\)"
          },
          "answer": "D",
          "explanation": "\\((p^{6})^{4}\\)\n\\(p^{6\\times4}\\)\n\\(p^{24}\\)",
          "difficulty": "Easy"
        },
        {
          "topic": "Fractional powers",
          "question": "Simplify: \\(49^{1/2}\\)",
          "options": {
            "A": "\\(8\\)",
            "B": "\\(6\\)",
            "C": "\\(7\\)",
            "D": "\\(9\\)"
          },
          "answer": "C",
          "explanation": "\\(49^{1/2}\\)\n\\(\\sqrt{7^2}\\)\n\\(7\\)",
          "difficulty": "Easy"
        },
        {
          "topic": "Negative powers",
          "question": "Simplify: \\(8^{-2}\\)",
          "options": {
            "A": "\\(\\frac1{8}\\)",
            "B": "\\(\\frac1{64}\\)",
            "C": "\\(64\\)",
            "D": "\\(8\\)"
          },
          "answer": "B",
          "explanation": "\\(8^{-2}\\)\n\\(\\frac1{8^2}\\)\n\\(\\frac1{64}\\)",
          "difficulty": "Easy"
        },
        {
          "topic": "Product rule",
          "question": "Simplify: \\(p^{9}p^{2}\\)",
          "options": {
            "A": "\\(p^{11}\\)",
            "B": "\\(p^{12}\\)",
            "C": "\\(p^{10}\\)",
            "D": "\\(p^{13}\\)"
          },
          "answer": "A",
          "explanation": "\\(p^{9}p^{2}\\)\n\\(p^{9+2}\\)\n\\(p^{11}\\)",
          "difficulty": "Easy"
        },
        {
          "topic": "Quotient rule",
          "question": "Simplify: \\(\\frac{p^{13}}{p^{3}}\\)",
          "options": {
            "A": "\\(p^{11}\\)",
            "B": "\\(p^{9}\\)",
            "C": "\\(p^{12}\\)",
            "D": "\\(p^{10}\\)"
          },
          "answer": "D",
          "explanation": "\\(\\frac{p^{13}}{p^{3}}\\)\n\\(p^{13-3}\\)\n\\(p^{10}\\)",
          "difficulty": "Easy"
        },
        {
          "topic": "Power rule",
          "question": "Simplify: \\((p^{11})^{4}\\)",
          "options": {
            "A": "\\(p^{45}\\)",
            "B": "\\(p^{43}\\)",
            "C": "\\(p^{44}\\)",
            "D": "\\(p^{46}\\)"
          },
          "answer": "C",
          "explanation": "\\((p^{11})^{4}\\)\n\\(p^{11\\times4}\\)\n\\(p^{44}\\)",
          "difficulty": "Easy"
        },
        {
          "topic": "Fractional powers",
          "question": "Simplify: \\(144^{1/2}\\)",
          "options": {
            "A": "\\(13\\)",
            "B": "\\(12\\)",
            "C": "\\(11\\)",
            "D": "\\(14\\)"
          },
          "answer": "B",
          "explanation": "\\(144^{1/2}\\)\n\\(\\sqrt{12^2}\\)\n\\(12\\)",
          "difficulty": "Easy"
        },
        {
          "topic": "Negative powers",
          "question": "Simplify: \\(13^{-2}\\)",
          "options": {
            "A": "\\(\\frac1{169}\\)",
            "B": "\\(\\frac1{13}\\)",
            "C": "\\(169\\)",
            "D": "\\(13\\)"
          },
          "answer": "A",
          "explanation": "\\(13^{-2}\\)\n\\(\\frac1{13^2}\\)\n\\(\\frac1{169}\\)",
          "difficulty": "Easy"
        },
        {
          "topic": "Product rule",
          "question": "Simplify: \\(p^{14}p^{2}\\)",
          "options": {
            "A": "\\(p^{17}\\)",
            "B": "\\(p^{15}\\)",
            "C": "\\(p^{18}\\)",
            "D": "\\(p^{16}\\)"
          },
          "answer": "D",
          "explanation": "\\(p^{14}p^{2}\\)\n\\(p^{14+2}\\)\n\\(p^{16}\\)",
          "difficulty": "Moderate"
        },
        {
          "topic": "Quotient rule",
          "question": "Simplify: \\(\\frac{p^{18}}{p^{3}}\\)",
          "options": {
            "A": "\\(p^{16}\\)",
            "B": "\\(p^{14}\\)",
            "C": "\\(p^{15}\\)",
            "D": "\\(p^{17}\\)"
          },
          "answer": "C",
          "explanation": "\\(\\frac{p^{18}}{p^{3}}\\)\n\\(p^{18-3}\\)\n\\(p^{15}\\)",
          "difficulty": "Moderate"
        },
        {
          "topic": "Power rule",
          "question": "Simplify: \\((p^{16})^{4}\\)",
          "options": {
            "A": "\\(p^{65}\\)",
            "B": "\\(p^{64}\\)",
            "C": "\\(p^{63}\\)",
            "D": "\\(p^{66}\\)"
          },
          "answer": "B",
          "explanation": "\\((p^{16})^{4}\\)\n\\(p^{16\\times4}\\)\n\\(p^{64}\\)",
          "difficulty": "Moderate"
        },
        {
          "topic": "Fractional powers",
          "question": "Simplify: \\(289^{1/2}\\)",
          "options": {
            "A": "\\(17\\)",
            "B": "\\(18\\)",
            "C": "\\(16\\)",
            "D": "\\(19\\)"
          },
          "answer": "A",
          "explanation": "\\(289^{1/2}\\)\n\\(\\sqrt{17^2}\\)\n\\(17\\)",
          "difficulty": "Moderate"
        },
        {
          "topic": "Negative powers",
          "question": "Simplify: \\(18^{-2}\\)",
          "options": {
            "A": "\\(\\frac1{18}\\)",
            "B": "\\(324\\)",
            "C": "\\(18\\)",
            "D": "\\(\\frac1{324}\\)"
          },
          "answer": "D",
          "explanation": "\\(18^{-2}\\)\n\\(\\frac1{18^2}\\)\n\\(\\frac1{324}\\)",
          "difficulty": "Moderate"
        }
      ]
    },
    {
      "worksheet": "WS-1",
      "title": "Set 2",
      "duration": 20,
      "questions": [
        {
          "topic": "Product rule",
          "question": "Simplify: \\(q^{19}q^{2}\\)",
          "options": {
            "A": "\\(q^{22}\\)",
            "B": "\\(q^{20}\\)",
            "C": "\\(q^{23}\\)",
            "D": "\\(q^{21}\\)"
          },
          "answer": "D",
          "explanation": "\\(q^{19}q^{2}\\)\n\\(q^{19+2}\\)\n\\(q^{21}\\)",
          "difficulty": "Easy"
        },
        {
          "topic": "Quotient rule",
          "question": "Simplify: \\(\\frac{q^{23}}{q^{3}}\\)",
          "options": {
            "A": "\\(q^{21}\\)",
            "B": "\\(q^{19}\\)",
            "C": "\\(q^{20}\\)",
            "D": "\\(q^{22}\\)"
          },
          "answer": "C",
          "explanation": "\\(\\frac{q^{23}}{q^{3}}\\)\n\\(q^{23-3}\\)\n\\(q^{20}\\)",
          "difficulty": "Easy"
        },
        {
          "topic": "Power rule",
          "question": "Simplify: \\((q^{21})^{4}\\)",
          "options": {
            "A": "\\(q^{85}\\)",
            "B": "\\(q^{84}\\)",
            "C": "\\(q^{83}\\)",
            "D": "\\(q^{86}\\)"
          },
          "answer": "B",
          "explanation": "\\((q^{21})^{4}\\)\n\\(q^{21\\times4}\\)\n\\(q^{84}\\)",
          "difficulty": "Easy"
        },
        {
          "topic": "Fractional powers",
          "question": "Simplify: \\(484^{1/2}\\)",
          "options": {
            "A": "\\(22\\)",
            "B": "\\(23\\)",
            "C": "\\(21\\)",
            "D": "\\(24\\)"
          },
          "answer": "A",
          "explanation": "\\(484^{1/2}\\)\n\\(\\sqrt{22^2}\\)\n\\(22\\)",
          "difficulty": "Easy"
        },
        {
          "topic": "Negative powers",
          "question": "Simplify: \\(23^{-2}\\)",
          "options": {
            "A": "\\(\\frac1{23}\\)",
            "B": "\\(529\\)",
            "C": "\\(23\\)",
            "D": "\\(\\frac1{529}\\)"
          },
          "answer": "D",
          "explanation": "\\(23^{-2}\\)\n\\(\\frac1{23^2}\\)\n\\(\\frac1{529}\\)",
          "difficulty": "Easy"
        },
        {
          "topic": "Product rule",
          "question": "Simplify: \\(q^{24}q^{2}\\)",
          "options": {
            "A": "\\(q^{27}\\)",
            "B": "\\(q^{25}\\)",
            "C": "\\(q^{26}\\)",
            "D": "\\(q^{28}\\)"
          },
          "answer": "C",
          "explanation": "\\(q^{24}q^{2}\\)\n\\(q^{24+2}\\)\n\\(q^{26}\\)",
          "difficulty": "Easy"
        },
        {
          "topic": "Quotient rule",
          "question": "Simplify: \\(\\frac{q^{28}}{q^{3}}\\)",
          "options": {
            "A": "\\(q^{26}\\)",
            "B": "\\(q^{25}\\)",
            "C": "\\(q^{24}\\)",
            "D": "\\(q^{27}\\)"
          },
          "answer": "B",
          "explanation": "\\(\\frac{q^{28}}{q^{3}}\\)\n\\(q^{28-3}\\)\n\\(q^{25}\\)",
          "difficulty": "Easy"
        },
        {
          "topic": "Power rule",
          "question": "Simplify: \\((q^{26})^{4}\\)",
          "options": {
            "A": "\\(q^{104}\\)",
            "B": "\\(q^{105}\\)",
            "C": "\\(q^{103}\\)",
            "D": "\\(q^{106}\\)"
          },
          "answer": "A",
          "explanation": "\\((q^{26})^{4}\\)\n\\(q^{26\\times4}\\)\n\\(q^{104}\\)",
          "difficulty": "Easy"
        },
        {
          "topic": "Fractional powers",
          "question": "Simplify: \\(729^{1/2}\\)",
          "options": {
            "A": "\\(28\\)",
            "B": "\\(26\\)",
            "C": "\\(29\\)",
            "D": "\\(27\\)"
          },
          "answer": "D",
          "explanation": "\\(729^{1/2}\\)\n\\(\\sqrt{27^2}\\)\n\\(27\\)",
          "difficulty": "Easy"
        },
        {
          "topic": "Negative powers",
          "question": "Simplify: \\(28^{-2}\\)",
          "options": {
            "A": "\\(\\frac1{28}\\)",
            "B": "\\(784\\)",
            "C": "\\(\\frac1{784}\\)",
            "D": "\\(28\\)"
          },
          "answer": "C",
          "explanation": "\\(28^{-2}\\)\n\\(\\frac1{28^2}\\)\n\\(\\frac1{784}\\)",
          "difficulty": "Easy"
        },
        {
          "topic": "Product rule",
          "question": "Simplify: \\(q^{29}q^{2}\\)",
          "options": {
            "A": "\\(q^{32}\\)",
            "B": "\\(q^{31}\\)",
            "C": "\\(q^{30}\\)",
            "D": "\\(q^{33}\\)"
          },
          "answer": "B",
          "explanation": "\\(q^{29}q^{2}\\)\n\\(q^{29+2}\\)\n\\(q^{31}\\)",
          "difficulty": "Moderate"
        },
        {
          "topic": "Quotient rule",
          "question": "Simplify: \\(\\frac{q^{33}}{q^{3}}\\)",
          "options": {
            "A": "\\(q^{30}\\)",
            "B": "\\(q^{31}\\)",
            "C": "\\(q^{29}\\)",
            "D": "\\(q^{32}\\)"
          },
          "answer": "A",
          "explanation": "\\(\\frac{q^{33}}{q^{3}}\\)\n\\(q^{33-3}\\)\n\\(q^{30}\\)",
          "difficulty": "Moderate"
        },
        {
          "topic": "Power rule",
          "question": "Simplify: \\((q^{31})^{4}\\)",
          "options": {
            "A": "\\(q^{125}\\)",
            "B": "\\(q^{123}\\)",
            "C": "\\(q^{126}\\)",
            "D": "\\(q^{124}\\)"
          },
          "answer": "D",
          "explanation": "\\((q^{31})^{4}\\)\n\\(q^{31\\times4}\\)\n\\(q^{124}\\)",
          "difficulty": "Moderate"
        },
        {
          "topic": "Fractional powers",
          "question": "Simplify: \\(1024^{1/2}\\)",
          "options": {
            "A": "\\(33\\)",
            "B": "\\(31\\)",
            "C": "\\(32\\)",
            "D": "\\(34\\)"
          },
          "answer": "C",
          "explanation": "\\(1024^{1/2}\\)\n\\(\\sqrt{32^2}\\)\n\\(32\\)",
          "difficulty": "Moderate"
        },
        {
          "topic": "Negative powers",
          "question": "Simplify: \\(33^{-2}\\)",
          "options": {
            "A": "\\(\\frac1{33}\\)",
            "B": "\\(\\frac1{1089}\\)",
            "C": "\\(1089\\)",
            "D": "\\(33\\)"
          },
          "answer": "B",
          "explanation": "\\(33^{-2}\\)\n\\(\\frac1{33^2}\\)\n\\(\\frac1{1089}\\)",
          "difficulty": "Moderate"
        }
      ]
    },
    {
      "worksheet": "WS-1",
      "title": "Set 3",
      "duration": 20,
      "questions": [
        {
          "topic": "Product rule",
          "question": "Simplify: \\(r^{34}r^{2}\\)",
          "options": {
            "A": "\\(r^{37}\\)",
            "B": "\\(r^{36}\\)",
            "C": "\\(r^{35}\\)",
            "D": "\\(r^{38}\\)"
          },
          "answer": "B",
          "explanation": "\\(r^{34}r^{2}\\)\n\\(r^{34+2}\\)\n\\(r^{36}\\)",
          "difficulty": "Easy"
        },
        {
          "topic": "Quotient rule",
          "question": "Simplify: \\(\\frac{r^{38}}{r^{3}}\\)",
          "options": {
            "A": "\\(r^{35}\\)",
            "B": "\\(r^{36}\\)",
            "C": "\\(r^{34}\\)",
            "D": "\\(r^{37}\\)"
          },
          "answer": "A",
          "explanation": "\\(\\frac{r^{38}}{r^{3}}\\)\n\\(r^{38-3}\\)\n\\(r^{35}\\)",
          "difficulty": "Easy"
        },
        {
          "topic": "Power rule",
          "question": "Simplify: \\((r^{36})^{4}\\)",
          "options": {
            "A": "\\(r^{145}\\)",
            "B": "\\(r^{143}\\)",
            "C": "\\(r^{146}\\)",
            "D": "\\(r^{144}\\)"
          },
          "answer": "D",
          "explanation": "\\((r^{36})^{4}\\)\n\\(r^{36\\times4}\\)\n\\(r^{144}\\)",
          "difficulty": "Easy"
        },
        {
          "topic": "Fractional powers",
          "question": "Simplify: \\(1369^{1/2}\\)",
          "options": {
            "A": "\\(38\\)",
            "B": "\\(36\\)",
            "C": "\\(37\\)",
            "D": "\\(39\\)"
          },
          "answer": "C",
          "explanation": "\\(1369^{1/2}\\)\n\\(\\sqrt{37^2}\\)\n\\(37\\)",
          "difficulty": "Easy"
        },
        {
          "topic": "Negative powers",
          "question": "Simplify: \\(38^{-2}\\)",
          "options": {
            "A": "\\(\\frac1{38}\\)",
            "B": "\\(\\frac1{1444}\\)",
            "C": "\\(1444\\)",
            "D": "\\(38\\)"
          },
          "answer": "B",
          "explanation": "\\(38^{-2}\\)\n\\(\\frac1{38^2}\\)\n\\(\\frac1{1444}\\)",
          "difficulty": "Easy"
        },
        {
          "topic": "Product rule",
          "question": "Simplify: \\(r^{39}r^{2}\\)",
          "options": {
            "A": "\\(r^{41}\\)",
            "B": "\\(r^{42}\\)",
            "C": "\\(r^{40}\\)",
            "D": "\\(r^{43}\\)"
          },
          "answer": "A",
          "explanation": "\\(r^{39}r^{2}\\)\n\\(r^{39+2}\\)\n\\(r^{41}\\)",
          "difficulty": "Easy"
        },
        {
          "topic": "Quotient rule",
          "question": "Simplify: \\(\\frac{r^{43}}{r^{3}}\\)",
          "options": {
            "A": "\\(r^{41}\\)",
            "B": "\\(r^{39}\\)",
            "C": "\\(r^{42}\\)",
            "D": "\\(r^{40}\\)"
          },
          "answer": "D",
          "explanation": "\\(\\frac{r^{43}}{r^{3}}\\)\n\\(r^{43-3}\\)\n\\(r^{40}\\)",
          "difficulty": "Easy"
        },
        {
          "topic": "Power rule",
          "question": "Simplify: \\((r^{41})^{4}\\)",
          "options": {
            "A": "\\(r^{165}\\)",
            "B": "\\(r^{163}\\)",
            "C": "\\(r^{164}\\)",
            "D": "\\(r^{166}\\)"
          },
          "answer": "C",
          "explanation": "\\((r^{41})^{4}\\)\n\\(r^{41\\times4}\\)\n\\(r^{164}\\)",
          "difficulty": "Easy"
        },
        {
          "topic": "Fractional powers",
          "question": "Simplify: \\(1764^{1/2}\\)",
          "options": {
            "A": "\\(43\\)",
            "B": "\\(42\\)",
            "C": "\\(41\\)",
            "D": "\\(44\\)"
          },
          "answer": "B",
          "explanation": "\\(1764^{1/2}\\)\n\\(\\sqrt{42^2}\\)\n\\(42\\)",
          "difficulty": "Easy"
        },
        {
          "topic": "Negative powers",
          "question": "Simplify: \\(43^{-2}\\)",
          "options": {
            "A": "\\(\\frac1{1849}\\)",
            "B": "\\(\\frac1{43}\\)",
            "C": "\\(1849\\)",
            "D": "\\(43\\)"
          },
          "answer": "A",
          "explanation": "\\(43^{-2}\\)\n\\(\\frac1{43^2}\\)\n\\(\\frac1{1849}\\)",
          "difficulty": "Easy"
        },
        {
          "topic": "Product rule",
          "question": "Simplify: \\(r^{44}r^{2}\\)",
          "options": {
            "A": "\\(r^{47}\\)",
            "B": "\\(r^{45}\\)",
            "C": "\\(r^{48}\\)",
            "D": "\\(r^{46}\\)"
          },
          "answer": "D",
          "explanation": "\\(r^{44}r^{2}\\)\n\\(r^{44+2}\\)\n\\(r^{46}\\)",
          "difficulty": "Moderate"
        },
        {
          "topic": "Quotient rule",
          "question": "Simplify: \\(\\frac{r^{48}}{r^{3}}\\)",
          "options": {
            "A": "\\(r^{46}\\)",
            "B": "\\(r^{44}\\)",
            "C": "\\(r^{45}\\)",
            "D": "\\(r^{47}\\)"
          },
          "answer": "C",
          "explanation": "\\(\\frac{r^{48}}{r^{3}}\\)\n\\(r^{48-3}\\)\n\\(r^{45}\\)",
          "difficulty": "Moderate"
        },
        {
          "topic": "Power rule",
          "question": "Simplify: \\((r^{46})^{4}\\)",
          "options": {
            "A": "\\(r^{185}\\)",
            "B": "\\(r^{184}\\)",
            "C": "\\(r^{183}\\)",
            "D": "\\(r^{186}\\)"
          },
          "answer": "B",
          "explanation": "\\((r^{46})^{4}\\)\n\\(r^{46\\times4}\\)\n\\(r^{184}\\)",
          "difficulty": "Moderate"
        },
        {
          "topic": "Fractional powers",
          "question": "Simplify: \\(2209^{1/2}\\)",
          "options": {
            "A": "\\(47\\)",
            "B": "\\(48\\)",
            "C": "\\(46\\)",
            "D": "\\(49\\)"
          },
          "answer": "A",
          "explanation": "\\(2209^{1/2}\\)\n\\(\\sqrt{47^2}\\)\n\\(47\\)",
          "difficulty": "Moderate"
        },
        {
          "topic": "Negative powers",
          "question": "Simplify: \\(48^{-2}\\)",
          "options": {
            "A": "\\(\\frac1{48}\\)",
            "B": "\\(2304\\)",
            "C": "\\(48\\)",
            "D": "\\(\\frac1{2304}\\)"
          },
          "answer": "D",
          "explanation": "\\(48^{-2}\\)\n\\(\\frac1{48^2}\\)\n\\(\\frac1{2304}\\)",
          "difficulty": "Moderate"
        }
      ]
    },
    {
      "worksheet": "WS-1",
      "title": "Set 4",
      "duration": 20,
      "questions": [
        {
          "topic": "Product rule",
          "question": "Simplify: \\(t^{49}t^{2}\\)",
          "options": {
            "A": "\\(t^{52}\\)",
            "B": "\\(t^{50}\\)",
            "C": "\\(t^{53}\\)",
            "D": "\\(t^{51}\\)"
          },
          "answer": "D",
          "explanation": "\\(t^{49}t^{2}\\)\n\\(t^{49+2}\\)\n\\(t^{51}\\)",
          "difficulty": "Easy"
        },
        {
          "topic": "Quotient rule",
          "question": "Simplify: \\(\\frac{t^{53}}{t^{3}}\\)",
          "options": {
            "A": "\\(t^{51}\\)",
            "B": "\\(t^{49}\\)",
            "C": "\\(t^{50}\\)",
            "D": "\\(t^{52}\\)"
          },
          "answer": "C",
          "explanation": "\\(\\frac{t^{53}}{t^{3}}\\)\n\\(t^{53-3}\\)\n\\(t^{50}\\)",
          "difficulty": "Easy"
        },
        {
          "topic": "Power rule",
          "question": "Simplify: \\((t^{51})^{4}\\)",
          "options": {
            "A": "\\(t^{205}\\)",
            "B": "\\(t^{204}\\)",
            "C": "\\(t^{203}\\)",
            "D": "\\(t^{206}\\)"
          },
          "answer": "B",
          "explanation": "\\((t^{51})^{4}\\)\n\\(t^{51\\times4}\\)\n\\(t^{204}\\)",
          "difficulty": "Easy"
        },
        {
          "topic": "Fractional powers",
          "question": "Simplify: \\(2704^{1/2}\\)",
          "options": {
            "A": "\\(52\\)",
            "B": "\\(53\\)",
            "C": "\\(51\\)",
            "D": "\\(54\\)"
          },
          "answer": "A",
          "explanation": "\\(2704^{1/2}\\)\n\\(\\sqrt{52^2}\\)\n\\(52\\)",
          "difficulty": "Easy"
        },
        {
          "topic": "Negative powers",
          "question": "Simplify: \\(53^{-2}\\)",
          "options": {
            "A": "\\(\\frac1{53}\\)",
            "B": "\\(2809\\)",
            "C": "\\(53\\)",
            "D": "\\(\\frac1{2809}\\)"
          },
          "answer": "D",
          "explanation": "\\(53^{-2}\\)\n\\(\\frac1{53^2}\\)\n\\(\\frac1{2809}\\)",
          "difficulty": "Easy"
        },
        {
          "topic": "Product rule",
          "question": "Simplify: \\(t^{54}t^{2}\\)",
          "options": {
            "A": "\\(t^{57}\\)",
            "B": "\\(t^{55}\\)",
            "C": "\\(t^{56}\\)",
            "D": "\\(t^{58}\\)"
          },
          "answer": "C",
          "explanation": "\\(t^{54}t^{2}\\)\n\\(t^{54+2}\\)\n\\(t^{56}\\)",
          "difficulty": "Easy"
        },
        {
          "topic": "Quotient rule",
          "question": "Simplify: \\(\\frac{t^{58}}{t^{3}}\\)",
          "options": {
            "A": "\\(t^{56}\\)",
            "B": "\\(t^{55}\\)",
            "C": "\\(t^{54}\\)",
            "D": "\\(t^{57}\\)"
          },
          "answer": "B",
          "explanation": "\\(\\frac{t^{58}}{t^{3}}\\)\n\\(t^{58-3}\\)\n\\(t^{55}\\)",
          "difficulty": "Easy"
        },
        {
          "topic": "Power rule",
          "question": "Simplify: \\((t^{56})^{4}\\)",
          "options": {
            "A": "\\(t^{224}\\)",
            "B": "\\(t^{225}\\)",
            "C": "\\(t^{223}\\)",
            "D": "\\(t^{226}\\)"
          },
          "answer": "A",
          "explanation": "\\((t^{56})^{4}\\)\n\\(t^{56\\times4}\\)\n\\(t^{224}\\)",
          "difficulty": "Easy"
        },
        {
          "topic": "Fractional powers",
          "question": "Simplify: \\(3249^{1/2}\\)",
          "options": {
            "A": "\\(58\\)",
            "B": "\\(56\\)",
            "C": "\\(59\\)",
            "D": "\\(57\\)"
          },
          "answer": "D",
          "explanation": "\\(3249^{1/2}\\)\n\\(\\sqrt{57^2}\\)\n\\(57\\)",
          "difficulty": "Easy"
        },
        {
          "topic": "Negative powers",
          "question": "Simplify: \\(58^{-2}\\)",
          "options": {
            "A": "\\(\\frac1{58}\\)",
            "B": "\\(3364\\)",
            "C": "\\(\\frac1{3364}\\)",
            "D": "\\(58\\)"
          },
          "answer": "C",
          "explanation": "\\(58^{-2}\\)\n\\(\\frac1{58^2}\\)\n\\(\\frac1{3364}\\)",
          "difficulty": "Easy"
        },
        {
          "topic": "Product rule",
          "question": "Simplify: \\(t^{59}t^{2}\\)",
          "options": {
            "A": "\\(t^{62}\\)",
            "B": "\\(t^{61}\\)",
            "C": "\\(t^{60}\\)",
            "D": "\\(t^{63}\\)"
          },
          "answer": "B",
          "explanation": "\\(t^{59}t^{2}\\)\n\\(t^{59+2}\\)\n\\(t^{61}\\)",
          "difficulty": "Moderate"
        },
        {
          "topic": "Quotient rule",
          "question": "Simplify: \\(\\frac{t^{63}}{t^{3}}\\)",
          "options": {
            "A": "\\(t^{60}\\)",
            "B": "\\(t^{61}\\)",
            "C": "\\(t^{59}\\)",
            "D": "\\(t^{62}\\)"
          },
          "answer": "A",
          "explanation": "\\(\\frac{t^{63}}{t^{3}}\\)\n\\(t^{63-3}\\)\n\\(t^{60}\\)",
          "difficulty": "Moderate"
        },
        {
          "topic": "Power rule",
          "question": "Simplify: \\((t^{61})^{4}\\)",
          "options": {
            "A": "\\(t^{245}\\)",
            "B": "\\(t^{243}\\)",
            "C": "\\(t^{246}\\)",
            "D": "\\(t^{244}\\)"
          },
          "answer": "D",
          "explanation": "\\((t^{61})^{4}\\)\n\\(t^{61\\times4}\\)\n\\(t^{244}\\)",
          "difficulty": "Moderate"
        },
        {
          "topic": "Fractional powers",
          "question": "Simplify: \\(3844^{1/2}\\)",
          "options": {
            "A": "\\(63\\)",
            "B": "\\(61\\)",
            "C": "\\(62\\)",
            "D": "\\(64\\)"
          },
          "answer": "C",
          "explanation": "\\(3844^{1/2}\\)\n\\(\\sqrt{62^2}\\)\n\\(62\\)",
          "difficulty": "Moderate"
        },
        {
          "topic": "Negative powers",
          "question": "Simplify: \\(63^{-2}\\)",
          "options": {
            "A": "\\(\\frac1{63}\\)",
            "B": "\\(\\frac1{3969}\\)",
            "C": "\\(3969\\)",
            "D": "\\(63\\)"
          },
          "answer": "B",
          "explanation": "\\(63^{-2}\\)\n\\(\\frac1{63^2}\\)\n\\(\\frac1{3969}\\)",
          "difficulty": "Moderate"
        }
      ]
    },
    {
      "worksheet": "WS-1",
      "title": "Set 5",
      "duration": 20,
      "questions": [
        {
          "topic": "Product rule",
          "question": "Simplify: \\(u^{64}u^{2}\\)",
          "options": {
            "A": "\\(u^{67}\\)",
            "B": "\\(u^{66}\\)",
            "C": "\\(u^{65}\\)",
            "D": "\\(u^{68}\\)"
          },
          "answer": "B",
          "explanation": "\\(u^{64}u^{2}\\)\n\\(u^{64+2}\\)\n\\(u^{66}\\)",
          "difficulty": "Easy"
        },
        {
          "topic": "Quotient rule",
          "question": "Simplify: \\(\\frac{u^{68}}{u^{3}}\\)",
          "options": {
            "A": "\\(u^{65}\\)",
            "B": "\\(u^{66}\\)",
            "C": "\\(u^{64}\\)",
            "D": "\\(u^{67}\\)"
          },
          "answer": "A",
          "explanation": "\\(\\frac{u^{68}}{u^{3}}\\)\n\\(u^{68-3}\\)\n\\(u^{65}\\)",
          "difficulty": "Easy"
        },
        {
          "topic": "Power rule",
          "question": "Simplify: \\((u^{66})^{4}\\)",
          "options": {
            "A": "\\(u^{265}\\)",
            "B": "\\(u^{263}\\)",
            "C": "\\(u^{266}\\)",
            "D": "\\(u^{264}\\)"
          },
          "answer": "D",
          "explanation": "\\((u^{66})^{4}\\)\n\\(u^{66\\times4}\\)\n\\(u^{264}\\)",
          "difficulty": "Easy"
        },
        {
          "topic": "Fractional powers",
          "question": "Simplify: \\(4489^{1/2}\\)",
          "options": {
            "A": "\\(68\\)",
            "B": "\\(66\\)",
            "C": "\\(67\\)",
            "D": "\\(69\\)"
          },
          "answer": "C",
          "explanation": "\\(4489^{1/2}\\)\n\\(\\sqrt{67^2}\\)\n\\(67\\)",
          "difficulty": "Easy"
        },
        {
          "topic": "Negative powers",
          "question": "Simplify: \\(68^{-2}\\)",
          "options": {
            "A": "\\(\\frac1{68}\\)",
            "B": "\\(\\frac1{4624}\\)",
            "C": "\\(4624\\)",
            "D": "\\(68\\)"
          },
          "answer": "B",
          "explanation": "\\(68^{-2}\\)\n\\(\\frac1{68^2}\\)\n\\(\\frac1{4624}\\)",
          "difficulty": "Easy"
        },
        {
          "topic": "Product rule",
          "question": "Simplify: \\(u^{69}u^{2}\\)",
          "options": {
            "A": "\\(u^{71}\\)",
            "B": "\\(u^{72}\\)",
            "C": "\\(u^{70}\\)",
            "D": "\\(u^{73}\\)"
          },
          "answer": "A",
          "explanation": "\\(u^{69}u^{2}\\)\n\\(u^{69+2}\\)\n\\(u^{71}\\)",
          "difficulty": "Easy"
        },
        {
          "topic": "Quotient rule",
          "question": "Simplify: \\(\\frac{u^{73}}{u^{3}}\\)",
          "options": {
            "A": "\\(u^{71}\\)",
            "B": "\\(u^{69}\\)",
            "C": "\\(u^{72}\\)",
            "D": "\\(u^{70}\\)"
          },
          "answer": "D",
          "explanation": "\\(\\frac{u^{73}}{u^{3}}\\)\n\\(u^{73-3}\\)\n\\(u^{70}\\)",
          "difficulty": "Easy"
        },
        {
          "topic": "Power rule",
          "question": "Simplify: \\((u^{71})^{4}\\)",
          "options": {
            "A": "\\(u^{285}\\)",
            "B": "\\(u^{283}\\)",
            "C": "\\(u^{284}\\)",
            "D": "\\(u^{286}\\)"
          },
          "answer": "C",
          "explanation": "\\((u^{71})^{4}\\)\n\\(u^{71\\times4}\\)\n\\(u^{284}\\)",
          "difficulty": "Easy"
        },
        {
          "topic": "Fractional powers",
          "question": "Simplify: \\(5184^{1/2}\\)",
          "options": {
            "A": "\\(73\\)",
            "B": "\\(72\\)",
            "C": "\\(71\\)",
            "D": "\\(74\\)"
          },
          "answer": "B",
          "explanation": "\\(5184^{1/2}\\)\n\\(\\sqrt{72^2}\\)\n\\(72\\)",
          "difficulty": "Easy"
        },
        {
          "topic": "Negative powers",
          "question": "Simplify: \\(73^{-2}\\)",
          "options": {
            "A": "\\(\\frac1{5329}\\)",
            "B": "\\(\\frac1{73}\\)",
            "C": "\\(5329\\)",
            "D": "\\(73\\)"
          },
          "answer": "A",
          "explanation": "\\(73^{-2}\\)\n\\(\\frac1{73^2}\\)\n\\(\\frac1{5329}\\)",
          "difficulty": "Easy"
        },
        {
          "topic": "Product rule",
          "question": "Simplify: \\(u^{74}u^{2}\\)",
          "options": {
            "A": "\\(u^{77}\\)",
            "B": "\\(u^{75}\\)",
            "C": "\\(u^{78}\\)",
            "D": "\\(u^{76}\\)"
          },
          "answer": "D",
          "explanation": "\\(u^{74}u^{2}\\)\n\\(u^{74+2}\\)\n\\(u^{76}\\)",
          "difficulty": "Moderate"
        },
        {
          "topic": "Quotient rule",
          "question": "Simplify: \\(\\frac{u^{78}}{u^{3}}\\)",
          "options": {
            "A": "\\(u^{76}\\)",
            "B": "\\(u^{74}\\)",
            "C": "\\(u^{75}\\)",
            "D": "\\(u^{77}\\)"
          },
          "answer": "C",
          "explanation": "\\(\\frac{u^{78}}{u^{3}}\\)\n\\(u^{78-3}\\)\n\\(u^{75}\\)",
          "difficulty": "Moderate"
        },
        {
          "topic": "Power rule",
          "question": "Simplify: \\((u^{76})^{4}\\)",
          "options": {
            "A": "\\(u^{305}\\)",
            "B": "\\(u^{304}\\)",
            "C": "\\(u^{303}\\)",
            "D": "\\(u^{306}\\)"
          },
          "answer": "B",
          "explanation": "\\((u^{76})^{4}\\)\n\\(u^{76\\times4}\\)\n\\(u^{304}\\)",
          "difficulty": "Moderate"
        },
        {
          "topic": "Fractional powers",
          "question": "Simplify: \\(5929^{1/2}\\)",
          "options": {
            "A": "\\(77\\)",
            "B": "\\(78\\)",
            "C": "\\(76\\)",
            "D": "\\(79\\)"
          },
          "answer": "A",
          "explanation": "\\(5929^{1/2}\\)\n\\(\\sqrt{77^2}\\)\n\\(77\\)",
          "difficulty": "Moderate"
        },
        {
          "topic": "Negative powers",
          "question": "Simplify: \\(78^{-2}\\)",
          "options": {
            "A": "\\(\\frac1{78}\\)",
            "B": "\\(6084\\)",
            "C": "\\(78\\)",
            "D": "\\(\\frac1{6084}\\)"
          },
          "answer": "D",
          "explanation": "\\(78^{-2}\\)\n\\(\\frac1{78^2}\\)\n\\(\\frac1{6084}\\)",
          "difficulty": "Moderate"
        }
      ]
    },
    {
      "worksheet": "WS-2",
      "title": "Set 1",
      "duration": 20,
      "questions": [
        {
          "topic": "Evaluation",
          "question": "Simplify: \\((-4)^3\\)",
          "options": {
            "A": "\\(64\\)",
            "B": "\\(-16\\)",
            "C": "\\(-64\\)",
            "D": "\\(16\\)"
          },
          "answer": "C",
          "explanation": "\\((-4)^3\\)\n\\((-4)(-4)(-4)\\)\n\\(-64\\)",
          "difficulty": "Easy"
        },
        {
          "topic": "Zero powers",
          "question": "Simplify: \\(5^0+6^0+3\\)",
          "options": {
            "A": "\\(3\\)",
            "B": "\\(5\\)",
            "C": "\\(4\\)",
            "D": "\\(6\\)"
          },
          "answer": "B",
          "explanation": "\\(5^0+6^0+3\\)\n\\(1+1+3\\)\n\\(5\\)",
          "difficulty": "Easy"
        },
        {
          "topic": "Division",
          "question": "Simplify: \\(2^{10}\\div2^{6}\\)",
          "options": {
            "A": "\\(16\\)",
            "B": "\\(32\\)",
            "C": "\\(8\\)",
            "D": "\\(64\\)"
          },
          "answer": "A",
          "explanation": "\\(2^{10}\\div2^{6}\\)\n\\(2^{10-6}\\)\n\\(2^4\\)\n\\(16\\)",
          "difficulty": "Easy"
        },
        {
          "topic": "Powers of ten",
          "question": "Simplify: \\(7\\times10^5\\)",
          "options": {
            "A": "\\(7000000\\)",
            "B": "\\(70000\\)",
            "C": "\\(800000\\)",
            "D": "\\(700000\\)"
          },
          "answer": "D",
          "explanation": "\\(7\\times10^5\\)\n\\(7\\times100000\\)\n\\(700000\\)",
          "difficulty": "Easy"
        },
        {
          "topic": "Power of product",
          "question": "Simplify: \\((8p)^2\\)",
          "options": {
            "A": "\\(8p^2\\)",
            "B": "\\(64p\\)",
            "C": "\\(64p^2\\)",
            "D": "\\(65p^2\\)"
          },
          "answer": "C",
          "explanation": "\\((8p)^2\\)\n\\(8^2p^2\\)\n\\(64p^2\\)",
          "difficulty": "Easy"
        },
        {
          "topic": "Evaluation",
          "question": "Simplify: \\((-9)^3\\)",
          "options": {
            "A": "\\(729\\)",
            "B": "\\(-729\\)",
            "C": "\\(-81\\)",
            "D": "\\(81\\)"
          },
          "answer": "B",
          "explanation": "\\((-9)^3\\)\n\\((-9)(-9)(-9)\\)\n\\(-729\\)",
          "difficulty": "Easy"
        },
        {
          "topic": "Zero powers",
          "question": "Simplify: \\(10^0+11^0+3\\)",
          "options": {
            "A": "\\(5\\)",
            "B": "\\(3\\)",
            "C": "\\(4\\)",
            "D": "\\(6\\)"
          },
          "answer": "A",
          "explanation": "\\(10^0+11^0+3\\)\n\\(1+1+3\\)\n\\(5\\)",
          "difficulty": "Easy"
        },
        {
          "topic": "Division",
          "question": "Simplify: \\(2^{15}\\div2^{11}\\)",
          "options": {
            "A": "\\(32\\)",
            "B": "\\(8\\)",
            "C": "\\(64\\)",
            "D": "\\(16\\)"
          },
          "answer": "D",
          "explanation": "\\(2^{15}\\div2^{11}\\)\n\\(2^{15-11}\\)\n\\(2^4\\)\n\\(16\\)",
          "difficulty": "Easy"
        },
        {
          "topic": "Powers of ten",
          "question": "Simplify: \\(12\\times10^5\\)",
          "options": {
            "A": "\\(12000000\\)",
            "B": "\\(120000\\)",
            "C": "\\(1200000\\)",
            "D": "\\(1300000\\)"
          },
          "answer": "C",
          "explanation": "\\(12\\times10^5\\)\n\\(12\\times100000\\)\n\\(1200000\\)",
          "difficulty": "Easy"
        },
        {
          "topic": "Power of product",
          "question": "Simplify: \\((13p)^2\\)",
          "options": {
            "A": "\\(13p^2\\)",
            "B": "\\(169p^2\\)",
            "C": "\\(169p\\)",
            "D": "\\(170p^2\\)"
          },
          "answer": "B",
          "explanation": "\\((13p)^2\\)\n\\(13^2p^2\\)\n\\(169p^2\\)",
          "difficulty": "Easy"
        },
        {
          "topic": "Evaluation",
          "question": "Simplify: \\((-14)^3\\)",
          "options": {
            "A": "\\(-2744\\)",
            "B": "\\(2744\\)",
            "C": "\\(-196\\)",
            "D": "\\(196\\)"
          },
          "answer": "A",
          "explanation": "\\((-14)^3\\)\n\\((-14)(-14)(-14)\\)\n\\(-2744\\)",
          "difficulty": "Moderate"
        },
        {
          "topic": "Zero powers",
          "question": "Simplify: \\(15^0+16^0+3\\)",
          "options": {
            "A": "\\(3\\)",
            "B": "\\(4\\)",
            "C": "\\(6\\)",
            "D": "\\(5\\)"
          },
          "answer": "D",
          "explanation": "\\(15^0+16^0+3\\)\n\\(1+1+3\\)\n\\(5\\)",
          "difficulty": "Moderate"
        },
        {
          "topic": "Division",
          "question": "Simplify: \\(2^{20}\\div2^{16}\\)",
          "options": {
            "A": "\\(32\\)",
            "B": "\\(8\\)",
            "C": "\\(16\\)",
            "D": "\\(64\\)"
          },
          "answer": "C",
          "explanation": "\\(2^{20}\\div2^{16}\\)\n\\(2^{20-16}\\)\n\\(2^4\\)\n\\(16\\)",
          "difficulty": "Moderate"
        },
        {
          "topic": "Powers of ten",
          "question": "Simplify: \\(17\\times10^5\\)",
          "options": {
            "A": "\\(17000000\\)",
            "B": "\\(1700000\\)",
            "C": "\\(170000\\)",
            "D": "\\(1800000\\)"
          },
          "answer": "B",
          "explanation": "\\(17\\times10^5\\)\n\\(17\\times100000\\)\n\\(1700000\\)",
          "difficulty": "Moderate"
        },
        {
          "topic": "Power of product",
          "question": "Simplify: \\((18p)^2\\)",
          "options": {
            "A": "\\(324p^2\\)",
            "B": "\\(18p^2\\)",
            "C": "\\(324p\\)",
            "D": "\\(325p^2\\)"
          },
          "answer": "A",
          "explanation": "\\((18p)^2\\)\n\\(18^2p^2\\)\n\\(324p^2\\)",
          "difficulty": "Moderate"
        }
      ]
    },
    {
      "worksheet": "WS-2",
      "title": "Set 2",
      "duration": 20,
      "questions": [
        {
          "topic": "Evaluation",
          "question": "Simplify: \\((-19)^3\\)",
          "options": {
            "A": "\\(-6859\\)",
            "B": "\\(6859\\)",
            "C": "\\(-361\\)",
            "D": "\\(361\\)"
          },
          "answer": "A",
          "explanation": "\\((-19)^3\\)\n\\((-19)(-19)(-19)\\)\n\\(-6859\\)",
          "difficulty": "Easy"
        },
        {
          "topic": "Zero powers",
          "question": "Simplify: \\(20^0+21^0+3\\)",
          "options": {
            "A": "\\(3\\)",
            "B": "\\(4\\)",
            "C": "\\(6\\)",
            "D": "\\(5\\)"
          },
          "answer": "D",
          "explanation": "\\(20^0+21^0+3\\)\n\\(1+1+3\\)\n\\(5\\)",
          "difficulty": "Easy"
        },
        {
          "topic": "Division",
          "question": "Simplify: \\(2^{25}\\div2^{21}\\)",
          "options": {
            "A": "\\(32\\)",
            "B": "\\(8\\)",
            "C": "\\(16\\)",
            "D": "\\(64\\)"
          },
          "answer": "C",
          "explanation": "\\(2^{25}\\div2^{21}\\)\n\\(2^{25-21}\\)\n\\(2^4\\)\n\\(16\\)",
          "difficulty": "Easy"
        },
        {
          "topic": "Powers of ten",
          "question": "Simplify: \\(22\\times10^5\\)",
          "options": {
            "A": "\\(22000000\\)",
            "B": "\\(2200000\\)",
            "C": "\\(220000\\)",
            "D": "\\(2300000\\)"
          },
          "answer": "B",
          "explanation": "\\(22\\times10^5\\)\n\\(22\\times100000\\)\n\\(2200000\\)",
          "difficulty": "Easy"
        },
        {
          "topic": "Power of product",
          "question": "Simplify: \\((23q)^2\\)",
          "options": {
            "A": "\\(529q^2\\)",
            "B": "\\(23q^2\\)",
            "C": "\\(529q\\)",
            "D": "\\(530q^2\\)"
          },
          "answer": "A",
          "explanation": "\\((23q)^2\\)\n\\(23^2q^2\\)\n\\(529q^2\\)",
          "difficulty": "Easy"
        },
        {
          "topic": "Evaluation",
          "question": "Simplify: \\((-24)^3\\)",
          "options": {
            "A": "\\(13824\\)",
            "B": "\\(-576\\)",
            "C": "\\(576\\)",
            "D": "\\(-13824\\)"
          },
          "answer": "D",
          "explanation": "\\((-24)^3\\)\n\\((-24)(-24)(-24)\\)\n\\(-13824\\)",
          "difficulty": "Easy"
        },
        {
          "topic": "Zero powers",
          "question": "Simplify: \\(25^0+26^0+3\\)",
          "options": {
            "A": "\\(3\\)",
            "B": "\\(4\\)",
            "C": "\\(5\\)",
            "D": "\\(6\\)"
          },
          "answer": "C",
          "explanation": "\\(25^0+26^0+3\\)\n\\(1+1+3\\)\n\\(5\\)",
          "difficulty": "Easy"
        },
        {
          "topic": "Division",
          "question": "Simplify: \\(2^{30}\\div2^{26}\\)",
          "options": {
            "A": "\\(32\\)",
            "B": "\\(16\\)",
            "C": "\\(8\\)",
            "D": "\\(64\\)"
          },
          "answer": "B",
          "explanation": "\\(2^{30}\\div2^{26}\\)\n\\(2^{30-26}\\)\n\\(2^4\\)\n\\(16\\)",
          "difficulty": "Easy"
        },
        {
          "topic": "Powers of ten",
          "question": "Simplify: \\(27\\times10^5\\)",
          "options": {
            "A": "\\(2700000\\)",
            "B": "\\(27000000\\)",
            "C": "\\(270000\\)",
            "D": "\\(2800000\\)"
          },
          "answer": "A",
          "explanation": "\\(27\\times10^5\\)\n\\(27\\times100000\\)\n\\(2700000\\)",
          "difficulty": "Easy"
        },
        {
          "topic": "Power of product",
          "question": "Simplify: \\((28q)^2\\)",
          "options": {
            "A": "\\(28q^2\\)",
            "B": "\\(784q\\)",
            "C": "\\(785q^2\\)",
            "D": "\\(784q^2\\)"
          },
          "answer": "D",
          "explanation": "\\((28q)^2\\)\n\\(28^2q^2\\)\n\\(784q^2\\)",
          "difficulty": "Easy"
        },
        {
          "topic": "Evaluation",
          "question": "Simplify: \\((-29)^3\\)",
          "options": {
            "A": "\\(24389\\)",
            "B": "\\(-841\\)",
            "C": "\\(-24389\\)",
            "D": "\\(841\\)"
          },
          "answer": "C",
          "explanation": "\\((-29)^3\\)\n\\((-29)(-29)(-29)\\)\n\\(-24389\\)",
          "difficulty": "Moderate"
        },
        {
          "topic": "Zero powers",
          "question": "Simplify: \\(30^0+31^0+3\\)",
          "options": {
            "A": "\\(3\\)",
            "B": "\\(5\\)",
            "C": "\\(4\\)",
            "D": "\\(6\\)"
          },
          "answer": "B",
          "explanation": "\\(30^0+31^0+3\\)\n\\(1+1+3\\)\n\\(5\\)",
          "difficulty": "Moderate"
        },
        {
          "topic": "Division",
          "question": "Simplify: \\(2^{35}\\div2^{31}\\)",
          "options": {
            "A": "\\(16\\)",
            "B": "\\(32\\)",
            "C": "\\(8\\)",
            "D": "\\(64\\)"
          },
          "answer": "A",
          "explanation": "\\(2^{35}\\div2^{31}\\)\n\\(2^{35-31}\\)\n\\(2^4\\)\n\\(16\\)",
          "difficulty": "Moderate"
        },
        {
          "topic": "Powers of ten",
          "question": "Simplify: \\(32\\times10^5\\)",
          "options": {
            "A": "\\(32000000\\)",
            "B": "\\(320000\\)",
            "C": "\\(3300000\\)",
            "D": "\\(3200000\\)"
          },
          "answer": "D",
          "explanation": "\\(32\\times10^5\\)\n\\(32\\times100000\\)\n\\(3200000\\)",
          "difficulty": "Moderate"
        },
        {
          "topic": "Power of product",
          "question": "Simplify: \\((33q)^2\\)",
          "options": {
            "A": "\\(33q^2\\)",
            "B": "\\(1089q\\)",
            "C": "\\(1089q^2\\)",
            "D": "\\(1090q^2\\)"
          },
          "answer": "C",
          "explanation": "\\((33q)^2\\)\n\\(33^2q^2\\)\n\\(1089q^2\\)",
          "difficulty": "Moderate"
        }
      ]
    },
    {
      "worksheet": "WS-2",
      "title": "Set 3",
      "duration": 20,
      "questions": [
        {
          "topic": "Evaluation",
          "question": "Simplify: \\((-34)^3\\)",
          "options": {
            "A": "\\(39304\\)",
            "B": "\\(-1156\\)",
            "C": "\\(-39304\\)",
            "D": "\\(1156\\)"
          },
          "answer": "C",
          "explanation": "\\((-34)^3\\)\n\\((-34)(-34)(-34)\\)\n\\(-39304\\)",
          "difficulty": "Easy"
        },
        {
          "topic": "Zero powers",
          "question": "Simplify: \\(35^0+36^0+3\\)",
          "options": {
            "A": "\\(3\\)",
            "B": "\\(5\\)",
            "C": "\\(4\\)",
            "D": "\\(6\\)"
          },
          "answer": "B",
          "explanation": "\\(35^0+36^0+3\\)\n\\(1+1+3\\)\n\\(5\\)",
          "difficulty": "Easy"
        },
        {
          "topic": "Division",
          "question": "Simplify: \\(2^{40}\\div2^{36}\\)",
          "options": {
            "A": "\\(16\\)",
            "B": "\\(32\\)",
            "C": "\\(8\\)",
            "D": "\\(64\\)"
          },
          "answer": "A",
          "explanation": "\\(2^{40}\\div2^{36}\\)\n\\(2^{40-36}\\)\n\\(2^4\\)\n\\(16\\)",
          "difficulty": "Easy"
        },
        {
          "topic": "Powers of ten",
          "question": "Simplify: \\(37\\times10^5\\)",
          "options": {
            "A": "\\(37000000\\)",
            "B": "\\(370000\\)",
            "C": "\\(3800000\\)",
            "D": "\\(3700000\\)"
          },
          "answer": "D",
          "explanation": "\\(37\\times10^5\\)\n\\(37\\times100000\\)\n\\(3700000\\)",
          "difficulty": "Easy"
        },
        {
          "topic": "Power of product",
          "question": "Simplify: \\((38r)^2\\)",
          "options": {
            "A": "\\(38r^2\\)",
            "B": "\\(1444r\\)",
            "C": "\\(1444r^2\\)",
            "D": "\\(1445r^2\\)"
          },
          "answer": "C",
          "explanation": "\\((38r)^2\\)\n\\(38^2r^2\\)\n\\(1444r^2\\)",
          "difficulty": "Easy"
        },
        {
          "topic": "Evaluation",
          "question": "Simplify: \\((-39)^3\\)",
          "options": {
            "A": "\\(59319\\)",
            "B": "\\(-59319\\)",
            "C": "\\(-1521\\)",
            "D": "\\(1521\\)"
          },
          "answer": "B",
          "explanation": "\\((-39)^3\\)\n\\((-39)(-39)(-39)\\)\n\\(-59319\\)",
          "difficulty": "Easy"
        },
        {
          "topic": "Zero powers",
          "question": "Simplify: \\(40^0+41^0+3\\)",
          "options": {
            "A": "\\(5\\)",
            "B": "\\(3\\)",
            "C": "\\(4\\)",
            "D": "\\(6\\)"
          },
          "answer": "A",
          "explanation": "\\(40^0+41^0+3\\)\n\\(1+1+3\\)\n\\(5\\)",
          "difficulty": "Easy"
        },
        {
          "topic": "Division",
          "question": "Simplify: \\(2^{45}\\div2^{41}\\)",
          "options": {
            "A": "\\(32\\)",
            "B": "\\(8\\)",
            "C": "\\(64\\)",
            "D": "\\(16\\)"
          },
          "answer": "D",
          "explanation": "\\(2^{45}\\div2^{41}\\)\n\\(2^{45-41}\\)\n\\(2^4\\)\n\\(16\\)",
          "difficulty": "Easy"
        },
        {
          "topic": "Powers of ten",
          "question": "Simplify: \\(42\\times10^5\\)",
          "options": {
            "A": "\\(42000000\\)",
            "B": "\\(420000\\)",
            "C": "\\(4200000\\)",
            "D": "\\(4300000\\)"
          },
          "answer": "C",
          "explanation": "\\(42\\times10^5\\)\n\\(42\\times100000\\)\n\\(4200000\\)",
          "difficulty": "Easy"
        },
        {
          "topic": "Power of product",
          "question": "Simplify: \\((43r)^2\\)",
          "options": {
            "A": "\\(43r^2\\)",
            "B": "\\(1849r^2\\)",
            "C": "\\(1849r\\)",
            "D": "\\(1850r^2\\)"
          },
          "answer": "B",
          "explanation": "\\((43r)^2\\)\n\\(43^2r^2\\)\n\\(1849r^2\\)",
          "difficulty": "Easy"
        },
        {
          "topic": "Evaluation",
          "question": "Simplify: \\((-44)^3\\)",
          "options": {
            "A": "\\(-85184\\)",
            "B": "\\(85184\\)",
            "C": "\\(-1936\\)",
            "D": "\\(1936\\)"
          },
          "answer": "A",
          "explanation": "\\((-44)^3\\)\n\\((-44)(-44)(-44)\\)\n\\(-85184\\)",
          "difficulty": "Moderate"
        },
        {
          "topic": "Zero powers",
          "question": "Simplify: \\(45^0+46^0+3\\)",
          "options": {
            "A": "\\(3\\)",
            "B": "\\(4\\)",
            "C": "\\(6\\)",
            "D": "\\(5\\)"
          },
          "answer": "D",
          "explanation": "\\(45^0+46^0+3\\)\n\\(1+1+3\\)\n\\(5\\)",
          "difficulty": "Moderate"
        },
        {
          "topic": "Division",
          "question": "Simplify: \\(2^{50}\\div2^{46}\\)",
          "options": {
            "A": "\\(32\\)",
            "B": "\\(8\\)",
            "C": "\\(16\\)",
            "D": "\\(64\\)"
          },
          "answer": "C",
          "explanation": "\\(2^{50}\\div2^{46}\\)\n\\(2^{50-46}\\)\n\\(2^4\\)\n\\(16\\)",
          "difficulty": "Moderate"
        },
        {
          "topic": "Powers of ten",
          "question": "Simplify: \\(47\\times10^5\\)",
          "options": {
            "A": "\\(47000000\\)",
            "B": "\\(4700000\\)",
            "C": "\\(470000\\)",
            "D": "\\(4800000\\)"
          },
          "answer": "B",
          "explanation": "\\(47\\times10^5\\)\n\\(47\\times100000\\)\n\\(4700000\\)",
          "difficulty": "Moderate"
        },
        {
          "topic": "Power of product",
          "question": "Simplify: \\((48r)^2\\)",
          "options": {
            "A": "\\(2304r^2\\)",
            "B": "\\(48r^2\\)",
            "C": "\\(2304r\\)",
            "D": "\\(2305r^2\\)"
          },
          "answer": "A",
          "explanation": "\\((48r)^2\\)\n\\(48^2r^2\\)\n\\(2304r^2\\)",
          "difficulty": "Moderate"
        }
      ]
    },
    {
      "worksheet": "WS-2",
      "title": "Set 4",
      "duration": 20,
      "questions": [
        {
          "topic": "Evaluation",
          "question": "Simplify: \\((-49)^3\\)",
          "options": {
            "A": "\\(-117649\\)",
            "B": "\\(117649\\)",
            "C": "\\(-2401\\)",
            "D": "\\(2401\\)"
          },
          "answer": "A",
          "explanation": "\\((-49)^3\\)\n\\((-49)(-49)(-49)\\)\n\\(-117649\\)",
          "difficulty": "Easy"
        },
        {
          "topic": "Zero powers",
          "question": "Simplify: \\(50^0+51^0+3\\)",
          "options": {
            "A": "\\(3\\)",
            "B": "\\(4\\)",
            "C": "\\(6\\)",
            "D": "\\(5\\)"
          },
          "answer": "D",
          "explanation": "\\(50^0+51^0+3\\)\n\\(1+1+3\\)\n\\(5\\)",
          "difficulty": "Easy"
        },
        {
          "topic": "Division",
          "question": "Simplify: \\(2^{55}\\div2^{51}\\)",
          "options": {
            "A": "\\(32\\)",
            "B": "\\(8\\)",
            "C": "\\(16\\)",
            "D": "\\(64\\)"
          },
          "answer": "C",
          "explanation": "\\(2^{55}\\div2^{51}\\)\n\\(2^{55-51}\\)\n\\(2^4\\)\n\\(16\\)",
          "difficulty": "Easy"
        },
        {
          "topic": "Powers of ten",
          "question": "Simplify: \\(52\\times10^5\\)",
          "options": {
            "A": "\\(52000000\\)",
            "B": "\\(5200000\\)",
            "C": "\\(520000\\)",
            "D": "\\(5300000\\)"
          },
          "answer": "B",
          "explanation": "\\(52\\times10^5\\)\n\\(52\\times100000\\)\n\\(5200000\\)",
          "difficulty": "Easy"
        },
        {
          "topic": "Power of product",
          "question": "Simplify: \\((53t)^2\\)",
          "options": {
            "A": "\\(2809t^2\\)",
            "B": "\\(53t^2\\)",
            "C": "\\(2809t\\)",
            "D": "\\(2810t^2\\)"
          },
          "answer": "A",
          "explanation": "\\((53t)^2\\)\n\\(53^2t^2\\)\n\\(2809t^2\\)",
          "difficulty": "Easy"
        },
        {
          "topic": "Evaluation",
          "question": "Simplify: \\((-54)^3\\)",
          "options": {
            "A": "\\(157464\\)",
            "B": "\\(-2916\\)",
            "C": "\\(2916\\)",
            "D": "\\(-157464\\)"
          },
          "answer": "D",
          "explanation": "\\((-54)^3\\)\n\\((-54)(-54)(-54)\\)\n\\(-157464\\)",
          "difficulty": "Easy"
        },
        {
          "topic": "Zero powers",
          "question": "Simplify: \\(55^0+56^0+3\\)",
          "options": {
            "A": "\\(3\\)",
            "B": "\\(4\\)",
            "C": "\\(5\\)",
            "D": "\\(6\\)"
          },
          "answer": "C",
          "explanation": "\\(55^0+56^0+3\\)\n\\(1+1+3\\)\n\\(5\\)",
          "difficulty": "Easy"
        },
        {
          "topic": "Division",
          "question": "Simplify: \\(2^{60}\\div2^{56}\\)",
          "options": {
            "A": "\\(32\\)",
            "B": "\\(16\\)",
            "C": "\\(8\\)",
            "D": "\\(64\\)"
          },
          "answer": "B",
          "explanation": "\\(2^{60}\\div2^{56}\\)\n\\(2^{60-56}\\)\n\\(2^4\\)\n\\(16\\)",
          "difficulty": "Easy"
        },
        {
          "topic": "Powers of ten",
          "question": "Simplify: \\(57\\times10^5\\)",
          "options": {
            "A": "\\(5700000\\)",
            "B": "\\(57000000\\)",
            "C": "\\(570000\\)",
            "D": "\\(5800000\\)"
          },
          "answer": "A",
          "explanation": "\\(57\\times10^5\\)\n\\(57\\times100000\\)\n\\(5700000\\)",
          "difficulty": "Easy"
        },
        {
          "topic": "Power of product",
          "question": "Simplify: \\((58t)^2\\)",
          "options": {
            "A": "\\(58t^2\\)",
            "B": "\\(3364t\\)",
            "C": "\\(3365t^2\\)",
            "D": "\\(3364t^2\\)"
          },
          "answer": "D",
          "explanation": "\\((58t)^2\\)\n\\(58^2t^2\\)\n\\(3364t^2\\)",
          "difficulty": "Easy"
        },
        {
          "topic": "Evaluation",
          "question": "Simplify: \\((-59)^3\\)",
          "options": {
            "A": "\\(205379\\)",
            "B": "\\(-3481\\)",
            "C": "\\(-205379\\)",
            "D": "\\(3481\\)"
          },
          "answer": "C",
          "explanation": "\\((-59)^3\\)\n\\((-59)(-59)(-59)\\)\n\\(-205379\\)",
          "difficulty": "Moderate"
        },
        {
          "topic": "Zero powers",
          "question": "Simplify: \\(60^0+61^0+3\\)",
          "options": {
            "A": "\\(3\\)",
            "B": "\\(5\\)",
            "C": "\\(4\\)",
            "D": "\\(6\\)"
          },
          "answer": "B",
          "explanation": "\\(60^0+61^0+3\\)\n\\(1+1+3\\)\n\\(5\\)",
          "difficulty": "Moderate"
        },
        {
          "topic": "Division",
          "question": "Simplify: \\(2^{65}\\div2^{61}\\)",
          "options": {
            "A": "\\(16\\)",
            "B": "\\(32\\)",
            "C": "\\(8\\)",
            "D": "\\(64\\)"
          },
          "answer": "A",
          "explanation": "\\(2^{65}\\div2^{61}\\)\n\\(2^{65-61}\\)\n\\(2^4\\)\n\\(16\\)",
          "difficulty": "Moderate"
        },
        {
          "topic": "Powers of ten",
          "question": "Simplify: \\(62\\times10^5\\)",
          "options": {
            "A": "\\(62000000\\)",
            "B": "\\(620000\\)",
            "C": "\\(6300000\\)",
            "D": "\\(6200000\\)"
          },
          "answer": "D",
          "explanation": "\\(62\\times10^5\\)\n\\(62\\times100000\\)\n\\(6200000\\)",
          "difficulty": "Moderate"
        },
        {
          "topic": "Power of product",
          "question": "Simplify: \\((63t)^2\\)",
          "options": {
            "A": "\\(63t^2\\)",
            "B": "\\(3969t\\)",
            "C": "\\(3969t^2\\)",
            "D": "\\(3970t^2\\)"
          },
          "answer": "C",
          "explanation": "\\((63t)^2\\)\n\\(63^2t^2\\)\n\\(3969t^2\\)",
          "difficulty": "Moderate"
        }
      ]
    },
    {
      "worksheet": "WS-2",
      "title": "Set 5",
      "duration": 20,
      "questions": [
        {
          "topic": "Evaluation",
          "question": "Simplify: \\((-64)^3\\)",
          "options": {
            "A": "\\(262144\\)",
            "B": "\\(-4096\\)",
            "C": "\\(-262144\\)",
            "D": "\\(4096\\)"
          },
          "answer": "C",
          "explanation": "\\((-64)^3\\)\n\\((-64)(-64)(-64)\\)\n\\(-262144\\)",
          "difficulty": "Easy"
        },
        {
          "topic": "Zero powers",
          "question": "Simplify: \\(65^0+66^0+3\\)",
          "options": {
            "A": "\\(3\\)",
            "B": "\\(5\\)",
            "C": "\\(4\\)",
            "D": "\\(6\\)"
          },
          "answer": "B",
          "explanation": "\\(65^0+66^0+3\\)\n\\(1+1+3\\)\n\\(5\\)",
          "difficulty": "Easy"
        },
        {
          "topic": "Division",
          "question": "Simplify: \\(2^{70}\\div2^{66}\\)",
          "options": {
            "A": "\\(16\\)",
            "B": "\\(32\\)",
            "C": "\\(8\\)",
            "D": "\\(64\\)"
          },
          "answer": "A",
          "explanation": "\\(2^{70}\\div2^{66}\\)\n\\(2^{70-66}\\)\n\\(2^4\\)\n\\(16\\)",
          "difficulty": "Easy"
        },
        {
          "topic": "Powers of ten",
          "question": "Simplify: \\(67\\times10^5\\)",
          "options": {
            "A": "\\(67000000\\)",
            "B": "\\(670000\\)",
            "C": "\\(6800000\\)",
            "D": "\\(6700000\\)"
          },
          "answer": "D",
          "explanation": "\\(67\\times10^5\\)\n\\(67\\times100000\\)\n\\(6700000\\)",
          "difficulty": "Easy"
        },
        {
          "topic": "Power of product",
          "question": "Simplify: \\((68u)^2\\)",
          "options": {
            "A": "\\(68u^2\\)",
            "B": "\\(4624u\\)",
            "C": "\\(4624u^2\\)",
            "D": "\\(4625u^2\\)"
          },
          "answer": "C",
          "explanation": "\\((68u)^2\\)\n\\(68^2u^2\\)\n\\(4624u^2\\)",
          "difficulty": "Easy"
        },
        {
          "topic": "Evaluation",
          "question": "Simplify: \\((-69)^3\\)",
          "options": {
            "A": "\\(328509\\)",
            "B": "\\(-328509\\)",
            "C": "\\(-4761\\)",
            "D": "\\(4761\\)"
          },
          "answer": "B",
          "explanation": "\\((-69)^3\\)\n\\((-69)(-69)(-69)\\)\n\\(-328509\\)",
          "difficulty": "Easy"
        },
        {
          "topic": "Zero powers",
          "question": "Simplify: \\(70^0+71^0+3\\)",
          "options": {
            "A": "\\(5\\)",
            "B": "\\(3\\)",
            "C": "\\(4\\)",
            "D": "\\(6\\)"
          },
          "answer": "A",
          "explanation": "\\(70^0+71^0+3\\)\n\\(1+1+3\\)\n\\(5\\)",
          "difficulty": "Easy"
        },
        {
          "topic": "Division",
          "question": "Simplify: \\(2^{75}\\div2^{71}\\)",
          "options": {
            "A": "\\(32\\)",
            "B": "\\(8\\)",
            "C": "\\(64\\)",
            "D": "\\(16\\)"
          },
          "answer": "D",
          "explanation": "\\(2^{75}\\div2^{71}\\)\n\\(2^{75-71}\\)\n\\(2^4\\)\n\\(16\\)",
          "difficulty": "Easy"
        },
        {
          "topic": "Powers of ten",
          "question": "Simplify: \\(72\\times10^5\\)",
          "options": {
            "A": "\\(72000000\\)",
            "B": "\\(720000\\)",
            "C": "\\(7200000\\)",
            "D": "\\(7300000\\)"
          },
          "answer": "C",
          "explanation": "\\(72\\times10^5\\)\n\\(72\\times100000\\)\n\\(7200000\\)",
          "difficulty": "Easy"
        },
        {
          "topic": "Power of product",
          "question": "Simplify: \\((73u)^2\\)",
          "options": {
            "A": "\\(73u^2\\)",
            "B": "\\(5329u^2\\)",
            "C": "\\(5329u\\)",
            "D": "\\(5330u^2\\)"
          },
          "answer": "B",
          "explanation": "\\((73u)^2\\)\n\\(73^2u^2\\)\n\\(5329u^2\\)",
          "difficulty": "Easy"
        },
        {
          "topic": "Evaluation",
          "question": "Simplify: \\((-74)^3\\)",
          "options": {
            "A": "\\(-405224\\)",
            "B": "\\(405224\\)",
            "C": "\\(-5476\\)",
            "D": "\\(5476\\)"
          },
          "answer": "A",
          "explanation": "\\((-74)^3\\)\n\\((-74)(-74)(-74)\\)\n\\(-405224\\)",
          "difficulty": "Moderate"
        },
        {
          "topic": "Zero powers",
          "question": "Simplify: \\(75^0+76^0+3\\)",
          "options": {
            "A": "\\(3\\)",
            "B": "\\(4\\)",
            "C": "\\(6\\)",
            "D": "\\(5\\)"
          },
          "answer": "D",
          "explanation": "\\(75^0+76^0+3\\)\n\\(1+1+3\\)\n\\(5\\)",
          "difficulty": "Moderate"
        },
        {
          "topic": "Division",
          "question": "Simplify: \\(2^{80}\\div2^{76}\\)",
          "options": {
            "A": "\\(32\\)",
            "B": "\\(8\\)",
            "C": "\\(16\\)",
            "D": "\\(64\\)"
          },
          "answer": "C",
          "explanation": "\\(2^{80}\\div2^{76}\\)\n\\(2^{80-76}\\)\n\\(2^4\\)\n\\(16\\)",
          "difficulty": "Moderate"
        },
        {
          "topic": "Powers of ten",
          "question": "Simplify: \\(77\\times10^5\\)",
          "options": {
            "A": "\\(77000000\\)",
            "B": "\\(7700000\\)",
            "C": "\\(770000\\)",
            "D": "\\(7800000\\)"
          },
          "answer": "B",
          "explanation": "\\(77\\times10^5\\)\n\\(77\\times100000\\)\n\\(7700000\\)",
          "difficulty": "Moderate"
        },
        {
          "topic": "Power of product",
          "question": "Simplify: \\((78u)^2\\)",
          "options": {
            "A": "\\(6084u^2\\)",
            "B": "\\(78u^2\\)",
            "C": "\\(6084u\\)",
            "D": "\\(6085u^2\\)"
          },
          "answer": "A",
          "explanation": "\\((78u)^2\\)\n\\(78^2u^2\\)\n\\(6084u^2\\)",
          "difficulty": "Moderate"
        }
      ]
    },
    {
      "worksheet": "WS-3",
      "title": "Set 1",
      "duration": 20,
      "questions": [
        {
          "topic": "Equations",
          "question": "Find x: \\(2^{x+4}=2^{6}\\)",
          "options": {
            "A": "\\(3\\)",
            "B": "\\(1\\)",
            "C": "\\(4\\)",
            "D": "\\(2\\)"
          },
          "answer": "D",
          "explanation": "\\(2^{x+4}=2^{6}\\)\n\\(x+4=6\\)\n\\(x=6-4\\)\n\\(x=2\\)",
          "difficulty": "Easy"
        },
        {
          "topic": "Common base",
          "question": "Find x: \\(4^{x+5}=2^{16}\\)",
          "options": {
            "A": "\\(4\\)",
            "B": "\\(2\\)",
            "C": "\\(3\\)",
            "D": "\\(5\\)"
          },
          "answer": "C",
          "explanation": "\\(4^{x+5}=2^{16}\\)\n\\(2^{2(x+5)}=2^{16}\\)\n\\(2x=6\\)\n\\(x=3\\)",
          "difficulty": "Easy"
        },
        {
          "topic": "Roots",
          "question": "Simplify: \\(\\sqrt[3]{216}\\)",
          "options": {
            "A": "\\(7\\)",
            "B": "\\(6\\)",
            "C": "\\(5\\)",
            "D": "\\(8\\)"
          },
          "answer": "B",
          "explanation": "\\(\\sqrt[3]{216}\\)\n\\(\\sqrt[3]{6^3}\\)\n\\(6\\)",
          "difficulty": "Easy"
        },
        {
          "topic": "Reciprocal powers",
          "question": "Simplify: \\(\\left(\\frac{1}{7}\\right)^{-2}\\)",
          "options": {
            "A": "\\(49\\)",
            "B": "\\(7\\)",
            "C": "\\(\\frac1{49}\\)",
            "D": "\\(50\\)"
          },
          "answer": "A",
          "explanation": "\\(\\left(\\frac{1}{7}\\right)^{-2}\\)\n\\(7^2\\)\n\\(49\\)",
          "difficulty": "Easy"
        },
        {
          "topic": "Algebraic powers",
          "question": "Simplify: \\(p^{8n}p^{6n}\\)",
          "options": {
            "A": "\\(p^{15n}\\)",
            "B": "\\(p^{13n}\\)",
            "C": "\\(p^{16n}\\)",
            "D": "\\(p^{14n}\\)"
          },
          "answer": "D",
          "explanation": "\\(p^{8n}p^{6n}\\)\n\\(p^{(8+6)n}\\)\n\\(p^{14n}\\)",
          "difficulty": "Easy"
        },
        {
          "topic": "Equations",
          "question": "Find x: \\(2^{x+9}=2^{11}\\)",
          "options": {
            "A": "\\(3\\)",
            "B": "\\(1\\)",
            "C": "\\(2\\)",
            "D": "\\(4\\)"
          },
          "answer": "C",
          "explanation": "\\(2^{x+9}=2^{11}\\)\n\\(x+9=11\\)\n\\(x=11-9\\)\n\\(x=2\\)",
          "difficulty": "Easy"
        },
        {
          "topic": "Common base",
          "question": "Find x: \\(4^{x+10}=2^{26}\\)",
          "options": {
            "A": "\\(4\\)",
            "B": "\\(3\\)",
            "C": "\\(2\\)",
            "D": "\\(5\\)"
          },
          "answer": "B",
          "explanation": "\\(4^{x+10}=2^{26}\\)\n\\(2^{2(x+10)}=2^{26}\\)\n\\(2x=6\\)\n\\(x=3\\)",
          "difficulty": "Easy"
        },
        {
          "topic": "Roots",
          "question": "Simplify: \\(\\sqrt[3]{1331}\\)",
          "options": {
            "A": "\\(11\\)",
            "B": "\\(12\\)",
            "C": "\\(10\\)",
            "D": "\\(13\\)"
          },
          "answer": "A",
          "explanation": "\\(\\sqrt[3]{1331}\\)\n\\(\\sqrt[3]{11^3}\\)\n\\(11\\)",
          "difficulty": "Easy"
        },
        {
          "topic": "Reciprocal powers",
          "question": "Simplify: \\(\\left(\\frac{1}{12}\\right)^{-2}\\)",
          "options": {
            "A": "\\(12\\)",
            "B": "\\(\\frac1{144}\\)",
            "C": "\\(145\\)",
            "D": "\\(144\\)"
          },
          "answer": "D",
          "explanation": "\\(\\left(\\frac{1}{12}\\right)^{-2}\\)\n\\(12^2\\)\n\\(144\\)",
          "difficulty": "Easy"
        },
        {
          "topic": "Algebraic powers",
          "question": "Simplify: \\(p^{13n}p^{6n}\\)",
          "options": {
            "A": "\\(p^{20n}\\)",
            "B": "\\(p^{18n}\\)",
            "C": "\\(p^{19n}\\)",
            "D": "\\(p^{21n}\\)"
          },
          "answer": "C",
          "explanation": "\\(p^{13n}p^{6n}\\)\n\\(p^{(13+6)n}\\)\n\\(p^{19n}\\)",
          "difficulty": "Easy"
        },
        {
          "topic": "Equations",
          "question": "Find x: \\(2^{x+14}=2^{16}\\)",
          "options": {
            "A": "\\(3\\)",
            "B": "\\(2\\)",
            "C": "\\(1\\)",
            "D": "\\(4\\)"
          },
          "answer": "B",
          "explanation": "\\(2^{x+14}=2^{16}\\)\n\\(x+14=16\\)\n\\(x=16-14\\)\n\\(x=2\\)",
          "difficulty": "Moderate"
        },
        {
          "topic": "Common base",
          "question": "Find x: \\(4^{x+15}=2^{36}\\)",
          "options": {
            "A": "\\(3\\)",
            "B": "\\(4\\)",
            "C": "\\(2\\)",
            "D": "\\(5\\)"
          },
          "answer": "A",
          "explanation": "\\(4^{x+15}=2^{36}\\)\n\\(2^{2(x+15)}=2^{36}\\)\n\\(2x=6\\)\n\\(x=3\\)",
          "difficulty": "Moderate"
        },
        {
          "topic": "Roots",
          "question": "Simplify: \\(\\sqrt[3]{4096}\\)",
          "options": {
            "A": "\\(17\\)",
            "B": "\\(15\\)",
            "C": "\\(18\\)",
            "D": "\\(16\\)"
          },
          "answer": "D",
          "explanation": "\\(\\sqrt[3]{4096}\\)\n\\(\\sqrt[3]{16^3}\\)\n\\(16\\)",
          "difficulty": "Moderate"
        },
        {
          "topic": "Reciprocal powers",
          "question": "Simplify: \\(\\left(\\frac{1}{17}\\right)^{-2}\\)",
          "options": {
            "A": "\\(17\\)",
            "B": "\\(\\frac1{289}\\)",
            "C": "\\(289\\)",
            "D": "\\(290\\)"
          },
          "answer": "C",
          "explanation": "\\(\\left(\\frac{1}{17}\\right)^{-2}\\)\n\\(17^2\\)\n\\(289\\)",
          "difficulty": "Moderate"
        },
        {
          "topic": "Algebraic powers",
          "question": "Simplify: \\(p^{18n}p^{6n}\\)",
          "options": {
            "A": "\\(p^{25n}\\)",
            "B": "\\(p^{24n}\\)",
            "C": "\\(p^{23n}\\)",
            "D": "\\(p^{26n}\\)"
          },
          "answer": "B",
          "explanation": "\\(p^{18n}p^{6n}\\)\n\\(p^{(18+6)n}\\)\n\\(p^{24n}\\)",
          "difficulty": "Moderate"
        }
      ]
    },
    {
      "worksheet": "WS-3",
      "title": "Set 2",
      "duration": 20,
      "questions": [
        {
          "topic": "Equations",
          "question": "Find x: \\(2^{x+19}=2^{21}\\)",
          "options": {
            "A": "\\(3\\)",
            "B": "\\(2\\)",
            "C": "\\(1\\)",
            "D": "\\(4\\)"
          },
          "answer": "B",
          "explanation": "\\(2^{x+19}=2^{21}\\)\n\\(x+19=21\\)\n\\(x=21-19\\)\n\\(x=2\\)",
          "difficulty": "Easy"
        },
        {
          "topic": "Common base",
          "question": "Find x: \\(4^{x+20}=2^{46}\\)",
          "options": {
            "A": "\\(3\\)",
            "B": "\\(4\\)",
            "C": "\\(2\\)",
            "D": "\\(5\\)"
          },
          "answer": "A",
          "explanation": "\\(4^{x+20}=2^{46}\\)\n\\(2^{2(x+20)}=2^{46}\\)\n\\(2x=6\\)\n\\(x=3\\)",
          "difficulty": "Easy"
        },
        {
          "topic": "Roots",
          "question": "Simplify: \\(\\sqrt[3]{9261}\\)",
          "options": {
            "A": "\\(22\\)",
            "B": "\\(20\\)",
            "C": "\\(23\\)",
            "D": "\\(21\\)"
          },
          "answer": "D",
          "explanation": "\\(\\sqrt[3]{9261}\\)\n\\(\\sqrt[3]{21^3}\\)\n\\(21\\)",
          "difficulty": "Easy"
        },
        {
          "topic": "Reciprocal powers",
          "question": "Simplify: \\(\\left(\\frac{1}{22}\\right)^{-2}\\)",
          "options": {
            "A": "\\(22\\)",
            "B": "\\(\\frac1{484}\\)",
            "C": "\\(484\\)",
            "D": "\\(485\\)"
          },
          "answer": "C",
          "explanation": "\\(\\left(\\frac{1}{22}\\right)^{-2}\\)\n\\(22^2\\)\n\\(484\\)",
          "difficulty": "Easy"
        },
        {
          "topic": "Algebraic powers",
          "question": "Simplify: \\(q^{23n}q^{6n}\\)",
          "options": {
            "A": "\\(q^{30n}\\)",
            "B": "\\(q^{29n}\\)",
            "C": "\\(q^{28n}\\)",
            "D": "\\(q^{31n}\\)"
          },
          "answer": "B",
          "explanation": "\\(q^{23n}q^{6n}\\)\n\\(q^{(23+6)n}\\)\n\\(q^{29n}\\)",
          "difficulty": "Easy"
        },
        {
          "topic": "Equations",
          "question": "Find x: \\(2^{x+24}=2^{26}\\)",
          "options": {
            "A": "\\(2\\)",
            "B": "\\(3\\)",
            "C": "\\(1\\)",
            "D": "\\(4\\)"
          },
          "answer": "A",
          "explanation": "\\(2^{x+24}=2^{26}\\)\n\\(x+24=26\\)\n\\(x=26-24\\)\n\\(x=2\\)",
          "difficulty": "Easy"
        },
        {
          "topic": "Common base",
          "question": "Find x: \\(4^{x+25}=2^{56}\\)",
          "options": {
            "A": "\\(4\\)",
            "B": "\\(2\\)",
            "C": "\\(5\\)",
            "D": "\\(3\\)"
          },
          "answer": "D",
          "explanation": "\\(4^{x+25}=2^{56}\\)\n\\(2^{2(x+25)}=2^{56}\\)\n\\(2x=6\\)\n\\(x=3\\)",
          "difficulty": "Easy"
        },
        {
          "topic": "Roots",
          "question": "Simplify: \\(\\sqrt[3]{17576}\\)",
          "options": {
            "A": "\\(27\\)",
            "B": "\\(25\\)",
            "C": "\\(26\\)",
            "D": "\\(28\\)"
          },
          "answer": "C",
          "explanation": "\\(\\sqrt[3]{17576}\\)\n\\(\\sqrt[3]{26^3}\\)\n\\(26\\)",
          "difficulty": "Easy"
        },
        {
          "topic": "Reciprocal powers",
          "question": "Simplify: \\(\\left(\\frac{1}{27}\\right)^{-2}\\)",
          "options": {
            "A": "\\(27\\)",
            "B": "\\(729\\)",
            "C": "\\(\\frac1{729}\\)",
            "D": "\\(730\\)"
          },
          "answer": "B",
          "explanation": "\\(\\left(\\frac{1}{27}\\right)^{-2}\\)\n\\(27^2\\)\n\\(729\\)",
          "difficulty": "Easy"
        },
        {
          "topic": "Algebraic powers",
          "question": "Simplify: \\(q^{28n}q^{6n}\\)",
          "options": {
            "A": "\\(q^{34n}\\)",
            "B": "\\(q^{35n}\\)",
            "C": "\\(q^{33n}\\)",
            "D": "\\(q^{36n}\\)"
          },
          "answer": "A",
          "explanation": "\\(q^{28n}q^{6n}\\)\n\\(q^{(28+6)n}\\)\n\\(q^{34n}\\)",
          "difficulty": "Easy"
        },
        {
          "topic": "Equations",
          "question": "Find x: \\(2^{x+29}=2^{31}\\)",
          "options": {
            "A": "\\(3\\)",
            "B": "\\(1\\)",
            "C": "\\(4\\)",
            "D": "\\(2\\)"
          },
          "answer": "D",
          "explanation": "\\(2^{x+29}=2^{31}\\)\n\\(x+29=31\\)\n\\(x=31-29\\)\n\\(x=2\\)",
          "difficulty": "Moderate"
        },
        {
          "topic": "Common base",
          "question": "Find x: \\(4^{x+30}=2^{66}\\)",
          "options": {
            "A": "\\(4\\)",
            "B": "\\(2\\)",
            "C": "\\(3\\)",
            "D": "\\(5\\)"
          },
          "answer": "C",
          "explanation": "\\(4^{x+30}=2^{66}\\)\n\\(2^{2(x+30)}=2^{66}\\)\n\\(2x=6\\)\n\\(x=3\\)",
          "difficulty": "Moderate"
        },
        {
          "topic": "Roots",
          "question": "Simplify: \\(\\sqrt[3]{29791}\\)",
          "options": {
            "A": "\\(32\\)",
            "B": "\\(31\\)",
            "C": "\\(30\\)",
            "D": "\\(33\\)"
          },
          "answer": "B",
          "explanation": "\\(\\sqrt[3]{29791}\\)\n\\(\\sqrt[3]{31^3}\\)\n\\(31\\)",
          "difficulty": "Moderate"
        },
        {
          "topic": "Reciprocal powers",
          "question": "Simplify: \\(\\left(\\frac{1}{32}\\right)^{-2}\\)",
          "options": {
            "A": "\\(1024\\)",
            "B": "\\(32\\)",
            "C": "\\(\\frac1{1024}\\)",
            "D": "\\(1025\\)"
          },
          "answer": "A",
          "explanation": "\\(\\left(\\frac{1}{32}\\right)^{-2}\\)\n\\(32^2\\)\n\\(1024\\)",
          "difficulty": "Moderate"
        },
        {
          "topic": "Algebraic powers",
          "question": "Simplify: \\(q^{33n}q^{6n}\\)",
          "options": {
            "A": "\\(q^{40n}\\)",
            "B": "\\(q^{38n}\\)",
            "C": "\\(q^{41n}\\)",
            "D": "\\(q^{39n}\\)"
          },
          "answer": "D",
          "explanation": "\\(q^{33n}q^{6n}\\)\n\\(q^{(33+6)n}\\)\n\\(q^{39n}\\)",
          "difficulty": "Moderate"
        }
      ]
    },
    {
      "worksheet": "WS-3",
      "title": "Set 3",
      "duration": 20,
      "questions": [
        {
          "topic": "Equations",
          "question": "Find x: \\(2^{x+34}=2^{36}\\)",
          "options": {
            "A": "\\(3\\)",
            "B": "\\(1\\)",
            "C": "\\(4\\)",
            "D": "\\(2\\)"
          },
          "answer": "D",
          "explanation": "\\(2^{x+34}=2^{36}\\)\n\\(x+34=36\\)\n\\(x=36-34\\)\n\\(x=2\\)",
          "difficulty": "Easy"
        },
        {
          "topic": "Common base",
          "question": "Find x: \\(4^{x+35}=2^{76}\\)",
          "options": {
            "A": "\\(4\\)",
            "B": "\\(2\\)",
            "C": "\\(3\\)",
            "D": "\\(5\\)"
          },
          "answer": "C",
          "explanation": "\\(4^{x+35}=2^{76}\\)\n\\(2^{2(x+35)}=2^{76}\\)\n\\(2x=6\\)\n\\(x=3\\)",
          "difficulty": "Easy"
        },
        {
          "topic": "Roots",
          "question": "Simplify: \\(\\sqrt[3]{46656}\\)",
          "options": {
            "A": "\\(37\\)",
            "B": "\\(36\\)",
            "C": "\\(35\\)",
            "D": "\\(38\\)"
          },
          "answer": "B",
          "explanation": "\\(\\sqrt[3]{46656}\\)\n\\(\\sqrt[3]{36^3}\\)\n\\(36\\)",
          "difficulty": "Easy"
        },
        {
          "topic": "Reciprocal powers",
          "question": "Simplify: \\(\\left(\\frac{1}{37}\\right)^{-2}\\)",
          "options": {
            "A": "\\(1369\\)",
            "B": "\\(37\\)",
            "C": "\\(\\frac1{1369}\\)",
            "D": "\\(1370\\)"
          },
          "answer": "A",
          "explanation": "\\(\\left(\\frac{1}{37}\\right)^{-2}\\)\n\\(37^2\\)\n\\(1369\\)",
          "difficulty": "Easy"
        },
        {
          "topic": "Algebraic powers",
          "question": "Simplify: \\(r^{38n}r^{6n}\\)",
          "options": {
            "A": "\\(r^{45n}\\)",
            "B": "\\(r^{43n}\\)",
            "C": "\\(r^{46n}\\)",
            "D": "\\(r^{44n}\\)"
          },
          "answer": "D",
          "explanation": "\\(r^{38n}r^{6n}\\)\n\\(r^{(38+6)n}\\)\n\\(r^{44n}\\)",
          "difficulty": "Easy"
        },
        {
          "topic": "Equations",
          "question": "Find x: \\(2^{x+39}=2^{41}\\)",
          "options": {
            "A": "\\(3\\)",
            "B": "\\(1\\)",
            "C": "\\(2\\)",
            "D": "\\(4\\)"
          },
          "answer": "C",
          "explanation": "\\(2^{x+39}=2^{41}\\)\n\\(x+39=41\\)\n\\(x=41-39\\)\n\\(x=2\\)",
          "difficulty": "Easy"
        },
        {
          "topic": "Common base",
          "question": "Find x: \\(4^{x+40}=2^{86}\\)",
          "options": {
            "A": "\\(4\\)",
            "B": "\\(3\\)",
            "C": "\\(2\\)",
            "D": "\\(5\\)"
          },
          "answer": "B",
          "explanation": "\\(4^{x+40}=2^{86}\\)\n\\(2^{2(x+40)}=2^{86}\\)\n\\(2x=6\\)\n\\(x=3\\)",
          "difficulty": "Easy"
        },
        {
          "topic": "Roots",
          "question": "Simplify: \\(\\sqrt[3]{68921}\\)",
          "options": {
            "A": "\\(41\\)",
            "B": "\\(42\\)",
            "C": "\\(40\\)",
            "D": "\\(43\\)"
          },
          "answer": "A",
          "explanation": "\\(\\sqrt[3]{68921}\\)\n\\(\\sqrt[3]{41^3}\\)\n\\(41\\)",
          "difficulty": "Easy"
        },
        {
          "topic": "Reciprocal powers",
          "question": "Simplify: \\(\\left(\\frac{1}{42}\\right)^{-2}\\)",
          "options": {
            "A": "\\(42\\)",
            "B": "\\(\\frac1{1764}\\)",
            "C": "\\(1765\\)",
            "D": "\\(1764\\)"
          },
          "answer": "D",
          "explanation": "\\(\\left(\\frac{1}{42}\\right)^{-2}\\)\n\\(42^2\\)\n\\(1764\\)",
          "difficulty": "Easy"
        },
        {
          "topic": "Algebraic powers",
          "question": "Simplify: \\(r^{43n}r^{6n}\\)",
          "options": {
            "A": "\\(r^{50n}\\)",
            "B": "\\(r^{48n}\\)",
            "C": "\\(r^{49n}\\)",
            "D": "\\(r^{51n}\\)"
          },
          "answer": "C",
          "explanation": "\\(r^{43n}r^{6n}\\)\n\\(r^{(43+6)n}\\)\n\\(r^{49n}\\)",
          "difficulty": "Easy"
        },
        {
          "topic": "Equations",
          "question": "Find x: \\(2^{x+44}=2^{46}\\)",
          "options": {
            "A": "\\(3\\)",
            "B": "\\(2\\)",
            "C": "\\(1\\)",
            "D": "\\(4\\)"
          },
          "answer": "B",
          "explanation": "\\(2^{x+44}=2^{46}\\)\n\\(x+44=46\\)\n\\(x=46-44\\)\n\\(x=2\\)",
          "difficulty": "Moderate"
        },
        {
          "topic": "Common base",
          "question": "Find x: \\(4^{x+45}=2^{96}\\)",
          "options": {
            "A": "\\(3\\)",
            "B": "\\(4\\)",
            "C": "\\(2\\)",
            "D": "\\(5\\)"
          },
          "answer": "A",
          "explanation": "\\(4^{x+45}=2^{96}\\)\n\\(2^{2(x+45)}=2^{96}\\)\n\\(2x=6\\)\n\\(x=3\\)",
          "difficulty": "Moderate"
        },
        {
          "topic": "Roots",
          "question": "Simplify: \\(\\sqrt[3]{97336}\\)",
          "options": {
            "A": "\\(47\\)",
            "B": "\\(45\\)",
            "C": "\\(48\\)",
            "D": "\\(46\\)"
          },
          "answer": "D",
          "explanation": "\\(\\sqrt[3]{97336}\\)\n\\(\\sqrt[3]{46^3}\\)\n\\(46\\)",
          "difficulty": "Moderate"
        },
        {
          "topic": "Reciprocal powers",
          "question": "Simplify: \\(\\left(\\frac{1}{47}\\right)^{-2}\\)",
          "options": {
            "A": "\\(47\\)",
            "B": "\\(\\frac1{2209}\\)",
            "C": "\\(2209\\)",
            "D": "\\(2210\\)"
          },
          "answer": "C",
          "explanation": "\\(\\left(\\frac{1}{47}\\right)^{-2}\\)\n\\(47^2\\)\n\\(2209\\)",
          "difficulty": "Moderate"
        },
        {
          "topic": "Algebraic powers",
          "question": "Simplify: \\(r^{48n}r^{6n}\\)",
          "options": {
            "A": "\\(r^{55n}\\)",
            "B": "\\(r^{54n}\\)",
            "C": "\\(r^{53n}\\)",
            "D": "\\(r^{56n}\\)"
          },
          "answer": "B",
          "explanation": "\\(r^{48n}r^{6n}\\)\n\\(r^{(48+6)n}\\)\n\\(r^{54n}\\)",
          "difficulty": "Moderate"
        }
      ]
    },
    {
      "worksheet": "WS-3",
      "title": "Set 4",
      "duration": 20,
      "questions": [
        {
          "topic": "Equations",
          "question": "Find x: \\(2^{x+49}=2^{51}\\)",
          "options": {
            "A": "\\(3\\)",
            "B": "\\(2\\)",
            "C": "\\(1\\)",
            "D": "\\(4\\)"
          },
          "answer": "B",
          "explanation": "\\(2^{x+49}=2^{51}\\)\n\\(x+49=51\\)\n\\(x=51-49\\)\n\\(x=2\\)",
          "difficulty": "Easy"
        },
        {
          "topic": "Common base",
          "question": "Find x: \\(4^{x+50}=2^{106}\\)",
          "options": {
            "A": "\\(3\\)",
            "B": "\\(4\\)",
            "C": "\\(2\\)",
            "D": "\\(5\\)"
          },
          "answer": "A",
          "explanation": "\\(4^{x+50}=2^{106}\\)\n\\(2^{2(x+50)}=2^{106}\\)\n\\(2x=6\\)\n\\(x=3\\)",
          "difficulty": "Easy"
        },
        {
          "topic": "Roots",
          "question": "Simplify: \\(\\sqrt[3]{132651}\\)",
          "options": {
            "A": "\\(52\\)",
            "B": "\\(50\\)",
            "C": "\\(53\\)",
            "D": "\\(51\\)"
          },
          "answer": "D",
          "explanation": "\\(\\sqrt[3]{132651}\\)\n\\(\\sqrt[3]{51^3}\\)\n\\(51\\)",
          "difficulty": "Easy"
        },
        {
          "topic": "Reciprocal powers",
          "question": "Simplify: \\(\\left(\\frac{1}{52}\\right)^{-2}\\)",
          "options": {
            "A": "\\(52\\)",
            "B": "\\(\\frac1{2704}\\)",
            "C": "\\(2704\\)",
            "D": "\\(2705\\)"
          },
          "answer": "C",
          "explanation": "\\(\\left(\\frac{1}{52}\\right)^{-2}\\)\n\\(52^2\\)\n\\(2704\\)",
          "difficulty": "Easy"
        },
        {
          "topic": "Algebraic powers",
          "question": "Simplify: \\(t^{53n}t^{6n}\\)",
          "options": {
            "A": "\\(t^{60n}\\)",
            "B": "\\(t^{59n}\\)",
            "C": "\\(t^{58n}\\)",
            "D": "\\(t^{61n}\\)"
          },
          "answer": "B",
          "explanation": "\\(t^{53n}t^{6n}\\)\n\\(t^{(53+6)n}\\)\n\\(t^{59n}\\)",
          "difficulty": "Easy"
        },
        {
          "topic": "Equations",
          "question": "Find x: \\(2^{x+54}=2^{56}\\)",
          "options": {
            "A": "\\(2\\)",
            "B": "\\(3\\)",
            "C": "\\(1\\)",
            "D": "\\(4\\)"
          },
          "answer": "A",
          "explanation": "\\(2^{x+54}=2^{56}\\)\n\\(x+54=56\\)\n\\(x=56-54\\)\n\\(x=2\\)",
          "difficulty": "Easy"
        },
        {
          "topic": "Common base",
          "question": "Find x: \\(4^{x+55}=2^{116}\\)",
          "options": {
            "A": "\\(4\\)",
            "B": "\\(2\\)",
            "C": "\\(5\\)",
            "D": "\\(3\\)"
          },
          "answer": "D",
          "explanation": "\\(4^{x+55}=2^{116}\\)\n\\(2^{2(x+55)}=2^{116}\\)\n\\(2x=6\\)\n\\(x=3\\)",
          "difficulty": "Easy"
        },
        {
          "topic": "Roots",
          "question": "Simplify: \\(\\sqrt[3]{175616}\\)",
          "options": {
            "A": "\\(57\\)",
            "B": "\\(55\\)",
            "C": "\\(56\\)",
            "D": "\\(58\\)"
          },
          "answer": "C",
          "explanation": "\\(\\sqrt[3]{175616}\\)\n\\(\\sqrt[3]{56^3}\\)\n\\(56\\)",
          "difficulty": "Easy"
        },
        {
          "topic": "Reciprocal powers",
          "question": "Simplify: \\(\\left(\\frac{1}{57}\\right)^{-2}\\)",
          "options": {
            "A": "\\(57\\)",
            "B": "\\(3249\\)",
            "C": "\\(\\frac1{3249}\\)",
            "D": "\\(3250\\)"
          },
          "answer": "B",
          "explanation": "\\(\\left(\\frac{1}{57}\\right)^{-2}\\)\n\\(57^2\\)\n\\(3249\\)",
          "difficulty": "Easy"
        },
        {
          "topic": "Algebraic powers",
          "question": "Simplify: \\(t^{58n}t^{6n}\\)",
          "options": {
            "A": "\\(t^{64n}\\)",
            "B": "\\(t^{65n}\\)",
            "C": "\\(t^{63n}\\)",
            "D": "\\(t^{66n}\\)"
          },
          "answer": "A",
          "explanation": "\\(t^{58n}t^{6n}\\)\n\\(t^{(58+6)n}\\)\n\\(t^{64n}\\)",
          "difficulty": "Easy"
        },
        {
          "topic": "Equations",
          "question": "Find x: \\(2^{x+59}=2^{61}\\)",
          "options": {
            "A": "\\(3\\)",
            "B": "\\(1\\)",
            "C": "\\(4\\)",
            "D": "\\(2\\)"
          },
          "answer": "D",
          "explanation": "\\(2^{x+59}=2^{61}\\)\n\\(x+59=61\\)\n\\(x=61-59\\)\n\\(x=2\\)",
          "difficulty": "Moderate"
        },
        {
          "topic": "Common base",
          "question": "Find x: \\(4^{x+60}=2^{126}\\)",
          "options": {
            "A": "\\(4\\)",
            "B": "\\(2\\)",
            "C": "\\(3\\)",
            "D": "\\(5\\)"
          },
          "answer": "C",
          "explanation": "\\(4^{x+60}=2^{126}\\)\n\\(2^{2(x+60)}=2^{126}\\)\n\\(2x=6\\)\n\\(x=3\\)",
          "difficulty": "Moderate"
        },
        {
          "topic": "Roots",
          "question": "Simplify: \\(\\sqrt[3]{226981}\\)",
          "options": {
            "A": "\\(62\\)",
            "B": "\\(61\\)",
            "C": "\\(60\\)",
            "D": "\\(63\\)"
          },
          "answer": "B",
          "explanation": "\\(\\sqrt[3]{226981}\\)\n\\(\\sqrt[3]{61^3}\\)\n\\(61\\)",
          "difficulty": "Moderate"
        },
        {
          "topic": "Reciprocal powers",
          "question": "Simplify: \\(\\left(\\frac{1}{62}\\right)^{-2}\\)",
          "options": {
            "A": "\\(3844\\)",
            "B": "\\(62\\)",
            "C": "\\(\\frac1{3844}\\)",
            "D": "\\(3845\\)"
          },
          "answer": "A",
          "explanation": "\\(\\left(\\frac{1}{62}\\right)^{-2}\\)\n\\(62^2\\)\n\\(3844\\)",
          "difficulty": "Moderate"
        },
        {
          "topic": "Algebraic powers",
          "question": "Simplify: \\(t^{63n}t^{6n}\\)",
          "options": {
            "A": "\\(t^{70n}\\)",
            "B": "\\(t^{68n}\\)",
            "C": "\\(t^{71n}\\)",
            "D": "\\(t^{69n}\\)"
          },
          "answer": "D",
          "explanation": "\\(t^{63n}t^{6n}\\)\n\\(t^{(63+6)n}\\)\n\\(t^{69n}\\)",
          "difficulty": "Moderate"
        }
      ]
    },
    {
      "worksheet": "WS-3",
      "title": "Set 5",
      "duration": 20,
      "questions": [
        {
          "topic": "Equations",
          "question": "Find x: \\(2^{x+64}=2^{66}\\)",
          "options": {
            "A": "\\(3\\)",
            "B": "\\(1\\)",
            "C": "\\(4\\)",
            "D": "\\(2\\)"
          },
          "answer": "D",
          "explanation": "\\(2^{x+64}=2^{66}\\)\n\\(x+64=66\\)\n\\(x=66-64\\)\n\\(x=2\\)",
          "difficulty": "Easy"
        },
        {
          "topic": "Common base",
          "question": "Find x: \\(4^{x+65}=2^{136}\\)",
          "options": {
            "A": "\\(4\\)",
            "B": "\\(2\\)",
            "C": "\\(3\\)",
            "D": "\\(5\\)"
          },
          "answer": "C",
          "explanation": "\\(4^{x+65}=2^{136}\\)\n\\(2^{2(x+65)}=2^{136}\\)\n\\(2x=6\\)\n\\(x=3\\)",
          "difficulty": "Easy"
        },
        {
          "topic": "Roots",
          "question": "Simplify: \\(\\sqrt[3]{287496}\\)",
          "options": {
            "A": "\\(67\\)",
            "B": "\\(66\\)",
            "C": "\\(65\\)",
            "D": "\\(68\\)"
          },
          "answer": "B",
          "explanation": "\\(\\sqrt[3]{287496}\\)\n\\(\\sqrt[3]{66^3}\\)\n\\(66\\)",
          "difficulty": "Easy"
        },
        {
          "topic": "Reciprocal powers",
          "question": "Simplify: \\(\\left(\\frac{1}{67}\\right)^{-2}\\)",
          "options": {
            "A": "\\(4489\\)",
            "B": "\\(67\\)",
            "C": "\\(\\frac1{4489}\\)",
            "D": "\\(4490\\)"
          },
          "answer": "A",
          "explanation": "\\(\\left(\\frac{1}{67}\\right)^{-2}\\)\n\\(67^2\\)\n\\(4489\\)",
          "difficulty": "Easy"
        },
        {
          "topic": "Algebraic powers",
          "question": "Simplify: \\(u^{68n}u^{6n}\\)",
          "options": {
            "A": "\\(u^{75n}\\)",
            "B": "\\(u^{73n}\\)",
            "C": "\\(u^{76n}\\)",
            "D": "\\(u^{74n}\\)"
          },
          "answer": "D",
          "explanation": "\\(u^{68n}u^{6n}\\)\n\\(u^{(68+6)n}\\)\n\\(u^{74n}\\)",
          "difficulty": "Easy"
        },
        {
          "topic": "Equations",
          "question": "Find x: \\(2^{x+69}=2^{71}\\)",
          "options": {
            "A": "\\(3\\)",
            "B": "\\(1\\)",
            "C": "\\(2\\)",
            "D": "\\(4\\)"
          },
          "answer": "C",
          "explanation": "\\(2^{x+69}=2^{71}\\)\n\\(x+69=71\\)\n\\(x=71-69\\)\n\\(x=2\\)",
          "difficulty": "Easy"
        },
        {
          "topic": "Common base",
          "question": "Find x: \\(4^{x+70}=2^{146}\\)",
          "options": {
            "A": "\\(4\\)",
            "B": "\\(3\\)",
            "C": "\\(2\\)",
            "D": "\\(5\\)"
          },
          "answer": "B",
          "explanation": "\\(4^{x+70}=2^{146}\\)\n\\(2^{2(x+70)}=2^{146}\\)\n\\(2x=6\\)\n\\(x=3\\)",
          "difficulty": "Easy"
        },
        {
          "topic": "Roots",
          "question": "Simplify: \\(\\sqrt[3]{357911}\\)",
          "options": {
            "A": "\\(71\\)",
            "B": "\\(72\\)",
            "C": "\\(70\\)",
            "D": "\\(73\\)"
          },
          "answer": "A",
          "explanation": "\\(\\sqrt[3]{357911}\\)\n\\(\\sqrt[3]{71^3}\\)\n\\(71\\)",
          "difficulty": "Easy"
        },
        {
          "topic": "Reciprocal powers",
          "question": "Simplify: \\(\\left(\\frac{1}{72}\\right)^{-2}\\)",
          "options": {
            "A": "\\(72\\)",
            "B": "\\(\\frac1{5184}\\)",
            "C": "\\(5185\\)",
            "D": "\\(5184\\)"
          },
          "answer": "D",
          "explanation": "\\(\\left(\\frac{1}{72}\\right)^{-2}\\)\n\\(72^2\\)\n\\(5184\\)",
          "difficulty": "Easy"
        },
        {
          "topic": "Algebraic powers",
          "question": "Simplify: \\(u^{73n}u^{6n}\\)",
          "options": {
            "A": "\\(u^{80n}\\)",
            "B": "\\(u^{78n}\\)",
            "C": "\\(u^{79n}\\)",
            "D": "\\(u^{81n}\\)"
          },
          "answer": "C",
          "explanation": "\\(u^{73n}u^{6n}\\)\n\\(u^{(73+6)n}\\)\n\\(u^{79n}\\)",
          "difficulty": "Easy"
        },
        {
          "topic": "Equations",
          "question": "Find x: \\(2^{x+74}=2^{76}\\)",
          "options": {
            "A": "\\(3\\)",
            "B": "\\(2\\)",
            "C": "\\(1\\)",
            "D": "\\(4\\)"
          },
          "answer": "B",
          "explanation": "\\(2^{x+74}=2^{76}\\)\n\\(x+74=76\\)\n\\(x=76-74\\)\n\\(x=2\\)",
          "difficulty": "Moderate"
        },
        {
          "topic": "Common base",
          "question": "Find x: \\(4^{x+75}=2^{156}\\)",
          "options": {
            "A": "\\(3\\)",
            "B": "\\(4\\)",
            "C": "\\(2\\)",
            "D": "\\(5\\)"
          },
          "answer": "A",
          "explanation": "\\(4^{x+75}=2^{156}\\)\n\\(2^{2(x+75)}=2^{156}\\)\n\\(2x=6\\)\n\\(x=3\\)",
          "difficulty": "Moderate"
        },
        {
          "topic": "Roots",
          "question": "Simplify: \\(\\sqrt[3]{438976}\\)",
          "options": {
            "A": "\\(77\\)",
            "B": "\\(75\\)",
            "C": "\\(78\\)",
            "D": "\\(76\\)"
          },
          "answer": "D",
          "explanation": "\\(\\sqrt[3]{438976}\\)\n\\(\\sqrt[3]{76^3}\\)\n\\(76\\)",
          "difficulty": "Moderate"
        },
        {
          "topic": "Reciprocal powers",
          "question": "Simplify: \\(\\left(\\frac{1}{77}\\right)^{-2}\\)",
          "options": {
            "A": "\\(77\\)",
            "B": "\\(\\frac1{5929}\\)",
            "C": "\\(5929\\)",
            "D": "\\(5930\\)"
          },
          "answer": "C",
          "explanation": "\\(\\left(\\frac{1}{77}\\right)^{-2}\\)\n\\(77^2\\)\n\\(5929\\)",
          "difficulty": "Moderate"
        },
        {
          "topic": "Algebraic powers",
          "question": "Simplify: \\(u^{78n}u^{6n}\\)",
          "options": {
            "A": "\\(u^{85n}\\)",
            "B": "\\(u^{84n}\\)",
            "C": "\\(u^{83n}\\)",
            "D": "\\(u^{86n}\\)"
          },
          "answer": "B",
          "explanation": "\\(u^{78n}u^{6n}\\)\n\\(u^{(78+6)n}\\)\n\\(u^{84n}\\)",
          "difficulty": "Moderate"
        }
      ]
    }
  ]
};
