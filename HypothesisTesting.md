Hypothesis Testing
===

A type of inference. Asses the evidence provided by a sample about some claim concerning a population parameter. Eg. If a player makes 8 of 20 free throws does that indicate that their claim of making 75% of free throws is false? (Answer: yes. The probability of making 8 of 20 given a 75% rate is 0.0009 (p-value), which is less than 0.05)

Given information about a population and a sample we may want to show if the difference is statistically significant.

<script>
Q>>> Hypothesis testing (tests of significance) is a technique to ... <<<
A>>> Infer from a sample statistic if that statistic matches the population, within a specified level of significance. <<<
</script>

Summary of Steps in Hypothesis Testing
---

1. Write the null and alternative hypothesis.

1. State the level of significance (0.05 by default) (written $\alpha$)

1. State the test statistic and its sampling distribution

1. Find the rejection criterion

1. Calculate the p-value or test statistic

1. Decision and conclusion

### The Null Hypothesis ($H_0$)

The null hypothesis is the 'no change' or 'no effect' hypothesis. For this hypothesis testing the null hypothesis is that the population and sample are the same.

### Alternative Hypothesis ($H_a$)

The hypothesis that this is a change. Indicated by showing that the observed values are sufficiently unlikely (less than the level of significance) under the null hypothesis.

P-values
---

The probability (assuming $H_0$) that the test statistic equals or is more extreme than the observed value. ie the probability of the observed result under the null hypothesis.

Critical Values
---

Approximate P-values using a test statistic and critical values from a table.

One-sample Z test statistic
---

$$ Z = \frac{\bar{X} - \mu}{\frac{\sigma}{\sqrt{n}}} \sim N(0,1) $$

Then find the probability (assuming N(0,1)) of Z. This requires $n$ to be large (>30).

One-sample T test statistic
---

For single sample quantitative data we generally test the null hypothesis $H_0: \mu = \mu_0$. ie does the sample mean match the population mean within an allowed level of significance?

$$ t = \frac{\bar{X} - \mu_0}{\frac{S}{\sqrt{n}}} \sim t_{n-1} $$

NOTE: $S$ is the standard deviation of the **sample**.

#### Using R

    t.test(c(1,2,3,4,5,6,7,8,9,1,1,1),mu=7)
    One Sample t-test

    data:  c(1, 2, 3, 4, 5, 6, 7, 8, 9, 1, 1, 1)
    t = -3.5178, df = 11, p-value = 0.004817
    alternative hypothesis: true mean is not equal to 7
    95 percent confidence interval:
    2.122994 5.877006
    sample estimates:
    mean of x
          4

To specify the type of comparison use `alternative = "two.sided" | "less" | "greater"`.

With a p-value of `0.004817` it is extremely unlikely that this sample came from a t-distribution with mean=7. Therefore, $H_0$ is rejected.

1-sample test of proportion
---

For a single sample of qualitative data. Requires:

$$ np > 5, n(1-p) > 5 $$

Test statistic is:

$$ Z = \frac{\hat{p} - p}{\sqrt{\frac{p(1-p)}{n}}} \sim N(0,1) $$

### Conditions for inference

* The data used for the estimate are an SRS from the population 
studied
* if $np > 5$ and $n(1-p) > 5$ then (using Central Limit Theorem) Z has approximately a N(0,1) distribution. 


<script>
Q>>> What is the standardising formula for proportions? <<<
A>>> $$ Z = \frac{\hat{p} - p}{\sqrt{\frac{p(1-p)}{n}}} \sim N(0,1) $$ <<<
Q>>> What is the test to determine if a qualitative sample can be considered normal? <<<
A>>> $$np > 5$$ and $$n(1-p) > 5$$ <<<
</script>

### Using R

    prop.test(# of successes, n, p, alternative = "two.sided" | "less" | "greater", correct=F)

The `correct` parameter is for continuity correction.

Example from slides:

    prop.test(137,500,.242,alternative="greater",correct=F)

    1-sample proportions test without continuity correction

    data:  137 out of 500, null probability 0.242
    X-squared = 2.7912, df = 1, p-value = 0.04739
    alternative hypothesis: true p is greater than 0.242
    95 percent confidence interval:
    0.2424737 1.0000000
    sample estimates:
    p
    0.274
    
Types of Errors
----

### Type 1 Error

$H_0$ is true, but we reject it. I.e. we claim a statistically significant effect when there isn't one. 

> Convicting an innocent person

### Type 2 Error

$H_0$ is false, ($H_a$ is true) but we do not reject $H_0$. I.e. there is a statistically significant effect, but we do not claim it.

> Releasing a guilty person

Power
----

Probability of correctly rejecting $H_0$. Probability of rejecting H_0|it is false.
