An `outcome` is a result of an `experiment`. The `sample space (S)` is the set of all possible outcomes. An `event` is a subset of the `sample space (S)`.

If all outcomes of an experiment are equally likely then:

    P(E) = n(E) / n(S)

i.e. the probability of event `E` is the # of outcomes that belong to the event divided by the total number of outcomes. E.g. E = heads and I toss a coin then `P(E) = 1/2`.

The complement of an event `A` is the rest of the sample space:

<img src="http://latex.codecogs.com/gif.latex?%5Cbar%7BA%7D%20%3D%20S%20-%20A"/>

    \bar{A} = S - A

<img src="http://latex.codecogs.com/gif.latex?P%28%5Cbar%7BA%7D%29%20%3D%201%20-%20P%28A%29"/>

    P(\bar{A}) = 1 - P(A)

<img src="http://latex.codecogs.com/gif.latex?P%28A%29%20&plus;%20P%28%5Cbar%7BA%7D%29%20%3D%20P%28S%29%20%3D%201"/>

i.e. The event `A` or its compliment must always happen. So it has the same probability as the sample space, which is `1`.

    P(A) + P(\bar{A}) = P(S) = 1

### Probability of combined events

    P(A ∪ B) = P(A) + P(B) - P(A ∩ B)

### Conditional Probability

Probability of B, given A:

    P(B|A)

#### Conditional probability rule

    P(B|A) = P(A ∩ B) / P(A)

#### Product Rule

For independent events `P(B|A) = P(B)` so the conditional probability rule becomes `P(B|A) = P(A ∩ B) / P(A)` or `P(A ∩ B) = P(B|A) * P(A)`

When `A` and `B` are independent then `P(A|B) = P(A)` and `P(B|A) = P(B)` so the product rule becomes

    P(A ∩ B) = P(A) * P(B)

### Expected # of Occurances

    = n * P(E)

Where n = # of experiments.

### Probability Tree

Shows all possible outcomes of an experiment. The first branches have marginal probabilities. Subsequent branches have conditional probabilities. The probabilities of the leaf nodes sum to `1`.

<script>
</script>
