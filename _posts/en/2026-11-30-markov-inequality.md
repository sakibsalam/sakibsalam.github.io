---
layout: post
title: "Markov's inequality: what an average alone can tell you"
date: 2026-11-30 12:00:00-0600
description: "One number, the mean, already limits how often extreme values can happen."
tags: [math, probability]
author: Sakib Salam
_styles: |
  .markov-widget { margin: 1.5rem 0 0.25rem; padding: 0.9rem 1rem; border: 1px solid var(--global-divider-color); border-radius: 8px; background: var(--global-bg-color); }
  .markov-widget svg { display: block; width: 100%; height: auto; color: var(--global-text-color); font: inherit; overflow: visible; }
  .markov-controls { margin: 0 0 0.6rem; }
  .markov-controls label { display: block; margin: 0 0 0.25rem; }
  .markov-controls input[type="range"] { width: 100%; accent-color: var(--global-theme-color); }
  .markov-controls select { max-width: 100%; margin-top: 0.25rem; padding: 0.2rem 0.4rem; color: var(--global-text-color); background: var(--global-bg-color); border: 1px solid var(--global-divider-color); border-radius: 4px; font: inherit; }
  .markov-value { font-weight: 600; }
  .markov-readout { margin: 0.6rem 0 0; font-weight: 600; }
  .markov-readout .markov-note { font-weight: 400; }
  .markov-caption { margin: 0.25rem 0 1.5rem; font-size: 0.875rem; color: var(--global-text-color-light); }
---

I've been meaning to start a blog for a while, somewhere to write about whatever is on my mind, and I kept getting stuck on where to begin. Then it seemed obvious. What better place to start than Markov?

I firmly believe the next step depends on the current one, and the current one is a consequence of the step right before it. If I can live a better day today, there's a good chance tomorrow will be a better day too.

That idea is the Markov property, and it isn't the result this post is about. It's the same Markov, though. Enough philosophy. On to the first post: Markov's inequality.

---

Imagine a town where the average household income is $50,000 a year. Someone asks you: what fraction of households could be earning $250,000 or more?

It sounds like a question you can't answer. You don't know whether incomes follow a bell curve, whether a few billionaires live there, or how anything else is spread out. All you have is one number, the average.

That one number is enough to say this for certain: **at most 20% of households earn $250,000 or more.**

Here is why. Suppose 20% of households earn exactly $250,000 and everyone else earns nothing. The average is then

$$
0.20 \times 250{,}000 + 0.80 \times 0 = 50{,}000.
$$

That uses up the whole average. Push the share of high earners to 21% and the average has to be at least $52,500, even if everyone else earns zero. Incomes can't go below zero, so nothing is left to pull the average back down. Try it yourself:

<div id="markov-share" class="markov-widget"></div>
<p class="markov-caption">Everyone below $250,000 is set to $0, the most generous case. Above 20%, even that can't keep the average at $50,000.</p>
<noscript><p class="markov-caption">The interactive figures need JavaScript.</p></noscript>

That argument is Markov's inequality.

## The statement

For any random variable $$X$$ that can't be negative, and any cutoff $$a > 0$$,

$$
\mathbb{P}(X \ge a) \le \frac{\mathbb{E}[X]}{a}.
$$

The chance that $$X$$ reaches $$a$$ is at most the mean divided by $$a$$. In the town, $$\mathbb{E}[X] = 50{,}000$$ and $$a = 250{,}000$$, so the bound is $$50{,}000 / 250{,}000 = 0.2$$. Raise the cutoff and the bound falls like $$1/a$$: double it and the bound halves.

## Two words that do the work

**Non-negative.** The whole argument rests on $$X \ge 0$$. Income, waiting times, heights, and counts all qualify. Without it the inequality fails. Suppose half the households earn $250,000 and the other half are $250,000 in debt. The average is $0, yet half the town clears $250,000, while Markov's bound would claim nobody does. Negative values let the high earners hide behind the debtors.

**Monotone.** A monotone (non-decreasing) function never goes down: if $$x_1 \le x_2$$ then $$f(x_1) \le f(x_2)$$. Two monotone facts show up here. The tail $$\mathbb{P}(X \ge a)$$ can only stay flat or fall as you raise the cutoff $$a$$. And expectation is monotone: if one random variable is always at least as large as another, its average is at least as large too. The proof below runs on this second fact.

## The proof in one picture

Compare $$X$$ with a cruder quantity that equals $$a$$ when $$X \ge a$$ and $$0$$ otherwise. Write it as $$a \cdot \mathbf{1}\{X \ge a\}$$, where the indicator $$\mathbf{1}\{\cdot\}$$ is 1 when the condition holds and 0 when it doesn't.

<div id="markov-proof" class="markov-widget"></div>
<p class="markov-caption">The line X is never below the step. Averaging both sides gives E[X] ≥ a · P(X ≥ a).</p>

The line never dips below the step:

- If $$X \ge a$$, the step sits at height $$a$$, and $$X$$ is at least $$a$$.
- If $$X < a$$, the step sits at $$0$$, and $$X$$ is at least $$0$$ because it is non-negative.

So $$X \ge a \cdot \mathbf{1}\{X \ge a\}$$ always holds. Take averages of both sides. Expectation is monotone, and the average of an indicator is a probability, so

$$
\mathbb{E}[X] \ge a \cdot \mathbb{P}(X \ge a).
$$

Divide by $$a$$ and you have the inequality.

The shaded gap in the picture is everything the bound throws away. The bound is exact only when that gap averages to zero, which happens when $$X$$ takes just the two values $$0$$ and $$a$$. That is the town from the opening, where 20% earn $250,000 and everyone else earns nothing.

## How good is the bound?

Usually loose, which is the price of assuming almost nothing. The plot below keeps the mean at $50,000 and compares the actual chance of reaching the cutoff with Markov's bound, for three ways incomes could be spread out.

<div id="markov-tail" class="markov-widget"></div>
<p class="markov-caption">Mean fixed at $50,000. The bound holds for all three, but only the all-or-nothing town touches it, and only at $250,000.</p>

At $$a = 250{,}000$$, the exponential tail is $$e^{-5} \approx 0.7\%$$ against Markov's 20%. The log-normal, with its longer right tail, reaches about 1.7%.

Markov's inequality is a guarantee. It has to hold for every non-negative distribution with that mean, the worst one included, so for any particular distribution it is usually far from the truth.

## Check it in R

```r
set.seed(1)
x <- rexp(1e6, rate = 1 / 50000)  # exponential incomes, mean 50,000
a <- 250000

mean(x >= a)  # simulated tail, about 0.0067
mean(x) / a   # Markov bound, about 0.2
```

Swap in `rlnorm(1e6, meanlog = log(50000) - 0.5, sdlog = 1)` for the log-normal case.

## Why such a weak bound matters

Its strength is how little it assumes, and sharper bounds are built on top of it. Apply Markov to $$(X - \mu)^2$$, which is non-negative, and you get Chebyshev's inequality:

$$
\mathbb{P}\big(\lvert X - \mu \rvert \ge k\big) = \mathbb{P}\big((X - \mu)^2 \ge k^2\big) \le \frac{\operatorname{Var}(X)}{k^2}.
$$

Apply it to $$e^{tX}$$ for some $$t > 0$$ and you get the Chernoff bound,

$$
\mathbb{P}(X \ge a) = \mathbb{P}\big(e^{tX} \ge e^{ta}\big) \le e^{-ta}\, \mathbb{E}\big[e^{tX}\big],
$$

which can fall off exponentially in $$a$$. Each one is the same short proof with a better choice of non-negative variable.

## A bit of history

The inequality carries Markov's name, but it appeared earlier in the work of his teacher, Pafnuty Chebyshev, and many analysis texts still call it Chebyshev's inequality. The result we now call Chebyshev's inequality was first proved by Irénée-Jules Bienaymé in 1853 and more generally by Chebyshev in 1867. Markov gave another proof in his 1884 thesis.

## References and further reading

1. Wasserman, L. (2004). *All of Statistics: A Concise Course in Statistical Inference*. Springer. Chapter 4 covers Markov, Chebyshev, and related inequalities.
2. Casella, G., & Berger, R. L. (2002). *Statistical Inference* (2nd ed.). Duxbury. Section 3.6.
3. Ross, S. M. (2019). *A First Course in Probability* (10th ed.). Pearson. Chapter 8.
4. Pishro-Nik, H. (2014). *Introduction to Probability, Statistics, and Random Processes*. Kappa Research. [Section 6.2.2](https://probabilitycourse.com/chapter6/6_2_2_markov_chebyshev_inequalities.php), free online.
5. Boucheron, S., Lugosi, G., & Massart, P. (2013). *Concentration Inequalities: A Nonasymptotic Theory of Independence*. Oxford University Press. Where to go next for Chernoff-type bounds.
6. Seneta, E. (2013). A tricentenary history of the law of large numbers. *Bernoulli, 19*(4), 1088–1121. [https://doi.org/10.3150/12-BEJSP12](https://doi.org/10.3150/12-BEJSP12)
7. [Markov's inequality](https://en.wikipedia.org/wiki/Markov%27s_inequality) and [Chebyshev's inequality](https://en.wikipedia.org/wiki/Chebyshev%27s_inequality), Wikipedia, for the history and naming.

---

<p class="markov-caption"><em>I wrote this post with help from Claude (Anthropic), which helped edit the text, build the interactive figures, and find references and study material.</em></p>

<script defer src="{{ '/assets/js/blog/markov-inequality.js' | relative_url }}"></script>
