Infinite Sequences
=====

An ordered, infinite list of numbers.

$$ \bigg\{ \frac{1}{n} \bigg\}\mid_{n=1}^\infty = 1, \frac{1}{2}, ... $$

Limit of a sequence
--------

A sequence $\{a_n\}$ **converges** to a real number $L$, or has the **limit** $L$, if it can be made as close as required to $L$ just be choosing a sufficiently large value of $n$.

$$ \lim_{n \to \infty} \{a_n\} = L $$

A sequence that does not converge is said to **diverge**.

Infinite Series
==========

The sum of an infinite sequence.

$$ \sum_{n=1}^\infty \frac{1}{n^2} = 1 + \frac{1}{2^2} + \frac{1}{3^2} + ... $$

Infinite series are used to approximate values, such as irrational numbers, e.g. $\pi$. 

Convergence of an infinite series
-----------

Consider the sequence of progressive, partial sums.

$$ S_1 = a_1 $$

$$ S_2 = a_1 + a_2 $$

$$ ... $$

An infinite series converges if the sequence of its partial sums converges. 

### Test 1: The nth term test 

If 

$$ \lim_{n \to \infty} a_n \ne 0 $$

or this limit does not exist then the series **diverges**. 

Geometric Series
=======

Each term after the first term is a fixed multiple of the term before it.

$a_{n+1} = ra_n$ for all $n > 0$

Where $r$ is called the **common ratio**.

Standard form of an infinite geometric series
--------

$$ \sum_{n=1}^\infty ar^{n-1} = a + ar + ar^2 + ... $$

### Sum of the first n terms of a geometric series

$$ S_n = \frac{a(1-r^n)}{1-r} $$

### Sum to infinity of a geometric series:

A geometric series will only converge provided $|r| < 1$ . In this case:

$$ S_\infty = \frac{a}{1-r} $$

Convergence
=====

Test 2 - Reference Series 
----

### Harmonic Series (diverges)

$$ \sum_{n=1}^\infty \frac{1}{n} = 1 + \frac{1}{2} + \frac{1}{3} + ...  $$

### p Series (converges $\forall p > 1$)

$$ \sum_{n=1}^\infty \frac{1}{n^p} $$ 

Alternating Series
--------

For **strictly alternating series** satisfying [test 1](sequenceandseries.html#test-1-the-nth-term-test) is sufficient to show convergence. A strictly alternating series is:

$$ \sum_{n=1}^\infty (-1)^{n+1}a_n $$

### Test 3 - Alternating Series

If $a_n > a_{n+1} > 0$ for all terms and test 1 is satisfied, i.e.

$$ \lim_{n \to \infty} a_n = 0 $$

then the alternating series converges. A strictly alternating series converges if the absolute value of the terms approaches (has a limit of) 0. 

### Alternating series - error estimate

For a convergent alternating series the error in truncating this series after n terms is less than the absolute value of the first term neglected.

$$ |R_n| < |a_{n+1}| $$

Series of positive terms
======================

For a series of strictly positive terms satisfying [test 1](#test-1-the-nth-term-test) (that the nth terms goes to zero as $n \to \infty$) is necessary but not sufficient to show that the series converges. Having shown that test 1 is satisfied proceed with the following tests in order:

* ratio test
* integral test
* comparison test

Any one of these may show that the series converges. 

### Test 4 - the ratio test

Find the limit of the ratio between successive terms:

$$ p = \lim_{n \to \infty} |\frac{a_{n+1}}{a_n}| $$

The series

* converges absolutely if $p<1$
* diverges if $p>1$

If $p=1$ then the test is inconclusive.

### Test 5: The integral test

If the terms of a series are given by a function, such that $a_n = f(n)$, for all $n \ge 1$, then the series and the improper integral both converge or diverge together.

$$ \sum_{n=1}^\infty a_n $$ 

and 

$$\int_1^\infty f(x) dx$$ 

### Test 6 - comparison test

Given two series $a$ and $b$:

* $a$ converges if $b$ converges and $a_n \le b_n$
* $a$ diverges if $b$ diverges and $a_n \ge b_n$

$\forall n$

Power Series
=====

A power series can be considered as the sum of the terms in an infinite degree polynomial.

$$ \sum_{n=0}^\infty a_nx^n = a_0 + a_1x + a_2x^2 + ... + a_nx^n + ... $$

is called a power series - in powers of x.

Power series can be used to approximate polynomial functions. Sensible approximations only exist in the range where the power series converges, known as the **convergence interval**.  

Convergence of power series
----------

For a power series:

* the series converges for all $x$ or
* the series converges only where $x=0$ or 
* there exists a value $R$ (*radius of convergence*) such that the series converges if $|x| < R$ and diverges if $|x| > R$

The **interval of converge** is the range $(-R,R)$ which may, or may not, be inclusive of $R$. 

Use the *ratio test* to find the *radius of convergence*. The radius of convergence is the limit of the ratio between a term of the series and the previous term.

Taylor Series
===========

Provide a general method for approximating a function

### Taylor approximation - ‘goodness of fit’ criterion 

$\{a_n\}$ (the set of power series coefficients) are chosen to ensure that the power series $P(x)$ and all of its derivatives match the function $f(x)$ and all of its derivatives at some fixed point $x=a$ called the *expansion point*. 

For a power series, in powers of $x^n$, the expansion point is the origin, that is $a=0$. 

If $f$ has a power series representation (expansion) at $a$ then its coefficients are given by:

$$ c_n = \frac{f^{(n)}(a)}{n!} $$

where $f^{(n)}$ is the nth derivative of $f$. Note that $0!=1$ and $f^{(0)} = f$. 

Therefore:

$$ f(x) = \sum_{n=0}^\infty \frac{f^{(n)}(a)}{n!} (x-a)^n $$ 

this is called **the Taylor series of the function $f$ at $a$**

When $a=0$ (e.g. power series in powers of $x^n$) this is called the **Maclaurin series**. 

Taylor Series Remainder (approximation error)
------

Calculating a taylor expansion to a number of terms ($n$) leaves a remainder. 

$$ R_n(x) = \frac{f^{(n+1)}(z)}{(n+1)!}(x-a)^{n+1} $$

where $z$ is some number between $a$ and $x$. The maximum value of $|R_n(x)|$ for all $z$ between $x$ and $a$, is the maximum error caused by truncating the Taylor expansion. 

Convergence of Taylor Series
---------------

To show that a taylor series converges show that the limit of the absolute value of the remainder function is 0. 
