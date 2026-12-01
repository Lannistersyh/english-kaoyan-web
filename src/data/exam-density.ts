import type { Question } from '../types'

/* * Exam-density series: ten original passages written to the length and syntactic
 * difficulty of the English I reading section (~500 words, five questions each).
 * Correct options are distributed across A-D within each passage. */

export const examDensityArticles: Question[] = [
  {
    id: 'ed-1',
    type: 'reading',
    source: 'builtin',
    sourceLabel: 'Exam-density series',
    title: 'The Price of Noticing',
    suggestedMinutes: 6,
    passage: `That attention is finite has never been in doubt; what is new is the industry that has grown up around the fact. When Herbert Simon observed, half a century ago, that a wealth of information creates a poverty of attention, he was describing an accounting problem without anticipating the scale on which it would be exploited. Today the phrase "attention economy" names a market in which the scarce good is not content but the capacity to attend to it, and in which the firms that capture that capacity most efficiently are rewarded not for informing their users but for retaining them.

The mechanism is familiar enough to be taken for granted. A platform that measures success in minutes watched will discover, with the relentless logic of an optimizer, that outrage, novelty and unfinished stories hold viewers longer than accuracy requires; nothing in the design needs to intend this outcome, and no individual engineer need approve of it. Because the currency is engagement rather than satisfaction, the system can produce, at scale, a product that its own makers would not choose to consume. The resulting market clears at a price that no participant would have agreed to in advance, which is the classic signature of an externality rather than of a conspiracy.

The consequences are unevenly distributed and rarely visible to those who bear them. Sustained attention is what makes argument possible: a reader who cannot hold a claim in mind for more than a paragraph cannot weigh it against its rivals, and a public that consumes conclusions without the premises that support them becomes, in effect, easier to govern and harder to persuade. What looks like a private habit of scrolling is therefore also a civic condition, though the connection is easy to overlook because its costs arrive slowly and are paid in installments.

Skeptics object that the diagnosis flatters the diagnosed. Attention, they point out, has never been zero-sum in any simple sense: reading a novel and watching a debate both demand it, and a person may attend more carefully to a film than to a lecture. On this view the problem is not quantity but quality, and the remedy lies in cultivating judgment rather than in redesigning platforms. The objection has force, yet it mistakes a necessary condition for a sufficient one; judgment, like any skill, requires material to work on, and a environment engineered to interrupt it supplies very little.

The more defensible conclusion is narrower than the jeremiads and more demanding than the platitudes. Attention behaves less like a personal resource than like a commons: individually rational choices deplete it, and no single user can restore it by willpower alone. Treating it as a commons suggests interventions at the level of design, of default settings and of the metrics by which platforms are judged, rather than at the level of exhortation. Whether such interventions can survive the incentives they are meant to correct remains, of course, an open question; that it is open is itself a reason to keep asking it.`,
    passageAnnotations: [
      { id: 'ed1-a1', type: 'claim', text: 'the scarce good is not content but the capacity to attend to it', note: 'The passage\'s central definition of the attention economy.' },
      { id: 'ed1-a2', type: 'evidence', text: 'outrage, novelty and unfinished stories hold viewers longer than accuracy requires', note: 'Mechanism, not intent: the optimizer selects for retention.' },
      { id: 'ed1-a3', type: 'attitude', text: 'The objection has force, yet it mistakes a necessary condition for a sufficient one', note: 'The author\'s concessive move: the skeptics are partly right but incomplete.' },
      { id: 'ed1-a4', type: 'claim', text: 'Attention behaves less like a personal resource than like a commons', note: 'The conclusion the argument is built to support.' },
    ],
    items: [
      {
        id: 'ed1-q1',
        kind: 'choice',
        stem: 'In the first paragraph, the "attention economy" is described as a market in which firms are rewarded for',
        options: [
          { id: 'A', text: 'keeping users engaged rather than keeping them informed' },
          { id: 'B', text: 'charging users for access to scarce content' },
          { id: 'C', text: 'measuring the accuracy of what they publish' },
          { id: 'D', text: 'producing more information than their competitors' },
        ],
        correctIds: ['A'],
        analysis: 'The paragraph says the scarce good is the capacity to attend, and firms are rewarded "not for informing their users but for retaining them" — engagement, stated as a contrast with information.',
        distractors: [
          { optionId: 'D', type: 'Opposite meaning', why: 'The passage says information is abundant; attention is what is scarce.' },
          { optionId: 'B', type: 'Unsupported claim', why: 'No price charged to users is mentioned; the currency is engagement.' },
        ],
        vocabNotes: ['retain v. to keep someone using a service', 'scarce adj. in short supply relative to demand'],
        score: 2,
      },
      {
        id: 'ed1-q2',
        kind: 'choice',
        stem: 'The comparison with an externality implies that the outcome of attention markets is',
        options: [
          { id: 'A', text: 'the product of a deliberate plan by platform owners' },
          { id: 'B', text: 'a cost imposed on third parties by transactions they did not choose' },
          { id: 'C', text: 'inevitable because users are irrational' },
          { id: 'D', text: 'beneficial once the price mechanism is allowed to work' },
        ],
        correctIds: ['B'],
        analysis: 'The passage contrasts an externality with a conspiracy: the market clears at a price "no participant would have agreed to in advance", i.e. costs fall on people outside the transaction.',
        distractors: [
          { optionId: 'A', type: 'Opposite meaning', why: 'The sentence explicitly denies intention ("nothing in the design needs to intend this").' },
          { optionId: 'C', type: 'Over-inference', why: 'Irrationality is never invoked; the argument is structural.' },
        ],
        vocabNotes: ['externality n. a cost or benefit borne by people not party to a transaction', 'clear v. (of a market) to reach a price at which trade occurs'],
        score: 2,
      },
      {
        id: 'ed1-q3',
        kind: 'choice',
        stem: 'The author\'s attitude toward the skeptics in the fourth paragraph is best described as',
        options: [
          { id: 'A', text: 'enthusiastic, because they identify the real remedy' },
          { id: 'B', text: 'dismissive, because their objection has already been refuted' },
          { id: 'C', text: 'sympathetic but unconvinced, because they confuse a necessary condition with a sufficient one' },
          { id: 'D', text: 'neutral, because the passage declines to evaluate their claim' },
        ],
        correctIds: ['C'],
        analysis: 'The author grants that "the objection has force" and then adds "yet" — conceding value while denying sufficiency, a qualified rejection rather than a dismissal.',
        distractors: [
          { optionId: 'B', type: 'Degree error', why: '"Has force" is not dismissal; the author accepts the objection has merit.' },
          { optionId: 'A', type: 'Opposite meaning', why: 'Their remedy (judgment alone) is precisely what the author calls insufficient.' },
        ],
        vocabNotes: ['concessive adj. granting a point before countering it', 'sufficient condition n. a condition that guarantees the outcome'],
        score: 2,
      },
      {
        id: 'ed1-q4',
        kind: 'choice',
        stem: 'The word "zero-sum" in the fourth paragraph most nearly means',
        options: [
          { id: 'A', text: 'impossible to sustain over time' },
          { id: 'B', text: 'applying only to economic transactions' },
          { id: 'C', text: 'measured in units that cannot be added together' },
          { id: 'D', text: 'structured so that one party\'s gain is another\'s loss' },
        ],
        correctIds: ['D'],
        analysis: 'The skeptics say attention "has never been zero-sum in any simple sense" and illustrate with two activities that both demand it, i.e. one activity does not subtract from the other\'s total.',
        distractors: [
          { optionId: 'C', type: 'Literal misreading', why: 'The term concerns gains and losses, not incommensurable units.' },
          { optionId: 'B', type: 'Over-specific claim', why: 'It is used here about attention generally, not only markets.' },
        ],
        vocabNotes: ['zero-sum adj. describing a situation where total gains equal total losses'],
        score: 2,
      },
      {
        id: 'ed1-q5',
        kind: 'choice',
        stem: 'Which of the following best states the main argument of the passage?',
        options: [
          { id: 'A', text: 'Attention is depleted by individually rational choices, so remedies must work at the level of design.' },
          { id: 'B', text: 'Reading novels and watching debates are equally demanding of attention.' },
          { id: 'C', text: 'Users could restore their attention if they exercised more willpower.' },
          { id: 'D', text: 'Digital platforms should be punished for deliberately manipulating users.' },
        ],
        correctIds: ['A'],
        analysis: 'The final paragraph states the thesis: attention behaves like a commons, no user can restore it by willpower, and interventions belong at the level of design and metrics.',
        distractors: [
          { optionId: 'D', type: 'Misattribution', why: 'The passage explicitly rejects the conspiracy reading.' },
          { optionId: 'C', type: 'Opposite meaning', why: 'The conclusion says willpower alone cannot restore it.' },
        ],
        vocabNotes: ['commons n. a shared resource vulnerable to depletion', 'intervention n. deliberate action to change a system'],
        score: 2,
      },
    ],
  },
  {
    id: 'ed-2',
    type: 'reading',
    source: 'builtin',
    sourceLabel: 'Exam-density series',
    title: 'Shade as Infrastructure',
    suggestedMinutes: 6,
    passage: `Cities are hotter than the countryside around them, and the difference is not distributed evenly within a city. Asphalt and concrete absorb solar radiation during the day and release it after sunset, so that the neighbourhoods with the least vegetation are also the ones that cool down most slowly; a temperature map of almost any large city resolves, on inspection, into a map of its history of investment. What presents itself as a natural hazard is therefore partly an artifact of decisions about where to plant, where to pave and whom to protect.

The standard remedy is to plant trees, and the standard difficulty is that trees take decades to mature while heat waves arrive in weeks. A sapling installed this spring will not cast useful shade until the children who watched it being planted have left primary school, which means that a programme justified by next summer's emergency is being assessed against a benefit that no current official will be in office to claim. This mismatch between political time and biological time is not an argument against planting; it is an argument against expecting planting alone to suffice.

Engineers have accordingly turned to surfaces. Reflective coatings, permeable pavements and shade structures can lower surface temperature immediately, and their effects can be measured within a season rather than a generation. Yet the same properties that make them attractive also make them easy to misapply: a coating that reflects sunlight upward can warm the air above a street, and a permeable surface that admits storm water may fail under the weight of traffic it was never designed to bear. The temptation to treat an engineering fix as a substitute for a social one is considerable, because the fix can be procured, whereas the social one must be negotiated.

Who benefits is, in any case, a question that technical language tends to obscure. When a municipality announces that it will increase canopy cover by a stated percentage, the figure says nothing about where the new trees will stand; a city can meet its target while the districts that suffer most receive the least, because the cheapest land to plant on is often the land where the fewest people live. Measurement is not neutral: the choice of an average conceals the distribution, and the distribution is what determines whether a policy reduces suffering or merely improves a statistic.

None of this makes the technical work dispensable. It suggests instead that the relevant unit of analysis is not the tree, the coating or the pavement but the package of measures and the process by which they are allocated. A programme that pairs immediate surface interventions with long-term planting, and that publishes its distributional effects alongside its averages, is harder to design and easier to defend than either alternative alone. The obstacle is less often a shortage of engineering knowledge than a shortage of institutions willing to be judged by the distribution rather than by the mean.`,
    passageAnnotations: [
      { id: 'ed2-a1', type: 'claim', text: 'What presents itself as a natural hazard is therefore partly an artifact of decisions', note: 'The passage reframes heat as a product of investment, not weather alone.' },
      { id: 'ed2-a2', type: 'evidence', text: 'trees take decades to mature while heat waves arrive in weeks', note: 'The temporal mismatch argument.' },
      { id: 'ed2-a3', type: 'claim', text: 'Measurement is not neutral', note: 'The distributional argument: averages hide who benefits.' },
      { id: 'ed2-a4', type: 'attitude', text: 'The obstacle is less often a shortage of engineering knowledge than a shortage of institutions', note: 'The author\'s conclusion: the constraint is institutional.' },
    ],
    items: [
      {
        id: 'ed2-q1',
        kind: 'choice',
        stem: 'The first paragraph suggests that a city\'s temperature map is also',
        options: [
          { id: 'A', text: 'a record of its geological formation' },
          { id: 'B', text: 'a record of where money has been invested and withheld' },
          { id: 'C', text: 'a prediction of next year\'s weather' },
          { id: 'D', text: 'a measure of its population density alone' },
        ],
        correctIds: ['B'],
        analysis: 'The passage says the map "resolves into a map of its history of investment" and that heat is partly "an artifact of decisions about where to plant, where to pave and whom to protect".',
        distractors: [
          { optionId: 'A', type: 'Irrelevant option', why: 'Geology is never mentioned; the argument is about investment.' },
          { optionId: 'D', type: 'Over-specific claim', why: 'Density is not the mechanism; vegetation and paving are.' },
        ],
        vocabNotes: ['artifact n. something produced by human action rather than nature', 'canopy n. the layer of leaves formed by tree crowns'],
        score: 2,
      },
      {
        id: 'ed2-q2',
        kind: 'choice',
        stem: 'The author mentions the lifespan of a sapling mainly to show that',
        options: [
          { id: 'A', text: 'heat waves will become more frequent' },
          { id: 'B', text: 'planting trees is an ineffective response to urban heat' },
          { id: 'C', text: 'the benefits of planting fall outside the horizon of the officials who authorise it' },
          { id: 'D', text: 'children are the main beneficiaries of urban shade' },
        ],
        correctIds: ['C'],
        analysis: 'The paragraph contrasts "political time and biological time" and notes that no current official will be in office to claim the benefit; the point is the mismatch of horizons, not the uselessness of planting.',
        distractors: [
          { optionId: 'B', type: 'Degree error', why: 'The author says the mismatch "is not an argument against planting".' },
          { optionId: 'D', type: 'Misattribution', why: 'The children are an illustration of elapsed time, not a claim about beneficiaries.' },
        ],
        vocabNotes: ['horizon n. the time span over which plans are made', 'mature v. to reach full growth'],
        score: 2,
      },
      {
        id: 'ed2-q3',
        kind: 'choice',
        stem: 'The "engineering fix" is described as tempting because it',
        options: [
          { id: 'A', text: 'produces results that last for generations' },
          { id: 'B', text: 'requires no scientific knowledge' },
          { id: 'C', text: 'is cheaper than negotiation' },
          { id: 'D', text: 'can be purchased and installed rather than agreed upon' },
        ],
        correctIds: ['D'],
        analysis: 'The sentence says the temptation exists "because the fix can be procured, whereas the social one must be negotiated" — procurement versus negotiation.',
        distractors: [
          { optionId: 'C', type: 'Concept substitution', why: 'Cost is not the stated reason; the distinction is procurement versus agreement.' },
          { optionId: 'A', type: 'Opposite meaning', why: 'The passage says surface measures are immediate, not long-lasting.' },
        ],
        vocabNotes: ['procure v. to obtain, especially by purchase', 'substitute n. something used in place of another'],
        score: 2,
      },
      {
        id: 'ed2-q4',
        kind: 'choice',
        stem: 'The statement that "measurement is not neutral" is supported by the claim that',
        options: [
          { id: 'A', text: 'an average can improve while the worst-affected districts are unchanged' },
          { id: 'B', text: 'trees grow faster in wealthy neighbourhoods' },
          { id: 'C', text: 'officials prefer statistics to direct observation' },
          { id: 'D', text: 'percentages are often calculated incorrectly' },
        ],
        correctIds: ['A'],
        analysis: 'The paragraph explains that a city can hit a canopy target while the most affected districts receive least, because "the choice of an average conceals the distribution".',
        distractors: [
          { optionId: 'D', type: 'Concept substitution', why: 'The issue is what an average hides, not arithmetic error.' },
          { optionId: 'C', type: 'Irrelevant option', why: 'Official preference is not discussed.' },
        ],
        vocabNotes: ['distribution n. how a total is spread across a population', 'mean n. the arithmetic average'],
        score: 2,
      },
      {
        id: 'ed2-q5',
        kind: 'choice',
        stem: 'The passage\'s conclusion is best summarised as the claim that',
        options: [
          { id: 'A', text: 'technical solutions should be abandoned in favour of social ones' },
          { id: 'B', text: 'what matters is the combination of measures and the fairness of their allocation' },
          { id: 'C', text: 'cities should stop publishing average temperatures' },
          { id: 'D', text: 'planting programmes should be delayed until funding is secure' },
        ],
        correctIds: ['B'],
        analysis: 'The final paragraph says the unit of analysis should be "the package of measures and the process by which they are allocated", pairing immediate interventions with long-term planting.',
        distractors: [
          { optionId: 'A', type: 'Opposite meaning', why: 'The author says technical work is not dispensable.' },
          { optionId: 'C', type: 'Over-inference', why: 'Averages are to be paired with distributions, not abolished.' },
        ],
        vocabNotes: ['allocation n. the distribution of resources among recipients', 'package n. a set of measures adopted together'],
        score: 2,
      },
    ],
  },
  {
    id: 'ed-3',
    type: 'reading',
    source: 'builtin',
    sourceLabel: 'Exam-density series',
    title: 'The Replication Reckoning',
    suggestedMinutes: 6,
    passage: `When a large team of psychologists set out to repeat one hundred published experiments, fewer than half of them produced the original result, and the effect sizes that did survive were, on average, about half as large as those first reported. The finding was not that the original authors had cheated; most had done what the incentives of their field rewarded. It was that a discipline can accumulate a literature that is internally consistent, methodologically respectable and substantially wrong, without any individual having behaved badly.

The mechanism is statistical before it is moral. Journals prefer results that reach significance, researchers need publications to be hired and promoted, and a study that finds nothing is difficult to publish and therefore difficult to learn from. Under such conditions the published record becomes a biased sample of the studies that were actually run, and the bias compounds: each surprising finding invites replication attempts that are themselves more likely to be published when they confirm the surprise. The resulting edifice can look solid precisely because the missing pieces are the ones nobody was rewarded for reporting.

Reforms have followed, and their logic is instructive. Preregistration requires researchers to state in advance what they will measure and how they will analyse it, which converts a flexible exploration into a testable prediction. Registered reports go further, arranging peer review before the data are collected, so that the decision to publish depends on the question rather than the answer. Both devices work by moving judgement earlier in the process, where it cannot be contaminated by knowledge of the result, and both impose costs that are real: they slow work down, they penalise curiosity-driven detours, and they fit awkwardly with fields in which the interesting question emerges only after the data have been seen.

Skeptics argue that the reforms treat a symptom while leaving the incentive intact. As long as hiring committees count publications and journals compete for attention, the pressure to produce striking results will find a way around any procedural fence, and the compliance costs will fall most heavily on the researchers with the least institutional support. The critics are right about the incentive, but wrong to conclude that procedure is therefore pointless; a fence that can be climbed still changes who climbs it and at what cost. What the reforms cannot do is substitute for a change in what the field counts as success.

The deeper question is what a scientific literature is for. If it is an archive of claims, then its credibility depends on the proportion of claims that survive scrutiny, and replication is a maintenance cost that must be budgeted like any other. If it is a record of a community's reasoning, then the failures are informative too, provided they are published. The second view is more demanding, because it requires space for work that confirms nothing, and less flattering, because it concedes that the archive has never been as clean as its citations suggest. It is also the only view under which the reckoning that began with those one hundred experiments counts as progress rather than as embarrassment.`,
    passageAnnotations: [
      { id: 'ed3-a1', type: 'evidence', text: 'fewer than half of them produced the original result', note: 'The empirical anchor of the passage.' },
      { id: 'ed3-a2', type: 'claim', text: 'The mechanism is statistical before it is moral', note: 'Reframes the crisis as an incentive problem, not fraud.' },
      { id: 'ed3-a3', type: 'claim', text: 'Both devices work by moving judgement earlier in the process', note: 'The common logic of preregistration and registered reports.' },
      { id: 'ed3-a4', type: 'attitude', text: 'a fence that can be climbed still changes who climbs it and at what cost', note: 'The concessive defence of procedural reform.' },
    ],
    items: [
      {
        id: 'ed3-q1',
        kind: 'choice',
        stem: 'The replication study is said to show that a field can produce a literature that is',
        options: [
          { id: 'A', text: 'hostile to statistical methods' },
          { id: 'B', text: 'fraudulent in most of its individual papers' },
          { id: 'C', text: 'internally coherent yet substantially mistaken' },
          { id: 'D', text: 'too small to support any conclusion' },
        ],
        correctIds: ['C'],
        analysis: 'The passage says the result was not cheating but that a discipline "can accumulate a literature that is internally consistent, methodologically respectable and substantially wrong".',
        distractors: [
          { optionId: 'B', type: 'Opposite meaning', why: 'The passage explicitly says most authors had not cheated.' },
          { optionId: 'A', type: 'Unsupported claim', why: 'The field is described as methodologically respectable, not anti-statistical.' },
        ],
        vocabNotes: ['replication n. repeating a study to see whether the result holds', 'effect size n. the magnitude of a difference or relationship'],
        score: 2,
      },
      {
        id: 'ed3-q2',
        kind: 'choice',
        stem: 'The statement that the published record becomes "a biased sample" implies that',
        options: [
          { id: 'A', text: 'researchers should stop submitting papers to journals' },
          { id: 'B', text: 'significant results are usually correct' },
          { id: 'C', text: 'journals deliberately publish false findings' },
          { id: 'D', text: 'the studies that appear in print are not representative of those that were conducted' },
        ],
        correctIds: ['D'],
        analysis: 'A biased sample is one selected in a way that misrepresents the population; here the unrepresentativeness arises because null results are hard to publish.',
        distractors: [
          { optionId: 'C', type: 'Over-inference', why: 'Selection effects do not require deliberate falsification.' },
          { optionId: 'B', type: 'Opposite meaning', why: 'The passage\'s point is that significance is a poor guide to truth.' },
        ],
        vocabNotes: ['selection effect n. distortion caused by which cases enter a sample', 'null result n. a finding of no significant difference'],
        score: 2,
      },
      {
        id: 'ed3-q3',
        kind: 'choice',
        stem: 'Preregistration and registered reports are similar in that both',
        options: [
          { id: 'A', text: 'fix the judgement before the results are known' },
          { id: 'B', text: 'make research cheaper and faster' },
          { id: 'C', text: 'guarantee that a study will be published' },
          { id: 'D', text: 'remove the need for peer review' },
        ],
        correctIds: ['A'],
        analysis: 'The passage says both "work by moving judgement earlier in the process, where it cannot be contaminated by knowledge of the result".',
        distractors: [
          { optionId: 'D', type: 'Opposite meaning', why: 'Registered reports expand peer review rather than remove it.' },
          { optionId: 'B', type: 'Opposite meaning', why: 'The passage says the devices "slow work down".' },
        ],
        vocabNotes: ['preregistration n. publishing a study plan before data collection', 'contaminate v. to introduce bias into'],
        score: 2,
      },
      {
        id: 'ed3-q4',
        kind: 'choice',
        stem: 'The author\'s response to the skeptics is that',
        options: [
          { id: 'A', text: 'they have misunderstood how journals operate' },
          { id: 'B', text: 'they are correct about incentives but wrong to dismiss procedure' },
          { id: 'C', text: 'procedural reform has already solved the problem' },
          { id: 'D', text: 'incentives cannot be changed at all' },
        ],
        correctIds: ['B'],
        analysis: 'The author writes: "The critics are right about the incentive, but wrong to conclude that procedure is therefore pointless" — then offers the fence analogy.',
        distractors: [
          { optionId: 'A', type: 'Misattribution', why: 'The author agrees with their account of incentives.' },
          { optionId: 'C', type: 'Degree error', why: 'The reforms "cannot substitute for a change in what the field counts as success".' },
        ],
        vocabNotes: ['incentive n. a reward that shapes behaviour', 'dismiss v. to treat as unworthy of consideration'],
        score: 2,
      },
      {
        id: 'ed3-q5',
        kind: 'choice',
        stem: 'The final paragraph suggests that viewing a literature as "a record of a community\'s reasoning" would',
        options: [
          { id: 'A', text: 'prove that the original experiments were fraudulent' },
          { id: 'B', text: 'make failed studies less worth publishing' },
          { id: 'C', text: 'require publishing work that confirms nothing, and concede a less flattering history' },
          { id: 'D', text: 'eliminate the need for replication' },
        ],
        correctIds: ['C'],
        analysis: 'The passage says the second view "requires space for work that confirms nothing" and is "less flattering, because it concedes that the archive has never been as clean as its citations suggest".',
        distractors: [
          { optionId: 'B', type: 'Opposite meaning', why: 'Under this view failures are informative and should be published.' },
          { optionId: 'D', type: 'Unsupported claim', why: 'Replication is described as a maintenance cost that must be budgeted.' },
        ],
        vocabNotes: ['archive n. a store of records', 'concede v. to admit something unfavourable'],
        score: 2,
      },
    ],
  },
  {
    id: 'ed-4',
    type: 'reading',
    source: 'builtin',
    sourceLabel: 'Exam-density series',
    title: 'The Antitrust of Free Things',
    suggestedMinutes: 6,
    passage: `Competition law was built for markets in which firms sold goods at prices, and its central question was whether those prices were too high. A platform that charges its users nothing, and earns its revenue from advertisers on the other side of the market, does not fit that frame neatly: there is no price to compare, no output restriction that can be observed directly, and no obvious moment at which the consumer is harmed. The resulting gap between the vocabulary of the law and the structure of the business has been filled, for the better part of two decades, with the assumption that free services are evidence of vigorous competition rather than of its absence.

That assumption becomes harder to sustain once network effects are taken seriously. A service becomes more valuable as more people use it, which means that a firm which gains a small lead may gain a large one, and that the market can tip toward a single provider not because it is better but because it is earlier. Switching costs reinforce the pattern: a user who has accumulated a decade of photographs, messages and professional contacts does not face a choice between equal alternatives, but a choice between remaining and abandoning an archive. None of this is illegal in itself, and none of it is unique to any one company; it is simply a feature of markets whose product is coordination, and the law has historically struggled with markets of that shape.

Defenders of the current approach reply that zero price is not zero benefit. The service is valuable, it is provided at a cost the user does not bear, and scale delivers real efficiencies in infrastructure and in the quality of recommendations. On this account, intervention risks protecting competitors rather than competition, and the appropriate remedy for dissatisfaction is exit: a user who dislikes the terms can leave. The difficulty with exit as a remedy is that it presumes an alternative to exit to, and the same network effects that make the incumbent valuable make its replacement costly to build.

A more subtle problem is that the harm, if there is one, is qualitative before it is quantitative. Privacy, the quality of information, the terms on which attention is sold: these are dimensions of competition that a price index cannot register, and their deterioration may proceed without any visible increase in price or decrease in output. Economists have begun to model them, and regulators to demand them, but the measurement is genuinely hard: the counterfactual — what a competitive market would have offered — is unobservable, and the burden of proof sits with the party that claims to know it.

What follows is not that the old tools are useless but that they must be supplemented. Interoperability requirements and data portability attack the switching cost directly, without requiring a court to determine the shape of an ideal market; merger review can attend to the acquisition of nascent rivals before they become obvious threats. Each remedy carries its own risks, and the appropriate mix depends on facts that are difficult to establish and easy to assert. The one option that seems least defensible is to keep applying a framework designed for visible prices to a market whose prices are paid in currency the framework was never built to see.`,
    passageAnnotations: [
      { id: 'ed4-a1', type: 'claim', text: 'The resulting gap between the vocabulary of the law and the structure of the business', note: 'The mismatch thesis: legal vocabulary versus platform structure.' },
      { id: 'ed4-a2', type: 'evidence', text: 'a firm which gains a small lead may gain a large one', note: 'Network effects as the mechanism of tipping.' },
      { id: 'ed4-a3', type: 'claim', text: 'The difficulty with exit as a remedy is that it presumes an alternative to exit to', note: 'The counter to the exit argument.' },
      { id: 'ed4-a4', type: 'attitude', text: 'the burden of proof sits with the party that claims to know it', note: 'The author on the limits of measurement.' },
    ],
    items: [
      {
        id: 'ed4-q1',
        kind: 'choice',
        stem: 'The first paragraph suggests that competition law has struggled with platforms because',
        options: [
          { id: 'A', text: 'advertisers are not treated as consumers by the law' },
          { id: 'B', text: 'platforms operate across national borders' },
          { id: 'C', text: 'platforms are less efficient than firms that sell goods' },
          { id: 'D', text: 'the law expects a price and an output that a free service does not reveal' },
        ],
        correctIds: ['D'],
        analysis: 'The passage says there is "no price to compare, no output restriction that can be observed directly", and the assumption that free services prove competition filled the gap.',
        distractors: [
          { optionId: 'C', type: 'Unsupported claim', why: 'Efficiency is discussed later as a defence, not as the source of the difficulty.' },
          { optionId: 'A', type: 'Over-specific claim', why: 'The advertisers are mentioned, but the mismatch is about price and output.' },
        ],
        vocabNotes: ['antitrust n. law regulating competitive behaviour', 'output restriction n. limiting how much is produced or offered'],
        score: 2,
      },
      {
        id: 'ed4-q2',
        kind: 'choice',
        stem: 'It can be inferred from the second paragraph that "tipping" refers to',
        options: [
          { id: 'A', text: 'a market settling on one provider because early advantage compounds' },
          { id: 'B', text: 'regulators imposing a fine on a dominant firm' },
          { id: 'C', text: 'users shifting to a cheaper alternative' },
          { id: 'D', text: 'a firm lowering prices to attract customers' },
        ],
        correctIds: ['A'],
        analysis: 'The passage explains that a small lead may become large and the market "can tip toward a single provider not because it is better but because it is earlier".',
        distractors: [
          { optionId: 'C', type: 'Opposite meaning', why: 'Tipping describes concentration, the opposite of users leaving for rivals.' },
          { optionId: 'D', type: 'Concept substitution', why: 'Price cutting is not the mechanism; network effects are.' },
        ],
        vocabNotes: ['tip v. to shift decisively toward one state', 'switching cost n. the expense of changing providers'],
        score: 2,
      },
      {
        id: 'ed4-q3',
        kind: 'choice',
        stem: 'The author treats the "exit" remedy as',
        options: [
          { id: 'A', text: 'sufficient, because users are free to leave' },
          { id: 'B', text: 'circular, because the alternative it presupposes is what the market has removed' },
          { id: 'C', text: 'unnecessary, because services are free' },
          { id: 'D', text: 'illegal under current competition law' },
        ],
        correctIds: ['B'],
        analysis: 'The passage says exit "presumes an alternative to exit to", and that the network effects making the incumbent valuable make replacement costly — the remedy presupposes what it is meant to create.',
        distractors: [
          { optionId: 'A', type: 'Opposite meaning', why: 'The author is criticising the sufficiency claim, not endorsing it.' },
          { optionId: 'C', type: 'Misattribution', why: 'Free pricing is the defenders\' premise, which the author is examining.' },
        ],
        vocabNotes: ['presuppose v. to assume in advance', 'incumbent n. the firm already holding a market'],
        score: 2,
      },
      {
        id: 'ed4-q4',
        kind: 'choice',
        stem: 'The phrase "the harm is qualitative before it is quantitative" means that',
        options: [
          { id: 'A', text: 'the harm cannot be described at all' },
          { id: 'B', text: 'the harm is small but measurable' },
          { id: 'C', text: 'the harm appears in the character of the service rather than in its price or volume' },
          { id: 'D', text: 'the harm affects only advertisers' },
        ],
        correctIds: ['C'],
        analysis: 'The sentence continues by listing privacy, the quality of information and the terms on which attention is sold — dimensions "a price index cannot register".',
        distractors: [
          { optionId: 'B', type: 'Opposite meaning', why: 'The point is that it may not show up in price or output measures at all.' },
          { optionId: 'A', type: 'Degree error', why: 'The passage says the measurement is hard, not that description is impossible.' },
        ],
        vocabNotes: ['qualitative adj. concerning nature or character rather than amount', 'counterfactual n. what would have happened otherwise'],
        score: 2,
      },
      {
        id: 'ed4-q5',
        kind: 'choice',
        stem: 'Which remedy does the author treat most favourably?',
        options: [
          { id: 'A', text: 'relying on users to leave unsatisfactory services' },
          { id: 'B', text: 'continuing to apply price-based tests' },
          { id: 'C', text: 'breaking every dominant platform into smaller firms' },
          { id: 'D', text: 'requiring interoperability and data portability' },
        ],
        correctIds: ['D'],
        analysis: 'The final paragraph says such measures "attack the switching cost directly, without requiring a court to determine the shape of an ideal market", which is presented as the practical advantage.',
        distractors: [
          { optionId: 'C', type: 'Over-inference', why: 'Break-up is never proposed; the remedies named are interoperability and merger review.' },
          { optionId: 'B', type: 'Opposite meaning', why: 'The passage calls continuing with price-based tests the least defensible option.' },
        ],
        vocabNotes: ['interoperability n. the ability of systems to work together', 'portability n. the ability to move data between services'],
        score: 2,
      },
    ],
  },
  {
    id: 'ed-5',
    type: 'reading',
    source: 'builtin',
    sourceLabel: 'Exam-density series',
    title: 'The Metre and the Merchant',
    suggestedMinutes: 6,
    passage: `Before the metric system, a merchant in one French province could buy cloth by a unit that meant something different in the next province, and a tax collector could adjust the meaning of a measure without altering its name. The result was not merely inconvenience but a form of rent: whoever controlled the definition could extract value from every transaction that used it. The revolutionaries who commissioned a new system of measurement were therefore doing something more ambitious than simplifying arithmetic; they were proposing that the units in which goods were traded should be public, uniform and derived from nature rather than from the seal of a local authority.

The proposal required a measurement that no one had yet made. Two astronomers were dispatched to survey an arc of the meridian between Dunkirk and Barcelona, and from that survey the metre was defined as one ten-millionth of the distance from the pole to the equator. The definition was elegant and, in practice, unverifiable: the survey took years, the instruments were imperfect, and the platinum bar that eventually served as the standard was a compromise between what the theory demanded and what the technology could deliver. Later redefinitions — by the wavelength of krypton light, and eventually by the distance light travels in a fixed fraction of a second — did not change the length; they changed the authority behind it, replacing a physical object with a constant of nature.

The history of standards is often told as a history of progress, but it is equally a history of conflict. Railway gauges had to be unified before trains could run between regions, and the unification was resisted by companies that had invested in their own track and by engineers who doubted that a single gauge could serve both mountain and plain. Screw threads diverged between countries for decades, and the divergence persisted not because anyone defended it in principle but because each manufacturer's tooling was calibrated to its own convention. Standards, once adopted, become infrastructure, and infrastructure is expensive to replace even when it is known to be inferior.

The QWERTY keyboard is the standard illustration of this predicament, and like most illustrations it is slightly misleading. The layout may not have been designed to slow typists down, as the folklore has it, but it did become entrenched through the combined weight of trained users and installed machines, and the cost of switching fell on each individual while the benefit would have been shared. The general lesson survives the correction: a standard can persist because coordination has already occurred around it, and the persistence is not evidence that it is the best available arrangement.

What the history suggests is that standardisation is less a technical act than a constitutional one. It decides who must conform, who may deviate, and who bears the cost of transition, and those decisions are rarely neutral in their effects. The metric system succeeded not only because it was rational but because it was backed by a state willing to enforce it and by a scientific community willing to maintain it. Contemporary debates about data formats, charging plugs and software protocols are recognisably the same debate: the question is never merely which standard is better, but who has the authority to decide, and what recourse exists for those who lose.`,
    passageAnnotations: [
      { id: 'ed5-a1', type: 'claim', text: 'whoever controlled the definition could extract value from every transaction that used it', note: 'Standards as a source of rent, not just convenience.' },
      { id: 'ed5-a2', type: 'evidence', text: 'the platinum bar that eventually served as the standard was a compromise', note: 'The gap between theory and achievable measurement.' },
      { id: 'ed5-a3', type: 'claim', text: 'standardisation is less a technical act than a constitutional one', note: 'The thesis of the final paragraph.' },
      { id: 'ed5-a4', type: 'attitude', text: 'the persistence is not evidence that it is the best available arrangement', note: 'The corrected lesson of the QWERTY example.' },
    ],
    items: [
      {
        id: 'ed5-q1',
        kind: 'choice',
        stem: 'According to the first paragraph, control over the definition of a unit was valuable because it',
        options: [
          { id: 'A', text: 'allowed its holder to profit from every transaction that used it' },
          { id: 'B', text: 'simplified the collection of taxes' },
          { id: 'C', text: 'was granted only to astronomers' },
          { id: 'D', text: 'made trade between provinces impossible' },
        ],
        correctIds: ['A'],
        analysis: 'The passage says the result was "a form of rent: whoever controlled the definition could extract value from every transaction that used it".',
        distractors: [
          { optionId: 'D', type: 'Opposite meaning', why: 'Trade occurred; the difficulty was that units differed between provinces.' },
          { optionId: 'B', type: 'Partially true', why: 'Tax collectors are mentioned as beneficiaries of ambiguity, not of simplification.' },
        ],
        vocabNotes: ['rent n. income derived from controlling access rather than from production', 'uniform adj. the same everywhere'],
        score: 2,
      },
      {
        id: 'ed5-q2',
        kind: 'choice',
        stem: 'The successive redefinitions of the metre changed',
        options: [
          { id: 'A', text: 'the length of the metre' },
          { id: 'B', text: 'the basis of its authority' },
          { id: 'C', text: 'the country that owned it' },
          { id: 'D', text: 'the instruments used to survey it' },
        ],
        correctIds: ['B'],
        analysis: 'The passage states plainly: "they did not change the length; they changed the authority behind it, replacing a physical object with a constant of nature".',
        distractors: [
          { optionId: 'A', type: 'Opposite meaning', why: 'The text says the length did not change.' },
          { optionId: 'D', type: 'Concept substitution', why: 'Instruments were part of the original survey, not the later redefinitions.' },
        ],
        vocabNotes: ['meridian n. a line of longitude', 'constant n. a fixed quantity in nature'],
        score: 2,
      },
      {
        id: 'ed5-q3',
        kind: 'choice',
        stem: 'The resistance to unified railway gauges is used to show that',
        options: [
          { id: 'A', text: 'national governments opposed all standards' },
          { id: 'B', text: 'engineers are usually conservative' },
          { id: 'C', text: 'standards impose transition costs on those who have already invested' },
          { id: 'D', text: 'mountain railways are technically impossible' },
        ],
        correctIds: ['C'],
        analysis: 'The passage says unification "was resisted by companies that had invested in their own track and by engineers who doubted that a single gauge could serve both mountain and plain" — sunk investment plus technical doubt.',
        distractors: [
          { optionId: 'B', type: 'Over-inference', why: 'The engineers\' doubt is given as a reason, not a general trait.' },
          { optionId: 'A', type: 'Unsupported claim', why: 'No general government opposition is claimed; the French state enforced the metric system.' },
        ],
        vocabNotes: ['gauge n. the width between railway rails', 'sunk cost n. an investment that cannot be recovered'],
        score: 2,
      },
      {
        id: 'ed5-q4',
        kind: 'choice',
        stem: 'The QWERTY example is corrected in order to show that',
        options: [
          { id: 'A', text: 'typists are unable to learn new layouts' },
          { id: 'B', text: 'technical standards have no effect on productivity' },
          { id: 'C', text: 'the folklore about its origin is accurate' },
          { id: 'D', text: 'coordination around a standard can persist even when the standard is not the best' },
        ],
        correctIds: ['D'],
        analysis: 'The passage concedes the folklore is "slightly misleading" but says the lesson survives: a standard can persist "because coordination has already occurred around it", which is not evidence of superiority.',
        distractors: [
          { optionId: 'C', type: 'Opposite meaning', why: 'The passage explicitly corrects the folklore.' },
          { optionId: 'B', type: 'Over-inference', why: 'The claim is about persistence, not about productivity having no effect.' },
        ],
        vocabNotes: ['entrench v. to establish firmly so as to resist change', 'folklore n. widely repeated but unverified belief'],
        score: 2,
      },
      {
        id: 'ed5-q5',
        kind: 'choice',
        stem: 'The final paragraph characterises standardisation as a constitutional act because it',
        options: [
          { id: 'A', text: 'determines who must conform and who bears the cost of transition' },
          { id: 'B', text: 'is decided by scientists rather than politicians' },
          { id: 'C', text: 'can only be reversed by a court' },
          { id: 'D', text: 'is written into national constitutions' },
        ],
        correctIds: ['A'],
        analysis: 'The paragraph defines the act by its allocation of obligation and cost: "It decides who must conform, who may deviate, and who bears the cost of transition."',
        distractors: [
          { optionId: 'D', type: 'Literal misreading', why: 'Constitutional is used by analogy, not as legal fact.' },
          { optionId: 'B', type: 'Misattribution', why: 'The passage credits both a state willing to enforce and a scientific community willing to maintain.' },
        ],
        vocabNotes: ['constitutional adj. relating to the fundamental rules of a system', 'recourse n. a way of seeking remedy'],
        score: 2,
      },
    ],
  },
  {
    id: 'ed-6',
    type: 'reading',
    source: 'builtin',
    sourceLabel: 'Exam-density series',
    title: 'The Myth of the Eight-Hour Night',
    suggestedMinutes: 6,
    passage: `The advice that adults need eight hours of sleep is repeated so often that it has acquired the status of a biological constant, which it is not. The figure is a population average, and averages conceal the variation that matters to any individual: some people function well on six hours, others need nine, and the distribution is wide enough that a rule derived from the middle describes almost nobody precisely. The more useful question is not how many hours a person spends in bed but whether the sleep they obtain does the work that sleep is for.

That work is not rest in any simple sense. During slow-wave sleep the brain appears to replay patterns of activity associated with the day's learning, and during rapid-eye-movement sleep it seems to integrate them with older material, though the division of labour between the stages is still debated and the popular summary — consolidate in the first half of the night, process emotion in the second — is an oversimplification of a system that is neither so tidy nor so sequential. What the evidence does support is that sleep loss degrades the formation of new memories and the regulation of attention, and that the degradation is not fully corrected by a single long night.

The notion of sleep debt is therefore both useful and misleading. It is useful because it captures the accumulation of impairment across successive short nights, which is real and measurable, and because it warns against the belief that a weekend lie-in can repay what a working week has borrowed. It is misleading because it implies a ledger that can be balanced, whereas the recovery of cognitive function appears to depend on the regularity and the timing of sleep as much as on its total quantity; a person who sleeps eight hours from three in the morning until eleven is not in the same condition as one who sleeps the same number of hours ending at seven.

The cultural dimension is harder to measure and easier to observe. In workplaces where long hours are read as commitment, the reporting of fatigue becomes costly, and the person who admits to needing sleep is quietly marked as less serious than the colleague who claims to need none. The resulting silence distorts the evidence available to everyone: if the exhausted do not say so, the organisation concludes that its schedule is compatible with alertness, and the conclusion is reinforced each time somebody manages to conceal the cost.

What follows is a modest revision of the advice. Instead of asking whether a fixed number of hours has been achieved, it is more useful to ask whether alertness is sustained through the day, whether sleep and wake times are regular, and whether the environment makes sleep possible at all. Those questions are less satisfying than a number, but they have the advantage of being answerable with evidence rather than with folklore, and of directing attention to the conditions that shape sleep instead of to the willpower of the sleeper.`,
    passageAnnotations: [
      { id: 'ed6-a1', type: 'claim', text: 'The figure is a population average', note: 'The statistical reframing of the eight-hour rule.' },
      { id: 'ed6-a2', type: 'claim', text: 'the popular summary — consolidate in the first half of the night, process emotion in the second — is an oversimplification', note: 'The author qualifies a common simplification.' },
      { id: 'ed6-a3', type: 'claim', text: 'It is misleading because it implies a ledger that can be balanced', note: 'The critique of the sleep-debt metaphor.' },
      { id: 'ed6-a4', type: 'attitude', text: 'Those questions are less satisfying than a number, but they have the advantage of being answerable with evidence', note: 'The author\'s pragmatic conclusion.' },
    ],
    items: [
      {
        id: 'ed6-q1',
        kind: 'choice',
        stem: 'The author objects to the eight-hour rule mainly because it',
        options: [
          { id: 'A', text: 'was invented by employers' },
          { id: 'B', text: 'treats an average as if it described every individual' },
          { id: 'C', text: 'is too short for most adults' },
          { id: 'D', text: 'ignores the role of diet in alertness' },
        ],
        correctIds: ['B'],
        analysis: 'The passage says the figure is "a population average" and that the distribution is wide enough that "a rule derived from the middle describes almost nobody precisely".',
        distractors: [
          { optionId: 'A', type: 'Unsupported claim', why: 'Employers appear later in the discussion of workplace norms, not as the origin of the rule.' },
          { optionId: 'C', type: 'Opposite meaning', why: 'The complaint is that the number is treated as universal, not that it is short.' },
        ],
        vocabNotes: ['population average n. a mean over many individuals', 'variation n. the range of differences within a group'],
        score: 2,
      },
      {
        id: 'ed6-q2',
        kind: 'choice',
        stem: 'The passage suggests that a single long night after several short ones',
        options: [
          { id: 'A', text: 'fully restores cognitive function' },
          { id: 'B', text: 'removes the need for regular sleep schedules' },
          { id: 'C', text: 'does not fully reverse the impairment' },
          { id: 'D', text: 'is harmful to memory formation' },
        ],
        correctIds: ['C'],
        analysis: 'The passage states that the degradation "is not fully corrected by a single long night", and later criticises the belief that a lie-in repays a working week.',
        distractors: [
          { optionId: 'A', type: 'Opposite meaning', why: 'The text denies full correction.' },
          { optionId: 'B', type: 'Unsupported claim', why: 'Regularity is said to matter, not to be unnecessary.' },
        ],
        vocabNotes: ['impairment n. a reduction in function', 'consolidate v. to stabilise a memory over time'],
        score: 2,
      },
      {
        id: 'ed6-q3',
        kind: 'choice',
        stem: 'The comparison between sleeping from three to eleven and sleeping from eleven to seven is meant to show that',
        options: [
          { id: 'A', text: 'people who sleep late are lazy' },
          { id: 'B', text: 'eight hours is always insufficient' },
          { id: 'C', text: 'night shifts are unhealthy' },
          { id: 'D', text: 'total duration is not the only thing that matters' },
        ],
        correctIds: ['D'],
        analysis: 'The sentence says recovery depends on "the regularity and the timing of sleep as much as on its total quantity", and the comparison isolates timing at constant duration.',
        distractors: [
          { optionId: 'C', type: 'Over-inference', why: 'Shift work is not discussed; the example varies timing only.' },
          { optionId: 'A', type: 'Irrelevant option', why: 'No moral judgement about late sleepers is made.' },
        ],
        vocabNotes: ['circadian adj. relating to daily biological rhythms', 'account for v. to explain or take into consideration'],
        score: 2,
      },
      {
        id: 'ed6-q4',
        kind: 'choice',
        stem: 'The word "ledger" in the third paragraph is used to suggest',
        options: [
          { id: 'A', text: 'a record that can be exactly settled' },
          { id: 'B', text: 'a machine for measuring brain activity' },
          { id: 'C', text: 'an official register of working hours' },
          { id: 'D', text: 'a list of sleep disorders' },
        ],
        correctIds: ['A'],
        analysis: 'The metaphor of a ledger implies debits and credits that can be balanced; the author says this is misleading because recovery depends on timing and regularity, not only quantity.',
        distractors: [
          { optionId: 'B', type: 'Literal misreading', why: 'The ledger is a bookkeeping image, not a device.' },
          { optionId: 'C', type: 'Over-specific claim', why: 'Nothing about official records is claimed.' },
        ],
        vocabNotes: ['ledger n. a book in which debts and credits are recorded', 'repay v. to pay back what is owed'],
        score: 2,
      },
      {
        id: 'ed6-q5',
        kind: 'choice',
        stem: 'The passage recommends replacing the question "how many hours?" with questions about',
        options: [
          { id: 'A', text: 'the sleeper\'s willpower' },
          { id: 'B', text: 'sustained alertness, regularity, and whether sleep is possible' },
          { id: 'C', text: 'the number of dreams recalled' },
          { id: 'D', text: 'the opinions of colleagues' },
        ],
        correctIds: ['B'],
        analysis: 'The final paragraph lists sustained alertness, regular sleep and wake times, and whether the environment makes sleep possible — all "answerable with evidence rather than with folklore".',
        distractors: [
          { optionId: 'A', type: 'Opposite meaning', why: 'The conclusion explicitly moves attention away from willpower.' },
          { optionId: 'D', type: 'Misattribution', why: 'Colleagues appear in the workplace-discourse argument, not in the recommendation.' },
        ],
        vocabNotes: ['sustained adj. continuing without interruption', 'folklore n. traditional belief lacking verification'],
        score: 2,
      },
    ],
  },
  {
    id: 'ed-7',
    type: 'reading',
    source: 'builtin',
    sourceLabel: 'Exam-density series',
    title: 'Whose Marbles?',
    suggestedMinutes: 6,
    passage: `The encyclopaedic museum is a product of an age that believed objects could be gathered without consequence, and the argument over restitution is, at bottom, an argument about whether that belief was ever coherent. A collection assembled during an era of imperial expansion is not merely a collection that happens to contain foreign things; it is a record of the terms on which those things were acquired, and those terms ranged from purchase through excavation to seizure. To ask for the return of an object is therefore to ask a question that no catalogue entry can answer, because the entry records what the museum holds, not how it came to hold it.

The defence of the universal museum rests on access and preservation. Objects from many cultures, it is said, are best understood when they can be seen beside one another, and the institutions that hold them have the resources to conserve them and the audiences to display them. The argument has real weight, and it is not hypocritical merely because it is convenient: many claimants lack the climate-controlled galleries and the security that fragile objects require, and a return that results in deterioration serves nobody. But the argument proves less than its advocates suppose, because it establishes at most that custody should be conditional, not that it should be permanent.

The case for return rests on a different premise: that the meaning of an object depends on its context, and that context includes the community for whom it was made. A ritual object displayed under glass is not the same object as one that participates in a ceremony, and the difference is not sentimental but epistemic, since what the object is cannot be separated from what it does. On this view, restitution is not a gift to the claimant but the correction of a relation, and the burden of proof shifts to the institution that wishes to retain.

The practical difficulties are genuine and are often used as an excuse for inaction. Legal title may be held by trustees who cannot simply give it away; the object may have been conserved in ways that make travel risky; the claimant may be a state whose government does not represent the community that made the claim. None of these difficulties is imaginary, and none is insoluble by any means other than an agreement, which is why the most productive developments have been neither outright return nor outright refusal but arrangements with names like long-term loan, shared custody and joint stewardship. Such arrangements are frequently criticised as evasions, and sometimes they are; but they can also be genuine attempts to hold two legitimate claims at once.

What the debate exposes is a limitation in the way institutions describe themselves. A museum that calls itself universal is making a claim about knowledge, not merely about size, and a claim about knowledge cannot be sustained while the provenance of its collection remains obscure. The minimum step, and the one least likely to be resisted, is transparency: publish how each object arrived, and let the question of what should happen to it be argued in the light of facts rather than of reputation. Everything else — return, loan, replication, co-curation — becomes easier once the record is open.`,
    passageAnnotations: [
      { id: 'ed7-a1', type: 'claim', text: 'it is a record of the terms on which those things were acquired', note: 'The collection as evidence of acquisition terms.' },
      { id: 'ed7-a2', type: 'claim', text: 'establishes at most that custody should be conditional, not that it should be permanent', note: 'The concession that limits the universal-museum defence.' },
      { id: 'ed7-a3', type: 'claim', text: 'what the object is cannot be separated from what it does', note: 'The epistemic argument for context.' },
      { id: 'ed7-a4', type: 'attitude', text: 'the most productive developments have been neither outright return nor outright refusal', note: 'The author\'s position between the two poles.' },
    ],
    items: [
      {
        id: 'ed7-q1',
        kind: 'choice',
        stem: 'The first paragraph argues that a catalogue entry is insufficient because it',
        options: [
          { id: 'A', text: 'is usually inaccurate' },
          { id: 'B', text: 'is written in a foreign language' },
          { id: 'C', text: 'records possession but not the manner of acquisition' },
          { id: 'D', text: 'omits the object\'s physical dimensions' },
        ],
        correctIds: ['C'],
        analysis: 'The passage says the entry "records what the museum holds, not how it came to hold it", and that the terms of acquisition ranged from purchase to seizure.',
        distractors: [
          { optionId: 'B', type: 'Irrelevant option', why: 'Language of cataloguing is not discussed.' },
          { optionId: 'D', type: 'Literal misreading', why: 'The omission is provenance, not measurements.' },
        ],
        vocabNotes: ['provenance n. the history of ownership of an object', 'restitution n. the return of something to its owner'],
        score: 2,
      },
      {
        id: 'ed7-q2',
        kind: 'choice',
        stem: 'The author\'s treatment of the universal-museum defence is that it',
        options: [
          { id: 'A', text: 'is hypocritical because it is convenient' },
          { id: 'B', text: 'proves that preservation requires permanent possession' },
          { id: 'C', text: 'is wholly mistaken and should be rejected' },
          { id: 'D', text: 'has real force but supports only conditional custody' },
        ],
        correctIds: ['D'],
        analysis: 'The passage grants the argument "real weight" and denies it is hypocritical, then says it "proves less than its advocates suppose" — conditional, not permanent, custody.',
        distractors: [
          { optionId: 'C', type: 'Opposite meaning', why: 'The author grants it real weight.' },
          { optionId: 'A', type: 'Opposite meaning', why: 'The text says it "is not hypocritical merely because it is convenient".' },
        ],
        vocabNotes: ['custody n. responsibility for keeping something', 'advocate n. a person who argues for a cause'],
        score: 2,
      },
      {
        id: 'ed7-q3',
        kind: 'choice',
        stem: 'The claim that the difference is "epistemic" implies that context affects',
        options: [
          { id: 'A', text: 'what the object is understood to be' },
          { id: 'B', text: 'the physical condition of the object' },
          { id: 'C', text: 'the legality of its export' },
          { id: 'D', text: 'the market value of the object' },
        ],
        correctIds: ['A'],
        analysis: 'The sentence says "what the object is cannot be separated from what it does" — the difference concerns knowledge of the object, not its price or condition.',
        distractors: [
          { optionId: 'D', type: 'Concept substitution', why: 'Value is monetary; the argument is about meaning and knowledge.' },
          { optionId: 'C', type: 'Irrelevant option', why: 'Legality is discussed later under practical difficulties.' },
        ],
        vocabNotes: ['epistemic adj. relating to knowledge', 'ritual adj. connected with a ceremony'],
        score: 2,
      },
      {
        id: 'ed7-q4',
        kind: 'choice',
        stem: 'The author describes long-term loans and shared custody as',
        options: [
          { id: 'A', text: 'evasions that should be rejected outright' },
          { id: 'B', text: 'sometimes evasions, but also sometimes genuine compromises' },
          { id: 'C', text: 'the only legally possible outcomes' },
          { id: 'D', text: 'a way of avoiding any discussion of provenance' },
        ],
        correctIds: ['B'],
        analysis: 'The passage says such arrangements "are frequently criticised as evasions, and sometimes they are; but they can also be genuine attempts to hold two legitimate claims at once".',
        distractors: [
          { optionId: 'A', type: 'Degree error', why: 'The author allows they are sometimes evasions but does not reject them categorically.' },
          { optionId: 'D', type: 'Opposite meaning', why: 'The final paragraph demands provenance transparency alongside any arrangement.' },
        ],
        vocabNotes: ['stewardship n. responsible management of something entrusted to one', 'evasion n. an indirect way of avoiding a difficulty'],
        score: 2,
      },
      {
        id: 'ed7-q5',
        kind: 'choice',
        stem: 'The "minimum step" the author recommends is',
        options: [
          { id: 'A', text: 'abolishing the universal museum' },
          { id: 'B', text: 'the immediate return of all contested objects' },
          { id: 'C', text: 'publishing how each object was acquired' },
          { id: 'D', text: 'building climate-controlled galleries in every claimant state' },
        ],
        correctIds: ['C'],
        analysis: 'The final sentence calls transparency "the minimum step, and the one least likely to be resisted" and says the rest becomes easier once the record is open.',
        distractors: [
          { optionId: 'B', type: 'Over-inference', why: 'The author favours neither outright return nor outright refusal as the only path.' },
          { optionId: 'A', type: 'Unsupported claim', why: 'The museum is criticised for obscurity, not proposed for abolition.' },
        ],
        vocabNotes: ['transparency n. openness about information and process', 'co-curation n. shared responsibility for selecting and interpreting exhibits'],
        score: 2,
      },
    ],
  },
  {
    id: 'ed-8',
    type: 'reading',
    source: 'builtin',
    sourceLabel: 'Exam-density series',
    title: 'The Automation Paradox',
    suggestedMinutes: 6,
    passage: `Automation rarely replaces a job entire; it replaces tasks, and the job is rebuilt around what remains. This is why forecasts that a technology will eliminate a category of employment tend to overstate the short run and understate the long one: the first effects are absorbed by changes in what workers do, and the second arrive when the rebuilt job no longer requires enough people to do it. The interval between the two is where most of the adjustment costs live, and it is the interval that policy usually addresses least well.

The subtler consequence is a change in the skill itself. A pilot who spends most of a flight monitoring an automated system is not doing the same job as one who spends it flying, even if the licence and the title are unchanged; the manual skill that the automation was designed to assist is precisely the skill that decays when it is rarely exercised. The paradox is that the better the automation, the rarer the occasion on which the human is needed, and the less practised the human is when that occasion arrives. The same pattern appears in medicine, in process control and in navigation, and it has a name in each field that describes the same phenomenon: the operator becomes a supervisor of a system whose failures are rare, sudden and unfamiliar.

Economists have tended to treat this as a training problem, which it partly is, and to assume that the market will supply the training if the return is high enough. The assumption is reasonable for skills that can be taught in a classroom and less reasonable for skills that are acquired only by doing the work, since the work is exactly what automation has removed. A firm that automates has little incentive to maintain a reserve of manual competence it hopes never to use, and a worker who cannot find opportunities to practise cannot maintain the competence even if the training was once provided.

The labour-market evidence is mixed in a way that reflects these complications. At the level of occupations, the historical record is broadly reassuring: new tasks have been created faster than old ones were destroyed, and the share of employment in occupations that existed a century ago is small while total employment is large. At the level of individuals, the record is less kind: the workers who lose a task are rarely the workers who gain the new one, and the transition can take years during which the loss is concentrated and the gain is diffuse. Averages that look benign at the level of the economy can conceal a great deal of harm at the level of the household.

What follows is not a counsel of paralysis but a shift in where the burden should fall. If automation creates a residual task for which practice is scarce, then the cost of maintaining that competence is a cost of the automation, and it should be borne by the party that benefits rather than left to the diligence of individuals. Regulators already impose this logic in some domains, requiring recurrent training and demonstrated manual proficiency; the question is whether the same requirement can be generalised to domains where the failure is slower and less visible, and where no regulator is currently watching.`,
    passageAnnotations: [
      { id: 'ed8-a1', type: 'claim', text: 'Automation rarely replaces a job entire; it replaces tasks', note: 'The task-level reframing.' },
      { id: 'ed8-a2', type: 'claim', text: 'The paradox is that the better the automation, the rarer the occasion on which the human is needed', note: 'The skill-atrophy paradox stated.' },
      { id: 'ed8-a3', type: 'evidence', text: 'the workers who lose a task are rarely the workers who gain the new one', note: 'Distribution of gains and losses.' },
      { id: 'ed8-a4', type: 'attitude', text: 'it should be borne by the party that benefits rather than left to the diligence of individuals', note: 'The normative conclusion: cost internalisation.' },
    ],
    items: [
      {
        id: 'ed8-q1',
        kind: 'choice',
        stem: 'The first paragraph suggests that forecasts of job loss are often wrong because they',
        options: [
          { id: 'A', text: 'underestimate the cost of retraining' },
          { id: 'B', text: 'assume that automation always fails' },
          { id: 'C', text: 'ignore the possibility of new occupations' },
          { id: 'D', text: 'treat a job as a single indivisible task' },
        ],
        correctIds: ['D'],
        analysis: 'The passage says automation replaces tasks and the job is rebuilt around what remains, which is why forecasts "tend to overstate the short run and understate the long one".',
        distractors: [
          { optionId: 'C', type: 'Partially true', why: 'New tasks are mentioned later, but the first paragraph\'s point is task-level substitution.' },
          { optionId: 'B', type: 'Opposite meaning', why: 'The passage assumes automation succeeds, not that it fails.' },
        ],
        vocabNotes: ['task n. a discrete unit of work', 'adjustment cost n. the expense of adapting to change'],
        score: 2,
      },
      {
        id: 'ed8-q2',
        kind: 'choice',
        stem: 'The pilot example is used to show that',
        options: [
          { id: 'A', text: 'the skill a system assists can atrophy when it is seldom exercised' },
          { id: 'B', text: 'pilots resist new technology' },
          { id: 'C', text: 'licensing requirements are too strict' },
          { id: 'D', text: 'automation makes flying safer' },
        ],
        correctIds: ['A'],
        analysis: 'The passage says the manual skill "is precisely the skill that decays when it is rarely exercised", and generalises the pattern to medicine and process control.',
        distractors: [
          { optionId: 'D', type: 'Irrelevant option', why: 'Safety is not the point; competence is.' },
          { optionId: 'B', type: 'Unsupported claim', why: 'No resistance is described.' },
        ],
        vocabNotes: ['atrophy v. to weaken through disuse', 'residual adj. remaining after most has been removed'],
        score: 2,
      },
      {
        id: 'ed8-q3',
        kind: 'choice',
        stem: 'The author criticises the "training problem" framing because',
        options: [
          { id: 'A', text: 'training is never useful' },
          { id: 'B', text: 'some competences can only be maintained by doing the work that automation removes' },
          { id: 'C', text: 'firms refuse to pay for any training' },
          { id: 'D', text: 'classroom instruction is too expensive' },
        ],
        correctIds: ['B'],
        analysis: 'The passage says the assumption works for classroom skills but not for "skills that are acquired only by doing the work, since the work is exactly what automation has removed".',
        distractors: [
          { optionId: 'A', type: 'Degree error', why: 'The author calls it partly a training problem, not no problem.' },
          { optionId: 'D', type: 'Irrelevant option', why: 'Cost of instruction is not the argument; availability of practice is.' },
        ],
        vocabNotes: ['competence n. the ability to do something well', 'reserve n. a supply kept for future use'],
        score: 2,
      },
      {
        id: 'ed8-q4',
        kind: 'choice',
        stem: 'The contrast between the occupation-level and individual-level evidence is used to argue that',
        options: [
          { id: 'A', text: 'new tasks are never created' },
          { id: 'B', text: 'aggregate statistics are always false' },
          { id: 'C', text: 'benign averages can conceal concentrated harm' },
          { id: 'D', text: 'no worker ever benefits from automation' },
        ],
        correctIds: ['C'],
        analysis: 'The passage says the record is reassuring at the level of occupations but "less kind" for individuals, and that "averages that look benign at the level of the economy can conceal a great deal of harm at the level of the household".',
        distractors: [
          { optionId: 'B', type: 'Degree error', why: 'The claim is about concealment, not universal falsity.' },
          { optionId: 'A', type: 'Opposite meaning', why: 'New tasks are said to be created faster than old ones are destroyed.' },
        ],
        vocabNotes: ['diffuse adj. spread out rather than concentrated', 'aggregate adj. formed by combining many cases'],
        score: 2,
      },
      {
        id: 'ed8-q5',
        kind: 'choice',
        stem: 'The author\'s policy conclusion is that the cost of maintaining residual competence should be',
        options: [
          { id: 'A', text: 'paid by regulators' },
          { id: 'B', text: 'eliminated by banning automation' },
          { id: 'C', text: 'left to individual workers\' diligence' },
          { id: 'D', text: 'borne by those who benefit from the automation' },
        ],
        correctIds: ['D'],
        analysis: 'The final paragraph says the cost "should be borne by the party that benefits rather than left to the diligence of individuals" — cost internalisation.',
        distractors: [
          { optionId: 'C', type: 'Opposite meaning', why: 'That is the arrangement the author criticises.' },
          { optionId: 'B', type: 'Unsupported claim', why: 'The author proposes regulation, not prohibition.' },
        ],
        vocabNotes: ['internalise v. to make a cost be borne by the party that creates it', 'proficiency n. high competence'],
        score: 2,
      },
    ],
  },
  {
    id: 'ed-9',
    type: 'reading',
    source: 'builtin',
    sourceLabel: 'Exam-density series',
    title: 'The Last Speakers',
    suggestedMinutes: 6,
    passage: `A language dies when the last person who speaks it stops, and the event is usually reported as a loss of heritage. That description is true but incomplete, because a language is also an instrument of cognition, and the categories it makes available are not simply decorative. A vocabulary that distinguishes two kinds of snow where English distinguishes one, or that marks evidence for a claim in the grammar itself, encodes generations of attention to a particular environment; when the language goes, the distinctions go with it, not because they cannot be translated but because translation is slower, rarer and less likely to be performed under time pressure.

The mechanisms of loss are rarely dramatic. A state school that punishes children for speaking their home language, a labour market that rewards the majority tongue, a marriage pattern that brings speakers of different languages into the same household: each is unremarkable in isolation, and together they make a minority language the language of the old rather than of the young. The decisive variable is not the number of speakers but the number of domains in which the language is the natural choice, and the domains are lost one at a time, each loss making the next more likely.

Revitalisation is possible, and its successes are instructive precisely because they are so expensive. Hebrew is the standard example of a language revived as a vernacular, but the conditions were exceptional: a nationalist movement, a school system, and a population that needed a common tongue. Welsh, Māori and Hawaiian have been sustained by official status, immersion schooling and broadcasting, and each required decades of political effort before the demographic curve bent. The common thread is that none of these languages was saved by goodwill alone; each was saved by institutions willing to make it the default in some domain, usually the school.

Critics of the preservation agenda raise two objections that deserve answers rather than dismissal. The first is that it romanticises the local and patronises its speakers, who may reasonably prefer that their children learn the language of economic opportunity. The second is that resources spent on a small language are resources not spent on something else. Neither objection is contemptible, but both treat the choice as one between the past and the future, when the evidence suggests that bilingualism is not a zero-sum allocation: children who maintain a home language do not, on average, lose the majority language, and the cognitive cost of the arrangement is not the one the objections assume.

The more defensible conclusion is that a language is infrastructure rather than ornament, and that infrastructure is cheapest to maintain before it collapses. Documentation — recordings, dictionaries, grammars — preserves a record but not a speaker, and a record is not the same thing as a living practice. What sustains a language is what sustains any institution: people who use it for something that matters, and institutions that make using it ordinary rather than heroic.`,
    passageAnnotations: [
      { id: 'ed9-a1', type: 'claim', text: 'a language is also an instrument of cognition', note: 'Beyond heritage: language as a cognitive instrument.' },
      { id: 'ed9-a2', type: 'claim', text: 'The decisive variable is not the number of speakers but the number of domains', note: 'The domain-based explanation of language loss.' },
      { id: 'ed9-a3', type: 'evidence', text: 'each was saved by institutions willing to make it the default in some domain', note: 'The institutional condition for revitalisation.' },
      { id: 'ed9-a4', type: 'attitude', text: 'a language is infrastructure rather than ornament', note: 'The thesis of the conclusion.' },
    ],
    items: [
      {
        id: 'ed9-q1',
        kind: 'choice',
        stem: 'The first paragraph argues that the loss of a language is also a loss of',
        options: [
          { id: 'A', text: 'a set of cognitive distinctions that are costly to translate' },
          { id: 'B', text: 'a body of literature that cannot be printed' },
          { id: 'C', text: 'a political claim to territory' },
          { id: 'D', text: 'a system of writing' },
        ],
        correctIds: ['A'],
        analysis: 'The passage says the categories a language makes available "are not simply decorative" and that translation is "slower, rarer and less likely to be performed under time pressure".',
        distractors: [
          { optionId: 'B', type: 'Irrelevant option', why: 'Literature and printing are not mentioned.' },
          { optionId: 'C', type: 'Irrelevant option', why: 'Territorial claims are absent from the argument.' },
        ],
        vocabNotes: ['vernacular n. the everyday language of a community', 'encode v. to express information in a system'],
        score: 2,
      },
      {
        id: 'ed9-q2',
        kind: 'choice',
        stem: 'The passage identifies the decisive factor in language loss as',
        options: [
          { id: 'A', text: 'the absolute number of speakers' },
          { id: 'B', text: 'the number of settings in which the language is the default' },
          { id: 'C', text: 'the absence of a written grammar' },
          { id: 'D', text: 'government bans on the language' },
        ],
        correctIds: ['B'],
        analysis: 'The passage states the decisive variable is "the number of domains in which the language is the natural choice", which are lost one at a time.',
        distractors: [
          { optionId: 'A', type: 'Opposite meaning', why: 'Speaker numbers are explicitly said not to be decisive.' },
          { optionId: 'D', type: 'Partially true', why: 'School punishment is one mechanism, not the decisive variable.' },
        ],
        vocabNotes: ['domain n. an area of activity in which a language is used', 'minority language n. a language spoken by a smaller group'],
        score: 2,
      },
      {
        id: 'ed9-q3',
        kind: 'choice',
        stem: 'The examples of Welsh, Māori and Hawaiian are offered to show that revitalisation',
        options: [
          { id: 'A', text: 'is cheaper than documentation' },
          { id: 'B', text: 'can succeed through goodwill and documentation' },
          { id: 'C', text: 'requires institutions that make the language ordinary in some domain' },
          { id: 'D', text: 'is impossible without a nationalist movement' },
        ],
        correctIds: ['C'],
        analysis: 'The passage says none "was saved by goodwill alone; each was saved by institutions willing to make it the default in some domain, usually the school".',
        distractors: [
          { optionId: 'B', type: 'Opposite meaning', why: 'Goodwill alone is explicitly said to be insufficient.' },
          { optionId: 'D', type: 'Over-inference', why: 'Nationalism is named as exceptional to Hebrew, not a general requirement.' },
        ],
        vocabNotes: ['immersion schooling n. education conducted in the target language', 'demographic adj. relating to population structure'],
        score: 2,
      },
      {
        id: 'ed9-q4',
        kind: 'choice',
        stem: 'How does the author respond to the objection about opportunity costs?',
        options: [
          { id: 'A', text: 'By denying that resources are limited' },
          { id: 'B', text: 'By claiming that majority languages are useless' },
          { id: 'C', text: 'By conceding that small languages are not worth the expense' },
          { id: 'D', text: 'By arguing that bilingualism is not a zero-sum allocation' },
        ],
        correctIds: ['D'],
        analysis: 'The passage says "the evidence suggests that bilingualism is not a zero-sum allocation" and that children maintaining a home language do not, on average, lose the majority language.',
        distractors: [
          { optionId: 'C', type: 'Opposite meaning', why: 'The author answers the objection rather than conceding it.' },
          { optionId: 'A', type: 'Over-inference', why: 'Scarcity is not denied; the trade-off is.' },
        ],
        vocabNotes: ['zero-sum adj. describing a fixed total that one party\'s gain reduces for another', 'allocate v. to distribute for a purpose'],
        score: 2,
      },
      {
        id: 'ed9-q5',
        kind: 'choice',
        stem: 'The conclusion distinguishes documentation from revitalisation by noting that',
        options: [
          { id: 'A', text: 'a record is not the same as a living practice' },
          { id: 'B', text: 'revitalisation requires no institutions' },
          { id: 'C', text: 'recordings are more valuable than speakers' },
          { id: 'D', text: 'documentation is unnecessary' },
        ],
        correctIds: ['A'],
        analysis: 'The passage says documentation "preserves a record but not a speaker, and a record is not the same thing as a living practice".',
        distractors: [
          { optionId: 'D', type: 'Opposite meaning', why: 'Documentation is described as valuable, just insufficient.' },
          { optionId: 'C', type: 'Misattribution', why: 'Speakers are what documentation cannot preserve.' },
        ],
        vocabNotes: ['documentation n. the recording and description of a language', 'ornament n. something decorative rather than functional'],
        score: 2,
      },
    ],
  },
  {
    id: 'ed-10',
    type: 'reading',
    source: 'builtin',
    sourceLabel: 'Exam-density series',
    title: 'The Mathematics of Worry',
    suggestedMinutes: 6,
    passage: `A screening test that is ninety per cent accurate sounds reassuring until one asks what the figure is a percentage of. Suppose the condition affects one person in a thousand, the test detects nine of every ten cases, and it wrongly flags one healthy person in twenty. Among ten thousand people tested, ten have the condition and nine of them are detected; of the nine thousand nine hundred and ninety who do not, roughly five hundred are flagged anyway. A positive result therefore carries about a two per cent chance of disease, and a patient who has been told that the test is ninety per cent accurate will almost certainly hear the number as a promise of the opposite.

The arithmetic is elementary, and the misunderstanding is not. Probabilities expressed as percentages invite the reader to attach the number to the wrong reference class: ninety per cent of what, and out of how many? When the same information is presented as natural frequencies — nine true cases among five hundred and nine positives — comprehension improves markedly, and it improves for physicians as well as for patients. The format is not a cosmetic choice; it determines which quantity the mind treats as the baseline, and the baseline is where most of the reasoning happens.

The framing of risk is subject to the same distortion in public communication. A treatment that doubles the risk of a rare event and one that doubles the risk of a common event are described in identical language, although the first may raise the absolute risk from one in ten thousand to two in ten thousand and the second from one in ten to one in five. The relative figure is not false, and it is not useless; it answers a real question about mechanism. But presented alone it systematically inflates the sense of danger, and the inflation is not corrected by adding a disclaimer somewhere below the headline.

There is a temptation, when this is pointed out, to conclude that the public is irrational and that experts should simply decide. The temptation should be resisted for two reasons. The first is that experts are subject to the same framing effects when they reason quickly, and are more confident about their intuitions than their training warrants. The second is that decisions about risk are not purely technical: how much uncertainty a person will tolerate depends on what else is at stake, and that judgement cannot be delegated to a committee without making the decision on the person's behalf.

What follows is a modest programme. Present absolute risks alongside relative ones; use natural frequencies where a conditional probability is being communicated; show the reference class explicitly rather than leaving it to be inferred; and treat the comprehension of these formats as a civic skill rather than a private accomplishment. None of this removes the difficulty of deciding what to do with a number once it is understood, but it removes a difficulty that is manufactured by the way the number is presented, and manufactured difficulties are the ones a society can most reasonably be asked to stop producing.`,
    passageAnnotations: [
      { id: 'ed10-a1', type: 'evidence', text: 'nine true cases among five hundred and nine positives', note: 'Natural frequencies as the corrective format.' },
      { id: 'ed10-a2', type: 'claim', text: 'The format is not a cosmetic choice; it determines which quantity the mind treats as the baseline', note: 'Formatting as a cognitive cause, not decoration.' },
      { id: 'ed10-a3', type: 'claim', text: 'presented alone it systematically inflates the sense of danger', note: 'The critique of relative-risk-only reporting.' },
      { id: 'ed10-a4', type: 'attitude', text: 'manufactured difficulties are the ones a society can most reasonably be asked to stop producing', note: 'The normative conclusion of the passage.' },
    ],
    items: [
      {
        id: 'ed10-q1',
        kind: 'choice',
        stem: 'In the example, a positive result carries only a small chance of disease because',
        options: [
          { id: 'A', text: 'the test is inaccurate' },
          { id: 'B', text: 'the condition is rare, so false positives vastly outnumber true ones' },
          { id: 'C', text: 'the test is administered too late' },
          { id: 'D', text: 'patients do not understand percentages' },
        ],
        correctIds: ['B'],
        analysis: 'With a prevalence of one in a thousand, the healthy vastly outnumber the sick, so a five per cent false-positive rate produces some five hundred false alerts against nine true ones.',
        distractors: [
          { optionId: 'A', type: 'Opposite meaning', why: 'The test is described as ninety per cent accurate.' },
          { optionId: 'D', type: 'Concept substitution', why: 'Patient misunderstanding is the consequence discussed, not the cause of the arithmetic.' },
        ],
        vocabNotes: ['prevalence n. the proportion of a population with a condition', 'false positive n. an incorrect positive result'],
        score: 2,
      },
      {
        id: 'ed10-q2',
        kind: 'choice',
        stem: 'Natural frequencies are said to improve comprehension because they',
        options: [
          { id: 'A', text: 'are easier to remember over time' },
          { id: 'B', text: 'are more precise than percentages' },
          { id: 'C', text: 'make the reference class explicit' },
          { id: 'D', text: 'avoid the need for any numbers' },
        ],
        correctIds: ['C'],
        analysis: 'The passage says the format "determines which quantity the mind treats as the baseline", and that natural frequencies show the cases out of a concrete total.',
        distractors: [
          { optionId: 'B', type: 'Concept substitution', why: 'Precision is not the issue; the reference class is.' },
          { optionId: 'D', type: 'Opposite meaning', why: 'They still use numbers, just differently framed.' },
        ],
        vocabNotes: ['natural frequency n. a count of cases out of a concrete total', 'reference class n. the group against which a probability is measured'],
        score: 2,
      },
      {
        id: 'ed10-q3',
        kind: 'choice',
        stem: 'The author\'s view of presenting relative risk alone is that it',
        options: [
          { id: 'A', text: 'is the most useful format available' },
          { id: 'B', text: 'is understood correctly by most readers' },
          { id: 'C', text: 'is false and should be prohibited' },
          { id: 'D', text: 'is accurate but misleading without absolute figures' },
        ],
        correctIds: ['D'],
        analysis: 'The passage says "the relative figure is not false, and it is not useless", but "presented alone it systematically inflates the sense of danger".',
        distractors: [
          { optionId: 'C', type: 'Opposite meaning', why: 'The author explicitly says it is not false.' },
          { optionId: 'A', type: 'Opposite meaning', why: 'It is described as systematically misleading when unaccompanied.' },
        ],
        vocabNotes: ['absolute risk n. the actual probability of an event', 'relative risk n. the ratio of risks between two groups'],
        score: 2,
      },
      {
        id: 'ed10-q4',
        kind: 'choice',
        stem: 'The author resists the conclusion that "experts should simply decide" because',
        options: [
          { id: 'A', text: 'experts share the same framing biases, and risk tolerance is a value judgement' },
          { id: 'B', text: 'the public is better informed than experts' },
          { id: 'C', text: 'committees are too expensive' },
          { id: 'D', text: 'experts are usually dishonest' },
        ],
        correctIds: ['A'],
        analysis: 'The passage gives two reasons: experts "are subject to the same framing effects when they reason quickly", and "how much uncertainty a person will tolerate depends on what else is at stake".',
        distractors: [
          { optionId: 'D', type: 'Over-inference', why: 'Bias is not dishonesty; the passage attributes the error to fast reasoning.' },
          { optionId: 'B', type: 'Unsupported claim', why: 'The public\'s information is not compared with experts\'.' },
        ],
        vocabNotes: ['tolerate v. to endure without objection', 'delegate v. to entrust a decision to another'],
        score: 2,
      },
      {
        id: 'ed10-q5',
        kind: 'choice',
        stem: 'The programme proposed in the final paragraph is best described as',
        options: [
          { id: 'A', text: 'a demand that the public learn statistics before making decisions' },
          { id: 'B', text: 'a set of presentation standards plus public numeracy' },
          { id: 'C', text: 'a proposal to remove numbers from public communication' },
          { id: 'D', text: 'an argument that risk decisions should be made by experts' },
        ],
        correctIds: ['B'],
        analysis: 'The paragraph lists presentation rules — absolute risks alongside relative, natural frequencies, explicit reference classes — and calls comprehension "a civic skill rather than a private accomplishment".',
        distractors: [
          { optionId: 'A', type: 'Over-inference', why: 'The burden is placed on presentation as well as on readers, not on readers alone.' },
          { optionId: 'D', type: 'Opposite meaning', why: 'The paragraph rejects delegating the decision to experts.' },
        ],
        vocabNotes: ['numeracy n. the ability to understand and use numbers', 'civic adj. relating to the duties of citizens'],
        score: 2,
      },
    ],
  },
]
