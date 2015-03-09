Population
---

The full set of measurements.

Sample
---

A subset of the population.

Variable
----

A characteristic of an item in the sample or population.

Statistic
---

Numerical description of a sample characteristic. e.g. mean of a sample.

Parameter
----

Numerical description of a population characteristic. e.g. mean of a population.

Data Classification
----

Qualitative or Quantitative

Qualitative can be **nominal** or **ordinal**. Ordinal means the number shows the order.

Quantitative can be interval scale (like Celcius) or ratio scale (has a meaningful zero, like Kelvin).

Discrete or Continuous.

Displaying Data
----

Graphical or tabular (e.g. frequency table shows counts of category frequencies).

For qualitative data use a pie chart or bar chart.

For quantitative data use a histogram or box plot. Histogram is only good for continuous data.

### Bivariate Data

Use a scatterplot. Shows the relationship between two quantitative variables. Put the independent variable on the x axis and the dependent variable on the y axis.

Measures of central location
----

### Mean.

<img src="img/average.gif"/>

    \bar{x} = \frac{1}{n} \sum_{i=1}^{n} x_i

### Median

The middle value. For an odd-numbered collection take middle value. For an even numbered collection take the average of the two middle values.

### Mode

The value that occurs the most times. Important for qualitative data.

### Standard Deviation

A measure of dispersion of a set of data values. Represented by lower case sigma (σ) for populations and s for samples.

The square root of the sum of the squared difference of each item from the mean divided by `n` (for population) or `n-1` (for sample).



http://en.wikipedia.org/wiki/Standard_deviation#Basic_examples

### Sample Variance

Written `s^2`. The sum or the squared differences of each item from the mean, divided by `n` (for population) or `n-1` (for sample). The standard deviation squared.

<img src="http://latex.codecogs.com/gif.latex?s%5E2%20%3D%20%5Cfrac%7B1%7D%7Bn-1%7D%5Csum_%7Bi%3D1%7D%5En%20%28x_i%20-%20%5Cbar%7Bx%7D%29%5E2"/>

    s^2 = \frac{1}{n-1}\sum_{i=1}^n (x_i - \bar{x})^2

### Standard error of the mean

A convention that informs the reader how variable the the observed mean is as an estimate of the true mean.

<img src="http://latex.codecogs.com/gif.latex?SE_{\bar{x}}&space;=&space;\frac{s}{\sqrt{n}}" />

    SE_{\bar{x}} = \frac{s}{\sqrt{n}}

### Inter quartile range

The 75th percentile - the 25th percentile.

    IQR = Q_{3} - Q_{1}

### Range

Largest observation - smallest observation.

### Coefficient of variation

CV.

<img src="http://latex.codecogs.com/gif.latex?%5Cfrac%7Bs%7D%7B%5Cbar%7Bx%7D%7D" />

    \frac{s}{\bar{x}}

Skewness
-----

Data is skewed to the extent that the mean and median differ. Non-skewed data is called **symmetric**.

### Skewed to the right

The mean is greater than the median. The  bulge is on the left.

### Skewed to the left

The mean < median. The bulge is on the right.
