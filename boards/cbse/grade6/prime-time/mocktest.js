/* Original practice MCQs based only on CBSE Grade 6 Prime Time Objective questions 1–30. Five sets of 15 single-answer questions. */
window.mockTestData = {
  "title": "Prime Time",
  "duration": 20,
  "sets": [
    {
      "title": "Set 1",
      "duration": 20,
      "totalMarks": 15,
      "questions": [
        {
          "topic": "Prime and composite numbers",
          "question": "Which of these numbers is neither prime nor composite?",
          "options": {
            "A": "1",
            "B": "2",
            "C": "9",
            "D": "11"
          },
          "answer": "A",
          "explanation": "1 has only one positive factor; primes have exactly two and composites have more.",
          "difficulty": "Easy"
        },
        {
          "topic": "Prime numbers",
          "question": "Which is the first prime number greater than 20?",
          "options": {
            "A": "21",
            "B": "22",
            "C": "23",
            "D": "25"
          },
          "answer": "C",
          "explanation": "21 = 3 × 7 and 22 = 2 × 11. 23 has only the factors 1 and 23.",
          "difficulty": "Easy"
        },
        {
          "topic": "Composite numbers",
          "question": "Which number is composite and even?",
          "options": {
            "A": "2",
            "B": "13",
            "C": "17",
            "D": "14"
          },
          "answer": "D",
          "explanation": "14 = 2 × 7, so it has more than two factors and is even.",
          "difficulty": "Easy"
        },
        {
          "topic": "Perfect numbers",
          "question": "The proper factors of 28 are 1, 2, 4, 7 and 14. What does their sum show?",
          "options": {
            "A": "28 is prime",
            "B": "28 is perfect",
            "C": "28 is co-prime with 14",
            "D": "28 is odd"
          },
          "answer": "B",
          "explanation": "1 + 2 + 4 + 7 + 14 = 28. A perfect number equals the sum of its proper factors.",
          "difficulty": "Easy"
        },
        {
          "topic": "Counting primes",
          "question": "How many primes lie strictly between 20 and 40?",
          "options": {
            "A": "3",
            "B": "4",
            "C": "5",
            "D": "6"
          },
          "answer": "B",
          "explanation": "The primes are 23, 29, 31 and 37. There are 4.",
          "difficulty": "Easy"
        },
        {
          "topic": "Digit sums",
          "question": "Which prime number has a composite digit sum?",
          "options": {
            "A": "19",
            "B": "23",
            "C": "29",
            "D": "41"
          },
          "answer": "A",
          "explanation": "19 is prime and 1 + 9 = 10, a composite number. The other digit sums are 5, 11 and 5, all prime.",
          "difficulty": "Easy"
        },
        {
          "topic": "Co-primes",
          "question": "Which pair is co-prime?",
          "options": {
            "A": "8 and 12",
            "B": "9 and 15",
            "C": "8 and 15",
            "D": "10 and 20"
          },
          "answer": "C",
          "explanation": "8 = 2³ and 15 = 3 × 5. No prime factor is common, so HCF = 1.",
          "difficulty": "Easy"
        },
        {
          "topic": "Divisibility rules",
          "question": "Which number is divisible by 5 but not by 2?",
          "options": {
            "A": "120",
            "B": "142",
            "C": "118",
            "D": "135"
          },
          "answer": "D",
          "explanation": "135 ends in 5, so it is divisible by 5 and is odd.",
          "difficulty": "Easy"
        },
        {
          "topic": "Divisibility rules",
          "question": "Which number is not divisible by 4?",
          "options": {
            "A": "424",
            "B": "536",
            "C": "318",
            "D": "640"
          },
          "answer": "C",
          "explanation": "The last two digits 18 are not divisible by 4; 24, 36 and 40 are.",
          "difficulty": "Easy"
        },
        {
          "topic": "Missing digit",
          "question": "What is the smallest digit replacing * in 2*51 to make it divisible by 3?",
          "options": {
            "A": "0",
            "B": "2",
            "C": "3",
            "D": "1"
          },
          "answer": "D",
          "explanation": "The digit sum is 8 + *. The smallest digit making it a multiple of 3 is 1.",
          "difficulty": "Easy"
        },
        {
          "topic": "Prime factorisation",
          "question": "What is the prime factorisation of 72?",
          "options": {
            "A": "2² × 3³",
            "B": "2³ × 3²",
            "C": "8 × 9",
            "D": "2 × 36"
          },
          "answer": "B",
          "explanation": "72 = 8 × 9 = 2 × 2 × 2 × 3 × 3.",
          "difficulty": "Easy"
        },
        {
          "topic": "Twin primes",
          "question": "Which pair consists of twin primes?",
          "options": {
            "A": "17 and 19",
            "B": "11 and 17",
            "C": "21 and 23",
            "D": "29 and 35"
          },
          "answer": "A",
          "explanation": "17 and 19 are both prime and differ by 2.",
          "difficulty": "Easy"
        },
        {
          "topic": "HCF",
          "question": "A teacher wants to arrange 24 red and 36 blue counters in identical groups, using all counters. What is the maximum number of groups?",
          "options": {
            "A": "6",
            "B": "18",
            "C": "12",
            "D": "24"
          },
          "answer": "C",
          "explanation": "Why HCF? Each group count must divide both quantities. 24 = 2³ × 3; 36 = 2² × 3². HCF = 2² × 3 = 12.",
          "difficulty": "Moderate"
        },
        {
          "topic": "LCM",
          "question": "Two lights flash every 9 and 12 seconds. They flash together now. After how long will they first flash together again?",
          "options": {
            "A": "18 seconds",
            "B": "36 seconds",
            "C": "21 seconds",
            "D": "108 seconds"
          },
          "answer": "B",
          "explanation": "Why LCM? The time must be a multiple of both intervals. 9 = 3² and 12 = 2² × 3. LCM = 36 seconds.",
          "difficulty": "Moderate"
        },
        {
          "topic": "Remainders",
          "question": "Which listed multiple of 6 leaves remainder 2 when divided by 5?",
          "options": {
            "A": "18",
            "B": "24",
            "C": "30",
            "D": "12"
          },
          "answer": "D",
          "explanation": "12 = 6 × 2 and 12 = 5 × 2 + 2.",
          "difficulty": "Moderate"
        }
      ]
    },
    {
      "title": "Set 2",
      "duration": 20,
      "totalMarks": 15,
      "questions": [
        {
          "topic": "Prime and composite numbers",
          "question": "Which number has exactly one positive factor?",
          "options": {
            "A": "3",
            "B": "1",
            "C": "4",
            "D": "6"
          },
          "answer": "B",
          "explanation": "Only 1 divides 1 exactly; all other positive integers have at least two factors.",
          "difficulty": "Easy"
        },
        {
          "topic": "Prime numbers",
          "question": "Which of the following is the smallest two-digit prime?",
          "options": {
            "A": "10",
            "B": "12",
            "C": "11",
            "D": "15"
          },
          "answer": "C",
          "explanation": "10 is composite; 11 is prime and is the next integer.",
          "difficulty": "Easy"
        },
        {
          "topic": "Composite numbers",
          "question": "Which is the smallest two-digit composite number?",
          "options": {
            "A": "10",
            "B": "11",
            "C": "12",
            "D": "13"
          },
          "answer": "A",
          "explanation": "10 = 2 × 5. It is the first two-digit number and is composite.",
          "difficulty": "Easy"
        },
        {
          "topic": "Perfect numbers",
          "question": "Which of these is equal to 1 + 2 + 3, the sum of its proper factors?",
          "options": {
            "A": "8",
            "B": "10",
            "C": "12",
            "D": "6"
          },
          "answer": "D",
          "explanation": "6 has proper factors 1, 2 and 3. Their sum is 6.",
          "difficulty": "Easy"
        },
        {
          "topic": "Counting primes",
          "question": "How many primes are strictly between 30 and 50?",
          "options": {
            "A": "5",
            "B": "3",
            "C": "4",
            "D": "6"
          },
          "answer": "A",
          "explanation": "31, 37, 41, 43 and 47 are the five primes.",
          "difficulty": "Easy"
        },
        {
          "topic": "Digit sums",
          "question": "Which composite number has a prime digit sum?",
          "options": {
            "A": "24",
            "B": "28",
            "C": "34",
            "D": "42"
          },
          "answer": "C",
          "explanation": "34 = 2 × 17 and 3 + 4 = 7, a prime. The other digit sums are 6, 10 and 6.",
          "difficulty": "Easy"
        },
        {
          "topic": "Co-primes",
          "question": "What is the HCF of two co-prime positive integers?",
          "options": {
            "A": "0",
            "B": "1",
            "C": "2",
            "D": "Their product"
          },
          "answer": "B",
          "explanation": "By definition their only common positive factor is 1, so HCF = 1.",
          "difficulty": "Easy"
        },
        {
          "topic": "Divisibility rules",
          "question": "Which of these numbers is divisible by 4?",
          "options": {
            "A": "714",
            "B": "726",
            "C": "738",
            "D": "732"
          },
          "answer": "D",
          "explanation": "The last two digits of 732 are 32, a multiple of 4. The other endings are not.",
          "difficulty": "Easy"
        },
        {
          "topic": "Divisibility rules",
          "question": "A number divisible by both 3 and 4 must be divisible by which number?",
          "options": {
            "A": "12",
            "B": "8",
            "C": "9",
            "D": "16"
          },
          "answer": "A",
          "explanation": "Why LCM? Both divisibility conditions apply. LCM(3, 4) = 12.",
          "difficulty": "Easy"
        },
        {
          "topic": "Missing digit",
          "question": "Find the smallest digit replacing * in 4*32 so the number is divisible by 3.",
          "options": {
            "A": "1",
            "B": "0",
            "C": "2",
            "D": "4"
          },
          "answer": "B",
          "explanation": "The fixed digit sum is 4 + 3 + 2 = 9. Adding 0 already makes the sum divisible by 3.",
          "difficulty": "Easy"
        },
        {
          "topic": "Prime factorisation",
          "question": "Which is the greatest prime factor of 66?",
          "options": {
            "A": "6",
            "B": "22",
            "C": "11",
            "D": "33"
          },
          "answer": "C",
          "explanation": "66 = 2 × 3 × 11. The greatest prime factor is 11.",
          "difficulty": "Easy"
        },
        {
          "topic": "Multiples",
          "question": "Which list contains all multiples of 30 strictly between 100 and 190?",
          "options": {
            "A": "100, 130, 160",
            "B": "90, 120, 150",
            "C": "130, 160, 190",
            "D": "120, 150, 180"
          },
          "answer": "D",
          "explanation": "30 × 4 = 120, 30 × 5 = 150 and 30 × 6 = 180. Adjacent multiples are outside the interval.",
          "difficulty": "Easy"
        },
        {
          "topic": "HCF",
          "question": "A florist has 45 white and 60 yellow flowers. What is the greatest number of identical bunches using every flower?",
          "options": {
            "A": "15",
            "B": "5",
            "C": "10",
            "D": "20"
          },
          "answer": "A",
          "explanation": "Why HCF? The bunch count must divide both 45 and 60. 45 = 3² × 5 and 60 = 2² × 3 × 5, so HCF = 15.",
          "difficulty": "Moderate"
        },
        {
          "topic": "LCM",
          "question": "Three alarms sound every 6, 8 and 10 minutes. After how many minutes will they next sound together?",
          "options": {
            "A": "24",
            "B": "120",
            "C": "60",
            "D": "240"
          },
          "answer": "B",
          "explanation": "Why LCM? The earliest common time is LCM(6, 8, 10) = 2³ × 3 × 5 = 120 minutes.",
          "difficulty": "Moderate"
        },
        {
          "topic": "Prime grid",
          "question": "A 2 × 2 grid of primes has row products 10 and 21, and column products 6 and 35. Which entries are used?",
          "options": {
            "A": "2, 2, 3, 7",
            "B": "3, 5, 5, 7",
            "C": "2, 5, 3, 7",
            "D": "2, 3, 3, 5"
          },
          "answer": "C",
          "explanation": "10 = 2 × 5 and 21 = 3 × 7. The columns multiply to 2 × 3 = 6 and 5 × 7 = 35.",
          "difficulty": "Moderate"
        }
      ]
    },
    {
      "title": "Set 3",
      "duration": 20,
      "totalMarks": 15,
      "questions": [
        {
          "topic": "Prime numbers",
          "question": "Which of these is a prime greater than 40?",
          "options": {
            "A": "45",
            "B": "49",
            "C": "43",
            "D": "51"
          },
          "answer": "C",
          "explanation": "43 has no prime divisor among 2, 3 and 5; the others are composite.",
          "difficulty": "Easy"
        },
        {
          "topic": "Composite numbers",
          "question": "Which of the following is an odd composite number?",
          "options": {
            "A": "19",
            "B": "23",
            "C": "29",
            "D": "21"
          },
          "answer": "D",
          "explanation": "21 = 3 × 7, so it is odd and composite.",
          "difficulty": "Easy"
        },
        {
          "topic": "Counting primes",
          "question": "How many primes are greater than 2 and less than 20?",
          "options": {
            "A": "7",
            "B": "6",
            "C": "8",
            "D": "9"
          },
          "answer": "A",
          "explanation": "3, 5, 7, 11, 13, 17 and 19 are the seven primes.",
          "difficulty": "Easy"
        },
        {
          "topic": "Digit sums",
          "question": "Which prime has digits whose sum is composite?",
          "options": {
            "A": "43",
            "B": "59",
            "C": "47",
            "D": "61"
          },
          "answer": "B",
          "explanation": "59 is prime and 5 + 9 = 14 is composite. The other sums are 7, 11 and 7, all prime.",
          "difficulty": "Easy"
        },
        {
          "topic": "Prime properties",
          "question": "Which statement is always true?",
          "options": {
            "A": "Every odd number is prime",
            "B": "Every prime is odd",
            "C": "Every even number is composite",
            "D": "Every prime greater than 2 is odd"
          },
          "answer": "D",
          "explanation": "2 is the only even prime. Every larger even number has 2 as an extra factor.",
          "difficulty": "Easy"
        },
        {
          "topic": "Co-primes",
          "question": "Which of these composite-number pairs is co-prime?",
          "options": {
            "A": "9 and 16",
            "B": "12 and 18",
            "C": "14 and 21",
            "D": "15 and 20"
          },
          "answer": "A",
          "explanation": "9 = 3² and 16 = 2⁴, so the HCF is 1.",
          "difficulty": "Easy"
        },
        {
          "topic": "Divisibility rules",
          "question": "Which number is divisible by both 2 and 5?",
          "options": {
            "A": "345",
            "B": "352",
            "C": "350",
            "D": "355"
          },
          "answer": "C",
          "explanation": "A number divisible by both 2 and 5 must end in 0; 350 does.",
          "difficulty": "Easy"
        },
        {
          "topic": "Divisibility rules",
          "question": "Which number is not divisible by 3?",
          "options": {
            "A": "123",
            "B": "712",
            "C": "405",
            "D": "936"
          },
          "answer": "B",
          "explanation": "7 + 1 + 2 = 10, not a multiple of 3. The other digit sums are multiples of 3.",
          "difficulty": "Easy"
        },
        {
          "topic": "Missing digit",
          "question": "Which is the smallest digit replacing * in 7*24 so that it is divisible by 3?",
          "options": {
            "A": "0",
            "B": "2",
            "C": "1",
            "D": "3"
          },
          "answer": "B",
          "explanation": "7 + 2 + 4 = 13. Add 2 to get 15, the first possible multiple of 3.",
          "difficulty": "Easy"
        },
        {
          "topic": "Prime factorisation",
          "question": "Which number equals 2² × 3 × 5?",
          "options": {
            "A": "60",
            "B": "30",
            "C": "45",
            "D": "90"
          },
          "answer": "A",
          "explanation": "2² × 3 × 5 = 4 × 3 × 5 = 60.",
          "difficulty": "Easy"
        },
        {
          "topic": "Factors",
          "question": "If 4 is a factor of 12 and 12 is a factor of 60, which statement follows?",
          "options": {
            "A": "60 is a factor of 4",
            "B": "12 is prime",
            "C": "4 is a factor of 60",
            "D": "4 and 60 are co-prime"
          },
          "answer": "C",
          "explanation": "12 = 4 × 3 and 60 = 12 × 5, so 60 = 4 × 15.",
          "difficulty": "Easy"
        },
        {
          "topic": "Twin primes",
          "question": "Which is a twin prime pair greater than 20?",
          "options": {
            "A": "23 and 27",
            "B": "31 and 35",
            "C": "37 and 41",
            "D": "29 and 31"
          },
          "answer": "D",
          "explanation": "29 and 31 are prime and differ by 2.",
          "difficulty": "Easy"
        },
        {
          "topic": "HCF",
          "question": "A gardener has 42 rose plants and 56 jasmine plants. Each row must contain the same number of plants of one type. Find the greatest possible number per row.",
          "options": {
            "A": "7",
            "B": "21",
            "C": "14",
            "D": "28"
          },
          "answer": "C",
          "explanation": "Why HCF? Each row size divides both totals. 42 = 2 × 3 × 7 and 56 = 2³ × 7. HCF = 14.",
          "difficulty": "Moderate"
        },
        {
          "topic": "LCM",
          "question": "A shop sells pens in packs of 6 and notebooks in packs of 9. What is the minimum equal number of each that can be bought?",
          "options": {
            "A": "18",
            "B": "12",
            "C": "15",
            "D": "54"
          },
          "answer": "A",
          "explanation": "Why LCM? The total must be a multiple of both pack sizes. LCM(6, 9) = 2 × 3² = 18.",
          "difficulty": "Moderate"
        },
        {
          "topic": "Remainders",
          "question": "Which of these multiples of 9 leaves remainder 1 when divided by 5?",
          "options": {
            "A": "18",
            "B": "27",
            "C": "45",
            "D": "36"
          },
          "answer": "D",
          "explanation": "36 = 9 × 4 and 36 = 5 × 7 + 1.",
          "difficulty": "Moderate"
        }
      ]
    },
    {
      "title": "Set 4",
      "duration": 20,
      "totalMarks": 15,
      "questions": [
        {
          "topic": "Prime numbers",
          "question": "Which number is the only even prime?",
          "options": {
            "A": "4",
            "B": "6",
            "C": "8",
            "D": "2"
          },
          "answer": "D",
          "explanation": "Every even integer greater than 2 is divisible by 2 and is composite.",
          "difficulty": "Easy"
        },
        {
          "topic": "Composite numbers",
          "question": "Which number has more than two positive factors?",
          "options": {
            "A": "49",
            "B": "47",
            "C": "53",
            "D": "59"
          },
          "answer": "A",
          "explanation": "49 has factors 1, 7 and 49. The other choices are prime.",
          "difficulty": "Easy"
        },
        {
          "topic": "Perfect numbers",
          "question": "The proper factors of 10 are 1, 2 and 5. Why is 10 not perfect?",
          "options": {
            "A": "Their sum is 10",
            "B": "Their sum is 8, not 10",
            "C": "10 has no proper factors",
            "D": "10 is prime"
          },
          "answer": "B",
          "explanation": "1 + 2 + 5 = 8. A perfect number must equal the sum of its proper factors.",
          "difficulty": "Easy"
        },
        {
          "topic": "Counting primes",
          "question": "How many primes are strictly between 40 and 60?",
          "options": {
            "A": "3",
            "B": "4",
            "C": "5",
            "D": "6"
          },
          "answer": "C",
          "explanation": "41, 43, 47, 53 and 59 are the five primes.",
          "difficulty": "Easy"
        },
        {
          "topic": "Digit sums",
          "question": "Which composite number has a prime sum of digits?",
          "options": {
            "A": "24",
            "B": "52",
            "C": "33",
            "D": "44"
          },
          "answer": "B",
          "explanation": "52 = 4 × 13, and 5 + 2 = 7 is prime. The other sums are 6, 6 and 8.",
          "difficulty": "Easy"
        },
        {
          "topic": "Prime properties",
          "question": "Which number is a product of three distinct primes?",
          "options": {
            "A": "50",
            "B": "75",
            "C": "98",
            "D": "70"
          },
          "answer": "D",
          "explanation": "70 = 2 × 5 × 7. The other factorizations contain a repeated prime.",
          "difficulty": "Easy"
        },
        {
          "topic": "Co-primes",
          "question": "Which of these pairs has no common factor other than 1?",
          "options": {
            "A": "14 and 25",
            "B": "14 and 35",
            "C": "15 and 45",
            "D": "16 and 24"
          },
          "answer": "A",
          "explanation": "14 = 2 × 7 and 25 = 5², with no common prime factor.",
          "difficulty": "Easy"
        },
        {
          "topic": "Divisibility rules",
          "question": "Which number is divisible by 6?",
          "options": {
            "A": "425",
            "B": "428",
            "C": "426",
            "D": "431"
          },
          "answer": "C",
          "explanation": "426 is even and its digit sum 12 is divisible by 3, so it is divisible by 6.",
          "difficulty": "Easy"
        },
        {
          "topic": "Divisibility rules",
          "question": "Which number cannot be divided exactly by 4?",
          "options": {
            "A": "1,246",
            "B": "1,212",
            "C": "1,328",
            "D": "1,440"
          },
          "answer": "A",
          "explanation": "46 is not a multiple of 4; 12, 28 and 40 are.",
          "difficulty": "Easy"
        },
        {
          "topic": "Missing digit",
          "question": "What is the smallest digit replacing * in 5*12 so that the number is divisible by 3?",
          "options": {
            "A": "0",
            "B": "2",
            "C": "3",
            "D": "1"
          },
          "answer": "D",
          "explanation": "The fixed sum is 8. The smallest possible digit is 1, giving sum 9.",
          "difficulty": "Easy"
        },
        {
          "topic": "Prime factorisation",
          "question": "Which is the prime factorisation of 90?",
          "options": {
            "A": "2² × 3 × 5",
            "B": "9 × 10",
            "C": "2 × 3² × 5",
            "D": "3 × 30"
          },
          "answer": "C",
          "explanation": "90 = 2 × 45 = 2 × 3 × 3 × 5.",
          "difficulty": "Easy"
        },
        {
          "topic": "Multiples",
          "question": "Which list gives all multiples of 25 strictly between 60 and 140?",
          "options": {
            "A": "65, 90, 115",
            "B": "75, 100, 125",
            "C": "50, 75, 100",
            "D": "100, 125, 150"
          },
          "answer": "B",
          "explanation": "25 × 3, 25 × 4 and 25 × 5 are the only multiples in the interval.",
          "difficulty": "Easy"
        },
        {
          "topic": "HCF",
          "question": "Starting at 0, what is the greatest whole-number jump length that reaches both 36 and 54 exactly?",
          "options": {
            "A": "9",
            "B": "18",
            "C": "12",
            "D": "27"
          },
          "answer": "B",
          "explanation": "Why HCF? The jump length must divide both targets. 36 = 2² × 3² and 54 = 2 × 3³. HCF = 18.",
          "difficulty": "Moderate"
        },
        {
          "topic": "LCM",
          "question": "Two cyclists take 14 and 21 seconds for a lap. Starting together, when will they next both be at the start?",
          "options": {
            "A": "42 seconds",
            "B": "28 seconds",
            "C": "35 seconds",
            "D": "84 seconds"
          },
          "answer": "A",
          "explanation": "Why LCM? We need the first common multiple of both lap times. LCM(14, 21) = 2 × 3 × 7 = 42.",
          "difficulty": "Moderate"
        },
        {
          "topic": "Prime grid",
          "question": "A 2 × 2 prime grid has row products 14 and 55, and column products 10 and 77. What four primes are used?",
          "options": {
            "A": "2, 5, 7, 13",
            "B": "3, 7, 5, 11",
            "C": "2, 7, 5, 11",
            "D": "2, 7, 5, 7"
          },
          "answer": "C",
          "explanation": "14 = 2 × 7 and 55 = 5 × 11. Column products are 2 × 5 = 10 and 7 × 11 = 77.",
          "difficulty": "Moderate"
        }
      ]
    },
    {
      "title": "Set 5",
      "duration": 20,
      "totalMarks": 15,
      "questions": [
        {
          "topic": "Prime numbers",
          "question": "Which of the following has exactly two positive factors?",
          "options": {
            "A": "37",
            "B": "39",
            "C": "45",
            "D": "49"
          },
          "answer": "A",
          "explanation": "37 has only factors 1 and 37; the others are composite.",
          "difficulty": "Easy"
        },
        {
          "topic": "Composite numbers",
          "question": "Which is the first odd composite number greater than 10?",
          "options": {
            "A": "11",
            "B": "15",
            "C": "13",
            "D": "17"
          },
          "answer": "B",
          "explanation": "11 and 13 are prime. 15 = 3 × 5, so it is the first odd composite after 10.",
          "difficulty": "Easy"
        },
        {
          "topic": "Perfect numbers",
          "question": "Which statement about the perfect number 6 is correct?",
          "options": {
            "A": "It has exactly two factors",
            "B": "It is an odd number",
            "C": "Its proper factors add up to 6",
            "D": "Its only proper factor is 1"
          },
          "answer": "C",
          "explanation": "1 + 2 + 3 = 6, so it is perfect.",
          "difficulty": "Easy"
        },
        {
          "topic": "Counting primes",
          "question": "How many primes are strictly between 10 and 20?",
          "options": {
            "A": "2",
            "B": "3",
            "C": "5",
            "D": "4"
          },
          "answer": "D",
          "explanation": "11, 13, 17 and 19 are the four primes.",
          "difficulty": "Easy"
        },
        {
          "topic": "Digit sums",
          "question": "Which prime has a composite digit sum?",
          "options": {
            "A": "41",
            "B": "43",
            "C": "71",
            "D": "47"
          },
          "answer": "C",
          "explanation": "71 is prime and 7 + 1 = 8 is composite. The other digit sums are 5, 7 and 11, all prime.",
          "difficulty": "Easy"
        },
        {
          "topic": "Prime properties",
          "question": "Which statement is false?",
          "options": {
            "A": "Every prime has exactly two factors",
            "B": "Every pair of co-prime numbers contains two primes",
            "C": "2 is the smallest prime",
            "D": "Every composite has a prime factor"
          },
          "answer": "B",
          "explanation": "8 and 9 are co-prime even though both are composite, so the first statement is false.",
          "difficulty": "Easy"
        },
        {
          "topic": "Co-primes",
          "question": "Which of these pairs has HCF equal to 1?",
          "options": {
            "A": "22 and 27",
            "B": "22 and 33",
            "C": "18 and 27",
            "D": "10 and 25"
          },
          "answer": "A",
          "explanation": "22 = 2 × 11 and 27 = 3³. The only common factor is 1.",
          "difficulty": "Easy"
        },
        {
          "topic": "Divisibility rules",
          "question": "Which number is divisible by 5 but not by 10?",
          "options": {
            "A": "280",
            "B": "288",
            "C": "292",
            "D": "285"
          },
          "answer": "D",
          "explanation": "285 ends in 5, so it is divisible by 5 but not 10.",
          "difficulty": "Easy"
        },
        {
          "topic": "Divisibility rules",
          "question": "Which of these is divisible by 4?",
          "options": {
            "A": "1,314",
            "B": "1,316",
            "C": "1,318",
            "D": "1,322"
          },
          "answer": "B",
          "explanation": "16 is divisible by 4; 14, 18 and 22 are not.",
          "difficulty": "Easy"
        },
        {
          "topic": "Missing digit",
          "question": "What is the smallest digit replacing * in 6*35 to make the number divisible by 3?",
          "options": {
            "A": "1",
            "B": "0",
            "C": "2",
            "D": "3"
          },
          "answer": "A",
          "explanation": "6 + 3 + 5 = 14. Add 1 to obtain 15, which is divisible by 3.",
          "difficulty": "Easy"
        },
        {
          "topic": "Prime factorisation",
          "question": "What is the greatest prime factor of 105?",
          "options": {
            "A": "5",
            "B": "15",
            "C": "7",
            "D": "21"
          },
          "answer": "C",
          "explanation": "105 = 3 × 5 × 7. The greatest prime is 7.",
          "difficulty": "Easy"
        },
        {
          "topic": "Twin primes",
          "question": "Which pair is a twin prime pair?",
          "options": {
            "A": "43 and 47",
            "B": "47 and 49",
            "C": "51 and 53",
            "D": "41 and 43"
          },
          "answer": "D",
          "explanation": "41 and 43 are both prime and differ by exactly 2.",
          "difficulty": "Easy"
        },
        {
          "topic": "HCF",
          "question": "There are 48 chocolate bars and 64 biscuits. What is the maximum number of identical gift bags using them all?",
          "options": {
            "A": "16",
            "B": "8",
            "C": "12",
            "D": "24"
          },
          "answer": "A",
          "explanation": "Why HCF? The bag count must divide both totals. 48 = 2⁴ × 3 and 64 = 2⁶. HCF = 16.",
          "difficulty": "Moderate"
        },
        {
          "topic": "LCM",
          "question": "Three bells ring every 10, 12 and 15 minutes. They ring together at 10:00 AM. When do they next ring together?",
          "options": {
            "A": "10:30 AM",
            "B": "11:00 AM",
            "C": "10:45 AM",
            "D": "12:00 PM"
          },
          "answer": "B",
          "explanation": "Why LCM? The first common ringing interval is LCM(10, 12, 15) = 2² × 3 × 5 = 60 minutes, so 11:00 AM.",
          "difficulty": "Moderate"
        },
        {
          "topic": "Remainders",
          "question": "Which listed multiple of 8 leaves remainder 3 when divided by 5?",
          "options": {
            "A": "16",
            "B": "24",
            "C": "8",
            "D": "32"
          },
          "answer": "C",
          "explanation": "8 = 8 × 1 and 8 = 5 × 1 + 3.",
          "difficulty": "Moderate"
        }
      ]
    }
  ]
};
