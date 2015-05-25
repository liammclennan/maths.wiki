---
output:
  html_document:
    toc: true
---

Matrices
====

[Linear Systems](LinearSystems.html)

Transpose
------

Interchange rows and columns. $a_{ij}$ becomes $a_{ji}$.

\[ \left( \begin{array}{ccc}
1 & 2 & 3 \\
4 & 5 & 6 \end{array} \right)^T = \left( \begin{array}{cc}
1 & 4 \\
2 & 5 \\
3 & 6 \end{array} \right)\]

Addition and Subtraction
----

If we have two matrices A and B which are the same size, m  n, then we can add or subtract termwise.

Scalar Multiplication
----

If we have two matrices A and B which are the same size, m  n, then we can scalar multiply termwise.

Matrix Multiplication
----

To multiple $m * n$ by $p * q$ we must have $n=p$. The resulting matrix is $m * q$.

The multiply corresponding terms of each row of `m` by each column of `q`.

Matrix Powers
----

Defined if $m = n$ ie the matrix is square.

Zero Matrix
----

$0_{m*n}$ is the matrix such that $A + 0_{m*n} = A$. It is a matrix of all zeros and the same dimensions as the matrix it is added to.

Negative Matrix
-----

The matrix such that $A + -A = 0$, which is $-1*A$.

'One' Matrix (Identity Matrix) (I)
------

The matrix such that $A_{mn} * I = A_{mn}$. The identity matrix must be $n * n$ and is written $I_n$. It is a square matrix with ones on the top-left to bottom-right diagonal and all other numbers 0. E.g.

\[ I_n =  \left( \begin{array}{cc}
1 & 0  \\
0 & 1  \end{array} \right) \]

and

$$ A_{mn} I_n = A_{mn} $$

Differences between matrix laws and real number laws
----

Matrix multiplication is not commutative:

$$ AB \ne BA $$

$AB = 0$ does not necessarilly imply that either $A$ or $B = 0$.

Matrix Inverse ($A^{-1}$)
------

Given a matrix $A$ , if there is a matrix $B$ such that $AB = I = BA$ then $B$ is said to be the inverse of $A$ and it is written $B = A^{-1}$. Also $A$ is said to be *invertible*.

$A^{-1}$ must be square (as must $A$).

Rules:

* The inverse matrix (if it exists) is unique.
* If $A$ and $B$ are invertible then $AB$ is invertible.

Gauss-Jordan Method to find inverses
--------------

1. Augment $A$ with $I_n$ to get $(A|I_n)$.

1. Get the augmented matrix into reduced row echelon form.

1. If the RRE form is ol
