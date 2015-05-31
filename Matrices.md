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

$$ \left( \begin{array}{ccc}
1 & 2 & 3 \\
4 & 5 & 6 \end{array} \right)^T = \left( \begin{array}{cc}
1 & 4 \\
2 & 5 \\
3 & 6 \end{array} \right) $$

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

$$ I_n =  \left( \begin{array}{cc}
1 & 0  \\
0 & 1  \end{array} \right) $$

and

$$ A_{mn} I_n = A_{mn} $$

Differences between matrix laws and real number laws
-------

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

1. If the RRE form is $(I_n|B)$ then $B$ is the inverse of $A$.

1.   If the reduced row echelon form is $(R|B)$ where $R$ has a row of zeroes then A is not invertible.

Inverses of 2 by 2 matrices
--------
$$ \left( \begin{array}{cc}
a & b  \\
c & d  \end{array} \right)^{-1} = \frac{1}{ad-bc} \left( \begin{array}{cc}
d & -b  \\
-c & a  \end{array} \right) $$

thus, if $ad-bc = 0$ then the matrix is not invertible. The expression $ad-bc = 0$ is called the *determinent*.

Using Inverses
------

Use inverses to solve equations requiring division.

$$ 2x + y = 3 $$

$$ -5x -3y =1$$

$$ \left( \begin{array}{cc}
2 & 1  \\
-5 & -3  \end{array} \right) \left( \begin{array}{c}
x  \\
y  \end{array} \right) = \left( \begin{array}{c}
3  \\
1  \end{array} \right) $$

$$ \left( \begin{array}{c}
x  \\
y  \end{array} \right) = \left( \begin{array}{cc}
2 & 1  \\
-5 & -3  \end{array} \right)^{-1} \left( \begin{array}{c}
3  \\
1  \end{array} \right) $$

$$ = \left( \begin{array}{cc}
3 & 1  \\
-5 & -3  \end{array} \right) \left( \begin{array}{c}
3  \\
1  \end{array} \right) $$

$$ = \left( \begin{array}{c}
10  \\
-17  \end{array} \right) $$

If the matrix has no inverse then the system has no solutions, or infinite solutions.

Maple
----

Use Maple command to enter as lists:

    Matrix([[1,2,3],[4,5,6]])

or enter columns:

    <<1,4>|<2,5>|<3,6>>

or rows:

    M = <<1|2|3>,<4|5|6>>

Zero based index using square brackets $[row,column]$:

    M[2,3] # 5

Can use ranges:

    M[2, 2 .. 3]

Special matrices:

    ZeroMatrix(n);
    IdentityMatrix(n);

Matrix multiplication:

    3 * M;
    <<1,4>|<2,5>> . <<1,4>|<2,5>>

Augmentation:

    aug:=<a|b>;

Other functions:

    Determinant(M);
    Transpose(M);
