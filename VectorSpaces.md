Vector Spaces
======

[Vectors](Vectors.html)

A set of elements satisfying the vector axioms for *vector addition* and *scalar multiplication*.

Vector Addition axioms
---------

* If $u$ and $v$ $\in V$ then $(u+v) \in V$. (closed under addition)
* $u + v = v + u$ (commutativity)
* $u + (v + w) = (u + v) + w$ (associativity)
* There is a zero vector such that $u+0 = u$ for all $u \in V$.
* For each $u \in V$ there is a (negative) $-u$ such that $u + (-u) = 0$. Note that $-u$ is not necessarilly $(-1)u$.

Scalar multiplication axioms
------

* If $k$ is a scalar then $ku \in V$. (closed under multiplication)
* $k(u + v) = ku + kv$ (distributive law)
* $(k + m)u = ku + mu$ (distributive law)
* $k(mu) = (km)u$
* $1u = u$

Subspaces
========

A subspace is a subset of another subspace that still meets all the requirements to be a vector space.

For vector spaces ($VV$) over $R$, the subset $W$ is a subspace of $V$ if forall $u,v \in W, c \in R$:

1. $u + v \in W$ (closed under addition)
1. $cu \in W$ (closed under multiplication)

Finite Dimensional Vector Space
----

If it is possible to span a vector space $V$ over $\mathbb{R}$ using a finite set of
vectors, then we say $V$ is a *finite dimensional vector space*. E.g. $R^3$ is an infinite vector space with a finite basis.

$P_\infty$ is an infinite vector space with an infinite basis.

Linear Independence
------

The vectors $v_1,...,v_r$ are linearly independent if none of them can be written as a linear combination of the others.

$v_1,...,v_r$ are linearly dependent if there exists constants such that $c_1v_1,...,c_rv_r = 0$.

In matrix form this is

$$ (v_1 ... v_r) \left( \begin{array}{c}
c_1 \\
... \\
c_r \end{array} \right) = \left( \begin{array}{c}
0 \\
... \\
0 \end{array} \right) $$

If the matrix $(v_1 ... v_r)$ (each vector is a row) has $det = 0$ then the vectors are linearly dependent. The matrix has infinite solutions, hence the linear dependence. A single solution ($det \ne 0$) indicates a solution where all coefficients are 0, hence linearly independent.

If there are more vectors than elements in the vectors then they are not linearly independent.

Dimension
-----

The *dimension* of a vector space is the number of vectors in its basis.

Basis Vectors
======

Instead of specifying a vector as the line segment from the origin to a point, we can instead specify the vector as the sum of scalar multiples of non-coplanar unit vectors (the basis vectors). E.g.

The vector $(3,7,10)$ is $3i + 7j + 10k$ if $i,j,k$ are unit vectors along the $x,y,z$ axis.

Formally, a set of vectors are a basis of a vector space if they span the vector space and are linearly independent.

If $V$ is an n-dimensional vector space then any set of n linearly independent vectors is a basis of $V$.

### How to construct a basis of a vector space?

For a vector space $V$:

* Chose an arbitrary vector $v_1 \in V$.

* If $\{ v_1 \}$ spans $V$ then it is a basis of $V$.

* Else add another vector $v_2 \in V \notin span \{ v_1 \}$.

* If $\{ v_1, v_2 \}$ spans $V$ then it is a basis of $V$. Else continue.

### Determining if a set of vectors are a basis of a vector space

To be a basis of a vector space the vectors must:

* be linearly independent
* span the vector space

1. Determine if the vectors are **linearly independent**. If they are linearly independent then $0 = c_1v_1 + c_2v_2 + ... c_nv_n$. Represent as a system of linear equations. We know that there will be a least a trivial solution (zeros). Therefore, if the matrix of coefficients has a non-zero determinant we know there is a unique solution, which must be the trivial solution, therefore the vectors are linearly independent.

1. Determine if the vectors span the vector space. If they do then any vector in the space ($u$) can be formed as a linear combination of the set: $u = c_1v_1 + c_2v_2 + ... + c_nv_n$. Express as a matrix, with the elements of $u$ ($u_1,...,u_n$) as the column of constants, and solve for the constants. If the matrix has a non-zero determinant (is solvable) then we have shown that the set of vectors span the vector space.

Coordinate Vectors
-----

Express a vector of a vector space in terms of a different basis of the vector space. For basis $B = \{v_1,v_2,...,v_n\}$ and vector $u$:

$$ u = c_1v_1 + c_2v_2 + ... + c_nv_n $$

$$ \left( \begin{array}{c}
c_1 \\
c_2 \\
... \\
c_n \end{array} \right) $$

is the coordinate vector of $u$ with respect to the basis $B$ ($[u]_B$).

Change of Basis
--------

> The columns of the transition matrix from an old basis to a new basis are the coordinate vectors of the
old basis relative to the new basis.

That is:

* Express the old basis vectors in terms of the new basis vectors.

Let the old basis ($B$) vectors be $i = (1,0), j = (0,1)$ and the new basis ($B'$) vectors $i' = (1,1), j' = (2,1)$. The relationship between them is:

$$ i' = i + j $$
$$ j' = 2i + j $$

* Express as vectors:

$$ [i']_B = \left( \begin{array}{c}
1 \\
1 \end{array} \right) $$

$$ [j']_B = \left( \begin{array}{c}
2 \\
1 \end{array} \right) $$

* Form the transition matric from the columns:

$$ P_{B' \to B} = \left( \begin{array}{cc}
1 & 2 \\
1 & 1 \end{array} \right) $$

* Now the transition matrix is:

$$ [u]_B = P_{B' \to B} \: [u]_{B'} $$

Inner products
========

An *inner product* is a function that associates a real number with each pair of vectors in a vector space ($V$), such that the following axioms are satisfied:

* $<u,v> = <v,u>$ (symmetry)
* $<u + v, w> = <u,w> + <v,w>$ (additivity)
* $c<u,v> = <cu, v>$ (homogenity)
* $<u,u> \ge 0, u=0: <u,u> = 0$ (positivity)

A real vector space with an inner product is call a *real inner product space*.

The dot product ($u \cdot v$) is an inner product with the special names *Euclidean Inner Product* and *standard inner product*.

### Cauchy-Schwartz Inequality

If $u,v$ are vectors in a real inner product space $V$, then

$$ |<u,v>| \le \Vert u \Vert \Vert v \Vert $$

Norm of a real inner product space
-------------

$$ \Vert u \Vert = \sqrt{ <u,u> } $$

### Generalized Theorem of Pythagoras

$$ {\Vert u + v \Vert}^2 = {\Vert u \Vert}^2 + {\Vert v \Vert}^2 $$

Distance between vectors in a real inner product space
---------------------

The [distance between two vectors](http://localhost:4000/Vectors.html#distance-between-vectors) is the norm of the vector connecting them, therefore it is the norm of one vector minus the other.

$$ d(u,v) = \Vert u - v \Vert = \sqrt{ <u - v, u - v> } $$

Angle Between Vectors of an inner product space
-----------

$$ cos \theta = \frac{<u,v>}{\Vert u \Vert \Vert v \Vert} $$

Orthogonality of vectors of an inner product space
------

Vectors are considered orthogonal if $<u,v> = 0$. The zero vector is considered orthogonal to all other vectors in the inner product space.

Weighted Euclidean Inner Product
----

Like the Euclidean Inner Product, but with each term modified by a weight.

$$ <u,v> = w_1u_1v_1 + w_2u_2v_2 + ... $$

Where $w_1, w_2, ...$ are *weights* ($\in \mathbb{R}$).

> Note that the standard Euclidean inner product is the special case of the weighted Euclidean inner product in which all the weights are 1.

Orthogonal Compliments
--------

If W is a subspace of an inner product space V, then the set of all vectors in V that are orthogonal to
every vector in W is called the *orthogonal complement* of W and is denoted by the symbol $W^\bot$.

To find the orthogonal compliment:

1. Find the basis of $W$
1. Construct a matrix ($A$) with the basis vectors as rows
1. Find the null space of $A$ (the row space and [null space](matrices.html#null-space) are orthogonal complements)

Orthogonal Vectors
-------------

A set of vectors is *orthogonal* if all pairs of vectors in the set are orthogonal ($<v_i, v_j> = 0$).

Any orthogonal set of vectors is *linearly independent*.

Orthonormal Vectors
--------

A set of vectors is *orthonormal* if it is an orthogonal set and the norm of each vector in the set is 1 ($\Vert v_i \Vert = 1$).

Any orthonormal set of vectors is *linearly independent* (because also orthogonal).

To make an orthogonal vector orthonormal divide by its norm $\bigg(\frac{u}{\Vert u \Vert}\bigg)$.

> the inner product of an orthonormal vector (or any unit vector) is **1**. 

### Gram-Schmidt process

Is a method for orthonormalising a set of vectors in an inner product space, most commonly the Euclidean space $R^n$.

Every nonzero finite-dimensional inner product space has an orthonormal basis.

To convert a basis ${u_1,u_2,...u_r}$ into an orthogonal basis ${v_1,v_2,...,v_r}$, perform the following
computations:

* $v_1 = u_1$
* $v_2 = u_2 - \frac{<u_2,v_1>}{{\Vert v_1 \Vert}^2}v_1$
* $v_3 = u_3 - \frac{<u_3,v_1>}{{\Vert v_1 \Vert}^2}v_1 - \frac{<u_3,v_2>}{{\Vert v_2 \Vert}^2}v_2$
* ... continue for $r$ steps

Matrix Inner products
-------

Let $u$ and $v$ be vectors in $R^n$. If $A$ is an invertible $n x n$ matrix and $u \cdot v$ is the Euclidean inner product on $R^n$ then:

$$ <u,v> = Au \cdot Av$$

is an inner product on $R^n$ generated by $A$. Also:

$$ <u,v> = (Av)^TAu = v^TA^TAu $$
