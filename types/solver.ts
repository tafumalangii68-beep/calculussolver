export type Operation =
  | "derivative"
  | "indefinite-integral"
  | "definite-integral"
  | "limit"
  | "taylor"
  | "critical-points"
  | "partial-derivative"
  | "implicit"
  /** Both mixed partials f_xy and f_yx, compared (Clairaut's theorem). */
  | "clairaut"
  /** An ordinary derivative, also written out in Lagrange, Leibniz, Euler and Newton notation. */
  | "derivative-notation"
  /** Average value of f on [a, b]: the definite integral divided by b − a. */
  | "average-value"
  /** Iterated double integral: inner over `variable` (bounds may depend on `variable2`), outer over `variable2`. */
  | "double-integral";

export type LimitSide = "both" | "left" | "right";

export interface SolveRequest {
  operation: Operation;
  expression: string;
  variable: string;
  /** Partial derivatives: optional second variable for mixed or repeated partials (f_xy, f_xx). Required for "clairaut". */
  variable2?: string;
  /** Derivative order, or the highest power kept in a Taylor polynomial. */
  order?: number;
  /** Definite integral (and average value) bounds. For a double integral, the inner bounds. */
  lower?: string;
  upper?: string;
  /** Double integral: bounds of the outer variable (`variable2`). */
  lower2?: string;
  upper2?: string;
  /** Limit approach value, or Taylor series center. */
  point?: string;
  side?: LimitSide;
  /** Search interval for critical points. */
  rangeMin?: string;
  rangeMax?: string;
}

export interface Step {
  rule: string;
  latex: string;
  note?: string;
  depth: number;
}

export interface StepSection {
  title: string;
  steps: Step[];
  truncated?: boolean;
}

export interface ResultTable {
  caption: string;
  headers: string[];
  /** Each cell is LaTeX, except cells in columns listed in `textColumns`. */
  rows: string[][];
  textColumns?: number[];
}

export interface ResultCheck {
  status: "verified" | "numeric" | "warning";
  message: string;
}

export interface SolveSuccess {
  ok: true;
  operation: Operation;
  /** The problem as typeset math, e.g. \frac{d}{dx}\left[x^2\right]. */
  problemLatex: string;
  answerLatex: string;
  answerText: string;
  /** Decimal approximation, when the answer is a number. */
  approx?: string;
  method: string;
  sections: StepSection[];
  notes: string[];
  check?: ResultCheck;
  table?: ResultTable;
}

export interface SolveFailure {
  ok: false;
  error: string;
  hint?: string;
}

export type SolveResult = SolveSuccess | SolveFailure;
