[Calculus](Calculus.html)

[Differential Equations](DifferentialEquations.html)

Differential Calculus
====

The derivative is the instantaneous rate of change of a function at a point. Also, the slope of the line tangent to that point.

The derivative (at a point) is the limit of `Δy/Δx` as the range `Δx` becomes arbitrarily small.

Thus, $f'(a) = \lim_{h \to 0} \frac{f(a+h) - f(a)}{h}$

The derivative only exists if a suitable limit exists. Functions have derivatives if:

1. It is continuous

1. It is smooth (no corners). (Unlike f(x) = |x|)

Polynomial Derivatives
---

$$\frac{dx^n}{dx} = nx^{n-1}$$

<script type="flashcard">
Q>>> What is the derivative of $$ 7x^4 $$? <<<
A>>> $$ 28x^3 $$ <<<
</script>

### Constants

The derivative of a constant is `0`.

$$\frac{dc}{dx} = 0$$

This can be found from the derivative of polynomials, since $5 = 5x^0 -> 0 * 5x^-1 = 0$.

<script type="flashcard">
Q>>> What is the derivative of $$ 99 $$? <<<
A>>> $$ 0 $$ because $$ 99 = 99x^0 = 0 * 99x^-1 = 0 $$ <<<
</script>

### Product Rule

    (uv)' = uv' + u'v

<script type="flashcard">
Q>>> Where `u` and `v` are functions $$ (uv)' = ? $$ <<<
A>>> $$ (uv)' = uv' + u'v $$ <<<
</script>

### Quotient Rule

<img src="http://latex.codecogs.com/gif.latex?%28%5Cfrac%7Bu%7D%7Bv%7D%29%27%20%3D%20%5Cfrac%7Bvu%27%20-%20v%27u%7D%7Bv%5E2%7D"/>

$$ \bigg(\frac{u}{v}\bigg)' = \frac{vu' - v'u}{v^2} $$

Note:

* the function `u` is differentiated first in the subtraction in the dividend.
* The divisor is the original divisor squared.

<script type="flashcard">
Q>>> $$ (\frac{u}{v})' = ? $$ <<<
A>>> $$ (\frac{u}{v})' = \frac{vu' - v'u}{v^2} $$ <<<
</script>

### Chain Rule

$$\frac{d}{dx} f(g(x)) = f'(g(x))g'(x) $$

<script type="flashcard">
Q>>> $$ \frac{d}{dx} f(g(x)) = ? $$ <<<
A>>> $$ \frac{d}{dx} f(g(x)) = f'(g(x))g'(x) $$ <<<
</script>

Implicit Differentiation
------

A function defined by a relation is said to be defined implicitly. E.g. `x^2 + y^2 = 0`

To find the derivative (`dy/dx`) differentiate both sides of the equation with respect to `x`, remembering that `y = y(x)`.

Given that `y` is a function, solutions are likely (certain?) to involve the chain rule.

Related Rates
-----

1. Write down the known values

1. Express the relationship between the known quantities.

1. Differentiate both sides and solve.

E.g. Square dl/dt = -2 and dw/dt = 2. When l = 12 and w = 5.

    A = l * w
    dA/dt = dl/dt w + dw/dt l (by product rule)
    dA/dt = -2*5 + 2*12
          = 14 cm^2/s increasing

Linear Approximation
------

If we have `f(a)` but want `f(a+b)` we can use linear approximation.

    L(a+b) = f(a) + f'(a)b
    or
    L(x) = f(a) + f'(a)(x-a)

Stationary Points
-----

$$ f'(x) = 0 $$

Represent a horizontal line. Give local minimums and maximums of smooth curves.

If $f''(x) < 0$ then it is a local max.

If $f''(x) > 0$ then it is a local minimum.

If $f''(x) = 0$ and $f'''(x) \neq 0$ then it is a **horizontal inflection point** (as for $x^3$).

Local min and max can also occur where f'' is not defined (corners) or endpoints.

<script>
Q>>> $$f'(2) = 0$$. What does this tell us? <<<
A>>> That the slope of f is 0 at x = 2, therefore x=2 is a turning point or horizontal point of inflection. <<<
Q>>> $$f'(2) = 0$$ and $$f''(2) = -4$$. What does this tell us? <<<
A>>> $x = 2$ is a local maximum, because $$f'(2) = 0$$ tells us it is a turning point or a point of inflection, and $$f''(2) < 0$$ tells us it is concave down.<<<
</script>

Concavity
----

The **concavity** of a curve is given by the double derivative (f'').

Where $ f''(x) < 0$ then concave down.
Where $ f''(x) > 0$ then concave up.

Point of Inflection
----

Where the concavity changes sign, that is, where $f''$ crosses the x axis. This is where $f''(x) = 0$ and changes sign about the point (generally when $f'''(x) \neq 0$).

<script>
Q>>> What are the two requirements for a point of inflection?  <<<
A>>> A point of inflection is defined as a point where the concavity changes. The requirements are:

1. $$f''(x) = 0$$

1. f'' changes sign about the point ($$f'''(x) \neq 0$$). <<<
</script>

Newton's Method
----

If $x_0$ is a guess for a solution for $f(x) = 0$ then a better guess might be:

$$ x_1 = x_0 - \frac{f(x_0)}{f'(x_0)} $$

<script>
Q>>> if $$x_0$$ is a guess for a root of the function `f`, Newton's method suggests that a better guess is...  <<<
A>>> $$x_1 = x_0 - \frac{f(x_0)}{f'(x_0)}$$ <<<
</script>

Partial Derivatives
===================

A function $f(x,y)$ has a partial derivative $f_x$ that gives the rate of change of the function with respect to $x$, and a partial derivative $f_y$ that gives the rate of change of the function with respect to $y$. As for the derivative of a unary function partial derivatives are defined as limits:

$$ f_x(x,y) = \lim_{h->0} \frac{f(x+h,y)-f(x,y)}{h} $$

$$ f_y(x,y) = \lim_{h->0} \frac{f(x,y+h)-f(x,y)}{h} $$

To find partial derivatives differentiate with respect to a dependent variable, treating the other dependent variable as a constant.

Linear Approximation of a Binary function
-----------

Linear approximation uses the derivative (or partial derivatives) to approximate a value for the function. See [linear approximation](#linear-approximation).

The linear approximation for a binary function is the starting point, plus each partial derivative, times a delta. For a function $z = f(x,y)$ at the point $(a,b,f(a,b))$ the $x$ delta is $x-a$ and the $y$ delta is $y-b$:

$$ L(x,y) = f(a,b) + f_x(a,b)(x-a) + f_y(a,b)(y-b) $$

Geometrically, *this is the equation of the tangent plane* to the surface $z = f(x,y)$ at $(a,b,f(a,b))$.

The Gradient Vector (of binary functions)
-------

Partial derivatives give the rate of change relative to change of a single variable. A **directional derivative** gives the rate of change relative to a vector. In particular, the rate of change in the direction of some unit vector at a point. The directional derivative of $f$ at $(x_0, y_0)$, in the direction of $u = <a,b>$ is:

$$ D_u f(x_0,y_0) = lim_{h->0} \frac{f(x_0 + ha, y_0 + hb) - f(x_0,y_0)}{h} $$

If $u = i = <1,0>$ then $D_if = f_x$ and if $u = j = <0,1>$ then $D_jf = f_y$, that is the partial derivatives of $f$ with respect to $x$ and $y$ are just special cases of the directional derivative.  

### Find the gradient vector in terms of $i$ and $j$ at point $(a,b,f(a,b))$

$$ D_{i+j} f(a,b) = (f_x (a,b))i + (f_y (a,b))j $$

### Find the gradient vector in terms of vector $u$ at point $(a,b,f(a,b))$

$$ D_u f(a,b) = u \cdot (f_x (a,b))i + (f_y (a,b))j $$

Maximum and Minimum of a Function of Two Variables
========

<img src="img/3dmaxmin.png" alt="3d max min"/>

A point $(p,q,f(p,q))$ is called a local minimum (or maximum) whenever the value $f(p,q)$ is smaller (or greater) than the value of the function at nearby points.

For $(p,q,f(p,q))$ to be a local minimum or maximum value: 

$$ f_x(p,q) = 0 $$ 

and 

$$ f_y(p,q) = 0 $$

This is a *necessary but not sufficient* condition. See [partial derivatives](DifferentialCalculus.html#partial-derivatives).

Maple can [plot functions of 2 variables in 3 dimensions](maple.html#plot-a-function-in-3d).

<img src="img/3d.png" alt="3d"/>

Points where $f_x = 0$ and $f_y=0$, together with points where $f_x$ and $f_y$ don't exist are called **critical points**.

### To find minimum and maximum points

1. Find critical points. 

1. Check how the function behaves at critical points.

The 2nd Derivative Test
-------------

For a stationary point $(a,b)$ and a function $f$ with continuous first and second order partial derivatives near $(a,b)$:

$$ \Delta = f_{xx}(a,b)f_{yy}(a,b) - [f_{xy}(a,b)]^2 $$

$\Delta$ is pronounced delta and called the **discriminant**.

$f$ has a **local minimum** at $(a,b)$ when $\Delta > 0$ and $f_{xx}(a,b) > 0$.

$f$ has a **local maximum** at $(a,b)$ when $\Delta > 0$ and $f_{xx}(a,b) < 0$.

$f$ has a **saddle point** at $(a,b)$ when $\Delta < 0$.

If $\Delta = 0$ then the test fails and tells us nothing. 

The method of Lagrange multipliers
---------------

This method is used to find the maximum or minimum values of $f(x,y)$, when the
values of x and y must satisfy a constraint $\Phi(x,y) = 0$.

Form the Lagrange function:

$$ L(x,y,\lambda) = f(x,y) - \lambda\Phi(x,y) $$

Differentiate with respect to each variable and solve for zero.

$$ \frac{dL}{dx} = 0 = \frac{df}{dx} - \lambda\frac{d\Phi}{dx} $$

$$ \frac{dL}{dy} = 0 = \frac{df}{dy} - \lambda\frac{d\Phi}{dy} $$

$$ \frac{dL}{d\lambda} = 0 = \Phi(x,y) $$

Solve simultaneously for $x,y,\lambda$. The extrema occur at $(x,y,f(x,y))$. 