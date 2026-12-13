import type { Operation } from "./solver";

export interface Faq {
  q: string;
  a: string;
}

export interface ExampleStep {
  text: string;
  math?: string;
}

export interface WorkedExample {
  title: string;
  /** LaTeX of the problem. */
  problem: string;
  steps: ExampleStep[];
  /** LaTeX of the final answer. */
  answer: string;
  /** Machine check: the solver must reproduce this answer (see tests/content.test.ts). */
  check: {
    operation: Operation;
    expression: string;
    variable?: string;
    variable2?: string;
    expected: string;
    order?: number;
    lower?: string;
    upper?: string;
    lower2?: string;
    upper2?: string;
    point?: string;
    side?: "both" | "left" | "right";
    /** Critical points: search interval (the domain of an optimization problem). */
    rangeMin?: string;
    rangeMax?: string;
  };
}

export interface SolverExample {
  label: string;
  operation: Operation;
  expression: string;
  variable?: string;
  variable2?: string;
  order?: number;
  lower?: string;
  upper?: string;
  lower2?: string;
  upper2?: string;
  point?: string;
  side?: "both" | "left" | "right";
}

export interface Illustration {
  src: string;
  alt: string;
  width: number;
  height: number;
  /** Short visible caption under the figure. */
  caption?: string;
}
