---
layout: post
title: "Markov's inequality: what an average alone can tell you"
date: 2026-11-30 12:00:00-0600
description: "One number, the mean, already limits how often extreme values can happen."
tags: [math, probability]
author: Sakib Salam
_styles: |
  .markov-widget { max-width: 540px; margin: 1.25rem auto 0.25rem; padding: 0.9rem 1rem; border: 1px solid var(--global-divider-color); border-radius: 8px; background: var(--global-bg-color); }
  .markov-widget svg { display: block; width: 100%; height: auto; color: var(--global-text-color); font: inherit; overflow: visible; }
  .markov-controls { margin: 0 0 0.6rem; }
  .markov-controls label { display: block; margin: 0 0 0.25rem; }
  .markov-controls input[type="range"] { width: 100%; accent-color: var(--global-theme-color); }
  .markov-controls select { max-width: 100%; margin-top: 0.25rem; padding: 0.2rem 0.4rem; color: var(--global-text-color); background: var(--global-bg-color); border: 1px solid var(--global-divider-color); border-radius: 4px; font: inherit; }
  .markov-value { font-weight: 600; }
  .markov-readout { margin: 0.6rem 0 0; font-weight: 600; }
  .markov-readout .markov-note { font-weight: 400; }
  .markov-caption { max-width: 540px; margin: 0.25rem auto 1.25rem; font-size: 0.875rem; color: var(--global-text-color-light); }
  .markov-end { max-width: none; margin: 1rem 0; }
---

I've been meaning to start a blog for a while, somewhere to write about whatever is on my mind, and I kept getting stuck on where to begin. Then it seemed obvious. What better place to start than Markov?

I firmly believe the next step depends on the current one, and the current one is a consequence of the step right before it. If I can live a better day today, there's a good chance tomorrow will be a better day too.

That idea is the Markov property, and it isn't the result this post is about. It's the same Markov, though. Enough philosophy. On to the first post: Markov's inequality.

---

Imagine a town where the average household income is $50,000 a year. Now someone asks you: *what fraction of the town could be earning $250,000 or more?*

My first reaction would be that I can't answer that. I don't know if incomes follow a bell curve, whether a couple of billionaires live there, or anything else about how the money is spread out. All I have is one number, the average.

Turns out that one number is enough. **No more than 20% of the town can earn $250,000 or more.**

Why? Say 20% of households earn exactly $250,000 and everyone else earns nothing at all. Then the average is

$$
0.20 \times 250{,}000 + 0.80 \times 0 = 50{,}000,
$$

and that already uses up the whole $50,000. Now try 21%. Even with everyone else at zero, the average climbs to $52,500, which contradicts what we know. Since nobody's income can go below zero, there is no way to drag it back down. Move the slider and see where it breaks:

<div id="markov-share" class="markov-widget"></div>
<p class="markov-caption">Everyone below $250,000 is set to $0, the most generous case. Above 20%, even that can't keep the average at $50,000.</p>
<noscript><p class="markov-caption">The interactive figures need JavaScript.</p></noscript>

That simple bit of bookkeeping is Markov's inequality.

## The statement

Take any random variable $$X$$ that can't be negative, and any cutoff $$a > 0$$. Then

$$
\mathbb{P}(X \ge a) \le \frac{\mathbb{E}[X]}{a}.
$$

In words: the chance that $$X$$ is at least $$a$$ can't be bigger than the mean divided by $$a$$. For our town that's $$50{,}000 / 250{,}000 = 0.2$$. Notice the bound shrinks like $$1/a$$, so if you double the cutoff, the bound is cut in half.

## Two words worth slowing down for

**Non-negative.** Everything hangs on $$X \ge 0$$. Income, the time you wait for a bus, heights, counts: all fine. Drop this condition and the inequality falls apart. Picture a town where half the households earn $250,000 and the other half owe $250,000. The average is $0, but half the town is at $250,000, while Markov would say nobody is. The debt cancels out the high earners, and the average stops telling you anything about the tail.

**Monotone.** A monotone (non-decreasing) function never goes down: if $$x_1 \le x_2$$, then $$f(x_1) \le f(x_2)$$. Two monotone facts matter here. First, $$\mathbb{P}(X \ge a)$$ can only stay the same or drop as you raise the bar $$a$$. Second, and this is the one the proof needs, expectation is monotone: if one random variable is always at least as big as another, its average is at least as big too.

## The proof, in one picture

The trick is to compare $$X$$ with a much cruder version of itself, something that equals $$a$$ when $$X \ge a$$ and $$0$$ otherwise. We write it as $$a \cdot \mathbf{1}\{X \ge a\}$$, where the indicator $$\mathbf{1}\{\cdot\}$$ is just a switch: 1 when the condition is true, 0 when it isn't.

<div id="markov-proof" class="markov-widget"></div>
<p class="markov-caption">The line X is never below the step. Averaging both sides gives E[X] ≥ a · P(X ≥ a).</p>

Look at the picture. The line never goes below the step:

- If $$X \ge a$$, the step is at height $$a$$, and $$X$$ is at least $$a$$.
- If $$X < a$$, the step is at $$0$$, and $$X$$ is at least $$0$$ because it can't be negative.

So $$X \ge a \cdot \mathbf{1}\{X \ge a\}$$ no matter what. Take the average of both sides. Expectation is monotone, and the average of an indicator is just a probability, so

$$
\mathbb{E}[X] \ge a \cdot \mathbb{P}(X \ge a).
$$

Divide by $$a$$ and we're done. Two lines!

The shaded region is everything the bound ignores. The bound is exact only if that region averages to zero, which means $$X$$ only ever takes the values $$0$$ and $$a$$. That's our town from the beginning: 20% at $250,000 and everyone else at zero.

## So how good is the bound?

Most of the time, not very. That's what you pay for assuming almost nothing. The plot below keeps the mean at $50,000 and compares the real tail probability with Markov's bound for three different ways the incomes could be spread out.

<div id="markov-tail" class="markov-widget"></div>
<p class="markov-caption">Mean fixed at $50,000. The bound holds for all three, but only the all-or-nothing town touches it, and only at $250,000.</p>

At $$a = 250{,}000$$, an exponential income distribution puts only $$e^{-5} \approx 0.7\%$$ of households above the cutoff, while Markov allows up to 20%. The log-normal has a heavier right tail and gets to about 1.7%. Still nowhere close.

The reason is that Markov's inequality has to hold for every non-negative distribution with that mean, including the worst one. For any particular distribution it's usually way off. I think of it as a safety net you can always fall back on rather than an estimate.

## Check it in R

I like to see these things by simulation:

```r
set.seed(1)
x <- rexp(1e6, rate = 1 / 50000)  # exponential incomes, mean 50,000
a <- 250000

mean(x >= a)  # simulated tail, about 0.0067
mean(x) / a   # Markov bound, about 0.2
```

For the log-normal case, swap in `rlnorm(1e6, meanlog = log(50000) - 0.5, sdlog = 1)`.

## Why care about such a weak bound?

Because it asks for so little, you can build sharper bounds on top of it. Apply Markov to $$(X - \mu)^2$$, which is non-negative, and out comes Chebyshev's inequality:

$$
\begin{aligned}
\mathbb{P}\big(\lvert X - \mu \rvert \ge k\big) &= \mathbb{P}\big((X - \mu)^2 \ge k^2\big) \\
&\le \frac{\operatorname{Var}(X)}{k^2}.
\end{aligned}
$$

Apply it to $$e^{tX}$$ with $$t > 0$$ and you get the Chernoff bound,

$$
\mathbb{P}(X \ge a) = \mathbb{P}\big(e^{tX} \ge e^{ta}\big) \le e^{-ta}\, \mathbb{E}\big[e^{tX}\big],
$$

which can drop off exponentially in $$a$$. Same two-line proof every time. The only thing that changes is which non-negative quantity you feed into it.

## A bit of history

The name is a little unfair. The inequality shows up earlier in the work of Markov's teacher, Pafnuty Chebyshev, and plenty of analysis books still call it Chebyshev's inequality. The one we now call Chebyshev's inequality was first proved by Irénée-Jules Bienaymé in 1853 and more generally by Chebyshev in 1867, and Markov gave another proof in his 1884 thesis. So the names got shuffled a bit along the way.

## References and further reading

1. Wasserman, L. (2004). *All of Statistics: A Concise Course in Statistical Inference*. Springer. Chapter 4 covers Markov, Chebyshev, and related inequalities.
2. Casella, G., & Berger, R. L. (2002). *Statistical Inference* (2nd ed.). Duxbury. Section 3.6.
3. Ross, S. M. (2019). *A First Course in Probability* (10th ed.). Pearson. Chapter 8.
4. Pishro-Nik, H. (2014). *Introduction to Probability, Statistics, and Random Processes*. Kappa Research. [Section 6.2.2](https://probabilitycourse.com/chapter6/6_2_2_markov_chebyshev_inequalities.php), free online.
5. Boucheron, S., Lugosi, G., & Massart, P. (2013). *Concentration Inequalities: A Nonasymptotic Theory of Independence*. Oxford University Press. Where to go next for Chernoff-type bounds.
6. Seneta, E. (2013). A tricentenary history of the law of large numbers. *Bernoulli, 19*(4), 1088–1121. [https://doi.org/10.3150/12-BEJSP12](https://doi.org/10.3150/12-BEJSP12)
7. [Markov's inequality](https://en.wikipedia.org/wiki/Markov%27s_inequality) and [Chebyshev's inequality](https://en.wikipedia.org/wiki/Chebyshev%27s_inequality), Wikipedia, for the history and naming.

---

<p class="markov-caption markov-end"><em><strong>AI disclosure.</strong> Claude (Anthropic) assisted with formatting and editing the text, wrote the code for the interactive plots, and helped find references. I reviewed the final version and take responsibility for its content.</em></p>

<script defer src="{{ '/assets/js/blog/markov-inequality.js' | relative_url }}"></script>
