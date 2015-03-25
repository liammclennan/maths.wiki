A experiment outcome that cannot be known in advance. E.g.

Experiment:       Toss coin 10 times
Random Variable:  # of heads
Outcome:          7 heads, 3 tails

`Random` seems a bit misleading, since we can know the probability of particular outcomes. We call a phenomenon random if individual outcomes are uncertain.

By convention, the random variable itself is given an upper-case identifier (`X`), while a particular instance of the random variable is given a lower-case identifier (`x`).

### rangespace

    The set of possible values that a random variable may take.

### Expected Value (`E(x)`)

The mean of the random variable.

### Probability Function

`f(x)` or `P(X=x)`. A function that gives the probability of particular outcomes. Continuing the earlier example (`X` = # of heads) P(X=7) is the probability of getting 7 heads in 10 coin tosses.

### Cumulative Distribution Function

    F(x) = P(X <= x)

Relies on some sequence of outcomes. The function gives the cumulative probability of the current outcome plus all the come before it.

### The Binomial Distribution

The distribution of the number of successes in $n$ independent yes/no experiments, each of which yields success with a probability $p$.

> The probability of a 'number of heads' in 10 experiments of a coin toss is a binomial distribution, with $n = 10$ and $p = 0.5$.

### Binomial Probability

Recall:

Experiment:       Toss coin 10 times
Random Variable:  # of heads
Outcome:          7 heads, 3 tails

$$ P(X = x) = {n \choose x}p^x(1-p)^{n-x} $$

therefore, `X = # of heads, x = 7, n = 10, p=0.5`

$$ P(X = 7) = {10 \choose 7}0.5^70.5^3 =  $$

Explanation:

$0.5^7 * 0.5^3$ is the probability of any one way of getting 7 heads out of 10, e.g. HHHHHHHTTT or TTTHHHHHHH. ${10 \choose 7}$ is the number of ways in which 7 heads out of ten can occur.

NOTE: TI-nspire has this function as binomPdf(n, p, x). (not case sensitive). Also has nPr and nCr functions.
