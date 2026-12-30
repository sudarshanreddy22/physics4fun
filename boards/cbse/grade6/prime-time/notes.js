window.chapterNotes = {
  "title": "Prime Time",
  "grade": 6,
  "icon": "🔢",
  "sections": [
    {
      "icon": "🔢",
      "heading": "Multiples and common multiples",
      "target": "pt-multiples",
      "content": "<ul><li>A <b>multiple</b> of a number is obtained by multiplying it by 1, 2, 3, 4, …</li><li>Multiples of 4: 4, 8, 12, 16, 20, … . A number has infinitely many positive multiples.</li><li><b>Common multiples</b> belong to the multiple lists of two or more numbers.</li><li>In the Idli–Vada game, call out Idli for multiples of the first number, Vada for the second, and Idli–Vada for common multiples.</li></ul><p>For 3 and 5: common multiples are 15, 30, 45, … . First common positive multiple = <b>15</b>.</p>"
    },
    {
      "icon": "🔢",
      "heading": "Factors and factor pairs",
      "target": "pt-factors",
      "content": "<ul><li>A <b>factor (divisor)</b> divides a number exactly, leaving remainder 0.</li><li>Every positive whole number has 1 and itself as factors.</li><li>Factors are finite in number. Factor pairs multiply to give the original number.</li><li>Example: 24 = 1 × 24 = 2 × 12 = 3 × 8 = 4 × 6.</li></ul><p>Factors of 24: <b>1, 2, 3, 4, 6, 8, 12, 24</b>.</p>"
    },
    {
      "icon": "🔢",
      "heading": "Common factors – Jump Jackpot",
      "target": "pt-common",
      "content": "<ul><li>A <b>common factor</b> divides each of the given numbers exactly.</li><li>In a treasure game, a constant jump size must land on both treasures.</li><li>Successful jump sizes are exactly the common factors.</li><li>The largest common factor is called the <b>HCF</b> (highest common factor).</li></ul><p>For 18 and 30, common factors = 1, 2, 3, 6. The largest jump size reaching both = <b>6</b>.</p>"
    },
    {
      "icon": "🔢",
      "heading": "Perfect numbers",
      "target": "pt-perfect",
      "content": "<ul><li>A positive number is <b>perfect</b> if the sum of all its factors equals twice the number.</li><li>Equivalently, the sum of factors excluding the number itself equals the number.</li><li>6 and 28 are the first two perfect numbers.</li></ul><p>6 has factors 1, 2, 3, 6. Their sum = 12 = 2 × 6. So 6 is perfect.</p>"
    },
    {
      "icon": "🔢",
      "heading": "Prime and composite numbers",
      "target": "pt-prime",
      "content": "<ul><li>A <b>prime number</b> has exactly two distinct positive factors: 1 and itself.</li><li>A <b>composite number</b> has more than two positive factors.</li><li>1 has just one factor, so it is neither prime nor composite.</li><li>2 is the only even prime. Not all odd numbers are prime (9, 15 and 21 are composite).</li></ul><p>13 can form only a 1 × 13 rectangle (ignoring rotation), while 12 also forms 2 × 6 and 3 × 4 rectangles.</p>"
    },
    {
      "icon": "🔢",
      "heading": "Sieve of Eratosthenes",
      "target": "pt-sieve",
      "content": "<ul><li>Start with the numbers 1 to 100 and remove 1.</li><li>Keep 2 and cross out its larger multiples.</li><li>Keep the next unmarked number (3), and remove its larger multiples. Repeat with 5 and 7.</li><li>The remaining numbers are prime. Every composite up to 100 has a prime factor no greater than 10.</li></ul><p>There are <b>25 primes</b> from 1 to 100.</p>"
    },
    {
      "icon": "🔢",
      "heading": "Prime number patterns",
      "target": "pt-patterns",
      "content": "<ul><li>Twin primes are two primes whose difference is 2: for example, 11 and 13.</li><li>Two consecutive natural numbers can both be prime only when they are 2 and 3.</li><li>The sum of two odd primes is even; it is greater than 2 and therefore composite.</li><li>To check primality, test possible prime divisors up to the square root of the number.</li></ul><p>29 and 31 are twin primes. 9 and 11 are not twin primes because 9 is composite.</p>"
    },
    {
      "icon": "🔢",
      "heading": "Co-prime numbers",
      "target": "pt-coprime",
      "content": "<ul><li>Two positive integers are <b>co-prime</b> if their only common positive factor is 1.</li><li>Both numbers need not be prime: 8 and 15 are co-prime.</li><li>Any two distinct primes are co-prime. Consecutive positive integers are always co-prime.</li><li>No common prime factor means HCF = 1.</li></ul><p>14 and 25 are co-prime; 14 and 21 are not because they share the factor 7.</p>"
    },
    {
      "icon": "🔢",
      "heading": "Prime factorisation – Factor tree",
      "target": "pt-tree",
      "content": "<ul><li><b>Prime factorisation</b> expresses a number greater than 1 as a product of prime numbers.</li><li>Split a composite number into two factors greater than 1. Repeat until every leaf is prime.</li><li>Different factor trees produce the same prime factors including repetitions.</li><li>1 is not a prime factor; the prime factorisation of a prime is itself.</li></ul><p>84 = 2 × 42 = 2 × 2 × 21 = <b>2 × 2 × 3 × 7</b>.</p>"
    },
    {
      "icon": "🔢",
      "heading": "Prime factorisation – Division method",
      "target": "pt-ladder",
      "content": "<ul><li>Divide by a prime factor, starting with a small prime such as 2.</li><li>Continue dividing each quotient by a prime factor until the quotient is 1.</li><li>Multiply all divisors to obtain the original number.</li><li>Repeated primes may be written in exponent form: 2 × 2 × 2 = 2³.</li></ul><p>72 = 2 × 2 × 2 × 3 × 3 = <b>2³ × 3²</b>.</p>"
    },
    {
      "icon": "🔢",
      "heading": "Checking factors using prime factorisation",
      "target": "pt-inclusion",
      "content": "<ul><li>Compare the prime factorisations of the possible factor and the larger number.</li><li>Every prime factor of the smaller number must appear at least as many times in the larger number.</li><li>If the required primes can all be matched, the smaller number divides the larger number.</li><li>Matching only the distinct prime factors is not sufficient; repeated factors must also match.</li></ul><p>12 = 2 × 2 × 3 and 72 = 2 × 2 × 2 × 3 × 3. All primes of 12 fit in 72, so 12 is a factor of 72.</p>"
    },
    {
      "icon": "🔢",
      "heading": "Divisibility tests",
      "target": "pt-divisibility",
      "content": "<ul><li><b>2:</b> last digit is 0, 2, 4, 6 or 8.</li><li><b>5:</b> last digit is 0 or 5. <b>10:</b> last digit is 0.</li><li><b>4:</b> the number made by the last two digits is divisible by 4.</li><li><b>8:</b> the number made by the last three digits is divisible by 8.</li><li>These are shortcuts: the remaining higher place values are already multiples of the divisor.</li></ul><p>14,560: last digit 0, last two digits 60, last three digits 560. Thus it is divisible by 2, 4, 5, 8 and 10.</p>"
    },
    {
      "icon": "🔢",
      "heading": "HCF and LCM – Understand the difference",
      "target": "pt-hcf-lcm",
      "content": "<ul><li><b>HCF</b> = highest common factor. Use it to find the largest equal group size or greatest possible equal length with no leftovers.</li><li><b>LCM</b> = least common multiple. Use it to find the earliest positive meeting time or smallest common quantity divisible by each given number.</li><li>Prime factor method: HCF uses minimum shared powers; LCM uses maximum powers of every prime present.</li><li>For two positive integers, HCF × LCM = product of the two numbers.</li></ul><p>18 = 2 × 3²; 24 = 2³ × 3. HCF = 2 × 3 = <b>6</b>; LCM = 2³ × 3² = <b>72</b>.</p>"
    },
    {
      "icon": "🔢",
      "heading": "Real-life problems – Which method?",
      "target": "pt-applications",
      "content": "<ul><li><b>HCF:</b> cutting two ribbons into equal longest pieces without waste. The answer must divide both original lengths.</li><li><b>LCM:</b> two bells ring at different regular intervals. The answer must be a multiple of both intervals.</li><li>Look at what must divide what, not only at the keywords.</li><li>In a “smallest number which becomes divisible after adding 7” problem, first find the common multiple, then subtract 7.</li></ul><p>12 and 18 cm ribbons → HCF = 6 cm. Bells every 12 and 18 s → LCM = 36 s.</p>"
    },
    {
      "icon": "🔢",
      "heading": "Fun with numbers – Spot the special number",
      "target": "pt-special",
      "content": "<ul><li>One set of numbers may have several valid patterns.</li><li>Look for prime or composite, even or odd, square numbers, multiples and digit properties.</li><li>Explain why the chosen number differs from every other number in that set.</li></ul><p>Among 9, 16, 25 and 43, 43 is the only prime and the only non-square. 16 is the only even number.</p>"
    },
    {
      "icon": "🔢",
      "heading": "Prime product grid",
      "target": "pt-puzzle",
      "content": "<ul><li>Fill each cell using a prime number.</li><li>The product across each row must match its target on the right.</li><li>The product down each column must match its target below.</li><li>Factorise each target to identify possible entries. A prime may be repeated.</li></ul><p>A row target of 30 requires the primes 2, 3 and 5 (in an appropriate order).</p>"
    },
    {
      "icon": "🔢",
      "heading": "At a glance – Quick revision",
      "target": "pt-revision",
      "content": "<ul><li>Factor → divides exactly; multiple → obtained by multiplication.</li><li>Prime → exactly two factors; composite → more than two; 1 → neither.</li><li>Co-prime → common factor only 1. Perfect → factor sum equals twice the number.</li><li>Prime factorisation → unique prime product (ignoring order).</li><li>Divisibility: 2, 5, 10 → last digit; 4 → last two; 8 → last three.</li><li>HCF → greatest common divisor; LCM → least positive common multiple.</li></ul>"
    }
  ],
  "interactiveHtml": "/boards/cbse/grade6/prime-time/Prime_Time_Interactive_Notes-02.html"
};
