Integral Calculus
===

Antiderivative / Indefinite Integral
----

The antiderivative / indefinite integral of $f(x)$ is the function $F(x)$ which when differentiated gives $f(x)$.

$$ F'(x) = f(x) $$

Thus, the indefinite integral of $2x$ is $x^2$.

$$ \frac{d}{dx} x^2 = 2x $$

and

$$ \int 2x dx = x^2 + C $$

`C` is an unknown constant.

Integrating exponents and Coefficients
---

Reverse the rule for differentiating.

$$ \int x^n dx = \frac{x^{n+1}}{n+1} + C $$

> NOTE: This only works when $n \ne -1$

<script>
Q>>> What is $$\int 2x^5 dx$$ ? <<<
A>>> $$\frac{x^6}{3}$$ <<<
</script>

### Integrating $\frac{1}{x}$

$\frac{1}{x}$ is $x^{-1}$ thus the standard rule causes a divide by zero. Fortunately, we know from derivatives that $\frac{d}{dx} ln(x) = \frac{1}{x}$, therefore:

$$ \int \frac{1}{x} dx = ln|x| + C $$

> NOTE: The derivative of $ln(-x)$ is also $\frac{1}{x}$ (by the chain rule), hence the integral is $ln|x| + C$.

<script>
Q>>> What is $$\int \frac{1}{x} dx$$ ? <<<
A>>> $$ ln|x| + C $$ <<<
</script>

