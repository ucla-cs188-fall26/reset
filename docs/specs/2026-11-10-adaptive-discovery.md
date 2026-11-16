# Adaptive discovery for Reset

## Objective
Help people discover practices they may find useful, learn from their feedback, and retain relevant suggestions for their current moment. Success means helpful outcomes and a wider useful repertoire, rather than maximizing browsing time.

## Research and interpretation

- [Li et al., A Contextual-Bandit Approach to Personalized News Article Recommendation](https://arxiv.org/abs/1003.0146): contextual bandits combine context-dependent recommendations, exploration, and learning from feedback. This establishes the general framework, not evidence that a particular policy improves wellness outcomes.
- [Huleihel et al., Learning User Preferences in Non-Stationary Environments](https://proceedings.mlr.press/v130/huleihel21a.html): preferences can change over time, and models should account for that. Our exponentially weighted outcome memory is a simple engineering response; it is not their collaborative filtering algorithm.
- [Li et al., Unbiased Offline Evaluation of Contextual-bandit-based News Article Recommendation Algorithms](https://arxiv.org/abs/1003.5956): simulated users can introduce evaluation bias; randomized traffic enables replay evaluation under the paper's assumptions. Our tests establish behavior and invariants, not real-world efficacy.

## Audit before changes

The existing engine correctly separates eligibility constraints from ranking, combines feeling/goal/evidence/personal outcome signals, diversifies categories, and suppresses discovery in brief anxiety/overwhelm sessions. However:

1. Discovery selects the highest-ranked never-rated candidate from the same feeling shortlist. It is not a randomized experiment and cannot introduce an unrelated practice.
2. Ties rotate by completion count. That count is derived from a capped, deduplicated recent list, so it is not a dependable request counter.
3. Lifetime rating averages respond increasingly slowly as history grows.
4. Detail opens are ignored. Completion-derived affinity can reflect exposure rather than preference.
5. There is no direct refresh action.

## Implemented policy

1. Preserve all existing hard eligibility filters before any selection.
2. Retain two relevant, diverse best-fit suggestions.
3. Outside brief anxiety/overwhelm sessions, use the remaining slot for an unrated, not-recently-completed eligible practice, including practices outside the feeling shortlist. Sample with weight `(0.05 + score²)` and a 0.3 multiplier for a repeated category. This gives unfamiliar options a chance while favoring relevance and variety. A seeded exponential race makes the result stable for the same request and profile. The timestamp seed is independent of completion count.
4. Label discovery explicitly. Refresh excludes previous discovery choices for the current feeling selection. Exhaustion falls back to ordinary relevant recommendations. Refresh is not recorded as negative feedback.
5. Record detail opens as weak, capped interest (at most 0.015 score contribution inside the affinity component). Opens never count as helpfulness, completion, or retirement evidence.
6. Store the latest outcome estimate using `0.5 × new rating + 0.5 × previous estimate`, alongside the lifetime count and sum. Old profiles fall back to the lifetime mean until their next rating. Recent estimates drive personal fit, helpful-before copy, and repeated-negative retirement. This is decay by observation, not elapsed time.
7. Persist the optional fields in the existing v2 format, validating them when loading. No reset or migration is required.

The exploration rate, weighting, interest cap, and feedback smoothing are product heuristics. They are not learned optimal parameters or clinically validated thresholds. This is a lightweight stochastic adaptive recommender, not LinUCB, Thompson sampling, collaborative filtering, or a model of TikTok's implementation.

## Validation and next measurement

Unit/integration tests cover broad discovery across 300 request seeds, stable anchors, deterministic replay of a request, hard constraints across 200 seeds, refresh behavior, long-history preference changes, persistence, and existing flows.

Before claiming better recommendation quality, measure explicit helpfulness, negative outcomes, discovery-to-completion rate, and distinct practices found helpful. Compare against the previous policy with a controlled study. A later measurement layer should record actual impressions, policy version, context, selection probabilities, opens, completion, and optional ratings with clear retention controls. Do not interpret unclicked cards as dislikes: they may never have been viewed.

Remaining limitations: feedback is global per practice rather than feeling-specific; interest does not yet decay; discovery eventually exhausts rated candidates; no cross-user learning or impression-based exposure balancing exists; deduplicated recents still underestimate experience and repeated completion affinity. A proper contextual bandit and uncertainty model should follow reliable outcome/exposure collection, rather than pretending sparse click history proves benefit.
