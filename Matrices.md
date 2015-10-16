---
output:
  html_document:
    toc: true
---

Matrices
========

[Linear Systems](LinearSystems.html)

[Vectors](vectors.html)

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

### Gauss-Jordan Method to find inverses

1. Augment $A$ with $I_n$ to get $(A|I_n)$.

1. Get the augmented matrix into reduced row echelon form.

1. If the RRE form is $(I_n|B)$ then $B$ is the inverse of $A$.

1.   If the reduced row echelon form is $(R|B)$ where $R$ has a row of zeroes then A is not invertible.

### Inverses of 2 by 2 matrices

$$ \left( \begin{array}{cc}
a & b  \\
c & d  \end{array} \right)^{-1} = \frac{1}{ad-bc} \left( \begin{array}{cc}
d & -b  \\
-c & a  \end{array} \right) $$

thus, if $ad-bc = 0$ then the matrix is not invertible. The expression $ad-bc = 0$ is called the *determinant*.

### Using Inverses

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

Singular Matrix
------

A square matrix that is not invertible is called `singular` or `degenerate`.

Determinants
--------

A single number calculated from a square matrix. An inverse exists if and only if the determinant is $\ne 0$. Only square matrices have determinants and only square matrices have inverses. The linear system has a unique solution if there is an inverse.

Written:

$det(A)$ or $|A|$.

For a 2 x 2 matrix

$$ \left( \begin{array}{cc}
a & b  \\
c & d \end{array} \right) $$

the determinant is $ad - bc$. For larger matrices,

$$ det(A) = \sum_{j=1}^n (-1)^{i+j} a_{ij} det(A_{ij}) $$

That is, the determinant is the sum or the products of the matrix element and its cofactor, for every element in a row (or column). $i$ is the row, $j$ is the column and $n$ is the number of columns.

### Properties of Determinants

* $$ det(A) = det(A^T) $$

*  If you swap two rows (or columns) of a matrix you multiply the determinant by −1

*  If a matrix has a row (or column) or zeros, then its determinant is 0.

*  If a matrix has two identical rows (or two identical columns) then its determinant is 0.

* If you multiply a row (or column) by a scalar, then you multiply the determinant by that scalar.

*  If you add a multiple of one row (or column) to another row (or column respectively) then the determinant is unchanged.

*  The determinant of a (upper or lower) triangular matrix is the product of the diagonal entries.

* If $A$ and $B$ are square matrices then

$$ det(AB) = det(A)det(B) $$

### Finding the determinant of a matrix

Apply row operations ([Gaussian Elemination](http://localhost:4000/LinearSystems.html#gaussian-elemination)) to get to upper or lower triangular matrix form.

The determinant is the the product of the diagonal entries (of the echelon form) multiplied by −1
for every row swap and α for every row operation of the form Ri := αRi.

Cofactors
----

The *ith*, *jth* cofactor of matrix $A$ is:

$$ -1^{i+j} det(A_{ij}) $$

The $-1^{i+j}$ part is just the sign checkerboard:

$$ \left( \begin{array}{ccc}
+ & - & +  \\
- & + & - \\
+ & - & + \end{array} \right) $$

Classical Adjoint
----

The transpose of the matrix of cofactors. Written:

$$ adj(A) $$

This can be used to find the inverse of a matrix by:

$$ A^{-1} = \frac{1}{det(A)} adj(A) $$

Cramer's Rules
-----

A variable $x_n$ in a system of linear equations with matrix of coefficients $A$ is the ratio of the determinant of the matrix formed by replacing the $n$th column of $A$ with the column of constants, to the determinant of $A$.

Row Space
----

The row space of a $m x n$ matrix is the span of the row vectors $span\{v_1, ..., v_m\}$.

The *basis* of a row space is the rows having a leading entry in a matrix in row-echelon form.

Column Space
----

The column space of a $m x n$ matrix is the span of the column vectors $span\{u_1, ..., u_n\}$.

The *basis* of a column space is found by transposing the matrix, reducing to row echelon form, pick the rows with a leading entry and write them as columns.

or

from row echelon form (of $A$) identify the pivot columns (those with zeros below and to the left) and select the corresponding columns from $A$.

Null Space
-----

The null space of a matrix $A \in M_{mn} (\mathbb{R})$ is the set of vectors that when multiplied by the matrix give the zero matrix:

$$ Ax = 0 $$

Rank
----

The *rank* of a matrix ($rank(A), A \in M_{mn} (\mathbb{R})$) is the dimension of its row space or column space.

The dimension of a matrices row space is always equal to the dimension of its column space.

Rank is equal to the number of pivot columns of a matrix in row echelon form, or the number of dependent variables.

Nullity
-------

The *nullity* of $A$ is the dimension of its *null space*. Equal to the number of free variables in a system of equations.

### Rank-nullity Theorem

For $A \in M_{mn} (\mathbb{R})$,

$$ rank(A) + nullity(A) = n $$

Transformations
======================

Matrix transformations from $R^n$ to $R^m$
------------

**Matrix transformations** are a special case of $w = f(x)$ where $w$ is a vector in $R^m$ and $x$ is a vector in $R^n$. That is:

$$ f : R^n -> R^m $$

The possible values of $x$ are called the *domain*. All elements of the domain map to values in the *codomain*. These elements of the codomain are called the *range*. I.e.

If we call the domain $1..10$ for the function $f(x) = 2x$ the codomain is $\mathbb{Z^+}$ (positive integers) and the range is $2..2..20$.

For matrix transformations the domain and codomain are both vector spaces. The transformation function can be expressed as a matrix multiplication, i.e.:

$$ w = f(x) $$

is the same as:

$$ w = Ax $$

This **matrix transformation** can be written $T_A$ and called **multiplication by A**. $A$ is called the **standard matrix** for the transformation.

Each row of $A$ defines the transformation of $x$ to a value from $w$. This is why $A$ has the same number of columns as $x$ has rows. The number of rows in $A$ defines the number of rows in $w$. E.g. a transformation $T:R^4 -> R^3$ requires a $3 x 4$ matrix.

Linear Transformation
----------------

A transformation $T: V -> W$ (V and W are vector spaces) is called a **linear transformation** if, for all scalars $k$:

* $T(ku) = kT(u)$ (homogenity property)
* $T(u + v) = T(u) + T(v)$ (additivity property)

Some additional properties:

* $T(0) = 0$
* $T(u - v) = T(u) - T(v)$ (this is really just the additivity property)

Linear transformations $T: V -> V$ are called **linear operators**.

Dilation and Contraction Operators
------------

Mappings with type $T: V-> V$ (linear operators) of the form $T(x) =  kx$ are called:

* a **contraction** if $0 < k < 1$ with factor $k$
* a **dilation** if $k > 1$ with factor $k$.

The Evaluation Transformation
-----------

A transformation from a subspace of functions to a subspace of real number vectors. The type is $T: F(-\inf,\inf) -> R^n$.

An evaluation transformation applies the function to a fixed set of $n$ values and produces a resulting vector. E.g.

$f(x) = 2x$

$T(f) = (f(1),f(2),f(3))$ for the fixed set of values 1,2,3.

Transformation as Linear Combination
------------

For a finite dimensional domain vector space $V$ a transformation can be expressed as a linear combination of transformations of the basis vectors ($v1,v2,...,n$):

$$ T(v) = c_1T(v_1) + c_2T(v_2) + ... + c_nT(v_n) $$

Kernel and Range of a Linear Transformation
----------------

The **kernel** of a linear transformation ($T: V -> W$) is the subset of the domain that transforms to 0. I.e.

$$ ker(T) = \{v \in V | T(v) = 0\} $$

For a transformation defined by matrix multiplication the kernel is the [nullspace](matrices.html#null-space) of the matrix. 

The dimension of the kernel/nullspace is called its **[nullity](#nullity)**. 

$$ T(u) = \left( \begin{array}{c}
a & b \\
c & d \end{array} \right) u $$

The **range** of a linear transformation is the subset of the codomain that is mapped to.

$$ range(T) = \{ w \in W | w = T(v) \forall v \in V \} $$

$dim(ker(T)) + dim(range(T)) = n$ where $n$ is the dimension of vector space $V$.

For transformations defined by matrix multiplication the range is the *column space* of the matrix. 

The dimension of the range/column space is called its **[rank](#rank)**.

Inverse Linear Transformations
---------------------------

One-to-one (injective) transformations
----------

A **one-to-one (injective)** function (or linear transformation) in one in which each element (vector) of the range is the image of a unique element (vector) of the domain. As a two-dimensional graph this corresponds to a line that cannot be crossed more than once by any horizontal line. A one-to-one transformation allows an **inverse of T ($T^{-1}$)** that maps the element of the range back to an element of the domain. 

$$ T: V \rightarrow W $$

$$ T^{-1}(T(v)) = T^{-1}(w) = v $$

$$ T^{-1}: range(T) \rightarrow V $$

$T^{-1}$ is a linear transformation.

If $T: V \rightarrow V$ is a linear transformation of a finite dimensional vector space $V$, then:

* $T$ is one-to-one
* $ker(T) = {0}$
* $range(T) = V$

Onto (surjective) linear transformations
---------------------   

Suppose $T: V \rightarrow W$ is a linear transformation, $T$ is *surjective* if $\forall \ w \in W \ \exists \ v \in V$ such that $w = T(v)$. Geometrically, this is a line that takes all y values (e.g. $y=x$)

Invertible (bijective) linear transformations and isomorphisms
-----------------

Invertible (bijective) linear transformations are both *injective* and *surjective*. If $T:U \rightarrow V$ is bijective then $dim(U) = dim(V)$. 

An **isomorphism** between finite dimensional vector spaces V and W is a bijective linear transformation T : V → W. We say that V and W are isomorphic.

Eigenvalues and Eigenvectors
=======

An **Eigenvalue** $\lambda$ is a scalar such that there is a non zero solution $v$ to the equation:

$$ Av = \lambda v$$

> The sum of the top-left to bottom-right diagonal equals the sum of the Eigenvalues (this is called the **trace**).

An **Eigenvector** $v$ is a non-zero solution (given $\lambda$) to the equation:

$$ Av = \lambda v$$

Equivelently, an Eigenvector $v$ of matrix $A$, when multiplied by $A$, gives a vector that is a scalar multiple of $v$.

The set of all solutions to this equation is called the $\lambda$-eigenspace. I.e. the set of vectors which produce the same value when multiplied by $A$ and $\lambda$ (some Eigenvalue).

E.g.

$$ \left( \begin{array}{cc}
1 & 2 \\
1 & 0 \end{array} \right) \left( \begin{array}{c}
2 \\
1 \end{array} \right) = \left( \begin{array}{c}
4 \\
2 \end{array} \right) = 2 \left( \begin{array}{c}
2 \\
1 \end{array} \right) $$

$2$ is an Eigenvalue for $A$. $\left( \begin{array}{c}
2 \\
1 \end{array} \right)$ is a 2-Eigenvector.

Calculating Eigenvalues and Eigenvectors
---------

$$ Av = \lambda v = (A - \lambdaI)v = 0 $$

(0 is the zero matrix)

For there to be a non-zero $v$ then $A-\lambdaI$ must not be invertible, therefore the determinant must be 0.  

Hence the Eigenvalues of a matrix are the solutions of:

$$ det(A - \lambdaI) = 0 $$

This is called the **characteristic equation**. The roots of the characteristic equation are the Eigenvalues.

Calculating Eigenspaces (sets of Eigenvectors)
------

Once you have an Eigenvalue ($\lambda$) calculate the Eigenvectors for each Eigenvalue.

The λ-eigenspace of a matrix A are the solutions v to the linear system:

$$ (A - \lambdaI)v = 0 $$

Diagonalisation
=====

A matrix $A \in M_n (\mathbb{R})$ is *diagonalizable* if there exists an invertible matrix $P$ and a diagonal matrix $D$, such that 

$$ D = P^{-1}AP $$

> To be diagonalizable a $M_n$ matrix must have $n$ linearly independent Eigenvectors. 

**To find $P$ and $D$:**

Calculate the Eigenvalues and Eigenvectors of $A$ and form a matrix ($D$) with the Eigenvalues on the diagonal:

$$ D = \left( \begin{array}{ccc}
\lambda_1 & 0 & 0 \\
0 & \lambda_2 & 0 \\
0 & 0 & \lambda_3 \end{array} \right) $$

For the matrix $P$ place the Eigenvectors as columns, in the same order as their corresponding Eigenvalues. 

The matrix $A^2$ has the same Eigenvectors as $A$, but the Eigenvalues are squared ($\lambda^2$).

Calculating $A^k$
-----------

$$ A^k = (PDP^{-1})^k $$
$$ A^k = P D^{k} P^{-1} $$

and 

$$ D^{k} = \left( \begin{array}{ccc}
\lambda_1^k & 0 & 0 \\
0 & \lambda_2^k & 0 \\
0 & 0 & \lambda_3^k \end{array} \right) $$

Changing Base of a Linear Transformation
===========

A linear transformation may be easier in some bases than others. In particular we may look for a base that makes the matrix of the transformation triangular or diagonal. 

> Suppose $T: V \to V$ is a linear transformation on a finite dimensional vector space, with bases $B_1$ and $B_2$. $A_1$ and $A_2$ are the matrices of $T$ with respect to $B_1$ and $B_2$ (this means that using $A_2$ gives $A_2 v = [T(v)]_{B2}$. Then:

$$ P^{-1}A_1 P = A_2 \: and \: A_1 = P A_2 P^{-1} $$

Where $P = ([v_1]_{B1} ... [v_n]_{B1})$ is the transition matrix from $B2$ to $B1$, and $B2 = \{v_1, ..., v_n\}$.

Computing
======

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

TI Nspire
======

Matrix Augmentation:

```
augment(a,b)
```

Add multiples of rows:

```
mRowAdd(factor, matrix, source, target)
```

Swap rows:

```
rowSwap(matrix, source, target)
```

Multiply a row:

```
mrow(5, matrix, target)
```
