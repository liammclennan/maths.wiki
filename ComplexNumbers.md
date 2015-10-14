Complex Numbers
=====

[Number Systems](NumberSystems.html)

Imaginary Numbers
------

Numbers of the form $ai$ where $i = \sqrt{-1}$.

Complex Numbers
--------

Numbers of the form $a + bi$. They admit normal arithmetic. Don't forget to substitute $i^2 = -1$. To calculate the quotient of complex numbers multiply top and bottom by $c - di$ (*complex conjugate*) where the quotient is $c + di$ so that the imaginary part of the quotient disappears. 

The **real part** of $Re(a + bi) = a$. 

The **imaginary part** of $Im(a + bi) = b$.

The Argand Diagram
-----------------

2-dimensional plot of complex numbers with the real part on the x-axis and the imaginary part on the y-axis. $z = a + bi$ maps to the point $(a,b)$.

Polar Form
---------

Represent a complex number in the plane using distance from the origin ($r$) and angle ($\theta$) from the positive x-axis (called the **argument** of z). 

$$ r^2 = a^2 + b^2 $$

$$ r = \sqrt{a^2 + b^2} = \sqrt{z\bar{z}} $$

$r$ is called the modulus of $z$, written $|z|$. 

$$ cos(\theta) = \frac{a}{r} $$

$$ sin(\theta) = \frac{b}{r} $$

$$ tan(\theta) = \frac{b}{a} $$

$\theta$ and $\theta_1$ describe the same angle if $\theta - \theta_1$ is a multiple of $2\pi$. 

We can write the complex number as $z = r(cos(\theta) + isin(\theta))$

### Multiplying Polar Complex Numbers

$$ z_1 = r_1(cos(\theta_1) + isin(\theta_1)) $$

$$ z_2 = r_2(cos(\theta_2) + isin(\theta_2)) $$

$$ z_1 * z_2 = r_1r_2(cos(\theta_1 + \theta_2) + isin(\theta_1 + \theta_2)) $$

This shows that the product of two complex numbers is obtained by multiplying their moduli and adding their arguments. The modulus of $i$ is 1 and its argument is $\frac{\pi}{2}$, therefore multiplying z by i rotates z $90\degrees$ counterclockwise. 

de Moivre’s formula
---------------

$$ (cos(\theta) + isin(\theta))^n = cos(n\theta) + isin(n\theta) $$

Using de Moivre's formula we can find expressions for $cosn\theta$ and $sinn\theta$ in terms of $cos\theta$ and $sin\theta$. E.g.

$$ cos4\theta + isin4\theta = (cos\theta + isin\theta)^4 $$

* use [binomial expansion](algebra.html#binomial-expansion)
* then equate real parts $cos4\theta = ...$
* and imaginary parts $isin4\theta = ...$ (i terms may cancel)

Roots of Complex Numbers
-------

A complex number $z$ has $n$ nth roots. 

The nth roots of $z = r(cos\theta + isin\theta)$ are:

$$ r^{\frac{1}{n}} \bigg[cos\bigg(\frac{\theta}{n} + \frac{2k\pi}{n}\bigg) + isin\bigg(\frac{\theta}{n} + \frac{2k\pi}{n}\bigg) \bigg] \: , \: \: k = 0,1,2,...,n-1 $$
 
Euler's Formula
---------

$$ e^{i\theta} = cos\theta + isin\theta $$

The polar form of a complex number $z = r(cos\theta + isin\theta)$ can then be written $z = re^{i\theta}$.