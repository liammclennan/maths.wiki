[Polynomial division](http://www.maplesoft.com/support/help/Maple/view.aspx?path=Task/QuoAndRemOfPolynomialDivision)

Useful functions
---

`evalf(x)` - Produce a decimal approximation of a value.

`sqrt(x)`

`exp(x)` - `e^x`

`%` - the last expression

`Area := Pi*r^2;` - expression definition

`subs(r=5,Area);` - expression application

`Area2 := r -> Pi * r^2` - function definition

`Area2(5);` - function application

`eqn := Pi*r^2 = 80;` - equation definition

`solve(eqn,r);` - solve equation

`fsolve(eqn,r);` - solve numerically (to decimal approximation)

`expand((x+1)^2)` - `x^2 + 2x + 1`

`factor(x^2 + 2x + 1)` - `(x+1)^2`

<script>
Q>>> What is the tool to execute selected expressions? <<<
A>>> The `!` button <<<

Q>>> What is the tool to execute all expressions in a document? <<<
A>>> The `!!!` button <<<

Q>>> How does one enter a symbol? <<<
A>>> Select the symbol from the palette or start typing its name then press ESC

e.g. `pi` ESC or `sqrt` ESC or `limit` ESC <<<

Q>>> How do you grab a previous expression? <<<
A>>> Ctrl+L then the expression label (#) at RHS <<<

Q>>> How do you assign an expression to an identifier? <<<
A>>> Use `:=` i.e. `linear := x^2 + 5` <<<
</script>
