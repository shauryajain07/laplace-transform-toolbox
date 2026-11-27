Build an interactive educational website titled **MATH1851: The Laplace Transform Toolbox**.

## Objective

Create a visual, interconnected mind map that helps me understand how every Laplace transform theorem connects to solving differential equations, rather than memorising isolated formulas.

## 1. Central mind map

Create three major branches:

**Forward Laplace → Algebra → Inverse Laplace**

The central workflow should be:

- Original differential equation
- Transform into the s-domain
- Incorporate initial conditions
- Isolate Y(s)
- Select inverse Laplace techniques
- Recover the solution y(t)

Each node should be clickable and expandable, displaying its formula, when to use it, a worked example and common mistakes.

## 2. Forward Laplace toolbox

Include all of the following:

| Tool | Formula | Recognition pattern |
|---|---|---|
| Definition | \(F(s)=\int_0^\infty e^{-st}f(t)\,dt\) | Direct calculation |
| Linearity | \(\mathcal L\{af+bg\}=aF+bG\) | Addition and subtraction |
| First shifting | \(\mathcal L\{e^{at}f(t)\}=F(s-a)\) | Exponential multiplier |
| Second shifting | \(\mathcal L\{f(t-a)u(t-a)\}=e^{-as}F(s)\) | Piecewise functions and delays |
| First derivative | \(\mathcal L\{f'\}=sF(s)-f(0)\) | First-order ODE |
| Second derivative | \(\mathcal L\{f''\}=s^2F(s)-sf(0)-f'(0)\) | Second-order ODE |
| LT of integrals | \(\mathcal L\{\int_0^t f(v)\,dv\}=F(s)/s\) | Accumulated quantities |
| Derivative of LT | \(\mathcal L\{t^nf(t)\}=(-1)^nF^{(n)}(s)\) | Multiplication by powers of t |
| Integral of LT | \(\mathcal L\{f(t)/t\}=\int_s^\infty F(v)\,dv\) | Division by t, when convergent |
| Convolution | \(\mathcal L\{f*g\}=F(s)G(s)\) | Convolution products |

Include the standard Laplace transform table for constants, powers, exponentials, sine, cosine and exponentially multiplied trigonometric functions.

## 3. Inverse Laplace toolbox

Create separate expandable branches for:

- Standard inverse transforms
- Distinct linear partial fractions
- Repeated linear partial fractions
- Mixed linear and quadratic partial fractions
- Completing the square
- Inverse first shifting
- Inverse second shifting
- Combining both shifting theorems
- Inverse convolution
- Inverse LT of integrals

Include the following general formulas:

Repeated linear factors:

\[
\mathcal L^{-1}\left\{\frac{1}{(s+a)^n}\right\}
=\frac{t^{n-1}}{(n-1)!}e^{-at}
\]

Completing the square:

\[
s^2+bs+c=(s+b/2)^2+c-b^2/4
\]

Shifted quadratic inverse:

\[
\mathcal L^{-1}\left\{\frac{A(s+a)+Bb}{(s+a)^2+b^2}\right\}
=e^{-at}[A\cos(bt)+B\sin(bt)]
\]

Inverse first shifting:

\[
\mathcal L^{-1}\{F(s-a)\}=e^{at}f(t)
\]

Inverse second shifting:

\[
\mathcal L^{-1}\{e^{-as}F(s)\}=f(t-a)u(t-a)
\]

Inverse convolution:

\[
\mathcal L^{-1}\{F(s)G(s)\}
=\int_0^t f(v)g(t-v)\,dv
\]

## 4. Decision tree

Create an interactive method-selection decision tree.

For forward transforms:

- Exponential multiplier? First shifting.
- Piecewise function? Unit-step representation and second shifting.
- Derivatives? LT of derivatives.
- Integral from 0 to t? LT of integrals.
- Multiplied by powers of t? Derivative of LT.
- Divided by t? Integral of LT.
- Convolution integral? Convolution theorem.

For inverse transforms:

- Standard recognizable expression? Direct inverse.
- Rational function with distinct or repeated factors? Partial fractions.
- Irreducible quadratic? Complete the square.
- Shift inside s? First shifting.
- Exponential delay outside? Second shifting.
- Product of transforms difficult to invert? Consider convolution.

Explicitly explain the different preferred orders for:

\[
e^{-as}F(s-b)
\]

and

\[
e^{-a(s-b)}F(s-b)
\]

In the first case, perform first shifting followed by second shifting. In the second case, perform second shifting followed by first shifting. Explain that alternative algebraically equivalent approaches are possible.

## 5. Interactive visualisations

Include:

- A unit-step function with an adjustable switching time.
- A piecewise function converted into unit-step notation.
- First shifting demonstrated through exponential growth or decay.
- Second shifting demonstrated through horizontal delay.
- A convolution visualisation showing the two functions, their product inside the integral and the accumulated result.
- A differential equation workflow that progressively transforms an equation into Y(s), then recovers y(t).

## 6. Worked examples

Include fully expandable worked examples for:

- Ordinary first-order ODE
- Second-order nonhomogeneous ODE
- ODE with complex characteristic roots
- ODE with repeated characteristic roots
- ODE with piecewise forcing
- Inverse LT combining both shifting theorems
- Inverse LT requiring convolution
- LT involving division by t

Reveal solutions one mathematical step at a time.

## 7. Practice mode

Create a question bank with three difficulty levels:

- Foundation
- HKU exam level
- Challenging mixed problems

Do not reveal the required method in the question. Let me identify the appropriate technique independently.

Include optional hints, expandable worked solutions, progress tracking and topic-specific accuracy statistics.

Track recurring mistakes separately:

- Incorrect exponential signs
- Missing factorials
- Confusing s and t
- Incorrect partial fraction coefficients
- Forgetting to shift every occurrence of t
- Missing sine coefficients
- Incorrect unit-step notation

## 8. Design requirements

Use a minimalist, polished academic interface inspired by Linear, Notion and modern mathematical learning platforms.

- Interactive node-based mind map
- Pan and zoom
- Expandable branches
- KaTeX or MathJax for mathematical rendering
- Dark and light modes
- Responsive layout
- Searchable formula library
- Local progress persistence
- Clean typography
- Subtle animations
- No unnecessary gradients or decorative clutter

Use consistent semantic colours:

- Blue: Forward Laplace
- Amber: Algebra
- Purple: Inverse Laplace
- Green: Final solution

The mind map should be the homepage, not a secondary feature.

## 9. Accuracy requirements

Follow HKU MATH1851 Part II Laplace transform lecture content, particularly Lectures 13–14 and the lecture summary of Laplace properties.

Ensure every mathematical example is correct. State relevant convergence conditions where necessary.

Do not introduce Fourier transforms, distributions, Dirac delta functions or other advanced topics unless explicitly marked as outside the current syllabus.

Build a fully functional learning tool, not merely a visual mockup.