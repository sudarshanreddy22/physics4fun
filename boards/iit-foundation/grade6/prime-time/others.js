window.iitOthersData = {
  "worksheets": [
    {
      "name": "WS-1",
      "questions": [
        {
          "no": 1,
          "question": "Which positive integer is neither prime nor composite?",
          "options": {
            "A": "0",
            "B": "1",
            "C": "2",
            "D": "3"
          },
          "answer": "B",
          "explanation": "<div class=\"prime-time-worked\"><strong class=\"prime-time-title\">Classify the number 1</strong><ol class=\"prime-time-steps\"><li>A prime number has exactly 2 factors. A composite number has more than 2 factors.</li><li>The only factor of 1 is 1. It has just one factor, so it is neither prime nor composite.</li></ol><div class=\"p4f-correct-key\" style=\"color:#15803d;font-weight:600;margin-top:8px\">Option B: 1</div></div>",
          "marks": 1
        },
        {
          "no": 2,
          "question": "What is the smallest prime number?",
          "options": {
            "A": "0",
            "B": "1",
            "C": "2",
            "D": "3"
          },
          "answer": "C",
          "explanation": "<div class=\"prime-time-worked\"><strong class=\"prime-time-title\">Smallest prime number</strong><ol class=\"prime-time-steps\"><li>A prime number has exactly two positive factors: 1 and itself.</li><li>1 has only one factor. The factors of 2 are 1 and 2. Therefore 2 is the smallest prime.</li></ol><div class=\"p4f-correct-key\" style=\"color:#15803d;font-weight:600;margin-top:8px\">Option C: 2</div></div>",
          "marks": 1
        },
        {
          "no": 3,
          "question": "Which of the following is the smallest composite number?",
          "options": {
            "A": "2",
            "B": "3",
            "C": "4",
            "D": "6"
          },
          "answer": "C",
          "explanation": "<div class=\"prime-time-worked\"><strong class=\"prime-time-title\">Smallest composite number</strong><ol class=\"prime-time-steps\"><li>A composite number has more than two positive factors.</li><li>2 and 3 have two factors each. The factors of 4 are 1, 2 and 4 (three factors). Therefore 4 is the smallest composite.</li></ol><div class=\"p4f-correct-key\" style=\"color:#15803d;font-weight:600;margin-top:8px\">Option C: 4</div></div>",
          "marks": 1
        },
        {
          "no": 4,
          "question": "Which number between 1 and 10 is a perfect number (sum of all positive factors equals twice the number)?",
          "options": {
            "A": "4",
            "B": "6",
            "C": "8",
            "D": "9"
          },
          "answer": "B",
          "explanation": "<div class=\"prime-time-worked\"><strong class=\"prime-time-title\">Find a perfect number</strong><ol class=\"prime-time-steps\"><li>A perfect number is equal to the sum of its factors other than itself. The factors of 6 are 1, 2, 3 and 6.</li><li>Add the proper factors of 6.<div class=\"prime-time-math\" style=\"overflow-x:auto;text-align:left;margin:4px 0\">\\(\\displaystyle \\begin{aligned}\\text{Sum}&=1+2+3\\\\&=3+3\\\\&=\\boxed{6}\\end{aligned}\\)</div></li><li>The sum equals 6, so 6 is a perfect number.</li></ol><div class=\"p4f-correct-key\" style=\"color:#15803d;font-weight:600;margin-top:8px\">Option B: 6</div></div>",
          "marks": 1
        },
        {
          "no": 5,
          "question": "How many prime numbers are there between 10 and 30?",
          "options": {
            "A": "5",
            "B": "6",
            "C": "7",
            "D": "8"
          },
          "answer": "B",
          "explanation": "<div class=\"prime-time-worked\"><strong class=\"prime-time-title\">Count primes from 11 to 29</strong><ol class=\"prime-time-steps\"><li>Cross out composite numbers divisible by 2, 3 or 5. In this range every composite has one of these prime factors.</li><li>The remaining primes are 11, 13, 17, 19, 23 and 29. Count them: 6 primes.</li></ol><div class=\"p4f-correct-key\" style=\"color:#15803d;font-weight:600;margin-top:8px\">Option B: 6</div></div>",
          "marks": 1,
          "primeLab": {
            "type": "range",
            "lo": 11,
            "hi": 29,
            "mode": "prime",
            "prompt": "Use the sieve to remove multiples of 2, 3 and 5."
          }
        },
        {
          "no": 6,
          "question": "Which of the following numbers is prime, even though its digits sum to a composite number?",
          "options": {
            "A": "23",
            "B": "29",
            "C": "37",
            "D": "41"
          },
          "answer": "C",
          "explanation": "<div class=\"prime-time-worked\"><strong class=\"prime-time-title\">Prime number with a composite digit sum</strong><ol class=\"prime-time-steps\"><li>Find the sum of the digits of each choice.<div class=\"prime-time-math\" style=\"overflow-x:auto;text-align:left;margin:4px 0\">\\(\\displaystyle \\begin{aligned}23&=2+3\\\\&=5\\\\29&=2+9\\\\&=11\\\\37&=3+7\\\\&=10\\\\41&=4+1\\\\&=5\\end{aligned}\\)</div></li><li>Only 10 is composite (2 × 5). The number 37 is prime because 2, 3 and 5 do not divide it. Therefore 37 is correct.</li></ol><div class=\"p4f-correct-key\" style=\"color:#15803d;font-weight:600;margin-top:8px\">Option C: 37</div></div>",
          "marks": 1
        },
        {
          "no": 7,
          "question": "Which number has a prime sum of digits, yet is composite?",
          "options": {
            "A": "25",
            "B": "27",
            "C": "31",
            "D": "43"
          },
          "answer": "A",
          "explanation": "<div class=\"prime-time-worked\"><strong class=\"prime-time-title\">Composite number with a prime digit sum</strong><ol class=\"prime-time-steps\"><li>Check 25. It has a factor other than 1 and 25.<div class=\"prime-time-math\" style=\"overflow-x:auto;text-align:left;margin:4px 0\">\\(\\displaystyle \\begin{aligned}25&=5\\times5\\end{aligned}\\)</div></li><li>Its digit sum is<div class=\"prime-time-math\" style=\"overflow-x:auto;text-align:left;margin:4px 0\">\\(\\displaystyle \\begin{aligned}\\text{Sum}&=2+5\\\\&=\\boxed{7}\\end{aligned}\\)</div></li><li>7 is prime, but 25 is composite. This satisfies both conditions.</li></ol><div class=\"p4f-correct-key\" style=\"color:#15803d;font-weight:600;margin-top:8px\">Option A: 25</div></div>",
          "marks": 1
        },
        {
          "no": 8,
          "question": "What is the smallest odd composite number?",
          "options": {
            "A": "3",
            "B": "5",
            "C": "7",
            "D": "9"
          },
          "answer": "D",
          "explanation": "<div class=\"prime-time-worked\"><strong class=\"prime-time-title\">Smallest odd composite number</strong><ol class=\"prime-time-steps\"><li>The odd numbers 3, 5 and 7 are prime because each has only two factors.</li><li>The next odd number is 9. Its factors are 1, 3 and 9.<div class=\"prime-time-math\" style=\"overflow-x:auto;text-align:left;margin:4px 0\">\\(\\displaystyle \\begin{aligned}9&=3\\times3\\end{aligned}\\)</div></li><li>So 9 is the smallest odd composite number.</li></ol><div class=\"p4f-correct-key\" style=\"color:#15803d;font-weight:600;margin-top:8px\">Option D: 9</div></div>",
          "marks": 1
        },
        {
          "no": 9,
          "question": "Which of the following statements is false?",
          "options": {
            "A": "2 is the only even prime number.",
            "B": "Every composite number has at least one prime factor.",
            "C": "The sum of any two prime numbers is always even.",
            "D": "There are infinitely many prime numbers."
          },
          "answer": "C",
          "explanation": "<div class=\"prime-time-worked\"><strong class=\"prime-time-title\">Find the false statement</strong><ol class=\"prime-time-steps\"><li>2 and 3 are both prime numbers.</li><li>Add them.<div class=\"prime-time-math\" style=\"overflow-x:auto;text-align:left;margin:4px 0\">\\(\\displaystyle \\begin{aligned}2+3&=\\boxed{5}\\end{aligned}\\)</div></li><li>5 is odd. Therefore the statement that the sum of any two primes is always even is false.</li></ol><div class=\"p4f-correct-key\" style=\"color:#15803d;font-weight:600;margin-top:8px\">Option C: The sum of any two prime numbers is always even.</div></div>",
          "marks": 1
        },
        {
          "no": 10,
          "question": "Which condition defines two co-prime numbers?",
          "options": {
            "A": "They are both prime.",
            "B": "They are consecutive odd numbers.",
            "C": "They have no common positive factor other than 1.",
            "D": "They are both composite."
          },
          "answer": "C",
          "explanation": "<div class=\"prime-time-worked\"><strong class=\"prime-time-title\">Meaning of co-prime numbers</strong><div class=\"prime-time-why\"><strong>Why HCF only?</strong> We are checking common factors, not multiples. Two numbers are co-prime when their HCF is 1.</div><ol class=\"prime-time-steps\"><li>Co-prime numbers have only one common factor: 1.</li><li>Example: factors of 8 are 1, 2, 4, 8; factors of 9 are 1, 3, 9. The only common factor is 1.<div class=\"prime-time-math\" style=\"overflow-x:auto;text-align:left;margin:4px 0\">\\(\\displaystyle \\begin{aligned}\\mathrm{HCF}(8,9)&=\\boxed{1}\\end{aligned}\\)</div></li></ol><div class=\"p4f-correct-key\" style=\"color:#15803d;font-weight:600;margin-top:8px\">Option C: They have no common positive factor other than 1.</div></div>",
          "marks": 1,
          "method": "HCF"
        },
        {
          "no": 11,
          "question": "Which pair of numbers is co-prime?",
          "options": {
            "A": "12 and 18",
            "B": "10 and 21",
            "C": "15 and 25",
            "D": "14 and 28"
          },
          "answer": "B",
          "explanation": "<div class=\"prime-time-worked\"><strong class=\"prime-time-title\">Identify a co-prime pair</strong><div class=\"prime-time-why\"><strong>Why HCF only?</strong> A pair is co-prime only when its HCF is 1.</div><ol class=\"prime-time-steps\"><li>Find the greatest common factor of each pair.<div class=\"prime-time-math\" style=\"overflow-x:auto;text-align:left;margin:4px 0\">\\(\\displaystyle \\begin{aligned}\\mathrm{HCF}(12,18)&=6\\\\\\mathrm{HCF}(10,21)&=\\boxed{1}\\\\\\mathrm{HCF}(15,25)&=5\\\\\\mathrm{HCF}(14,28)&=14\\end{aligned}\\)</div></li><li>Check 10 and 21: 10 = 2 × 5 and 21 = 3 × 7. They have no common prime factor, so their only common factor is 1.</li></ol><div class=\"p4f-correct-key\" style=\"color:#15803d;font-weight:600;margin-top:8px\">Option B: 10 and 21</div></div>",
          "marks": 1,
          "method": "HCF"
        },
        {
          "no": 12,
          "question": "A number ending in 0 or 5 is always divisible by:",
          "options": {
            "A": "2",
            "B": "3",
            "C": "4",
            "D": "5"
          },
          "answer": "D",
          "explanation": "<div class=\"prime-time-worked\"><strong class=\"prime-time-title\">Divisibility by 5</strong><ol class=\"prime-time-steps\"><li>A whole number ending in 0 or 5 is divisible by 5.</li><li>Check two examples.<div class=\"prime-time-math\" style=\"overflow-x:auto;text-align:left;margin:4px 0\">\\(\\displaystyle \\begin{aligned}35\\div5&=7\\\\40\\div5&=8\\end{aligned}\\)</div></li><li>Both divide exactly. The required divisor is 5.</li></ol><div class=\"p4f-correct-key\" style=\"color:#15803d;font-weight:600;margin-top:8px\">Option D: 5</div></div>",
          "marks": 1
        },
        {
          "no": 13,
          "question": "Which of the following numbers is not divisible by 4?",
          "options": {
            "A": "924",
            "B": "1,200",
            "C": "1,170",
            "D": "2,416"
          },
          "answer": "C",
          "explanation": "<div class=\"prime-time-worked\"><strong class=\"prime-time-title\">Test the last two digits</strong><ol class=\"prime-time-steps\"><li>For divisibility by 4, check only the last two digits.</li><li>Test each ending.<div class=\"prime-time-math\" style=\"overflow-x:auto;text-align:left;margin:4px 0\">\\(\\displaystyle \\begin{aligned}24\\div4&=6\\\\00\\div4&=0\\\\70&=4\\times17+2\\\\16\\div4&=4\\end{aligned}\\)</div></li><li>70 leaves remainder 2. Hence 1,170 is not divisible by 4.</li></ol><div class=\"p4f-correct-key\" style=\"color:#15803d;font-weight:600;margin-top:8px\">Option C: 1,170</div></div>",
          "marks": 1
        },
        {
          "no": 14,
          "question": "If a number is divisible by both 2 and 3, it must also be divisible by:",
          "options": {
            "A": "5",
            "B": "6",
            "C": "8",
            "D": "9"
          },
          "answer": "B",
          "explanation": "<div class=\"prime-time-worked\"><strong class=\"prime-time-title\">Number divisible by both 2 and 3</strong><div class=\"prime-time-why\"><strong>Why LCM only?</strong> The number must be divisible by both 2 and 3. Their LCM combines the two divisibility conditions.</div><ol class=\"prime-time-steps\"><li>Find the smallest common multiple.<div class=\"prime-time-math\" style=\"overflow-x:auto;text-align:left;margin:4px 0\">\\(\\displaystyle \\begin{aligned}\\mathrm{LCM}(2,3)&=2\\times3\\\\&=\\boxed{6}\\end{aligned}\\)</div></li><li>Every number divisible by both 2 and 3 is divisible by 6. For example, 12 ÷ 6 = 2.</li></ol><div class=\"p4f-correct-key\" style=\"color:#15803d;font-weight:600;margin-top:8px\">Option B: 6</div></div>",
          "marks": 1,
          "method": "LCM"
        },
        {
          "no": 15,
          "question": "What is the smallest digit that can replace * so that 1*43 is divisible by 3?",
          "options": {
            "A": "0",
            "B": "1",
            "C": "2",
            "D": "3"
          },
          "answer": "B",
          "explanation": "<div class=\"prime-time-worked\"><strong class=\"prime-time-title\">Find the missing digit using the rule for 3</strong><ol class=\"prime-time-steps\"><li>The sum of the digits must be divisible by 3. Let the missing digit be x.<div class=\"prime-time-math\" style=\"overflow-x:auto;text-align:left;margin:4px 0\">\\(\\displaystyle \\begin{aligned}\\text{Digit sum}&=1+x+4+3\\\\&=8+x\\end{aligned}\\)</div></li><li>Try the smallest digits.<div class=\"prime-time-math\" style=\"overflow-x:auto;text-align:left;margin:4px 0\">\\(\\displaystyle \\begin{aligned}x=0\\Rightarrow 8+0&=8\\\\x=1\\Rightarrow 8+1&=9\\\\9\\div3&=3\\end{aligned}\\)</div></li><li>8 is not divisible by 3; 9 is. The smallest digit is 1.</li></ol><div class=\"p4f-correct-key\" style=\"color:#15803d;font-weight:600;margin-top:8px\">Option B: 1</div></div>",
          "marks": 1
        },
        {
          "no": 16,
          "question": "Which of the following is the prime factorization of 54?",
          "options": {
            "A": "2 × 27",
            "B": "\\(2\\times 3^3\\)",
            "C": "6 × 9",
            "D": "\\(2^2\\times 3^2\\)"
          },
          "answer": "B",
          "explanation": "<div class=\"prime-time-worked\"><strong class=\"prime-time-title\">Prime factorization of 54</strong><ol class=\"prime-time-steps\"><li>Keep breaking the number into factors until every factor is prime.<div class=\"prime-time-math\" style=\"overflow-x:auto;text-align:left;margin:4px 0\">\\(\\displaystyle \\begin{aligned}54&=2\\times27\\\\&=2\\times3\\times9\\\\&=2\\times3\\times3\\times3\\\\&=\\boxed{2\\times3^3}\\end{aligned}\\)</div></li><li>All the factors in the final product are prime.</li></ol><div class=\"p4f-correct-key\" style=\"color:#15803d;font-weight:600;margin-top:8px\">Option B: \\(2\\times 3^3\\)</div></div>",
          "marks": 1,
          "primeLab": {
            "type": "tree",
            "tree": [
              54,
              [
                2
              ],
              [
                27,
                [
                  3
                ],
                [
                  9,
                  [
                    3
                  ],
                  [
                    3
                  ]
                ]
              ]
            ],
            "prompt": "Split 54 until every leaf is prime.",
            "targetLabel": "54 = 2 × 3³"
          }
        },
        {
          "no": 17,
          "question": "What is the largest prime factor of 84?",
          "options": {
            "A": "3",
            "B": "5",
            "C": "7",
            "D": "14"
          },
          "answer": "C",
          "explanation": "<div class=\"prime-time-worked\"><strong class=\"prime-time-title\">Greatest prime factor of 84</strong><ol class=\"prime-time-steps\"><li>Write 84 as a product of primes.<div class=\"prime-time-math\" style=\"overflow-x:auto;text-align:left;margin:4px 0\">\\(\\displaystyle \\begin{aligned}84&=2\\times42\\\\&=2\\times2\\times21\\\\&=2\\times2\\times3\\times7\\end{aligned}\\)</div></li><li>The distinct prime factors are 2, 3 and 7. The largest is 7.</li></ol><div class=\"p4f-correct-key\" style=\"color:#15803d;font-weight:600;margin-top:8px\">Option C: 7</div></div>",
          "marks": 1,
          "primeLab": {
            "type": "tree",
            "tree": [
              84,
              [
                2
              ],
              [
                42,
                [
                  2
                ],
                [
                  21,
                  [
                    3
                  ],
                  [
                    7
                  ]
                ]
              ]
            ],
            "prompt": "Reveal the prime leaves; compare their values.",
            "targetLabel": "Largest prime factor = 7"
          }
        },
        {
          "no": 18,
          "question": "Which number is the product of three distinct prime numbers?",
          "options": {
            "A": "20",
            "B": "45",
            "C": "147",
            "D": "165"
          },
          "answer": "D",
          "explanation": "<div class=\"prime-time-worked\"><strong class=\"prime-time-title\">Three different prime factors</strong><ol class=\"prime-time-steps\"><li>Factorize each choice.<div class=\"prime-time-math\" style=\"overflow-x:auto;text-align:left;margin:4px 0\">\\(\\displaystyle \\begin{aligned}20&=2\\times2\\times5\\\\45&=3\\times3\\times5\\\\147&=3\\times7\\times7\\\\165&=3\\times5\\times11\\end{aligned}\\)</div></li><li>20, 45 and 147 repeat a prime. 165 has three different prime factors: 3, 5 and 11.</li></ol><div class=\"p4f-correct-key\" style=\"color:#15803d;font-weight:600;margin-top:8px\">Option D: 165</div></div>",
          "marks": 1
        },
        {
          "no": 19,
          "question": "What is the largest whole-number jump size (common factor) that lands on both 28 and 70 starting from 0?",
          "options": {
            "A": "7",
            "B": "14",
            "C": "28",
            "D": "35"
          },
          "answer": "B",
          "explanation": "<div class=\"prime-time-worked\"><strong class=\"prime-time-title\">Largest common jump length</strong><div class=\"prime-time-why\"><strong>Why HCF only?</strong> One fixed jump length must divide both 28 and 70. We need the largest possible length, so we use HCF.</div><ol class=\"prime-time-steps\"><li>Find the HCF by dividing both numbers by common prime factors.<div class=\"prime-time-math\" style=\"overflow-x:auto;text-align:left;margin:4px 0\">\\(\\displaystyle \\begin{array}{c|rr}2&28&70\\\\7&14&35\\\\\\hline&2&5\\end{array}\\)</div><div class=\"prime-time-math\" style=\"overflow-x:auto;text-align:left;margin:4px 0\">\\(\\displaystyle \\begin{aligned}\\mathrm{HCF}&=2\\times7\\\\&=14\\end{aligned}\\)</div></li><li>Check the number of jumps.<div class=\"prime-time-math\" style=\"overflow-x:auto;text-align:left;margin:4px 0\">\\(\\displaystyle \\begin{aligned}28\\div14&=2\\\\70\\div14&=5\\end{aligned}\\)</div></li><li>A jump of 14 units reaches both targets exactly.</li></ol><div class=\"p4f-correct-key\" style=\"color:#15803d;font-weight:600;margin-top:8px\">Option B: 14</div></div>",
          "marks": 1,
          "method": "HCF",
          "primeLab": {
            "type": "groups",
            "nums": [
              28,
              70
            ],
            "candidates": [
              7,
              14,
              28,
              35
            ],
            "kind": "jumps",
            "labels": [
              "Target 28",
              "Target 70"
            ],
            "prompt": "Choose a jump size and see whether both targets are reached exactly.",
            "unit": "units"
          }
        },
        {
          "no": 20,
          "question": "Which list contains all multiples of 40 between 310 and 410?",
          "options": {
            "A": "310, 350, 390",
            "B": "320, 360, 400",
            "C": "360, 400, 440",
            "D": "320, 340, 360, 380, 400"
          },
          "answer": "B",
          "explanation": "<div class=\"prime-time-worked\"><strong class=\"prime-time-title\">Multiples of 40 between 310 and 410</strong><ol class=\"prime-time-steps\"><li>Multiply 40 by consecutive whole numbers.<div class=\"prime-time-math\" style=\"overflow-x:auto;text-align:left;margin:4px 0\">\\(\\displaystyle \\begin{aligned}40\\times7&=280\\\\40\\times8&=320\\\\40\\times9&=360\\\\40\\times10&=400\\\\40\\times11&=440\\end{aligned}\\)</div></li><li>280 is too small and 440 is too large. The required multiples are 320, 360 and 400.</li></ol><div class=\"p4f-correct-key\" style=\"color:#15803d;font-weight:600;margin-top:8px\">Option B: 320, 360, 400</div></div>",
          "marks": 1
        },
        {
          "no": 21,
          "question": "How many positive factors does a prime number have?",
          "options": {
            "A": "1",
            "B": "2",
            "C": "3",
            "D": "At least 4"
          },
          "answer": "B",
          "explanation": "<div class=\"prime-time-worked\"><strong class=\"prime-time-title\">Number of factors of a prime</strong><ol class=\"prime-time-steps\"><li>A prime number is divisible only by 1 and itself.</li><li>Example: factors of 5 are 1 and 5; factors of 13 are 1 and 13. A prime always has exactly 2 positive factors.</li></ol><div class=\"p4f-correct-key\" style=\"color:#15803d;font-weight:600;margin-top:8px\">Option B: 2</div></div>",
          "marks": 1
        },
        {
          "no": 22,
          "question": "If a is a factor of b and b is a factor of c, what is always true?",
          "options": {
            "A": "c is a factor of a",
            "B": "a is a factor of c",
            "C": "a and c are co-prime",
            "D": "b is prime"
          },
          "answer": "B",
          "explanation": "<div class=\"prime-time-worked\"><strong class=\"prime-time-title\">Follow the factor chain</strong><ol class=\"prime-time-steps\"><li>If a is a factor of b, write b = a × m. If b is a factor of c, write c = b × n.</li><li>Put the first relation into the second.<div class=\"prime-time-math\" style=\"overflow-x:auto;text-align:left;margin:4px 0\">\\(\\displaystyle \\begin{aligned}c&=b\\times n\\\\&=(a\\times m)\\times n\\\\&=a\\times(m\\times n)\\end{aligned}\\)</div></li><li>So c is a multiple of a. Hence a is a factor of c. Example: 2 divides 6, 6 divides 18, and 2 divides 18.</li></ol><div class=\"p4f-correct-key\" style=\"color:#15803d;font-weight:600;margin-top:8px\">Option B: a is a factor of c</div></div>",
          "marks": 1
        },
        {
          "no": 23,
          "question": "Which of the following is a twin prime pair?",
          "options": {
            "A": "(3, 7)",
            "B": "(11, 13)",
            "C": "(17, 21)",
            "D": "(29, 33)"
          },
          "answer": "B",
          "explanation": "<div class=\"prime-time-worked\"><strong class=\"prime-time-title\">Check a twin prime pair</strong><ol class=\"prime-time-steps\"><li>Twin primes are two prime numbers with a difference of 2.</li><li>11 and 13 are both prime.<div class=\"prime-time-math\" style=\"overflow-x:auto;text-align:left;margin:4px 0\">\\(\\displaystyle \\begin{aligned}13-11&=\\boxed{2}\\end{aligned}\\)</div></li><li>The other choices fail either the prime condition or the difference condition.</li></ol><div class=\"p4f-correct-key\" style=\"color:#15803d;font-weight:600;margin-top:8px\">Option B: (11, 13)</div></div>",
          "marks": 1
        },
        {
          "no": 24,
          "question": "A 2 × 2 grid has prime entries such that row products are 15 and 35, and column products are 21 and 25. Which set gives the four entries?",
          "options": {
            "A": "3, 5, 5, 7",
            "B": "3, 5, 7, 7",
            "C": "2, 5, 7, 5",
            "D": "3, 3, 5, 7"
          },
          "answer": "A",
          "explanation": "<div class=\"prime-time-worked\"><strong class=\"prime-time-title\">Complete the prime-product grid</strong><ol class=\"prime-time-steps\"><li>Break the given row products into primes.<div class=\"prime-time-math\" style=\"overflow-x:auto;text-align:left;margin:4px 0\">\\(\\displaystyle \\begin{aligned}15&=3\\times5\\\\35&=7\\times5\\end{aligned}\\)</div></li><li>Arrange the prime entries as shown.<div class=\"prime-time-math\" style=\"overflow-x:auto;text-align:left;margin:4px 0\">\\(\\displaystyle \\begin{array}{cc|c}3&5&15\\\\7&5&35\\\\\\hline21&25&\\end{array}\\)</div></li><li>Check the columns.<div class=\"prime-time-math\" style=\"overflow-x:auto;text-align:left;margin:4px 0\">\\(\\displaystyle \\begin{aligned}3\\times7&=21\\\\5\\times5&=25\\end{aligned}\\)</div></li><li>The four entries are 3, 5, 5 and 7.</li></ol><div class=\"p4f-correct-key\" style=\"color:#15803d;font-weight:600;margin-top:8px\">Option A: 3, 5, 5, 7</div></div>",
          "marks": 1,
          "primeLab": {
            "type": "grid",
            "matrix": [
              [
                3,
                5
              ],
              [
                7,
                5
              ]
            ],
            "prompt": "Reveal the four entries and check row and column products.",
            "targetLabel": "Entries: 3, 5, 7, 5"
          }
        },
        {
          "no": 25,
          "question": "Which is the smallest of the listed multiples of 7 that leaves a remainder of 3 when divided by 4?",
          "options": {
            "A": "21",
            "B": "35",
            "C": "49",
            "D": "63"
          },
          "answer": "B",
          "explanation": "<div class=\"prime-time-worked\"><strong class=\"prime-time-title\">Smallest listed multiple with remainder 3</strong><ol class=\"prime-time-steps\"><li>All the choices are multiples of 7. Divide each by 4 and check its remainder.<div class=\"prime-time-math\" style=\"overflow-x:auto;text-align:left;margin:4px 0\">\\(\\displaystyle \\begin{aligned}21&=4\\times5+1\\\\35&=4\\times8+3\\\\49&=4\\times12+1\\\\63&=4\\times15+3\\end{aligned}\\)</div></li><li>35 and 63 leave remainder 3. The smaller of the two is 35.</li></ol><div class=\"p4f-correct-key\" style=\"color:#15803d;font-weight:600;margin-top:8px\">Option B: 35</div></div>",
          "marks": 1
        },
        {
          "no": 26,
          "question": "Riya wants to pack 36 laddoos and 48 barfis into identical boxes so that each box has the same number of laddoos and the same number of barfis, with none left over. What is the maximum number of boxes she can prepare?",
          "options": {
            "A": "6",
            "B": "8",
            "C": "12",
            "D": "24"
          },
          "answer": "C",
          "explanation": "<div class=\"prime-time-worked\"><strong class=\"prime-time-title\">Maximum number of sweet boxes</strong><div class=\"prime-time-why\"><strong>Why HCF only?</strong> Both the laddoos and barfis must be divided equally into the greatest possible number of identical boxes.</div><ol class=\"prime-time-steps\"><li>Find the HCF of 36 and 48 by dividing both by common prime factors.<div class=\"prime-time-math\" style=\"overflow-x:auto;text-align:left;margin:4px 0\">\\(\\displaystyle \\begin{array}{c|rr}2&36&48\\\\2&18&24\\\\3&9&12\\\\\\hline&3&4\\end{array}\\)</div><div class=\"prime-time-math\" style=\"overflow-x:auto;text-align:left;margin:4px 0\">\\(\\displaystyle \\begin{aligned}\\mathrm{HCF}&=2\\times2\\times3\\\\&=4\\times3\\\\&=12\\end{aligned}\\)</div></li><li>There are 12 identical boxes. Check the sweets in each box.<div class=\"prime-time-math\" style=\"overflow-x:auto;text-align:left;margin:4px 0\">\\(\\displaystyle \\begin{aligned}\\text{Laddoos}&=36\\div12\\\\&=3\\\\\\text{Barfis}&=48\\div12\\\\&=4\\end{aligned}\\)</div></li><li>No sweets are left over. Maximum number of boxes = 12.</li></ol><div class=\"p4f-correct-key\" style=\"color:#15803d;font-weight:600;margin-top:8px\">Option C: 12</div></div>",
          "marks": 1,
          "method": "HCF",
          "primeLab": {
            "type": "groups",
            "nums": [
              36,
              48
            ],
            "candidates": [
              6,
              8,
              12,
              24
            ],
            "kind": "boxes",
            "labels": [
              "Laddoos",
              "Barfis"
            ],
            "prompt": "Try each number of identical boxes.",
            "unit": "sweets"
          }
        },
        {
          "no": 27,
          "question": "Three school bells ring at intervals of 12 minutes, 15 minutes, and 20 minutes. If they ring together at 8:00 AM, at what time will they next ring together?",
          "options": {
            "A": "8:30 AM",
            "B": "8:45 AM",
            "C": "9:00 AM",
            "D": "9:30 AM"
          },
          "answer": "C",
          "explanation": "<div class=\"prime-time-worked\"><strong class=\"prime-time-title\">Next time all three bells ring together</strong><div class=\"prime-time-why\"><strong>Why LCM only?</strong> The bells ring at repeating intervals. We need the first time that is a multiple of all three intervals.</div><ol class=\"prime-time-steps\"><li>Find the LCM using division. Divide by a prime that divides at least one number; carry the others down.<div class=\"prime-time-math\" style=\"overflow-x:auto;text-align:left;margin:4px 0\">\\(\\displaystyle \\begin{array}{c|rrr}2&12&15&20\\\\2&6&15&10\\\\3&3&15&5\\\\5&1&5&5\\\\\\hline&1&1&1\\end{array}\\)</div><div class=\"prime-time-math\" style=\"overflow-x:auto;text-align:left;margin:4px 0\">\\(\\displaystyle \\begin{aligned}\\mathrm{LCM}&=2\\times2\\times3\\times5\\\\&=4\\times3\\times5\\\\&=60\\end{aligned}\\)</div></li><li>They ring together after 60 minutes.<div class=\"prime-time-math\" style=\"overflow-x:auto;text-align:left;margin:4px 0\">\\(\\displaystyle \\begin{aligned}\\text{60 minutes}&=\\text{1 hour}\\end{aligned}\\)</div></li><li>Add one hour to the starting time.<div class=\"prime-time-math\" style=\"overflow-x:auto;text-align:left;margin:4px 0\">\\(\\displaystyle \\begin{aligned}\\text{Time}&=8{:}00\\ \\mathrm{AM}+1\\ \\mathrm{hour}\\\\&=\\boxed{9{:}00\\ \\mathrm{AM}}\\end{aligned}\\)</div></li></ol><div class=\"p4f-correct-key\" style=\"color:#15803d;font-weight:600;margin-top:8px\">Option C: 9:00 AM</div></div>",
          "marks": 1,
          "method": "LCM",
          "primeLab": {
            "type": "cycles",
            "nums": [
              12,
              15,
              20
            ],
            "end": 60,
            "labels": [
              "Bell 1",
              "Bell 2",
              "Bell 3"
            ],
            "prompt": "Advance time to see the first simultaneous ring.",
            "unit": "min",
            "offset": 0,
            "kind": "ring",
            "target": 60,
            "clockStart": 480
          }
        },
        {
          "no": 28,
          "question": "A gardener has 72 rose saplings and 90 marigold saplings. She wants to plant them in rows with an equal number of saplings in each row, keeping each row of a single flower type. What is the greatest number of saplings per row?",
          "options": {
            "A": "9",
            "B": "12",
            "C": "18",
            "D": "36"
          },
          "answer": "C",
          "explanation": "<div class=\"prime-time-worked\"><strong class=\"prime-time-title\">Greatest number of saplings in one row</strong><div class=\"prime-time-why\"><strong>Why HCF only?</strong> Both fixed flower totals must divide exactly by the same row size. We want the greatest possible size.</div><ol class=\"prime-time-steps\"><li>Find the HCF of the two flower totals.<div class=\"prime-time-math\" style=\"overflow-x:auto;text-align:left;margin:4px 0\">\\(\\displaystyle \\begin{array}{c|rr}2&72&90\\\\3&36&45\\\\3&12&15\\\\\\hline&4&5\\end{array}\\)</div><div class=\"prime-time-math\" style=\"overflow-x:auto;text-align:left;margin:4px 0\">\\(\\displaystyle \\begin{aligned}\\mathrm{HCF}&=2\\times3\\times3\\\\&=2\\times9\\\\&=18\\end{aligned}\\)</div></li><li>Check the number of rows.<div class=\"prime-time-math\" style=\"overflow-x:auto;text-align:left;margin:4px 0\">\\(\\displaystyle \\begin{aligned}\\text{Rose rows}&=72\\div18\\\\&=4\\\\\\text{Marigold rows}&=90\\div18\\\\&=5\\end{aligned}\\)</div></li><li>Each row can have 18 saplings.</li></ol><div class=\"p4f-correct-key\" style=\"color:#15803d;font-weight:600;margin-top:8px\">Option C: 18</div></div>",
          "marks": 1,
          "method": "HCF",
          "primeLab": {
            "type": "groups",
            "nums": [
              72,
              90
            ],
            "candidates": [
              9,
              12,
              18,
              36
            ],
            "kind": "row",
            "labels": [
              "Rose saplings",
              "Marigold saplings"
            ],
            "prompt": "Try row sizes; look for the greatest one that leaves none over.",
            "unit": "saplings"
          }
        },
        {
          "no": 29,
          "question": "Two runners start jogging together around a circular track. Aarav completes one lap in 18 seconds and Kabir completes one lap in 24 seconds. After how many seconds will they meet again at the starting point?",
          "options": {
            "A": "36 seconds",
            "B": "54 seconds",
            "C": "72 seconds",
            "D": "144 seconds"
          },
          "answer": "C",
          "explanation": "<div class=\"prime-time-worked\"><strong class=\"prime-time-title\">Runners meet again at the starting point</strong><div class=\"prime-time-why\"><strong>Why LCM only?</strong> Both runners must complete whole laps at the same time. The first such time is the LCM.</div><ol class=\"prime-time-steps\"><li>Find the LCM of the lap times.<div class=\"prime-time-math\" style=\"overflow-x:auto;text-align:left;margin:4px 0\">\\(\\displaystyle \\begin{array}{c|rr}2&18&24\\\\2&9&12\\\\2&9&6\\\\3&9&3\\\\3&3&1\\\\\\hline&1&1\\end{array}\\)</div><div class=\"prime-time-math\" style=\"overflow-x:auto;text-align:left;margin:4px 0\">\\(\\displaystyle \\begin{aligned}\\mathrm{LCM}&=2\\times2\\times2\\times3\\times3\\\\&=4\\times2\\times9\\\\&=8\\times9\\\\&=72\\end{aligned}\\)</div></li><li>At 72 seconds, count the whole laps.<div class=\"prime-time-math\" style=\"overflow-x:auto;text-align:left;margin:4px 0\">\\(\\displaystyle \\begin{aligned}\\text{Aarav}&=72\\div18\\\\&=4\\\\\\text{Kabir}&=72\\div24\\\\&=3\\end{aligned}\\)</div></li><li>Both complete whole laps at 72 seconds and return to the starting point.</li></ol><div class=\"p4f-correct-key\" style=\"color:#15803d;font-weight:600;margin-top:8px\">Option C: 72 seconds</div></div>",
          "marks": 1,
          "method": "LCM",
          "primeLab": {
            "type": "cycles",
            "nums": [
              18,
              24
            ],
            "end": 72,
            "labels": [
              "Aarav",
              "Kabir"
            ],
            "prompt": "Watch the lap-completion markers meet.",
            "unit": "s",
            "offset": 0,
            "kind": "lap",
            "target": 72
          }
        },
        {
          "no": 30,
          "question": "A shopkeeper sells pencils in packs of 8 and erasers in packs of 12. Meera wants to buy an equal number of pencils and erasers. What is the minimum positive number of pencils she must buy?",
          "options": {
            "A": "16",
            "B": "24",
            "C": "36",
            "D": "48"
          },
          "answer": "B",
          "explanation": "<div class=\"prime-time-worked\"><strong class=\"prime-time-title\">Minimum equal number of pencils and erasers</strong><div class=\"prime-time-why\"><strong>Why LCM only?</strong> The same total must be a multiple of 8 and 12. We want the minimum positive total.</div><ol class=\"prime-time-steps\"><li>Find the LCM of the pack sizes.<div class=\"prime-time-math\" style=\"overflow-x:auto;text-align:left;margin:4px 0\">\\(\\displaystyle \\begin{array}{c|rr}2&8&12\\\\2&4&6\\\\2&2&3\\\\3&1&3\\\\\\hline&1&1\\end{array}\\)</div><div class=\"prime-time-math\" style=\"overflow-x:auto;text-align:left;margin:4px 0\">\\(\\displaystyle \\begin{aligned}\\mathrm{LCM}&=2\\times2\\times2\\times3\\\\&=4\\times2\\times3\\\\&=8\\times3\\\\&=24\\end{aligned}\\)</div></li><li>Check the packs needed.<div class=\"prime-time-math\" style=\"overflow-x:auto;text-align:left;margin:4px 0\">\\(\\displaystyle \\begin{aligned}\\text{Pencil packs}&=24\\div8\\\\&=3\\\\\\text{Eraser packs}&=24\\div12\\\\&=2\\end{aligned}\\)</div></li><li>She buys 24 pencils and 24 erasers.</li></ol><div class=\"p4f-correct-key\" style=\"color:#15803d;font-weight:600;margin-top:8px\">Option B: 24</div></div>",
          "marks": 1,
          "method": "LCM"
        },
        {
          "no": 31,
          "question": "Three wooden planks of lengths 42 cm, 56 cm, and 70 cm are to be cut into smaller pieces of equal length without any wastage. What is the largest possible length of each piece?",
          "options": {
            "A": "7 cm",
            "B": "14 cm",
            "C": "21 cm",
            "D": "28 cm"
          },
          "answer": "B",
          "explanation": "<div class=\"prime-time-worked\"><strong class=\"prime-time-title\">Longest equal plank pieces</strong><div class=\"prime-time-why\"><strong>Why HCF only?</strong> The piece length must divide all three planks exactly. We need the largest possible length.</div><ol class=\"prime-time-steps\"><li>Find the HCF of all three lengths. Stop when no prime divides every remaining number.<div class=\"prime-time-math\" style=\"overflow-x:auto;text-align:left;margin:4px 0\">\\(\\displaystyle \\begin{array}{c|rrr}2&42&56&70\\\\7&21&28&35\\\\\\hline&3&4&5\\end{array}\\)</div><div class=\"prime-time-math\" style=\"overflow-x:auto;text-align:left;margin:4px 0\">\\(\\displaystyle \\begin{aligned}\\mathrm{HCF}&=2\\times7\\\\&=14\\end{aligned}\\)</div></li><li>Check how many pieces each plank gives.<div class=\"prime-time-math\" style=\"overflow-x:auto;text-align:left;margin:4px 0\">\\(\\displaystyle \\begin{aligned}42\\div14&=3\\\\56\\div14&=4\\\\70\\div14&=5\\end{aligned}\\)</div></li><li>Each piece can be 14 cm long with no waste.</li></ol><div class=\"p4f-correct-key\" style=\"color:#15803d;font-weight:600;margin-top:8px\">Option B: 14 cm</div></div>",
          "marks": 1,
          "method": "HCF",
          "primeLab": {
            "type": "groups",
            "nums": [
              42,
              56,
              70
            ],
            "candidates": [
              7,
              14,
              21,
              28
            ],
            "kind": "cut",
            "labels": [
              "42 cm plank",
              "56 cm plank",
              "70 cm plank"
            ],
            "prompt": "Try cutting all planks to the same length.",
            "unit": "cm"
          }
        },
        {
          "no": 32,
          "question": "A 4-digit locker code '48*6' is divisible by 4. Which of the following digits CANNOT replace *?",
          "options": {
            "A": "1",
            "B": "3",
            "C": "4",
            "D": "5"
          },
          "answer": "C",
          "explanation": "<div class=\"prime-time-worked\"><strong class=\"prime-time-title\">Find the digit which cannot be used</strong><ol class=\"prime-time-steps\"><li>Only the last two digits matter for divisibility by 4.</li><li>Try the given choices: 16, 36, 46 and 56.<div class=\"prime-time-math\" style=\"overflow-x:auto;text-align:left;margin:4px 0\">\\(\\displaystyle \\begin{aligned}16\\div4&=4\\\\36\\div4&=9\\\\46&=4\\times11+2\\\\56\\div4&=14\\end{aligned}\\)</div></li><li>46 leaves remainder 2. So 4 cannot replace the missing digit.</li></ol><div class=\"p4f-correct-key\" style=\"color:#15803d;font-weight:600;margin-top:8px\">Option C: 4</div></div>",
          "marks": 1
        },
        {
          "no": 33,
          "question": "A bakery packs 540 muffins equally into gift boxes. Which box size will leave NO muffins unpacked?",
          "options": {
            "A": "8 muffins",
            "B": "9 muffins",
            "C": "11 muffins",
            "D": "16 muffins"
          },
          "answer": "B",
          "explanation": "<div class=\"prime-time-worked\"><strong class=\"prime-time-title\">Find a box size with no muffins left</strong><ol class=\"prime-time-steps\"><li>A valid box size must divide 540 exactly. Check the given sizes.<div class=\"prime-time-math\" style=\"overflow-x:auto;text-align:left;margin:4px 0\">\\(\\displaystyle \\begin{aligned}540&=8\\times67+4\\\\540&=9\\times60+0\\\\540&=11\\times49+1\\\\540&=16\\times33+12\\end{aligned}\\)</div></li><li>Only division by 9 leaves remainder zero. Hence each box can hold 9 muffins.</li></ol><div class=\"p4f-correct-key\" style=\"color:#15803d;font-weight:600;margin-top:8px\">Option B: 9 muffins</div></div>",
          "marks": 1
        },
        {
          "no": 34,
          "question": "In the 'Idli-Vada' clapping game, students say 'Idli' on multiples of 4 and 'Vada' on multiples of 6. On which number between 30 and 45 will a student say 'Idli-Vada' together?",
          "options": {
            "A": "32",
            "B": "36",
            "C": "40",
            "D": "42"
          },
          "answer": "B",
          "explanation": "<div class=\"prime-time-worked\"><strong class=\"prime-time-title\">Number on which both claps occur</strong><div class=\"prime-time-why\"><strong>Why LCM only?</strong> Idli is called at multiples of 4, and Vada at multiples of 6. A joint call must be a common multiple.</div><ol class=\"prime-time-steps\"><li>Find the LCM of 4 and 6.<div class=\"prime-time-math\" style=\"overflow-x:auto;text-align:left;margin:4px 0\">\\(\\displaystyle \\begin{array}{c|rr}2&4&6\\\\2&2&3\\\\3&1&3\\\\\\hline&1&1\\end{array}\\)</div><div class=\"prime-time-math\" style=\"overflow-x:auto;text-align:left;margin:4px 0\">\\(\\displaystyle \\begin{aligned}\\mathrm{LCM}&=2\\times2\\times3\\\\&=4\\times3\\\\&=12\\end{aligned}\\)</div></li><li>List the common multiples near the given range.<div class=\"prime-time-math\" style=\"overflow-x:auto;text-align:left;margin:4px 0\">\\(\\displaystyle \\begin{aligned}12\\times2&=24\\\\12\\times3&=\\boxed{36}\\\\12\\times4&=48\\end{aligned}\\)</div></li><li>Only 36 is between 30 and 45.</li></ol><div class=\"p4f-correct-key\" style=\"color:#15803d;font-weight:600;margin-top:8px\">Option B: 36</div></div>",
          "marks": 1,
          "method": "LCM",
          "primeLab": {
            "type": "cycles",
            "nums": [
              4,
              6
            ],
            "end": 48,
            "labels": [
              "Idli",
              "Vada"
            ],
            "prompt": "Find the joint marker in the requested range 30–45.",
            "unit": "count",
            "offset": 0,
            "kind": "clap",
            "target": 36,
            "range": [
              30,
              45
            ]
          }
        },
        {
          "no": 35,
          "question": "A rectangular courtyard is 18 m long and 12 m wide. It is to be paved with square tiles of the largest possible equal size without cutting any tile. What should be the side length of each square tile?",
          "options": {
            "A": "2 m",
            "B": "3 m",
            "C": "4 m",
            "D": "6 m"
          },
          "answer": "D",
          "explanation": "<div class=\"prime-time-worked\"><strong class=\"prime-time-title\">Largest square tile for a courtyard</strong><div class=\"prime-time-why\"><strong>Why HCF only?</strong> The side of a tile must divide both floor dimensions exactly. We need the largest such side.</div><ol class=\"prime-time-steps\"><li>Find the HCF of length and width.<div class=\"prime-time-math\" style=\"overflow-x:auto;text-align:left;margin:4px 0\">\\(\\displaystyle \\begin{array}{c|rr}2&18&12\\\\3&9&6\\\\\\hline&3&2\\end{array}\\)</div><div class=\"prime-time-math\" style=\"overflow-x:auto;text-align:left;margin:4px 0\">\\(\\displaystyle \\begin{aligned}\\mathrm{HCF}&=2\\times3\\\\&=6\\end{aligned}\\)</div></li><li>Check the fit along each dimension.<div class=\"prime-time-math\" style=\"overflow-x:auto;text-align:left;margin:4px 0\">\\(\\displaystyle \\begin{aligned}18\\div6&=3\\\\12\\div6&=2\\end{aligned}\\)</div></li><li>Each square tile has a side of 6 m. No tile needs cutting.</li></ol><div class=\"p4f-correct-key\" style=\"color:#15803d;font-weight:600;margin-top:8px\">Option D: 6 m</div></div>",
          "marks": 1,
          "method": "HCF",
          "primeLab": {
            "type": "groups",
            "nums": [
              18,
              12
            ],
            "candidates": [
              2,
              3,
              4,
              6
            ],
            "kind": "tiles",
            "labels": [
              "Length",
              "Width"
            ],
            "prompt": "Choose the square-tile side and inspect fit or leftover strips.",
            "unit": "m"
          }
        },
        {
          "no": 36,
          "question": "A bus to Kurnool leaves every 25 minutes and a bus to Hyderabad leaves every 40 minutes. Both buses leave the depot together at 10:00 AM. When will both buses leave together next?",
          "options": {
            "A": "12:20 PM",
            "B": "1:00 PM",
            "C": "1:20 PM",
            "D": "2:00 PM"
          },
          "answer": "C",
          "explanation": "<div class=\"prime-time-worked\"><strong class=\"prime-time-title\">Next simultaneous bus departure</strong><div class=\"prime-time-why\"><strong>Why LCM only?</strong> Both bus departures repeat. The first time that is a multiple of 25 and 40 minutes is the LCM.</div><ol class=\"prime-time-steps\"><li>Find the LCM of the departure intervals.<div class=\"prime-time-math\" style=\"overflow-x:auto;text-align:left;margin:4px 0\">\\(\\displaystyle \\begin{array}{c|rr}2&25&40\\\\2&25&20\\\\2&25&10\\\\5&25&5\\\\5&5&1\\\\\\hline&1&1\\end{array}\\)</div><div class=\"prime-time-math\" style=\"overflow-x:auto;text-align:left;margin:4px 0\">\\(\\displaystyle \\begin{aligned}\\mathrm{LCM}&=2\\times2\\times2\\times5\\times5\\\\&=4\\times2\\times25\\\\&=8\\times25\\\\&=200\\end{aligned}\\)</div></li><li>Convert 200 minutes into hours and minutes.<div class=\"prime-time-math\" style=\"overflow-x:auto;text-align:left;margin:4px 0\">\\(\\displaystyle \\begin{aligned}200\\div60&=3\\ \\text{remainder }20\\\\\\text{Elapsed time}&=3\\ \\mathrm{h}\\ 20\\ \\mathrm{min}\\end{aligned}\\)</div></li><li>Add the elapsed time to 10:00 AM.<div class=\"prime-time-math\" style=\"overflow-x:auto;text-align:left;margin:4px 0\">\\(\\displaystyle \\begin{aligned}\\text{Time}&=10{:}00\\ \\mathrm{AM}+3\\ \\mathrm{h}+20\\ \\mathrm{min}\\\\&=1{:}00\\ \\mathrm{PM}+20\\ \\mathrm{min}\\\\&=\\boxed{1{:}20\\ \\mathrm{PM}}\\end{aligned}\\)</div></li></ol><div class=\"p4f-correct-key\" style=\"color:#15803d;font-weight:600;margin-top:8px\">Option C: 1:20 PM</div></div>",
          "marks": 1,
          "method": "LCM",
          "primeLab": {
            "type": "cycles",
            "nums": [
              25,
              40
            ],
            "end": 200,
            "labels": [
              "Kurnool",
              "Hyderabad"
            ],
            "prompt": "Advance the shared departure timetable.",
            "unit": "min",
            "offset": 0,
            "kind": "departure",
            "target": 200,
            "clockStart": 600
          }
        },
        {
          "no": 37,
          "question": "A fruit vendor has 64 apples and 80 oranges. He arranges them in heaps having the same number of fruits of only one kind. How many total heaps will be formed if each heap has the maximum possible fruits?",
          "options": {
            "A": "9",
            "B": "12",
            "C": "16",
            "D": "18"
          },
          "answer": "A",
          "explanation": "<div class=\"prime-time-worked\"><strong class=\"prime-time-title\">Total heaps with maximum fruits per heap</strong><div class=\"prime-time-why\"><strong>Why HCF only?</strong> Each heap size must divide both fixed fruit counts, and it must be as large as possible.</div><ol class=\"prime-time-steps\"><li>Find the HCF of the fruit counts.<div class=\"prime-time-math\" style=\"overflow-x:auto;text-align:left;margin:4px 0\">\\(\\displaystyle \\begin{array}{c|rr}2&64&80\\\\2&32&40\\\\2&16&20\\\\2&8&10\\\\\\hline&4&5\\end{array}\\)</div><div class=\"prime-time-math\" style=\"overflow-x:auto;text-align:left;margin:4px 0\">\\(\\displaystyle \\begin{aligned}\\mathrm{HCF}&=2\\times2\\times2\\times2\\\\&=4\\times4\\\\&=16\\end{aligned}\\)</div></li><li>Each heap has 16 fruits. Count apple heaps and orange heaps.<div class=\"prime-time-math\" style=\"overflow-x:auto;text-align:left;margin:4px 0\">\\(\\displaystyle \\begin{aligned}\\text{Apple heaps}&=64\\div16\\\\&=4\\\\\\text{Orange heaps}&=80\\div16\\\\&=5\\end{aligned}\\)</div></li><li>Add both counts.<div class=\"prime-time-math\" style=\"overflow-x:auto;text-align:left;margin:4px 0\">\\(\\displaystyle \\begin{aligned}\\text{Total}&=4+5\\\\&=\\boxed{9}\\end{aligned}\\)</div></li></ol><div class=\"p4f-correct-key\" style=\"color:#15803d;font-weight:600;margin-top:8px\">Option A: 9</div></div>",
          "marks": 1,
          "method": "HCF",
          "primeLab": {
            "type": "groups",
            "nums": [
              64,
              80
            ],
            "candidates": [
              4,
              8,
              16,
              20
            ],
            "kind": "row",
            "labels": [
              "Apples",
              "Oranges"
            ],
            "prompt": "Change heap size and compare how many heaps remain.",
            "unit": "fruits"
          }
        },
        {
          "no": 38,
          "question": "A treasure chest opens only when entered with a 3-digit prime number formed using the digits 1, 2, and 3 without repetition. Which code opens the chest?",
          "options": {
            "A": "123",
            "B": "213",
            "C": "231",
            "D": "None of these"
          },
          "answer": "D",
          "explanation": "<div class=\"prime-time-worked\"><strong class=\"prime-time-title\">Check all possible treasure codes</strong><ol class=\"prime-time-steps\"><li>No matter how 1, 2 and 3 are arranged, the digit sum stays the same.<div class=\"prime-time-math\" style=\"overflow-x:auto;text-align:left;margin:4px 0\">\\(\\displaystyle \\begin{aligned}\\text{Digit sum}&=1+2+3\\\\&=3+3\\\\&=6\\end{aligned}\\)</div></li><li>6 is divisible by 3, so every arrangement is divisible by 3.</li><li>Every such code is greater than 3 and has a factor 3. None is prime.</li></ol><div class=\"p4f-correct-key\" style=\"color:#15803d;font-weight:600;margin-top:8px\">Option D: None of these</div></div>",
          "marks": 1
        },
        {
          "no": 39,
          "question": "Two frogs start jumping from 0 on a number line. Frog A jumps 9 units at a time and Frog B jumps 15 units at a time. At which point will both frogs land together for the second time after 0?",
          "options": {
            "A": "45",
            "B": "60",
            "C": "90",
            "D": "135"
          },
          "answer": "C",
          "explanation": "<div class=\"prime-time-worked\"><strong class=\"prime-time-title\">Second common frog landing</strong><div class=\"prime-time-why\"><strong>Why LCM only?</strong> The jump sizes are fixed. Joint landing points are common multiples of 9 and 15, not common factors.</div><ol class=\"prime-time-steps\"><li>Find the first common landing point.<div class=\"prime-time-math\" style=\"overflow-x:auto;text-align:left;margin:4px 0\">\\(\\displaystyle \\begin{array}{c|rr}3&9&15\\\\3&3&5\\\\5&1&5\\\\\\hline&1&1\\end{array}\\)</div><div class=\"prime-time-math\" style=\"overflow-x:auto;text-align:left;margin:4px 0\">\\(\\displaystyle \\begin{aligned}\\mathrm{LCM}&=3\\times3\\times5\\\\&=9\\times5\\\\&=45\\end{aligned}\\)</div></li><li>The frogs land together after every 45 units. Find the second positive common landing.<div class=\"prime-time-math\" style=\"overflow-x:auto;text-align:left;margin:4px 0\">\\(\\displaystyle \\begin{aligned}\\text{Second landing}&=2\\times45\\\\&=45+45\\\\&=\\boxed{90}\\end{aligned}\\)</div></li></ol><div class=\"p4f-correct-key\" style=\"color:#15803d;font-weight:600;margin-top:8px\">Option C: 90</div></div>",
          "marks": 1,
          "method": "LCM",
          "primeLab": {
            "type": "cycles",
            "nums": [
              9,
              15
            ],
            "end": 90,
            "labels": [
              "Frog A",
              "Frog B"
            ],
            "prompt": "Advance through the first and second common landings.",
            "unit": "units",
            "offset": 0,
            "kind": "jump",
            "target": 90
          }
        },
        {
          "no": 40,
          "question": "A teacher wants to divide 45 boys and 60 girls into the largest possible equal teams, with boys and girls in separate teams. How many students will be in each team?",
          "options": {
            "A": "5",
            "B": "10",
            "C": "15",
            "D": "30"
          },
          "answer": "C",
          "explanation": "<div class=\"prime-time-worked\"><strong class=\"prime-time-title\">Greatest equal team size</strong><div class=\"prime-time-why\"><strong>Why HCF only?</strong> The same team size must divide both fixed totals exactly, and the question asks for the greatest size.</div><ol class=\"prime-time-steps\"><li>Find the HCF of the numbers of boys and girls.<div class=\"prime-time-math\" style=\"overflow-x:auto;text-align:left;margin:4px 0\">\\(\\displaystyle \\begin{array}{c|rr}3&45&60\\\\5&15&20\\\\\\hline&3&4\\end{array}\\)</div><div class=\"prime-time-math\" style=\"overflow-x:auto;text-align:left;margin:4px 0\">\\(\\displaystyle \\begin{aligned}\\mathrm{HCF}&=3\\times5\\\\&=15\\end{aligned}\\)</div></li><li>Check the teams formed.<div class=\"prime-time-math\" style=\"overflow-x:auto;text-align:left;margin:4px 0\">\\(\\displaystyle \\begin{aligned}\\text{Boys’ teams}&=45\\div15\\\\&=3\\\\\\text{Girls’ teams}&=60\\div15\\\\&=4\\end{aligned}\\)</div></li><li>Each team has 15 students.</li></ol><div class=\"p4f-correct-key\" style=\"color:#15803d;font-weight:600;margin-top:8px\">Option C: 15</div></div>",
          "marks": 1,
          "method": "HCF",
          "primeLab": {
            "type": "groups",
            "nums": [
              45,
              60
            ],
            "candidates": [
              5,
              10,
              15,
              30
            ],
            "kind": "row",
            "labels": [
              "Boys",
              "Girls"
            ],
            "prompt": "Try each team size.",
            "unit": "students"
          }
        },
        {
          "no": 41,
          "question": "A 5-digit receipt number '7325#' is divisible by both 5 and 10. What digit must replace '#' ?",
          "options": {
            "A": "0",
            "B": "2",
            "C": "5",
            "D": "8"
          },
          "answer": "A",
          "explanation": "<div class=\"prime-time-worked\"><strong class=\"prime-time-title\">Missing last digit for divisibility by 5 and 10</strong><div class=\"prime-time-why\"><strong>Why LCM only?</strong> The number must be a multiple of both 5 and 10. The LCM is 10, so its last digit must be 0.</div><ol class=\"prime-time-steps\"><li>Since 10 is already a multiple of 5, the combined divisibility rule is<div class=\"prime-time-math\" style=\"overflow-x:auto;text-align:left;margin:4px 0\">\\(\\displaystyle \\begin{aligned}\\mathrm{LCM}(5,10)&=10\\end{aligned}\\)</div></li><li>A number is divisible by 10 only when its last digit is 0.</li><li>The completed number is 73250, which is divisible by both 5 and 10. Missing digit = 0.</li></ol><div class=\"p4f-correct-key\" style=\"color:#15803d;font-weight:600;margin-top:8px\">Option A: 0</div></div>",
          "marks": 1,
          "method": "LCM"
        },
        {
          "no": 42,
          "question": "Three traffic lights at different crossings change after every 48 seconds, 72 seconds, and 108 seconds respectively. If they all change simultaneously at 7:00:00 AM, after how many seconds will they change together again?",
          "options": {
            "A": "216 seconds",
            "B": "324 seconds",
            "C": "432 seconds",
            "D": "540 seconds"
          },
          "answer": "C",
          "explanation": "<div class=\"prime-time-worked\"><strong class=\"prime-time-title\">Next simultaneous traffic-light change</strong><div class=\"prime-time-why\"><strong>Why LCM only?</strong> Each light changes at a repeating interval. We need the first positive time common to all three schedules.</div><ol class=\"prime-time-steps\"><li>Find the LCM of 48, 72 and 108 seconds.<div class=\"prime-time-math\" style=\"overflow-x:auto;text-align:left;margin:4px 0\">\\(\\displaystyle \\begin{array}{c|rrr}2&48&72&108\\\\2&24&36&54\\\\2&12&18&27\\\\2&6&9&27\\\\3&3&9&27\\\\3&1&3&9\\\\3&1&1&3\\\\\\hline&1&1&1\\end{array}\\)</div><div class=\"prime-time-math\" style=\"overflow-x:auto;text-align:left;margin:4px 0\">\\(\\displaystyle \\begin{aligned}\\mathrm{LCM}&=2\\times2\\times2\\times2\\times3\\times3\\times3\\\\&=4\\times4\\times9\\times3\\\\&=16\\times27\\\\&=432\\end{aligned}\\)</div></li><li>Check the number of intervals completed.<div class=\"prime-time-math\" style=\"overflow-x:auto;text-align:left;margin:4px 0\">\\(\\displaystyle \\begin{aligned}432\\div48&=9\\\\432\\div72&=6\\\\432\\div108&=4\\end{aligned}\\)</div></li><li>They change together again after 432 seconds.</li></ol><div class=\"p4f-correct-key\" style=\"color:#15803d;font-weight:600;margin-top:8px\">Option C: 432 seconds</div></div>",
          "marks": 1,
          "method": "LCM",
          "primeLab": {
            "type": "cycles",
            "nums": [
              48,
              72,
              108
            ],
            "end": 432,
            "labels": [
              "Light 1",
              "Light 2",
              "Light 3"
            ],
            "prompt": "See when all three light-change schedules coincide.",
            "unit": "s",
            "offset": 0,
            "kind": "light",
            "target": 432,
            "clockStart": 25200
          }
        },
        {
          "no": 43,
          "question": "A number lock has a 2-digit secret code that is a common multiple of 7 and 9. If the code is less than 100, what is the sum of its digits?",
          "options": {
            "A": "7",
            "B": "9",
            "C": "11",
            "D": "14"
          },
          "answer": "B",
          "explanation": "<div class=\"prime-time-worked\"><strong class=\"prime-time-title\">Find the two-digit secret code</strong><div class=\"prime-time-why\"><strong>Why LCM only?</strong> The secret code must be a multiple of both 7 and 9. Their LCM gives the first common multiple.</div><ol class=\"prime-time-steps\"><li>7 and 9 have no common factor except 1. Find their LCM.<div class=\"prime-time-math\" style=\"overflow-x:auto;text-align:left;margin:4px 0\">\\(\\displaystyle \\begin{aligned}\\mathrm{LCM}(7,9)&=7\\times9\\\\&=63\\end{aligned}\\)</div></li><li>The next common multiple is 63 × 2 = 126, which has three digits. The only two-digit code is 63.</li><li>Add the digits.<div class=\"prime-time-math\" style=\"overflow-x:auto;text-align:left;margin:4px 0\">\\(\\displaystyle \\begin{aligned}\\text{Sum}&=6+3\\\\&=\\boxed{9}\\end{aligned}\\)</div></li></ol><div class=\"p4f-correct-key\" style=\"color:#15803d;font-weight:600;margin-top:8px\">Option B: 9</div></div>",
          "marks": 1,
          "method": "LCM"
        },
        {
          "no": 44,
          "question": "Rohan wants to arrange 36 square photo cards into a solid rectangle. In how many different ways can he choose the dimensions (rows × columns, where 4 × 9 and 9 × 4 are counted once)?",
          "options": {
            "A": "4",
            "B": "5",
            "C": "6",
            "D": "9"
          },
          "answer": "B",
          "explanation": "<div class=\"prime-time-worked\"><strong class=\"prime-time-title\">Rectangular arrangements of 36 cards</strong><ol class=\"prime-time-steps\"><li>List factor pairs whose product is 36.<div class=\"prime-time-math\" style=\"overflow-x:auto;text-align:left;margin:4px 0\">\\(\\displaystyle \\begin{aligned}1\\times36&=36\\\\2\\times18&=36\\\\3\\times12&=36\\\\4\\times9&=36\\\\6\\times6&=36\\end{aligned}\\)</div></li><li>Rotations such as 4 × 9 and 9 × 4 count as one arrangement. There are 5 factor pairs.</li></ol><div class=\"p4f-correct-key\" style=\"color:#15803d;font-weight:600;margin-top:8px\">Option B: 5</div></div>",
          "marks": 1,
          "primeLab": {
            "type": "factor",
            "nums": [
              36
            ],
            "prompt": "Choose a factor pair to see a rectangular arrangement.",
            "mode": "rectangle"
          }
        },
        {
          "no": 45,
          "question": "A number of chocolates is less than 50. When shared equally among 6 children, 1 chocolate is left over. When shared equally among 8 children, 1 chocolate is left over. Which of the listed numbers could be the number of chocolates?",
          "options": {
            "A": "25",
            "B": "37",
            "C": "41",
            "D": "43"
          },
          "answer": "A",
          "explanation": "<div class=\"prime-time-worked\"><strong class=\"prime-time-title\">Find a chocolate total with remainder 1</strong><div class=\"prime-time-why\"><strong>Why LCM only?</strong> After taking away the common remainder, the remaining total must be divisible by both 6 and 8.</div><ol class=\"prime-time-steps\"><li>Set aside the one extra chocolate. The remaining chocolates must divide exactly by both 6 and 8.</li><li>Find the LCM.<div class=\"prime-time-math\" style=\"overflow-x:auto;text-align:left;margin:4px 0\">\\(\\displaystyle \\begin{array}{c|rr}2&6&8\\\\2&3&4\\\\2&3&2\\\\3&3&1\\\\\\hline&1&1\\end{array}\\)</div><div class=\"prime-time-math\" style=\"overflow-x:auto;text-align:left;margin:4px 0\">\\(\\displaystyle \\begin{aligned}\\mathrm{LCM}&=2\\times2\\times2\\times3\\\\&=4\\times2\\times3\\\\&=8\\times3\\\\&=24\\end{aligned}\\)</div></li><li>Add 1 to the common multiples. The possible positive totals below 50 are 1, 25 and 49.<div class=\"prime-time-math\" style=\"overflow-x:auto;text-align:left;margin:4px 0\">\\(\\displaystyle \\begin{aligned}0+1&=1\\\\24+1&=25\\\\48+1&=49\\end{aligned}\\)</div></li><li>Among the options only 25 works. Check:<div class=\"prime-time-math\" style=\"overflow-x:auto;text-align:left;margin:4px 0\">\\(\\displaystyle \\begin{aligned}25&=6\\times4+1\\\\25&=8\\times3+1\\end{aligned}\\)</div></li></ol><div class=\"p4f-correct-key\" style=\"color:#15803d;font-weight:600;margin-top:8px\">Option A: 25</div></div>",
          "marks": 1,
          "method": "LCM"
        },
        {
          "no": 46,
          "question": "Two ropes of lengths 84 m and 105 m are cut into equal pieces of maximum length. How many pieces are obtained from the 105 m rope?",
          "options": {
            "A": "4",
            "B": "5",
            "C": "7",
            "D": "21"
          },
          "answer": "B",
          "explanation": "<div class=\"prime-time-worked\"><strong class=\"prime-time-title\">Number of pieces from the longer rope</strong><div class=\"prime-time-why\"><strong>Why HCF only?</strong> The longest equal piece must divide both rope lengths exactly, with no waste.</div><ol class=\"prime-time-steps\"><li>Find the HCF of the two rope lengths.<div class=\"prime-time-math\" style=\"overflow-x:auto;text-align:left;margin:4px 0\">\\(\\displaystyle \\begin{array}{c|rr}3&84&105\\\\7&28&35\\\\\\hline&4&5\\end{array}\\)</div><div class=\"prime-time-math\" style=\"overflow-x:auto;text-align:left;margin:4px 0\">\\(\\displaystyle \\begin{aligned}\\mathrm{HCF}&=3\\times7\\\\&=21\\end{aligned}\\)</div></li><li>Each piece is 21 m long. Divide the length of the longer rope by the piece length.<div class=\"prime-time-math\" style=\"overflow-x:auto;text-align:left;margin:4px 0\">\\(\\displaystyle \\begin{aligned}\\text{Pieces}&=105\\div21\\\\&=\\boxed{5}\\end{aligned}\\)</div></li></ol><div class=\"p4f-correct-key\" style=\"color:#15803d;font-weight:600;margin-top:8px\">Option B: 5</div></div>",
          "marks": 1,
          "method": "HCF",
          "primeLab": {
            "type": "groups",
            "nums": [
              84,
              105
            ],
            "candidates": [
              7,
              15,
              21,
              35
            ],
            "kind": "cut",
            "labels": [
              "84 m rope",
              "105 m rope"
            ],
            "prompt": "Try different lengths; count pieces made by the second rope.",
            "unit": "m"
          }
        },
        {
          "no": 47,
          "question": "A security guard checks Gate A every 14 minutes and Gate B every 21 minutes. If he checks both gates together at 6:00 PM, how many times in total will he check both gates together from 6:00 PM to 8:15 PM (inclusive)?",
          "options": {
            "A": "2",
            "B": "3",
            "C": "4",
            "D": "5"
          },
          "answer": "C",
          "explanation": "<div class=\"prime-time-worked\"><strong class=\"prime-time-title\">Count simultaneous gate checks</strong><div class=\"prime-time-why\"><strong>Why LCM only?</strong> The two schedules repeat together at multiples of their LCM. Count every such event including the starting time.</div><ol class=\"prime-time-steps\"><li>Find the LCM of the two checking intervals.<div class=\"prime-time-math\" style=\"overflow-x:auto;text-align:left;margin:4px 0\">\\(\\displaystyle \\begin{array}{c|rr}2&14&21\\\\3&7&21\\\\7&7&7\\\\\\hline&1&1\\end{array}\\)</div><div class=\"prime-time-math\" style=\"overflow-x:auto;text-align:left;margin:4px 0\">\\(\\displaystyle \\begin{aligned}\\mathrm{LCM}&=2\\times3\\times7\\\\&=42\\end{aligned}\\)</div></li><li>Both gates are checked together every 42 minutes. The time window is<div class=\"prime-time-math\" style=\"overflow-x:auto;text-align:left;margin:4px 0\">\\(\\displaystyle \\begin{aligned}\\text{Minutes}&=2\\times60+15\\\\&=120+15\\\\&=135\\end{aligned}\\)</div></li><li>Count the checks at 0, 42, 84 and 126 minutes. The next would be 168 minutes, outside the window.</li><li>The check at 6:00 PM counts too. Total checks = 4.</li></ol><div class=\"p4f-correct-key\" style=\"color:#15803d;font-weight:600;margin-top:8px\">Option C: 4</div></div>",
          "marks": 1,
          "method": "LCM",
          "primeLab": {
            "type": "cycles",
            "nums": [
              14,
              21
            ],
            "end": 135,
            "labels": [
              "Gate A",
              "Gate B"
            ],
            "prompt": "Count all common markers, including zero.",
            "unit": "min",
            "offset": 0,
            "kind": "check",
            "target": 126,
            "clockStart": 1080,
            "countStart": true
          }
        },
        {
          "no": 48,
          "question": "Find the greatest 3-digit number that is completely divisible by 6, 8, and 12.",
          "options": {
            "A": "960",
            "B": "984",
            "C": "992",
            "D": "996"
          },
          "answer": "B",
          "explanation": "<div class=\"prime-time-worked\"><strong class=\"prime-time-title\">Greatest three-digit common multiple</strong><div class=\"prime-time-why\"><strong>Why LCM only?</strong> Even though the question asks for the greatest number, it must be divisible by all three inputs. Find the LCM, then its greatest three-digit multiple.</div><ol class=\"prime-time-steps\"><li>Find the LCM of 6, 8 and 12.<div class=\"prime-time-math\" style=\"overflow-x:auto;text-align:left;margin:4px 0\">\\(\\displaystyle \\begin{array}{c|rrr}2&6&8&12\\\\2&3&4&6\\\\2&3&2&3\\\\3&3&1&3\\\\\\hline&1&1&1\\end{array}\\)</div><div class=\"prime-time-math\" style=\"overflow-x:auto;text-align:left;margin:4px 0\">\\(\\displaystyle \\begin{aligned}\\mathrm{LCM}&=2\\times2\\times2\\times3\\\\&=4\\times2\\times3\\\\&=8\\times3\\\\&=24\\end{aligned}\\)</div></li><li>The greatest three-digit number is 999. Divide it by 24.<div class=\"prime-time-math\" style=\"overflow-x:auto;text-align:left;margin:4px 0\">\\(\\displaystyle \\begin{aligned}999&=24\\times41+15\\\\999-15&=984\\end{aligned}\\)</div></li><li>Remove the remainder to obtain the greatest multiple of 24.<div class=\"prime-time-math\" style=\"overflow-x:auto;text-align:left;margin:4px 0\">\\(\\displaystyle \\begin{aligned}\\text{Number}&=24\\times41\\\\&=24\\times40+24\\\\&=960+24\\\\&=\\boxed{984}\\end{aligned}\\)</div></li></ol><div class=\"p4f-correct-key\" style=\"color:#15803d;font-weight:600;margin-top:8px\">Option B: 984</div></div>",
          "marks": 1,
          "method": "LCM"
        },
        {
          "no": 49,
          "question": "A container holds 120 litres of milk and another holds 150 litres of milk. What is the maximum capacity of a measuring mug that can measure the milk of both containers an exact number of times?",
          "options": {
            "A": "15 litres",
            "B": "20 litres",
            "C": "30 litres",
            "D": "60 litres"
          },
          "answer": "C",
          "explanation": "<div class=\"prime-time-worked\"><strong class=\"prime-time-title\">Largest measuring mug</strong><div class=\"prime-time-why\"><strong>Why HCF only?</strong> The mug capacity must divide both fixed milk quantities exactly. We want the maximum capacity.</div><ol class=\"prime-time-steps\"><li>Find the HCF of 120 and 150 litres.<div class=\"prime-time-math\" style=\"overflow-x:auto;text-align:left;margin:4px 0\">\\(\\displaystyle \\begin{array}{c|rr}2&120&150\\\\3&60&75\\\\5&20&25\\\\\\hline&4&5\\end{array}\\)</div><div class=\"prime-time-math\" style=\"overflow-x:auto;text-align:left;margin:4px 0\">\\(\\displaystyle \\begin{aligned}\\mathrm{HCF}&=2\\times3\\times5\\\\&=30\\end{aligned}\\)</div></li><li>Check the number of fills.<div class=\"prime-time-math\" style=\"overflow-x:auto;text-align:left;margin:4px 0\">\\(\\displaystyle \\begin{aligned}120\\div30&=4\\\\150\\div30&=5\\end{aligned}\\)</div></li><li>The maximum mug capacity is 30 litres.</li></ol><div class=\"p4f-correct-key\" style=\"color:#15803d;font-weight:600;margin-top:8px\">Option C: 30 litres</div></div>",
          "marks": 1,
          "method": "HCF",
          "primeLab": {
            "type": "groups",
            "nums": [
              120,
              150
            ],
            "candidates": [
              15,
              20,
              30,
              60
            ],
            "kind": "mug",
            "labels": [
              "120 L container",
              "150 L container"
            ],
            "prompt": "Try mug capacities and see leftover milk.",
            "unit": "L"
          }
        },
        {
          "no": 50,
          "question": "In a puzzle grid, three prime numbers have a product of 105. What is the sum of these three prime numbers?",
          "options": {
            "A": "13",
            "B": "15",
            "C": "17",
            "D": "21"
          },
          "answer": "B",
          "explanation": "<div class=\"prime-time-worked\"><strong class=\"prime-time-title\">Sum of three prime factors</strong><ol class=\"prime-time-steps\"><li>Factorize 105 until every factor is prime.<div class=\"prime-time-math\" style=\"overflow-x:auto;text-align:left;margin:4px 0\">\\(\\displaystyle \\begin{aligned}105&=3\\times35\\\\&=3\\times5\\times7\\end{aligned}\\)</div></li><li>Add the prime factors.<div class=\"prime-time-math\" style=\"overflow-x:auto;text-align:left;margin:4px 0\">\\(\\displaystyle \\begin{aligned}\\text{Sum}&=3+5+7\\\\&=8+7\\\\&=\\boxed{15}\\end{aligned}\\)</div></li></ol><div class=\"p4f-correct-key\" style=\"color:#15803d;font-weight:600;margin-top:8px\">Option B: 15</div></div>",
          "marks": 1
        },
        {
          "no": 51,
          "question": "How many positive whole numbers less than 50 have an odd number of positive factors?",
          "options": {
            "A": "5",
            "B": "6",
            "C": "7",
            "D": "8"
          },
          "answer": "C",
          "explanation": "<div class=\"prime-time-worked\"><strong class=\"prime-time-title\">Numbers with an odd number of factors</strong><ol class=\"prime-time-steps\"><li>Factors normally come in pairs. Example: 12 = 1 × 12 = 2 × 6 = 3 × 4, so 12 has six factors.</li><li>A perfect square has one unpaired middle factor. Example: 9 = 1 × 9 = 3 × 3; factors 1, 3, 9 give an odd count.</li><li>List the squares below 50.<div class=\"prime-time-math\" style=\"overflow-x:auto;text-align:left;margin:4px 0\">\\(\\displaystyle 1^2,\\ 2^2,\\ 3^2,\\ 4^2,\\ 5^2,\\ 6^2,\\ 7^2\\)</div><div class=\"prime-time-math\" style=\"overflow-x:auto;text-align:left;margin:4px 0\">\\(\\displaystyle 1,\\ 4,\\ 9,\\ 16,\\ 25,\\ 36,\\ 49\\)</div></li><li>8² = 64 is too large. Therefore there are 7 such numbers.</li></ol><div class=\"p4f-correct-key\" style=\"color:#15803d;font-weight:600;margin-top:8px\">Option C: 7</div></div>",
          "marks": 1,
          "primeLab": {
            "type": "range",
            "lo": 1,
            "hi": 49,
            "mode": "square",
            "prompt": "Highlight perfect squares; select a square or non-square to inspect its factor pairs."
          }
        },
        {
          "no": 52,
          "question": "The product of two 2-digit numbers is 2,160 and their HCF is 12. How many unordered pairs of 2-digit numbers satisfying these conditions exist?",
          "options": {
            "A": "1",
            "B": "2",
            "C": "3",
            "D": "4"
          },
          "answer": "A",
          "explanation": "<div class=\"prime-time-worked\"><strong class=\"prime-time-title\">Count two-digit pairs with HCF 12</strong><div class=\"prime-time-why\"><strong>Why HCF only?</strong> The HCF is given as 12. Both numbers must contain this common factor, and their remaining parts must be co-prime.</div><ol class=\"prime-time-steps\"><li>Both numbers are multiples of 12. Write them as 12a and 12b, where a and b have HCF 1.<div class=\"prime-time-math\" style=\"overflow-x:auto;text-align:left;margin:4px 0\">\\(\\displaystyle \\begin{aligned}12a\\times12b&=2160\\\\144ab&=2160\\\\ab&=2160\\div144\\\\&=15\\end{aligned}\\)</div></li><li>Factor pairs of 15 are (1, 15) and (3, 5). Multiply each pair by 12.<div class=\"prime-time-math\" style=\"overflow-x:auto;text-align:left;margin:4px 0\">\\(\\displaystyle \\begin{aligned}(12\\times1,12\\times15)&=(12,180)\\\\(12\\times3,12\\times5)&=(36,60)\\end{aligned}\\)</div></li><li>180 has three digits. Only (36, 60) satisfies the two-digit condition and their HCF is 12. So there is one pair.</li></ol><div class=\"p4f-correct-key\" style=\"color:#15803d;font-weight:600;margin-top:8px\">Option A: 1</div></div>",
          "marks": 1,
          "method": "HCF"
        },
        {
          "no": 53,
          "question": "What is the smallest positive integer that must be multiplied by 540 to make it a perfect square?",
          "options": {
            "A": "6",
            "B": "10",
            "C": "15",
            "D": "30"
          },
          "answer": "C",
          "explanation": "<div class=\"prime-time-worked\"><strong class=\"prime-time-title\">Smallest multiplier to make 540 a square</strong><ol class=\"prime-time-steps\"><li>Find the prime factors of 540.<div class=\"prime-time-math\" style=\"overflow-x:auto;text-align:left;margin:4px 0\">\\(\\displaystyle \\begin{aligned}540&=54\\times10\\\\&=(2\\times3\\times3\\times3)\\times(2\\times5)\\\\&=2^2\\times3^3\\times5\\end{aligned}\\)</div></li><li>A perfect square has even powers of every prime. The powers of 3 and 5 are odd, so add one factor of each.<div class=\"prime-time-math\" style=\"overflow-x:auto;text-align:left;margin:4px 0\">\\(\\displaystyle \\begin{aligned}\\text{Multiplier}&=3\\times5\\\\&=\\boxed{15}\\end{aligned}\\)</div></li><li>Check the result.<div class=\"prime-time-math\" style=\"overflow-x:auto;text-align:left;margin:4px 0\">\\(\\displaystyle \\begin{aligned}540\\times15&=2^2\\times3^4\\times5^2\\\\&=(2\\times9\\times5)^2\\\\&=90^2\\\\&=8100\\end{aligned}\\)</div></li></ol><div class=\"p4f-correct-key\" style=\"color:#15803d;font-weight:600;margin-top:8px\">Option C: 15</div></div>",
          "marks": 1
        },
        {
          "no": 54,
          "question": "A number N is formed by multiplying the first 10 prime numbers together. What is the digit in the units place of N?",
          "options": {
            "A": "0",
            "B": "2",
            "C": "5",
            "D": "9"
          },
          "answer": "A",
          "explanation": "<div class=\"prime-time-worked\"><strong class=\"prime-time-title\">Units digit of a prime product</strong><ol class=\"prime-time-steps\"><li>The first ten primes include 2 and 5.</li><li>Multiply them first.<div class=\"prime-time-math\" style=\"overflow-x:auto;text-align:left;margin:4px 0\">\\(\\displaystyle \\begin{aligned}2\\times5&=10\\end{aligned}\\)</div></li><li>The entire product contains a factor 10, so it must end in 0.</li></ol><div class=\"p4f-correct-key\" style=\"color:#15803d;font-weight:600;margin-top:8px\">Option A: 0</div></div>",
          "marks": 1
        },
        {
          "no": 55,
          "question": "Find the smallest positive number which, when increased by 7, is completely divisible by 12, 16, 18, and 24.",
          "options": {
            "A": "137",
            "B": "144",
            "C": "151",
            "D": "281"
          },
          "answer": "A",
          "explanation": "<div class=\"prime-time-worked\"><strong class=\"prime-time-title\">Smallest number after adding 7</strong><div class=\"prime-time-why\"><strong>Why LCM only?</strong> After adding 7, we need the smallest number divisible by 12, 16, 18 and 24. So we use LCM, not HCF.</div><ol class=\"prime-time-steps\"><li>Find the LCM by division.<div class=\"prime-time-math\" style=\"overflow-x:auto;text-align:left;margin:4px 0\">\\(\\displaystyle \\begin{array}{c|rrrr}2&12&16&18&24\\\\2&6&8&9&12\\\\2&3&4&9&6\\\\2&3&2&9&3\\\\3&3&1&9&3\\\\3&1&1&3&1\\\\\\hline&1&1&1&1\\end{array}\\)</div><div class=\"prime-time-math\" style=\"overflow-x:auto;text-align:left;margin:4px 0\">\\(\\displaystyle \\begin{aligned}\\mathrm{LCM}&=2\\times2\\times2\\times2\\times3\\times3\\\\&=4\\times4\\times9\\\\&=16\\times9\\\\&=144\\end{aligned}\\)</div></li><li>The required number increases by 7 to give 144.<div class=\"prime-time-math\" style=\"overflow-x:auto;text-align:left;margin:4px 0\">\\(\\displaystyle \\begin{aligned}\\text{Number}+7&=144\\\\\\text{Number}&=144-7\\\\&=\\boxed{137}\\end{aligned}\\)</div></li><li>Check: 137 + 7 = 144. It is divisible by all four numbers.</li></ol><div class=\"p4f-correct-key\" style=\"color:#15803d;font-weight:600;margin-top:8px\">Option A: 137</div></div>",
          "marks": 1,
          "method": "LCM"
        },
        {
          "no": 56,
          "question": "A 6-digit number '1A25B0' is divisible by 8, 9, and 11. If A and B are single digits, what is the value of A + B?",
          "options": {
            "A": "8",
            "B": "10",
            "C": "11",
            "D": "13"
          },
          "answer": "B",
          "explanation": "<div class=\"prime-time-worked\"><strong class=\"prime-time-title\">Find two missing digits</strong><ol class=\"prime-time-steps\"><li>For divisibility by 8, the last three digits 5B0 must be divisible by 8. The only possible endings are 520 and 560.<div class=\"prime-time-math\" style=\"overflow-x:auto;text-align:left;margin:4px 0\">\\(\\displaystyle \\begin{aligned}520\\div8&=65\\\\560\\div8&=70\\end{aligned}\\)</div></li><li>For divisibility by 11, the alternating digit sums must differ by 0 or a multiple of 11. Here the difference lies between −9 and 4, so it must be 0.<div class=\"prime-time-math\" style=\"overflow-x:auto;text-align:left;margin:4px 0\">\\(\\displaystyle \\begin{aligned}1+2+B-(A+5+0)&=0\\\\B-A-2&=0\\\\A&=B-2\\end{aligned}\\)</div></li><li>Try both pairs. For divisibility by 9, the digit sum must be a multiple of 9.<div class=\"prime-time-math\" style=\"overflow-x:auto;text-align:left;margin:4px 0\">\\(\\displaystyle \\begin{aligned}B=2\\Rightarrow A&=0\\\\8+0+2&=10\\\\B=6\\Rightarrow A&=4\\\\8+4+6&=18\\end{aligned}\\)</div></li><li>Only 18 is divisible by 9. Therefore A = 4, B = 6.<div class=\"prime-time-math\" style=\"overflow-x:auto;text-align:left;margin:4px 0\">\\(\\displaystyle \\begin{aligned}A+B&=4+6\\\\&=\\boxed{10}\\end{aligned}\\)</div></li></ol><div class=\"p4f-correct-key\" style=\"color:#15803d;font-weight:600;margin-top:8px\">Option B: 10</div></div>",
          "marks": 1
        },
        {
          "no": 57,
          "question": "Three prime numbers p, q, and r satisfy p + q + r = 50. If \\(p < q < r\\), what is the ONLY possible value of p?",
          "options": {
            "A": "2",
            "B": "3",
            "C": "5",
            "D": "7"
          },
          "answer": "A",
          "explanation": "<div class=\"prime-time-worked\"><strong class=\"prime-time-title\">Use odd and even prime numbers</strong><ol class=\"prime-time-steps\"><li>Every prime except 2 is odd. The sum of three odd numbers is odd.</li><li>The given sum 50 is even. Thus one prime must be even, and 2 is the only even prime.</li><li>Since p is the smallest, p = 2. A valid example is<div class=\"prime-time-math\" style=\"overflow-x:auto;text-align:left;margin:4px 0\">\\(\\displaystyle \\begin{aligned}2+5+43&=7+43\\\\&=50\\end{aligned}\\)</div></li></ol><div class=\"p4f-correct-key\" style=\"color:#15803d;font-weight:600;margin-top:8px\">Option A: 2</div></div>",
          "marks": 1
        },
        {
          "no": 58,
          "question": "What is the smallest positive integer that leaves a remainder of 2 when divided by 3, a remainder of 3 when divided by 4, and a remainder of 4 when divided by 5?",
          "options": {
            "A": "49",
            "B": "59",
            "C": "61",
            "D": "119"
          },
          "answer": "B",
          "explanation": "<div class=\"prime-time-worked\"><strong class=\"prime-time-title\">Smallest number one less than a common multiple</strong><div class=\"prime-time-why\"><strong>Why LCM only?</strong> Adding 1 clears all the given remainders. The new number must be the smallest positive common multiple of 3, 4 and 5.</div><ol class=\"prime-time-steps\"><li>Notice that each remainder is one less than its divisor: 3 − 1 = 2, 4 − 1 = 3, 5 − 1 = 4.</li><li>Add 1 to the required number. Now it must be divisible by 3, 4 and 5.<div class=\"prime-time-math\" style=\"overflow-x:auto;text-align:left;margin:4px 0\">\\(\\displaystyle \\begin{array}{c|rrr}2&3&4&5\\\\2&3&2&5\\\\3&3&1&5\\\\5&1&1&5\\\\\\hline&1&1&1\\end{array}\\)</div><div class=\"prime-time-math\" style=\"overflow-x:auto;text-align:left;margin:4px 0\">\\(\\displaystyle \\begin{aligned}\\mathrm{LCM}&=2\\times2\\times3\\times5\\\\&=4\\times3\\times5\\\\&=60\\end{aligned}\\)</div></li><li>Subtract the 1 that was added.<div class=\"prime-time-math\" style=\"overflow-x:auto;text-align:left;margin:4px 0\">\\(\\displaystyle \\begin{aligned}\\text{Number}+1&=60\\\\\\text{Number}&=60-1\\\\&=\\boxed{59}\\end{aligned}\\)</div></li></ol><div class=\"p4f-correct-key\" style=\"color:#15803d;font-weight:600;margin-top:8px\">Option B: 59</div></div>",
          "marks": 1,
          "method": "LCM"
        },
        {
          "no": 59,
          "question": "How many positive factors of 360 are even numbers?",
          "options": {
            "A": "12",
            "B": "16",
            "C": "18",
            "D": "24"
          },
          "answer": "C",
          "explanation": "<div class=\"prime-time-worked\"><strong class=\"prime-time-title\">Count the even factors of 360</strong><ol class=\"prime-time-steps\"><li>Write 360 as a product of prime powers.<div class=\"prime-time-math\" style=\"overflow-x:auto;text-align:left;margin:4px 0\">\\(\\displaystyle \\begin{aligned}360&=36\\times10\\\\&=(2^2\\times3^2)\\times(2\\times5)\\\\&=2^3\\times3^2\\times5\\end{aligned}\\)</div></li><li>An even factor must contain at least one 2. There are three choices for the power of 2 (1, 2 or 3), three for 3 (0, 1 or 2), and two for 5 (0 or 1).</li><li>Multiply the number of choices.<div class=\"prime-time-math\" style=\"overflow-x:auto;text-align:left;margin:4px 0\">\\(\\displaystyle \\begin{aligned}\\text{Even factors}&=3\\times3\\times2\\\\&=9\\times2\\\\&=\\boxed{18}\\end{aligned}\\)</div></li></ol><div class=\"p4f-correct-key\" style=\"color:#15803d;font-weight:600;margin-top:8px\">Option C: 18</div></div>",
          "marks": 1,
          "primeLab": {
            "type": "powers",
            "primes": [
              2,
              3,
              5
            ],
            "min": [
              1,
              0,
              0
            ],
            "max": [
              3,
              2,
              1
            ],
            "prompt": "Explore every allowed exponent combination for an even factor."
          }
        },
        {
          "no": 60,
          "question": "In a 3 × 3 magic-product grid using distinct prime numbers, each row and column is required to have product 2310. Which prime number must sit in the center cell?",
          "options": {
            "A": "2",
            "B": "3",
            "C": "5",
            "D": "No such grid exists"
          },
          "answer": "D",
          "explanation": "<div class=\"prime-time-worked\"><strong class=\"prime-time-title\">Can the prime magic grid exist?</strong><ol class=\"prime-time-steps\"><li>Factorize the required row product.<div class=\"prime-time-math\" style=\"overflow-x:auto;text-align:left;margin:4px 0\">\\(\\displaystyle \\begin{aligned}2310&=2\\times1155\\\\&=2\\times3\\times385\\\\&=2\\times3\\times5\\times77\\\\&=2\\times3\\times5\\times7\\times11\\end{aligned}\\)</div></li><li>The product requires five prime factors. Each row has only three prime entries, so their product has exactly three prime factors counting repetitions.</li><li>Three prime entries cannot supply five prime factors. Therefore no such grid exists.</li></ol><div class=\"p4f-correct-key\" style=\"color:#15803d;font-weight:600;margin-top:8px\">Option D: No such grid exists</div></div>",
          "marks": 1
        },
        {
          "no": 61,
          "question": "The LCM of two numbers is 14 times their HCF. The sum of their LCM and HCF is 600. If one number is 80, what is the other number?",
          "options": {
            "A": "160",
            "B": "240",
            "C": "280",
            "D": "320"
          },
          "answer": "C",
          "explanation": "<div class=\"prime-time-worked\"><strong class=\"prime-time-title\">Find the other number using HCF and LCM</strong><div class=\"prime-time-why\"><strong>Why LCM and HCF?</strong> Both HCF and LCM are needed because their product equals the product of the two given numbers.</div><ol class=\"prime-time-steps\"><li>Let HCF be h. Then LCM = 14h. Their sum is 600.<div class=\"prime-time-math\" style=\"overflow-x:auto;text-align:left;margin:4px 0\">\\(\\displaystyle \\begin{aligned}h+14h&=600\\\\15h&=600\\\\h&=600\\div15\\\\&=40\\end{aligned}\\)</div></li><li>Find the LCM.<div class=\"prime-time-math\" style=\"overflow-x:auto;text-align:left;margin:4px 0\">\\(\\displaystyle \\begin{aligned}\\mathrm{LCM}&=14\\times40\\\\&=560\\end{aligned}\\)</div></li><li>For two numbers, product = HCF × LCM. One number is 80.<div class=\"prime-time-math\" style=\"overflow-x:auto;text-align:left;margin:4px 0\">\\(\\displaystyle \\begin{aligned}80\\times x&=40\\times560\\\\x&=\\frac{40\\times560}{80}\\\\&=\\frac{560}{2}\\\\&=\\boxed{280}\\end{aligned}\\)</div></li></ol><div class=\"p4f-correct-key\" style=\"color:#15803d;font-weight:600;margin-top:8px\">Option C: 280</div></div>",
          "marks": 1,
          "method": "LCM and HCF"
        },
        {
          "no": 62,
          "question": "Which of the following numbers has the greatest number of distinct prime factors?",
          "options": {
            "A": "256",
            "B": "420",
            "C": "729",
            "D": "1000"
          },
          "answer": "B",
          "explanation": "<div class=\"prime-time-worked\"><strong class=\"prime-time-title\">Compare distinct prime factors</strong><ol class=\"prime-time-steps\"><li>Factorize the four choices.<div class=\"prime-time-math\" style=\"overflow-x:auto;text-align:left;margin:4px 0\">\\(\\displaystyle \\begin{aligned}256&=2^8\\\\420&=2^2\\times3\\times5\\times7\\\\729&=3^6\\\\1000&=2^3\\times5^3\\end{aligned}\\)</div></li><li>Count different primes: 256 has 1, 420 has 4, 729 has 1, and 1000 has 2.</li><li>420 has the greatest number of distinct primes (2, 3, 5, 7).</li></ol><div class=\"p4f-correct-key\" style=\"color:#15803d;font-weight:600;margin-top:8px\">Option B: 420</div></div>",
          "marks": 1
        },
        {
          "no": 63,
          "question": "If a 4-digit palindrome number 'ABBA' is always divisible by a fixed prime number regardless of digits A and B (with A ≠ 0), which prime number is it?",
          "options": {
            "A": "3",
            "B": "7",
            "C": "11",
            "D": "13"
          },
          "answer": "C",
          "explanation": "<div class=\"prime-time-worked\"><strong class=\"prime-time-title\">Divisibility of a four-digit palindrome</strong><ol class=\"prime-time-steps\"><li>The divisibility rule for 11: subtract the sum of alternate digits from the other alternate sum.</li><li>For ABBA, the sums are A + B and B + A.<div class=\"prime-time-math\" style=\"overflow-x:auto;text-align:left;margin:4px 0\">\\(\\displaystyle \\begin{aligned}\\text{Difference}&=(A+B)-(B+A)\\\\&=A+B-B-A\\\\&=0\\end{aligned}\\)</div></li><li>The difference is always 0, so ABBA is always divisible by 11. Example: 1221 ÷ 11 = 111.</li></ol><div class=\"p4f-correct-key\" style=\"color:#15803d;font-weight:600;margin-top:8px\">Option C: 11</div></div>",
          "marks": 1,
          "primeLab": {
            "type": "palindrome",
            "prompt": "Change A and B; watch the alternating digit sums stay equal."
          }
        },
        {
          "no": 64,
          "question": "A rectangular floor measuring 15 m 17 cm long and 9 m 2 cm wide is to be paved with the minimum number of identical square tiles without cutting. How many tiles are required?",
          "options": {
            "A": "41",
            "B": "220",
            "C": "814",
            "D": "902"
          },
          "answer": "C",
          "explanation": "<div class=\"prime-time-worked\"><strong class=\"prime-time-title\">Minimum square tiles needed for a floor</strong><div class=\"prime-time-why\"><strong>Why HCF only?</strong> To use the minimum number of tiles, use the largest square tile that fits both dimensions without cutting. Its side is the HCF.</div><ol class=\"prime-time-steps\"><li>Convert both dimensions to centimetres.<div class=\"prime-time-math\" style=\"overflow-x:auto;text-align:left;margin:4px 0\">\\(\\displaystyle \\begin{aligned}\\text{Length}&=15\\times100+17\\\\&=1500+17\\\\&=1517\\\\\\text{Width}&=9\\times100+2\\\\&=900+2\\\\&=902\\end{aligned}\\)</div></li><li>Factorize the width. The length is odd and 1517 is not divisible by 11 (11 × 137 = 1507). Test 41.<div class=\"prime-time-math\" style=\"overflow-x:auto;text-align:left;margin:4px 0\">\\(\\displaystyle \\begin{aligned}902&=2\\times451\\\\&=2\\times11\\times41\\\\1517\\div41&=37\\\\1517&=37\\times41\\\\\\mathrm{HCF}&=41\\end{aligned}\\)</div></li><li>The largest square has side 41 cm. Count the tiles along the length and width.<div class=\"prime-time-math\" style=\"overflow-x:auto;text-align:left;margin:4px 0\">\\(\\displaystyle \\begin{aligned}1517\\div41&=37\\\\902\\div41&=22\\end{aligned}\\)</div></li><li>Multiply for the total number of tiles.<div class=\"prime-time-math\" style=\"overflow-x:auto;text-align:left;margin:4px 0\">\\(\\displaystyle \\begin{aligned}\\text{Tiles}&=37\\times22\\\\&=37\\times20+37\\times2\\\\&=740+74\\\\&=\\boxed{814}\\end{aligned}\\)</div></li></ol><div class=\"p4f-correct-key\" style=\"color:#15803d;font-weight:600;margin-top:8px\">Option C: 814</div></div>",
          "marks": 1,
          "method": "HCF",
          "primeLab": {
            "type": "groups",
            "nums": [
              1517,
              902
            ],
            "candidates": [
              1,
              11,
              37,
              41,
              82
            ],
            "kind": "tiles",
            "labels": [
              "Length",
              "Width"
            ],
            "prompt": "Explore how the largest square fitting both dimensions minimizes tile count.",
            "unit": "cm"
          }
        },
        {
          "no": 65,
          "question": "How many prime numbers p are there such that p + 2 and p + 4 are also prime numbers?",
          "options": {
            "A": "0",
            "B": "1",
            "C": "2",
            "D": "Infinitely many"
          },
          "answer": "B",
          "explanation": "<div class=\"prime-time-worked\"><strong class=\"prime-time-title\">Prime numbers p, p + 2 and p + 4</strong><ol class=\"prime-time-steps\"><li>Of any three numbers spaced two apart, one is divisible by 3. If all are prime, that number must be 3 itself.</li><li>p = 2 fails because 4 is composite. If p is greater than 3, the multiple of 3 among the three numbers is greater than 3 and is composite.</li><li>Try p = 3: 3, 5 and 7 are all prime. Therefore exactly one value of p works.</li></ol><div class=\"p4f-correct-key\" style=\"color:#15803d;font-weight:600;margin-top:8px\">Option B: 1</div></div>",
          "marks": 1
        },
        {
          "no": 66,
          "question": "The sum of two positive integers is 120 and their HCF is 15. How many unordered pairs of such numbers exist?",
          "options": {
            "A": "1",
            "B": "2",
            "C": "3",
            "D": "4"
          },
          "answer": "B",
          "explanation": "<div class=\"prime-time-worked\"><strong class=\"prime-time-title\">Count the pairs with sum 120 and HCF 15</strong><div class=\"prime-time-why\"><strong>Why HCF only?</strong> The given HCF is 15. Divide both numbers by 15 first; the remaining numbers must be co-prime.</div><ol class=\"prime-time-steps\"><li>Write the numbers as 15a and 15b. The remaining numbers a and b must have HCF 1.<div class=\"prime-time-math\" style=\"overflow-x:auto;text-align:left;margin:4px 0\">\\(\\displaystyle \\begin{aligned}15a+15b&=120\\\\15(a+b)&=120\\\\a+b&=120\\div15\\\\&=8\\end{aligned}\\)</div></li><li>List the unordered pairs of positive numbers whose sum is 8: (1, 7), (2, 6), (3, 5), (4, 4).</li><li>Only (1, 7) and (3, 5) have HCF 1. Multiply each by 15.<div class=\"prime-time-math\" style=\"overflow-x:auto;text-align:left;margin:4px 0\">\\(\\displaystyle \\begin{aligned}(15\\times1,15\\times7)&=(15,105)\\\\(15\\times3,15\\times5)&=(45,75)\\end{aligned}\\)</div></li><li>There are two valid pairs.</li></ol><div class=\"p4f-correct-key\" style=\"color:#15803d;font-weight:600;margin-top:8px\">Option B: 2</div></div>",
          "marks": 1,
          "method": "HCF"
        },
        {
          "no": 67,
          "question": "What is the largest 4-digit number that leaves a remainder of 3 when divided by 5, 6, 8, and 9?",
          "options": {
            "A": "9720",
            "B": "9723",
            "C": "9963",
            "D": "9993"
          },
          "answer": "B",
          "explanation": "<div class=\"prime-time-worked\"><strong class=\"prime-time-title\">Greatest four-digit number with remainder 3</strong><div class=\"prime-time-why\"><strong>Why LCM only?</strong> After subtracting the common remainder 3, the number must be divisible by every given divisor. Use the LCM to find its greatest allowed multiple.</div><ol class=\"prime-time-steps\"><li>Remove the common remainder 3. The remaining number must be a multiple of 5, 6, 8 and 9.<div class=\"prime-time-math\" style=\"overflow-x:auto;text-align:left;margin:4px 0\">\\(\\displaystyle \\begin{array}{c|rrrr}2&5&6&8&9\\\\2&5&3&4&9\\\\2&5&3&2&9\\\\3&5&3&1&9\\\\3&5&1&1&3\\\\5&5&1&1&1\\\\\\hline&1&1&1&1\\end{array}\\)</div><div class=\"prime-time-math\" style=\"overflow-x:auto;text-align:left;margin:4px 0\">\\(\\displaystyle \\begin{aligned}\\mathrm{LCM}&=2\\times2\\times2\\times3\\times3\\times5\\\\&=4\\times2\\times9\\times5\\\\&=8\\times9\\times5\\\\&=360\\end{aligned}\\)</div></li><li>The greatest possible adjusted number is 9999 − 3 = 9996. Divide by 360.<div class=\"prime-time-math\" style=\"overflow-x:auto;text-align:left;margin:4px 0\">\\(\\displaystyle \\begin{aligned}9996&=360\\times27+276\\\\360\\times27&=360\\times20+360\\times7\\\\&=7200+2520\\\\&=9720\\end{aligned}\\)</div></li><li>Add back the remainder.<div class=\"prime-time-math\" style=\"overflow-x:auto;text-align:left;margin:4px 0\">\\(\\displaystyle \\begin{aligned}\\text{Required number}&=9720+3\\\\&=\\boxed{9723}\\end{aligned}\\)</div></li></ol><div class=\"p4f-correct-key\" style=\"color:#15803d;font-weight:600;margin-top:8px\">Option B: 9723</div></div>",
          "marks": 1,
          "method": "LCM"
        },
        {
          "no": 68,
          "question": "A number has prime factorization \\(2^3\\times 3^2\\times5^1\\). How many total positive factors (including 1 and the number itself) does it have?",
          "options": {
            "A": "6",
            "B": "12",
            "C": "18",
            "D": "24"
          },
          "answer": "D",
          "explanation": "<div class=\"prime-time-worked\"><strong class=\"prime-time-title\">Total number of factors</strong><ol class=\"prime-time-steps\"><li>The prime powers are 2³, 3² and 5¹. A factor may use any power from zero up to the given power.</li><li>Choices for each prime:<div class=\"prime-time-math\" style=\"overflow-x:auto;text-align:left;margin:4px 0\">\\(\\displaystyle \\begin{aligned}\\text{Power of 2}&=3+1\\\\&=4\\\\\\text{Power of 3}&=2+1\\\\&=3\\\\\\text{Power of 5}&=1+1\\\\&=2\\end{aligned}\\)</div></li><li>Multiply the three counts.<div class=\"prime-time-math\" style=\"overflow-x:auto;text-align:left;margin:4px 0\">\\(\\displaystyle \\begin{aligned}\\text{Factors}&=4\\times3\\times2\\\\&=12\\times2\\\\&=\\boxed{24}\\end{aligned}\\)</div></li></ol><div class=\"p4f-correct-key\" style=\"color:#15803d;font-weight:600;margin-top:8px\">Option D: 24</div></div>",
          "marks": 1,
          "primeLab": {
            "type": "powers",
            "primes": [
              2,
              3,
              5
            ],
            "min": [
              0,
              0,
              0
            ],
            "max": [
              3,
              2,
              1
            ],
            "prompt": "Select an exponent for each prime; every combination gives a unique factor."
          }
        },
        {
          "no": 69,
          "question": "If \\(1800=2^a\\times 3^b\\times 5^c\\), what is the value of \\(a+b+c\\)?",
          "options": {
            "A": "6",
            "B": "7",
            "C": "8",
            "D": "9"
          },
          "answer": "B",
          "explanation": "<div class=\"prime-time-worked\"><strong class=\"prime-time-title\">Add the exponents of the prime factors</strong><ol class=\"prime-time-steps\"><li>Factorize 1800 into primes.<div class=\"prime-time-math\" style=\"overflow-x:auto;text-align:left;margin:4px 0\">\\(\\displaystyle \\begin{aligned}1800&=18\\times100\\\\&=(2\\times9)\\times(10\\times10)\\\\&=2\\times3\\times3\\times2\\times5\\times2\\times5\\\\&=2^3\\times3^2\\times5^2\\end{aligned}\\)</div></li><li>Compare with the given form: a = 3, b = 2, c = 2.</li><li>Add the exponents.<div class=\"prime-time-math\" style=\"overflow-x:auto;text-align:left;margin:4px 0\">\\(\\displaystyle \\begin{aligned}a+b+c&=3+2+2\\\\&=5+2\\\\&=\\boxed{7}\\end{aligned}\\)</div></li></ol><div class=\"p4f-correct-key\" style=\"color:#15803d;font-weight:600;margin-top:8px\">Option B: 7</div></div>",
          "marks": 1,
          "primeLab": {
            "type": "tree",
            "tree": [
              1800,
              [
                18,
                [
                  2
                ],
                [
                  9,
                  [
                    3
                  ],
                  [
                    3
                  ]
                ]
              ],
              [
                100,
                [
                  10,
                  [
                    2
                  ],
                  [
                    5
                  ]
                ],
                [
                  10,
                  [
                    2
                  ],
                  [
                    5
                  ]
                ]
              ]
            ],
            "prompt": "Reveal prime leaves and count repeated primes.",
            "targetLabel": "a + b + c = 3 + 2 + 2 = 7"
          }
        },
        {
          "no": 70,
          "question": "Two numbers are in the ratio 3 : 5 and their LCM is 225. What is the difference between the two numbers?",
          "options": {
            "A": "15",
            "B": "30",
            "C": "45",
            "D": "60"
          },
          "answer": "B",
          "explanation": "<div class=\"prime-time-worked\"><strong class=\"prime-time-title\">Difference of numbers in ratio 3 : 5</strong><div class=\"prime-time-why\"><strong>Why LCM only?</strong> The LCM is given. Since the ratio parts 3 and 5 have HCF 1, their LCM is 15 parts. This determines the value of one part.</div><ol class=\"prime-time-steps\"><li>Think of the numbers as 3 parts and 5 parts. The LCM of 3 and 5 is 15.<div class=\"prime-time-math\" style=\"overflow-x:auto;text-align:left;margin:4px 0\">\\(\\displaystyle \\begin{aligned}\\mathrm{LCM}(3,5)&=3\\times5\\\\&=15\\end{aligned}\\)</div></li><li>15 parts correspond to the given LCM 225.<div class=\"prime-time-math\" style=\"overflow-x:auto;text-align:left;margin:4px 0\">\\(\\displaystyle \\begin{aligned}\\text{One part}&=225\\div15\\\\&=15\\end{aligned}\\)</div></li><li>Find the two numbers.<div class=\"prime-time-math\" style=\"overflow-x:auto;text-align:left;margin:4px 0\">\\(\\displaystyle \\begin{aligned}\\text{First}&=3\\times15\\\\&=45\\\\\\text{Second}&=5\\times15\\\\&=75\\end{aligned}\\)</div></li><li>Find their difference.<div class=\"prime-time-math\" style=\"overflow-x:auto;text-align:left;margin:4px 0\">\\(\\displaystyle \\begin{aligned}\\text{Difference}&=75-45\\\\&=\\boxed{30}\\end{aligned}\\)</div></li></ol><div class=\"p4f-correct-key\" style=\"color:#15803d;font-weight:600;margin-top:8px\">Option B: 30</div></div>",
          "marks": 1,
          "method": "LCM"
        },
        {
          "no": 71,
          "question": "A 5-digit number '653XY' is divisible by 80. What is the value of X + Y?",
          "options": {
            "A": "2",
            "B": "4",
            "C": "6",
            "D": "8"
          },
          "answer": "C",
          "explanation": "<div class=\"prime-time-worked\"><strong class=\"prime-time-title\">Find the missing digits of a multiple of 80</strong><ol class=\"prime-time-steps\"><li>653XY lies between 65300 and 65399.</li><li>Find the nearby multiples of 80.<div class=\"prime-time-math\" style=\"overflow-x:auto;text-align:left;margin:4px 0\">\\(\\displaystyle \\begin{aligned}80\\times816&=65280\\\\80\\times817&=65360\\\\80\\times818&=65440\\end{aligned}\\)</div></li><li>Only 65360 is in the required range. So X = 6 and Y = 0.<div class=\"prime-time-math\" style=\"overflow-x:auto;text-align:left;margin:4px 0\">\\(\\displaystyle \\begin{aligned}X+Y&=6+0\\\\&=\\boxed{6}\\end{aligned}\\)</div></li></ol><div class=\"p4f-correct-key\" style=\"color:#15803d;font-weight:600;margin-top:8px\">Option C: 6</div></div>",
          "marks": 1
        },
        {
          "no": 72,
          "question": "Which of the following statements is always true for any two distinct prime numbers p and q greater than 2?",
          "options": {
            "A": "p + q is prime",
            "B": "\\(p^2-q^2\\) is divisible by 8",
            "C": "\\(p\\times q+1\\) is prime",
            "D": "p + q + 1 is even"
          },
          "answer": "B",
          "explanation": "<div class=\"prime-time-worked\"><strong class=\"prime-time-title\">Difference of two odd prime squares</strong><ol class=\"prime-time-steps\"><li>Every prime greater than 2 is odd. Write any odd number as 2k + 1.</li><li>Square it.<div class=\"prime-time-math\" style=\"overflow-x:auto;text-align:left;margin:4px 0\">\\(\\displaystyle \\begin{aligned}(2k+1)^2&=4k^2+4k+1\\\\&=4k(k+1)+1\\end{aligned}\\)</div></li><li>One of two consecutive numbers k and k + 1 is even. Hence 4k(k + 1) is divisible by 8, and every odd square leaves remainder 1 on division by 8.</li><li>Subtracting two odd squares cancels the two remainders of 1. Thus the difference is divisible by 8. Example:<div class=\"prime-time-math\" style=\"overflow-x:auto;text-align:left;margin:4px 0\">\\(\\displaystyle \\begin{aligned}7^2-3^2&=49-9\\\\&=40\\\\&=8\\times5\\end{aligned}\\)</div></li></ol><div class=\"p4f-correct-key\" style=\"color:#15803d;font-weight:600;margin-top:8px\">Option B: \\(p^2-q^2\\) is divisible by 8</div></div>",
          "marks": 1
        },
        {
          "no": 73,
          "question": "Find the least 4-digit number which when divided by 4, 6, 10, and 15 leaves the same remainder 2 in each case.",
          "options": {
            "A": "1018",
            "B": "1020",
            "C": "1022",
            "D": "1082"
          },
          "answer": "C",
          "explanation": "<div class=\"prime-time-worked\"><strong class=\"prime-time-title\">Least four-digit number with remainder 2</strong><div class=\"prime-time-why\"><strong>Why LCM only?</strong> After removing the common remainder, the adjusted number must be a common multiple of every divisor. Find the LCM, then its first suitable multiple.</div><ol class=\"prime-time-steps\"><li>First subtract the remainder 2. The remaining number must divide exactly by 4, 6, 10 and 15.<div class=\"prime-time-math\" style=\"overflow-x:auto;text-align:left;margin:4px 0\">\\(\\displaystyle \\begin{array}{c|rrrr}2&4&6&10&15\\\\2&2&3&5&15\\\\3&1&3&5&15\\\\5&1&1&5&5\\\\\\hline&1&1&1&1\\end{array}\\)</div><div class=\"prime-time-math\" style=\"overflow-x:auto;text-align:left;margin:4px 0\">\\(\\displaystyle \\begin{aligned}\\mathrm{LCM}&=2\\times2\\times3\\times5\\\\&=4\\times3\\times5\\\\&=60\\end{aligned}\\)</div></li><li>The least four-digit number is 1000. The adjusted number must be at least 998.<div class=\"prime-time-math\" style=\"overflow-x:auto;text-align:left;margin:4px 0\">\\(\\displaystyle \\begin{aligned}1000-2&=998\\\\998&=60\\times16+38\\end{aligned}\\)</div></li><li>The next multiple of 60 is<div class=\"prime-time-math\" style=\"overflow-x:auto;text-align:left;margin:4px 0\">\\(\\displaystyle \\begin{aligned}60\\times17&=60\\times(10+7)\\\\&=600+420\\\\&=1020\\end{aligned}\\)</div></li><li>Add the required remainder.<div class=\"prime-time-math\" style=\"overflow-x:auto;text-align:left;margin:4px 0\">\\(\\displaystyle \\begin{aligned}\\text{Number}&=1020+2\\\\&=\\boxed{1022}\\end{aligned}\\)</div></li></ol><div class=\"p4f-correct-key\" style=\"color:#15803d;font-weight:600;margin-top:8px\">Option C: 1022</div></div>",
          "marks": 1,
          "method": "LCM"
        },
        {
          "no": 74,
          "question": "If the HCF of (x, 36) is 6 and the LCM of (x, 36) is 180, what is the value of x?",
          "options": {
            "A": "24",
            "B": "30",
            "C": "45",
            "D": "60"
          },
          "answer": "B",
          "explanation": "<div class=\"prime-time-worked\"><strong class=\"prime-time-title\">Find x using the HCF–LCM rule</strong><div class=\"prime-time-why\"><strong>Why LCM and HCF?</strong> Both HCF and LCM are given. Multiplying them gives the product of the two numbers, which lets us find x.</div><ol class=\"prime-time-steps\"><li>For two positive numbers, their product equals HCF × LCM.</li><li>Substitute the given values and simplify.<div class=\"prime-time-math\" style=\"overflow-x:auto;text-align:left;margin:4px 0\">\\(\\displaystyle \\begin{aligned}x\\times36&=6\\times180\\\\&=1080\\\\x&=\\frac{1080}{36}\\\\&=\\boxed{30}\\end{aligned}\\)</div></li><li>Check: HCF(30, 36) = 6 and LCM(30, 36) = 180.</li></ol><div class=\"p4f-correct-key\" style=\"color:#15803d;font-weight:600;margin-top:8px\">Option B: 30</div></div>",
          "marks": 1,
          "method": "LCM and HCF"
        },
        {
          "no": 75,
          "question": "How many zeros are at the end of the product 1 × 2 × 3 × 4 × … × 25 (25 factorial)?",
          "options": {
            "A": "4",
            "B": "5",
            "C": "6",
            "D": "7"
          },
          "answer": "C",
          "explanation": "<div class=\"prime-time-worked\"><strong class=\"prime-time-title\">Trailing zeros in the product 1 to 25</strong><ol class=\"prime-time-steps\"><li>Each pair 2 × 5 forms 10 and adds one trailing zero. There are more factors of 2 than 5, so count the factors of 5.</li><li>Multiples of 5 are 5, 10, 15, 20 and 25. Each contributes one factor of 5. The number 25 = 5 × 5 contributes one extra factor of 5.</li><li>Add the counts.<div class=\"prime-time-math\" style=\"overflow-x:auto;text-align:left;margin:4px 0\">\\(\\displaystyle \\begin{aligned}\\text{Zeros}&=5+1\\\\&=\\boxed{6}\\end{aligned}\\)</div></li></ol><div class=\"p4f-correct-key\" style=\"color:#15803d;font-weight:600;margin-top:8px\">Option C: 6</div></div>",
          "marks": 1,
          "primeLab": {
            "type": "range",
            "lo": 1,
            "hi": 25,
            "mode": "five",
            "prompt": "Highlight multiples of 5; the tile 25 contributes two factors of 5."
          }
        },
        {
          "no": 76,
          "question": "Look at the factor tree of 60 shown below. What is the missing prime factor X?",
          "options": {
            "A": "3",
            "B": "4",
            "C": "5",
            "D": "6"
          },
          "answer": "C",
          "explanation": "<div class=\"prime-time-worked\"><strong class=\"prime-time-title\">Missing prime factor X</strong><ol class=\"prime-time-steps\"><li>In the given tree, the two branches of 10 are 2 and X.</li><li>Their product equals 10.<div class=\"prime-time-math\" style=\"overflow-x:auto;text-align:left;margin:4px 0\">\\(\\displaystyle \\begin{aligned}2\\times X&=10\\\\X&=10\\div2\\\\&=\\boxed{5}\\end{aligned}\\)</div></li><li>5 is prime, so the branch is complete.</li></ol><div class=\"p4f-correct-key\" style=\"color:#15803d;font-weight:600;margin-top:8px\">Option C: 5</div></div>",
          "marks": 1,
          "image": "/boards/iit-foundation/grade6/prime-time/diagram-76.svg",
          "imageWidth": "360px",
          "primeLab": {
            "type": "tree",
            "tree": [
              60,
              [
                6,
                [
                  2
                ],
                [
                  3
                ]
              ],
              [
                10,
                [
                  2
                ],
                [
                  5
                ]
              ]
            ],
            "prompt": "Reveal the missing leaf X in 10 = 2 × X.",
            "targetLabel": "X = 5"
          }
        },
        {
          "no": 77,
          "question": "In the factor tree of 72 shown below, what value should replace the composite node A?",
          "options": {
            "A": "6",
            "B": "8",
            "C": "9",
            "D": "12"
          },
          "answer": "B",
          "explanation": "<div class=\"prime-time-worked\"><strong class=\"prime-time-title\">Missing composite number A</strong><ol class=\"prime-time-steps\"><li>The two branches of 72 are A and 9. Their product equals 72.<div class=\"prime-time-math\" style=\"overflow-x:auto;text-align:left;margin:4px 0\">\\(\\displaystyle \\begin{aligned}A\\times9&=72\\\\A&=72\\div9\\\\&=\\boxed{8}\\end{aligned}\\)</div></li><li>Check the tree: 2 × 4 = 8.</li></ol><div class=\"p4f-correct-key\" style=\"color:#15803d;font-weight:600;margin-top:8px\">Option B: 8</div></div>",
          "marks": 1,
          "image": "/boards/iit-foundation/grade6/prime-time/diagram-77.svg",
          "imageWidth": "360px",
          "primeLab": {
            "type": "tree",
            "tree": [
              72,
              [
                8,
                [
                  2
                ],
                [
                  4,
                  [
                    2
                  ],
                  [
                    2
                  ]
                ]
              ],
              [
                9,
                [
                  3
                ],
                [
                  3
                ]
              ]
            ],
            "prompt": "Reveal the missing branch A and verify its children.",
            "targetLabel": "A = 8"
          }
        },
        {
          "no": 78,
          "question": "Find the root number N represented by the complete prime factor tree shown below.",
          "options": {
            "A": "140",
            "B": "180",
            "C": "210",
            "D": "420"
          },
          "answer": "C",
          "explanation": "<div class=\"prime-time-worked\"><strong class=\"prime-time-title\">Find the root number N</strong><ol class=\"prime-time-steps\"><li>Find the values of the two branches.<div class=\"prime-time-math\" style=\"overflow-x:auto;text-align:left;margin:4px 0\">\\(\\displaystyle \\begin{aligned}2\\times7&=14\\\\3\\times5&=15\\end{aligned}\\)</div></li><li>Multiply them to get the root.<div class=\"prime-time-math\" style=\"overflow-x:auto;text-align:left;margin:4px 0\">\\(\\displaystyle \\begin{aligned}N&=14\\times15\\\\&=14\\times10+14\\times5\\\\&=140+70\\\\&=\\boxed{210}\\end{aligned}\\)</div></li></ol><div class=\"p4f-correct-key\" style=\"color:#15803d;font-weight:600;margin-top:8px\">Option C: 210</div></div>",
          "marks": 1,
          "image": "/boards/iit-foundation/grade6/prime-time/diagram-78.svg",
          "imageWidth": "360px",
          "primeLab": {
            "type": "tree",
            "tree": [
              210,
              [
                14,
                [
                  2
                ],
                [
                  7
                ]
              ],
              [
                15,
                [
                  3
                ],
                [
                  5
                ]
              ]
            ],
            "prompt": "Trace the prime leaves upward to find the root.",
            "bottomUp": true,
            "targetLabel": "N = 210"
          }
        },
        {
          "no": 79,
          "question": "In the factor tree of 90 below, what is the missing number Y?",
          "options": {
            "A": "6",
            "B": "9",
            "C": "10",
            "D": "15"
          },
          "answer": "C",
          "explanation": "<div class=\"prime-time-worked\"><strong class=\"prime-time-title\">Missing number Y</strong><ol class=\"prime-time-steps\"><li>The branches are 9 and Y. Their product is 90.<div class=\"prime-time-math\" style=\"overflow-x:auto;text-align:left;margin:4px 0\">\\(\\displaystyle \\begin{aligned}9\\times Y&=90\\\\Y&=90\\div9\\\\&=\\boxed{10}\\end{aligned}\\)</div></li><li>Check: the children of Y are 2 and 5; 2 × 5 = 10.</li></ol><div class=\"p4f-correct-key\" style=\"color:#15803d;font-weight:600;margin-top:8px\">Option C: 10</div></div>",
          "marks": 1,
          "image": "/boards/iit-foundation/grade6/prime-time/diagram-79.svg",
          "imageWidth": "360px",
          "primeLab": {
            "type": "tree",
            "tree": [
              90,
              [
                9,
                [
                  3
                ],
                [
                  3
                ]
              ],
              [
                10,
                [
                  2
                ],
                [
                  5
                ]
              ]
            ],
            "prompt": "Reveal Y and its two prime factors.",
            "targetLabel": "Y = 10"
          }
        },
        {
          "no": 80,
          "question": "Using the factor tree of 84 shown below, find the value of P − Q.",
          "options": {
            "A": "14",
            "B": "21",
            "C": "28",
            "D": "42"
          },
          "answer": "B",
          "explanation": "<div class=\"prime-time-worked\"><strong class=\"prime-time-title\">Find P − Q from the tree</strong><ol class=\"prime-time-steps\"><li>Find P from the first split.<div class=\"prime-time-math\" style=\"overflow-x:auto;text-align:left;margin:4px 0\">\\(\\displaystyle \\begin{aligned}2\\times P&=84\\\\P&=84\\div2\\\\&=42\\end{aligned}\\)</div></li><li>Find Q from the lower branches.<div class=\"prime-time-math\" style=\"overflow-x:auto;text-align:left;margin:4px 0\">\\(\\displaystyle \\begin{aligned}Q&=3\\times7\\\\&=21\\end{aligned}\\)</div></li><li>Subtract.<div class=\"prime-time-math\" style=\"overflow-x:auto;text-align:left;margin:4px 0\">\\(\\displaystyle \\begin{aligned}P-Q&=42-21\\\\&=\\boxed{21}\\end{aligned}\\)</div></li></ol><div class=\"p4f-correct-key\" style=\"color:#15803d;font-weight:600;margin-top:8px\">Option B: 21</div></div>",
          "marks": 1,
          "image": "/boards/iit-foundation/grade6/prime-time/diagram-80.svg",
          "imageWidth": "360px",
          "primeLab": {
            "type": "tree",
            "tree": [
              84,
              [
                2
              ],
              [
                42,
                [
                  2
                ],
                [
                  21,
                  [
                    3
                  ],
                  [
                    7
                  ]
                ]
              ]
            ],
            "prompt": "Reveal P and Q, then subtract the two node values.",
            "targetLabel": "P − Q = 42 − 21 = 21"
          }
        },
        {
          "no": 81,
          "question": "In the 2 × 2 prime product grid below, each row and column multiplies to the number shown outside. Find the missing prime number X.",
          "options": {
            "A": "5",
            "B": "7",
            "C": "11",
            "D": "13"
          },
          "answer": "C",
          "explanation": "<div class=\"prime-time-worked\"><strong class=\"prime-time-title\">Missing prime number X in the grid</strong><ol class=\"prime-time-steps\"><li>Use the bottom row product.<div class=\"prime-time-math\" style=\"overflow-x:auto;text-align:left;margin:4px 0\">\\(\\displaystyle \\begin{aligned}3\\times X&=33\\\\X&=33\\div3\\\\&=\\boxed{11}\\end{aligned}\\)</div></li><li>Check the other column: 5 × 11 = 55. Both conditions agree.</li></ol><div class=\"p4f-correct-key\" style=\"color:#15803d;font-weight:600;margin-top:8px\">Option C: 11</div></div>",
          "marks": 1,
          "image": "/boards/iit-foundation/grade6/prime-time/diagram-81.svg",
          "imageWidth": "360px",
          "primeLab": {
            "type": "grid",
            "matrix": [
              [
                7,
                5
              ],
              [
                3,
                11
              ]
            ],
            "prompt": "Reveal X; check both row and column products.",
            "targetLabel": "X = 11"
          }
        },
        {
          "no": 82,
          "question": "In the 2 × 2 prime product grid below, find the sum A + B of the two missing prime numbers.",
          "options": {
            "A": "16",
            "B": "18",
            "C": "20",
            "D": "24"
          },
          "answer": "C",
          "explanation": "<div class=\"prime-time-worked\"><strong class=\"prime-time-title\">Find A + B from the grid</strong><ol class=\"prime-time-steps\"><li>Find A from the top row.<div class=\"prime-time-math\" style=\"overflow-x:auto;text-align:left;margin:4px 0\">\\(\\displaystyle \\begin{aligned}2\\times A&=14\\\\A&=14\\div2\\\\&=7\\end{aligned}\\)</div></li><li>Find B from the bottom row.<div class=\"prime-time-math\" style=\"overflow-x:auto;text-align:left;margin:4px 0\">\\(\\displaystyle \\begin{aligned}5\\times B&=65\\\\B&=65\\div5\\\\&=13\\end{aligned}\\)</div></li><li>Add both numbers.<div class=\"prime-time-math\" style=\"overflow-x:auto;text-align:left;margin:4px 0\">\\(\\displaystyle \\begin{aligned}A+B&=7+13\\\\&=\\boxed{20}\\end{aligned}\\)</div></li></ol><div class=\"p4f-correct-key\" style=\"color:#15803d;font-weight:600;margin-top:8px\">Option C: 20</div></div>",
          "marks": 1,
          "image": "/boards/iit-foundation/grade6/prime-time/diagram-82.svg",
          "imageWidth": "360px",
          "primeLab": {
            "type": "grid",
            "matrix": [
              [
                2,
                7
              ],
              [
                5,
                13
              ]
            ],
            "prompt": "Reveal A and B and verify the grid.",
            "targetLabel": "A + B = 7 + 13 = 20"
          }
        },
        {
          "no": 83,
          "question": "In the 2 × 2 prime product grid below, what is the missing bottom row product '?'?",
          "options": {
            "A": "24",
            "B": "121",
            "C": "143",
            "D": "169"
          },
          "answer": "C",
          "explanation": "<div class=\"prime-time-worked\"><strong class=\"prime-time-title\">Find the missing bottom-row product</strong><ol class=\"prime-time-steps\"><li>The bottom row contains 11 and 13. The row product is their product.</li><li>Multiply step by step.<div class=\"prime-time-math\" style=\"overflow-x:auto;text-align:left;margin:4px 0\">\\(\\displaystyle \\begin{aligned}\\text{Product}&=11\\times13\\\\&=11\\times10+11\\times3\\\\&=110+33\\\\&=\\boxed{143}\\end{aligned}\\)</div></li></ol><div class=\"p4f-correct-key\" style=\"color:#15803d;font-weight:600;margin-top:8px\">Option C: 143</div></div>",
          "marks": 1,
          "image": "/boards/iit-foundation/grade6/prime-time/diagram-83.svg",
          "imageWidth": "360px",
          "primeLab": {
            "type": "grid",
            "matrix": [
              [
                2,
                3
              ],
              [
                11,
                13
              ]
            ],
            "prompt": "Reveal the entries and compute the bottom row product.",
            "targetLabel": "Bottom row product = 143"
          }
        },
        {
          "no": 84,
          "question": "The Venn diagram below shows all positive factors of 18 and 24. Which common factor is represented by X in the overlapping region?",
          "options": {
            "A": "4",
            "B": "6",
            "C": "8",
            "D": "9"
          },
          "answer": "B",
          "explanation": "<div class=\"prime-time-worked\"><strong class=\"prime-time-title\">Find the missing shared factor</strong><div class=\"prime-time-why\"><strong>Why common factors?</strong> The overlapping part shows factors shared by both numbers. We list common factors directly; no LCM calculation is needed.</div><ol class=\"prime-time-steps\"><li>List the factors of 18: 1, 2, 3, 6, 9, 18.</li><li>List the factors of 24: 1, 2, 3, 4, 6, 8, 12, 24.</li><li>The common factors are 1, 2, 3 and 6. The missing factor in the overlap is 6.</li></ol><div class=\"p4f-correct-key\" style=\"color:#15803d;font-weight:600;margin-top:8px\">Option B: 6</div></div>",
          "marks": 1,
          "image": "/boards/iit-foundation/grade6/prime-time/diagram-84.svg",
          "imageWidth": "360px",
          "primeLab": {
            "type": "venn",
            "nums": [
              18,
              24
            ],
            "mode": "factors",
            "prompt": "Reveal which factors go in each part of the Venn diagram."
          }
        },
        {
          "no": 85,
          "question": "The Venn diagram below compares the prime factors of 30 and 42. Which prime factor belongs in the green region labeled P?",
          "options": {
            "A": "5",
            "B": "7",
            "C": "11",
            "D": "14"
          },
          "answer": "B",
          "explanation": "<div class=\"prime-time-worked\"><strong class=\"prime-time-title\">Find the prime only in the 42 region</strong><ol class=\"prime-time-steps\"><li>Write the two numbers as products of primes.<div class=\"prime-time-math\" style=\"overflow-x:auto;text-align:left;margin:4px 0\">\\(\\displaystyle \\begin{aligned}30&=2\\times3\\times5\\\\42&=2\\times3\\times7\\end{aligned}\\)</div></li><li>2 and 3 are shared. 5 belongs only to 30, and 7 belongs only to 42. Hence P = 7.</li></ol><div class=\"p4f-correct-key\" style=\"color:#15803d;font-weight:600;margin-top:8px\">Option B: 7</div></div>",
          "marks": 1,
          "image": "/boards/iit-foundation/grade6/prime-time/diagram-85.svg",
          "imageWidth": "360px",
          "primeLab": {
            "type": "venn",
            "nums": [
              30,
              42
            ],
            "mode": "prime",
            "prompt": "Sort the prime factors by membership in 30 or 42."
          }
        },
        {
          "no": 86,
          "question": "On the number line below, Frog A jumps 4 units at a time and Frog B jumps 6 units at a time starting from 0. At what number X do they first land together after 0?",
          "options": {
            "A": "8",
            "B": "10",
            "C": "12",
            "D": "24"
          },
          "answer": "C",
          "explanation": "<div class=\"prime-time-worked\"><strong class=\"prime-time-title\">First common landing of the two frogs</strong><div class=\"prime-time-why\"><strong>Why LCM only?</strong> The jump sizes are fixed. A landing point shared by both frogs is a common multiple, so the first positive one is the LCM.</div><ol class=\"prime-time-steps\"><li>List the landing positions.<div class=\"prime-time-math\" style=\"overflow-x:auto;text-align:left;margin:4px 0\">\\(\\displaystyle A:\\ 4,8,12,16,\\ldots\\)</div><div class=\"prime-time-math\" style=\"overflow-x:auto;text-align:left;margin:4px 0\">\\(\\displaystyle B:\\ 6,12,18,24,\\ldots\\)</div></li><li>Find the LCM of the jump sizes.<div class=\"prime-time-math\" style=\"overflow-x:auto;text-align:left;margin:4px 0\">\\(\\displaystyle \\begin{array}{c|rr}2&4&6\\\\2&2&3\\\\3&1&3\\\\\\hline&1&1\\end{array}\\)</div><div class=\"prime-time-math\" style=\"overflow-x:auto;text-align:left;margin:4px 0\">\\(\\displaystyle \\begin{aligned}\\mathrm{LCM}&=2\\times2\\times3\\\\&=4\\times3\\\\&=12\\end{aligned}\\)</div></li><li>The first shared landing after zero is 12.</li></ol><div class=\"p4f-correct-key\" style=\"color:#15803d;font-weight:600;margin-top:8px\">Option C: 12</div></div>",
          "marks": 1,
          "image": "/boards/iit-foundation/grade6/prime-time/diagram-86.svg",
          "imageWidth": "360px",
          "method": "LCM",
          "primeLab": {
            "type": "cycles",
            "nums": [
              4,
              6
            ],
            "end": 12,
            "labels": [
              "Frog A",
              "Frog B"
            ],
            "prompt": "Advance the jumps and watch both frogs land on 12.",
            "unit": "units",
            "offset": 0,
            "kind": "jump",
            "target": 12
          }
        },
        {
          "no": 87,
          "question": "The figure below shows a 24 m × 18 m floor covered completely with the largest possible identical square tiles. How many tiles are used in total?",
          "options": {
            "A": "6",
            "B": "12",
            "C": "18",
            "D": "24"
          },
          "answer": "B",
          "explanation": "<div class=\"prime-time-worked\"><strong class=\"prime-time-title\">Number of largest square tiles</strong><div class=\"prime-time-why\"><strong>Why HCF only?</strong> The largest tile side must divide both floor dimensions exactly. Finding their HCF gives that side.</div><ol class=\"prime-time-steps\"><li>Find the HCF of length and width.<div class=\"prime-time-math\" style=\"overflow-x:auto;text-align:left;margin:4px 0\">\\(\\displaystyle \\begin{array}{c|rr}2&24&18\\\\3&12&9\\\\\\hline&4&3\\end{array}\\)</div><div class=\"prime-time-math\" style=\"overflow-x:auto;text-align:left;margin:4px 0\">\\(\\displaystyle \\begin{aligned}\\mathrm{HCF}&=2\\times3\\\\&=6\\end{aligned}\\)</div></li><li>The tile side is 6 m. Calculate the number of tiles along each dimension.<div class=\"prime-time-math\" style=\"overflow-x:auto;text-align:left;margin:4px 0\">\\(\\displaystyle \\begin{aligned}\\text{Along length}&=24\\div6\\\\&=4\\\\\\text{Along width}&=18\\div6\\\\&=3\\end{aligned}\\)</div></li><li>Multiply to find the total.<div class=\"prime-time-math\" style=\"overflow-x:auto;text-align:left;margin:4px 0\">\\(\\displaystyle \\begin{aligned}\\text{Tiles}&=4\\times3\\\\&=\\boxed{12}\\end{aligned}\\)</div></li></ol><div class=\"p4f-correct-key\" style=\"color:#15803d;font-weight:600;margin-top:8px\">Option B: 12</div></div>",
          "marks": 1,
          "image": "/boards/iit-foundation/grade6/prime-time/diagram-87.svg",
          "imageWidth": "360px",
          "method": "HCF",
          "primeLab": {
            "type": "groups",
            "nums": [
              24,
              18
            ],
            "candidates": [
              2,
              3,
              4,
              6,
              9
            ],
            "kind": "tiles",
            "labels": [
              "Length",
              "Width"
            ],
            "prompt": "Try square tile sizes and count the tiles that fit without cutting.",
            "unit": "m"
          }
        }
      ]
    }
  ]
};
