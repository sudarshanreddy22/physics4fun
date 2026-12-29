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
          "explanation": "<div class=\"prime-time-worked\"><strong class=\"prime-time-title\">Classify 1 by counting its factors</strong><ol class=\"prime-time-steps\"><li>A prime number has exactly two positive factors; a composite number has more than two.</li><li>Factors of 1: {1}. There is only one factor, so 1 is neither prime nor composite.</li><li>0 is not a positive integer.</li></ol><div class=\"p4f-correct-key\" style=\"color:#15803d;font-weight:600;margin-top:8px\">Option B: 1</div></div>",
          "marks": 1,
          "primeLab": {
            "type": "factor",
            "nums": [
              1,
              2,
              3,
              4
            ],
            "prompt": "Choose a number and count its positive factors.",
            "mode": "factors"
          }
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
          "explanation": "<div class=\"prime-time-worked\"><strong class=\"prime-time-title\">Find the first prime number</strong><ol class=\"prime-time-steps\"><li>1 has only one positive factor, so it is not prime.</li><li>2 has factors 1 and 2 only; it is therefore the smallest prime.</li></ol><div class=\"p4f-correct-key\" style=\"color:#15803d;font-weight:600;margin-top:8px\">Option C: 2</div></div>",
          "marks": 1,
          "primeLab": {
            "type": "factor",
            "nums": [
              1,
              2,
              3,
              4
            ],
            "prompt": "Compare factors from the smallest positive numbers.",
            "mode": "factors"
          }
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
          "explanation": "<div class=\"prime-time-worked\"><strong class=\"prime-time-title\">Find the first composite number</strong><ol class=\"prime-time-steps\"><li>2 and 3 each have exactly two factors.</li><li>4 has factors 1, 2 and 4. Since it has more than two factors, it is composite.</li></ol><div class=\"p4f-correct-key\" style=\"color:#15803d;font-weight:600;margin-top:8px\">Option C: 4</div></div>",
          "marks": 1,
          "primeLab": {
            "type": "factor",
            "nums": [
              2,
              3,
              4,
              6
            ],
            "prompt": "Compare the four choices by their factors.",
            "mode": "factors"
          }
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
          "explanation": "<div class=\"prime-time-worked\"><strong class=\"prime-time-title\">Test for a perfect number</strong><ol class=\"prime-time-steps\"><li>A perfect number equals the sum of its proper factors (all positive factors except itself).</li><li>6 has proper factors 1, 2 and 3.</li><li>1 + 2 + 3 = 6, or 1 + 2 + 3 + 6 = 12 = 2 × 6.</li></ol><div class=\"p4f-correct-key\" style=\"color:#15803d;font-weight:600;margin-top:8px\">Option B: 6</div></div>",
          "marks": 1,
          "primeLab": {
            "type": "factor",
            "nums": [
              4,
              6,
              8,
              9
            ],
            "prompt": "Choose a number; compare the sum of its proper factors with the number.",
            "mode": "perfect"
          }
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
          "explanation": "<div class=\"prime-time-worked\"><strong class=\"prime-time-title\">Count primes between 10 and 30</strong><ol class=\"prime-time-steps\"><li>Cross out numbers divisible by 2, 3 or 5 in the range 11 to 29. A composite number here must have a prime factor at most 5.</li><li>The remaining primes are 11, 13, 17, 19, 23 and 29.</li><li>Total = 6.</li></ol><div class=\"p4f-correct-key\" style=\"color:#15803d;font-weight:600;margin-top:8px\">Option B: 6</div></div>",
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
          "explanation": "<div class=\"prime-time-worked\"><strong class=\"prime-time-title\">Check both primality and digit sum</strong><ol class=\"prime-time-steps\"><li>Check the digit sums: 23 → 5; 29 → 11; 37 → 10; 41 → 5.</li><li>Only 10 is composite (10 = 2 × 5).</li><li>37 has no factor 2, 3 or 5; it is prime.</li></ol><div class=\"p4f-correct-key\" style=\"color:#15803d;font-weight:600;margin-top:8px\">Option C: 37</div></div>",
          "marks": 1,
          "primeLab": {
            "type": "factor",
            "nums": [
              23,
              29,
              37,
              41
            ],
            "prompt": "Select each number and compare its digit sum with its own factors.",
            "mode": "digits"
          }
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
          "explanation": "<div class=\"prime-time-worked\"><strong class=\"prime-time-title\">Find a composite number with a prime digit sum</strong><ol class=\"prime-time-steps\"><li>25 = 5 × 5, so 25 is composite. Its digit sum is 2 + 5 = 7, a prime.</li><li>27 has digit sum 9 (composite); 31 and 43 are themselves prime.</li></ol><div class=\"p4f-correct-key\" style=\"color:#15803d;font-weight:600;margin-top:8px\">Option A: 25</div></div>",
          "marks": 1,
          "primeLab": {
            "type": "factor",
            "nums": [
              25,
              27,
              31,
              43
            ],
            "prompt": "Check the two properties independently.",
            "mode": "digits"
          }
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
          "explanation": "<div class=\"prime-time-worked\"><strong class=\"prime-time-title\">Find the first odd composite</strong><ol class=\"prime-time-steps\"><li>The odd numbers 3, 5 and 7 have only two positive factors.</li><li>9 = 3 × 3 has factors 1, 3 and 9. Therefore 9 is the first odd composite.</li></ol><div class=\"p4f-correct-key\" style=\"color:#15803d;font-weight:600;margin-top:8px\">Option D: 9</div></div>",
          "marks": 1,
          "primeLab": {
            "type": "factor",
            "nums": [
              3,
              5,
              7,
              9
            ],
            "prompt": "Try the possible odd numbers.",
            "mode": "factors"
          }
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
          "explanation": "<div class=\"prime-time-worked\"><strong class=\"prime-time-title\">Find a counterexample</strong><ol class=\"prime-time-steps\"><li>2 is the only even prime; all other primes are odd.</li><li>2 + 3 = 5, which is odd, so the statement that every sum of two primes is even is false.</li><li>Every composite has a prime factor, and there are infinitely many primes.</li></ol><div class=\"p4f-correct-key\" style=\"color:#15803d;font-weight:600;margin-top:8px\">Option C: The sum of any two prime numbers is always even.</div></div>",
          "marks": 1,
          "primeLab": {
            "type": "cases",
            "prompt": "Select a statement to examine its evidence.",
            "cases": [
              {
                "label": "A",
                "equation": "2 is even; 4 = 2 × 2",
                "detail": "Every even number greater than 2 has factor 2.",
                "status": "pass"
              },
              {
                "label": "B",
                "equation": "12 = 2 × 2 × 3",
                "detail": "Composite numbers have prime factors.",
                "status": "pass"
              },
              {
                "label": "C",
                "equation": "2 + 3 = 5",
                "detail": "A single odd sum disproves “always even”.",
                "status": "fail"
              },
              {
                "label": "D",
                "equation": "2, 3, 5, 7, 11, …",
                "detail": "Primes never run out.",
                "status": "pass"
              }
            ]
          }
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
          "explanation": "<div class=\"prime-time-worked\"><strong class=\"prime-time-title\">Understand co-prime numbers</strong><div class=\"prime-time-why\"><strong>Why HCF only?</strong> Co-primality checks shared factors, not shared multiples. HCF = 1 is the defining condition; LCM is not needed.</div><ol class=\"prime-time-steps\"><li>Co-prime numbers share only the positive factor 1.</li><li>Example: factors of 8 are 1, 2, 4, 8; factors of 9 are 1, 3, 9.</li><li>Their HCF is 1 even though both are composite.</li></ol><div class=\"p4f-correct-key\" style=\"color:#15803d;font-weight:600;margin-top:8px\">Option C: They have no common positive factor other than 1.</div></div>",
          "marks": 1,
          "method": "HCF",
          "primeLab": {
            "type": "groups",
            "nums": [
              8,
              9
            ],
            "candidates": [
              1,
              2,
              3,
              4
            ],
            "kind": "factor",
            "labels": [
              "8",
              "9"
            ],
            "prompt": "Try each possible common factor.",
            "unit": ""
          }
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
          "explanation": "<div class=\"prime-time-worked\"><strong class=\"prime-time-title\">Identify the co-prime pair</strong><div class=\"prime-time-why\"><strong>Why HCF only?</strong> The question asks whether the numbers have any common factor greater than 1. HCF tests this directly; LCM does not.</div><ol class=\"prime-time-steps\"><li>12 and 18 share factor 6; 15 and 25 share factor 5; 14 and 28 share factor 14.</li><li>10 = 2 × 5 and 21 = 3 × 7 have no common prime factors.</li><li>HCF(10, 21) = 1.</li></ol><div class=\"p4f-correct-key\" style=\"color:#15803d;font-weight:600;margin-top:8px\">Option B: 10 and 21</div></div>",
          "marks": 1,
          "method": "HCF",
          "primeLab": {
            "type": "cases",
            "prompt": "Select each pair and inspect its common factors.",
            "cases": [
              {
                "label": "12 & 18",
                "equation": "Common: 1, 2, 3, 6",
                "detail": "HCF = 6",
                "status": "fail"
              },
              {
                "label": "10 & 21",
                "equation": "Common: 1",
                "detail": "HCF = 1; co-prime",
                "status": "pass"
              },
              {
                "label": "15 & 25",
                "equation": "Common: 1, 5",
                "detail": "HCF = 5",
                "status": "fail"
              },
              {
                "label": "14 & 28",
                "equation": "Common: 1, 2, 7, 14",
                "detail": "HCF = 14",
                "status": "fail"
              }
            ]
          }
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
          "explanation": "<div class=\"prime-time-worked\"><strong class=\"prime-time-title\">Apply the divisibility rule for 5</strong><ol class=\"prime-time-steps\"><li>Multiples of 5 alternate between units digits 0 and 5.</li><li>Any integer with units digit 0 or 5 is divisible by 5. For example, 35 ÷ 5 = 7 and 40 ÷ 5 = 8.</li></ol><div class=\"p4f-correct-key\" style=\"color:#15803d;font-weight:600;margin-top:8px\">Option D: 5</div></div>",
          "marks": 1,
          "primeLab": {
            "type": "divisibility",
            "nums": [
              30,
              31,
              32,
              33,
              34,
              35,
              36,
              37,
              38,
              39,
              40
            ],
            "divisors": [
              5
            ],
            "prompt": "Select examples with different units digits."
          }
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
          "explanation": "<div class=\"prime-time-worked\"><strong class=\"prime-time-title\">Use the last two digits to test divisibility by 4</strong><ol class=\"prime-time-steps\"><li>A number is divisible by 4 if its last two digits form a multiple of 4.</li><li>924 → 24; 1200 → 00; 2416 → 16: each divides by 4 exactly.</li><li>1170 → 70 = 4 × 17 + 2, so 1170 is not divisible by 4.</li></ol><div class=\"p4f-correct-key\" style=\"color:#15803d;font-weight:600;margin-top:8px\">Option C: 1,170</div></div>",
          "marks": 1,
          "primeLab": {
            "type": "divisibility",
            "nums": [
              924,
              1200,
              1170,
              2416
            ],
            "divisors": [
              4
            ],
            "prompt": "Try each number; the last two digits determine the remainder."
          }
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
          "explanation": "<div class=\"prime-time-worked\"><strong class=\"prime-time-title\">Combine divisibility by 2 and 3</strong><div class=\"prime-time-why\"><strong>Why LCM only?</strong> We need a common multiple of 2 and 3: the smallest such positive multiple is 6 and every common multiple is divisible by it. HCF = 1 would not express the combined condition.</div><ol class=\"prime-time-steps\"><li>2 and 3 have no common prime factor, so LCM(2, 3) = 2 × 3 = 6.</li><li>Every number divisible by both 2 and 3 is a multiple of 6. Example: 12 and 18.</li></ol><div class=\"p4f-correct-key\" style=\"color:#15803d;font-weight:600;margin-top:8px\">Option B: 6</div></div>",
          "marks": 1,
          "method": "LCM",
          "primeLab": {
            "type": "multiples",
            "nums": [
              2,
              3
            ],
            "candidates": [
              2,
              3,
              6,
              8,
              9,
              12,
              18
            ],
            "prompt": "Test numbers for divisibility by both 2 and 3.",
            "offset": 0,
            "unit": ""
          }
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
          "explanation": "<div class=\"prime-time-worked\"><strong class=\"prime-time-title\">Find the smallest digit using the rule for 3</strong><ol class=\"prime-time-steps\"><li>The digit sum of 1*43 is 1 + * + 4 + 3 = 8 + *.</li><li>For * = 0 the sum 8 is not divisible by 3. For * = 1 the sum 9 is divisible by 3.</li><li>The smallest possible digit is 1.</li></ol><div class=\"p4f-correct-key\" style=\"color:#15803d;font-weight:600;margin-top:8px\">Option B: 1</div></div>",
          "marks": 1,
          "primeLab": {
            "type": "divisibility",
            "nums": [
              1043,
              1143,
              1243,
              1343
            ],
            "divisors": [
              3
            ],
            "prompt": "Try the missing digit; examine the digit sum."
          }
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
          "explanation": "<div class=\"prime-time-worked\"><strong class=\"prime-time-title\">Break 54 into prime factors</strong><ol class=\"prime-time-steps\"><li>54 = 2 × 27.</li><li>27 = 3 × 9 = 3 × 3 × 3.</li><li>54 = 2 × 3³. Stop splitting only when all factors are prime.</li></ol><div class=\"p4f-correct-key\" style=\"color:#15803d;font-weight:600;margin-top:8px\">Option B: \\(2\\times 3^3\\)</div></div>",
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
          "explanation": "<div class=\"prime-time-worked\"><strong class=\"prime-time-title\">Find the greatest prime factor of 84</strong><ol class=\"prime-time-steps\"><li>84 = 2 × 42 = 2 × 2 × 21.</li><li>21 = 3 × 7. Therefore 84 = 2² × 3 × 7.</li><li>The distinct prime factors are 2, 3 and 7; the greatest is 7.</li></ol><div class=\"p4f-correct-key\" style=\"color:#15803d;font-weight:600;margin-top:8px\">Option C: 7</div></div>",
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
          "explanation": "<div class=\"prime-time-worked\"><strong class=\"prime-time-title\">Look for three different prime factors</strong><ol class=\"prime-time-steps\"><li>20 = 2 × 2 × 5; 45 = 3 × 3 × 5; 147 = 3 × 7 × 7. Each repeats a prime.</li><li>165 = 3 × 5 × 11. All three prime factors are different.</li></ol><div class=\"p4f-correct-key\" style=\"color:#15803d;font-weight:600;margin-top:8px\">Option D: 165</div></div>",
          "marks": 1,
          "primeLab": {
            "type": "factor",
            "nums": [
              20,
              45,
              147,
              165
            ],
            "prompt": "Compare prime factorizations and count distinct prime factors.",
            "mode": "distinct"
          }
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
          "explanation": "<div class=\"prime-time-worked\"><strong class=\"prime-time-title\">Largest jump reaching both targets</strong><div class=\"prime-time-why\"><strong>Why HCF only?</strong> The two targets are fixed and the jump size must divide both, with no overshoot. We want the largest such common factor, not the next common landing of two given jump sizes.</div><ol class=\"prime-time-steps\"><li>A jump length d must divide both 28 and 70 exactly.</li><li>28 = 2² × 7; 70 = 2 × 5 × 7.</li><li>HCF = 2 × 7 = 14. Then 28 ÷ 14 = 2 jumps and 70 ÷ 14 = 5 jumps.</li></ol><div class=\"p4f-correct-key\" style=\"color:#15803d;font-weight:600;margin-top:8px\">Option B: 14</div></div>",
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
          "explanation": "<div class=\"prime-time-worked\"><strong class=\"prime-time-title\">List multiples of 40 in a range</strong><ol class=\"prime-time-steps\"><li>40 × 7 = 280, below 310.</li><li>40 × 8 = 320; 40 × 9 = 360; 40 × 10 = 400.</li><li>40 × 11 = 440, above 410. Thus the list is 320, 360, 400.</li></ol><div class=\"p4f-correct-key\" style=\"color:#15803d;font-weight:600;margin-top:8px\">Option B: 320, 360, 400</div></div>",
          "marks": 1,
          "primeLab": {
            "type": "multiples",
            "nums": [
              40
            ],
            "candidates": [
              280,
              310,
              320,
              340,
              350,
              360,
              380,
              390,
              400,
              410,
              440
            ],
            "prompt": "Check whether each candidate is a multiple of 40; keep only values between 310 and 410.",
            "offset": 0,
            "unit": ""
          }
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
          "explanation": "<div class=\"prime-time-worked\"><strong class=\"prime-time-title\">Count the factors of a prime</strong><ol class=\"prime-time-steps\"><li>A prime is a positive integer greater than 1 divisible only by 1 and itself.</li><li>Examples: 5 has factors 1 and 5; 13 has factors 1 and 13.</li><li>Every prime has exactly 2 positive factors.</li></ol><div class=\"p4f-correct-key\" style=\"color:#15803d;font-weight:600;margin-top:8px\">Option B: 2</div></div>",
          "marks": 1,
          "primeLab": {
            "type": "factor",
            "nums": [
              2,
              5,
              13,
              15
            ],
            "prompt": "Compare prime and composite factor counts.",
            "mode": "factors"
          }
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
          "explanation": "<div class=\"prime-time-worked\"><strong class=\"prime-time-title\">Follow the chain of factors</strong><ol class=\"prime-time-steps\"><li>If a divides b, then b = a × m for some integer m.</li><li>If b divides c, then c = b × n = a × m × n.</li><li>Therefore c is a multiple of a, or a is a factor of c.</li></ol><div class=\"p4f-correct-key\" style=\"color:#15803d;font-weight:600;margin-top:8px\">Option B: a is a factor of c</div></div>",
          "marks": 1,
          "primeLab": {
            "type": "cases",
            "prompt": "Follow a factor chain from the first number to the last.",
            "cases": [
              {
                "label": "a → b",
                "equation": "3 × 4 = 12",
                "detail": "3 is a factor of 12.",
                "status": "info"
              },
              {
                "label": "b → c",
                "equation": "12 × 5 = 60",
                "detail": "12 is a factor of 60.",
                "status": "info"
              },
              {
                "label": "a → c",
                "equation": "3 × (4 × 5) = 60",
                "detail": "3 is a factor of 60.",
                "status": "pass"
              }
            ]
          }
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
          "explanation": "<div class=\"prime-time-worked\"><strong class=\"prime-time-title\">Check twin primes</strong><ol class=\"prime-time-steps\"><li>Twin primes must both be prime and differ by exactly 2.</li><li>11 and 13 are prime, and 13 − 11 = 2.</li><li>The other pairs fail the difference or primality condition.</li></ol><div class=\"p4f-correct-key\" style=\"color:#15803d;font-weight:600;margin-top:8px\">Option B: (11, 13)</div></div>",
          "marks": 1,
          "primeLab": {
            "type": "cases",
            "prompt": "Check both twin-prime conditions.",
            "cases": [
              {
                "label": "3, 7",
                "equation": "7 − 3 = 4",
                "detail": "Both are prime, but gap is not 2.",
                "status": "fail"
              },
              {
                "label": "11, 13",
                "equation": "13 − 11 = 2",
                "detail": "Both are prime; gap is 2.",
                "status": "pass"
              },
              {
                "label": "17, 21",
                "equation": "21 = 3 × 7",
                "detail": "21 is composite.",
                "status": "fail"
              },
              {
                "label": "29, 33",
                "equation": "33 = 3 × 11",
                "detail": "33 is composite.",
                "status": "fail"
              }
            ]
          }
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
          "explanation": "<div class=\"prime-time-worked\"><strong class=\"prime-time-title\">Complete the prime-product grid</strong><ol class=\"prime-time-steps\"><li>15 = 3 × 5 and 35 = 7 × 5, so each row must contain these prime pairs.</li><li>Place 3 above 7 in the first column: 3 × 7 = 21. Place 5 above 5 in the second: 5 × 5 = 25.</li><li>The entries are 3, 5, 7, 5.</li></ol><div class=\"p4f-correct-key\" style=\"color:#15803d;font-weight:600;margin-top:8px\">Option A: 3, 5, 5, 7</div></div>",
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
          "explanation": "<div class=\"prime-time-worked\"><strong class=\"prime-time-title\">Check multiples of 7 for remainder 3</strong><ol class=\"prime-time-steps\"><li>Each listed number is a multiple of 7. Divide each by 4.</li><li>21 = 4 × 5 + 1; 35 = 4 × 8 + 3; 49 = 4 × 12 + 1; 63 = 4 × 15 + 3.</li><li>35 and 63 satisfy the remainder condition, and 35 is the smaller listed number.</li></ol><div class=\"p4f-correct-key\" style=\"color:#15803d;font-weight:600;margin-top:8px\">Option B: 35</div></div>",
          "marks": 1,
          "primeLab": {
            "type": "cases",
            "prompt": "Compare the actual remainders on dividing by 4.",
            "cases": [
              {
                "label": "21",
                "equation": "21 = 4 × 5 + 1",
                "detail": "Remainder 1",
                "status": "fail"
              },
              {
                "label": "35",
                "equation": "35 = 4 × 8 + 3",
                "detail": "Remainder 3; smallest valid choice",
                "status": "pass"
              },
              {
                "label": "49",
                "equation": "49 = 4 × 12 + 1",
                "detail": "Remainder 1",
                "status": "fail"
              },
              {
                "label": "63",
                "equation": "63 = 4 × 15 + 3",
                "detail": "Remainder 3, but larger than 35.",
                "status": "pass"
              }
            ]
          }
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
          "explanation": "<div class=\"prime-time-worked\"><strong class=\"prime-time-title\">Maximum identical sweet boxes</strong><div class=\"prime-time-why\"><strong>Why HCF only?</strong> The two fixed quantities must be divided among the same number of boxes with no remainder. The maximum number of boxes is the highest common factor, not a future common multiple.</div><ol class=\"prime-time-steps\"><li>36 = 2² × 3²; 48 = 2⁴ × 3.</li><li>HCF = 2² × 3 = 12 boxes.</li><li>Each box has 36 ÷ 12 = 3 laddoos and 48 ÷ 12 = 4 barfis; none remain.</li></ol><div class=\"p4f-correct-key\" style=\"color:#15803d;font-weight:600;margin-top:8px\">Option C: 12</div></div>",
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
          "explanation": "<div class=\"prime-time-worked\"><strong class=\"prime-time-title\">Next joint bell ring</strong><div class=\"prime-time-why\"><strong>Why LCM only?</strong> The same events repeat at fixed intervals. The next joint ring must occur at the smallest positive time divisible by all three intervals; HCF would give a shorter shared divisor, not a joint ring.</div><ol class=\"prime-time-steps\"><li>12 = 2² × 3; 15 = 3 × 5; 20 = 2² × 5.</li><li>LCM = 2² × 3 × 5 = 60 minutes.</li><li>8:00 AM + 60 minutes = 9:00 AM.</li></ol><div class=\"p4f-correct-key\" style=\"color:#15803d;font-weight:600;margin-top:8px\">Option C: 9:00 AM</div></div>",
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
          "explanation": "<div class=\"prime-time-worked\"><strong class=\"prime-time-title\">Greatest number of saplings in each row</strong><div class=\"prime-time-why\"><strong>Why HCF only?</strong> The row size must divide both fixed flower totals exactly. We maximize this common divisor rather than finding a common multiple.</div><ol class=\"prime-time-steps\"><li>72 = 2³ × 3²; 90 = 2 × 3² × 5.</li><li>HCF = 2 × 3² = 18 saplings per row.</li><li>72 ÷ 18 = 4 rose rows; 90 ÷ 18 = 5 marigold rows.</li></ol><div class=\"p4f-correct-key\" style=\"color:#15803d;font-weight:600;margin-top:8px\">Option C: 18</div></div>",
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
          "explanation": "<div class=\"prime-time-worked\"><strong class=\"prime-time-title\">Runners return to the starting point together</strong><div class=\"prime-time-why\"><strong>Why LCM only?</strong> Both runners must finish whole laps at the same elapsed time. The first positive common multiple of their lap times gives that instant; HCF cannot give it.</div><ol class=\"prime-time-steps\"><li>18 = 2 × 3²; 24 = 2³ × 3.</li><li>LCM = 2³ × 3² = 72 seconds.</li><li>Aarav completes 72 ÷ 18 = 4 laps; Kabir completes 72 ÷ 24 = 3 laps.</li></ol><div class=\"p4f-correct-key\" style=\"color:#15803d;font-weight:600;margin-top:8px\">Option C: 72 seconds</div></div>",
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
          "explanation": "<div class=\"prime-time-worked\"><strong class=\"prime-time-title\">Buy equal totals using full packs</strong><div class=\"prime-time-why\"><strong>Why LCM only?</strong> The same total must be a multiple of both pack sizes, and the question asks for the minimum positive total. HCF would tell a common divisor of pack sizes, not a purchasable total.</div><ol class=\"prime-time-steps\"><li>8 = 2³; 12 = 2² × 3.</li><li>LCM = 2³ × 3 = 24 items of each kind.</li><li>Pencils: 24 ÷ 8 = 3 packs. Erasers: 24 ÷ 12 = 2 packs.</li></ol><div class=\"p4f-correct-key\" style=\"color:#15803d;font-weight:600;margin-top:8px\">Option B: 24</div></div>",
          "marks": 1,
          "method": "LCM",
          "primeLab": {
            "type": "multiples",
            "nums": [
              8,
              12
            ],
            "candidates": [
              16,
              24,
              36,
              48
            ],
            "prompt": "Choose an equal item total and see the number of whole packs.",
            "offset": 0,
            "unit": "items"
          }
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
          "explanation": "<div class=\"prime-time-worked\"><strong class=\"prime-time-title\">Cut planks into the longest identical pieces</strong><div class=\"prime-time-why\"><strong>Why HCF only?</strong> Each piece length must divide all the original lengths exactly. The longest possible length is the greatest common factor; LCM would exceed rather than divide the planks.</div><ol class=\"prime-time-steps\"><li>42 = 2 × 3 × 7; 56 = 2³ × 7; 70 = 2 × 5 × 7.</li><li>HCF = 2 × 7 = 14 cm.</li><li>The planks yield 3, 4 and 5 pieces respectively, with no waste.</li></ol><div class=\"p4f-correct-key\" style=\"color:#15803d;font-weight:600;margin-top:8px\">Option B: 14 cm</div></div>",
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
          "explanation": "<div class=\"prime-time-worked\"><strong class=\"prime-time-title\">Test the missing locker-code digit</strong><ol class=\"prime-time-steps\"><li>Only the last two digits affect divisibility by 4.</li><li>16, 36 and 56 are divisible by 4; 46 = 4 × 11 + 2 is not.</li><li>Therefore * cannot be 4.</li></ol><div class=\"p4f-correct-key\" style=\"color:#15803d;font-weight:600;margin-top:8px\">Option C: 4</div></div>",
          "marks": 1,
          "primeLab": {
            "type": "divisibility",
            "nums": [
              4816,
              4836,
              4846,
              4856
            ],
            "divisors": [
              4
            ],
            "prompt": "Try the possible missing digits."
          }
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
          "explanation": "<div class=\"prime-time-worked\"><strong class=\"prime-time-title\">Find an exact box size</strong><ol class=\"prime-time-steps\"><li>A box size is valid if it is a factor of 540.</li><li>540 ÷ 9 = 60 exactly; the remainders for 8, 11 and 16 are 4, 1 and 12 respectively.</li><li>Only a size of 9 muffins leaves none unpacked.</li></ol><div class=\"p4f-correct-key\" style=\"color:#15803d;font-weight:600;margin-top:8px\">Option B: 9 muffins</div></div>",
          "marks": 1,
          "primeLab": {
            "type": "groups",
            "nums": [
              540
            ],
            "candidates": [
              8,
              9,
              11,
              16
            ],
            "kind": "row",
            "labels": [
              "Muffins"
            ],
            "prompt": "Try each box size and inspect the remainder.",
            "unit": "muffins"
          }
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
          "explanation": "<div class=\"prime-time-worked\"><strong class=\"prime-time-title\">Find a number triggering both claps</strong><div class=\"prime-time-why\"><strong>Why LCM only?</strong> A joint call requires a number divisible by both 4 and 6. LCM generates the common multiples; HCF gives their shared divisor, not a joint call.</div><ol class=\"prime-time-steps\"><li>LCM(4, 6) = 12, because 4 = 2² and 6 = 2 × 3.</li><li>Joint calls: 12, 24, 36, 48, …</li><li>Only 36 is between 30 and 45.</li></ol><div class=\"p4f-correct-key\" style=\"color:#15803d;font-weight:600;margin-top:8px\">Option B: 36</div></div>",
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
          "explanation": "<div class=\"prime-time-worked\"><strong class=\"prime-time-title\">Tile the courtyard with the largest squares</strong><div class=\"prime-time-why\"><strong>Why HCF only?</strong> The same tile side must divide both floor dimensions exactly. Maximizing that common divisor gives the largest tile; LCM is not a fitting side length.</div><ol class=\"prime-time-steps\"><li>18 = 2 × 3²; 12 = 2² × 3.</li><li>HCF = 2 × 3 = 6 m per side.</li><li>The 18 m × 12 m courtyard fits 3 × 2 = 6 square tiles.</li></ol><div class=\"p4f-correct-key\" style=\"color:#15803d;font-weight:600;margin-top:8px\">Option D: 6 m</div></div>",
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
          "explanation": "<div class=\"prime-time-worked\"><strong class=\"prime-time-title\">Next simultaneous bus departure</strong><div class=\"prime-time-why\"><strong>Why LCM only?</strong> We need the first elapsed time that is a whole number of both departure intervals. This is an LCM problem, not HCF.</div><ol class=\"prime-time-steps\"><li>25 = 5²; 40 = 2³ × 5.</li><li>LCM = 2³ × 5² = 200 minutes = 3 hours 20 minutes.</li><li>10:00 AM + 3 hours 20 minutes = 1:20 PM.</li></ol><div class=\"p4f-correct-key\" style=\"color:#15803d;font-weight:600;margin-top:8px\">Option C: 1:20 PM</div></div>",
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
          "explanation": "<div class=\"prime-time-worked\"><strong class=\"prime-time-title\">Count maximum-size fruit heaps</strong><div class=\"prime-time-why\"><strong>Why HCF only?</strong> Each heap size must divide both fixed fruit totals; maximum size means HCF. Then divide each total by that size to count heaps.</div><ol class=\"prime-time-steps\"><li>64 = 2⁶; 80 = 2⁴ × 5.</li><li>HCF = 2⁴ = 16 fruits per heap.</li><li>Apples: 64 ÷ 16 = 4 heaps; oranges: 80 ÷ 16 = 5 heaps. Total = 9.</li></ol><div class=\"p4f-correct-key\" style=\"color:#15803d;font-weight:600;margin-top:8px\">Option A: 9</div></div>",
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
          "explanation": "<div class=\"prime-time-worked\"><strong class=\"prime-time-title\">Rule out every treasure code</strong><ol class=\"prime-time-steps\"><li>Each arrangement of 1, 2 and 3 has digit sum 1 + 2 + 3 = 6.</li><li>All six arrangements are divisible by 3 and greater than 3.</li><li>All are composite; no listed code opens the chest.</li></ol><div class=\"p4f-correct-key\" style=\"color:#15803d;font-weight:600;margin-top:8px\">Option D: None of these</div></div>",
          "marks": 1,
          "primeLab": {
            "type": "divisibility",
            "nums": [
              123,
              132,
              213,
              231,
              312,
              321
            ],
            "divisors": [
              3
            ],
            "prompt": "Test all six possible digit arrangements."
          }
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
          "explanation": "<div class=\"prime-time-worked\"><strong class=\"prime-time-title\">Find the second common frog landing</strong><div class=\"prime-time-why\"><strong>Why LCM only?</strong> Here the jump sizes are already fixed. Common landing positions are common multiples of those sizes; the second positive one is twice the LCM. HCF would instead describe a shared jump divisor.</div><ol class=\"prime-time-steps\"><li>9 = 3²; 15 = 3 × 5.</li><li>LCM = 3² × 5 = 45, the first joint landing after 0.</li><li>The second joint landing is 2 × 45 = 90.</li></ol><div class=\"p4f-correct-key\" style=\"color:#15803d;font-weight:600;margin-top:8px\">Option C: 90</div></div>",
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
          "explanation": "<div class=\"prime-time-worked\"><strong class=\"prime-time-title\">Greatest equal team size</strong><div class=\"prime-time-why\"><strong>Why HCF only?</strong> Separate teams must have one common size that divides both counts. We need the largest factor, not a common multiple.</div><ol class=\"prime-time-steps\"><li>45 = 3² × 5; 60 = 2² × 3 × 5.</li><li>HCF = 3 × 5 = 15 students in each team.</li><li>45 ÷ 15 = 3 boys’ teams; 60 ÷ 15 = 4 girls’ teams.</li></ol><div class=\"p4f-correct-key\" style=\"color:#15803d;font-weight:600;margin-top:8px\">Option C: 15</div></div>",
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
          "explanation": "<div class=\"prime-time-worked\"><strong class=\"prime-time-title\">Number divisible by both 5 and 10</strong><div class=\"prime-time-why\"><strong>Why LCM only?</strong> Both divisibility requirements mean a common multiple. Since 10 is already divisible by 5, checking multiples of LCM(5, 10) = 10 is sufficient; HCF = 5 alone is not sufficient.</div><ol class=\"prime-time-steps\"><li>LCM(5, 10) = 10, since 10 is already a multiple of 5.</li><li>A number divisible by 10 must end in 0.</li><li>73250 is divisible by both 5 and 10; the missing digit is 0.</li></ol><div class=\"p4f-correct-key\" style=\"color:#15803d;font-weight:600;margin-top:8px\">Option A: 0</div></div>",
          "marks": 1,
          "method": "LCM",
          "primeLab": {
            "type": "divisibility",
            "nums": [
              73250,
              73252,
              73255,
              73258
            ],
            "divisors": [
              5,
              10
            ],
            "prompt": "Try each final digit and test both divisibility conditions."
          }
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
          "explanation": "<div class=\"prime-time-worked\"><strong class=\"prime-time-title\">Synchronize three traffic lights</strong><div class=\"prime-time-why\"><strong>Why LCM only?</strong> All three periodic schedules must complete whole intervals together. The earliest positive time is their least common multiple; a common factor is not a simultaneous change time.</div><ol class=\"prime-time-steps\"><li>48 = 2⁴ × 3; 72 = 2³ × 3²; 108 = 2² × 3³.</li><li>LCM = 2⁴ × 3³ = 432 seconds.</li><li>The lights complete 9, 6 and 4 intervals respectively.</li></ol><div class=\"p4f-correct-key\" style=\"color:#15803d;font-weight:600;margin-top:8px\">Option C: 432 seconds</div></div>",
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
          "explanation": "<div class=\"prime-time-worked\"><strong class=\"prime-time-title\">Find a two-digit common multiple</strong><div class=\"prime-time-why\"><strong>Why LCM only?</strong> The secret code is a common multiple of 7 and 9. LCM generates all common multiples so we can restrict them to two digits; HCF is unrelated to the required code.</div><ol class=\"prime-time-steps\"><li>7 and 9 are co-prime; LCM = 7 × 9 = 63.</li><li>The next positive common multiple is 126, which has three digits.</li><li>The only two-digit code is 63, so its digit sum is 6 + 3 = 9.</li></ol><div class=\"p4f-correct-key\" style=\"color:#15803d;font-weight:600;margin-top:8px\">Option B: 9</div></div>",
          "marks": 1,
          "method": "LCM",
          "primeLab": {
            "type": "multiples",
            "nums": [
              7,
              9
            ],
            "candidates": [
              7,
              9,
              21,
              42,
              63,
              90,
              126
            ],
            "prompt": "Test possible common multiples; keep the two-digit code.",
            "offset": 0,
            "unit": ""
          }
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
          "explanation": "<div class=\"prime-time-worked\"><strong class=\"prime-time-title\">Count rectangular arrangements of 36 cards</strong><ol class=\"prime-time-steps\"><li>Every arrangement has rows × columns = 36.</li><li>Factor pairs with rows ≤ columns: 1 × 36, 2 × 18, 3 × 12, 4 × 9, 6 × 6.</li><li>Rotations count once, so there are 5 arrangements.</li></ol><div class=\"p4f-correct-key\" style=\"color:#15803d;font-weight:600;margin-top:8px\">Option B: 5</div></div>",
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
          "explanation": "<div class=\"prime-time-worked\"><strong class=\"prime-time-title\">Equal remainder after sharing chocolates</strong><div class=\"prime-time-why\"><strong>Why LCM only?</strong> After subtracting the common remainder, the remaining total must be a multiple of both group counts. LCM gives the spacing of such totals; HCF would find a divisor of the group counts.</div><ol class=\"prime-time-steps\"><li>Remove the one extra chocolate. N − 1 must divide exactly into groups of both 6 and 8.</li><li>LCM(6, 8) = 24, so N = 24k + 1.</li><li>Under 50: 1, 25, 49. Among the listed options, only 25 works (25 = 6 × 4 + 1 = 8 × 3 + 1).</li></ol><div class=\"p4f-correct-key\" style=\"color:#15803d;font-weight:600;margin-top:8px\">Option A: 25</div></div>",
          "marks": 1,
          "method": "LCM",
          "primeLab": {
            "type": "multiples",
            "nums": [
              6,
              8
            ],
            "candidates": [
              25,
              37,
              41,
              43,
              49
            ],
            "prompt": "Remove one chocolate and test whether both shares divide exactly.",
            "offset": 1,
            "unit": "chocolates"
          }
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
          "explanation": "<div class=\"prime-time-worked\"><strong class=\"prime-time-title\">Count pieces from the longer rope</strong><div class=\"prime-time-why\"><strong>Why HCF only?</strong> The cut length must be the greatest number dividing both original rope lengths exactly. HCF finds the size; division then gives the requested piece count.</div><ol class=\"prime-time-steps\"><li>84 = 2² × 3 × 7; 105 = 3 × 5 × 7.</li><li>HCF = 3 × 7 = 21 m per piece.</li><li>Number of pieces from 105 m = 105 ÷ 21 = 5.</li></ol><div class=\"p4f-correct-key\" style=\"color:#15803d;font-weight:600;margin-top:8px\">Option B: 5</div></div>",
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
          "explanation": "<div class=\"prime-time-worked\"><strong class=\"prime-time-title\">Count joint gate checks including the start</strong><div class=\"prime-time-why\"><strong>Why LCM only?</strong> Joint checks repeat every least common multiple of the two intervals, so we count its multiples in the time window including 0. HCF would not give the joint schedule.</div><ol class=\"prime-time-steps\"><li>14 = 2 × 7; 21 = 3 × 7. LCM = 42 minutes.</li><li>From 6:00 PM to 8:15 PM is 135 minutes. Joint checks occur at elapsed 0, 42, 84, 126 minutes.</li><li>Times: 6:00, 6:42, 7:24, 8:06 PM. Total = 4 including the initial check.</li></ol><div class=\"p4f-correct-key\" style=\"color:#15803d;font-weight:600;margin-top:8px\">Option C: 4</div></div>",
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
          "explanation": "<div class=\"prime-time-worked\"><strong class=\"prime-time-title\">Greatest three-digit common multiple</strong><div class=\"prime-time-why\"><strong>Why LCM only?</strong> Although the question says greatest, the number must be divisible by all three inputs, so it is a common multiple. Find the LCM first, then the largest multiple with three digits; HCF does not solve it.</div><ol class=\"prime-time-steps\"><li>6 = 2 × 3; 8 = 2³; 12 = 2² × 3.</li><li>LCM = 2³ × 3 = 24.</li><li>999 ÷ 24 gives quotient 41 and remainder 15. Hence 24 × 41 = 984; the next multiple 1008 is four-digit.</li></ol><div class=\"p4f-correct-key\" style=\"color:#15803d;font-weight:600;margin-top:8px\">Option B: 984</div></div>",
          "marks": 1,
          "method": "LCM",
          "primeLab": {
            "type": "multiples",
            "nums": [
              6,
              8,
              12
            ],
            "candidates": [
              960,
              984,
              992,
              996,
              1008
            ],
            "prompt": "Test candidate totals and the next common multiple.",
            "offset": 0,
            "unit": ""
          }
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
          "explanation": "<div class=\"prime-time-worked\"><strong class=\"prime-time-title\">Largest measuring mug capacity</strong><div class=\"prime-time-why\"><strong>Why HCF only?</strong> The mug capacity must divide each fixed quantity exactly and be as large as possible. That is the greatest common factor, not a common multiple.</div><ol class=\"prime-time-steps\"><li>120 = 2³ × 3 × 5; 150 = 2 × 3 × 5².</li><li>HCF = 2 × 3 × 5 = 30 litres.</li><li>120 ÷ 30 = 4 fills; 150 ÷ 30 = 5 fills.</li></ol><div class=\"p4f-correct-key\" style=\"color:#15803d;font-weight:600;margin-top:8px\">Option C: 30 litres</div></div>",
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
          "explanation": "<div class=\"prime-time-worked\"><strong class=\"prime-time-title\">Find three prime factors and their sum</strong><ol class=\"prime-time-steps\"><li>105 = 3 × 35 = 3 × 5 × 7.</li><li>The prime factors are 3, 5 and 7.</li><li>Their sum = 3 + 5 + 7 = 15.</li></ol><div class=\"p4f-correct-key\" style=\"color:#15803d;font-weight:600;margin-top:8px\">Option B: 15</div></div>",
          "marks": 1,
          "primeLab": {
            "type": "tree",
            "tree": [
              105,
              [
                3
              ],
              [
                35,
                [
                  5
                ],
                [
                  7
                ]
              ]
            ],
            "prompt": "Reveal the three prime factors and add their values.",
            "targetLabel": "Prime sum = 3 + 5 + 7 = 15"
          }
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
          "explanation": "<div class=\"prime-time-worked\"><strong class=\"prime-time-title\">Find numbers with an odd factor count</strong><ol class=\"prime-time-steps\"><li>Factors normally come in pairs: d × (n ÷ d) = n.</li><li>For a perfect square, the square-root factor pairs with itself, leaving an odd total factor count.</li><li>Squares less than 50: 1, 4, 9, 16, 25, 36, 49. There are 7.</li></ol><div class=\"p4f-correct-key\" style=\"color:#15803d;font-weight:600;margin-top:8px\">Option C: 7</div></div>",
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
          "explanation": "<div class=\"prime-time-worked\"><strong class=\"prime-time-title\">Find two-digit pairs with HCF 12</strong><div class=\"prime-time-why\"><strong>Why HCF only?</strong> The given HCF is an exact shared factor. Divide it out of both numbers to get co-prime multipliers; then use the product. LCM is not required.</div><ol class=\"prime-time-steps\"><li>Let the numbers be 12a and 12b, where a and b are co-prime.</li><li>12a × 12b = 2160 ⇒ a × b = 2160 ÷ 144 = 15.</li><li>Possible unordered pairs (a, b): (1, 15), (3, 5). These give (12, 180) and (36, 60). Only (36, 60) has two two-digit numbers.</li></ol><div class=\"p4f-correct-key\" style=\"color:#15803d;font-weight:600;margin-top:8px\">Option A: 1</div></div>",
          "marks": 1,
          "method": "HCF",
          "primeLab": {
            "type": "cases",
            "prompt": "Try each factor pair of 15 after scaling by 12.",
            "cases": [
              {
                "label": "1 × 15",
                "equation": "12 × 1 = 12; 12 × 15 = 180",
                "detail": "180 is three-digit.",
                "status": "fail"
              },
              {
                "label": "3 × 5",
                "equation": "12 × 3 = 36; 12 × 5 = 60",
                "detail": "Both are two-digit; HCF = 12.",
                "status": "pass"
              }
            ]
          }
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
          "explanation": "<div class=\"prime-time-worked\"><strong class=\"prime-time-title\">Make 540 a perfect square</strong><ol class=\"prime-time-steps\"><li>540 = 2² × 3³ × 5. A perfect square has an even exponent on every prime.</li><li>The exponents of 3 and 5 are odd; multiply by one additional 3 and one additional 5.</li><li>Smallest multiplier = 3 × 5 = 15; 540 × 15 = 8100 = 90².</li></ol><div class=\"p4f-correct-key\" style=\"color:#15803d;font-weight:600;margin-top:8px\">Option C: 15</div></div>",
          "marks": 1,
          "primeLab": {
            "type": "cases",
            "prompt": "Compare prime exponent parity for each multiplier.",
            "cases": [
              {
                "label": "× 6",
                "equation": "2³ × 3⁴ × 5",
                "detail": "Exponents 3 and 1 are odd.",
                "status": "fail"
              },
              {
                "label": "× 10",
                "equation": "2³ × 3³ × 5²",
                "detail": "Exponents of 2 and 3 are odd.",
                "status": "fail"
              },
              {
                "label": "× 15",
                "equation": "2² × 3⁴ × 5² = 90²",
                "detail": "All exponents are even.",
                "status": "pass"
              },
              {
                "label": "× 30",
                "equation": "2³ × 3⁴ × 5²",
                "detail": "Exponent of 2 is odd.",
                "status": "fail"
              }
            ]
          }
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
          "explanation": "<div class=\"prime-time-worked\"><strong class=\"prime-time-title\">Find the units digit of a prime product</strong><ol class=\"prime-time-steps\"><li>The first ten prime numbers include 2 and 5.</li><li>Pair them: 2 × 5 = 10. The entire product is therefore a multiple of 10.</li><li>Every multiple of 10 ends in 0.</li></ol><div class=\"p4f-correct-key\" style=\"color:#15803d;font-weight:600;margin-top:8px\">Option A: 0</div></div>",
          "marks": 1,
          "primeLab": {
            "type": "cases",
            "prompt": "Build the product from the primes 2, 3, 5, 7, …",
            "cases": [
              {
                "label": "2",
                "equation": "2",
                "detail": "Units digit 2",
                "status": "info"
              },
              {
                "label": "× 3",
                "equation": "2 × 3 = 6",
                "detail": "Units digit 6",
                "status": "info"
              },
              {
                "label": "× 5",
                "equation": "6 × 5 = 30",
                "detail": "Units digit becomes 0.",
                "status": "pass"
              },
              {
                "label": "Remaining primes",
                "equation": "30 × 7 × 11 × … × 29",
                "detail": "Once a factor 10 exists, the final digit stays 0.",
                "status": "pass"
              }
            ]
          }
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
          "explanation": "<div class=\"prime-time-worked\"><strong class=\"prime-time-title\">Smallest number after adding 7</strong><div class=\"prime-time-why\"><strong>Why LCM only?</strong> After adding 7, we need the smallest number divisible by 12, 16, 18 and 24. So we use LCM, not HCF.</div><ol class=\"prime-time-steps\"><li><strong>Find the LCM by division.</strong><div style=\"overflow-x:auto;text-align:left;margin:5px 0\">\\(\\displaystyle\\begin{array}{c|rrrr}2&12&16&18&24\\\\2&6&8&9&12\\\\2&3&4&9&6\\\\2&3&2&9&3\\\\3&3&1&9&3\\\\3&1&1&3&1\\\\\\hline&1&1&1&1\\end{array}\\)</div><div style=\"overflow-x:auto;text-align:left;margin:5px 0\">\\(\\displaystyle\\begin{aligned}\\mathrm{LCM}&=2\\times2\\times2\\times2\\times3\\times3\\\\&=4\\times4\\times9\\\\&=16\\times9\\\\&=144\\end{aligned}\\)</div></li><li><strong>Subtract 7 to find the required number.</strong><div>Required number + 7 = 144</div><div style=\"overflow-x:auto;text-align:left;margin:5px 0\">\\(\\displaystyle\\begin{aligned}\\text{Number}&=144-7\\\\&=\\boxed{137}\\end{aligned}\\)</div></li></ol><div>Check: 137 + 7 = 144.</div><div class=\"p4f-correct-key\" style=\"color:#15803d;font-weight:600;margin-top:8px\">Option A: 137</div></div>",
          "marks": 1,
          "method": "LCM",
          "primeLab": {
            "type": "multiples",
            "nums": [
              12,
              16,
              18,
              24
            ],
            "candidates": [
              137,
              144,
              151,
              281
            ],
            "prompt": "Add 7 to each candidate; test all four divisors.",
            "offset": -7,
            "unit": ""
          }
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
          "explanation": "<div class=\"prime-time-worked\"><strong class=\"prime-time-title\">Find the missing digits using three divisibility tests</strong><ol class=\"prime-time-steps\"><li>For 8, the last three digits 5B0 must be divisible by 8, so B = 2 or 6.</li><li>For 11, the alternating digit-sum difference B − A − 2 must be 0 (within the possible range). This gives (A, B) = (0, 2) or (4, 6).</li><li>For 9, digit sum 8 + A + B must divide by 9. Sums 10 and 18: only 18 works. Hence A + B = 4 + 6 = 10.</li></ol><div class=\"p4f-correct-key\" style=\"color:#15803d;font-weight:600;margin-top:8px\">Option B: 10</div></div>",
          "marks": 1,
          "primeLab": {
            "type": "cases",
            "prompt": "Test the two digit pairs that pass 8 and 11.",
            "cases": [
              {
                "label": "A=0, B=2",
                "equation": "102520: 520 ÷ 8 = 65; digit sum = 10",
                "detail": "Passes 8 and 11, fails 9.",
                "status": "fail"
              },
              {
                "label": "A=4, B=6",
                "equation": "142560: 560 ÷ 8 = 70; digit sum = 18",
                "detail": "Passes 8, 9 and 11; A+B=10.",
                "status": "pass"
              }
            ]
          }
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
          "explanation": "<div class=\"prime-time-worked\"><strong class=\"prime-time-title\">Use parity of prime numbers</strong><ol class=\"prime-time-steps\"><li>All primes except 2 are odd. Three odd numbers add to an odd number.</li><li>50 is even, so one of the three distinct primes must be the even prime 2.</li><li>Since p is the smallest, p = 2. Example: 2 + 5 + 43 = 50.</li></ol><div class=\"p4f-correct-key\" style=\"color:#15803d;font-weight:600;margin-top:8px\">Option A: 2</div></div>",
          "marks": 1,
          "primeLab": {
            "type": "cases",
            "prompt": "Compare parity patterns for three distinct primes.",
            "cases": [
              {
                "label": "Odd + odd + odd",
                "equation": "3 + 5 + 7 = 15",
                "detail": "Always odd; cannot equal 50.",
                "status": "fail"
              },
              {
                "label": "Even + odd + odd",
                "equation": "2 + 5 + 43 = 50",
                "detail": "The only even prime is 2, which must be p.",
                "status": "pass"
              }
            ]
          }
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
          "explanation": "<div class=\"prime-time-worked\"><strong class=\"prime-time-title\">Find a number one below a common multiple</strong><div class=\"prime-time-why\"><strong>Why LCM only?</strong> Adding one removes all three remainders, making N + 1 a common multiple. The smallest positive common multiple gives the smallest solution; HCF cannot satisfy the remainder pattern.</div><ol class=\"prime-time-steps\"><li>The remainders 2, 3, 4 are each one less than the divisors 3, 4, 5.</li><li>Adding 1 to N gives a common multiple: LCM(3, 4, 5) = 60.</li><li>Smallest positive N = 60 − 1 = 59.</li></ol><div class=\"p4f-correct-key\" style=\"color:#15803d;font-weight:600;margin-top:8px\">Option B: 59</div></div>",
          "marks": 1,
          "method": "LCM",
          "primeLab": {
            "type": "multiples",
            "nums": [
              3,
              4,
              5
            ],
            "candidates": [
              49,
              59,
              61,
              119
            ],
            "prompt": "Add 1 to each number; test whether all divisions are exact.",
            "offset": -1,
            "unit": ""
          }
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
          "explanation": "<div class=\"prime-time-worked\"><strong class=\"prime-time-title\">Count even factors of 360</strong><ol class=\"prime-time-steps\"><li>360 = 2³ × 3² × 5.</li><li>An even factor must include 2¹, 2² or 2³ (3 choices). The power of 3 may be 0, 1 or 2 (3 choices); the power of 5 may be 0 or 1 (2 choices).</li><li>Total even factors = 3 × 3 × 2 = 18.</li></ol><div class=\"p4f-correct-key\" style=\"color:#15803d;font-weight:600;margin-top:8px\">Option C: 18</div></div>",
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
          "explanation": "<div class=\"prime-time-worked\"><strong class=\"prime-time-title\">Check if a prime magic-product grid can exist</strong><ol class=\"prime-time-steps\"><li>2310 = 2 × 3 × 5 × 7 × 11 (five prime factors).</li><li>Every row would contain exactly three prime entries, so its product would have exactly three prime factors counting multiplicity.</li><li>Five distinct prime factors cannot fit into three prime cells. No such grid exists.</li></ol><div class=\"p4f-correct-key\" style=\"color:#15803d;font-weight:600;margin-top:8px\">Option D: No such grid exists</div></div>",
          "marks": 1,
          "primeLab": {
            "type": "cases",
            "prompt": "Compare the required factors with the three available row cells.",
            "cases": [
              {
                "label": "Required",
                "equation": "2 × 3 × 5 × 7 × 11 = 2310",
                "detail": "Five distinct prime factors required.",
                "status": "info"
              },
              {
                "label": "One row",
                "equation": "[ prime ] × [ prime ] × [ prime ]",
                "detail": "A row has space for only three prime factors.",
                "status": "fail"
              },
              {
                "label": "Grid",
                "equation": "5 required > 3 places",
                "detail": "No row, and hence no grid, can satisfy the condition.",
                "status": "fail"
              }
            ]
          }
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
          "explanation": "<div class=\"prime-time-worked\"><strong class=\"prime-time-title\">Use both HCF and LCM to find a missing number</strong><div class=\"prime-time-why\"><strong>Why LCM and HCF?</strong> The relation and sum explicitly involve both values. For two positive integers, HCF × LCM equals their product; one measure alone does not provide the requested product.</div><ol class=\"prime-time-steps\"><li>Let HCF = h. LCM = 14h. Their sum: 15h = 600 ⇒ h = 40.</li><li>LCM = 14 × 40 = 560.</li><li>Product of two numbers = HCF × LCM. Other number = (40 × 560) ÷ 80 = 280.</li></ol><div class=\"p4f-correct-key\" style=\"color:#15803d;font-weight:600;margin-top:8px\">Option C: 280</div></div>",
          "marks": 1,
          "method": "LCM and HCF",
          "primeLab": {
            "type": "cases",
            "prompt": "Follow the linked HCF–LCM calculation.",
            "cases": [
              {
                "label": "1: HCF",
                "equation": "h + 14h = 600; h = 40",
                "detail": "Find the common factor.",
                "status": "info"
              },
              {
                "label": "2: LCM",
                "equation": "14 × 40 = 560",
                "detail": "Find the common multiple.",
                "status": "info"
              },
              {
                "label": "3: missing number",
                "equation": "40 × 560 ÷ 80 = 280",
                "detail": "HCF(80,280)=40; LCM(80,280)=560.",
                "status": "pass"
              }
            ]
          }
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
          "explanation": "<div class=\"prime-time-worked\"><strong class=\"prime-time-title\">Compare distinct prime factors</strong><ol class=\"prime-time-steps\"><li>256 = 2⁸ (1 distinct prime); 420 = 2² × 3 × 5 × 7 (4).</li><li>729 = 3⁶ (1); 1000 = 2³ × 5³ (2).</li><li>420 has the greatest number of distinct prime factors.</li></ol><div class=\"p4f-correct-key\" style=\"color:#15803d;font-weight:600;margin-top:8px\">Option B: 420</div></div>",
          "marks": 1,
          "primeLab": {
            "type": "factor",
            "nums": [
              256,
              420,
              729,
              1000
            ],
            "prompt": "Select a number and compare distinct prime factors.",
            "mode": "distinct"
          }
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
          "explanation": "<div class=\"prime-time-worked\"><strong class=\"prime-time-title\">Check every four-digit palindrome for 11</strong><ol class=\"prime-time-steps\"><li>For ABBA, alternating digit sums are A + B and B + A.</li><li>Their difference = (A + B) − (B + A) = 0 for every choice of digits.</li><li>By the divisibility rule for 11, every four-digit palindrome is divisible by 11.</li></ol><div class=\"p4f-correct-key\" style=\"color:#15803d;font-weight:600;margin-top:8px\">Option C: 11</div></div>",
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
          "explanation": "<div class=\"prime-time-worked\"><strong class=\"prime-time-title\">Minimum square tiles for the rectangular floor</strong><div class=\"prime-time-why\"><strong>Why HCF only?</strong> Minimum tile count means each tile must cover as much area as possible. Its side must divide both dimensions with no cutting, so choose their HCF, not LCM.</div><ol class=\"prime-time-steps\"><li>Convert to the same unit: 15 m 17 cm = 1517 cm; 9 m 2 cm = 902 cm.</li><li>1517 = 41 × 37; 902 = 41 × 22. HCF = 41 cm.</li><li>Tile count = (1517 ÷ 41) × (902 ÷ 41) = 37 × 22 = 814.</li></ol><div class=\"p4f-correct-key\" style=\"color:#15803d;font-weight:600;margin-top:8px\">Option C: 814</div></div>",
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
          "explanation": "<div class=\"prime-time-worked\"><strong class=\"prime-time-title\">Find a prime triple with gaps of 2</strong><ol class=\"prime-time-steps\"><li>Among p, p + 2 and p + 4, the remainders modulo 3 are 0, 1 and 2 in some order.</li><li>The one divisible by 3 must equal 3 to be prime. p = 2 fails because p + 2 = 4.</li><li>Only p = 3 gives (3, 5, 7). There is exactly one such p.</li></ol><div class=\"p4f-correct-key\" style=\"color:#15803d;font-weight:600;margin-top:8px\">Option B: 1</div></div>",
          "marks": 1,
          "primeLab": {
            "type": "cases",
            "prompt": "Test prime triples and inspect the multiple of 3.",
            "cases": [
              {
                "label": "p = 2",
                "equation": "2, 4, 6",
                "detail": "4 and 6 are composite.",
                "status": "fail"
              },
              {
                "label": "p = 3",
                "equation": "3, 5, 7",
                "detail": "All three are prime.",
                "status": "pass"
              },
              {
                "label": "p = 5",
                "equation": "5, 7, 9",
                "detail": "9 is divisible by 3.",
                "status": "fail"
              },
              {
                "label": "p = 11",
                "equation": "11, 13, 15",
                "detail": "15 is divisible by 3.",
                "status": "fail"
              }
            ]
          }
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
          "explanation": "<div class=\"prime-time-worked\"><strong class=\"prime-time-title\">Count unordered pairs with given HCF and sum</strong><div class=\"prime-time-why\"><strong>Why HCF only?</strong> The required HCF is exactly 15. Factoring out 15 leaves co-prime multipliers, which must sum to 8. LCM is not necessary for the count.</div><ol class=\"prime-time-steps\"><li>Write the numbers as 15a and 15b where HCF(a,b) = 1.</li><li>15(a+b) = 120 ⇒ a+b = 8.</li><li>Unordered multiplier pairs: (1,7), (2,6), (3,5), (4,4). Only (1,7) and (3,5) are co-prime, giving (15,105) and (45,75).</li></ol><div class=\"p4f-correct-key\" style=\"color:#15803d;font-weight:600;margin-top:8px\">Option B: 2</div></div>",
          "marks": 1,
          "method": "HCF",
          "primeLab": {
            "type": "cases",
            "prompt": "Try every unordered pair of positive multipliers summing to 8.",
            "cases": [
              {
                "label": "1 + 7",
                "equation": "15 and 105",
                "detail": "Multiplier HCF = 1; original HCF = 15.",
                "status": "pass"
              },
              {
                "label": "2 + 6",
                "equation": "30 and 90",
                "detail": "Multiplier HCF = 2; original HCF = 30.",
                "status": "fail"
              },
              {
                "label": "3 + 5",
                "equation": "45 and 75",
                "detail": "Multiplier HCF = 1; original HCF = 15.",
                "status": "pass"
              },
              {
                "label": "4 + 4",
                "equation": "60 and 60",
                "detail": "Multiplier HCF = 4; original HCF = 60.",
                "status": "fail"
              }
            ]
          }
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
          "explanation": "<div class=\"prime-time-worked\"><strong class=\"prime-time-title\">Largest four-digit number with common remainder 3</strong><div class=\"prime-time-why\"><strong>Why LCM only?</strong> N minus the common remainder must be a common multiple. LCM gives the period; choose its largest allowable multiple and add 3. HCF would not give numbers divisible by all the divisors.</div><ol class=\"prime-time-steps\"><li>Subtract 3 from N. N − 3 must be divisible by 5, 6, 8 and 9.</li><li>LCM = 2³ × 3² × 5 = 360. The greatest multiple of 360 at most 9996 is 360 × 27 = 9720.</li><li>N = 9720 + 3 = 9723. The next such number, 10083, is five-digit.</li></ol><div class=\"p4f-correct-key\" style=\"color:#15803d;font-weight:600;margin-top:8px\">Option B: 9723</div></div>",
          "marks": 1,
          "method": "LCM",
          "primeLab": {
            "type": "multiples",
            "nums": [
              5,
              6,
              8,
              9
            ],
            "candidates": [
              9720,
              9723,
              9963,
              9993,
              10083
            ],
            "prompt": "Remove the remainder 3; test the divisors and the four-digit limit.",
            "offset": 3,
            "unit": ""
          }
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
          "explanation": "<div class=\"prime-time-worked\"><strong class=\"prime-time-title\">Count all factors from prime exponents</strong><ol class=\"prime-time-steps\"><li>A factor of 2³ × 3² × 5 can use powers 2⁰ to 2³, 3⁰ to 3², and 5⁰ to 5¹.</li><li>Number of choices = (3+1) × (2+1) × (1+1).</li><li>Total = 4 × 3 × 2 = 24.</li></ol><div class=\"p4f-correct-key\" style=\"color:#15803d;font-weight:600;margin-top:8px\">Option D: 24</div></div>",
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
          "explanation": "<div class=\"prime-time-worked\"><strong class=\"prime-time-title\">Add the exponents in prime factorization</strong><ol class=\"prime-time-steps\"><li>1800 = 18 × 100 = (2 × 3²) × (2² × 5²).</li><li>1800 = 2³ × 3² × 5², so a = 3, b = 2, c = 2.</li><li>a + b + c = 3 + 2 + 2 = 7.</li></ol><div class=\"p4f-correct-key\" style=\"color:#15803d;font-weight:600;margin-top:8px\">Option B: 7</div></div>",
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
          "explanation": "<div class=\"prime-time-worked\"><strong class=\"prime-time-title\">Use the given ratio and LCM</strong><div class=\"prime-time-why\"><strong>Why LCM only?</strong> The specified common multiple determines the scale k. Because the ratio parts are co-prime, their LCM is 15k. HCF is not separately given or needed.</div><ol class=\"prime-time-steps\"><li>Numbers in ratio 3 : 5 can be written as 3k and 5k.</li><li>3 and 5 are co-prime, so LCM(3k, 5k) = 15k. 15k = 225 ⇒ k = 15.</li><li>Numbers = 45 and 75. Difference = 75 − 45 = 30.</li></ol><div class=\"p4f-correct-key\" style=\"color:#15803d;font-weight:600;margin-top:8px\">Option B: 30</div></div>",
          "marks": 1,
          "method": "LCM",
          "primeLab": {
            "type": "cases",
            "prompt": "Change the ratio multiplier k and compare its LCM.",
            "cases": [
              {
                "label": "k = 5",
                "equation": "15 and 25; LCM = 75",
                "detail": "LCM is too small.",
                "status": "fail"
              },
              {
                "label": "k = 10",
                "equation": "30 and 50; LCM = 150",
                "detail": "LCM is too small.",
                "status": "fail"
              },
              {
                "label": "k = 15",
                "equation": "45 and 75; LCM = 225",
                "detail": "Difference = 30.",
                "status": "pass"
              },
              {
                "label": "k = 20",
                "equation": "60 and 100; LCM = 300",
                "detail": "LCM is too large.",
                "status": "fail"
              }
            ]
          }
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
          "explanation": "<div class=\"prime-time-worked\"><strong class=\"prime-time-title\">Find the multiple of 80 in a narrow range</strong><ol class=\"prime-time-steps\"><li>653XY lies between 65300 and 65399.</li><li>80 × 816 = 65280, below the range; 80 × 817 = 65360, inside; 80 × 818 = 65440, above.</li><li>Thus X = 6 and Y = 0, so X + Y = 6.</li></ol><div class=\"p4f-correct-key\" style=\"color:#15803d;font-weight:600;margin-top:8px\">Option C: 6</div></div>",
          "marks": 1,
          "primeLab": {
            "type": "multiples",
            "nums": [
              80
            ],
            "candidates": [
              65280,
              65300,
              65320,
              65360,
              65399,
              65440
            ],
            "prompt": "Check the multiples and keep the one in the allowed range.",
            "offset": 0,
            "unit": ""
          }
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
          "explanation": "<div class=\"prime-time-worked\"><strong class=\"prime-time-title\">Show the difference of two odd prime squares is divisible by 8</strong><ol class=\"prime-time-steps\"><li>Every prime greater than 2 is odd: write it as 2k + 1.</li><li>Its square is 4k(k+1) + 1. One of k and k+1 is even, so 4k(k+1) is divisible by 8.</li><li>Every odd square therefore leaves remainder 1 on dividing by 8. Subtracting two such squares leaves remainder 0.</li></ol><div class=\"p4f-correct-key\" style=\"color:#15803d;font-weight:600;margin-top:8px\">Option B: \\(p^2-q^2\\) is divisible by 8</div></div>",
          "marks": 1,
          "primeLab": {
            "type": "cases",
            "prompt": "Compare square remainders and their differences.",
            "cases": [
              {
                "label": "3 & 5",
                "equation": "25 − 9 = 16 = 8 × 2",
                "detail": "Both squares leave remainder 1.",
                "status": "pass"
              },
              {
                "label": "5 & 7",
                "equation": "49 − 25 = 24 = 8 × 3",
                "detail": "Both squares leave remainder 1.",
                "status": "pass"
              },
              {
                "label": "7 & 11",
                "equation": "121 − 49 = 72 = 8 × 9",
                "detail": "The difference is a multiple of 8.",
                "status": "pass"
              },
              {
                "label": "General",
                "equation": "(2k+1)² = 4k(k+1)+1",
                "detail": "k(k+1) is even, so every odd square has remainder 1.",
                "status": "info"
              }
            ]
          }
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
          "explanation": "<div class=\"prime-time-worked\"><strong class=\"prime-time-title\">Least four-digit number with common remainder 2</strong><div class=\"prime-time-why\"><strong>Why LCM only?</strong> The adjusted total must be a common multiple of all divisors. Find LCM and then the first such multiple that gives a four-digit answer after adding 2. HCF is not the required multiple.</div><ol class=\"prime-time-steps\"><li>N − 2 is divisible by 4, 6, 10 and 15.</li><li>LCM = 2² × 3 × 5 = 60. The first multiple of 60 at least 998 is 60 × 17 = 1020.</li><li>N = 1020 + 2 = 1022. Previous such number 962 is only three-digit.</li></ol><div class=\"p4f-correct-key\" style=\"color:#15803d;font-weight:600;margin-top:8px\">Option C: 1022</div></div>",
          "marks": 1,
          "method": "LCM",
          "primeLab": {
            "type": "multiples",
            "nums": [
              4,
              6,
              10,
              15
            ],
            "candidates": [
              962,
              1018,
              1020,
              1022,
              1082
            ],
            "prompt": "Remove 2 and test the four divisors; select the least four-digit valid total.",
            "offset": 2,
            "unit": ""
          }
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
          "explanation": "<div class=\"prime-time-worked\"><strong class=\"prime-time-title\">Use the HCF–LCM product identity</strong><div class=\"prime-time-why\"><strong>Why LCM and HCF?</strong> Both HCF and LCM are given and their product equals x × 36. Using both determines x uniquely; checking only the LCM allows several choices.</div><ol class=\"prime-time-steps\"><li>For two positive integers, first number × second number = HCF × LCM.</li><li>x × 36 = 6 × 180 = 1080.</li><li>x = 1080 ÷ 36 = 30. Check: HCF(30,36)=6 and LCM(30,36)=180.</li></ol><div class=\"p4f-correct-key\" style=\"color:#15803d;font-weight:600;margin-top:8px\">Option B: 30</div></div>",
          "marks": 1,
          "method": "LCM and HCF",
          "primeLab": {
            "type": "cases",
            "prompt": "Check the HCF and LCM for each proposed x.",
            "cases": [
              {
                "label": "x = 24",
                "equation": "HCF = 12; LCM = 72",
                "detail": "Neither matches.",
                "status": "fail"
              },
              {
                "label": "x = 30",
                "equation": "HCF = 6; LCM = 180",
                "detail": "Both match.",
                "status": "pass"
              },
              {
                "label": "x = 45",
                "equation": "HCF = 9; LCM = 180",
                "detail": "HCF is wrong.",
                "status": "fail"
              },
              {
                "label": "x = 60",
                "equation": "HCF = 12; LCM = 180",
                "detail": "HCF is wrong.",
                "status": "fail"
              }
            ]
          }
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
          "explanation": "<div class=\"prime-time-worked\"><strong class=\"prime-time-title\">Count trailing zeros in 25 factorial</strong><ol class=\"prime-time-steps\"><li>Every trailing zero needs a pair of prime factors 2 and 5. There are more factors of 2 than 5 in 25!.</li><li>Multiples of 5: 5, 10, 15, 20, 25 (5 factors of 5). The number 25 = 5² contributes an extra 5.</li><li>Number of trailing zeros = 5 + 1 = 6.</li></ol><div class=\"p4f-correct-key\" style=\"color:#15803d;font-weight:600;margin-top:8px\">Option C: 6</div></div>",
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
          "explanation": "<div class=\"prime-time-worked\"><strong class=\"prime-time-title\">Complete the factor tree of 60</strong><ol class=\"prime-time-steps\"><li>60 = 6 × 10, with 6 = 2 × 3.</li><li>The remaining branch is 10 = 2 × X.</li><li>X = 10 ÷ 2 = 5, a prime.</li></ol><div class=\"p4f-correct-key\" style=\"color:#15803d;font-weight:600;margin-top:8px\">Option C: 5</div></div>",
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
          "explanation": "<div class=\"prime-time-worked\"><strong class=\"prime-time-title\">Find the missing composite node A</strong><ol class=\"prime-time-steps\"><li>72 = A × 9.</li><li>A = 72 ÷ 9 = 8. Check: the children 2 and 4 multiply to 8.</li><li>8 = 2 × 4 is composite.</li></ol><div class=\"p4f-correct-key\" style=\"color:#15803d;font-weight:600;margin-top:8px\">Option B: 8</div></div>",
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
          "explanation": "<div class=\"prime-time-worked\"><strong class=\"prime-time-title\">Find the root of a prime factor tree</strong><ol class=\"prime-time-steps\"><li>The left branch is 2 × 7 = 14; the right branch is 3 × 5 = 15.</li><li>N = 14 × 15 = 210.</li></ol><div class=\"p4f-correct-key\" style=\"color:#15803d;font-weight:600;margin-top:8px\">Option C: 210</div></div>",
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
          "explanation": "<div class=\"prime-time-worked\"><strong class=\"prime-time-title\">Find the missing branch Y</strong><ol class=\"prime-time-steps\"><li>90 = 9 × Y. Therefore Y = 90 ÷ 9 = 10.</li><li>Check the children: 2 × 5 = 10.</li></ol><div class=\"p4f-correct-key\" style=\"color:#15803d;font-weight:600;margin-top:8px\">Option C: 10</div></div>",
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
          "explanation": "<div class=\"prime-time-worked\"><strong class=\"prime-time-title\">Find the difference between two tree nodes</strong><ol class=\"prime-time-steps\"><li>84 = 2 × P ⇒ P = 84 ÷ 2 = 42.</li><li>P = 2 × Q, and Q = 3 × 7 = 21.</li><li>P − Q = 42 − 21 = 21.</li></ol><div class=\"p4f-correct-key\" style=\"color:#15803d;font-weight:600;margin-top:8px\">Option B: 21</div></div>",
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
          "explanation": "<div class=\"prime-time-worked\"><strong class=\"prime-time-title\">Find a missing prime-grid entry</strong><ol class=\"prime-time-steps\"><li>Bottom row: 3 × X = 33 ⇒ X = 33 ÷ 3 = 11.</li><li>Second column: 5 × X = 55 ⇒ X = 55 ÷ 5 = 11.</li><li>The row and column agree, so X = 11.</li></ol><div class=\"p4f-correct-key\" style=\"color:#15803d;font-weight:600;margin-top:8px\">Option C: 11</div></div>",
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
          "explanation": "<div class=\"prime-time-worked\"><strong class=\"prime-time-title\">Find the sum of two missing grid entries</strong><ol class=\"prime-time-steps\"><li>First row: 2 × A = 14 ⇒ A = 7.</li><li>Second row: 5 × B = 65 ⇒ B = 13. Column check: 7 × 13 = 91.</li><li>A + B = 7 + 13 = 20.</li></ol><div class=\"p4f-correct-key\" style=\"color:#15803d;font-weight:600;margin-top:8px\">Option C: 20</div></div>",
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
          "explanation": "<div class=\"prime-time-worked\"><strong class=\"prime-time-title\">Find the missing row product</strong><ol class=\"prime-time-steps\"><li>The first column contains 2 and 11, giving 22. The second contains 3 and 13, giving 39.</li><li>The bottom row contains 11 and 13. Its product = 11 × 13 = 143.</li></ol><div class=\"p4f-correct-key\" style=\"color:#15803d;font-weight:600;margin-top:8px\">Option C: 143</div></div>",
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
          "explanation": "<div class=\"prime-time-worked\"><strong class=\"prime-time-title\">Identify a common factor in the overlap</strong><div class=\"prime-time-why\"><strong>Why common factors?</strong> The overlap contains common factors, not common multiples. Listing the common factors directly shows X; it happens to be the HCF, 6, but we do not need to calculate the HCF separately.</div><ol class=\"prime-time-steps\"><li>Factors of 18: 1, 2, 3, 6, 9, 18.</li><li>Factors of 24: 1, 2, 3, 4, 6, 8, 12, 24.</li><li>The overlap is 1, 2, 3 and 6. The missing common factor is X = 6.</li></ol><div class=\"p4f-correct-key\" style=\"color:#15803d;font-weight:600;margin-top:8px\">Option B: 6</div></div>",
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
          "explanation": "<div class=\"prime-time-worked\"><strong class=\"prime-time-title\">Identify a prime exclusive to one number</strong><ol class=\"prime-time-steps\"><li>30 = 2 × 3 × 5; 42 = 2 × 3 × 7.</li><li>Shared prime factors: 2 and 3. 5 is only in 30; 7 is only in 42.</li><li>Thus P = 7 in the 42-only region.</li></ol><div class=\"p4f-correct-key\" style=\"color:#15803d;font-weight:600;margin-top:8px\">Option B: 7</div></div>",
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
          "explanation": "<div class=\"prime-time-worked\"><strong class=\"prime-time-title\">Find the first common landing after zero</strong><div class=\"prime-time-why\"><strong>Why LCM only?</strong> The frog jump sizes are fixed, so landing positions are multiples of those sizes. Their first shared positive position is the LCM; HCF would be a shared divisor of the jump sizes.</div><ol class=\"prime-time-steps\"><li>Frog A lands at 4, 8, 12, …; Frog B at 6, 12, 18, …</li><li>4 = 2²; 6 = 2 × 3. LCM = 2² × 3 = 12.</li><li>The first common landing after 0 is X = 12.</li></ol><div class=\"p4f-correct-key\" style=\"color:#15803d;font-weight:600;margin-top:8px\">Option C: 12</div></div>",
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
          "explanation": "<div class=\"prime-time-worked\"><strong class=\"prime-time-title\">Count largest identical floor tiles</strong><div class=\"prime-time-why\"><strong>Why HCF only?</strong> The side length must divide both fixed floor dimensions. Choosing the largest common factor minimizes the tile count. LCM does not give a side that fits both.</div><ol class=\"prime-time-steps\"><li>24 = 2³ × 3; 18 = 2 × 3².</li><li>HCF = 2 × 3 = 6 m, the largest tile side.</li><li>Along length: 24 ÷ 6 = 4; along width: 18 ÷ 6 = 3. Total tiles = 4 × 3 = 12.</li></ol><div class=\"p4f-correct-key\" style=\"color:#15803d;font-weight:600;margin-top:8px\">Option B: 12</div></div>",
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
