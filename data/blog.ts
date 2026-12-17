// Blog posts. They share the article layout and data shape with the guides,
// but target "how to" questions rather than reference material.
// Worked examples are machine-checked by tests/content.test.ts.

import type { Guide } from "./guides";

const t = String.raw;

export const posts: Guide[] = [
  {
    slug: "how-to-find-the-derivative-of-a-function",
    titleClass: "text-blog-derivative",
    image: { src: "/images/blog-derivative.webp", alt: "Secant lines through a curve getting closer to a single point until they become the tangent line, which is how the derivative is defined", width: 1536, height: 1024, caption: "As the second point slides toward the first, the secant lines approach the tangent line, whose slope is the derivative." },
    published: "2026-11-02",
    title: "How to Find the Derivative of a Function (Step-by-Step Guide with Examples)",
    metaTitle: "How to Find the Derivative of a Function: Step-by-Step Guide",
    description:
      "Learn how to find the derivative of any function step by step: the limit definition, how to choose the right rule, worked examples and how to check your answer.",
    intro:
      "Finding a derivative is a skill you can learn as a repeatable process. This guide starts with what a derivative means, shows the limit definition once so you know where the rules come from, then gives a step-by-step method that works on any function you'll meet in a first calculus course. Seven fully worked examples follow.",
    sections: [
      {
        id: "what-it-means",
        heading: "What the derivative of a function tells you",
        blocks: [
          {
            type: "p",
            text: "The derivative of a function f measures how fast f(x) changes as x changes. At any point, it equals the slope of the tangent line to the graph. If f(t) is the position of a car at time t, then f′(t) is its velocity; if C(q) is the cost of producing q items, C′(q) is the marginal cost.",
          },
          { type: "p", text: "You will see three common notations. They all mean the same thing:" },
          { type: "math", latex: t`f'(x) \qquad \frac{dy}{dx} \qquad \frac{d}{dx}\big[f(x)\big]` },
          {
            type: "p",
            text: "f′(x) (“f prime of x”) is Lagrange's notation. dy/dx is Leibniz's notation, which is handy when y is defined by an equation such as y = x². The operator d/dx[…] means “take the derivative of what's in the brackets with respect to x”.",
          },
          {
            type: "p",
            text: "To see any derivative written in Lagrange, Leibniz, Euler and Newton notation side by side, use",
            link: { href: "/leibniz-vs-lagrange-notation-calculator", label: "the Leibniz vs Lagrange notation calculator" },
          },
        ],
      },
      {
        id: "first-principles",
        heading: "Method 1: Find the derivative from the definition",
        blocks: [
          { type: "p", text: "The derivative is defined as a limit of slopes of secant lines, taken as the two points move together:" },
          { type: "math", latex: t`f'(x) = \lim_{h \to 0} \frac{f(x + h) - f(x)}{h}` },
          {
            type: "p",
            text: "Using this definition directly is called differentiating “from first principles”. It always follows the same four steps:",
          },
          {
            type: "list",
            items: [
              "Step 1: Write out f(x + h) by replacing every x with (x + h).",
              "Step 2: Subtract f(x) and simplify. Every term without an h should cancel.",
              "Step 3: Divide by h. Factor h out of the numerator first if needed.",
              "Step 4: Let h → 0. Whatever is left is f′(x).",
            ],
          },
          { type: "p", text: "Here is the method applied to f(x) = x² + 3x. Step 1:" },
          { type: "math", latex: t`f(x + h) = (x + h)^{2} + 3(x + h) = x^{2} + 2xh + h^{2} + 3x + 3h` },
          { type: "p", text: "Step 2: subtract f(x) = x² + 3x. The x² and 3x terms cancel:" },
          { type: "math", latex: t`f(x + h) - f(x) = 2xh + h^{2} + 3h` },
          { type: "p", text: "Steps 3 and 4: divide by h, then let h approach 0:" },
          { type: "math", latex: t`\frac{2xh + h^{2} + 3h}{h} = 2x + h + 3 \;\xrightarrow{\;h \to 0\;}\; 2x + 3` },
          {
            type: "p",
            text: "So f′(x) = 2x + 3. This method is worth doing a few times, because it shows why the rules work. In practice, though, nobody uses it for every problem: the differentiation rules below give the same answers in a fraction of the time.",
          },
        ],
      },
      {
        id: "step-by-step",
        heading: "Method 2: A step-by-step process using the rules",
        blocks: [
          { type: "p", text: "This six-step process handles every function built from powers, roots, exponentials, logarithms and trig functions:" },
          {
            type: "list",
            items: [
              "Step 1: Rewrite. Turn roots and fractions into powers (√x = x^(1/2), 3/x² = 3x^(−2)) and simplify anything that can be simplified.",
              "Step 2: Find the outermost operation. Ask what the last thing you'd do is if you evaluated the function by hand: add, multiply, divide, raise to a power, or apply a function such as sin.",
              "Step 3: Apply the rule that matches that operation (see the table below).",
              "Step 4: Repeat for the inner pieces. Each rule leaves you with smaller derivatives to find; handle them the same way.",
              "Step 5: Simplify. Collect like terms, factor where it helps, and write the answer neatly.",
              "Step 6: Check. Plug in a value, or compare with a numerical estimate or a calculator.",
            ],
          },
          {
            type: "p",
            text: "Step 2 is where most mistakes happen. In sin(x²), the last operation is taking the sine, so the chain rule comes first. In x²·sin(x), the last operation is multiplying, so the product rule comes first.",
          },
        ],
      },
      {
        id: "which-rule",
        heading: "Which differentiation rule should you use?",
        blocks: [
          {
            type: "table",
            caption: "Choosing a differentiation rule from the form of the function",
            headers: ["The function looks like", "Rule", "Derivative"],
            rows: [
              [t`c \text{ (a constant)}`, t`\text{Constant rule}`, t`0`],
              [t`x^{n}`, t`\text{Power rule}`, t`n x^{n-1}`],
              [t`c\,f(x)`, t`\text{Constant multiple}`, t`c\,f'(x)`],
              [t`f(x) \pm g(x)`, t`\text{Sum / difference}`, t`f'(x) \pm g'(x)`],
              [t`f(x)\,g(x)`, t`\text{Product rule}`, t`f'g + fg'`],
              [t`\dfrac{f(x)}{g(x)}`, t`\text{Quotient rule}`, t`\dfrac{f'g - fg'}{g^{2}}`],
              [t`f\big(g(x)\big)`, t`\text{Chain rule}`, t`f'\big(g(x)\big)\,g'(x)`],
              [t`e^{x},\ \ln x`, t`\text{Exponential, log}`, t`e^{x},\ \dfrac{1}{x}`],
              [t`\sin x,\ \cos x`, t`\text{Trig}`, t`\cos x,\ -\sin x`],
              [t`u(x)^{v(x)}`, t`\text{Logarithmic differentiation}`, t`u^{v}\left(v'\ln u + \dfrac{v\,u'}{u}\right)`],
            ],
          },
          {
            type: "p",
            text: "For each rule explained in detail, with its own examples and the derivatives of every trig and inverse trig function, see",
            link: { href: "/guides/derivative-rules", label: "our guide to derivative rules" },
          },
        ],
      },
      {
        id: "rewrite-first",
        heading: "Rewrite before you differentiate",
        blocks: [
          {
            type: "p",
            text: "A minute spent rewriting often turns a quotient rule or chain rule problem into a simple power rule problem. These rewrites come up constantly:",
          },
          {
            type: "math",
            latex: t`\sqrt{x} = x^{1/2} \qquad \frac{1}{x^{3}} = x^{-3} \qquad \frac{4}{\sqrt{x}} = 4x^{-1/2} \qquad \frac{x^{2} + x}{x} = x + 1 \ (x \neq 0) \qquad \ln\left(x^{3}\right) = 3\ln x \ (x > 0)`,
          },
          {
            type: "p",
            text: "For example, d/dx[1/x³] by the quotient rule takes several lines. Rewritten as x^(−3), the power rule gives −3x^(−4) = −3/x⁴ immediately.",
          },
        ],
      },
      {
        id: "at-a-point",
        heading: "Finding the derivative at a point (and the tangent line)",
        blocks: [
          {
            type: "p",
            text: "To find the slope at a specific point, find f′(x) first, then substitute. Never substitute first: f(2) is a constant, and the derivative of a constant is 0. Take f(x) = x³ − 2x at x = 2:",
          },
          { type: "math", latex: t`f'(x) = 3x^{2} - 2 \quad\Rightarrow\quad f'(2) = 3(4) - 2 = 10` },
          {
            type: "p",
            text: "The slope of the graph at x = 2 is 10. Since f(2) = 8 − 4 = 4, the tangent line passes through (2, 4), and point–slope form gives its equation:",
          },
          { type: "math", latex: t`y - 4 = 10(x - 2) \quad\Longrightarrow\quad y = 10x - 16` },
        ],
      },
      {
        id: "higher-order",
        heading: "Second and higher-order derivatives",
        blocks: [
          {
            type: "p",
            text: "The second derivative f″(x) is the derivative of f′(x). It measures how the slope itself is changing: f″ > 0 means the graph curves upward (concave up), and for a position function, f″ is acceleration. To find it, simply differentiate the simplified first derivative again.",
          },
          { type: "math", latex: t`f''(x) = \frac{d^{2}y}{dx^{2}} = \frac{d}{dx}\big[f'(x)\big]` },
          {
            type: "p",
            text: "Simplify f′(x) fully before differentiating again; it makes the second step much shorter. Third and higher derivatives work the same way.",
          },
          {
            type: "p",
            text: "The second derivative is also how you tell a local maximum from a local minimum. To find and classify those points for any function, use",
            link: { href: "/critical-points-calculator", label: "the critical points calculator" },
          },
          {
            type: "p",
            text: "The sign of f″ also shows where a graph changes from concave up to concave down. Learn to find those points in",
            link: { href: "/blog/how-to-identify-inflection-points-using-the-second-derivative", label: "How to Identify Inflection Points Using the Second Derivative" },
          },
          {
            type: "p",
            text: "For the full method, including the first derivative test and what to do when f″(c) = 0, read",
            link: { href: "/blog/how-to-find-critical-points-and-classify-them", label: "How to Find Critical Points and Classify Them" },
          },
          {
            type: "p",
            text: "Higher derivatives at a single point are also what build a polynomial approximation of a function. See",
            link: { href: "/blog/how-to-find-a-taylor-polynomial", label: "How to Find a Taylor Polynomial" },
          },
        ],
      },
      {
        id: "check-your-answer",
        heading: "How to check your derivative",
        blocks: [
          {
            type: "p",
            text: "A quick numerical check catches most mistakes. Pick a value such as x = 1 and compute the symmetric difference quotient with a small step, for example h = 0.001:",
          },
          { type: "math", latex: t`f'(1) \approx \frac{f(1.001) - f(0.999)}{0.002}` },
          {
            type: "p",
            text: "For f(x) = x² + 3x, this gives (4.005001 − 3.995001) / 0.002 = 5.000, which matches f′(1) = 2(1) + 3 = 5. If the two numbers disagree, recheck your work. You can also graph f and f′ together: wherever f is increasing, f′ should be positive, and wherever f has a peak or valley, f′ should be zero.",
          },
          {
            type: "p",
            text: "To compare every step with your own working, enter the function in",
            link: { href: "/derivative-calculator", label: "the derivative calculator" },
          },
        ],
      },
      {
        id: "mistakes",
        heading: "Common mistakes to avoid",
        blocks: [
          {
            type: "list",
            items: [
              "Stopping the chain rule too early: d/dx[cos(5x)] is −5 sin(5x), not −sin(5x).",
              "Differentiating a product factor by factor: d/dx[x·eˣ] is eˣ + x·eˣ, not 1·eˣ.",
              "Swapping the quotient rule numerator: it is f′g − fg′, in that order.",
              "Using the power rule on exponentials: d/dx[2ˣ] is 2ˣ ln 2, not x·2ˣ⁻¹. The power rule needs the variable in the base, not the exponent.",
              "Substituting a number before differentiating, which always gives 0.",
              "Forgetting that the derivative of a constant, including π, e and ln 2, is 0.",
            ],
          },
        ],
      },
    ],
    examples: [
      {
        title: "Power rule after rewriting",
        problem: t`\frac{d}{dx}\left(4x^{3} - \frac{2}{x} + 5\sqrt{x}\right)`,
        steps: [
          { text: "Rewrite every term as a power of x.", math: t`4x^{3} - 2x^{-1} + 5x^{1/2}` },
          { text: "Apply the power rule term by term.", math: t`12x^{2} + 2x^{-2} + \frac{5}{2}x^{-1/2}` },
          { text: "Rewrite the negative and fractional powers." },
        ],
        answer: t`12x^{2} + \frac{2}{x^{2}} + \frac{5}{2\sqrt{x}}`,
        check: { operation: "derivative", expression: "4x^3 - 2/x + 5sqrt(x)", expected: "12x^2 + 2/x^2 + 5/(2sqrt(x))" },
      },
      {
        title: "Product rule",
        problem: t`\frac{d}{dx}\Big[\left(x^{2} + 1\right)\sin x\Big]`,
        steps: [
          { text: "The outermost operation is multiplication. Let f = x² + 1 and g = sin x, so f′ = 2x and g′ = cos x." },
          { text: "Apply (fg)′ = f′g + fg′.", math: t`2x\sin x + \left(x^{2} + 1\right)\cos x` },
        ],
        answer: t`2x\sin x + \left(x^{2} + 1\right)\cos x`,
        check: { operation: "derivative", expression: "(x^2+1) sin(x)", expected: "2x sin(x) + (x^2+1) cos(x)" },
      },
      {
        title: "Quotient rule",
        problem: t`\frac{d}{dx}\,\frac{3x - 1}{x^{2} + 1}`,
        steps: [
          { text: "Top f = 3x − 1, so f′ = 3. Bottom g = x² + 1, so g′ = 2x.", math: t`\frac{3\left(x^{2} + 1\right) - (3x - 1)(2x)}{\left(x^{2} + 1\right)^{2}}` },
          { text: "Expand the numerator: 3x² + 3 − 6x² + 2x = −3x² + 2x + 3." },
        ],
        answer: t`\frac{-3x^{2} + 2x + 3}{\left(x^{2} + 1\right)^{2}}`,
        check: { operation: "derivative", expression: "(3x-1)/(x^2+1)", expected: "(-3x^2 + 2x + 3)/(x^2+1)^2" },
      },
      {
        title: "Chain rule",
        problem: t`\frac{d}{dx}\left(2x^{2} - 5\right)^{4}`,
        steps: [
          { text: "The outermost operation is raising to the 4th power. The inner function is u = 2x² − 5, with u′ = 4x." },
          { text: "Power rule on the outside, times the derivative of the inside.", math: t`4\left(2x^{2} - 5\right)^{3}\cdot 4x` },
        ],
        answer: t`16x\left(2x^{2} - 5\right)^{3}`,
        check: { operation: "derivative", expression: "(2x^2 - 5)^4", expected: "16x (2x^2-5)^3" },
      },
      {
        title: "Product rule and chain rule together",
        problem: t`\frac{d}{dx}\Big[e^{2x}\cos(3x)\Big]`,
        steps: [
          { text: "Product rule first. Each factor then needs the chain rule: (e^(2x))′ = 2e^(2x) and (cos 3x)′ = −3 sin 3x.", math: t`2e^{2x}\cos(3x) + e^{2x}\cdot\big(-3\sin(3x)\big)` },
          { text: "Factor out e^(2x)." },
        ],
        answer: t`e^{2x}\big(2\cos(3x) - 3\sin(3x)\big)`,
        check: { operation: "derivative", expression: "e^(2x) cos(3x)", expected: "e^(2x)(2cos(3x) - 3sin(3x))" },
      },
      {
        title: "Logarithmic differentiation",
        problem: t`\frac{d}{dx}\,x^{\sin x}`,
        steps: [
          { text: "The variable is in both the base and the exponent, so take logs: if y = x^(sin x), then ln y = sin x · ln x." },
          { text: "Differentiate both sides (product rule on the right):", math: t`\frac{y'}{y} = \cos x\,\ln x + \frac{\sin x}{x}` },
          { text: "Multiply both sides by y = x^(sin x)." },
        ],
        answer: t`x^{\sin x}\left(\cos x\,\ln x + \frac{\sin x}{x}\right)`,
        check: { operation: "derivative", expression: "x^(sin(x))", expected: "x^(sin(x)) (cos(x) ln(x) + sin(x)/x)" },
      },
      {
        title: "Second derivative",
        problem: t`\frac{d^{2}}{dx^{2}}\left(x^{4} - 3x^{2} + \ln x\right)`,
        steps: [
          { text: "First derivative:", math: t`f'(x) = 4x^{3} - 6x + \frac{1}{x}` },
          { text: "Differentiate again. Rewrite 1/x as x^(−1), whose derivative is −x^(−2).", math: t`f''(x) = 12x^{2} - 6 - \frac{1}{x^{2}}` },
        ],
        answer: t`12x^{2} - 6 - \frac{1}{x^{2}}`,
        check: { operation: "derivative", expression: "x^4 - 3x^2 + ln(x)", expected: "12x^2 - 6 - 1/x^2", order: 2 },
      },
    ],
    faqs: [
      {
        q: "What is the easiest way to find the derivative of a function?",
        a: "Rewrite the function using powers, identify its outermost operation, and apply the matching rule: power, product, quotient or chain. Repeat for the inner pieces, then simplify. With practice, most derivatives take only a few lines.",
      },
      {
        q: "Do I need to use the limit definition every time?",
        a: "No. The limit definition explains what a derivative is and is often required on a test when the question says “from first principles” or “using the definition”. Otherwise, use the differentiation rules, which are derived from the definition and give the same answers faster.",
      },
      {
        q: "Is f′(x) the same as dy/dx?",
        a: "Yes. If y = f(x), then f′(x) and dy/dx are two notations for the same derivative. Leibniz's dy/dx is convenient for the chain rule and related rates; f′(x) is shorter when you need to evaluate at a point, as in f′(2).",
      },
      {
        q: "How do I know when to use the chain rule?",
        a: "Use the chain rule whenever a function is applied to something other than plain x: sin(3x), e^(x²), (x² + 1)⁵ or ln(cos x). If you'd write parentheses with more than just x inside, you almost certainly need it.",
      },
      {
        q: "Can a function fail to have a derivative?",
        a: "Yes, at specific points. |x| has a sharp corner at x = 0, the cube root of x has a vertical tangent at 0, and any function with a jump or hole has no derivative there. Everywhere else, these functions can still be differentiated normally.",
      },
    ],
    calculator: { href: "/derivative-calculator", label: "Check your answers with the Derivative Calculator" },
  },
  {
    slug: "how-to-find-critical-points-and-classify-them",
    titleClass: "text-blog-critical",
    image: { src: "/images/blog-critical-points.webp", alt: "A curve with a flat horizontal tangent at a hilltop, at a valley and at a level shelf, marking three critical points", width: 1536, height: 1024, caption: "All three marked points have f′(x) = 0: a local maximum, a local minimum, and a flat point that is neither, because the curve keeps rising through it." },
    published: "2026-11-15",
    title: "How to Find Critical Points and Classify Them (First and Second Derivative Test)",
    metaTitle: "How to Find Critical Points: First & Second Derivative Test",
    description:
      "Find critical points step by step and classify each as a local max, local min or neither with the first and second derivative tests. Worked examples included.",
    intro:
      "Critical points are where a function can turn around: the tops of hills, the bottoms of valleys, and a few places that only look like turning points. This guide shows how to find every critical point of a function, then how to decide what each one is with the first derivative test and the second derivative test. Six fully worked examples follow, including the cases where the second derivative test fails.",
    sections: [
      {
        id: "what-is-a-critical-point",
        heading: "What is a critical point?",
        blocks: [
          {
            type: "p",
            text: "A critical point of a function f is a number c in the domain of f where the derivative is either zero or does not exist:",
          },
          { type: "math", latex: t`f'(c) = 0 \qquad \text{or} \qquad f'(c) \text{ does not exist}, \qquad c \in \operatorname{dom} f` },
          {
            type: "p",
            text: "Where f′(c) = 0, the tangent line is horizontal. Where f′(c) does not exist, the graph has a sharp corner, a cusp or a vertical tangent. Both kinds matter, because a function can reach a maximum or minimum at either.",
          },
          {
            type: "p",
            text: "The reason critical points are so useful is Fermat's theorem: if f has a local maximum or local minimum at an interior point c, then c is a critical point. So to find all the peaks and valleys of a graph, you only need to look at the critical points. The reverse is not true, though. A critical point can be neither a maximum nor a minimum, which is why every critical point has to be classified.",
          },
        ],
      },
      {
        id: "how-to-find",
        heading: "How to find critical points, step by step",
        blocks: [
          { type: "p", text: "This four-step process finds every critical point of a function of one variable:" },
          {
            type: "list",
            items: [
              "Step 1: Find the domain of f. Note any values excluded by division by zero, square roots of negatives or logarithms of non-positive numbers.",
              "Step 2: Find f′(x) and simplify it into a single fraction, factored as far as possible.",
              "Step 3: Solve f′(x) = 0. For a fraction, this means setting the numerator equal to zero.",
              "Step 4: Find where f′(x) is undefined, usually where its denominator is zero. Keep only the values that are in the domain of f.",
            ],
          },
          {
            type: "p",
            text: "Every value from Steps 3 and 4 that lies in the domain of f is a critical point. To report the point on the graph, also compute f(c), so the critical point at x = c is the point (c, f(c)).",
          },
          {
            type: "p",
            text: "Step 2 does most of the work. Factoring f′ completely makes Step 3 easy and also tells you the sign of f′ on each interval, which you will need for the first derivative test. If you need a refresher on differentiating, see",
            link: { href: "/blog/how-to-find-the-derivative-of-a-function", label: "how to find the derivative of a function" },
          },
        ],
      },
      {
        id: "fraction",
        heading: "How to find the critical points of a fraction",
        blocks: [
          {
            type: "p",
            text: "When f is a fraction (a rational function), use the quotient rule and write f′ as a single fraction N(x)/D(x). Then:",
          },
          {
            type: "list",
            items: [
              "f′(x) = 0 where the numerator N(x) = 0 (and the denominator is not zero).",
              "f′(x) is undefined where the denominator D(x) = 0. Such a point is a critical point only if f itself is defined there.",
              "Usually D(x) = 0 is exactly where f is undefined too (a vertical asymptote or a hole), so it is not a critical point, but it still splits the number line in your sign chart.",
            ],
          },
          { type: "p", text: "For example, for f(x) = x²/(x − 1):" },
          { type: "math", latex: t`f'(x) = \frac{2x(x - 1) - x^{2}}{(x - 1)^{2}} = \frac{x(x - 2)}{(x - 1)^{2}}` },
          {
            type: "p",
            text: "The numerator is zero at x = 0 and x = 2, so those are the critical points. The denominator is zero at x = 1, but f(1) is undefined, so x = 1 is not a critical point. It is a vertical asymptote, and the sign of f′ is checked separately on each side of it.",
          },
        ],
      },
      {
        id: "first-derivative-test",
        heading: "Classifying critical points with the first derivative test",
        blocks: [
          {
            type: "p",
            text: "The first derivative test looks at the sign of f′ just to the left and just to the right of a critical point c. Since f′ > 0 means f is increasing and f′ < 0 means f is decreasing, a change of sign tells you the graph turned around:",
          },
          {
            type: "table",
            caption: "The first derivative test at a critical point c",
            headers: ["Sign of f′ left of c", "Sign of f′ right of c", "c is a"],
            rows: [
              [t`+`, t`-`, t`\text{local maximum}`],
              [t`-`, t`+`, t`\text{local minimum}`],
              [t`+`, t`+`, t`\text{neither (still increasing)}`],
              [t`-`, t`-`, t`\text{neither (still decreasing)}`],
            ],
          },
          {
            type: "p",
            text: "The easiest way to apply it is a sign chart. Mark every critical point, and every point where f itself is undefined, on a number line. These split the line into intervals. In each interval, pick any test value and substitute it into the factored f′; only the sign matters, not the size. Then read off the pattern of signs around each critical point.",
          },
          {
            type: "p",
            text: "The first derivative test always gives an answer, and it works at points where f′ does not exist, such as corners and cusps. That makes it the more reliable of the two tests.",
          },
        ],
      },
      {
        id: "second-derivative-test",
        heading: "Classifying critical points with the second derivative test",
        blocks: [
          {
            type: "p",
            text: "The second derivative test uses concavity instead of a sign chart. If the graph is concave up (shaped like a cup) at a point with a horizontal tangent, that point must be the bottom of a valley; if it is concave down (shaped like a cap), it must be the top of a hill. For a critical point c with f′(c) = 0:",
          },
          {
            type: "table",
            caption: "The second derivative test at a point where f′(c) = 0",
            headers: ["Value of f″(c)", "Shape of the graph", "c is a"],
            rows: [
              [t`f''(c) > 0`, t`\text{concave up}`, t`\text{local minimum}`],
              [t`f''(c) < 0`, t`\text{concave down}`, t`\text{local maximum}`],
              [t`f''(c) = 0`, t`\text{unknown}`, t`\text{inconclusive: use the first derivative test}`],
            ],
          },
          {
            type: "p",
            text: "To apply it, find f″(x), substitute each critical point and look only at the sign of the result. It is usually faster than a sign chart, especially when there are many critical points or when f′ is hard to factor.",
          },
          {
            type: "p",
            text: "The test has two limits. It only applies where f′(c) = 0, so it cannot classify a corner or cusp where f′ does not exist. And when f″(c) = 0, it says nothing at all: x⁴, −x⁴ and x³ all have f′(0) = f″(0) = 0, yet x = 0 is a minimum, a maximum and neither, respectively.",
          },
          {
            type: "p",
            text: "Where f″ changes sign, the graph switches between concave up and concave down. Those points are inflection points; see",
            link: { href: "/blog/how-to-identify-inflection-points-using-the-second-derivative", label: "How to Identify Inflection Points Using the Second Derivative" },
          },
        ],
      },
      {
        id: "which-test",
        heading: "First or second derivative test: which should you use?",
        blocks: [
          {
            type: "table",
            caption: "Comparing the first and second derivative tests",
            headers: ["", "First derivative test", "Second derivative test"],
            rows: [
              [t`\text{What you need}`, t`\text{the sign of } f' \text{ near } c`, t`\text{the value of } f''(c)`],
              [t`\text{Works where } f' \text{ is undefined}`, t`\text{yes}`, t`\text{no}`],
              [t`\text{Can be inconclusive}`, t`\text{never}`, t`\text{when } f''(c) = 0`],
              [t`\text{Best when}`, t`f' \text{ factors easily}`, t`f'' \text{ is easy to compute}`],
            ],
          },
          {
            type: "p",
            text: "A good habit: try the second derivative test first, because it is quick. If f″(c) = 0 or f′(c) does not exist, switch to the first derivative test for that point. The critical points calculator follows exactly this rule.",
          },
          {
            type: "p",
            text: "Functions of two variables add a third possibility, the saddle point, where the surface curves up in one direction and down in another. To see what f_x, f_y and the second partials mean on a surface, read",
            link: { href: "/blog/what-partial-derivatives-mean-geometrically", label: "What Partial Derivatives Mean Geometrically" },
          },
        ],
      },
      {
        id: "absolute-extrema",
        heading: "Critical points on a closed interval (absolute extrema)",
        blocks: [
          {
            type: "p",
            text: "The two tests find local maxima and minima. To find the absolute maximum and minimum of a continuous function on a closed interval [a, b], use the closed interval method instead. No classification is needed:",
          },
          {
            type: "list",
            items: [
              "Step 1: Find the critical points of f that lie inside (a, b).",
              "Step 2: Evaluate f at each of those critical points and at both endpoints a and b.",
              "Step 3: The largest value is the absolute maximum, and the smallest is the absolute minimum.",
            ],
          },
          {
            type: "p",
            text: "For example, take f(x) = x³ − 3x on [0, 3]. Here f′(x) = 3x² − 3 = 3(x − 1)(x + 1), and only x = 1 lies in the interval. Comparing f(0) = 0, f(1) = −2 and f(3) = 18, the absolute minimum is −2 at x = 1 and the absolute maximum is 18 at the endpoint x = 3. Note that the maximum is at an endpoint, not a critical point.",
          },
          {
            type: "p",
            text: "On an unbounded interval such as (−∞, ∞) there are no endpoints to check. Instead, compare the critical values with the function's behaviour as x → ±∞, which you find with limits at infinity. See",
            link: { href: "/blog/how-to-find-limits-at-infinity-and-horizontal-asymptotes", label: "How to Find Limits at Infinity and Horizontal Asymptotes" },
          },
          {
            type: "p",
            text: "Absolute extrema are the heart of word problems that ask for the largest area, the least cost or the shortest distance. For the full method and seven examples, read",
            link: { href: "/blog/how-to-solve-optimization-problems-in-calculus", label: "How to Solve Optimization Problems in Calculus" },
          },
        ],
      },
      {
        id: "mistakes",
        heading: "Common mistakes to avoid",
        blocks: [
          {
            type: "list",
            items: [
              "Forgetting points where f′ is undefined. Always check the denominator of f′ as well as the numerator.",
              "Including values outside the domain. For f(x) = 1/x, f′ is undefined at 0, but 0 is not in the domain, so it is not a critical point.",
              "Reading f″(c) = 0 as “neither”. It means the second derivative test failed, not that there is no extremum.",
              "Dividing both sides of f′(x) = 0 by a factor containing x. In 4x³ − 12x² = 0, dividing by x² loses the critical point x = 0. Factor instead.",
              "Substituting into f instead of f′ (or f″) when testing signs. The sign chart uses f′; the second derivative test uses f″.",
              "Reporting only the x-value when the question asks for the point. A critical point on the graph is (c, f(c)).",
            ],
          },
        ],
      },
    ],
    examples: [
      {
        title: "A cubic, classified with the second derivative test",
        problem: t`f(x) = 2x^{3} - 9x^{2} + 12x - 4`,
        steps: [
          { text: "The domain is all real numbers. Differentiate and factor:", math: t`f'(x) = 6x^{2} - 18x + 12 = 6(x - 1)(x - 2)` },
          { text: "f′ is never undefined, so the critical points are x = 1 and x = 2. Find the second derivative and substitute:", math: t`f''(x) = 12x - 18 \quad\Rightarrow\quad f''(1) = -6 < 0,\qquad f''(2) = 6 > 0` },
          { text: "Function values: f(1) = 2 − 9 + 12 − 4 = 1 and f(2) = 16 − 36 + 24 − 4 = 0." },
        ],
        answer: t`(1,\ 1)\ \text{local max},\qquad (2,\ 0)\ \text{local min}`,
        check: { operation: "critical-points", expression: "2x^3 - 9x^2 + 12x - 4", expected: "1, 2" },
      },
      {
        title: "When the second derivative test is inconclusive",
        problem: t`f(x) = x^{4} - 4x^{3}`,
        steps: [
          { text: "Differentiate and factor completely. Do not divide by x²:", math: t`f'(x) = 4x^{3} - 12x^{2} = 4x^{2}(x - 3)` },
          { text: "The critical points are x = 0 and x = 3. Try the second derivative test:", math: t`f''(x) = 12x^{2} - 24x \quad\Rightarrow\quad f''(0) = 0,\qquad f''(3) = 36 > 0` },
          { text: "So x = 3 is a local minimum, with f(3) = 81 − 108 = −27. At x = 0 the test is inconclusive, so use the first derivative test: 4x² ≥ 0 and x − 3 < 0 near 0, so f′ is negative on both sides." },
        ],
        answer: t`(3,\ -27)\ \text{local min},\qquad x = 0\ \text{neither (}f\text{ keeps decreasing)}`,
        check: { operation: "critical-points", expression: "x^4 - 4x^3", expected: "0, 3" },
      },
      {
        title: "A rational function, classified with a sign chart",
        problem: t`f(x) = \frac{x}{x^{2} + 1}`,
        steps: [
          { text: "The denominator is never zero, so the domain is all real numbers. Quotient rule:", math: t`f'(x) = \frac{(x^{2} + 1) - x\cdot 2x}{(x^{2} + 1)^{2}} = \frac{(1 - x)(1 + x)}{(x^{2} + 1)^{2}}` },
          { text: "f′ = 0 at x = ±1 and is never undefined. The denominator is always positive, so the sign of f′ is the sign of (1 − x)(1 + x): negative on (−∞, −1), positive on (−1, 1), negative on (1, ∞)." },
          { text: "f′ goes − to + at x = −1 and + to − at x = 1. Function values: f(−1) = −1/2 and f(1) = 1/2." },
        ],
        answer: t`\left(-1,\ -\tfrac{1}{2}\right)\ \text{local min},\qquad \left(1,\ \tfrac{1}{2}\right)\ \text{local max}`,
        check: { operation: "critical-points", expression: "x/(x^2+1)", expected: "-1, 1" },
      },
      {
        title: "A fraction with a vertical asymptote",
        problem: t`f(x) = \frac{x^{2}}{x - 1}`,
        steps: [
          { text: "Quotient rule, then factor:", math: t`f'(x) = \frac{x^{2} - 2x}{(x - 1)^{2}} = \frac{x(x - 2)}{(x - 1)^{2}}` },
          { text: "Numerator = 0 at x = 0 and x = 2. Denominator = 0 at x = 1, but f is undefined there, so x = 1 is not a critical point." },
          { text: "Second derivative test:", math: t`f''(x) = \frac{2}{(x - 1)^{3}},\quad f''(0) = -2 < 0,\quad f''(2) = 2 > 0` },
          { text: "So x = 0 is a local maximum with f(0) = 0, and x = 2 is a local minimum with f(2) = 4. The local maximum value is lower than the local minimum value, which is possible because the graph breaks at the asymptote x = 1." },
        ],
        answer: t`x = 0 \text{ (local max)},\quad x = 2 \text{ (local min)}`,
        check: { operation: "critical-points", expression: "x^2/(x - 1)", expected: "0, 2" },
      },
      {
        title: "Critical points where f′ does not exist",
        problem: t`f(x) = \left|x^{2} - 4\right|`,
        steps: [
          { text: "The domain is all real numbers. Away from x = ±2, where x² − 4 changes sign, the absolute value can be removed piece by piece:", math: t`f'(x) = \begin{cases} 2x, & |x| > 2 \\ -2x, & |x| < 2 \end{cases}` },
          { text: "f′(x) = 0 only at x = 0 (from −2x = 0). At x = ±2 the graph has sharp corners, where the left and right slopes differ (−4 and 4 at x = 2), so f′ does not exist. All three are in the domain, so all three are critical points." },
          { text: "The second derivative test cannot be used at the corners, so use a sign chart: f′ is − on (−∞, −2), + on (−2, 0), − on (0, 2) and + on (2, ∞). Function values: f(±2) = 0 and f(0) = 4." },
        ],
        answer: t`(-2,\ 0)\ \text{and}\ (2,\ 0)\ \text{local min (corners)},\qquad (0,\ 4)\ \text{local max}`,
        check: { operation: "critical-points", expression: "abs(x^2 - 4)", expected: "-2, 0, 2" },
      },
      {
        title: "An exponential function",
        problem: t`f(x) = x^{2}e^{-x}`,
        steps: [
          { text: "Product rule, then factor out the common terms:", math: t`f'(x) = 2xe^{-x} - x^{2}e^{-x} = xe^{-x}(2 - x)` },
          { text: "Since e^(−x) is never zero, f′ = 0 only at x = 0 and x = 2. Differentiate again and simplify:", math: t`f''(x) = e^{-x}\left(x^{2} - 4x + 2\right) \quad\Rightarrow\quad f''(0) = 2 > 0,\qquad f''(2) = -\frac{2}{e^{2}} < 0` },
          { text: "Function values: f(0) = 0 and f(2) = 4/e² ≈ 0.541." },
        ],
        answer: t`(0,\ 0)\ \text{local min},\qquad \left(2,\ \tfrac{4}{e^{2}}\right)\ \text{local max}`,
        check: { operation: "critical-points", expression: "x^2 e^(-x)", expected: "0, 2" },
      },
      {
        title: "A logarithmic function with a restricted domain",
        problem: t`f(x) = \frac{\ln x}{x}`,
        steps: [
          { text: "The domain is x > 0. Quotient rule:", math: t`f'(x) = \frac{\frac{1}{x}\cdot x - \ln x}{x^{2}} = \frac{1 - \ln x}{x^{2}}` },
          { text: "The denominator is zero only at x = 0, which is outside the domain, so it is not a critical point. The numerator is zero when ln x = 1, that is x = e." },
          { text: "For 0 < x < e, ln x < 1 so f′ > 0; for x > e, f′ < 0. f′ goes + to −, and f(e) = 1/e." },
        ],
        answer: t`\left(e,\ \tfrac{1}{e}\right)\ \text{local max (also the absolute max)}`,
        check: { operation: "critical-points", expression: "ln(x)/x", expected: "e" },
      },
    ],
    faqs: [
      {
        q: "What is the difference between a critical point and a stationary point?",
        a: "A stationary point is a point where f′(x) = 0. A critical point includes those and also the points where f′ does not exist but f is defined, such as the corner of |x| at x = 0. Every stationary point is a critical point, but not the other way round.",
      },
      {
        q: "Is every critical point a maximum or a minimum?",
        a: "No. A critical point can be neither. For f(x) = x³, f′(0) = 0, but f′ is positive on both sides of 0, so the graph keeps rising. Points like this are often inflection points with a horizontal tangent.",
      },
      {
        q: "What does it mean if the second derivative is zero at a critical point?",
        a: "The second derivative test is inconclusive. The point could be a minimum (x⁴ at 0), a maximum (−x⁴ at 0) or neither (x³ at 0). Use the first derivative test to decide.",
      },
      {
        q: "Can a function have no critical points?",
        a: "Yes. f(x) = eˣ and f(x) = x³ + x have derivatives that are always positive, so they are never zero and never undefined. Such functions are always increasing and have no local maxima or minima.",
      },
      {
        q: "How do you find the critical points of a fraction?",
        a: "Write f′ as a single fraction with the quotient rule. Critical points are where the numerator is zero, plus any points where the denominator is zero but f itself is still defined. Where f is undefined (an asymptote), there is no critical point.",
      },
      {
        q: "Are endpoints of an interval critical points?",
        a: "No. Critical points are interior points where f′ is zero or undefined. Endpoints are checked separately when you look for absolute extrema on a closed interval, and the absolute maximum or minimum often occurs there.",
      },
    ],
    calculator: { href: "/critical-points-calculator", label: "Find and classify critical points with the Critical Points Calculator" },
  },
  {
    slug: "squeeze-theorem-explained-with-examples",
    titleClass: "text-blog-squeeze",
    image: { src: "/images/blog-squeeze-theorem.webp", alt: "An oscillating curve trapped between an upper and a lower curve that meet at a single point, illustrating the squeeze theorem", width: 1536, height: 1024, caption: "The wavy function is trapped between two bounds that meet at one point, so as x approaches that point it is squeezed to the same limit." },
    published: "2026-11-16",
    title: "Squeeze Theorem Explained With Examples (Sandwich Theorem)",
    metaTitle: "Squeeze Theorem Explained With Examples (Step by Step)",
    description:
      "Learn what the squeeze theorem says, when to use it and how to find the bounding functions, with seven worked examples including x² sin(1/x) and sin(x)/x.",
    intro:
      "Some limits cannot be found by substitution, factoring or L'Hôpital's rule, usually because a factor such as sin(1/x) keeps oscillating forever. The squeeze theorem handles these by trapping the function between two simpler functions that share the same limit. This guide explains the theorem, gives a step-by-step method for finding the bounds, and works through seven examples.",
    sections: [
      {
        id: "statement",
        heading: "What the squeeze theorem says",
        blocks: [
          {
            type: "p",
            text: "Suppose three functions g, f and h satisfy g(x) ≤ f(x) ≤ h(x) for every x near a (except possibly at a itself). If g and h have the same limit L at a, then f is forced to have that limit too:",
          },
          { type: "math", latex: t`g(x) \le f(x) \le h(x) \ \text{ near } a \quad\text{and}\quad \lim_{x \to a} g(x) = \lim_{x \to a} h(x) = L \quad\Longrightarrow\quad \lim_{x \to a} f(x) = L` },
          {
            type: "p",
            text: "The idea is simple: f is sandwiched between g and h. As x approaches a, the lower function g and the upper function h both close in on L, so f, which is always between them, has nowhere else to go. That is why the result is also called the sandwich theorem or the pinching theorem.",
          },
          {
            type: "p",
            text: "The theorem works the same way for one-sided limits (x → a⁺ or x → a⁻) and for limits at infinity (x → ∞ or x → −∞). In each case the inequality only needs to hold on the side, or far enough out, that the limit looks at. For the usual algebraic methods at infinity, see",
            link: { href: "/blog/how-to-find-limits-at-infinity-and-horizontal-asymptotes", label: "How to Find Limits at Infinity and Horizontal Asymptotes" },
          },
        ],
      },
      {
        id: "when-to-use",
        heading: "When should you use the squeeze theorem?",
        blocks: [
          { type: "p", text: "Reach for the squeeze theorem when the usual methods fail and the expression contains a factor that is bounded but has no limit. Typical signs:" },
          {
            type: "list",
            items: [
              "A sine or cosine of something that blows up, such as sin(1/x) as x → 0 or cos(x) as x → ∞. These oscillate between −1 and 1 forever, so they have no limit.",
              "That bounded factor is multiplied by something that goes to 0, such as x², √x or e^(−x).",
              "Substitution gives an undefined expression, and L'Hôpital's rule does not apply or makes things worse.",
            ],
          },
          {
            type: "p",
            text: "The product rule for limits, lim(f·g) = lim f · lim g, cannot be used here, because one of the two limits does not exist. The squeeze theorem gets around that by never needing the limit of the oscillating factor, only its bounds.",
          },
          {
            type: "p",
            text: "If the limit is a 0/0 or ∞/∞ fraction of smooth functions with no oscillating factor, L'Hôpital's rule is usually faster. Learn when it applies in",
            link: { href: "/blog/lhopitals-rule-explained-with-examples", label: "L'Hôpital's Rule Explained With Examples" },
          },
        ],
      },
      {
        id: "method",
        heading: "How to use the squeeze theorem, step by step",
        blocks: [
          {
            type: "list",
            items: [
              "Step 1: Find the bounded part. Write down an inequality you already know, most often −1 ≤ sin(anything) ≤ 1 or −1 ≤ cos(anything) ≤ 1.",
              "Step 2: Build up to f(x). Multiply, divide or add to every part of the inequality until the middle is exactly f(x). Multiplying by a positive quantity keeps the inequality signs; multiplying by a negative one flips them.",
              "Step 3: Find the limits of the two outer functions. They should be easy limits, found by substitution.",
              "Step 4: Check that the two outer limits are equal. If they are, f has that same limit. If they differ, the bounds are too loose and the theorem says nothing.",
            ],
          },
          {
            type: "p",
            text: "Step 2 is where care is needed. In x² sin(1/x), the factor x² is never negative, so multiplying −1 ≤ sin(1/x) ≤ 1 by x² is safe. In x sin(1/x), x can be negative, so use absolute values instead (see the next section).",
          },
        ],
      },
      {
        id: "absolute-value",
        heading: "The absolute value shortcut",
        blocks: [
          { type: "p", text: "When the limit you expect is 0, there is a quicker form of the theorem that avoids sign problems:" },
          { type: "math", latex: t`\lim_{x \to a} |f(x)| = 0 \quad\Longrightarrow\quad \lim_{x \to a} f(x) = 0` },
          {
            type: "p",
            text: "This follows from the squeeze theorem, because −|f(x)| ≤ f(x) ≤ |f(x)| and both outer functions go to 0. In practice it means you can bound |f(x)| instead of f(x). For example, |x sin(1/x)| = |x|·|sin(1/x)| ≤ |x|, and |x| → 0, so x sin(1/x) → 0 as x → 0, whether x is positive or negative.",
          },
        ],
      },
      {
        id: "sin-x-over-x",
        heading: "The most famous squeeze: sin(x)/x as x → 0",
        blocks: [
          {
            type: "p",
            text: "The limit of sin(x)/x as x → 0 is the reason the derivative of sin x is cos x, and it is usually proved with the squeeze theorem. Comparing the areas of two triangles and a circular sector in the unit circle gives, for small x ≠ 0:",
          },
          { type: "math", latex: t`\cos x \le \frac{\sin x}{x} \le 1` },
          {
            type: "p",
            text: "As x → 0, cos x → 1 and the constant 1 stays at 1. Both bounds have the same limit, so the squeeze theorem gives the result:",
          },
          { type: "math", latex: t`\lim_{x \to 0} \frac{\sin x}{x} = 1` },
          {
            type: "p",
            text: "Note that x must be in radians. In degrees, the same limit equals π/180.",
          },
          {
            type: "p",
            text: "This limit, used inside the limit definition of the derivative, is what gives d/dx[sin x] = cos x. To see how the definition turns into the everyday differentiation rules, read",
            link: { href: "/blog/how-to-find-the-derivative-of-a-function", label: "How to Find the Derivative of a Function" },
          },
        ],
      },
      {
        id: "mistakes",
        heading: "Common mistakes to avoid",
        blocks: [
          {
            type: "list",
            items: [
              "Using bounds with different limits. From −x² − 1 ≤ f(x) ≤ x² + 1 near 0, the limits are −1 and 1, which tells you nothing about f.",
              "Forgetting to flip the inequalities when multiplying by a negative number. Multiplying −1 ≤ sin(1/x) ≤ 1 by x is only safe for x > 0; use |x| or the absolute value shortcut instead.",
              "Writing lim sin(1/x) = 0 or treating lim x sin(1/x) as (lim x)(lim sin(1/x)). The limit of sin(1/x) as x → 0 does not exist, so the product rule for limits cannot be used.",
              "Checking the inequality only at the point. It must hold for all x near a, not just at x = a, where f may not even be defined.",
              "Squeezing when it isn't needed. If substitution, factoring or L'Hôpital's rule works, use it; the squeeze theorem is for the cases they cannot handle.",
            ],
          },
        ],
      },
    ],
    examples: [
      {
        title: "The classic: x² sin(1/x)",
        problem: t`\lim_{x \to 0} x^{2}\sin\!\left(\frac{1}{x}\right)`,
        steps: [
          { text: "sin(1/x) has no limit at 0, but it is always between −1 and 1:", math: t`-1 \le \sin\!\left(\frac{1}{x}\right) \le 1` },
          { text: "Multiply every part by x², which is never negative, so the inequalities keep their direction:", math: t`-x^{2} \le x^{2}\sin\!\left(\frac{1}{x}\right) \le x^{2}` },
          { text: "Both −x² and x² approach 0 as x → 0, so the middle function does too." },
        ],
        answer: t`0`,
        check: { operation: "limit", expression: "x^2 sin(1/x)", point: "0", expected: "0" },
      },
      {
        title: "Using absolute values: x sin(1/x)",
        problem: t`\lim_{x \to 0} x\sin\!\left(\frac{1}{x}\right)`,
        steps: [
          { text: "x can be negative, so multiplying by x could flip the signs. Bound the absolute value instead:", math: t`\left|x\sin\!\left(\frac{1}{x}\right)\right| = |x|\left|\sin\!\left(\frac{1}{x}\right)\right| \le |x|` },
          { text: "So −|x| ≤ x sin(1/x) ≤ |x|, and |x| → 0 as x → 0." },
        ],
        answer: t`0`,
        check: { operation: "limit", expression: "x sin(1/x)", point: "0", expected: "0" },
      },
      {
        title: "A one-sided limit",
        problem: t`\lim_{x \to 0^{+}} \sqrt{x}\,e^{\sin(\pi/x)}`,
        steps: [
          { text: "Since −1 ≤ sin(π/x) ≤ 1 and eᵗ is increasing, the exponential factor is bounded:", math: t`e^{-1} \le e^{\sin(\pi/x)} \le e` },
          { text: "For x > 0, √x is positive. Multiply through:", math: t`\frac{\sqrt{x}}{e} \le \sqrt{x}\,e^{\sin(\pi/x)} \le e\sqrt{x}` },
          { text: "Both bounds approach 0 as x → 0⁺. The limit is one-sided because √x is only defined for x ≥ 0." },
        ],
        answer: t`0`,
        check: { operation: "limit", expression: "sqrt(x) e^(sin(pi/x))", point: "0", side: "right", expected: "0" },
      },
      {
        title: "A limit at infinity: sin(x)/x",
        problem: t`\lim_{x \to \infty} \frac{\sin x}{x}`,
        steps: [
          { text: "For x > 0, divide −1 ≤ sin x ≤ 1 by x:", math: t`-\frac{1}{x} \le \frac{\sin x}{x} \le \frac{1}{x}` },
          { text: "Both −1/x and 1/x approach 0 as x → ∞. Compare this with x → 0, where the same expression has limit 1." },
        ],
        answer: t`0`,
        check: { operation: "limit", expression: "sin(x)/x", point: "inf", expected: "0" },
      },
      {
        title: "Bounds that are not symmetric",
        problem: t`\lim_{x \to \infty} \frac{2 + \cos x}{x^{2}}`,
        steps: [
          { text: "Since −1 ≤ cos x ≤ 1, the numerator is between 1 and 3:", math: t`1 \le 2 + \cos x \le 3` },
          { text: "Divide by x², which is positive:", math: t`\frac{1}{x^{2}} \le \frac{2 + \cos x}{x^{2}} \le \frac{3}{x^{2}}` },
          { text: "Both bounds approach 0 as x → ∞. The bounds do not need to be mirror images; they only need the same limit." },
        ],
        answer: t`0`,
        check: { operation: "limit", expression: "(2 + cos(x))/x^2", point: "inf", expected: "0" },
      },
      {
        title: "A squeeze to a nonzero limit",
        problem: t`\lim_{x \to \infty} \frac{x + \sin x}{x}`,
        steps: [
          { text: "Split the fraction:", math: t`\frac{x + \sin x}{x} = 1 + \frac{\sin x}{x}` },
          { text: "For x > 0, −1/x ≤ sin(x)/x ≤ 1/x. Add 1 to every part:", math: t`1 - \frac{1}{x} \le \frac{x + \sin x}{x} \le 1 + \frac{1}{x}` },
          { text: "Both bounds approach 1. L'Hôpital's rule would fail here: it gives (1 + cos x)/1, which has no limit." },
        ],
        answer: t`1`,
        check: { operation: "limit", expression: "(x + sin(x))/x", point: "inf", expected: "1" },
      },
      {
        title: "The fundamental trig limit",
        problem: t`\lim_{x \to 0} \frac{\sin x}{x}`,
        steps: [
          { text: "From the unit-circle area argument, for small x ≠ 0:", math: t`\cos x \le \frac{\sin x}{x} \le 1` },
          { text: "As x → 0, cos x → cos 0 = 1, and the upper bound is the constant 1. Both bounds approach 1." },
        ],
        answer: t`1`,
        check: { operation: "limit", expression: "sin(x)/x", point: "0", expected: "1" },
      },
    ],
    faqs: [
      {
        q: "Is the squeeze theorem the same as the sandwich theorem?",
        a: "Yes. Squeeze theorem, sandwich theorem and pinching theorem are three names for the same result. Some books also call it the sandwich rule or the two policemen theorem.",
      },
      {
        q: "How do I find the bounding functions?",
        a: "Start from a bound you already know, usually −1 ≤ sin(…) ≤ 1 or −1 ≤ cos(…) ≤ 1, then multiply, divide or add to every part until the middle matches your function. Keep track of signs: multiplying by a negative number flips the inequalities.",
      },
      {
        q: "Does the squeeze theorem work for limits at infinity?",
        a: "Yes. The inequality g(x) ≤ f(x) ≤ h(x) only needs to hold for all large enough x, and if g and h have the same limit as x → ∞, so does f. sin(x)/x → 0 is a standard example.",
      },
      {
        q: "Why can't I just use L'Hôpital's rule?",
        a: "L'Hôpital's rule needs a 0/0 or ∞/∞ form and needs the new limit to exist. For limits like x² sin(1/x) there is no such quotient, and for (x + sin x)/x the derivative quotient (1 + cos x)/1 has no limit, so the rule gives no answer.",
      },
      {
        q: "What if the upper and lower limits are different?",
        a: "Then the squeeze theorem tells you nothing. f might still have a limit, but you need tighter bounds or a different method to find it.",
      },
    ],
    calculator: { href: "/limit-calculator", label: "Check any limit with the Limit Calculator" },
  },
  {
    slug: "lhopitals-rule-explained-with-examples",
    titleClass: "text-blog-lhopital",
    image: { src: "/images/blog-lhopital.webp", alt: "Two curves that both pass through the origin, each with a dashed tangent line showing a different slope there", width: 1536, height: 1024, caption: "Both functions are 0 at the same point, so their ratio there is 0/0. Near that point each curve follows its tangent line, so the ratio approaches the ratio of the slopes, f′/g′." },
    published: "2026-11-17",
    title: "L'Hôpital's Rule Explained With Examples (Step by Step)",
    metaTitle: "L'Hôpital's Rule Explained With Examples (0/0 and ∞/∞)",
    description:
      "Learn when and how to use L'Hôpital's rule for 0/0 and ∞/∞ limits, how to rewrite the other indeterminate forms, and when the rule fails. Eight worked examples.",
    intro:
      "Many limits come out as 0/0 or ∞/∞ when you substitute, which tells you nothing about the actual answer. L'Hôpital's rule resolves these by replacing the fraction with the ratio of the derivatives. This guide shows exactly when the rule applies, how to use it step by step, how to turn the other indeterminate forms into 0/0 or ∞/∞, and the cases where it fails. Eight fully worked examples follow.",
    sections: [
      {
        id: "statement",
        heading: "What L'Hôpital's rule says",
        blocks: [
          {
            type: "p",
            text: "Suppose f and g are differentiable near a (except possibly at a), g′(x) ≠ 0 near a, and the limit of f(x)/g(x) is an indeterminate form 0/0 or ±∞/±∞. Then the limit of the fraction equals the limit of the ratio of derivatives, provided that second limit exists (or is ±∞):",
          },
          { type: "math", latex: t`\lim_{x \to a} \frac{f(x)}{g(x)} = \lim_{x \to a} \frac{f'(x)}{g'(x)}` },
          {
            type: "p",
            text: "The rule also works for one-sided limits and for limits as x → ∞ or x → −∞. The important detail is that you differentiate the numerator and the denominator separately. It is not the quotient rule: you never differentiate the fraction as a whole.",
          },
          {
            type: "p",
            text: "Why it works: near a point where f(a) = g(a) = 0, both functions are close to their tangent lines, so f(x) ≈ f′(a)(x − a) and g(x) ≈ g′(a)(x − a). The factors (x − a) cancel, leaving f′(a)/g′(a).",
          },
        ],
      },
      {
        id: "when-to-use",
        heading: "When can you use L'Hôpital's rule?",
        blocks: [
          { type: "p", text: "Only when direct substitution gives one of these two forms:" },
          { type: "math", latex: t`\frac{0}{0} \qquad\text{or}\qquad \frac{\pm\infty}{\pm\infty}` },
          {
            type: "p",
            text: "Always substitute first. If you get a number, that is the answer and L'Hôpital's rule must not be used. For example, the limit of (x + 1)/(x + 2) as x → 0 is 1/2 by substitution. Applying the rule anyway would give 1/1 = 1, which is wrong.",
          },
          {
            type: "p",
            text: "Forms such as 1/0, 5/∞ or ∞/3 are not indeterminate either. 1/0 means the limit is infinite or does not exist, and 5/∞ means the limit is 0. Neither needs the rule.",
          },
        ],
      },
      {
        id: "method",
        heading: "How to use L'Hôpital's rule, step by step",
        blocks: [
          {
            type: "list",
            items: [
              "Step 1: Substitute the limit point. Confirm the result is exactly 0/0 or ∞/∞. If it is another indeterminate form, rewrite it first (see below).",
              "Step 2: Differentiate the numerator and the denominator separately. Do not use the quotient rule.",
              "Step 3: Take the limit of the new fraction f′(x)/g′(x), simplifying first if you can.",
              "Step 4: If the result is still 0/0 or ∞/∞, apply the rule again. Check the form before every application.",
            ],
          },
          {
            type: "p",
            text: "Simplify between steps whenever possible. Cancelling a common factor or using a known limit such as sin(x)/x → 1 can save one or two rounds of differentiation.",
          },
        ],
      },
      {
        id: "other-forms",
        heading: "Rewriting other indeterminate forms",
        blocks: [
          { type: "p", text: "Five more indeterminate forms can be turned into 0/0 or ∞/∞, after which L'Hôpital's rule applies:" },
          {
            type: "table",
            caption: "How to convert each indeterminate form",
            headers: ["Form", "Typical example", "Rewrite as"],
            rows: [
              [t`0 \cdot \infty`, t`x \ln x \ (x \to 0^{+})`, t`\dfrac{\ln x}{1/x} \ \ (\infty/\infty)`],
              [t`\infty - \infty`, t`\dfrac{1}{x} - \dfrac{1}{e^{x} - 1}`, t`\text{one fraction over a common denominator}`],
              [t`0^{0}`, t`x^{x} \ (x \to 0^{+})`, t`e^{\,x \ln x} \text{, then find } \lim x \ln x`],
              [t`1^{\infty}`, t`\left(1 + \tfrac{3}{x}\right)^{x}`, t`e^{\,x \ln(1 + 3/x)}`],
              [t`\infty^{0}`, t`x^{1/x} \ (x \to \infty)`, t`e^{\,\ln(x)/x}`],
            ],
          },
          {
            type: "p",
            text: "The three power forms all use the same trick: write f(x)^g(x) as e^(g(x) ln f(x)), find the limit L of the exponent, and the answer is e^L. Because eˣ is continuous, the limit can move inside the exponential.",
          },
        ],
      },
      {
        id: "when-it-fails",
        heading: "When L'Hôpital's rule fails",
        blocks: [
          {
            type: "p",
            text: "The rule says that if lim f′/g′ exists, then lim f/g equals it. It says nothing when lim f′/g′ does not exist. Take the limit of (x + sin x)/x as x → ∞. It is ∞/∞, but the rule gives (1 + cos x)/1, which keeps oscillating between 0 and 2 and has no limit. The original limit is still 1, which you can show by splitting the fraction or with the squeeze theorem.",
            link: { href: "/blog/squeeze-theorem-explained-with-examples", label: "See the squeeze theorem with examples" },
          },
          {
            type: "p",
            text: "The rule can also go round in circles. For x/√(x² + 1) as x → ∞, each application flips the fraction to √(x² + 1)/x and back again. Dividing the numerator and denominator by x gives the answer 1 immediately. When derivatives get more complicated instead of simpler, switch methods. The divide-by-the-highest-power method is explained in",
            link: { href: "/blog/how-to-find-limits-at-infinity-and-horizontal-asymptotes", label: "How to Find Limits at Infinity and Horizontal Asymptotes" },
          },
          {
            type: "p",
            text: "For 0/0 limits at a point, another alternative is to replace the top and bottom by their Taylor polynomials. For example, sin x − x ≈ −x³/6 near 0, so (sin x − x)/x³ → −1/6 without differentiating three times. Learn how in",
            link: { href: "/blog/how-to-find-a-taylor-polynomial", label: "How to Find a Taylor Polynomial" },
          },
        ],
      },
      {
        id: "mistakes",
        heading: "Common mistakes to avoid",
        blocks: [
          {
            type: "list",
            items: [
              "Using the quotient rule. L'Hôpital's rule differentiates the top and the bottom separately: f′/g′, not (f′g − fg′)/g².",
              "Applying the rule without checking the form. If substitution gives a number, or a form like 1/0, the rule does not apply and will usually give a wrong answer.",
              "Forgetting to check the form again before a second application. After one round, the new fraction may no longer be indeterminate.",
              "Applying it directly to 0·∞, ∞ − ∞ or a power form. Rewrite as a single fraction first.",
              "Forgetting to undo the logarithm in power forms. If the exponent's limit is L, the answer is e^L, not L.",
              "Concluding that the limit does not exist because lim f′/g′ does not exist. The rule is simply inconclusive then.",
            ],
          },
        ],
      },
    ],
    examples: [
      {
        title: "A basic 0/0 limit",
        problem: t`\lim_{x \to 0} \frac{e^{2x} - 1}{x}`,
        steps: [
          { text: "Substituting x = 0 gives (1 − 1)/0 = 0/0, so the rule applies." },
          { text: "Differentiate the top and bottom separately (chain rule on the top):", math: t`\lim_{x \to 0} \frac{2e^{2x}}{1}` },
          { text: "Substitute x = 0: 2e⁰/1 = 2." },
        ],
        answer: t`2`,
        check: { operation: "limit", expression: "(e^(2x) - 1)/x", point: "0", expected: "2" },
      },
      {
        title: "An ∞/∞ limit at infinity",
        problem: t`\lim_{x \to \infty} \frac{\ln x}{x}`,
        steps: [
          { text: "As x → ∞, both ln x and x grow without bound: ∞/∞." },
          { text: "Differentiate the top and bottom:", math: t`\lim_{x \to \infty} \frac{1/x}{1} = \lim_{x \to \infty} \frac{1}{x}` },
          { text: "1/x → 0. This shows that x grows faster than ln x." },
        ],
        answer: t`0`,
        check: { operation: "limit", expression: "ln(x)/x", point: "inf", expected: "0" },
      },
      {
        title: "Applying the rule twice",
        problem: t`\lim_{x \to 0} \frac{1 - \cos x}{x^{2}}`,
        steps: [
          { text: "0/0. First application:", math: t`\lim_{x \to 0} \frac{\sin x}{2x}` },
          { text: "Still 0/0. Apply the rule again:", math: t`\lim_{x \to 0} \frac{\cos x}{2}` },
          { text: "Substitute x = 0: cos 0/2 = 1/2." },
        ],
        answer: t`\frac{1}{2}`,
        check: { operation: "limit", expression: "(1 - cos(x))/x^2", point: "0", expected: "1/2" },
      },
      {
        title: "Exponentials beat polynomials",
        problem: t`\lim_{x \to \infty} \frac{x^{2}}{e^{x}}`,
        steps: [
          { text: "∞/∞. First application:", math: t`\lim_{x \to \infty} \frac{2x}{e^{x}}` },
          { text: "Still ∞/∞. Second application:", math: t`\lim_{x \to \infty} \frac{2}{e^{x}}` },
          { text: "The numerator is constant and eˣ → ∞, so the fraction → 0. The same argument works for any power xⁿ." },
        ],
        answer: t`0`,
        check: { operation: "limit", expression: "x^2/e^x", point: "inf", expected: "0" },
      },
      {
        title: "A 0 · ∞ form",
        problem: t`\lim_{x \to 0^{+}} x\ln x`,
        steps: [
          { text: "x → 0 and ln x → −∞, so this is 0 · ∞. Move x into the denominator as 1/x:", math: t`\lim_{x \to 0^{+}} \frac{\ln x}{1/x} \quad \left(\frac{-\infty}{\infty}\right)` },
          { text: "Differentiate the top and bottom, then simplify:", math: t`\lim_{x \to 0^{+}} \frac{1/x}{-1/x^{2}} = \lim_{x \to 0^{+}} (-x)` },
          { text: "−x → 0." },
        ],
        answer: t`0`,
        check: { operation: "limit", expression: "x ln(x)", point: "0", side: "right", expected: "0" },
      },
      {
        title: "An ∞ − ∞ form",
        problem: t`\lim_{x \to 0} \left(\frac{1}{x} - \frac{1}{e^{x} - 1}\right)`,
        steps: [
          { text: "Combine over a common denominator:", math: t`\frac{e^{x} - 1 - x}{x\left(e^{x} - 1\right)} \quad \left(\frac{0}{0}\right)` },
          { text: "First application (product rule on the bottom):", math: t`\frac{e^{x} - 1}{e^{x} - 1 + xe^{x}} \quad \left(\frac{0}{0}\right)` },
          { text: "Second application:", math: t`\frac{e^{x}}{2e^{x} + xe^{x}} \;\xrightarrow{\;x \to 0\;}\; \frac{1}{2}` },
        ],
        answer: t`\frac{1}{2}`,
        check: { operation: "limit", expression: "1/x - 1/(e^x - 1)", point: "0", expected: "1/2" },
      },
      {
        title: "A 0⁰ form",
        problem: t`\lim_{x \to 0^{+}} x^{x}`,
        steps: [
          { text: "Rewrite the power as an exponential:", math: t`x^{x} = e^{\,x \ln x}` },
          { text: "The exponent x ln x → 0, as shown in the 0 · ∞ example above." },
          { text: "So the limit is e⁰ = 1." },
        ],
        answer: t`1`,
        check: { operation: "limit", expression: "x^x", point: "0", side: "right", expected: "1" },
      },
      {
        title: "A 1^∞ form",
        problem: t`\lim_{x \to \infty} \left(1 + \frac{3}{x}\right)^{x}`,
        steps: [
          { text: "Write it as e^(x ln(1 + 3/x)). The exponent is ∞ · 0; rewrite it as a fraction:", math: t`x\ln\!\left(1 + \frac{3}{x}\right) = \frac{\ln(1 + 3/x)}{1/x} \quad \left(\frac{0}{0}\right)` },
          { text: "Differentiate the top and bottom, then simplify:", math: t`\frac{\dfrac{-3/x^{2}}{1 + 3/x}}{-1/x^{2}} = \frac{3}{1 + 3/x} \;\xrightarrow{\;x \to \infty\;}\; 3` },
          { text: "The exponent tends to 3, so the limit is e³ ≈ 20.09." },
        ],
        answer: t`e^{3}`,
        check: { operation: "limit", expression: "(1 + 3/x)^x", point: "inf", expected: "e^3" },
      },
    ],
    faqs: [
      {
        q: "How do you pronounce and spell L'Hôpital?",
        a: "It is pronounced “lo-pee-TAHL”. The rule is named after the French mathematician Guillaume de l'Hôpital, and is also spelled L'Hospital's rule, an older spelling of the same name.",
      },
      {
        q: "Is L'Hôpital's rule the same as the quotient rule?",
        a: "No. The quotient rule finds the derivative of a fraction. L'Hôpital's rule finds a limit by replacing f/g with f′/g′, where the numerator and denominator are differentiated separately.",
      },
      {
        q: "Can I apply L'Hôpital's rule more than once?",
        a: "Yes, as many times as needed, as long as the limit is still 0/0 or ∞/∞ before each application. Check the form every time.",
      },
      {
        q: "Does L'Hôpital's rule work for limits at infinity?",
        a: "Yes. It works for x → ∞ and x → −∞, and for one-sided limits, as long as the form is 0/0 or ∞/∞.",
      },
      {
        q: "What if L'Hôpital's rule doesn't give an answer?",
        a: "If lim f′/g′ does not exist or the derivatives keep getting worse, the rule is inconclusive. Try algebra instead: factoring, dividing by the highest power, combining fractions, a known limit, or the squeeze theorem.",
      },
    ],
    calculator: { href: "/limit-calculator", label: "Check any limit step by step with the Limit Calculator" },
  },
  {
    slug: "what-partial-derivatives-mean-geometrically",
    titleClass: "text-blog-partial",
    image: { src: "/images/blog-partial-derivatives.webp", alt: "A dome-shaped surface cut by a vertical plane, with the cross-section curve highlighted and a dashed tangent line at one point on it", width: 1536, height: 1024, caption: "Slicing the surface with a vertical plane leaves an ordinary curve. The slope of its tangent line at a point is the partial derivative in that direction." },
    published: "2026-11-20",
    title: "What Partial Derivatives Mean Geometrically (Slopes, Slices and Tangent Planes)",
    metaTitle: "What Partial Derivatives Mean Geometrically (With Examples)",
    description:
      "See what ∂f/∂x and ∂f/∂y mean on a surface: slopes of slices, the tangent plane, second partials as curvature and saddle points, with seven worked examples.",
    intro:
      "Computing a partial derivative is easy: treat every other variable as a constant and differentiate. Understanding what the answer means takes a picture. This guide shows partial derivatives as slopes on a surface, explains how the two slopes build the tangent plane, what the second partials say about the shape, and how to read all of it from a contour map. Seven worked examples follow.",
    sections: [
      {
        id: "surface",
        heading: "Start with the surface z = f(x, y)",
        blocks: [
          {
            type: "p",
            text: "A function of two variables, z = f(x, y), assigns a height z to every point (x, y) in the plane. Plotting those heights gives a surface in 3D, like a landscape: hills where f is large, valleys where it is small. For example, f(x, y) = 9 − x² − 2y² is a smooth hill with its peak at (0, 0, 9).",
          },
          {
            type: "p",
            text: "On a landscape, “how steep is it here?” has no single answer: it depends on which way you walk. Walking east can be steep while walking north is nearly flat. Partial derivatives answer the question for the two simplest directions: along the x-axis and along the y-axis.",
          },
        ],
      },
      {
        id: "slices",
        heading: "∂f/∂x is the slope of a slice",
        blocks: [
          {
            type: "p",
            text: "Fix y at a value b and let only x vary. Geometrically, this cuts the surface with the vertical plane y = b. Where the plane meets the surface, you get an ordinary curve: z = f(x, b), a function of x alone. The partial derivative ∂f/∂x at (a, b) is the slope of that curve at x = a:",
          },
          { type: "math", latex: t`\frac{\partial f}{\partial x}(a, b) = \lim_{h \to 0} \frac{f(a + h,\, b) - f(a,\, b)}{h} = \frac{d}{dx}\, f(x, b)\Big|_{x = a}` },
          {
            type: "p",
            text: "In the same way, fixing x = a cuts the surface with the plane x = a, giving the curve z = f(a, y). Its slope at y = b is ∂f/∂y(a, b). So a partial derivative is just an ordinary derivative of a slice. That is why the rule “treat the other variable as a constant” works: on the slice, the other variable really is constant.",
          },
          {
            type: "list",
            items: [
              "∂f/∂x > 0: walking in the +x direction, you go uphill.",
              "∂f/∂x < 0: walking in the +x direction, you go downhill.",
              "∂f/∂x = 0: the x-slice is momentarily flat, as at the top of a hill.",
              "The size |∂f/∂x| tells you how steep: rise in height per unit step in x.",
            ],
          },
        ],
      },
      {
        id: "notation",
        heading: "Notation and units",
        blocks: [
          {
            type: "table",
            caption: "Common notations for partial derivatives",
            headers: ["Notation", "Read as", "Meaning on the surface"],
            rows: [
              [t`\dfrac{\partial f}{\partial x},\ f_x,\ \partial_x f`, t`\text{partial } f \text{ by } x`, t`\text{slope of the slice } y = \text{const}`],
              [t`\dfrac{\partial f}{\partial y},\ f_y,\ \partial_y f`, t`\text{partial } f \text{ by } y`, t`\text{slope of the slice } x = \text{const}`],
              [t`\dfrac{\partial^{2} f}{\partial x^{2}},\ f_{xx}`, t`\text{second partial in } x`, t`\text{curvature of the } x\text{-slice}`],
              [t`\dfrac{\partial^{2} f}{\partial y\,\partial x},\ f_{xy}`, t`\text{mixed partial}`, t`\text{how the } x\text{-slope changes as } y \text{ changes}`],
            ],
          },
          {
            type: "p",
            text: "Units follow the slope picture: if z is height in metres and x is distance in kilometres, ∂z/∂x is in metres per kilometre. If T(x, t) is temperature along a rod at time t, ∂T/∂t is how fast one point heats up, and ∂T/∂x is how quickly the temperature changes along the rod at one instant.",
          },
        ],
      },
      {
        id: "tangent-plane",
        heading: "Two slopes make the tangent plane",
        blocks: [
          {
            type: "p",
            text: "Each slice has a tangent line at the point (a, b, f(a, b)). The x-slice tangent moves 1 unit in x and rises f_x; the y-slice tangent moves 1 unit in y and rises f_y. As direction vectors:",
          },
          { type: "math", latex: t`\mathbf{u} = \big(1,\ 0,\ f_x(a, b)\big) \qquad \mathbf{v} = \big(0,\ 1,\ f_y(a, b)\big)` },
          {
            type: "p",
            text: "Two lines through the same point determine a plane. For a smooth surface, that plane is the tangent plane: the flat surface that touches f at the point and best approximates it nearby:",
          },
          { type: "math", latex: t`z = f(a, b) + f_x(a, b)\,(x - a) + f_y(a, b)\,(y - b)` },
          {
            type: "p",
            text: "This is the 3D version of the tangent line y = f(a) + f′(a)(x − a). Near the point, f(x, y) ≈ the tangent plane, which is the idea behind linear approximation and differentials.",
          },
        ],
      },
      {
        id: "second-partials",
        heading: "Second partials: curvature, saddles and twist",
        blocks: [
          {
            type: "p",
            text: "f_xx is the second derivative of the x-slice, so it measures that slice's concavity: f_xx > 0 means the x-slice bends upward like a cup, f_xx < 0 means it bends downward like a cap. f_yy does the same for the y-slice.",
          },
          {
            type: "p",
            text: "When the two disagree, you get a saddle. On f(x, y) = x² − y², the x-slice through the origin is z = x² (a cup, f_xx = 2) and the y-slice is z = −y² (a cap, f_yy = −2). The origin is a minimum in one direction and a maximum in the other, like the middle of a horse saddle or a mountain pass.",
          },
          {
            type: "p",
            text: "The mixed partial f_xy measures twist: how the x-slope changes as you step in the y direction. For smooth functions, Clairaut's theorem says the order does not matter, f_xy = f_yx. These three second partials together decide whether a critical point of f(x, y) is a maximum, minimum or saddle, just as f″ does in one variable.",
            link: { href: "/blog/how-to-find-critical-points-and-classify-them", label: "Compare with critical points in one variable" },
          },
          {
            type: "p",
            text: "To compute f_xx, f_yy and f_xy for any function with every step shown, use the mixed partial derivative calculator. To check that f_xy and f_yx agree, use",
            link: { href: "/clairauts-theorem-calculator", label: "the Clairaut's theorem calculator" },
          },
          {
            type: "p",
            text: "Why the two mixed partials agree, the one condition the theorem needs, and the famous function where they differ are explained in",
            link: { href: "/blog/clairauts-theorem-explained", label: "Clairaut's Theorem Explained" },
          },
        ],
      },
      {
        id: "contour-maps",
        heading: "Reading partial derivatives from a contour map",
        blocks: [
          {
            type: "p",
            text: "A contour map draws the level curves f(x, y) = c, like the height lines on a hiking map. You can estimate partial derivatives from it without a formula:",
          },
          {
            type: "list",
            items: [
              "Sign of f_x: move right from the point. If you cross contours with increasing values, f_x > 0; decreasing values, f_x < 0.",
              "Size of f_x: closely spaced contours along the x direction mean a large |f_x|; widely spaced ones mean a small |f_x|.",
              "f_x ≈ (change in contour value) ÷ (horizontal distance between them), measured along a horizontal line. Measure along a vertical line for f_y.",
            ],
          },
        ],
      },
      {
        id: "other-directions",
        heading: "What about other directions? The gradient",
        blocks: [
          {
            type: "p",
            text: "Partial derivatives only give slopes along the axes. The slope in any direction, given by a unit vector u = (u₁, u₂), is the directional derivative, built from the same two numbers:",
          },
          { type: "math", latex: t`D_{\mathbf{u}} f = f_x\,u_1 + f_y\,u_2 = \nabla f \cdot \mathbf{u}, \qquad \nabla f = \left(f_x,\ f_y\right)` },
          {
            type: "p",
            text: "The gradient ∇f points in the direction of steepest ascent, its length is that steepest slope, and it is always perpendicular to the contour line through the point. So the two partial derivatives already contain the slope in every direction.",
          },
          {
            type: "p",
            text: "Partial derivatives differentiate a surface one variable at a time. The reverse idea, integrating one variable at a time, gives the volume under the surface as a double integral. Try one with",
            link: { href: "/double-integral-calculator", label: "the double integral calculator" },
          },
        ],
      },
      {
        id: "mistakes",
        heading: "Common mistakes to avoid",
        blocks: [
          {
            type: "list",
            items: [
              "Thinking ∂f/∂x is “the” slope of the surface. It is the slope in one direction only; other directions usually have different slopes.",
              "Mixing up which variable is held fixed. ∂f/∂x holds y constant, so its slice lies in a plane y = constant, parallel to the xz-plane.",
              "Treating the other variable as zero instead of as a constant. In ∂/∂x of x²y, y stays as a factor: the answer is 2xy, not 2x.",
              "Expecting a saddle point to have f_xx = 0. At a saddle, f_xx and f_yy can both be nonzero with opposite signs, as in x² − y².",
              "Forgetting to substitute the point. f_x(x, y) is a formula; the slope at a point is the number you get after plugging in (a, b).",
            ],
          },
        ],
      },
    ],
    examples: [
      {
        title: "Slope of the x-slice on a hill",
        problem: t`f(x, y) = 9 - x^{2} - 2y^{2}, \quad \text{find } f_x \text{ and its value at } (1, 1)`,
        steps: [
          { text: "Hold y constant, so −2y² is a constant and differentiates to 0:", math: t`f_x = -2x` },
          { text: "At (1, 1): f_x = −2. Walking in the +x direction from the point (1, 1, 6), you go downhill, losing about 2 units of height per unit step." },
        ],
        answer: t`f_x = -2x,\quad f_x(1, 1) = -2`,
        check: { operation: "partial-derivative", expression: "9 - x^2 - 2y^2", variable: "x", expected: "-2x" },
      },
      {
        title: "Slope of the y-slice on the same hill",
        problem: t`f(x, y) = 9 - x^{2} - 2y^{2}, \quad \text{find } f_y \text{ and its value at } (1, 1)`,
        steps: [
          { text: "Hold x constant:", math: t`f_y = -4y` },
          { text: "At (1, 1): f_y = −4. The hill is twice as steep in the y direction as in the x direction at this point, because of the 2 in −2y²." },
        ],
        answer: t`f_y = -4y,\quad f_y(1, 1) = -4`,
        check: { operation: "partial-derivative", expression: "9 - x^2 - 2y^2", variable: "y", expected: "-4y" },
      },
      {
        title: "Building a tangent plane",
        problem: t`f(x, y) = x^{2} + xy + y^{2}, \quad \text{tangent plane at } (1, 2)`,
        steps: [
          { text: "Find both partial derivatives:", math: t`f_x = 2x + y, \qquad f_y = x + 2y` },
          { text: "Evaluate at (1, 2): f = 1 + 2 + 4 = 7, f_x = 4, f_y = 5." },
          { text: "Substitute into the tangent plane formula:", math: t`z = 7 + 4(x - 1) + 5(y - 2)` },
        ],
        answer: t`z = 4x + 5y - 7`,
        check: { operation: "partial-derivative", expression: "x^2 + x y + y^2", variable: "x", expected: "2x + y" },
      },
      {
        title: "A saddle: the x-slice bends up",
        problem: t`f(x, y) = x^{2} - y^{2}, \quad \text{find } f_{xx}`,
        steps: [
          { text: "f_x = 2x, then differentiate in x again:", math: t`f_{xx} = 2 > 0` },
          { text: "Every x-slice is the cup z = x² − (constant), so it bends upward everywhere." },
        ],
        answer: t`f_{xx} = 2`,
        check: { operation: "partial-derivative", expression: "x^2 - y^2", variable: "x", variable2: "x", expected: "2" },
      },
      {
        title: "A saddle: the y-slice bends down",
        problem: t`f(x, y) = x^{2} - y^{2}, \quad \text{find } f_{yy}`,
        steps: [
          { text: "f_y = −2y, then differentiate in y again:", math: t`f_{yy} = -2 < 0` },
          { text: "Every y-slice is a cap. Up in one direction and down in the other: the origin is a saddle point, even though f_x = f_y = 0 there." },
        ],
        answer: t`f_{yy} = -2`,
        check: { operation: "partial-derivative", expression: "x^2 - y^2", variable: "y", variable2: "y", expected: "-2" },
      },
      {
        title: "The mixed partial (twist)",
        problem: t`f(x, y) = x^{2}y^{3}, \quad \text{find } f_{xy}`,
        steps: [
          { text: "Differentiate in x first:", math: t`f_x = 2xy^{3}` },
          { text: "Then in y:", math: t`f_{xy} = 6xy^{2}` },
          { text: "Doing it in the other order gives f_y = 3x²y², then f_yx = 6xy², the same, as Clairaut's theorem promises." },
        ],
        answer: t`f_{xy} = f_{yx} = 6xy^{2}`,
        check: { operation: "partial-derivative", expression: "x^2 y^3", variable: "x", variable2: "y", expected: "6x y^2" },
      },
      {
        title: "Slope on a hemisphere",
        problem: t`f(x, y) = \sqrt{25 - x^{2} - y^{2}}, \quad \text{find } f_x \text{ at } (3, 0)`,
        steps: [
          { text: "This surface is the top half of a sphere of radius 5. Chain rule, holding y constant:", math: t`f_x = \frac{-x}{\sqrt{25 - x^{2} - y^{2}}}` },
          { text: "At (3, 0): f_x = −3/√16 = −3/4. On the circle where the plane y = 0 cuts the sphere, the slope at (3, 4) is −3/4, matching the tangent to a circle of radius 5." },
        ],
        answer: t`f_x(3, 0) = -\frac{3}{4}`,
        check: { operation: "partial-derivative", expression: "sqrt(25 - x^2 - y^2)", variable: "x", expected: "-x/sqrt(25 - x^2 - y^2)" },
      },
    ],
    faqs: [
      {
        q: "What does a partial derivative represent geometrically?",
        a: "∂f/∂x at (a, b) is the slope of the curve you get by slicing the surface z = f(x, y) with the vertical plane y = b. ∂f/∂y is the slope of the slice by the plane x = a. Each is an ordinary slope in one direction.",
      },
      {
        q: "What does it mean if a partial derivative is zero?",
        a: "The slice in that direction is momentarily flat. If both f_x and f_y are zero, the tangent plane is horizontal, and the point is a critical point: a local maximum, local minimum or saddle point.",
      },
      {
        q: "How are partial derivatives different from ordinary derivatives?",
        a: "An ordinary derivative is the slope of a curve, which has only one direction. A surface has slopes in every direction; partial derivatives are the slopes along the x and y axes. Computationally, you differentiate in one variable and treat the others as constants.",
      },
      {
        q: "What is the relationship between partial derivatives and the gradient?",
        a: "The gradient ∇f = (f_x, f_y) is the vector of partial derivatives. It points in the direction of steepest ascent, its length is that maximum slope, and it is perpendicular to the level curves.",
      },
      {
        q: "Does the order of mixed partial derivatives matter?",
        a: "For functions whose second partial derivatives are continuous, which includes almost every function in a calculus course, no: f_xy = f_yx by Clairaut's theorem. Rare functions with discontinuous second partials can break this.",
      },
    ],
    calculator: { href: "/partial-derivative-calculator", label: "Compute partial derivatives step by step with the Partial Derivative Calculator" },
  },
  {
    slug: "how-to-identify-inflection-points-using-the-second-derivative",
    titleClass: "text-blog-inflection",
    image: { src: "/images/blog-inflection-points.webp", alt: "An S-shaped curve that bends upward on the left and downward on the right, with a tangent line crossing it at the inflection point", width: 1536, height: 1024, caption: "Left of the marked point the curve bends upward (f″ > 0), right of it downward (f″ < 0). At the inflection point the tangent line crosses the curve." },
    published: "2026-11-23",
    title: "How to Identify Inflection Points Using the Second Derivative",
    metaTitle: "How to Find Inflection Points Using the Second Derivative",
    description:
      "Identify inflection points step by step with the second derivative: concavity, a sign chart for f″, why f″ = 0 is not enough, and seven worked examples.",
    intro:
      "An inflection point is where a curve changes the way it bends: from bending upward like a cup to bending downward like a cap, or the other way round. The second derivative tells you exactly where that happens. This guide explains concavity, gives a step-by-step method for finding inflection points, shows why f″(x) = 0 alone is not enough, and works through seven examples.",
    sections: [
      {
        id: "what-is",
        heading: "What is an inflection point?",
        blocks: [
          {
            type: "p",
            text: "A point (c, f(c)) on the graph of f is an inflection point if f is continuous at c and the graph changes concavity there: concave up on one side and concave down on the other. The curve passes from bending one way to bending the other way.",
          },
          {
            type: "p",
            text: "Picture driving along the graph from left to right. On a concave-up stretch the road turns left; on a concave-down stretch it turns right. The inflection point is the moment the steering wheel passes through straight and starts turning the other way.",
          },
          {
            type: "p",
            text: "Inflection points are about how the graph bends, not whether it rises or falls. A curve can be increasing on both sides of an inflection point, as y = x³ is at the origin.",
          },
        ],
      },
      {
        id: "concavity",
        heading: "Concavity and the second derivative",
        blocks: [
          {
            type: "p",
            text: "The second derivative f″ is the rate of change of the slope f′. When the slope is increasing, the curve bends upward; when the slope is decreasing, it bends downward:",
          },
          {
            type: "table",
            caption: "How the sign of f″ describes the shape of the graph",
            headers: ["Sign of f″ on an interval", "Slope f′ is", "The graph is"],
            rows: [
              [t`f''(x) > 0`, t`\text{increasing}`, t`\text{concave up (cup shape)}`],
              [t`f''(x) < 0`, t`\text{decreasing}`, t`\text{concave down (cap shape)}`],
              [t`f''\ \text{changes sign at } c`, t`\text{has a max or min at } c`, t`\text{has an inflection point at } c`],
            ],
          },
          {
            type: "p",
            text: "So an inflection point is exactly where f″ changes sign. Equivalently, it is where the slope f′ reaches a local maximum or minimum: the point where the curve is steepest (or least steep) compared with its neighbourhood.",
          },
        ],
      },
      {
        id: "method",
        heading: "How to find inflection points, step by step",
        blocks: [
          {
            type: "list",
            items: [
              "Step 1: Find the domain of f, and note any points where f is undefined.",
              "Step 2: Find f′(x), then f″(x). Simplify f″ into a single fraction and factor it.",
              "Step 3: List the candidates: values of x in the domain of f where f″(x) = 0 or f″(x) is undefined.",
              "Step 4: Make a sign chart for f″. Mark the candidates (and any points where f is undefined) on a number line, then test one value in each interval.",
              "Step 5: Each candidate where f″ changes sign, and where f is continuous, is an inflection point. Find f(c) to state the point (c, f(c)).",
            ],
          },
          {
            type: "p",
            text: "Step 4 is the one that is easiest to skip and most important. Candidates from Step 3 are only possible inflection points; the sign change is what confirms them. To compute f″ with every step shown, use",
            link: { href: "/second-derivative-calculator", label: "the second derivative calculator" },
          },
        ],
      },
      {
        id: "zero-not-enough",
        heading: "Why f″(x) = 0 is not enough",
        blocks: [
          {
            type: "p",
            text: "If f has an inflection point at c and f″(c) exists, then f″(c) = 0. But the reverse is false: f″(c) = 0 does not guarantee an inflection point. The classic example is f(x) = x⁴:",
          },
          { type: "math", latex: t`f(x) = x^{4}, \qquad f''(x) = 12x^{2}, \qquad f''(0) = 0` },
          {
            type: "p",
            text: "Yet 12x² is positive on both sides of 0, so the graph is concave up everywhere. x = 0 is the bottom of a cup, not a change of bend. This is why the sign chart is not optional: always check that f″ actually changes sign.",
          },
          {
            type: "p",
            text: "A quick way to spot this: if a factor of f″ is squared (or raised to any even power), f″ does not change sign at its zero. In 12x², the factor x² keeps the same sign on both sides of 0.",
          },
        ],
      },
      {
        id: "undefined",
        heading: "Inflection points where f″ is undefined",
        blocks: [
          {
            type: "p",
            text: "Concavity can also change where f″ does not exist, as long as f itself is continuous there. For f(x) = ∛x, the second derivative −2/(9x^(5/3)) is undefined at 0, but f(0) = 0 is defined and the graph changes from concave up to concave down: (0, 0) is an inflection point with a vertical tangent.",
          },
          {
            type: "p",
            text: "Points where f itself is undefined can never be inflection points. For f(x) = 1/x, f″(x) = 2/x³ changes sign at 0, but x = 0 is not in the domain. The concavity changes across the vertical asymptote, not at a point on the graph. To find a graph's horizontal asymptotes as well, read",
            link: { href: "/blog/how-to-find-limits-at-infinity-and-horizontal-asymptotes", label: "How to Find Limits at Infinity and Horizontal Asymptotes" },
          },
        ],
      },
      {
        id: "critical-vs-inflection",
        heading: "Inflection points vs critical points",
        blocks: [
          {
            type: "table",
            caption: "The two kinds of special point, compared",
            headers: ["", "Critical point", "Inflection point"],
            rows: [
              [t`\text{Found from}`, t`f'(c) = 0 \text{ or undefined}`, t`f''(c) = 0 \text{ or undefined}`],
              [t`\text{Confirmed by}`, t`\text{sign change of } f' \text{ (or } f''(c))`, t`\text{sign change of } f''`],
              [t`\text{Tells you}`, t`\text{local max, min or neither}`, t`\text{where concavity changes}`],
              [t`\text{Example}`, t`x = 1 \text{ for } x^{2} - 2x`, t`x = 0 \text{ for } x^{3}`],
            ],
          },
          {
            type: "p",
            text: "A point can be both. For f(x) = x³, f′(0) = 0 and f″ changes sign at 0, so the origin is a stationary inflection point: the tangent is horizontal and the curve flattens without turning around. To find and classify critical points, see",
            link: { href: "/blog/how-to-find-critical-points-and-classify-them", label: "How to Find Critical Points and Classify Them" },
          },
        ],
      },
      {
        id: "third-derivative",
        heading: "A shortcut: the third derivative test",
        blocks: [
          { type: "p", text: "When f″(c) = 0 and the third derivative exists, there is a quick test:" },
          { type: "math", latex: t`f''(c) = 0 \ \text{and}\ f'''(c) \neq 0 \quad\Longrightarrow\quad (c, f(c)) \text{ is an inflection point}` },
          {
            type: "p",
            text: "If f‴(c) = 0 as well, the test is inconclusive (x⁴ and x⁵ both have f″(0) = f‴(0) = 0, but only x⁵ has an inflection point there), so go back to the sign chart.",
          },
        ],
      },
      {
        id: "meaning",
        heading: "What inflection points mean in real problems",
        blocks: [
          {
            type: "p",
            text: "Because an inflection point is where the slope is at its largest or smallest, it often marks a turning moment in the rate of change:",
          },
          {
            type: "list",
            items: [
              "Population or sales growth along an S-shaped (logistic) curve grows fastest at the inflection point, then starts to slow down.",
              "In economics, the point of diminishing returns is the inflection point of an output curve: extra input still helps, but each unit helps less than the one before.",
              "On a position–time graph, an inflection point is where the acceleration changes sign, so the speed is momentarily at a maximum or minimum.",
            ],
          },
        ],
      },
      {
        id: "mistakes",
        heading: "Common mistakes to avoid",
        blocks: [
          {
            type: "list",
            items: [
              "Stopping at f″(c) = 0. Always confirm with a sign change; x⁴ shows why.",
              "Forgetting points where f″ is undefined. Check the denominator of f″ as well as its numerator.",
              "Listing points outside the domain. Concavity can change across an asymptote, but that is not an inflection point.",
              "Confusing f′ and f″. Inflection points come from the second derivative; critical points come from the first.",
              "Giving only the x-value when the question asks for the point. State (c, f(c)).",
              "Dividing f″(x) = 0 by a factor containing x, which can lose a solution. Factor instead.",
            ],
          },
        ],
      },
    ],
    examples: [
      {
        title: "A cubic: one inflection point",
        problem: t`f(x) = x^{3} - 6x^{2} + 9x + 1`,
        steps: [
          { text: "Differentiate twice:", math: t`f'(x) = 3x^{2} - 12x + 9, \qquad f''(x) = 6x - 12` },
          { text: "f″(x) = 0 at x = 2. f″ is negative for x < 2 (concave down) and positive for x > 2 (concave up), so the concavity changes." },
          { text: "f(2) = 8 − 24 + 18 + 1 = 3. Every cubic has exactly one inflection point, halfway between its turning points (here x = 1 and x = 3)." },
        ],
        answer: t`(2,\ 3)`,
        check: { operation: "derivative", expression: "x^3 - 6x^2 + 9x + 1", variable: "x", order: 2, expected: "6x - 12" },
      },
      {
        title: "A quartic with two inflection points",
        problem: t`f(x) = x^{4} - 4x^{3}`,
        steps: [
          { text: "Second derivative, factored:", math: t`f''(x) = 12x^{2} - 24x = 12x(x - 2)` },
          { text: "Candidates x = 0 and x = 2. Sign chart: f″ > 0 on (−∞, 0), f″ < 0 on (0, 2), f″ > 0 on (2, ∞). It changes sign at both." },
          { text: "f(0) = 0 and f(2) = 16 − 32 = −16." },
        ],
        answer: t`(0,\ 0) \text{ and } (2,\ -16)`,
        check: { operation: "derivative", expression: "x^4 - 4x^3", variable: "x", order: 2, expected: "12x^2 - 24x" },
      },
      {
        title: "When f″ = 0 but there is no inflection point",
        problem: t`f(x) = x^{5} - 5x^{4}`,
        steps: [
          { text: "Second derivative, factored:", math: t`f''(x) = 20x^{3} - 60x^{2} = 20x^{2}(x - 3)` },
          { text: "Candidates x = 0 and x = 3. Because x² ≥ 0, the sign of f″ is the sign of x − 3: negative on both sides of 0, so x = 0 is not an inflection point." },
          { text: "f″ changes from negative to positive at x = 3, where f(3) = 243 − 405 = −162." },
        ],
        answer: t`(3,\ -162) \text{ only}`,
        check: { operation: "derivative", expression: "x^5 - 5x^4", variable: "x", order: 2, expected: "20x^3 - 60x^2" },
      },
      {
        title: "An inflection point where f″ is undefined",
        problem: t`f(x) = \sqrt[3]{x} = x^{1/3}`,
        steps: [
          { text: "Differentiate twice with the power rule:", math: t`f'(x) = \tfrac{1}{3}x^{-2/3}, \qquad f''(x) = -\tfrac{2}{9}x^{-5/3} = -\frac{2}{9x^{5/3}}` },
          { text: "f″ is never 0 and is undefined at x = 0, where f(0) = 0 is defined. For x < 0, x^(5/3) < 0 so f″ > 0 (concave up); for x > 0, f″ < 0 (concave down)." },
          { text: "The concavity changes at the origin, where the curve has a vertical tangent." },
        ],
        answer: t`(0,\ 0)`,
        check: { operation: "derivative", expression: "x^(1/3)", variable: "x", order: 2, expected: "-2/(9 x^(5/3))" },
      },
      {
        title: "An exponential",
        problem: t`f(x) = x\,e^{-x}`,
        steps: [
          { text: "Product rule twice, then factor out e^(−x):", math: t`f'(x) = e^{-x}(1 - x), \qquad f''(x) = e^{-x}(x - 2)` },
          { text: "e^(−x) is always positive, so the sign of f″ is the sign of x − 2: concave down for x < 2, concave up for x > 2." },
          { text: "f(2) = 2e^(−2) = 2/e² ≈ 0.271." },
        ],
        answer: t`\left(2,\ \tfrac{2}{e^{2}}\right)`,
        check: { operation: "derivative", expression: "x e^(-x)", variable: "x", order: 2, expected: "(x - 2) e^(-x)" },
      },
      {
        title: "A rational function with three inflection points",
        problem: t`f(x) = \frac{x}{x^{2} + 1}`,
        steps: [
          { text: "After the quotient rule twice and simplifying:", math: t`f''(x) = \frac{2x\left(x^{2} - 3\right)}{\left(x^{2} + 1\right)^{3}}` },
          { text: "The denominator is always positive. The numerator is zero at x = 0 and x = ±√3, and changes sign at each, so all three are inflection points." },
          { text: "f(0) = 0 and f(±√3) = ±√3/4." },
        ],
        answer: t`(0,\ 0),\ \left(\sqrt{3},\ \tfrac{\sqrt{3}}{4}\right),\ \left(-\sqrt{3},\ -\tfrac{\sqrt{3}}{4}\right)`,
        check: { operation: "derivative", expression: "x/(x^2 + 1)", variable: "x", order: 2, expected: "2x (x^2 - 3)/(x^2 + 1)^3" },
      },
      {
        title: "A logarithm",
        problem: t`f(x) = \ln\left(x^{2} + 1\right)`,
        steps: [
          { text: "f′(x) = 2x/(x² + 1). The quotient rule again, simplified:", math: t`f''(x) = \frac{2\left(1 - x^{2}\right)}{\left(x^{2} + 1\right)^{2}}` },
          { text: "f″ = 0 at x = ±1. It is positive between them (concave up) and negative outside (concave down), so both are inflection points." },
          { text: "f(±1) = ln 2 ≈ 0.693." },
        ],
        answer: t`(-1,\ \ln 2) \text{ and } (1,\ \ln 2)`,
        check: { operation: "derivative", expression: "ln(x^2 + 1)", variable: "x", order: 2, expected: "2(1 - x^2)/(x^2 + 1)^2" },
      },
    ],
    faqs: [
      {
        q: "How do you find inflection points using the second derivative?",
        a: "Find f″(x), solve f″(x) = 0 and find where f″ is undefined, then make a sign chart for f″. Each value where f″ changes sign, and where f is continuous, gives an inflection point (c, f(c)).",
      },
      {
        q: "Is every point where f″(x) = 0 an inflection point?",
        a: "No. f″ must change sign. For f(x) = x⁴, f″(0) = 0 but f″ is positive on both sides of 0, so there is no inflection point there.",
      },
      {
        q: "Can an inflection point be a maximum or minimum?",
        a: "Not a local maximum or minimum of f in the usual sense for smooth functions. But it can be a critical point: x³ has f′(0) = 0 and an inflection point at 0, a stationary inflection point.",
      },
      {
        q: "Can a function have no inflection points?",
        a: "Yes. f(x) = x², eˣ and x⁴ are concave up everywhere, so their concavity never changes. A function can also change concavity only across an asymptote, like 1/x, which still has no inflection point.",
      },
      {
        q: "What does an inflection point mean in real life?",
        a: "It is where a rate of change reaches its maximum or minimum: for example, the moment a growing population is increasing fastest, or the point of diminishing returns in economics.",
      },
    ],
    calculator: { href: "/second-derivative-calculator", label: "Find f″(x) step by step with the Second Derivative Calculator" },
  },
  {
    slug: "how-to-find-the-average-value-of-a-function-on-an-interval",
    titleClass: "text-blog-average",
    image: { src: "/images/blog-average-value.webp", alt: "A wavy curve over an interval with a dashed horizontal line at its average level, crossing the curve at two marked points", width: 1536, height: 1024, caption: "The dashed line is the average value: the level the area would settle at if it were levelled out. The marked points are where f(c) equals the average." },
    published: "2026-11-27",
    title: "How to Find the Average Value of a Function on an Interval",
    metaTitle: "How to Find the Average Value of a Function (With Examples)",
    description:
      "Find the average value of a function on [a, b] step by step: the formula, what it means on a graph, the mean value theorem for integrals and seven examples.",
    intro:
      "Averaging a list of numbers is easy: add them up and divide by how many there are. But how do you average a function that takes infinitely many values on an interval? Calculus answers this with one integral. This guide shows where the average value formula comes from, how to use it step by step, what it means on a graph, and how to find the point where the function actually equals its average. Seven worked examples follow.",
    sections: [
      {
        id: "formula",
        heading: "The average value formula",
        blocks: [
          { type: "p", text: "The average value of a continuous function f on the interval [a, b] is:" },
          { type: "math", latex: t`f_{\text{avg}} = \frac{1}{b - a}\int_{a}^{b} f(x)\,dx` },
          {
            type: "p",
            text: "In words: integrate the function over the interval, then divide by the length of the interval. The integral plays the role of “add up all the values”, and b − a plays the role of “divide by how many there are”.",
          },
        ],
      },
      {
        id: "why",
        heading: "Where the formula comes from",
        blocks: [
          {
            type: "p",
            text: "Start with an ordinary average. Split [a, b] into n equal pieces of width Δx = (b − a)/n, pick one point xᵢ in each piece, and average the function values there:",
          },
          { type: "math", latex: t`\frac{f(x_1) + f(x_2) + \cdots + f(x_n)}{n}` },
          {
            type: "p",
            text: "Since n = (b − a)/Δx, dividing by n is the same as multiplying by Δx/(b − a). So the sample average is a Riemann sum divided by the length of the interval:",
          },
          { type: "math", latex: t`\frac{1}{n}\sum_{i=1}^{n} f(x_i) = \frac{1}{b - a}\sum_{i=1}^{n} f(x_i)\,\Delta x \;\xrightarrow{\;n \to \infty\;}\; \frac{1}{b - a}\int_{a}^{b} f(x)\,dx` },
          {
            type: "p",
            text: "As the samples get denser, the average of the samples approaches the integral formula. The average value is just the average of infinitely many, evenly spread function values.",
          },
        ],
      },
      {
        id: "picture",
        heading: "What the average value looks like on a graph",
        blocks: [
          {
            type: "p",
            text: "Multiply both sides of the formula by b − a and it says that a rectangle of height f_avg over [a, b] has the same area as the region under the curve:",
          },
          { type: "math", latex: t`f_{\text{avg}}\,(b - a) = \int_{a}^{b} f(x)\,dx` },
          {
            type: "p",
            text: "Imagine the region under the curve is water in a tank, held in a wavy shape. Let the water settle flat: its level is the average value. Where the curve is above that level, the extra area exactly fills the gaps where the curve is below it.",
          },
          {
            type: "p",
            text: "Because the integral counts area below the x-axis as negative, the average value can be negative, or zero, as sin x is over a full period [0, 2π].",
          },
        ],
      },
      {
        id: "method",
        heading: "How do you find the average value of a function? Step by step",
        blocks: [
          {
            type: "list",
            items: [
              "Step 1: Identify the function f and the interval [a, b]. Check that f is continuous on it (no vertical asymptotes inside).",
              "Step 2: Find the definite integral ∫ₐᵇ f(x) dx, usually by finding an antiderivative F and computing F(b) − F(a).",
              "Step 3: Divide by the length of the interval, b − a.",
              "Step 4 (if asked): Find c with f(c) = f_avg by solving that equation on [a, b].",
              "Step 5: Sense check. The average must lie between the smallest and largest values of f on [a, b].",
            ],
          },
          {
            type: "p",
            text: "Step 2 is where most of the work is. If the integral needs substitution or integration by parts, see the integration techniques guide. To check a full solution, including the point c, use",
            link: { href: "/average-value-of-a-function-calculator", label: "the average value calculator" },
          },
        ],
      },
      {
        id: "mvt",
        heading: "The mean value theorem for integrals",
        blocks: [
          {
            type: "p",
            text: "A continuous function does not just have an average value: it actually reaches it. The mean value theorem for integrals says:",
          },
          { type: "math", latex: t`f \text{ continuous on } [a, b] \;\Longrightarrow\; f(c) = \frac{1}{b - a}\int_{a}^{b} f(x)\,dx \ \text{ for some } c \in [a, b]` },
          {
            type: "p",
            text: "On the graph, c is where the curve crosses the flat “water level” of the rectangle. There may be more than one such c. The theorem needs continuity: a function with a jump can skip right over its average value.",
          },
        ],
      },
      {
        id: "applications",
        heading: "Where average value is used",
        blocks: [
          {
            type: "list",
            items: [
              "Average temperature over a day, from a temperature function T(t).",
              "Average velocity: the average value of v(t) over [a, b] is the displacement divided by the elapsed time.",
              "Average cost, revenue or population over a period, from a continuous model.",
              "Average rate of change: the average value of f′ on [a, b] equals (f(b) − f(a))/(b − a), linking this idea to the mean value theorem for derivatives.",
            ],
          },
          {
            type: "p",
            text: "The average rate of change is the slope of a secant line; shrink the interval and it becomes the derivative, the slope of the tangent line. For that step, see",
            link: { href: "/blog/how-to-find-the-derivative-of-a-function", label: "How to Find the Derivative of a Function" },
          },
          {
            type: "p",
            text: "The same idea works for a function of two variables: its average over a region R is the double integral of f over R divided by the area of R. Compute the double integral with",
            link: { href: "/double-integral-calculator", label: "the double integral calculator" },
          },
        ],
      },
      {
        id: "mistakes",
        heading: "Common mistakes to avoid",
        blocks: [
          {
            type: "list",
            items: [
              "Stopping at the integral. ∫ₐᵇ f(x) dx is the total (the area), not the average. You still need to divide by b − a.",
              "Averaging the endpoints. (f(a) + f(b))/2 equals the average value only for linear functions.",
              "Getting the length wrong. The length of [−1, 2] is 3, not 1: always compute b − a with signs.",
              "Using an interval where f is not continuous. For 1/x² on [−1, 1], the integral diverges, so there is no average value.",
              "Confusing the average value with the average rate of change. The average value of f uses ∫f; the average rate of change of f uses f(b) − f(a).",
              "Forgetting that area below the axis counts as negative, which is why an average can be zero or negative.",
            ],
          },
        ],
      },
    ],
    examples: [
      {
        title: "A linear function",
        problem: t`f(x) = 2x + 1 \ \text{on}\ [1, 3]`,
        steps: [
          { text: "Integrate:", math: t`\int_{1}^{3} (2x + 1)\,dx = \left[x^{2} + x\right]_{1}^{3} = 12 - 2 = 10` },
          { text: "Divide by the length 3 − 1 = 2:", math: t`f_{\text{avg}} = \frac{10}{2} = 5` },
          { text: "For a straight line, the average is the value at the midpoint: f(2) = 5. It also equals (f(1) + f(3))/2 = (3 + 7)/2, which only works because f is linear." },
        ],
        answer: t`f_{\text{avg}} = 5`,
        check: { operation: "average-value", expression: "2x + 1", lower: "1", upper: "3", expected: "5" },
      },
      {
        title: "A cubic, and the point c",
        problem: t`f(x) = x^{3} \ \text{on}\ [0, 2]`,
        steps: [
          { text: "Integrate and divide by 2:", math: t`\frac{1}{2}\int_{0}^{2} x^{3}\,dx = \frac{1}{2}\left[\frac{x^{4}}{4}\right]_{0}^{2} = \frac{1}{2}\cdot 4 = 2` },
          { text: "Solve f(c) = 2: c³ = 2, so c = ∛2 ≈ 1.26, which lies in [0, 2]." },
          { text: "The endpoint average (0 + 8)/2 = 4 would be wrong: the curve spends most of the interval low and only shoots up at the end." },
        ],
        answer: t`f_{\text{avg}} = 2,\quad c = \sqrt[3]{2}`,
        check: { operation: "average-value", expression: "x^3", lower: "0", upper: "2", expected: "2" },
      },
      {
        title: "A trig function",
        problem: t`f(x) = \cos x \ \text{on}\ \left[0, \tfrac{\pi}{2}\right]`,
        steps: [
          { text: "Integrate:", math: t`\int_{0}^{\pi/2} \cos x\,dx = \left[\sin x\right]_{0}^{\pi/2} = 1` },
          { text: "Divide by π/2:", math: t`f_{\text{avg}} = \frac{1}{\pi/2} = \frac{2}{\pi} \approx 0.637` },
          { text: "cos c = 2/π at c = arccos(2/π) ≈ 0.881." },
        ],
        answer: t`f_{\text{avg}} = \frac{2}{\pi}`,
        check: { operation: "average-value", expression: "cos(x)", lower: "0", upper: "pi/2", expected: "2/pi" },
      },
      {
        title: "An exponential",
        problem: t`f(x) = e^{x} \ \text{on}\ [0, 1]`,
        steps: [
          { text: "The interval has length 1, so the average equals the integral:", math: t`f_{\text{avg}} = \int_{0}^{1} e^{x}\,dx = e - 1 \approx 1.718` },
          { text: "e^c = e − 1 at c = ln(e − 1) ≈ 0.541, a little past the midpoint because eˣ grows faster towards the right." },
        ],
        answer: t`f_{\text{avg}} = e - 1`,
        check: { operation: "average-value", expression: "e^x", lower: "0", upper: "1", expected: "e - 1" },
      },
      {
        title: "An arctangent integral",
        problem: t`f(x) = \frac{1}{1 + x^{2}} \ \text{on}\ [0, 1]`,
        steps: [
          { text: "The antiderivative is arctan x:", math: t`\int_{0}^{1} \frac{dx}{1 + x^{2}} = \arctan 1 - \arctan 0 = \frac{\pi}{4}` },
          { text: "The length is 1, so f_avg = π/4 ≈ 0.785, between the minimum 1/2 and the maximum 1 of f on [0, 1]." },
        ],
        answer: t`f_{\text{avg}} = \frac{\pi}{4}`,
        check: { operation: "average-value", expression: "1/(1 + x^2)", lower: "0", upper: "1", expected: "pi/4" },
      },
      {
        title: "A negative average value",
        problem: t`f(x) = x^{2} - 4 \ \text{on}\ [-1, 2]`,
        steps: [
          { text: "Integrate:", math: t`\int_{-1}^{2} \left(x^{2} - 4\right)dx = \left[\frac{x^{3}}{3} - 4x\right]_{-1}^{2} = \left(\frac{8}{3} - 8\right) - \left(-\frac{1}{3} + 4\right) = -9` },
          { text: "The length is 2 − (−1) = 3:", math: t`f_{\text{avg}} = \frac{-9}{3} = -3` },
          { text: "The curve is below the x-axis on the whole interval, so the average is negative. c² − 4 = −3 gives c = 1 (c = −1 is the endpoint)." },
        ],
        answer: t`f_{\text{avg}} = -3`,
        check: { operation: "average-value", expression: "x^2 - 4", lower: "-1", upper: "2", expected: "-3" },
      },
      {
        title: "Average temperature over a day",
        problem: t`T(t) = 50 + 14\sin\!\left(\frac{\pi t}{12}\right) \ \text{on}\ [0, 24]`,
        steps: [
          { text: "T(t) is the temperature in °F, t hours after 9 a.m. The sine term completes one full cycle in 24 hours, so its integral is 0:", math: t`\int_{0}^{24} 14\sin\!\left(\frac{\pi t}{12}\right)dt = 0` },
          { text: "So the integral is just 50 · 24 = 1200, and dividing by 24 gives the average." },
          { text: "The day's average is the middle of the swing between 36°F and 64°F, reached at t = 12, that is at 9 p.m." },
        ],
        answer: t`T_{\text{avg}} = 50\,^{\circ}\text{F}`,
        check: { operation: "average-value", expression: "50 + 14 sin(pi t/12)", variable: "t", lower: "0", upper: "24", expected: "50" },
      },
    ],
    faqs: [
      {
        q: "What is the formula for the average value of a function?",
        a: "f_avg = (1/(b − a)) ∫ₐᵇ f(x) dx. Integrate f over the interval, then divide by the interval's length.",
      },
      {
        q: "How do you find the average value of a function of two variables?",
        a: "The same idea in two dimensions: integrate f(x, y) over the region with a double integral, then divide by the region's area. For a rectangle [a, b] × [c, d], divide by (b − a)(d − c).",
      },
      {
        q: "How do you find the average value of a function on an interval?",
        a: "Three steps: compute the definite integral ∫ₐᵇ f(x) dx, find the length of the interval b − a, and divide the integral by the length. For x³ on [0, 2], the integral is 4 and the length is 2, so the average value is 2.",
      },
      {
        q: "Is the average value the same as (f(a) + f(b))/2?",
        a: "Only for linear functions. For x³ on [0, 2], the endpoint average is 4 but the true average value is 2.",
      },
      {
        q: "Can the average value of a function be negative?",
        a: "Yes. The integral counts area below the x-axis as negative, so if more of the curve lies below the axis, the average is negative, as for x² − 4 on [−1, 2].",
      },
      {
        q: "What is the difference between average value and average rate of change?",
        a: "The average value of f is (1/(b − a)) ∫ₐᵇ f(x) dx, the average height of the curve. The average rate of change is (f(b) − f(a))/(b − a), the slope of the secant line. The average value of f′ equals the average rate of change of f.",
      },
      {
        q: "Does every function reach its average value?",
        a: "Every continuous function on [a, b] does, by the mean value theorem for integrals. A function with a jump can skip over its average value.",
      },
    ],
    calculator: { href: "/average-value-of-a-function-calculator", label: "Find the average value and the point c with the Average Value Calculator" },
  },
  {
    slug: "how-to-find-a-taylor-polynomial",
    titleClass: "text-blog-taylor",
    image: { src: "/images/blog-taylor-polynomial.webp", alt: "A smooth curve and a dashed Taylor polynomial that lie almost on top of each other inside a circle around the center point, then drift apart outside it", width: 1536, height: 1024, caption: "Near the center, the Taylor polynomial is almost indistinguishable from the function. Further away, the two drift apart." },
    published: "2026-11-30",
    title: "How to Find a Taylor Polynomial (Maclaurin Examples Included)",
    metaTitle: "How to Find a Taylor Polynomial – Formula & Examples",
    description:
      "Learn how to find a Taylor polynomial step by step: the formula, Maclaurin polynomials for eˣ, sin x and ln(1 + x), the error bound and seven worked examples.",
    intro:
      "Calculators and computers cannot evaluate eˣ, sin x or √x directly. They only add and multiply. A Taylor polynomial is how a complicated function is replaced by a simple polynomial that behaves almost the same near a chosen point. This guide shows the Taylor polynomial formula, why it works, how to build one step by step, and how a Maclaurin polynomial is just the special case centered at 0. Seven worked examples follow, from eˣ and sin x to approximating √4.1 by hand.",
    sections: [
      {
        id: "formula",
        heading: "The Taylor polynomial formula",
        blocks: [
          { type: "p", text: "The Taylor polynomial of degree n of a function f, centered at x = a, is:" },
          { type: "math", latex: t`T_{n}(x) = \sum_{k=0}^{n} \frac{f^{(k)}(a)}{k!}(x - a)^{k}` },
          { type: "p", text: "Written out term by term:" },
          { type: "math", latex: t`T_{n}(x) = f(a) + f'(a)(x - a) + \frac{f''(a)}{2!}(x - a)^{2} + \frac{f'''(a)}{3!}(x - a)^{3} + \cdots + \frac{f^{(n)}(a)}{n!}(x - a)^{n}` },
          {
            type: "p",
            text: "Each term uses one more derivative of f, evaluated at the center a, divided by a factorial. The number a is called the center, and n is the degree (or order) of the polynomial.",
          },
        ],
      },
      {
        id: "why",
        heading: "Why the formula works",
        blocks: [
          {
            type: "p",
            text: "The idea is to build a polynomial that copies f at x = a as closely as possible: same value, same slope, same bending, and so on. T_n is the only polynomial of degree n whose first n derivatives at a match those of f:",
          },
          { type: "math", latex: t`T_{n}(a) = f(a),\quad T_{n}'(a) = f'(a),\quad T_{n}''(a) = f''(a),\quad \ldots,\quad T_{n}^{(n)}(a) = f^{(n)}(a)` },
          {
            type: "p",
            text: "The factorials come from differentiating. The k-th derivative of (x − a)ᵏ is k!, so the coefficient must be f⁽ᵏ⁾(a)/k! for the k-th derivative to come out as f⁽ᵏ⁾(a). Notice that T₁ is exactly the tangent line: a Taylor polynomial is a tangent line that keeps improving as you add more derivatives.",
          },
          {
            type: "figure",
            image: { src: "/images/blog-taylor-tangent.webp", alt: "An exponential curve with a tangent line and two dashed higher-degree approximations starting at the same marked point, each bending closer to the curve", width: 1536, height: 1024, caption: "The tangent line (T₁) is the first approximation. Each extra term bends the polynomial closer to the curve." },
          },
        ],
      },
      {
        id: "maclaurin",
        heading: "Maclaurin polynomials: the case a = 0",
        blocks: [
          { type: "p", text: "A Maclaurin polynomial is simply a Taylor polynomial centered at 0. The powers of (x − a) become plain powers of x:" },
          { type: "math", latex: t`M_{n}(x) = f(0) + f'(0)\,x + \frac{f''(0)}{2!}x^{2} + \cdots + \frac{f^{(n)}(0)}{n!}x^{n}` },
          { type: "p", text: "A few Maclaurin polynomials are used so often that they are worth knowing by heart:" },
          {
            type: "list",
            items: [
              "eˣ ≈ 1 + x + x²/2! + x³/3! + ⋯ + xⁿ/n!",
              "sin x ≈ x − x³/3! + x⁵/5! − ⋯ (odd powers only)",
              "cos x ≈ 1 − x²/2! + x⁴/4! − ⋯ (even powers only)",
              "ln(1 + x) ≈ x − x²/2 + x³/3 − x⁴/4 + ⋯",
              "1/(1 − x) ≈ 1 + x + x² + x³ + ⋯ + xⁿ",
            ],
          },
          {
            type: "p",
            text: "Odd functions such as sin x have only odd powers, and even functions such as cos x have only even powers, because every other derivative is zero at 0.",
          },
          {
            type: "figure",
            image: { src: "/images/blog-taylor-sine.webp", alt: "A sine-shaped curve with several dashed polynomial approximations that all pass through the marked center point on the axis", width: 1536, height: 1024, caption: "Every Maclaurin polynomial passes through the center point and matches the curve's slope there; the higher the degree, the longer it follows the curve." },
          },
        ],
      },
      {
        id: "method",
        heading: "How to find a Taylor polynomial, step by step",
        blocks: [
          {
            type: "list",
            items: [
              "Step 1: Identify f, the center a and the degree n you need.",
              "Step 2: Find the derivatives f′, f″, …, f⁽ⁿ⁾. Look for a pattern; it often saves work.",
              "Step 3: Evaluate f and each derivative at x = a.",
              "Step 4: Divide the k-th value by k! to get the coefficient of (x − a)ᵏ.",
              "Step 5: Write T_n(x) as the sum of the terms, keeping the powers of (x − a) unexpanded.",
              "Step 6: Sense check. T_n(a) must equal f(a), and T₁ must be the tangent line at a.",
            ],
          },
          {
            type: "p",
            text: "A table with columns k, f⁽ᵏ⁾(x), f⁽ᵏ⁾(a) and f⁽ᵏ⁾(a)/k! keeps the work organised. The calculator builds exactly that table for any function and center; to check your own working, use",
            link: { href: "/taylor-series-calculator", label: "the Taylor series calculator" },
          },
        ],
      },
      {
        id: "center",
        heading: "Choosing the center",
        blocks: [
          {
            type: "p",
            text: "A Taylor polynomial is most accurate near its center and usually gets worse as you move away. So pick a center close to the x-values you care about, where f and its derivatives are easy to evaluate exactly:",
          },
          {
            type: "list",
            items: [
              "To estimate √4.1, center √x at a = 4, because √4 = 2 is known exactly.",
              "To work with ln x, center at a = 1, because ln 1 = 0. (ln x cannot be centered at 0: it is undefined there.)",
              "For eˣ, sin x and cos x near 0, use the Maclaurin polynomial.",
            ],
          },
          {
            type: "p",
            text: "If f or one of its derivatives is undefined at a, there is no Taylor polynomial at that center, and you must choose another.",
          },
          {
            type: "p",
            text: "Every coefficient needs a higher derivative evaluated at the center, so fluent differentiation is the real skill here. For a refresher on the rules, read",
            link: { href: "/blog/how-to-find-the-derivative-of-a-function", label: "How to Find the Derivative of a Function" },
          },
        ],
      },
      {
        id: "error",
        heading: "How accurate is a Taylor polynomial?",
        blocks: [
          {
            type: "p",
            text: "The error R_n(x) = f(x) − T_n(x) is called the remainder. Taylor's theorem gives a bound for it (the Lagrange error bound): if |f⁽ⁿ⁺¹⁾| ≤ M between a and x, then",
          },
          { type: "math", latex: t`\left|R_{n}(x)\right| \le \frac{M\,\left|x - a\right|^{n+1}}{(n + 1)!}` },
          {
            type: "p",
            text: "Two things make the error small: x close to a, which makes |x − a|ⁿ⁺¹ tiny, and a higher degree n, because (n + 1)! grows very fast. For example, T₄ for eˣ at x = 0.1 is accurate to about 10⁻⁷.",
          },
        ],
      },
      {
        id: "series",
        heading: "Taylor polynomial vs Taylor series",
        blocks: [
          {
            type: "p",
            text: "A Taylor polynomial stops at degree n. A Taylor series keeps going forever: it is the limit of T_n as n → ∞. For eˣ, sin x and cos x the series equals the function for every x. For others, such as ln(1 + x) and 1/(1 − x), the series only converges on an interval (here −1 < x ≤ 1 and −1 < x < 1), and outside it adding more terms makes things worse, not better.",
          },
          {
            type: "p",
            text: "Taylor polynomials are also a fast way to evaluate 0/0 limits: replace the top and bottom by their first few terms and cancel. Compare that approach with",
            link: { href: "/blog/lhopitals-rule-explained-with-examples", label: "L'Hôpital's Rule Explained With Examples" },
          },
        ],
      },
      {
        id: "mistakes",
        heading: "Common mistakes to avoid",
        blocks: [
          {
            type: "list",
            items: [
              "Forgetting the factorials. The coefficient is f⁽ᵏ⁾(a)/k!, not f⁽ᵏ⁾(a).",
              "Evaluating the derivatives at x instead of at a. The coefficients must be numbers.",
              "Writing xᵏ instead of (x − a)ᵏ when the center is not 0.",
              "Miscounting the degree. sin x has no x⁴ term, so T₃ and T₄ are the same polynomial x − x³/6.",
              "Using the polynomial far from the center, where the error can be large.",
              "Choosing a center where f is undefined, such as a = 0 for ln x or √x.",
            ],
          },
        ],
      },
    ],
    examples: [
      {
        title: "Maclaurin polynomial of eˣ",
        problem: t`f(x) = e^{x},\ a = 0,\ n = 4`,
        steps: [
          { text: "Every derivative of eˣ is eˣ, and e⁰ = 1, so f⁽ᵏ⁾(0) = 1 for every k." },
          { text: "Divide each by k!:", math: t`T_{4}(x) = 1 + x + \frac{x^{2}}{2} + \frac{x^{3}}{6} + \frac{x^{4}}{24}` },
          { text: "At x = 1 this gives 1 + 1 + 0.5 + 0.1667 + 0.0417 ≈ 2.7083, already close to e ≈ 2.7183." },
        ],
        answer: t`T_{4}(x) = 1 + x + \frac{x^{2}}{2} + \frac{x^{3}}{6} + \frac{x^{4}}{24}`,
        check: { operation: "taylor", expression: "e^x", point: "0", order: 4, expected: "1 + x + x^2/2 + x^3/6 + x^4/24" },
      },
      {
        title: "Maclaurin polynomial of sin x",
        problem: t`f(x) = \sin x,\ a = 0,\ n = 5`,
        steps: [
          { text: "The derivatives cycle: sin x, cos x, −sin x, −cos x, sin x, cos x. At 0 they are 0, 1, 0, −1, 0, 1." },
          { text: "Only the odd terms survive:", math: t`T_{5}(x) = x - \frac{x^{3}}{3!} + \frac{x^{5}}{5!} = x - \frac{x^{3}}{6} + \frac{x^{5}}{120}` },
          { text: "T₅(0.5) = 0.4794271, while sin 0.5 = 0.4794255: correct to six decimal places." },
        ],
        answer: t`T_{5}(x) = x - \frac{x^{3}}{6} + \frac{x^{5}}{120}`,
        check: { operation: "taylor", expression: "sin(x)", point: "0", order: 5, expected: "x - x^3/6 + x^5/120" },
      },
      {
        title: "Maclaurin polynomial of ln(1 + x)",
        problem: t`f(x) = \ln(1 + x),\ a = 0,\ n = 4`,
        steps: [
          { text: "Differentiate:", math: t`f' = \frac{1}{1 + x},\quad f'' = -\frac{1}{(1 + x)^{2}},\quad f''' = \frac{2}{(1 + x)^{3}},\quad f^{(4)} = -\frac{6}{(1 + x)^{4}}` },
          { text: "At 0: f(0) = 0, then 1, −1, 2, −6. Dividing by 1!, 2!, 3!, 4! gives 1, −1/2, 1/3, −1/4:", math: t`T_{4}(x) = x - \frac{x^{2}}{2} + \frac{x^{3}}{3} - \frac{x^{4}}{4}` },
          { text: "T₄(0.1) = 0.0953083, close to ln 1.1 = 0.0953102." },
        ],
        answer: t`T_{4}(x) = x - \frac{x^{2}}{2} + \frac{x^{3}}{3} - \frac{x^{4}}{4}`,
        check: { operation: "taylor", expression: "ln(1 + x)", point: "0", order: 4, expected: "x - x^2/2 + x^3/3 - x^4/4" },
      },
      {
        title: "A shortcut by substitution: e²ˣ",
        problem: t`f(x) = e^{2x},\ a = 0,\ n = 3`,
        steps: [
          { text: "Instead of differentiating, replace x by 2x in the Maclaurin polynomial of eˣ:", math: t`1 + (2x) + \frac{(2x)^{2}}{2} + \frac{(2x)^{3}}{6}` },
          { text: "Simplify:", math: t`T_{3}(x) = 1 + 2x + 2x^{2} + \frac{4x^{3}}{3}` },
          { text: "Check with derivatives: f⁽ᵏ⁾(0) = 2ᵏ, so the x³ coefficient is 8/3! = 4/3. Same answer." },
        ],
        answer: t`T_{3}(x) = 1 + 2x + 2x^{2} + \frac{4}{3}x^{3}`,
        check: { operation: "taylor", expression: "e^(2x)", point: "0", order: 3, expected: "1 + 2x + 2x^2 + 4x^3/3" },
      },
      {
        title: "Estimating √4.1 with a Taylor polynomial",
        problem: t`f(x) = \sqrt{x},\ a = 4,\ n = 2`,
        steps: [
          { text: "Center at 4, where √4 = 2 is exact:", math: t`f(4) = 2,\quad f'(x) = \frac{1}{2\sqrt{x}} \Rightarrow f'(4) = \frac{1}{4},\quad f''(x) = -\frac{1}{4x^{3/2}} \Rightarrow f''(4) = -\frac{1}{32}` },
          { text: "Divide f″(4) by 2! to get −1/64:", math: t`T_{2}(x) = 2 + \frac{x - 4}{4} - \frac{(x - 4)^{2}}{64}` },
          { text: "At x = 4.1: 2 + 0.025 − 0.00015625 = 2.02484375. The true value is √4.1 = 2.0248457, so the error is about 2 × 10⁻⁶." },
        ],
        answer: t`T_{2}(x) = 2 + \frac{x - 4}{4} - \frac{(x - 4)^{2}}{64},\quad \sqrt{4.1} \approx 2.024844`,
        check: { operation: "taylor", expression: "sqrt(x)", point: "4", order: 2, expected: "2 + (x - 4)/4 - (x - 4)^2/64" },
      },
      {
        title: "sin x centered at π/2",
        problem: t`f(x) = \sin x,\ a = \tfrac{\pi}{2},\ n = 4`,
        steps: [
          { text: "At π/2 the derivatives sin, cos, −sin, −cos, sin take the values 1, 0, −1, 0, 1." },
          { text: "Only the even terms survive, now in powers of (x − π/2):", math: t`T_{4}(x) = 1 - \frac{\left(x - \frac{\pi}{2}\right)^{2}}{2} + \frac{\left(x - \frac{\pi}{2}\right)^{4}}{24}` },
          { text: "This is the Maclaurin polynomial of cos, shifted, because sin x = cos(x − π/2)." },
        ],
        answer: t`T_{4}(x) = 1 - \frac{1}{2}\left(x - \tfrac{\pi}{2}\right)^{2} + \frac{1}{24}\left(x - \tfrac{\pi}{2}\right)^{4}`,
        check: { operation: "taylor", expression: "sin(x)", point: "pi/2", order: 4, expected: "1 - (x - pi/2)^2/2 + (x - pi/2)^4/24" },
      },
      {
        title: "Re-centering a polynomial",
        problem: t`f(x) = x^{3} - 2x + 1,\ a = 1,\ n = 3`,
        steps: [
          { text: "Evaluate at 1:", math: t`f(1) = 0,\quad f'(1) = 3(1)^{2} - 2 = 1,\quad f''(1) = 6(1) = 6,\quad f'''(1) = 6` },
          { text: "Divide by 0!, 1!, 2!, 3!:", math: t`T_{3}(x) = (x - 1) + 3(x - 1)^{2} + (x - 1)^{3}` },
          { text: "For a cubic, T₃ is not an approximation: it is the same polynomial, rewritten in powers of (x − 1). Expanding it gives back x³ − 2x + 1." },
        ],
        answer: t`T_{3}(x) = (x - 1) + 3(x - 1)^{2} + (x - 1)^{3}`,
        check: { operation: "taylor", expression: "x^3 - 2x + 1", point: "1", order: 3, expected: "(x - 1) + 3(x - 1)^2 + (x - 1)^3" },
      },
    ],
    faqs: [
      {
        q: "What is the formula for a Taylor polynomial?",
        a: "T_n(x) = Σ f⁽ᵏ⁾(a)/k! · (x − a)ᵏ for k = 0 to n: the value and the first n derivatives of f at the center a, each divided by k!.",
      },
      {
        q: "What is the difference between a Taylor and a Maclaurin polynomial?",
        a: "None, except the center. A Maclaurin polynomial is a Taylor polynomial centered at a = 0, so it uses powers of x instead of powers of (x − a).",
      },
      {
        q: "What is the difference between a Taylor polynomial and a Taylor series?",
        a: "A Taylor polynomial stops at a finite degree n and is an approximation. A Taylor series is the infinite sum, the limit as n → ∞, and may equal the function on an interval.",
      },
      {
        q: "Is the first-degree Taylor polynomial the tangent line?",
        a: "Yes. T₁(x) = f(a) + f′(a)(x − a) is exactly the equation of the tangent line at x = a. T₂ adds curvature, T₃ adds more, and so on.",
      },
      {
        q: "How do I know how many terms I need?",
        a: "Use the Lagrange error bound |Rₙ(x)| ≤ M|x − a|ⁿ⁺¹/(n + 1)!, where M bounds |f⁽ⁿ⁺¹⁾| between a and x, and increase n until the bound is smaller than the accuracy you need.",
      },
    ],
    calculator: { href: "/taylor-series-calculator", label: "Build any Taylor polynomial step by step with the Taylor Series Calculator" },
  },
  {
    slug: "how-to-find-limits-at-infinity-and-horizontal-asymptotes",
    titleClass: "text-blog-asymptote",
    image: { src: "/images/blog-limits-at-infinity.webp", alt: "A curve that falls from the upper left, dips below a dashed horizontal line, then levels off and approaches the line from below on the right", width: 1536, height: 1024, caption: "As x → ∞ the curve levels off towards the dashed line: a horizontal asymptote. Its height is the limit at infinity." },
    published: "2026-12-09",
    title: "How to Find Limits at Infinity and Horizontal Asymptotes",
    metaTitle: "How to Find Limits at Infinity and Horizontal Asymptotes",
    description:
      "Find limits at infinity and horizontal asymptotes step by step: degree rules, dividing by the highest power, square roots, ∞ − ∞ and eight worked examples.",
    intro:
      "What happens to a function when x gets very large, or very negative? Often the graph levels off and flattens towards a horizontal line: a horizontal asymptote. Finding it means finding a limit at infinity. This guide shows what limits at infinity mean, the quick degree rules for rational functions, the divide-by-the-highest-power method that explains them, and how to handle square roots, exponentials and ∞ − ∞ forms. Eight worked examples follow.",
    sections: [
      {
        id: "meaning",
        heading: "What is a limit at infinity?",
        blocks: [
          { type: "p", text: "The limit of f(x) as x → ∞ is L if f(x) gets as close to L as you like once x is large enough:" },
          { type: "math", latex: t`\lim_{x \to \infty} f(x) = L \quad\text{or}\quad \lim_{x \to -\infty} f(x) = L` },
          {
            type: "p",
            text: "∞ is not a number you substitute. x → ∞ describes a process: x growing without bound. The question is whether f(x) settles towards one value while that happens.",
          },
          {
            type: "p",
            text: "There are three possible outcomes: f(x) approaches a finite number L, f(x) grows without bound (the limit is ∞ or −∞), or f(x) keeps changing without settling, as sin x does (the limit does not exist).",
          },
        ],
      },
      {
        id: "asymptote",
        heading: "Horizontal asymptotes",
        blocks: [
          { type: "p", text: "The line y = L is a horizontal asymptote of the graph of f if" },
          { type: "math", latex: t`\lim_{x \to \infty} f(x) = L \quad\text{or}\quad \lim_{x \to -\infty} f(x) = L` },
          {
            type: "p",
            text: "So finding horizontal asymptotes just means computing two limits, one at ∞ and one at −∞. A function can have no horizontal asymptote, one, or two different ones (one on each side), but never more than two.",
          },
          {
            type: "p",
            text: "Unlike a vertical asymptote, a graph can cross its horizontal asymptote. x/(x² + 1) crosses y = 0 at x = 0, and still approaches it at both ends. The asymptote only describes what happens far out.",
          },
          {
            type: "figure",
            image: { src: "/images/blog-asymptote-crossing.webp", alt: "A curve that crosses a dashed horizontal line twice before settling towards it from above on the right", width: 1536, height: 1024, caption: "A graph may cross its horizontal asymptote, here twice, and still approach it as x → ∞." },
          },
        ],
      },
      {
        id: "basic-limits",
        heading: "The basic limits everything is built on",
        blocks: [
          { type: "p", text: "Almost every limit at infinity reduces to these facts. For any positive power p and constant c:" },
          { type: "math", latex: t`\lim_{x \to \pm\infty} \frac{c}{x^{p}} = 0,\qquad \lim_{x \to \infty} e^{-x} = 0,\qquad \lim_{x \to -\infty} e^{x} = 0` },
          {
            type: "p",
            text: "A fixed number divided by something huge is close to 0. The goal of every method below is to rewrite the function so that it is built from pieces like these.",
          },
        ],
      },
      {
        id: "rational",
        heading: "Rational functions: compare the degrees",
        blocks: [
          { type: "p", text: "For a rational function P(x)/Q(x), only the highest power on top and on the bottom matters far out. Compare the degrees:" },
          {
            type: "table",
            caption: "Limits of rational functions at infinity",
            headers: ["Degrees", "Limit as x → ±∞", "Horizontal asymptote"],
            rows: [
              [t`\deg P < \deg Q`, t`0`, t`y = 0`],
              [t`\deg P = \deg Q`, t`\dfrac{\text{leading coefficient of } P}{\text{leading coefficient of } Q}`, t`y = \dfrac{a}{b}`],
              [t`\deg P > \deg Q`, t`\pm\infty`, t`\text{none}`],
            ],
          },
          {
            type: "p",
            text: "The rule is quick, but always look at the signs of the leading terms, especially at −∞, where odd powers are negative. These rules are a shortcut for the method in the next section, which works even when the rules do not apply.",
          },
        ],
      },
      {
        id: "method",
        heading: "How to find a limit at infinity, step by step",
        blocks: [
          {
            type: "list",
            items: [
              "Step 1: Find the highest power of x in the denominator.",
              "Step 2: Divide every term in the numerator and the denominator by that power.",
              "Step 3: Use c/xᵖ → 0 to send every small term to 0.",
              "Step 4: Read off the limit from what is left. If it is a nonzero number over 0, the limit is ±∞.",
              "Step 5: For a horizontal asymptote, repeat as x → −∞. With square roots or exponentials, the answer can differ.",
            ],
          },
          { type: "p", text: "For example, dividing by x²:" },
          { type: "math", latex: t`\lim_{x \to \infty} \frac{3x^{2} - 5x + 1}{2x^{2} + 7} = \lim_{x \to \infty} \frac{3 - \frac{5}{x} + \frac{1}{x^{2}}}{2 + \frac{7}{x^{2}}} = \frac{3 - 0 + 0}{2 + 0} = \frac{3}{2}` },
          {
            type: "p",
            text: "To check your own working, or to see every step for a harder limit, use",
            link: { href: "/limit-calculator", label: "the limit calculator" },
          },
        ],
      },
      {
        id: "roots",
        heading: "Square roots: why ∞ and −∞ can differ",
        blocks: [
          {
            type: "p",
            text: "With a square root, divide by the highest power inside the root too, but remember that √(x²) = |x|, not x:",
          },
          { type: "math", latex: t`\sqrt{x^{2} + 1} = |x|\sqrt{1 + \frac{1}{x^{2}}},\qquad |x| = \begin{cases} x, & x \to \infty \\ -x, & x \to -\infty \end{cases}` },
          {
            type: "p",
            text: "That sign is why a function such as (2x − 1)/√(x² + 1) has two horizontal asymptotes, y = 2 on the right and y = −2 on the left.",
          },
        ],
      },
      {
        id: "other-forms",
        heading: "Exponentials, arctan and ∞ − ∞",
        blocks: [
          {
            type: "list",
            items: [
              "Exponentials: eˣ → ∞ as x → ∞ but eˣ → 0 as x → −∞, so eˣ has the asymptote y = 0 on the left only.",
              "Inverse tangent: arctan x → π/2 as x → ∞ and → −π/2 as x → −∞, giving two horizontal asymptotes.",
              "∞ − ∞: a difference such as √(x² + x) − x is indeterminate. Multiply by the conjugate to turn it into a fraction, then divide by the highest power.",
              "Growth rates: as x → ∞, ln x grows slower than any power xᵖ, and any power grows slower than eˣ. So ln(x)/x → 0 and x²/eˣ → 0.",
            ],
          },
          {
            type: "p",
            text: "Growth-rate limits such as x²/eˣ are ∞/∞ forms, and are often easiest with",
            link: { href: "/blog/lhopitals-rule-explained-with-examples", label: "L'Hôpital's rule" },
          },
          {
            type: "p",
            text: "When a function oscillates, such as sin(x)/x, the algebra does not help. Trap it between two simpler functions instead, using",
            link: { href: "/blog/squeeze-theorem-explained-with-examples", label: "the squeeze theorem" },
          },
        ],
      },
      {
        id: "slant",
        heading: "Slant asymptotes",
        blocks: [
          {
            type: "p",
            text: "If the top of a rational function has degree exactly one more than the bottom, there is no horizontal asymptote, but the graph approaches a slanted line y = mx + b. Find it with polynomial long division:",
          },
          { type: "math", latex: t`\frac{x^{2} + 1}{x - 1} = x + 1 + \frac{2}{x - 1}` },
          {
            type: "p",
            text: "The remainder 2/(x − 1) → 0 as x → ±∞, so the graph approaches the line y = x + 1. In limit form, f(x) − (x + 1) → 0.",
          },
          {
            type: "figure",
            image: { src: "/images/blog-slant-asymptote.webp", alt: "A rational function with two branches separated by a dashed vertical asymptote, both hugging a dashed diagonal line at the far ends", width: 1536, height: 1024, caption: "A slant asymptote: far out, both branches hug the diagonal line, while the dashed vertical line marks where the denominator is zero." },
          },
        ],
      },
      {
        id: "mistakes",
        heading: "Common mistakes to avoid",
        blocks: [
          {
            type: "list",
            items: [
              "Substituting ∞ as if it were a number. Expressions like ∞/∞ and ∞ − ∞ have no fixed value: they need rewriting.",
              "Forgetting to check x → −∞. Square roots, exponentials and arctan often have a different limit on the left.",
              "Writing √(x²) = x for negative x. It is |x|, which equals −x as x → −∞.",
              "Using the leading coefficients when the degrees are different. The ratio rule only applies when the degrees are equal.",
              "Thinking a graph can never cross its horizontal asymptote. It can, any number of times; the asymptote only describes the far ends.",
              "Saying ∞ − ∞ = 0. √(x² + x) − x tends to 1/2, not 0.",
            ],
          },
        ],
      },
    ],
    examples: [
      {
        title: "Equal degrees",
        problem: t`\lim_{x \to \infty} \frac{3x^{2} - 5x + 1}{2x^{2} + 7}`,
        steps: [
          { text: "Both top and bottom have degree 2. Divide every term by x²:", math: t`\frac{3 - \frac{5}{x} + \frac{1}{x^{2}}}{2 + \frac{7}{x^{2}}}` },
          { text: "The small terms go to 0, leaving the ratio of the leading coefficients, 3/2." },
          { text: "Since the same happens at −∞, the graph has the horizontal asymptote y = 3/2 on both sides." },
        ],
        answer: t`\frac{3}{2}`,
        check: { operation: "limit", expression: "(3x^2 - 5x + 1)/(2x^2 + 7)", point: "inf", expected: "3/2" },
      },
      {
        title: "Bottom-heavy: the limit is 0",
        problem: t`\lim_{x \to \infty} \frac{4x + 1}{x^{2} - 3}`,
        steps: [
          { text: "The denominator has the higher degree. Divide by x²:", math: t`\frac{\frac{4}{x} + \frac{1}{x^{2}}}{1 - \frac{3}{x^{2}}} \to \frac{0}{1} = 0` },
          { text: "The horizontal asymptote is y = 0, the x-axis." },
        ],
        answer: t`0`,
        check: { operation: "limit", expression: "(4x + 1)/(x^2 - 3)", point: "inf", expected: "0" },
      },
      {
        title: "Watch the order and the signs",
        problem: t`\lim_{x \to \infty} \frac{6x^{2} + x}{3 - 2x^{2}}`,
        steps: [
          { text: "The leading term of the bottom is −2x², even though it is written last." },
          { text: "Divide by x²:", math: t`\frac{6 + \frac{1}{x}}{\frac{3}{x^{2}} - 2} \to \frac{6}{-2} = -3` },
        ],
        answer: t`-3`,
        check: { operation: "limit", expression: "(6x^2 + x)/(3 - 2x^2)", point: "inf", expected: "-3" },
      },
      {
        title: "A square root at −∞",
        problem: t`\lim_{x \to -\infty} \frac{2x - 1}{\sqrt{x^{2} + 1}}`,
        steps: [
          { text: "For x < 0, √(x² + 1) = |x|√(1 + 1/x²) = −x√(1 + 1/x²)." },
          { text: "Divide the top and the bottom by x. Because x is negative, the root divided by x is −√(1 + 1/x²):", math: t`\frac{2 - \frac{1}{x}}{-\sqrt{1 + \frac{1}{x^{2}}}} \to \frac{2}{-1} = -2` },
          { text: "As x → ∞ the same steps give +2, so this graph has two horizontal asymptotes: y = 2 on the right and y = −2 on the left." },
        ],
        answer: t`-2`,
        check: { operation: "limit", expression: "(2x - 1)/sqrt(x^2 + 1)", point: "-inf", expected: "-2" },
      },
      {
        title: "An ∞ − ∞ form: use the conjugate",
        problem: t`\lim_{x \to \infty} \left(\sqrt{x^{2} + x} - x\right)`,
        steps: [
          { text: "Multiply and divide by the conjugate √(x² + x) + x:", math: t`\frac{(x^{2} + x) - x^{2}}{\sqrt{x^{2} + x} + x} = \frac{x}{\sqrt{x^{2} + x} + x}` },
          { text: "Divide top and bottom by x (positive here):", math: t`\frac{1}{\sqrt{1 + \frac{1}{x}} + 1} \to \frac{1}{1 + 1} = \frac{1}{2}` },
          { text: "Not 0: the two huge terms differ by an amount that settles at 1/2." },
        ],
        answer: t`\frac{1}{2}`,
        check: { operation: "limit", expression: "sqrt(x^2 + x) - x", point: "inf", expected: "1/2" },
      },
      {
        title: "Exponential decay",
        problem: t`\lim_{x \to \infty} e^{-x}`,
        steps: [
          { text: "e^(−x) = 1/eˣ, and eˣ grows without bound, so 1/eˣ → 0." },
          { text: "As x → −∞, e^(−x) grows without bound instead. So y = 0 is a horizontal asymptote on the right only." },
        ],
        answer: t`0`,
        check: { operation: "limit", expression: "e^(-x)", point: "inf", expected: "0" },
      },
      {
        title: "Inverse tangent: two asymptotes",
        problem: t`\lim_{x \to \infty} \arctan x`,
        steps: [
          { text: "tan θ grows without bound as θ approaches π/2 from below, so its inverse approaches π/2 as x → ∞." },
          { text: "By symmetry, arctan x → −π/2 as x → −∞. The graph has the asymptotes y = π/2 and y = −π/2." },
        ],
        answer: t`\frac{\pi}{2}`,
        check: { operation: "limit", expression: "atan(x)", point: "inf", expected: "pi/2" },
      },
      {
        title: "A slant asymptote",
        problem: t`f(x) = \frac{x^{2} + 1}{x - 1}`,
        steps: [
          { text: "The top has degree one more than the bottom, so f(x) → ∞ and there is no horizontal asymptote." },
          { text: "Long division gives x + 1 with remainder 2:", math: t`f(x) = x + 1 + \frac{2}{x - 1}` },
          { text: "The gap between f and the line y = x + 1 tends to 0:", math: t`\lim_{x \to \infty} \left[f(x) - (x + 1)\right] = \lim_{x \to \infty} \frac{2}{x - 1} = 0` },
        ],
        answer: t`\text{slant asymptote } y = x + 1`,
        check: { operation: "limit", expression: "(x^2 + 1)/(x - 1) - (x + 1)", point: "inf", expected: "0" },
      },
    ],
    faqs: [
      {
        q: "How do you find a horizontal asymptote?",
        a: "Compute the limits of f(x) as x → ∞ and as x → −∞. Each finite answer L gives a horizontal asymptote y = L.",
      },
      {
        q: "What is the shortcut for rational functions?",
        a: "Compare degrees. Bottom higher: the limit is 0. Equal: the ratio of the leading coefficients. Top higher: the limit is ±∞ and there is no horizontal asymptote.",
      },
      {
        q: "Can a function have two different horizontal asymptotes?",
        a: "Yes, one at each end. (2x − 1)/√(x² + 1) approaches 2 on the right and −2 on the left, and arctan x approaches π/2 and −π/2.",
      },
      {
        q: "Can a graph cross its horizontal asymptote?",
        a: "Yes. A horizontal asymptote only describes what happens as x → ±∞. x/(x² + 1) crosses y = 0 at the origin and still approaches it at both ends.",
      },
      {
        q: "What is the difference between a horizontal and a slant asymptote?",
        a: "A horizontal asymptote is a flat line y = L. A slant asymptote is a tilted line y = mx + b, which appears for rational functions whose top has degree exactly one more than the bottom.",
      },
    ],
    calculator: { href: "/limit-calculator", label: "Find any limit at infinity step by step with the Limit Calculator" },
  },
  {
    slug: "how-to-solve-optimization-problems-in-calculus",
    titleClass: "text-blog-optimization",
    image: { src: "/images/blog-optimization.webp", alt: "A square sheet with its four corners cut out and dashed fold lines, a curve with one peak, and the open-top box made by folding up the sides", width: 1536, height: 1024, caption: "Cut the corners too small and the box is shallow; cut them too large and the base shrinks. The volume peaks at one cut size in between." },
    published: "2026-12-13",
    title: "How to Solve Optimization Problems in Calculus",
    metaTitle: "How to Solve Optimization Problems in Calculus (Examples)",
    description:
      "Solve calculus optimization problems step by step: set up the objective and constraint, find the domain, use critical points and check the answer. 7 examples.",
    intro:
      "What dimensions give the largest area for a fixed length of fence? How should a can be shaped to use the least metal? Optimization problems ask for the best value of a quantity, and calculus finds it with critical points. This guide gives a step-by-step method that works for every optimization problem, shows how to turn a word problem into a function, explains how to be sure you have the maximum or minimum, and works through seven classic examples.",
    sections: [
      {
        id: "what",
        heading: "What is an optimization problem?",
        blocks: [
          {
            type: "p",
            text: "An optimization problem asks for the largest or smallest value of some quantity: the most area, the least cost, the shortest distance, the greatest profit. The quantity being maximized or minimized is called the objective function.",
          },
          {
            type: "p",
            text: "Usually the objective depends on two or more variables that are tied together by a condition, called the constraint: a fixed perimeter, a fixed volume, a point that must lie on a curve. The constraint is what lets you write the objective as a function of one variable, so that ordinary derivatives can find its maximum or minimum.",
          },
          { type: "math", latex: t`\text{maximize or minimize } f(x) \quad \text{for } x \text{ in its domain}` },
        ],
      },
      {
        id: "method",
        heading: "How to solve optimization problems, step by step",
        blocks: [
          {
            type: "list",
            items: [
              "Step 1: Read the problem and draw a picture. Label every quantity that can change with a variable.",
              "Step 2: Write the objective: a formula for the quantity to maximize or minimize, such as A = xy.",
              "Step 3: Write the constraint: the equation that links the variables, such as 2x + 2y = 100.",
              "Step 4: Use the constraint to eliminate all but one variable, so the objective becomes f(x).",
              "Step 5: Find the domain of f from the physical situation: lengths must be positive, a cut cannot be wider than the sheet.",
              "Step 6: Find the critical points: solve f′(x) = 0 and note where f′ is undefined, keeping only points in the domain.",
              "Step 7: Confirm it is the absolute maximum or minimum (see the next section), then answer the question that was asked, with units.",
            ],
          },
          {
            type: "p",
            text: "Steps 2 to 5 turn the words into mathematics and are where most of the thinking is. Step 6 is the calculus you already know from finding critical points; for a refresher on that step, read",
            link: { href: "/blog/how-to-find-critical-points-and-classify-them", label: "How to Find Critical Points and Classify Them" },
          },
        ],
      },
      {
        id: "absolute",
        heading: "Making sure it is the absolute maximum or minimum",
        blocks: [
          {
            type: "p",
            text: "Optimization needs the absolute (global) best value on the domain, not just a local one. Use whichever of these tests fits:",
          },
          {
            type: "list",
            items: [
              "Closed interval method: if the domain is a closed interval [a, b] and f is continuous, compare f at each critical point and at both endpoints. The largest value is the maximum, the smallest is the minimum.",
              "Only one critical point: if f has exactly one critical point on an interval and it is a local maximum (or minimum), it is the absolute maximum (or minimum) there.",
              "Sign of f′: if f′ > 0 to the left of c and f′ < 0 to the right everywhere in the domain, f(c) is the absolute maximum (reverse the signs for a minimum).",
              "Second derivative: if f″ < 0 on the whole domain, the graph is concave down everywhere, so any critical point is the absolute maximum (f″ > 0 everywhere gives a minimum).",
            ],
          },
          {
            type: "p",
            text: "On an open interval such as (0, ∞), there are no endpoints to compare, so look at what f does at the edges of the domain instead. If f → ∞ at both ends, a single critical point must be the minimum. Those end values are limits, worked out as in",
            link: { href: "/blog/how-to-find-limits-at-infinity-and-horizontal-asymptotes", label: "How to Find Limits at Infinity and Horizontal Asymptotes" },
          },
        ],
      },
      {
        id: "setups",
        heading: "Common types of optimization problems",
        blocks: [
          {
            type: "table",
            caption: "Typical objectives and constraints",
            headers: ["Problem", "Objective", "Constraint"],
            rows: [
              [t`\text{Fencing}`, t`A = xy`, t`2x + 2y = P`],
              [t`\text{Open box}`, t`V = x(L - 2x)^{2}`, t`0 < x < L/2`],
              [t`\text{Can or cylinder}`, t`S = 2\pi r^{2} + 2\pi r h`, t`\pi r^{2} h = V`],
              [t`\text{Closest point}`, t`D^{2} = (x - a)^{2} + (y - b)^{2}`, t`y = g(x)`],
              [t`\text{Revenue}`, t`R = p\,q`, t`q = \text{demand}(p)`],
            ],
          },
          {
            type: "p",
            text: "A useful trick for distance problems: minimize the squared distance D² instead of D. The square root is increasing, so both are smallest at the same point, and D² has no root to differentiate.",
          },
        ],
      },
      {
        id: "mistakes",
        heading: "Common mistakes to avoid",
        blocks: [
          {
            type: "list",
            items: [
              "Differentiating the objective while it still has two variables. Use the constraint first, so f depends on one variable only.",
              "Ignoring the domain. A critical point outside the physical range (a negative length, a cut wider than the sheet) is not an answer.",
              "Forgetting the endpoints on a closed interval. The best value can occur at an endpoint, not at a critical point.",
              "Stopping at x. The question may ask for the area, the dimensions or the cost, so finish by computing what was actually asked.",
              "Not checking that the critical point is a maximum and not a minimum (or the other way round).",
              "Leaving out units, or mixing units, such as centimetres for the radius and metres for the height.",
            ],
          },
        ],
      },
    ],
    examples: [
      {
        title: "The largest rectangle for a fixed fence",
        problem: t`\text{100 m of fence encloses a rectangle. Maximize its area.}`,
        steps: [
          { text: "Objective A = xy. Constraint 2x + 2y = 100, so y = 50 − x:", math: t`A(x) = x(50 - x),\quad 0 \le x \le 50` },
          { text: "Differentiate and solve:", math: t`A'(x) = 50 - 2x = 0 \;\Rightarrow\; x = 25` },
          { text: "Closed interval: A(0) = A(50) = 0 and A(25) = 625. So x = y = 25: the best rectangle is a square." },
        ],
        answer: t`25\ \text{m} \times 25\ \text{m},\quad A = 625\ \text{m}^{2}`,
        check: { operation: "critical-points", expression: "x(50 - x)", rangeMin: "0", rangeMax: "50", expected: "25" },
      },
      {
        title: "Fencing along a river",
        problem: t`\text{600 m of fence, three sides (the river is the fourth). Maximize the area.}`,
        steps: [
          { text: "Two sides of length x and one of length y: 2x + y = 600, so y = 600 − 2x:", math: t`A(x) = x(600 - 2x),\quad 0 \le x \le 300` },
          { text: "Differentiate:", math: t`A'(x) = 600 - 4x = 0 \;\Rightarrow\; x = 150` },
          { text: "Then y = 300 and A = 45 000 m². The endpoints give area 0, so this is the maximum. Here the best shape is not a square: the side along the river is twice as long." },
        ],
        answer: t`x = 150\ \text{m},\ y = 300\ \text{m},\quad A = 45\,000\ \text{m}^{2}`,
        check: { operation: "critical-points", expression: "x(600 - 2x)", rangeMin: "0", rangeMax: "300", expected: "150" },
      },
      {
        title: "An open box from a square sheet",
        problem: t`\text{Cut squares of side } x \text{ from the corners of a 30 cm sheet and fold up the sides.}`,
        steps: [
          { text: "The base is (30 − 2x) by (30 − 2x) and the height is x:", math: t`V(x) = x(30 - 2x)^{2},\quad 0 \le x \le 15` },
          { text: "Differentiate with the product rule and factor:", math: t`V'(x) = (30 - 2x)^{2} - 4x(30 - 2x) = (30 - 2x)(30 - 6x)` },
          { text: "V′ = 0 at x = 5 and at x = 15. But x = 15 is an endpoint where V = 0 (nothing is left of the base)." },
          { text: "Compare: V(0) = V(15) = 0 and V(5) = 5 · 20² = 2000. So cut 5 cm squares." },
        ],
        answer: t`x = 5\ \text{cm},\quad V = 2000\ \text{cm}^{3}`,
        check: { operation: "critical-points", expression: "x(30 - 2x)^2", rangeMin: "0", rangeMax: "15", expected: "5, 15" },
      },
      {
        title: "The smallest perimeter for a fixed area",
        problem: t`\text{A rectangle has area } 64\ \text{m}^{2}. \text{ Minimize its perimeter.}`,
        steps: [
          { text: "xy = 64, so y = 64/x:", math: t`P(x) = 2x + \frac{128}{x},\quad x > 0` },
          { text: "Differentiate:", math: t`P'(x) = 2 - \frac{128}{x^{2}} = 0 \;\Rightarrow\; x^{2} = 64 \;\Rightarrow\; x = 8` },
          { text: "x = −8 is outside the domain. P → ∞ as x → 0⁺ and as x → ∞, and P″(x) = 256/x³ > 0, so x = 8 is the minimum: an 8 × 8 square with P = 32 m." },
        ],
        answer: t`8\ \text{m} \times 8\ \text{m},\quad P = 32\ \text{m}`,
        check: { operation: "critical-points", expression: "2x + 128/x", rangeMin: "0", rangeMax: "64", expected: "8" },
      },
      {
        title: "The can that uses the least metal",
        problem: t`\text{A closed cylinder holds } 1000\ \text{cm}^{3}. \text{ Minimize its surface area.}`,
        steps: [
          { text: "Constraint πr²h = 1000 gives h = 1000/(πr²). Substitute into S = 2πr² + 2πrh:", math: t`S(r) = 2\pi r^{2} + \frac{2000}{r},\quad r > 0` },
          { text: "Differentiate:", math: t`S'(r) = 4\pi r - \frac{2000}{r^{2}} = 0 \;\Rightarrow\; r^{3} = \frac{500}{\pi} \;\Rightarrow\; r = \sqrt[3]{\frac{500}{\pi}} \approx 5.42\ \text{cm}` },
          { text: "S″(r) = 4π + 4000/r³ > 0, so this is the minimum. Then h = 1000/(πr²) ≈ 10.84 cm." },
          { text: "Notice h = 2r: the most economical can is exactly as tall as it is wide." },
        ],
        answer: t`r = \sqrt[3]{500/\pi} \approx 5.42\ \text{cm},\quad h = 2r \approx 10.84\ \text{cm}`,
        check: { operation: "critical-points", expression: "2 pi x^2 + 2000/x", rangeMin: "0", rangeMax: "20", expected: "(500/pi)^(1/3)" },
      },
      {
        title: "The closest point on a curve",
        problem: t`\text{Find the point on } y = \sqrt{x} \text{ closest to } (3, 0).`,
        steps: [
          { text: "Minimize the squared distance, with y² = x:", math: t`D^{2}(x) = (x - 3)^{2} + \left(\sqrt{x}\right)^{2} = (x - 3)^{2} + x,\quad x \ge 0` },
          { text: "Differentiate:", math: t`\frac{d}{dx}D^{2} = 2(x - 3) + 1 = 0 \;\Rightarrow\; x = \frac{5}{2}` },
          { text: "D² is a parabola opening upward, so this is the minimum. The point is (5/2, √(5/2)), at distance √(11/4) = √11/2 ≈ 1.66." },
        ],
        answer: t`\left(\tfrac{5}{2}, \sqrt{\tfrac{5}{2}}\right),\quad D = \tfrac{\sqrt{11}}{2}`,
        check: { operation: "critical-points", expression: "(x - 3)^2 + x", rangeMin: "0", rangeMax: "10", expected: "5/2" },
      },
      {
        title: "Maximizing revenue",
        problem: t`\text{At price } p \text{ dollars, } q = 200 - 4p \text{ items sell. Maximize revenue.}`,
        steps: [
          { text: "Revenue is price times quantity:", math: t`R(p) = p(200 - 4p),\quad 0 \le p \le 50` },
          { text: "Differentiate:", math: t`R'(p) = 200 - 8p = 0 \;\Rightarrow\; p = 25` },
          { text: "At p = 25, q = 100 items sell and R = 2500 dollars. R(0) = R(50) = 0, so this is the maximum." },
        ],
        answer: t`p = \$25,\quad R = \$2500`,
        check: { operation: "critical-points", expression: "x(200 - 4x)", rangeMin: "0", rangeMax: "50", expected: "25" },
      },
    ],
    faqs: [
      {
        q: "What are the steps to solve an optimization problem?",
        a: "Draw and label a picture, write the objective and the constraint, use the constraint to get a function of one variable, find its domain, solve f′(x) = 0, confirm the absolute maximum or minimum, and answer the question with units.",
      },
      {
        q: "What is the difference between the objective and the constraint?",
        a: "The objective is the quantity you want to make as large or as small as possible, such as area. The constraint is the fixed condition that links the variables, such as a perimeter of 100 m.",
      },
      {
        q: "How do I know whether the critical point is a maximum or a minimum?",
        a: "Compare values at the critical points and endpoints on a closed interval, or use the first or second derivative test. If there is only one critical point and it is a local maximum, it is also the absolute maximum on that interval.",
      },
      {
        q: "Why do optimization answers so often come out as squares?",
        a: "Symmetry. When nothing distinguishes the two sides, as with a plain rectangle and a fixed perimeter, the best shape treats them equally. Add an asymmetry, like a river along one side, and the answer changes.",
      },
      {
        q: "Can the maximum be at an endpoint?",
        a: "Yes. On a closed interval the absolute maximum or minimum can occur at an endpoint, which is why the closed interval method compares the endpoint values too.",
      },
    ],
    calculator: { href: "/critical-points-calculator", label: "Find and classify the critical points of your objective function" },
  },
  {
    slug: "clairauts-theorem-explained",
    titleClass: "text-blog-clairaut",
    image: { src: "/images/blog-clairaut.webp", alt: "A saddle-shaped wireframe surface with one marked point, two pairs of arrows along perpendicular directions and a dashed loop around the point", width: 1536, height: 1024, caption: "At a point on a smooth surface, the twist measured along x then y equals the twist measured along y then x: f_xy = f_yx." },
    published: "2026-12-17",
    title: "Clairaut's Theorem Explained: When Are Mixed Partials Equal?",
    metaTitle: "Clairaut's Theorem Explained: When Are Mixed Partials Equal?",
    description:
      "Clairaut's theorem says f_xy = f_yx when the mixed partials are continuous. Learn what it means, why it works, when it fails, and seven worked examples.",
    intro:
      "Differentiate f(x, y) with respect to x and then y, or with respect to y and then x: do you get the same answer? Almost always, yes, and Clairaut's theorem (also called Schwarz's theorem) says exactly when. This guide explains the statement and its notation, why the order does not matter, the one condition that must hold, a famous function where it fails, and how the theorem is used, with seven worked examples.",
    sections: [
      {
        id: "statement",
        heading: "What Clairaut's theorem says",
        blocks: [
          {
            type: "p",
            text: "Let f be a function of x and y defined on an open disk around the point (a, b). If the mixed partial derivatives f_xy and f_yx are both continuous on that disk, then they are equal at (a, b):",
          },
          { type: "math", latex: t`f_{xy}(a, b) = f_{yx}(a, b) \qquad\text{that is}\qquad \frac{\partial^{2} f}{\partial y\,\partial x} = \frac{\partial^{2} f}{\partial x\,\partial y}` },
          {
            type: "p",
            text: "In words: when the second partial derivatives are continuous, the order in which you take the two partial derivatives does not matter. Polynomials, exponentials, sines, cosines, logarithms and their combinations all satisfy the condition wherever they are defined, so for nearly every function in a calculus course f_xy = f_yx.",
          },
        ],
      },
      {
        id: "notation",
        heading: "Reading the notation for mixed partials",
        blocks: [
          {
            type: "p",
            text: "The two common notations list the variables in opposite orders, which is the most frequent source of confusion:",
          },
          {
            type: "list",
            items: [
              "Subscripts read left to right: f_xy means differentiate with respect to x first, then y.",
              "Leibniz notation reads right to left, from the inside out: ∂²f/∂y∂x means ∂/∂y of ∂f/∂x, so x first, then y. This is f_xy.",
              "f_xx and f_yy are not mixed partials: they differentiate twice in the same variable.",
            ],
          },
          {
            type: "p",
            text: "Clairaut's theorem is what makes this confusion harmless in practice: for continuous mixed partials, both orders give the same function. To compute and compare both orders for any function, use",
            link: { href: "/clairauts-theorem-calculator", label: "the Clairaut's theorem calculator" },
          },
        ],
      },
      {
        id: "method",
        heading: "How to check Clairaut's theorem, step by step",
        blocks: [
          {
            type: "list",
            items: [
              "Step 1: Find f_x by differentiating with respect to x, treating y as a constant.",
              "Step 2: Differentiate f_x with respect to y to get f_xy.",
              "Step 3: Find f_y by differentiating with respect to y, treating x as a constant.",
              "Step 4: Differentiate f_y with respect to x to get f_yx.",
              "Step 5: Simplify both and compare. Check that they are continuous near the point you care about.",
            ],
          },
          {
            type: "p",
            text: "If you only need the mixed partial, the theorem lets you pick whichever order is easier and skip the other. For more on computing partial derivatives one stage at a time, see",
            link: { href: "/mixed-partial-derivative-calculator", label: "the mixed partial derivative calculator" },
          },
        ],
      },
      {
        id: "why",
        heading: "Why the order does not matter",
        blocks: [
          {
            type: "p",
            text: "Both mixed partials come from the same difference quotient. Step h in x and k in y, and look at the corners of the small rectangle:",
          },
          { type: "math", latex: t`\Delta(h, k) = \frac{f(a + h, b + k) - f(a + h, b) - f(a, b + k) + f(a, b)}{h\,k}` },
          {
            type: "p",
            text: "Group the four terms one way and Δ is a difference of x-slopes taken at two y-values, which tends to f_xy. Group them the other way and it is a difference of y-slopes at two x-values, which tends to f_yx. Δ treats x and y symmetrically. With continuous mixed partials (applying the mean value theorem twice), both limits are the same number.",
          },
          {
            type: "p",
            text: "Geometrically, f_xy measures the twist of the surface z = f(x, y): how fast the slope in the x direction changes as you move in the y direction. Clairaut's theorem says this twist looks the same from both directions. For more on that picture, read",
            link: { href: "/blog/what-partial-derivatives-mean-geometrically", label: "What Partial Derivatives Mean Geometrically" },
          },
        ],
      },
      {
        id: "counterexample",
        heading: "When mixed partials are not equal",
        blocks: [
          {
            type: "p",
            text: "The condition matters. The classic counterexample is",
          },
          { type: "math", latex: t`f(x, y) = \begin{cases} \dfrac{xy\left(x^{2} - y^{2}\right)}{x^{2} + y^{2}}, & (x, y) \ne (0, 0) \\[2mm] 0, & (x, y) = (0, 0) \end{cases}` },
          {
            type: "p",
            text: "Along the y-axis, f_x(0, y) = −y, so f_xy(0, 0) = −1. Along the x-axis, f_y(x, 0) = x, so f_yx(0, 0) = 1. The mixed partials exist at the origin but are different, because they are not continuous there.",
          },
          { type: "math", latex: t`f_{xy}(0, 0) = -1 \ne 1 = f_{yx}(0, 0)` },
          {
            type: "p",
            text: "Away from the origin this f is a smooth fraction, so f_xy = f_yx everywhere else. Failures like this only happen at special points of piecewise-defined functions, never for the everyday functions you differentiate by the usual rules.",
          },
        ],
      },
      {
        id: "uses",
        heading: "Where Clairaut's theorem is used",
        blocks: [
          {
            type: "list",
            items: [
              "Saving work: compute the mixed partial in whichever order is easier.",
              "The second derivative test for f(x, y): D = f_xx f_yy − (f_xy)² uses a single mixed partial, which only makes sense because f_xy = f_yx.",
              "The Hessian matrix of second partials is symmetric, which is why it has real eigenvalues.",
              "Higher orders: f_xyy = f_yxy = f_yyx when the third partials are continuous, so only the number of x's and y's matters.",
              "Testing for an exact differential M dx + N dy: if it is the differential of some f, then M = f_x and N = f_y, so M_y = N_x by Clairaut's theorem.",
            ],
          },
        ],
      },
      {
        id: "mistakes",
        heading: "Common mistakes to avoid",
        blocks: [
          {
            type: "list",
            items: [
              "Reading ∂²f/∂y∂x as \"y first\". Leibniz notation works from the inside out, so it is x first.",
              "Forgetting to treat the other variable as a constant at each stage.",
              "Concluding that f_xy ≠ f_yx because the two answers look different. Simplify both, or compare them at a few points, before deciding.",
              "Assuming the theorem holds at every point of a piecewise function. Check continuity of the mixed partials at the special point.",
              "Confusing f_xy with f_x · f_y. The mixed partial is a second derivative, not a product of first derivatives.",
            ],
          },
        ],
      },
    ],
    examples: [
      {
        title: "A polynomial",
        problem: t`f(x, y) = x^{3}y^{2} + 4xy`,
        steps: [
          { text: "x first, then y:", math: t`f_{x} = 3x^{2}y^{2} + 4y \;\Rightarrow\; f_{xy} = 6x^{2}y + 4` },
          { text: "y first, then x:", math: t`f_{y} = 2x^{3}y + 4x \;\Rightarrow\; f_{yx} = 6x^{2}y + 4` },
          { text: "Equal, as polynomials always are." },
        ],
        answer: t`f_{xy} = f_{yx} = 6x^{2}y + 4`,
        check: { operation: "clairaut", expression: "x^3 y^2 + 4x y", variable: "x", variable2: "y", expected: "6x^2 y + 4" },
      },
      {
        title: "A sine of a product",
        problem: t`f(x, y) = \sin(xy)`,
        steps: [
          { text: "x first (chain rule), then y (product rule):", math: t`f_{x} = y\cos(xy) \;\Rightarrow\; f_{xy} = \cos(xy) - xy\sin(xy)` },
          { text: "y first, then x:", math: t`f_{y} = x\cos(xy) \;\Rightarrow\; f_{yx} = \cos(xy) - xy\sin(xy)` },
        ],
        answer: t`f_{xy} = f_{yx} = \cos(xy) - xy\sin(xy)`,
        check: { operation: "clairaut", expression: "sin(x y)", variable: "x", variable2: "y", expected: "cos(x y) - x y sin(x y)" },
      },
      {
        title: "An exponential",
        problem: t`f(x, y) = e^{x^{2}y}`,
        steps: [
          { text: "x first:", math: t`f_{x} = 2xy\,e^{x^{2}y} \;\Rightarrow\; f_{xy} = 2x\,e^{x^{2}y} + 2xy\cdot x^{2}e^{x^{2}y} = 2x\left(1 + x^{2}y\right)e^{x^{2}y}` },
          { text: "y first:", math: t`f_{y} = x^{2}e^{x^{2}y} \;\Rightarrow\; f_{yx} = 2x\,e^{x^{2}y} + x^{2}\cdot 2xy\,e^{x^{2}y} = 2x\left(1 + x^{2}y\right)e^{x^{2}y}` },
        ],
        answer: t`f_{xy} = f_{yx} = 2x\left(1 + x^{2}y\right)e^{x^{2}y}`,
        check: { operation: "clairaut", expression: "e^(x^2 y)", variable: "x", variable2: "y", expected: "2x (1 + x^2 y) e^(x^2 y)" },
      },
      {
        title: "Choosing the easier order",
        problem: t`f(x, y) = xy\ln x`,
        steps: [
          { text: "y first is easier, because y appears only as a factor:", math: t`f_{y} = x\ln x \;\Rightarrow\; f_{yx} = \ln x + 1` },
          { text: "x first needs the product rule, and gives the same result:", math: t`f_{x} = y\ln x + y \;\Rightarrow\; f_{xy} = \ln x + 1` },
        ],
        answer: t`f_{xy} = f_{yx} = \ln x + 1`,
        check: { operation: "clairaut", expression: "x y ln(x)", variable: "x", variable2: "y", expected: "ln(x) + 1" },
      },
      {
        title: "Distance from the origin",
        problem: t`f(x, y) = \sqrt{x^{2} + y^{2}}`,
        steps: [
          { text: "x first:", math: t`f_{x} = \frac{x}{\sqrt{x^{2} + y^{2}}} \;\Rightarrow\; f_{xy} = -\frac{xy}{\left(x^{2} + y^{2}\right)^{3/2}}` },
          { text: "By symmetry, f_y = y/√(x² + y²) and f_yx gives the same fraction." },
          { text: "The formula holds away from the origin, where f is smooth. At (0, 0) the first partials do not even exist." },
        ],
        answer: t`f_{xy} = f_{yx} = -\frac{xy}{\left(x^{2} + y^{2}\right)^{3/2}}`,
        check: { operation: "clairaut", expression: "sqrt(x^2 + y^2)", variable: "x", variable2: "y", expected: "-x y/(x^2 + y^2)^(3/2)" },
      },
      {
        title: "An inverse tangent",
        problem: t`f(x, y) = \arctan\!\left(\frac{y}{x}\right)`,
        steps: [
          { text: "x first:", math: t`f_{x} = -\frac{y}{x^{2} + y^{2}} \;\Rightarrow\; f_{xy} = -\frac{\left(x^{2} + y^{2}\right) - y\cdot 2y}{\left(x^{2} + y^{2}\right)^{2}} = \frac{y^{2} - x^{2}}{\left(x^{2} + y^{2}\right)^{2}}` },
          { text: "y first:", math: t`f_{y} = \frac{x}{x^{2} + y^{2}} \;\Rightarrow\; f_{yx} = \frac{\left(x^{2} + y^{2}\right) - x\cdot 2x}{\left(x^{2} + y^{2}\right)^{2}} = \frac{y^{2} - x^{2}}{\left(x^{2} + y^{2}\right)^{2}}` },
        ],
        answer: t`f_{xy} = f_{yx} = \frac{y^{2} - x^{2}}{\left(x^{2} + y^{2}\right)^{2}}`,
        check: { operation: "clairaut", expression: "atan(y/x)", variable: "x", variable2: "y", expected: "(y^2 - x^2)/(x^2 + y^2)^2" },
      },
      {
        title: "A separable sum",
        problem: t`f(x, y) = x^{2} + y^{2}`,
        steps: [
          { text: "x first:", math: t`f_{x} = 2x \;\Rightarrow\; f_{xy} = 0` },
          { text: "y first:", math: t`f_{y} = 2y \;\Rightarrow\; f_{yx} = 0` },
          { text: "When f is a sum of a function of x and a function of y, the mixed partials are always 0: the surface has no twist." },
        ],
        answer: t`f_{xy} = f_{yx} = 0`,
        check: { operation: "clairaut", expression: "x^2 + y^2", variable: "x", variable2: "y", expected: "0" },
      },
    ],
    faqs: [
      {
        q: "What does Clairaut's theorem state?",
        a: "If the mixed partial derivatives f_xy and f_yx are continuous near a point, they are equal there. So the order in which you take two partial derivatives does not matter.",
      },
      {
        q: "Is Clairaut's theorem the same as Schwarz's theorem?",
        a: "Yes. It is also called Schwarz's theorem or the symmetry of second derivatives. Different textbooks use different names for the same result.",
      },
      {
        q: "When are mixed partial derivatives not equal?",
        a: "Only when they are not continuous at the point. The standard example is f = xy(x² − y²)/(x² + y²) with f(0, 0) = 0, where f_xy(0, 0) = −1 but f_yx(0, 0) = 1.",
      },
      {
        q: "Does ∂²f/∂y∂x mean x first or y first?",
        a: "x first. Leibniz notation works from the inside out: ∂²f/∂y∂x is ∂/∂y of ∂f/∂x, which is f_xy in subscript notation.",
      },
      {
        q: "Does Clairaut's theorem work for third derivatives?",
        a: "Yes. If the third partials are continuous, f_xxy = f_xyx = f_yxx: only how many times you differentiate in each variable matters, not the order.",
      },
    ],
    calculator: { href: "/clairauts-theorem-calculator", label: "Compute f_xy and f_yx and compare them with the Clairaut's Theorem Calculator" },
  },
];

export function getPost(slug: string): Guide | undefined {
  return posts.find((p) => p.slug === slug);
}
