Differential Equations
=========

Equation containing an unknown function and one or more of its derivatives. E.g.

$$ \frac{dy}{dx} = 3x^2 $$

$y$ is the unknown function.

Used in modelling when we want to predict future behaviour on the basis of how current values change.

A differential equation relates a function to its derivative.

Order
----

A first order differential equations involves only first order derivatives.

Ordinary
-------

An ordinary differential equation is one where the unknown function is a function of one variable only.

Solution
----

To `solve` a differential equation is to identify the unknown function. For

$$ y' = xy $$

it is *understood* that $y$ is an unknown function of $x$. $f$ is a solution to the equation if:

$$ f'(x) = xf(x) $$

for all $x$ in some interval.

### Solve on TI-nspire

`deSolve(y'=y^2,x,y)`

### Solve initial value problems

1. Solve the differential equation to an implicit or explicit function.

1. Substitute the initial values and solve for the unknown value.

Separable Differential Equations
---------------------

Differential equations that can be expressed as a product of a function of $x$ and a function of $y$ e.g.

$$ \frac{dy}{dx} = 2x\sqrt{y} $$

to solve

1. Multiply both sides by the inverse of the function of $y$

$$ \frac{1}{\sqrt{y}} \frac{dy}{dx} = 2x $$

1. Integrate both sides with respect to $x$

$$ \int \frac{1}{\sqrt{y}} \frac{dy}{dx} dx = \int 2x \: dx $$
$$ 2y^{1/2} = x^2 + c $$
$$ y = (\frac{x^2 + c}{2})^2 $$

Linear differential equations
-----------------------------

A first order differential equation that can be written in the (standard) form:

$$ \frac{dy}{dx} + P(x)y = Q(x) $$

where $P(x)$ is some function of $x$, $Q(x)$ is another function of $x$.

The solution is:

$$ y(x) = \frac{1}{v(x)}[\int v(x)Q(x)dx + c] $$

where $v(x) = e^{\int P(x) dx}$
