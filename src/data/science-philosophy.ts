import type { Question } from '../types'

/* * Philosophy of science · Cybernetics · Information theory · History and philosophy
 * 20 in-depth reading materials (Borges style: short, precise, full of philosophical tension) */

export const sciencePhilosophyArticles: Question[] = [
  // ════════════════════════════════════════════════════════
  // 1. The Borges-style map
  // ════════════════════════════════════════════════════════
  {
    id: 'sp-1',
    type: 'reading',
    source: 'builtin',
    sourceLabel: 'Nautilus',
    title: 'The Map That Ate the Territory',
    suggestedMinutes: 5,
    passage: `In his one-paragraph story "On Exactitude in Science," Jorge Luis Borges describes an empire so devoted to cartography that it commissions a map at the scale of 1:1 — a map the same size as the territory itself. Generations later, tattered fragments of this useless colossus still litter the desert, inhabited by animals and beggars. The story was published in 1946 in the collection 'El hacedor' ('The Maker'), and Borges acknowledged its source: Lewis Carroll's novel 'Sylvie and Bruno', published in 1893, in which a character describes a map of the country drawn at a scale of a mile to the mile. Carroll made the same joke seventy years earlier: the map was so large that farmers objected because it blocked the sun.

The parable seems absurd, yet Silicon Valley is building its equivalent. Digital twins — precise virtual replicas of entire cities, factories, and human bodies — are proliferating. Singapore maintains a full-scale 3D model of the city-state, updated in real-time with traffic, weather, and construction data. Pharmaceutical companies build computational replicas of human organs to test drugs before clinical trials. The idea has a longer history than the phrase. NASA built physical duplicates of spacecraft during the Apollo programme so that engineers could rehearse a rescue on the ground, and the model famously helped bring Apollo 13 home. Michael Grieves gave the digital version its name in 2002, and engineering firms now maintain virtual copies of bridges, turbines and hospitals. Each is useful precisely because it is not complete: it holds the features that matter for a particular question.

The seduction is obvious: if the model is perfect, prediction becomes certainty. But Borges understood what many engineers do not — that a perfect map is not merely useless but dangerous. A map at 1:1 scale eliminates the very quality that makes maps valuable: abstraction. The purpose of a map is to compress reality, to strip away irrelevant detail so that the relevant patterns become visible. A map that includes everything communicates nothing. Abstraction is not a compromise but the whole point. A subway map that showed every street would be worse at helping you change lines; a weather model that resolved every molecule would take longer to run than the weather takes to happen. The art of modelling lies in deciding what to leave out, and in remembering that the decision was made.

This paradox has practical consequences. Climate models, however sophisticated, remain maps — partial, compressed, lossy. The danger arises when policymakers treat model outputs as territory: as certainties rather than informed guesses. The 2008 financial crisis was, in part, a crisis of mistaken cartography: risk models that assumed housing prices could not decline nationwide were treated not as maps but as the terrain itself. Economists had a name for the instrument that failed in 2008: the Gaussian copula, a formula for pricing bundles of mortgages by assuming that defaults would be spread evenly rather than arriving together. Its users mistook a convenient assumption for a description of the world. The same temptation appears in climate policy, where a single most-likely temperature rise can crowd out the uncertainty that should shape decisions.

The philosopher Alfred Korzybski coined the phrase "the map is not the territory" in 1931. Borges gave it narrative form. The lesson endures: the most dangerous map is the one we forget is a map. Korzybski presented the slogan at a meeting of the American Association for the Advancement of Science, and it was meant to cure a habit rather than to state a theory: people confuse words with things, and labels with lives. Borges turned the warning into a fable, and the fable has outlasted most of the science it mocked.`,
    passageAnnotations: [
      { id: 'sp1-a1', type: 'claim', text: 'a perfect map is not merely useless but dangerous', note: "Core argument: a perfect map is not only useless but dangerous" },
      { id: 'sp1-a2', type: 'evidence', text: 'The 2008 financial crisis was, in part, a crisis of mistaken cartography', note: "Historical evidence: the 2008 financial crisis was a consequence of mistaking the map for the territory" },
      { id: 'sp1-a3', type: 'keyword', text: 'the map is not the territory', note: "Key concept: Korzybski's famous saying — the map is not the territory" },
      { id: 'sp1-a4', type: 'attitude', text: "the most dangerous map is the one we forget is a map", note: "Author's attitude: the most dangerous map is the one we forget is a map" },
    ],
    items: [
      {
        id: 'sp1-q1', kind: 'choice', stem: 'According to the passage, the primary purpose of a map is to:',
        options: [
          { id: 'A', text: 'replicate reality as precisely as possible' },
          { id: 'B', text: 'compress reality to reveal relevant patterns' },
          { id: 'C', text: 'replace the need for direct observation' },
          { id: 'D', text: 'predict future events with certainty' },
        ],
        correctIds: ['B'],
        analysis: "The third paragraph explicitly states 'the purpose of a map is to compress reality, to strip away irrelevant detail so that the relevant patterns become visible,' corresponding to B.",
        distractors: [
          { optionId: 'A', type: "Concept substitution", why: "A 1:1 map is precisely what the article criticizes; replicating reality is not the purpose of a map." },
          { optionId: 'D', type: "Over-inference", why: "The article says model outputs are 'informed guesses,' not certainties." },
        ],
        vocabNotes: ["cartography n. the study or practice of making maps", "abstraction n. the act of abstracting"],
        score: 2,
      },
      {
        id: 'sp1-q2', kind: 'choice', stem: 'The 2008 financial crisis is cited as an example of:',
        options: [
          { id: 'A', text: 'the success of digital twin technology' },
          { id: 'B', text: 'the danger of confusing a model with reality' },
          { id: 'C', text: 'the inadequacy of climate models' },
          { id: 'D', text: 'the failure of cartography in modern society' },
        ],
        correctIds: ['B'],
        analysis: "The fourth paragraph: 'risk models...were treated not as maps but as the terrain itself' — the crisis example illustrates the danger of equating models with reality.",
        distractors: [
          { optionId: 'C', type: "Misattribution", why: "Climate models appear in this paragraph as another example, not as the argument about the financial crisis." },
        ],
        vocabNotes: ["proliferating adj. rapidly increasing", "lossy adj. involving loss (a compression term)"],
        score: 2,
      },
      {
        id: 'sp1-q3', kind: 'choice', stem: 'The author\'s attitude toward digital twins can best be described as:',
        options: [
          { id: 'A', text: 'enthusiastic endorsement' },
          { id: 'B', text: 'complete dismissal' },
          { id: 'C', text: 'cautious appreciation tempered by philosophical warning' },
          { id: 'D', text: 'indifference' },
        ],
        correctIds: ['C'],
        analysis: "The author acknowledges the 'seduction' of digital twins but immediately warns of their danger with Borges's fable. This attitude is 'cautious appreciation + philosophical warning.'",
        distractors: [
          { optionId: 'A', type: "Partially true", why: "The author does mention the appeal of the technology, but the overall tone is cautionary." },
        ],
        vocabNotes: ["seduction n. temptation, attraction", "colossus n. a giant statue, a huge thing"],
        score: 2,
      },
    
      {
        id: 'sp1-q4', kind: 'choice', stem: 'The author cites Lewis Carroll\'s novel \'Sylvie and Bruno\' mainly to',
        options: [
          { id: 'A', text: 'prove that Borges plagiarised an earlier writer' },
          { id: 'B', text: 'show that the 1:1 map idea has a long pedigree, which makes its modern recurrence revealing' },
          { id: 'C', text: 'argue that nineteenth-century novelists anticipated digital twins' },
          { id: 'D', text: 'suggest that cartography has always served imperial ambitions' },
        ],
        correctIds: ['B'],
        analysis: 'The second sentence notes that Carroll described the same absurd map in 1893 and that Borges acknowledged the source. The point is not priority but pattern: the fantasy keeps returning because the temptation it describes keeps returning with it.',
        distractors: [
          { optionId: 'A', type: "Concept substitution", why: 'Acknowledging a source is the opposite of plagiarism; the passage says Borges named Carroll openly.' },
          { optionId: 'C', type: "Over-inference", why: 'Carroll wrote a joke about maps, not a prediction about virtual replicas of cities.' },
        ],
        vocabNotes: ['pedigree n. the history of an idea or family', 'recurrence n. the fact of happening again'],
        score: 2,
      },
      {
        id: 'sp1-q5', kind: 'choice', stem: 'The word \'lossy\' in the fourth paragraph most nearly means',
        options: [
          { id: 'A', text: 'deliberately misleading' },
          { id: 'B', text: 'discarding some information in the process of compression' },
          { id: 'C', text: 'impossible to interpret' },
          { id: 'D', text: 'expensive to produce' },
        ],
        correctIds: ['B'],
        analysis: '\'Partial, compressed, lossy\' describes models as compressions of reality: compression works by discarding detail, which is exactly why a map is useful and why it is not the territory.',
        distractors: [
          { optionId: 'A', type: "Over-inference", why: 'Losing information is not the same as intending to deceive; the danger lies in forgetting the loss, not in malice.' },
          { optionId: 'C', type: "Degree error", why: 'A lossy model is still interpretable, which is why policymakers can use it at all.' },
        ],
        vocabNotes: ['lossy adj. involving loss of information (a compression term)', 'compression n. the reduction of data by discarding redundancy'],
        score: 2,
      },
    ],
    tips: ["Note the analogical structure between Borges's fable and modern technology (digital twins).", "Understand how the philosophical pair 'map vs territory' runs through the whole text."],
    vocabNotes: ["cartography n. the study or practice of making maps", "paradox n. a self-contradictory statement or situation", "proliferating adj. rapidly increasing", "abstraction n. the act of abstracting", "lossy adj. involving loss"],
  },

  // ════════════════════════════════════════════════════════
  // 2. Cybernetics: the science of control
  // ════════════════════════════════════════════════════════
  {
    id: 'sp-2',
    type: 'reading',
    source: 'builtin',
    sourceLabel: 'The Atlantic',
    title: 'Cybernetics: The Science of Control',
    suggestedMinutes: 5,
    passage: `In 1948, a mathematician at MIT named Norbert Wiener published a slim volume called "Cybernetics: or Control and Communication in the Animal and the Machine." The book proposed something radical: that the principles governing a thermostat, a human nervous system, and a wartime anti-aircraft gun were fundamentally the same. All were systems that used feedback — information about the gap between desired and actual states — to correct their behaviour. The word came from the Greek 'kybernetes', the steersman who corrects a course by watching the shore. Wiener had spent the war designing a predictor for anti-aircraft guns, a machine that had to guess where a plane would be by the time a shell arrived, and the work taught him that prediction and correction were two faces of the same loop. The book grew out of a series of conferences held in New York between 1946 and 1953, where mathematicians, anthropologists and psychiatrists argued for a decade about feedback, purpose and mind.

Wiener's insight was that control is not about power but about information. A steam engine governor does not "know" physics; it merely senses that it is spinning too fast and adjusts. The human body maintains a temperature of 37°C not through central command but through millions of distributed feedback loops — sweating, shivering, vasodilation — each responding to local information. The brain itself, Wiener argued, was not a commander issuing orders but a pattern-matching organ immersed in a continuous loop of sensation and response. No single part of the body needs to know the plan. A colony of cells, a market of traders and a flock of birds all achieve coherent behaviour without a central controller, because each unit responds to local signals and the aggregate settles into a pattern. Wiener called this the difference between power systems, which push, and communication systems, which compare. The metaphor of the governor, a mechanical device that regulates a steam engine's speed, gave English the word for all such devices.

This framework transformed engineering. Servomechanisms, autopilots, and industrial controllers all emerged from cybernetic thinking. But Wiener foresaw a darker application: if machines could be made to behave like organisms, organisms could be made to behave like machines. In "The Human Use of Human Beings" (1950), he warned that a society obsessed with control and efficiency would inevitably treat its citizens as components in a feedback system — optimising for measurable outputs while ignoring everything that resists quantification. The consequences were practical before they were philosophical. Feedback control made possible the cruise missile, the chemical plant that runs itself, and the thermostat that keeps a house at twenty degrees through a winter. Wiener's fear was not the machine that rebels but the machine that works too well, and the organisation that reorganises itself around its measurements until nothing unmeasured can survive.

The irony is that cybernetics, the science of control, ultimately revealed the limits of control. Complex systems — ecosystems, economies, human minds — do not behave like thermostats. They adapt, resist, and occasionally collapse in ways no feedback loop can predict. Wiener died in 1964, but his warning has only grown more urgent in the age of algorithmic governance, where the temptation to treat society as a controllable machine remains as powerful — and as dangerous — as ever. The prediction has aged better than the discipline. Cybernetics as a field was absorbed into computer science, control theory and systems biology, but its central lesson survives: a system that cannot tolerate surprise will eventually be destroyed by it. Wiener's last book, 'God and Golem, Inc.', warned that giving machines the power to learn was to give them the power to surprise their makers.`,
    passageAnnotations: [
      { id: 'sp2-a1', type: 'claim', text: 'control is not about power but about information', note: "Core argument: The essence of control is information, not power." },
      { id: 'sp2-a2', type: 'evidence', text: "A steam engine governor does not \"know\" physics; it merely senses", note: "Evidence: The thermostat analogy — control does not require \"understanding\", only feedback." },
      { id: 'sp2-a3', type: 'attitude', text: "the science of control, ultimately revealed the limits of control", note: "Author's attitude: Cybernetics ultimately revealed the limits of control." },
      { id: 'sp2-a4', type: 'keyword', text: 'feedback', note: "Key concept: Feedback — the core mechanism of cybernetics." },
    ],
    items: [
      {
        id: 'sp2-q1', kind: 'choice', stem: 'According to Wiener, what is the fundamental principle shared by thermostats, nervous systems, and anti-aircraft guns?',
        options: [
          { id: 'A', text: 'They all use mechanical force to achieve their goals' },
          { id: 'B', text: 'They all use feedback to correct their behaviour' },
          { id: 'C', text: 'They all rely on centralised command structures' },
          { id: 'D', text: 'They all process digital information' },
        ],
        correctIds: ['B'],
        analysis: "The last sentence of the first paragraph, \"All were systems that used feedback — information about the gap between desired and actual states — to correct their behaviour\", directly corresponds to B.",
        distractors: [
          { optionId: 'C', type: "Concept substitution", why: "The article explicitly denies centralised command — \"not a commander issuing orders\"." },
          { optionId: 'D', type: "Unsupported claim", why: "The cybernetics of 1948 did not involve digital information." },
        ],
        vocabNotes: ["feedback n. feedback", "servomechanism n. servomechanism"],
        score: 2,
      },
      {
        id: 'sp2-q2', kind: 'choice', stem: 'Wiener\'s warning about society treating citizens as machine components is mentioned to illustrate:',
        options: [
          { id: 'A', text: 'the inevitability of technological progress' },
          { id: 'B', text: 'the danger of applying control theory to human affairs' },
          { id: 'C', text: 'the superiority of machines over humans' },
          { id: 'D', text: 'the need for better engineering education' },
        ],
        correctIds: ['B'],
        analysis: "In the third paragraph, Wiener warns that \"a society obsessed with control and efficiency would treat its citizens as components\" — the danger of applying cybernetic thinking to human society.",
        distractors: [
          { optionId: 'A', type: "Over-inference", why: "The author is not celebrating technological progress, but warning about its consequences." },
        ],
        vocabNotes: ["quantification n. quantification", "algorithmic governance algorithmic governance"],
        score: 2,
      },
      {
        id: 'sp2-q3', kind: 'choice', stem: 'The irony identified in the final paragraph is that:',
        options: [
          { id: 'A', text: 'cybernetics was abandoned by engineers' },
          { id: 'B', text: 'Wiener\'s ideas were rejected by the scientific community' },
          { id: 'C', text: 'the science of control revealed that complex systems resist control' },
          { id: 'D', text: 'thermostats turned out to be more complex than brains' },
        ],
        correctIds: ['C'],
        analysis: "The first sentence of the last paragraph, \"cybernetics, the science of control, ultimately revealed the limits of control\" — cybernetics itself revealed the limits of control, and this is the irony.",
        distractors: [
          { optionId: 'D', type: "Unsupported claim", why: "The article never compares the complexity of a thermostat and a brain." },
        ],
        vocabNotes: ["vasodilation n. vasodilation", "distributed adj. distributed"],
        score: 2,
      },
    
      {
        id: 'sp2-q4', kind: 'choice', stem: 'It can be inferred from the passage that Wiener\'s wartime work on anti-aircraft prediction',
        options: [
          { id: 'A', text: 'convinced him that machines would replace human gunners' },
          { id: 'B', text: 'led him to see prediction and correction as two parts of a single loop' },
          { id: 'C', text: 'was driven mainly by commercial interest' },
          { id: 'D', text: 'made him optimistic about the automation of warfare' },
        ],
        correctIds: ['B'],
        analysis: 'The passage states that the predictor had to guess where a plane would be by the time a shell arrived, and that the work taught Wiener that prediction and correction were two faces of the same loop.',
        distractors: [
          { optionId: 'A', type: "Over-inference", why: 'The text describes a prediction problem, not a claim that machines replaced people.' },
          { optionId: 'D', type: "Opposite meaning", why: 'Wiener\'s later warnings about control systems point the other way.' },
        ],
        vocabNotes: ['predictor n. a device that estimates a future position', 'loop n. a circuit in which output feeds back as input'],
        score: 2,
      },
      {
        id: 'sp2-q5', kind: 'choice', stem: 'The second paragraph is mainly concerned with',
        options: [
          { id: 'A', text: 'how central controllers allocate resources' },
          { id: 'B', text: 'how coherent behaviour can arise without a central controller' },
          { id: 'C', text: 'why biological systems are more efficient than machines' },
          { id: 'D', text: 'the history of servomechanisms' },
        ],
        correctIds: ['B'],
        analysis: 'The paragraph opens by denying that any single part needs the plan, then gives colonies, markets and flocks as examples of local responses producing an aggregate pattern.',
        distractors: [
          { optionId: 'A', type: "Opposite meaning", why: 'The paragraph argues precisely that no central controller is required.' },
          { optionId: 'C', type: "Unsupported claim", why: 'Efficiency is never compared; the point is distributed control.' },
        ],
        vocabNotes: ['aggregate n. a whole formed from many parts', 'local adj. operating at a small scale rather than centrally'],
        score: 2,
      },
    ],
    tips: ["Note the argument structure throughout the text: theory proposed → engineering application → social warning → paradox revealed.", "Feedback is the core concept running through the whole text; note its meaning in different contexts."],
    vocabNotes: ["cybernetics n. cybernetics", "feedback n. feedback", "servomechanism n. servomechanism", "vasodilation n. vasodilation", "quantification n. quantification"],
  },

  // ════════════════════════════════════════════════════════
  // 3. Entropy and the arrow of time
  // ════════════════════════════════════════════════════════
  {
    id: 'sp-3',
    type: 'reading',
    source: 'builtin',
    sourceLabel: 'Scientific American',
    title: 'Entropy and the Arrow of Time',
    suggestedMinutes: 5,
    passage: `A teacup falls from a table and shatters on the floor. No one has ever seen the reverse: shards leaping from the floor to reassemble into a cup on the table. Yet the laws of physics — Newton's mechanics, Maxwell's electromagnetism — are perfectly time-symmetric. They work equally well forwards and backwards. So why does time have a direction? Physicists call this the problem of the arrow of time. The equations describe a movie that could run backwards without breaking any rule, yet the movie we actually see has a clear direction: eggs break, smoke disperses, memories form. The direction is not in the equations. It is in the statistics.

The answer, physicists tell us, is entropy. In 1865, Rudolf Clausius introduced the concept to describe the irreversible dispersal of energy in thermodynamic systems. The second law of thermodynamics states that in any closed system, entropy — disorder, randomness, the number of possible microscopic arrangements — never decreases. A shattered cup has enormously more possible arrangements than an intact one. Reassembly is not impossible, merely so improbable that it would take longer than the age of the universe. Boltzmann gave the idea its modern form. Entropy, he proposed, is a count of the microscopic arrangements consistent with what we can observe, S equals k log W, with k now named after him. A cup has few arrangements that look like a cup and innumerable arrangements that look like scattered ceramic; disorder wins not because it is favoured but because it is vastly more numerous.

In 1948, Claude Shannon borrowed the term for his mathematical theory of communication. Shannon's entropy measures the unpredictability of a message. A string of identical characters has low entropy; a random sequence has high entropy. The connection to thermodynamics is not merely metaphorical: both describe the tendency of systems to move from ordered states to disordered ones. Shannon's measure is formally identical: the average surprise of a symbol, summed over the probabilities of the possible symbols. The identity is not an accident of notation but a shared mathematics of counting. It is also why compression and prediction are the same problem: a message you can predict carries little information, and a file you can predict can be stored in fewer bits.

This has unsettling implications. If entropy always increases, the universe is heading toward "heat death" — a state of maximum disorder where no work can be extracted, no structure can form, and time itself loses meaning. Life, which maintains exquisite order through constant energy expenditure, is a local and temporary rebellion against this cosmic tide. Heat death is less an event than a limit: a universe where differences have been smoothed away, where no temperature gradient remains to drive a process. Life delays the smoothing locally. Every cell maintains its order by burning energy and dumping waste heat, which is why living things need to eat, breathe and excrete at all.

Yet there is a profound puzzle here. If the fundamental laws are time-symmetric, why did the universe begin in a state of extraordinarily low entropy? This is the "Past Hypothesis" — the observation that the Big Bang was a moment of almost miraculous order. No one knows why. The arrow of time, it seems, is not written into the laws of physics but into the initial conditions of the universe. The Past Hypothesis is a name given by the philosopher David Albert, and it remains a postulate rather than a derivation. Some physicists hope that quantum gravity will explain why the universe began so ordered; others suspect the question may be unanswerable from inside. Either way, the arrow of time is a fact about our universe's history rather than a law of its behaviour.`,
    passageAnnotations: [
      { id: 'sp3-a1', type: 'claim', text: "The answer, physicists tell us, is entropy.", note: "Core argument: The direction of time comes from entropy, not from an asymmetry in physical laws." },
      { id: 'sp3-a2', type: 'evidence', text: 'Newton\'s mechanics, Maxwell\'s electromagnetism — are perfectly time-symmetric', note: "Evidence: The laws of classical physics themselves are time-symmetric." },
      { id: 'sp3-a3', type: 'keyword', text: 'Past Hypothesis', note: "Key concept: The Past Hypothesis — why the Big Bang was a low-entropy state." },
      { id: 'sp3-a4', type: 'attitude', text: 'No one knows why', note: "Author's attitude: Frankly acknowledging unsolved mysteries." },
    ],
    items: [
      {
        id: 'sp3-q1', kind: 'choice', stem: 'The teacup example is used to illustrate:',
        options: [
          { id: 'A', text: 'the superiority of classical physics over quantum mechanics' },
          { id: 'B', text: 'the puzzle of why time has a direction despite time-symmetric laws' },
          { id: 'C', text: 'the fragility of everyday objects' },
          { id: 'D', text: 'the limitations of Newtonian mechanics' },
        ],
        correctIds: ['B'],
        analysis: "The first paragraph uses a falling teacup to introduce the core paradox: physical laws are time-symmetric, but real time has a direction. This corresponds to B.",
        distractors: [
          { optionId: 'A', type: "Unsupported claim", why: "The article does not involve a comparison between quantum mechanics and classical physics." },
          { optionId: 'C', type: "Over-inference", why: "The shattered teacup is only an introduction, not the focus of discussion." },
        ],
        vocabNotes: ["time-symmetric adj. time-symmetric", "thermodynamic adj. thermodynamic"],
        score: 2,
      },
      {
        id: 'sp3-q2', kind: 'choice', stem: 'Shannon\'s entropy is connected to thermodynamic entropy because:',
        options: [
          { id: 'A', text: 'they were both discovered by the same person' },
          { id: 'B', text: 'they both measure the tendency of systems to move from order to disorder' },
          { id: 'C', text: 'they both apply only to closed systems' },
          { id: 'D', text: 'they both require computational power to calculate' },
        ],
        correctIds: ['B'],
        analysis: "The end of the third paragraph, \"both describe the tendency of systems to move from ordered states to disordered ones\", directly corresponds to B.",
        distractors: [
          { optionId: 'A', type: "Concept substitution", why: "Shannon borrowed Clausius's terminology, but the two are not the same person." },
        ],
        vocabNotes: ["dispersal n. dispersal, diffusion", "microscopic adj. microscopic"],
        score: 2,
      },
      {
        id: 'sp3-q3', kind: 'choice', stem: 'The "Past Hypothesis" refers to:',
        options: [
          { id: 'A', text: 'the theory that entropy will eventually decrease' },
          { id: 'B', text: 'the observation that the Big Bang was a state of unusually low entropy' },
          { id: 'C', text: 'the claim that time flows backwards near black holes' },
          { id: 'D', text: 'the prediction that the universe will end in heat death' },
        ],
        correctIds: ['B'],
        analysis: "The last paragraph, \"the Past Hypothesis — the observation that the Big Bang was a moment of almost miraculous order\", directly defines it.",
        distractors: [
          { optionId: 'D', type: "Misattribution", why: "Heat death is the final state of the universe; the Past Hypothesis discusses the initial state of the universe." },
        ],
        vocabNotes: ["hypothesis n. hypothesis", "initial conditions initial conditions"],
        score: 2,
      },
    
      {
        id: 'sp3-q4', kind: 'choice', stem: 'The claim that the arrow of time is \'a fact about our universe\'s history rather than a law of its behaviour\' implies that',
        options: [
          { id: 'A', text: 'the second law will eventually be repealed' },
          { id: 'B', text: 'the direction of time follows from the universe\'s initial conditions rather than from the dynamical laws' },
          { id: 'C', text: 'time travel is physically possible' },
          { id: 'D', text: 'entropy is a human convention' },
        ],
        correctIds: ['B'],
        analysis: 'The final paragraph distinguishes laws, which are time-symmetric, from initial conditions, which are not; the arrow comes from the low-entropy beginning, not from any law that forbids reversal.',
        distractors: [
          { optionId: 'A', type: "Degree error", why: 'A fact about history does not license the repeal of a law; the second law remains statistical.' },
          { optionId: 'D', type: "Opposite meaning", why: 'The passage treats entropy as a physical count of arrangements, not a convention.' },
        ],
        vocabNotes: ['initial conditions n. the state of a system at the start of its evolution', 'time-symmetric adj. unchanged if the direction of time is reversed'],
        score: 2,
      },
      {
        id: 'sp3-q5', kind: 'choice', stem: 'In calling a living organism \'a local eddy of order in a river of entropy\', the author means that life',
        options: [
          { id: 'A', text: 'permanently reverses the increase of entropy' },
          { id: 'B', text: 'maintains order in one place while the wider flow tends toward disorder' },
          { id: 'C', text: 'is an illusion produced by energy gradients' },
          { id: 'D', text: 'is organised by a central plan' },
        ],
        correctIds: ['B'],
        analysis: 'An eddy is a small pattern within a larger current: it has local structure, but it is carried by the flow and does not stop it. The image matches the paragraph\'s claim that order is maintained by importing free energy and exporting disorder.',
        distractors: [
          { optionId: 'A', type: "Degree error", why: 'The passage says life delays the smoothing locally, not that it reverses it globally.' },
          { optionId: 'D', type: "Unsupported claim", why: 'The eddy image is about distributed flows, not central planning.' },
        ],
        vocabNotes: ['eddy n. a small circular current within a larger flow', 'gradient n. a difference in a quantity across space'],
        score: 2,
      },
    ],
    tips: ["Note the timeline throughout the text: 1865 Clausius → 1948 Shannon → the Big Bang.", "Understand the core tension between \"time-symmetric laws\" and \"a reality in which time has a direction\"."],
    vocabNotes: ["entropy n. entropy", "thermodynamics n. thermodynamics", "dispersal n. dispersal", "exquisite adj. exquisite", "miraculous adj. miraculous"],
  },

  // ════════════════════════════════════════════════════════
  // 4. Gödel: why mathematics cannot prove its own completeness
  // ════════════════════════════════════════════════════════
  {
    id: 'sp-4',
    type: 'reading',
    source: 'builtin',
    sourceLabel: 'Aeon',
    title: "Godel's Gift: Why Mathematics Cannot Complete Itself",
    suggestedMinutes: 5,
    passage: `In 1931, a quiet Austrian logician named Kurt Godel delivered a devastating blow to the foundations of mathematics. His incompleteness theorems proved that in any formal system powerful enough to describe basic arithmetic, there will always be true statements that cannot be proved within the system. Mathematics, the most rigorous of human endeavours, is inherently incomplete. The blow was aimed at a specific programme. David Hilbert had proposed, in 1928, that mathematics could be formalised completely, that it could be proved consistent, and that there would be a mechanical procedure to decide any mathematical question. Godel's theorems demolished the first and third hopes; a second theorem, published alongside the first, showed that no consistent system of arithmetic could prove its own consistency.

The proof works through a brilliant act of self-reference. Godel showed how to construct a mathematical statement that essentially says: "This statement cannot be proved within this system." If the statement is false, then it can be proved — but a system that proves false statements is inconsistent. If the statement is true, then it cannot be proved — confirming what it asserts. Either the system is inconsistent, or it is incomplete. The construction is the ancestor of every self-reference paradox. Godel assigned numbers to symbols, so that statements about statements became statements about arithmetic, and a sentence could now talk about its own provability. The technical machinery is intricate, but the shape of the argument is the old liar's paradox, given a formal body and a proof that the body cannot repair itself.

The implications extend far beyond mathematics. Any formal system — a legal code, a programming language, a theory of physics — that is sufficiently powerful to express self-referential statements will face the same limitation. There will always be truths that the system can recognise but cannot prove. Alan Turing later showed a computational analogue: there are problems that no algorithm can solve, no matter how much time or memory is available. Turing's result is the computational shadow of Godel's. The halting problem asks whether a program will ever stop; Turing proved in 1936 that no general procedure can answer it, because a procedure that answered it could be turned against itself. The two results are cousins: both show that a sufficiently expressive system contains questions it cannot answer from inside.

For mathematicians, the result was initially traumatic. David Hilbert, who had hoped to place all of mathematics on a single consistent foundation, saw his programme collapse. But Godel's theorem is not a counsel of despair. It tells us that mathematical truth is richer than any formal system can capture. There will always be new axioms to discover, new systems to build, new truths that lie just beyond the reach of proof. Hilbert's programme did not vanish; it narrowed. Proof theory survives as a study of what can be proved, and of how much arithmetic is needed for each result. Mathematicians learned to distinguish truth from provability, and to treat the gap not as a scandal but as a landscape, one with regions nobody has mapped and rules nobody has guessed.

In a sense, Godel liberated mathematics from the illusion of completeness. Like the Borges map that must always remain smaller than the territory, any mathematical system must leave some truths uncharted. The wilderness beyond the map is not a failure but an invitation. The analogy is not decorative. A formal system, like a map, is defined by what it omits; its power comes from compression, and its limits come from the same source. Godel's wilderness is not empty. It contains statements that are true, meaningful, and permanently beyond the reach of any given set of axioms, which is why mathematics can never be finished.`,
    passageAnnotations: [
      { id: 'sp4-a1', type: 'claim', text: 'in any formal system powerful enough to describe basic arithmetic, there will always be true statements that cannot be proved', note: "The core statement of Gödel's incompleteness theorems." },
      { id: 'sp4-a2', type: 'evidence', text: 'This statement cannot be proved within this system', note: "Self-referential construction: the key technique in Gödel's proof." },
      { id: 'sp4-a3', type: 'keyword', text: 'self-reference', note: "Key concept: Self-reference — the core mechanism of Gödel's proof." },
      { id: 'sp4-a4', type: 'attitude', text: 'Godel liberated mathematics from the illusion of completeness', note: "Author's attitude: Incompleteness is not despair, but liberation." },
    ],
    items: [
      {
        id: 'sp4-q1', kind: 'choice', stem: 'Godel\'s proof works by constructing a statement that:',
        options: [
          { id: 'A', text: 'is too complex for any computer to evaluate' },
          { id: 'B', text: 'asserts its own unprovability within the system' },
          { id: 'C', text: 'contradicts the axioms of arithmetic' },
          { id: 'D', text: 'requires infinite time to verify' },
        ],
        correctIds: ['B'],
        analysis: "The second paragraph, \"a mathematical statement that essentially says: This statement cannot be proved within this system\" — a self-referential unprovable statement.",
        distractors: [
          { optionId: 'A', type: "Unsupported claim", why: "Gödel's theorem does not involve computational complexity." },
          { optionId: 'C', type: "Concept substitution", why: "It is not a contradiction with arithmetic axioms, but rather that the system cannot prove its own consistency." },
        ],
        vocabNotes: ["self-reference n. self-reference", "inconsistent adj. inconsistent"],
        score: 2,
      },
      {
        id: 'sp4-q2', kind: 'choice', stem: 'According to the passage, Turing\'s contribution was to show that:',
        options: [
          { id: 'A', text: 'Godel\'s theorem was mathematically flawed' },
          { id: 'B', text: 'some computational problems are inherently unsolvable by any algorithm' },
          { id: 'C', text: 'computers can eventually prove all mathematical truths' },
          { id: 'D', text: 'formal systems are superior to informal reasoning' },
        ],
        correctIds: ['B'],
        analysis: "The third paragraph, \"Turing later showed a computational analogue: there are problems that no algorithm can solve\" — Turing transformed incompleteness into computational unsolvability.",
        distractors: [
          { optionId: 'C', type: "Concept substitution", why: "The article says precisely the opposite: some problems can never be solved by algorithms." },
        ],
        vocabNotes: ["analogue n. analogue", "algorithm n. algorithm"],
        score: 2,
      },
      {
        id: 'sp4-q3', kind: 'choice', stem: 'The author compares Godel\'s theorem to Borges\' map to illustrate:',
        options: [
          { id: 'A', text: 'the impracticality of large-scale projects' },
          { id: 'B', text: 'that any system of representation must leave some truths uncharted' },
          { id: 'C', text: 'that mathematics is more reliable than cartography' },
          { id: 'D', text: 'the need for better formal systems' },
        ],
        correctIds: ['B'],
        analysis: "The last paragraph, \"any mathematical system must leave some truths uncharted\" — just as a map must be smaller than the territory, a mathematical system must necessarily have omissions.",
        distractors: [
          { optionId: 'A', type: "Over-inference", why: "Borges's map analogy is not about \"the impracticality of large projects\", but about \"the inherent limitations of representational systems\"." },
        ],
        vocabNotes: ["liberated v. liberated", "uncharted adj. uncharted, unknown"],
        score: 2,
      },
    
      {
        id: 'sp4-q4', kind: 'choice', stem: 'The author\'s comparison of a formal system to a map suggests that',
        options: [
          { id: 'A', text: 'mathematical systems should be judged only by their usefulness' },
          { id: 'B', text: 'the power and the limits of a formal system come from the same source: what it leaves out' },
          { id: 'C', text: 'maps are more reliable than axioms' },
          { id: 'D', text: 'mathematics will eventually be completed' },
        ],
        correctIds: ['B'],
        analysis: 'The final paragraph says a formal system, like a map, is defined by what it omits; its power comes from compression and its limits from the same source.',
        distractors: [
          { optionId: 'A', type: "Irrelevant option", why: 'Usefulness is not the criterion the passage discusses; it is about completeness and provability.' },
          { optionId: 'D', type: "Opposite meaning", why: 'The essay concludes that mathematics can never be finished.' },
        ],
        vocabNotes: ['axiom n. a statement accepted without proof as a starting point', 'provability n. the property of being derivable within a system'],
        score: 2,
      },
      {
        id: 'sp4-q5', kind: 'choice', stem: 'In the final paragraph, \'Godel\'s wilderness\' refers to',
        options: [
          { id: 'A', text: 'statements that are true but lie beyond the reach of any given axiom system' },
          { id: 'B', text: 'mistakes made by careless mathematicians' },
          { id: 'C', text: 'areas of mathematics that have no practical application' },
          { id: 'D', text: 'the inconsistency of arithmetic' },
        ],
        correctIds: ['A'],
        analysis: 'The sentence after the metaphor defines it: the wilderness contains statements that are true, meaningful, and permanently beyond the reach of any given set of axioms.',
        distractors: [
          { optionId: 'B', type: "Concept substitution", why: 'The wilderness is not error; it is truth that a system cannot capture.' },
          { optionId: 'D', type: "Opposite meaning", why: 'Godel\'s theorem assumes consistency and shows incompleteness, not inconsistency.' },
        ],
        vocabNotes: ['wilderness n. an unmapped region, here used metaphorically', 'incompleteness n. the property of a system that cannot prove all its truths'],
        score: 2,
      },
    ],
    tips: ["Understanding self-reference is the key mechanism of the whole text.", "Note the extension of the argument from Gödel to Turing: from mathematics to computation."],
    vocabNotes: ["incompleteness n. incompleteness", "axiom n. axiom", "self-reference n. self-reference", "algorithm n. algorithm", "uncharted adj. unknown"],
  },

  // ════════════════════════════════════════════════════════
  // 5. Kuhn: the structure of scientific revolutions
  // ════════════════════════════════════════════════════════
  {
    id: 'sp-5',
    type: 'reading',
    source: 'builtin',
    sourceLabel: 'The New Yorker',
    title: 'The Paradigm Shift: How Science Really Progresses',
    suggestedMinutes: 5,
    passage: `The popular image of science is one of steady accumulation: each generation adding new facts to an ever-growing pile of knowledge. Thomas Kuhn destroyed this comforting picture in 1962 with "The Structure of Scientific Revolutions," arguing that science does not progress by accumulation but by revolution — by what he called "paradigm shifts." Kuhn was a physicist turned historian. He arrived at the idea by reading Aristotle's physics and realising that it was not simply bad Newtonian physics but a different, coherent way of seeing motion. That shock, the recognition that past science is not error but another world, became the seed of the book, which has sold over a million copies and is cited in almost every discipline.

A paradigm, in Kuhn's sense, is not merely a theory but an entire worldview: a set of assumptions, methods, standards, and exemplary problems that define what counts as legitimate science. Normal science — the everyday work of most scientists — operates within an existing paradigm, solving puzzles that the paradigm defines. Anomalies — observations that don't fit — are typically ignored, explained away, or attributed to experimental error. Normal science is conservative by design. It assumes the paradigm is right and spends its energy on puzzles the paradigm has already defined: measuring constants, extending theories to new cases, refining instruments. This work is not uncreative; it is the ordinary labour that makes a tradition productive. Kuhn compared it to solving a jigsaw puzzle: the picture is already on the box, and the skill lies in fitting the pieces.

But anomalies accumulate. When they become too numerous and too significant to ignore, the paradigm enters a crisis. Competing theories emerge. Young scientists, less invested in the old paradigm, defect to the new. Eventually, a new paradigm replaces the old — not because it has been "proved" correct, but because it explains the anomalies and attracts a critical mass of adherents. Copernicus replaced Ptolemy. Einstein replaced Newton. Each shift changed not just what scientists believed but what questions they considered worth asking. The Copernican revolution took more than a century to complete, and the Newtonian one was not settled by a single experiment. Kuhn noted that textbooks rewrite the past after each shift, presenting the victor's account as continuous progress. The losing tradition is forgotten, and its questions, often profound, vanish with it. That erasure is why revolutions look inevitable in hindsight.

The philosopher Karl Popper objected that Kuhn's account made science seem irrational — a matter of fashion and sociology rather than logic and evidence. Kuhn responded that science is a human activity, and human activities cannot be understood by abstracting away the humans. Paradigm shifts are not arbitrary, but they are not purely logical either. They involve judgment, persuasion, and the willingness to see the world differently. Popper's objection was sharp and never fully answered: if a paradigm cannot be refuted by evidence, how is science different from ideology? Kuhn's reply was that paradigms are refuted, but only after a crisis, and only by a rival that inherits the anomalies. Lakatos tried to split the difference with the idea of a research programme that has a protected core and a belt of adjustable hypotheses, and the debate has never quite closed.

What makes Kuhn's insight enduring is its universality. Paradigm shifts occur not only in physics and biology but in economics, psychology, and even everyday reasoning. We all operate within paradigms — frameworks so familiar that we forget they are frameworks at all. Kuhn's book also changed how scientists talk about their own disagreements. The vocabulary of paradigms and anomalies is now used far beyond physics, sometimes too loosely. But the underlying observation is hard to escape: we see the world through frameworks we did not choose, and we notice them mainly when they break.`,
    passageAnnotations: [
      { id: 'sp5-a1', type: 'claim', text: 'science does not progress by accumulation but by revolution', note: "Core argument: Science is not gradual accumulation but revolutionary paradigm shifts." },
      { id: 'sp5-a2', type: 'evidence', text: 'Copernicus replaced Ptolemy. Einstein replaced Newton', note: "Historical evidence: Examples of scientific revolutions." },
      { id: 'sp5-a3', type: 'keyword', text: 'paradigm shift', note: "Key concept: Paradigm shift." },
      { id: 'sp5-a4', type: 'attitude', text: 'We all operate within paradigms — frameworks so familiar that we forget they are frameworks at all', note: "Author's attitude: Paradigms are everywhere, but we often fail to notice them." },
    ],
    items: [
      {
        id: 'sp5-q1', kind: 'choice', stem: 'According to Kuhn, "normal science" is characterised by:',
        options: [
          { id: 'A', text: 'the pursuit of revolutionary discoveries' },
          { id: 'B', text: 'solving puzzles defined by the existing paradigm' },
          { id: 'C', text: 'the constant testing of fundamental assumptions' },
          { id: 'D', text: 'the rejection of all previous theories' },
        ],
        correctIds: ['B'],
        analysis: "The second paragraph, \"Normal science...operates within an existing paradigm, solving puzzles that the paradigm defines\", directly corresponds to B.",
        distractors: [
          { optionId: 'A', type: "Concept substitution", why: "Revolutionary discoveries are a feature of paradigm shifts, not of normal science." },
        ],
        vocabNotes: ["paradigm n. paradigm", "anomaly n. anomaly"],
        score: 2,
      },
      {
        id: 'sp5-q2', kind: 'choice', stem: 'Popper objected to Kuhn\'s theory because:',
        options: [
          { id: 'A', text: 'it ignored the role of experiments in science' },
          { id: 'B', text: 'it made science seem driven by sociology rather than logic' },
          { id: 'C', text: 'it claimed that all paradigms are equally valid' },
          { id: 'D', text: 'it rejected the concept of scientific progress' },
        ],
        correctIds: ['B'],
        analysis: "The fourth paragraph, Popper \"objected that Kuhn's account made science seem irrational — a matter of fashion and sociology rather than logic and evidence\", directly corresponds to B.",
        distractors: [
          { optionId: 'C', type: "Over-inference", why: "Kuhn never claimed that all paradigms are equally valid." },
        ],
        vocabNotes: ["irrational adj. irrational", "adherent n. adherent, follower"],
        score: 2,
      },
      {
        id: 'sp5-q3', kind: 'choice', stem: 'The author suggests that Kuhn\'s insight is universal because:',
        options: [
          { id: 'A', text: 'it applies to all branches of natural science' },
          { id: 'B', text: 'it has been confirmed by experiments in psychology' },
          { id: 'C', text: 'paradigm-shaped thinking extends beyond science to everyday life' },
          { id: 'D', text: 'it explains why science always progresses' },
        ],
        correctIds: ['C'],
        analysis: "The last paragraph, \"Paradigm shifts occur not only in physics and biology but in economics, psychology, and even everyday reasoning\" — paradigms exist in everyday thinking.",
        distractors: [
          { optionId: 'D', type: "Concept substitution", why: "Kuhn's view is precisely that science does not always \"progress\", but rather undergoes paradigm shifts." },
        ],
        vocabNotes: ["defect v. defect, switch allegiance", "critical mass critical mass"],
        score: 2,
      },
    
      {
        id: 'sp5-q4', kind: 'choice', stem: 'Kuhn\'s comparison of normal science to solving a jigsaw puzzle implies that',
        options: [
          { id: 'A', text: 'normal science is uncreative and therefore worthless' },
          { id: 'B', text: 'normal science is productive precisely because its framework is already given' },
          { id: 'C', text: 'scientists never question the picture on the box' },
          { id: 'D', text: 'puzzles are solved by trial and error alone' },
        ],
        correctIds: ['B'],
        analysis: 'The passage says the picture is already on the box and the skill lies in fitting the pieces: the shared framework is what makes the work possible, not what makes it trivial.',
        distractors: [
          { optionId: 'A', type: "Degree error", why: 'The passage explicitly denies that this work is uncreative.' },
          { optionId: 'C', type: "Over-inference", why: 'Kuhn\'s account is about when the framework is questioned, not that it never is.' },
        ],
        vocabNotes: ['puzzle-solving n. work within an accepted framework', 'framework n. the assumptions that define a problem'],
        score: 2,
      },
      {
        id: 'sp5-q5', kind: 'choice', stem: 'In the passage, \'anomalies\' are best described as',
        options: [
          { id: 'A', text: 'observations that resist explanation within the current paradigm' },
          { id: 'B', text: 'experiments that were poorly designed' },
          { id: 'C', text: 'theories competing with the dominant one' },
          { id: 'D', text: 'errors introduced by textbooks' },
        ],
        correctIds: ['A'],
        analysis: 'The passage defines them as observations that do not fit and are typically ignored, explained away, or blamed on error until they accumulate.',
        distractors: [
          { optionId: 'B', type: "Concept substitution", why: 'An anomaly is a genuine mismatch, not necessarily a methodological mistake.' },
          { optionId: 'C', type: "Partially true", why: 'Rival theories emerge after the crisis, but they are not what the word denotes.' },
        ],
        vocabNotes: ['anomaly n. something that deviates from the expected pattern', 'paradigm n. the framework of assumptions within which science is done'],
        score: 2,
      },
    ],
    tips: ["Note the structure of the philosophical debate between Kuhn and Popper.", "Understand that \"paradigm\" is not just a theory, but an entire worldview."],
    vocabNotes: ["paradigm n. paradigm", "anomaly n. anomaly", "revolution n. revolution", "adherent n. follower", "arbitrary adj. arbitrary"],
  },

  // ════════════════════════════════════════════════════════
  // 6. Heisenberg: observation changes the observed
  // ════════════════════════════════════════════════════════
  {
    id: 'sp-6',
    type: 'reading',
    source: 'builtin',
    sourceLabel: 'Nature',
    title: 'Heisenberg\'s Uncertainty: Seeing Changes What You See',
    suggestedMinutes: 5,
    passage: `In 1927, Werner Heisenberg, a 26-year-old German physicist, formulated a principle that shattered the classical dream of perfect knowledge. The uncertainty principle states that there is a fundamental limit to how precisely you can simultaneously know a particle's position and its momentum. The more accurately you measure one, the less accurately you can know the other. This is not a limitation of instruments — it is a feature of reality. The principle is a statement about pairs of quantities, not about clumsy instruments. Position and momentum are conjugate variables; so are energy and time, and the components of a particle's spin along different axes. The product of their uncertainties has a lower bound set by Planck's constant, a number so small that the fuzziness is invisible for a falling apple and decisive for an electron.

The reason is startlingly simple. To observe an electron, you must bounce something off it — typically a photon of light. But photons carry energy, and hitting a tiny electron with a photon is like trying to locate a billiard ball by shooting another billiard ball at it in the dark. The collision tells you where the ball was, but it also knocks it to a new position. You cannot observe without disturbing. Heisenberg first illustrated the limit with a thought experiment: a gamma-ray microscope. To see an electron, you need light of a wavelength comparable to its size, and such light carries enough momentum to alter the electron's motion. Later physicists preferred a different formulation, in which the uncertainty is not caused by the measurement but is a property of the quantum state itself.

This principle has been misinterpreted more than perhaps any other in physics. It does not say that "we cannot know everything" — as if the universe keeps secrets from us. It says that certain pairs of properties do not simultaneously possess precise values. The electron does not "have" an exact position and an exact momentum that we merely fail to detect. The properties themselves are indeterminate until measured. The distinction matters. In classical physics, a particle has a definite position and momentum whether or not anyone looks, and ignorance is merely epistemic. In quantum mechanics, the state is described by a wave function that yields probabilities, and a measurement produces one outcome rather than revealing a pre-existing one. Einstein never accepted this, and his objections, including the famous 1935 paper with Podolsky and Rosen, forced physicists to sharpen their arguments.

The philosophical consequences are profound. Classical science assumed that the universe is a clockwork mechanism: if you know the position and velocity of every particle, you can predict the future with certainty. Heisenberg showed that this Laplacean determinism is not merely impractical but logically impossible. Uncertainty is woven into the fabric of reality, not into our ignorance of it. The debate was transformed by Bell's theorem in 1964, which showed that no theory of local hidden variables could reproduce the predictions of quantum mechanics. Experiments from the 1970s onward, and the loophole-free tests of 2015, confirmed the predictions and ruled out the classical alternatives. The world is either non-local or indeterministic, or both, and no clockwork account survives.

Yet physicists have learned to work with uncertainty rather than against it. Quantum mechanics, built on the uncertainty principle, is the most precisely tested theory in the history of science. The universe, it seems, is not a clock but a casino — and the house always wins. The casino metaphor has a serious point. Probability in quantum mechanics is not a bookkeeping device for our ignorance; it is, as far as experiment can tell, fundamental. Yet the statistics are extraordinarily reliable, and the theory has passed every test devised for it. Laplace imagined a demon who could compute the future from the present; quantum mechanics says no such demon could exist.`,
    passageAnnotations: [
      { id: 'sp6-a1', type: 'claim', text: 'This is not a limitation of instruments — it is a feature of reality', note: "Core argument: Uncertainty is a feature of reality, not a limitation of observation." },
      { id: 'sp6-a2', type: 'evidence', text: 'To observe an electron, you must bounce something off it', note: "Physical explanation: Observation necessarily disturbs the observed object." },
      { id: 'sp6-a3', type: 'keyword', text: 'Laplacean determinism', note: "Key concept: Laplacean determinism — the classical physical ideal of determinism." },
      { id: 'sp6-a4', type: 'attitude', text: "The universe, it seems, is not a clock but a casino", note: "Author's attitude: The universe is not a clock but a casino." },
    ],
    items: [
      {
        id: 'sp6-q1', kind: 'choice', stem: 'The billiard ball analogy is used to explain:',
        options: [
          { id: 'A', text: 'why electrons behave like waves' },
          { id: 'B', text: 'why observation inevitably disturbs the observed object' },
          { id: 'C', text: 'why classical physics is more intuitive than quantum mechanics' },
          { id: 'D', text: 'why photons have mass' },
        ],
        correctIds: ['B'],
        analysis: "The second paragraph uses the billiard ball analogy to explain \"The collision tells you where the ball was, but it also knocks it to a new position\" — observation necessarily disturbs the observed object.",
        distractors: [
          { optionId: 'A', type: "Unsupported claim", why: "The article does not discuss wave-particle duality." },
          { optionId: 'C', type: "Over-inference", why: "The analogy is meant to explain the uncertainty principle, not to compare physical theories." },
        ],
        vocabNotes: ["momentum n. momentum", "photon n. photon"],
        score: 2,
      },
      {
        id: 'sp6-q2', kind: 'choice', stem: 'According to the passage, the common misinterpretation of the uncertainty principle is that:',
        options: [
          { id: 'A', text: 'it applies only to subatomic particles' },
          { id: 'B', text: 'it is a statement about our knowledge, not about reality itself' },
          { id: 'C', text: 'it was disproven by later experiments' },
          { id: 'D', text: 'it only affects the position measurement' },
        ],
        correctIds: ['B'],
        analysis: "The third paragraph, \"It does not say that we cannot know everything...It says that certain pairs of properties do not simultaneously possess precise values\" — uncertainty is about reality itself, not about the limits of our knowledge.",
        distractors: [
          { optionId: 'A', type: "Concept substitution", why: "The article does not say it is limited to subatomic particles." },
        ],
        vocabNotes: ["indeterminate adj. indeterminate", "Laplacean determinism Laplacean determinism"],
        score: 2,
      },
      {
        id: 'sp6-q3', kind: 'choice', stem: 'The metaphor "the universe is not a clock but a casino" implies that:',
        options: [
          { id: 'A', text: 'quantum mechanics is based on gambling' },
          { id: 'B', text: 'scientific predictions are always wrong' },
          { id: 'C', text: 'fundamental randomness is built into the structure of reality' },
          { id: 'D', text: 'physicists should abandon the pursuit of knowledge' },
        ],
        correctIds: ['C'],
        analysis: "The clock metaphor implies determinism (precise predictability), while the casino metaphor implies intrinsic randomness. The last paragraph, \"Uncertainty is woven into the fabric of reality\", corresponds to C.",
        distractors: [
          { optionId: 'A', type: "Surface reading", why: "Casino is a metaphor; it does not mean physics is based on gambling." },
        ],
        vocabNotes: ["clockwork mechanism clockwork mechanism", "casino n. casino"],
        score: 2,
      },
    
      {
        id: 'sp6-q4', kind: 'choice', stem: 'The author mentions Bell\'s theorem primarily to show that',
        options: [
          { id: 'A', text: 'Einstein\'s objections were vindicated by experiment' },
          { id: 'B', text: 'the classical alternatives to quantum mechanics have been experimentally excluded' },
          { id: 'C', text: 'quantum mechanics is merely a provisional theory' },
          { id: 'D', text: 'hidden variables provide the best explanation of the data' },
        ],
        correctIds: ['B'],
        analysis: 'The paragraph says Bell showed that no theory of local hidden variables could reproduce the predictions, and that later experiments ruled out the classical alternatives.',
        distractors: [
          { optionId: 'A', type: "Opposite meaning", why: 'The experiments went against the classical picture Einstein hoped for.' },
          { optionId: 'D', type: "Opposite meaning", why: 'Local hidden variables are precisely what Bell\'s theorem excludes.' },
        ],
        vocabNotes: ['hidden variable n. an unobserved property supposed to determine measurement outcomes', 'local adj. not requiring faster-than-light influence'],
        score: 2,
      },
      {
        id: 'sp6-q5', kind: 'choice', stem: 'The word \'epistemic\' in the third paragraph is used to describe',
        options: [
          { id: 'A', text: 'a limitation that comes from what we can know rather than from reality itself' },
          { id: 'B', text: 'a mistake in the design of an experiment' },
          { id: 'C', text: 'a philosophical doctrine about ethics' },
          { id: 'D', text: 'a property of every quantum state' },
        ],
        correctIds: ['A'],
        analysis: 'The sentence contrasts epistemic ignorance with a real indeterminacy in the world: in classical physics the particle has both values whether or not anyone looks.',
        distractors: [
          { optionId: 'B', type: "Concept substitution", why: 'The contrast is between kinds of limitation, not between good and bad experiments.' },
          { optionId: 'D', type: "Over-specific claim", why: 'The word describes our knowledge, not a feature of the state itself.' },
        ],
        vocabNotes: ['epistemic adj. relating to knowledge or its limits', 'indeterminate adj. not having a definite value before measurement'],
        score: 2,
      },
    ],
    tips: ["Understand the physical meaning of the billiard ball analogy: the disturbance caused by the act of observation itself.", "Note the author's argumentative method of correcting common misunderstandings."],
    vocabNotes: ["uncertainty n. uncertainty", "momentum n. momentum", "photon n. photon", "determinism n. determinism", "indeterminate adj. indeterminate"],
  },

  // ════════════════════════════════════════════════════════
  // 7. Turing: can machines think?
  // ════════════════════════════════════════════════════════
  {
    id: 'sp-7',
    type: 'reading',
    source: 'builtin',
    sourceLabel: 'MIT Technology Review',
    title: 'Can Machines Think? Turing\'s Imitation Game',
    suggestedMinutes: 5,
    passage: `In 1950, Alan Turing published a paper in the journal Mind that asked, with deceptive simplicity: "Can machines think?" Rather than grappling with the philosophical quicksand of defining "thinking," Turing proposed a practical test. Place a human and a machine in separate rooms, and let an interrogator communicate with both via text. If the interrogator cannot reliably distinguish the machine from the human, the machine can be said to think. The paper was titled 'Computing Machinery and Intelligence', and it began by proposing to replace the question of whether machines can think with another question that could actually be answered. Turing was not naive about the substitution; he argued that the original question was too meaningless to deserve discussion, and that a behavioural test was the only one we could administer.

This "imitation game" — now called the Turing Test — has been both enormously influential and deeply controversial. Critics argue that it conflates imitation with understanding. John Searle's famous "Chinese Room" thought experiment imagines a person who follows rules to manipulate Chinese symbols without understanding Chinese. The room produces perfect Chinese responses, but no comprehension exists inside. Searle argues that computers, however sophisticated, are merely symbol-manipulators — rooms without understanding. Searle's Chinese Room appeared in 1980, and it remains the most cited reply. Its force comes from the intuition that syntax is not semantics: rules for manipulating symbols do not, by themselves, produce understanding of what the symbols mean. Defenders of the test reply that the room as a whole might understand, or that understanding is not a single thing that a system either has or lacks.

Turing anticipated most objections. He addressed the "argument from consciousness" (machines cannot feel), the "mathematical objection" (Godel's theorem limits machines), and the "Lady Lovelace objection" (machines can only do what they are programmed to do). To each, he offered a rebuttal. To the consciousness objection, he asked: how do you know that other humans are conscious? You infer it from their behaviour — the same standard should apply to machines. The objections Turing listed still organise the debate. The theological objection says thinking requires a soul; the heads-in-the-sand objection says the conclusion is too disturbing to accept; the mathematical objection argues that Godel's theorem limits any machine; the consciousness objection says machines cannot feel; the Lady Lovelace objection says machines originate nothing. Turing answered each with wit and, in the case of Godel, with a subtle argument about the difference between a machine and a description of a machine.

What makes Turing's paper remarkable is not its answer but its framing. By replacing the metaphysical question "what is thinking?" with the operational question "how would we recognise it?", Turing shifted the discussion from philosophy to engineering. Seventy-five years later, large language models can produce text indistinguishable from human writing. The Turing Test, once a philosophical thought experiment, has become an engineering benchmark — and the line between imitation and understanding has never been blurrier. Large language models have made the test practical in a way Turing could not have anticipated. They pass casual versions of it, fail adversarial ones, and produce text that is often fluent and sometimes true. The interesting result is not a verdict but a change in the question: we now ask not whether the machine thinks but what kind of thinking a system without a body, a history or a stake in the world can do.

The deepest question Turing raised may be this: if a machine's behaviour is indistinguishable from thinking, does it matter whether it "really" thinks? Turing's own answer was characteristically modest. He predicted that by the end of the century, a machine would fool an average interrogator for five minutes, and that the question would then be discussed without the mystification it once attracted. He was roughly right about the timetable and wrong about the mystification.`,
    passageAnnotations: [
      { id: 'sp7-a1', type: 'claim', text: "By replacing the metaphysical question \"what is thinking?\" with the operational question \"how would we recognise it?\", Turing shifted the discussion from philosophy to engineering.", note: "Core argument: Turing transformed a metaphysical question into an engineering problem." },
      { id: 'sp7-a2', type: 'evidence', text: 'John Searle\'s famous "Chinese Room" thought experiment', note: "Counter-evidence: Searle's Chinese Room argument" },
      { id: 'sp7-a3', type: 'keyword', text: 'imitation game', note: "Key concept: imitation game — the original name of the Turing Test" },
      { id: 'sp7-a4', type: 'attitude', text: 'the line between imitation and understanding has never been blurrier', note: "Author's attitude: the boundary between imitation and understanding has never been so blurred" },
    ],
    items: [
      {
        id: 'sp7-q1', kind: 'choice', stem: 'Turing\'s practical approach to the question "Can machines think?" was to:',
        options: [
          { id: 'A', text: 'define thinking precisely and test for it' },
          { id: 'B', text: 'replace the question with a behavioural test' },
          { id: 'C', text: 'prove that machines can think mathematically' },
          { id: 'D', text: 'build a conscious machine' },
        ],
        correctIds: ['B'],
        analysis: "Paragraph 1 \"Rather than grappling with...defining thinking, Turing proposed a practical test\" — replacing the definitional problem with a behavioral test.",
        distractors: [
          { optionId: 'A', type: "Concept substitution", why: "Turing precisely avoided the problem of defining thinking exactly" },
        ],
        vocabNotes: ["interrogator n. questioner, one who asks questions", "imitation n. imitation"],
        score: 2,
      },
      {
        id: 'sp7-q2', kind: 'choice', stem: 'Searle\'s Chinese Room argument claims that:',
        options: [
          { id: 'A', text: 'machines can learn Chinese faster than humans' },
          { id: 'B', text: 'producing correct outputs does not necessarily imply understanding' },
          { id: 'C', text: 'the Turing Test is too easy for machines to pass' },
          { id: 'D', text: 'Chinese is too complex for machines to process' },
        ],
        correctIds: ['B'],
        analysis: "Paragraph 2 \"The room produces perfect Chinese responses, but no comprehension exists inside\" — correct output does not equal understanding.",
        distractors: [
          { optionId: 'C', type: "Unsupported claim", why: "Searle is discussing the problem of understanding, not the difficulty of the test" },
        ],
        vocabNotes: ["conflation n. the act of confusing two things", "comprehension n. understanding"],
        score: 2,
      },
      {
        id: 'sp7-q3', kind: 'choice', stem: 'The deepest question Turing raised, according to the author, is:',
        options: [
          { id: 'A', text: 'how to build a conscious machine' },
          { id: 'B', text: 'whether machines can ever be smarter than humans' },
          { id: 'C', text: 'whether behavioural indistinguishability from thinking constitutes thinking' },
          { id: 'D', text: 'why humans are superior to machines' },
        ],
        correctIds: ['C'],
        analysis: "Final paragraph \"if a machine's behaviour is indistinguishable from thinking, does it matter whether it really thinks?\" — whether behavioral equivalence equals thinking.",
        distractors: [
          { optionId: 'A', type: "Over-inference", why: "Turing's question is not \"how to build a conscious machine\" but \"whether behavior is sufficient to define thinking\"" },
        ],
        vocabNotes: ["indistinguishable adj. impossible to tell apart", "benchmark n. a standard for comparison"],
        score: 2,
      },
    
      {
        id: 'sp7-q4', kind: 'choice', stem: 'Turing\'s replacement of \'Can machines think?\' with the imitation game suggests that he',
        options: [
          { id: 'A', text: 'regarded thinking as a meaningless topic' },
          { id: 'B', text: 'thought a behavioural criterion was the only workable one' },
          { id: 'C', text: 'was confident that machines would soon think' },
          { id: 'D', text: 'rejected the possibility of machine intelligence' },
        ],
        correctIds: ['B'],
        analysis: 'The passage reports that Turing called the original question too meaningless to deserve discussion and that a behavioural test was the only one we could administer.',
        distractors: [
          { optionId: 'A', type: "Degree error", why: 'He called the question meaningless as posed, not the topic itself.' },
          { optionId: 'D', type: "Opposite meaning", why: 'The whole paper is an argument for taking machine intelligence seriously.' },
        ],
        vocabNotes: ['imitation game n. Turing\'s test of machine intelligence', 'behavioural criterion n. a standard based on observable output'],
        score: 2,
      },
      {
        id: 'sp7-q5', kind: 'choice', stem: 'The \'Lady Lovelace objection\' is the claim that machines',
        options: [
          { id: 'A', text: 'cannot originate anything' },
          { id: 'B', text: 'cannot feel pain' },
          { id: 'C', text: 'are limited by Godel\'s theorem' },
          { id: 'D', text: 'cannot process natural language' },
        ],
        correctIds: ['A'],
        analysis: 'The passage lists the objections and identifies this one as the claim that machines can only do what they are programmed to do, that is, that they originate nothing.',
        distractors: [
          { optionId: 'B', type: "Misattribution", why: 'That is the consciousness objection, listed separately.' },
          { optionId: 'C', type: "Misattribution", why: 'That is the mathematical objection, also listed separately.' },
        ],
        vocabNotes: ['originate v. to produce something new', 'objection n. a reason offered against a claim'],
        score: 2,
      },
    ],
    tips: ["Understand the structure of the philosophical debate between Turing and Searle", "Note the author's evaluation of the Turing Test: from philosophical thought experiment to engineering benchmark"],
    vocabNotes: ["imitation n. imitation", "comprehension n. understanding", "metaphysical adj. relating to metaphysics", "operational adj. relating to operation", "indistinguishable adj. impossible to tell apart"],
  },

  // ════════════════════════════════════════════════════════
  // 8. Bateson: information is difference
  // ════════════════════════════════════════════════════════
  {
    id: 'sp-8',
    type: 'reading',
    source: 'builtin',
    sourceLabel: 'Aeon',
    title: 'Gregory Bateson: Information as a Difference That Makes a Difference',
    suggestedMinutes: 5,
    passage: `Gregory Bateson was an anthropologist, a cybernetician, a psychiatrist, and — by his own admission — a man who thought in patterns. His most famous contribution to intellectual history is a single sentence: "Information is a difference that makes a difference." Bateson spent his life crossing boundaries: fieldwork among the Iatmul of New Guinea, studies of communication in dolphins, and a theory of schizophrenia developed with his colleagues at the Palo Alto group. He distrusted specialisation, and his writing is aphoristic, digressive and often brilliant. The sentence about difference appears throughout 'Steps to an Ecology of Mind' (1972), the collection that made his influence explicit.

This deceptively simple definition resolves a problem that plagued Shannon's information theory. Shannon defined information as the reduction of uncertainty — a statistical measure of how much a message narrows the range of possible states. But this definition treats all messages equally: a random noise pattern and Shakespeare's sonnets carry the same amount of Shannon information if they are equally unpredictable. Bateson's formulation adds a crucial qualification: information must make a difference — it must change the behaviour of the receiving system. Shannon's theory deliberately excluded meaning: it measured the capacity of a channel, not the value of a message. Bateson needed the excluded part. For him, a difference became information only when it was registered by a system that could act on it, whether a mind, an organism or a machine with a purpose. The same pattern of light is noise to a stone and a signal to a beetle.

A thermostat, Bateson would say, receives information because a temperature difference causes it to switch the furnace on or off. The difference in temperature makes a difference in behaviour. A rock rolling down a hill receives no information from the wind, because the wind does not alter the rock's subsequent behaviour in any systematic way. Information, in this view, is not a substance or a quantity but a relationship — between a signal and a system capable of responding to it. The thermostat example shows why the definition is relational rather than physical. The temperature difference is a fact about the room; the fact becomes information only because the thermostat is built to respond to it. Bateson generalised the point: minds are not located inside skulls but in the circuits that connect organism and environment. He called this the ecology of mind.

This insight has profound implications for biology. An organism does not "receive" information from its environment the way a bucket receives water. Rather, the organism's nervous system is structured to detect certain differences — wavelengths of light, gradients of pressure, chemical concentrations — and to respond differentially. The frog's eye does not see the world; it sees moving dots. The bat's ear does not hear the world; it hears echoes. The frog's eye was Bateson's favourite illustration, borrowed from the neurophysiologists Lettvin, Maturana, McCulloch and Pitts, who showed in 1959 that the frog's retina responds to specific features, moving edges and dimming light, rather than to images. The frog does not see a fly; it sees a small moving object, which is all its behaviour requires. Perception is a filter tuned to action.

Bateson's definition also illuminates the problem of meaning in artificial intelligence. A large language model processes text — differences in token sequences — but does the output make a difference to the model itself? If the model's behaviour is determined entirely by its weights and the input, with no capacity for genuine response, then perhaps it processes information without ever encountering meaning. The question for artificial systems is whether the filter has anything behind it. A model trained on text learns statistical regularities that correlate with meaning, but Bateson's criterion asks whether the differences it detects make a difference to the system itself, and whether anything is at stake. That is a harder test than fluency, and it is not clear that any current system passes it.`,
    passageAnnotations: [
      { id: 'sp8-a1', type: 'claim', text: 'Information is a difference that makes a difference', note: "Bateson's classic definition of information" },
      { id: 'sp8-a2', type: 'evidence', text: 'a random noise pattern and Shakespeare\'s sonnets carry the same amount of Shannon information', note: "Limitation of Shannon's information theory: it does not distinguish meaningful from meaningless information" },
      { id: 'sp8-a3', type: 'keyword', text: 'a difference that makes a difference', note: "Bateson's core concept" },
      { id: 'sp8-a4', type: 'attitude', text: 'perhaps it processes information without ever encountering meaning', note: "Author's attitude: maintaining openness to the question of meaning in AI" },
    ],
    items: [
      {
        id: 'sp8-q1', kind: 'choice', stem: 'Bateson\'s definition of information differs from Shannon\'s in that it:',
        options: [
          { id: 'A', text: 'is more mathematically precise' },
          { id: 'B', text: 'requires that the information causes a change in the receiving system' },
          { id: 'C', text: 'applies only to biological organisms' },
          { id: 'D', text: 'rejects the concept of uncertainty entirely' },
        ],
        correctIds: ['B'],
        analysis: "Paragraph 2 \"Bateson's formulation adds a crucial qualification: information must make a difference — it must change the behaviour of the receiving system\" directly corresponds to B.",
        distractors: [
          { optionId: 'A', type: "Concept substitution", why: "Bateson's definition is less mathematically precise than Shannon's, but more conceptual" },
          { optionId: 'C', type: "Over-inference", why: "Bateson uses a thermostat as an example to show that information is not limited to living organisms" },
        ],
        vocabNotes: ["formulation n. expression, the act of formulating", "qualification n. a limiting condition"],
        score: 2,
      },
      {
        id: 'sp8-q2', kind: 'choice', stem: 'The frog\'s eye example illustrates that:',
        options: [
          { id: 'A', text: 'frogs have superior vision compared to humans' },
          { id: 'B', text: 'organisms detect only specific differences relevant to their survival' },
          { id: 'C', text: 'Shannon information is insufficient for understanding perception' },
          { id: 'D', text: 'all animals perceive the same reality' },
        ],
        correctIds: ['B'],
        analysis: "Paragraph 4 \"the organism's nervous system is structured to detect certain differences\" — a frog's eye only sees moving dots, showing that organisms only detect differences relevant to their survival.",
        distractors: [
          { optionId: 'D', type: "Concept substitution", why: "The article emphasizes that different species perceive different worlds, not the same reality" },
        ],
        vocabNotes: ["differentially adv. in a differential manner", "gradient n. a gradient"],
        score: 2,
      },
      {
        id: 'sp8-q3', kind: 'choice', stem: 'The passage suggests that the key question about AI and meaning is:',
        options: [
          { id: 'A', text: 'whether AI can process more information than humans' },
          { id: 'B', text: 'whether AI output constitutes genuine information or mere pattern matching' },
          { id: 'C', text: 'whether AI will eventually surpass human intelligence' },
          { id: 'D', text: 'whether AI can be creative' },
        ],
        correctIds: ['B'],
        analysis: "Final paragraph \"does the output make a difference to the model itself?\" — whether AI truly \"receives\" information or merely pattern-matches.",
        distractors: [
          { optionId: 'A', type: "Over-inference", why: "The amount of information processed is not Bateson's concern" },
        ],
        vocabNotes: ["token n. token (AI term)", "capacity n. ability"],
        score: 2,
      },
    
      {
        id: 'sp8-q4', kind: 'choice', stem: 'Bateson\'s definition implies that a difference in the environment becomes information only when',
        options: [
          { id: 'A', text: 'it is measured by a precision instrument' },
          { id: 'B', text: 'some system is organised to respond to it' },
          { id: 'C', text: 'it is transmitted over a communication channel' },
          { id: 'D', text: 'it is repeated over a period of time' },
        ],
        correctIds: ['B'],
        analysis: 'The thermostat example makes the point relational: the temperature difference is a fact about the room, but it becomes information because the device is built to respond to it.',
        distractors: [
          { optionId: 'C', type: "Misattribution", why: 'Transmission is Shannon\'s concern; Bateson\'s criterion is a response that makes a difference.' },
          { optionId: 'D', type: "Unsupported claim", why: 'Repetition is never required in the passage.' },
        ],
        vocabNotes: ['relational adj. defined by a relation between things rather than by a thing alone', 'differential adj. responding differently to different inputs'],
        score: 2,
      },
      {
        id: 'sp8-q5', kind: 'choice', stem: 'The word \'aphoristic\' in the first paragraph most nearly means',
        options: [
          { id: 'A', text: 'expressed in short, memorable statements' },
          { id: 'B', text: 'based on controlled experiment' },
          { id: 'C', text: 'difficult to translate' },
          { id: 'D', text: 'overly emotional' },
        ],
        correctIds: ['A'],
        analysis: 'The sentence calls his writing aphoristic, digressive and often brilliant, and the passage opens by quoting a single sentence that became famous, which fits the sense of compressed memorable statements.',
        distractors: [
          { optionId: 'B', type: "Irrelevant option", why: 'Bateson was an anthropologist, but the word describes style, not method.' },
          { optionId: 'D', type: "Concept substitution", why: 'Compression is not the same as emotional excess.' },
        ],
        vocabNotes: ['aphorism n. a short statement expressing a general truth', 'digressive adj. departing from the main subject'],
        score: 2,
      },
    ],
    tips: ["Understand the three layers of Bateson's definition: difference → makes a difference to the receiving system → relational", "Note how the frog/bat examples support \"information is relational\""],
    vocabNotes: ["cybernetician n. a scholar of cybernetics", "formulation n. expression", "differential adj. relating to difference", "gradient n. a gradient", "token n. token"],
  },

  // ════════════════════════════════════════════════════════
  // 9. Game theory: the mathematics of strategic dilemmas
  // ════════════════════════════════════════════════════════
  {
    id: 'sp-9',
    type: 'reading',
    source: 'builtin',
    sourceLabel: 'The Economist',
    title: 'Game Theory: The Mathematics of Strategic Dilemmas',
    suggestedMinutes: 5,
    passage: `In 1950, mathematician John Nash proved that every finite game has at least one equilibrium — a set of strategies where no player can improve their outcome by unilaterally changing their own. This "Nash equilibrium" became the cornerstone of game theory, the mathematical study of strategic interaction. Nash's proof was two pages long. It appeared in 1950 in the Proceedings of the National Academy of Sciences, and it generalised an earlier result by von Neumann and Morgenstern, whose 1944 book 'Theory of Games and Economic Behavior' had founded the field. Nash showed that equilibrium did not require zero-sum conflict: it existed in any finite game, cooperative or not.

Game theory begins with a deceptively simple insight: the outcome of your decision depends on what others decide. Unlike physics, where nature follows fixed laws, in a strategic environment your opponent is thinking about you thinking about them. This recursive quality — "I know that you know that I know" — is what makes game theory mathematically distinct and humanly fascinating. The recursion has a formal name: common knowledge. A fact is common knowledge when everyone knows it, everyone knows that everyone knows it, and so on without end. Strategic reasoning depends on this shared structure, which is why coordination is easy in small groups and fragile in large ones, where the chain of knowledge becomes too long to maintain.

The most famous illustration is the Prisoner's Dilemma. Two suspects are interrogated separately. If both stay silent, each gets one year. If one betrays the other, the betrayer goes free and the betrayed gets ten years. If both betray, each gets five years. The rational strategy, paradoxically, is mutual betrayal — even though mutual cooperation would leave both better off. Individual rationality leads to collective disaster. The dilemma was invented at the RAND Corporation in 1950 by Merrill Flood and Melvin Dresher, and named by Albert Tucker, who used the prison story to make the abstract payoff matrix concrete. The game's sting is that each player's individual rationality is impeccable and the collective result is worse for both. Nothing in the logic tells them how to escape.

This pattern pervades modern life. Climate negotiations are a multi-player Prisoner's Dilemma: every nation benefits from others cutting emissions while continuing to pollute itself. Antibiotic resistance arises because each doctor, acting rationally, prescribes antibiotics to individual patients, accelerating resistance for all. Arms races, price wars, and traffic congestion all share this structure. Elinor Ostrom, who won the Nobel in 2009, spent her career showing that communities often do escape. Fisheries, forests and irrigation systems can be governed sustainably when users set their own rules, monitor one another, and punish free riders cheaply. The Prisoner's Dilemma describes a structure, not a fate; institutions can change the payoffs.

Nash won the Nobel Prize in 1994 for his work, but his personal story — marked by schizophrenia, institutionalisation, and eventual recovery — adds a poignant dimension. The man who mathematically formalised rationality spent decades unable to distinguish between reason and delusion. His equilibrium concept, meanwhile, has been applied to everything from evolutionary biology to auction design, proving that the mathematics of strategic interaction is as universal as it is counterintuitive. Nash's equilibrium is not always unique, and not always efficient. Games can have multiple equilibria, and the question of which one people find depends on history, convention and communication, subjects that game theory handles awkwardly. Experimental economics has spent decades documenting how real players deviate from the predictions, and how those deviations are often systematic.`,
    passageAnnotations: [
      { id: 'sp9-a1', type: 'claim', text: "Individual rationality leads to collective disaster", note: "Core argument: individual rationality leads to collective disaster — the paradox of game theory" },
      { id: 'sp9-a2', type: 'evidence', text: 'Climate negotiations are a multi-player Prisoner\'s Dilemma', note: "Real-world evidence: climate negotiations are a multi-party prisoner's dilemma" },
      { id: 'sp9-a3', type: 'keyword', text: 'Nash equilibrium', note: "Key concept: Nash equilibrium" },
      { id: 'sp9-a4', type: 'attitude', text: "The man who mathematically formalised rationality spent decades unable to distinguish between reason and delusion.", note: "Author's attitude: the irony of Nash's personal tragedy and his theory" },
    ],
    items: [
      {
        id: 'sp9-q1', kind: 'choice', stem: 'A Nash equilibrium is defined as:',
        options: [
          { id: 'A', text: 'the strategy that maximises total welfare' },
          { id: 'B', text: 'a set of strategies where no player benefits from unilateral deviation' },
          { id: 'C', text: 'the outcome that both players prefer' },
          { id: 'D', text: 'the strategy that minimises risk' },
        ],
        correctIds: ['B'],
        analysis: "Paragraph 1 \"a set of strategies where no player can improve their outcome by unilaterally changing their own\" directly defines Nash equilibrium.",
        distractors: [
          { optionId: 'A', type: "Concept substitution", why: "Nash equilibrium does not necessarily maximize total welfare (in the prisoner's dilemma, mutual defection is an equilibrium but not optimal)" },
          { optionId: 'C', type: "Concept substitution", why: "In the prisoner's dilemma, neither party prefers the equilibrium outcome" },
        ],
        vocabNotes: ["equilibrium n. equilibrium", "unilaterally adv. on one's own, without others"],
        score: 2,
      },
      {
        id: 'sp9-q2', kind: 'choice', stem: 'The Prisoner\'s Dilemma illustrates that:',
        options: [
          { id: 'A', text: 'cooperation is always the rational choice' },
          { id: 'B', text: 'rational individual choices can lead to suboptimal collective outcomes' },
          { id: 'C', text: 'criminals always betray each other' },
          { id: 'D', text: 'game theory cannot be applied to real-world situations' },
        ],
        correctIds: ['B'],
        analysis: "Paragraph 3 \"Individual rationality leads to collective disaster\" — individually rational choices lead to collectively suboptimal outcomes.",
        distractors: [
          { optionId: 'A', type: "Concept substitution", why: "Cooperation is the better outcome, but not the \"rational\" choice (rationality leads to mutual betrayal)" },
        ],
        vocabNotes: ["betray v. to betray", "paradoxically adv. in a contradictory manner"],
        score: 2,
      },
      {
        id: 'sp9-q3', kind: 'choice', stem: 'The author mentions Nash\'s personal struggle with schizophrenia to:',
        options: [
          { id: 'A', text: 'discredit his mathematical contributions' },
          { id: 'B', text: 'add biographical interest and highlight the irony of his work on rationality' },
          { id: 'C', text: 'suggest that genius requires mental illness' },
          { id: 'D', text: 'argue for better mental health funding' },
        ],
        correctIds: ['B'],
        analysis: "Final paragraph \"The man who mathematically formalised rationality spent decades unable to distinguish reason from delusion\" — the irony of Nash's personal tragedy and his theory.",
        distractors: [
          { optionId: 'A', type: "Unsupported claim", why: "The author explicitly affirms Nash's Nobel Prize-winning contribution" },
        ],
        vocabNotes: ["schizophrenia n. schizophrenia", "poignant adj. evoking a keen sense of sadness"],
        score: 2,
      },
    
      {
        id: 'sp9-q4', kind: 'choice', stem: 'The example of Ostrom\'s work suggests that the Prisoner\'s Dilemma',
        options: [
          { id: 'A', text: 'has been refuted by game theory' },
          { id: 'B', text: 'describes a structure that institutions can alter' },
          { id: 'C', text: 'applies only to fisheries' },
          { id: 'D', text: 'proves that cooperation is irrational' },
        ],
        correctIds: ['B'],
        analysis: 'The passage says communities often escape the dilemma when users set their own rules, monitor one another and punish free riders cheaply, and concludes that the dilemma describes a structure rather than a fate.',
        distractors: [
          { optionId: 'A', type: "Degree error", why: 'The structure remains; what changes is the payoffs, not the theory.' },
          { optionId: 'D', type: "Opposite meaning", why: 'Ostrom\'s point is that cooperation can be rational under the right institutions.' },
        ],
        vocabNotes: ['free rider n. someone who benefits without contributing', 'institution n. a set of rules and practices that structures interaction'],
        score: 2,
      },
      {
        id: 'sp9-q5', kind: 'choice', stem: 'In the passage, \'common knowledge\' means information that',
        options: [
          { id: 'A', text: 'everyone knows, and everyone knows that everyone knows' },
          { id: 'B', text: 'is taught in schools' },
          { id: 'C', text: 'reflects the average belief of a group' },
          { id: 'D', text: 'is true by definition' },
        ],
        correctIds: ['A'],
        analysis: 'The definition is given directly: a fact is common knowledge when everyone knows it, everyone knows that everyone knows it, and so on without end.',
        distractors: [
          { optionId: 'B', type: "Literal misreading", why: 'The phrase is a technical term in game theory, not a reference to schooling.' },
          { optionId: 'D', type: "Over-inference", why: 'Common knowledge can be false; the definition is about shared awareness, not truth.' },
        ],
        vocabNotes: ['common knowledge n. a fact known to all and known to be known to all', 'recursion n. a definition that refers to itself'],
        score: 2,
      },
    ],
    tips: ["Understand the core paradox of the prisoner's dilemma: individual optimum ≠ collective optimum", "Note the ironic contrast between Nash's personal experience and game theory"],
    vocabNotes: ["equilibrium n. equilibrium", "unilaterally adv. on one's own, without others", "paradoxically adv. in a contradictory manner", "poignant adj. evoking a keen sense of sadness", "counterintuitive adj. contrary to intuition"],
  },

  // ════════════════════════════════════════════════════════
  // 10. Schrödinger: what is life?
  // ════════════════════════════════════════════════════════
  {
    id: 'sp-10',
    type: 'reading',
    source: 'builtin',
    sourceLabel: 'Nature',
    title: 'What is Life? Schrödinger and the Physics of Biology',
    suggestedMinutes: 5,
    passage: `In 1944, Erwin Schrödinger — the physicist famous for his thought experiment involving a cat — published a slim book called "What is Life?" The book asked a question that physics had never seriously addressed: how do living organisms defy the second law of thermodynamics? Schrodinger delivered the ideas as public lectures at Trinity College Dublin in 1943, under the auspices of the Institute for Advanced Studies. The book that followed was short, non-technical and addressed to a general audience. It sold modestly at the time and became one of the most consequential scientific books of the century.

The second law states that entropy — disorder — always increases in closed systems. A hot cup of coffee cools to room temperature; a sandcastle erodes into flat beach. Yet living things maintain exquisite order: DNA replicates with extraordinary fidelity, cells organise into tissues, organisms grow and reproduce. How can biology be so orderly when physics insists on disorder? The apparent contradiction is resolved by noticing the word closed. The second law applies to isolated systems, and a living organism is not isolated. It maintains its internal order at the expense of its surroundings, exporting entropy in the form of heat and waste. A cell is a local exception that pays for its order with interest.

Schrödinger's answer was "negative entropy" — or negentropy. Living systems, he argued, are not closed but open: they continuously import order from their environment (food, sunlight) and export disorder (heat, waste). A living organism is a local eddy of order in a river of entropy, maintained not by violating physical law but by feeding on free energy. Schrodinger's term was negative entropy, which he later admitted was awkward; others preferred free energy, the quantity thermodynamics actually tracks. The coinage survived because the intuition is vivid: life feeds on order, and the food chain is a chain of entropy exports. Plants capture low-entropy sunlight; animals eat plants; decomposers return the disorder.

The book had an electrifying effect on a generation of physicists who would go on to found molecular biology. Francis Crick, who co-discovered the structure of DNA, explicitly credited Schrödinger with inspiring his move from physics to biology. James Watson, Crick's partner, read the book as an undergraduate and was captivated by the idea that the secret of life might be written in molecular code. The book's influence was concentrated and direct. Delbruck, the physicist who became a founder of molecular genetics, was inspired by it; so were Watson and Crick, who acknowledged it in their accounts of how they came to the double helix. It gave a generation of physicists permission to think that biology was a problem they could attack with the tools they already had.

Schrödinger also predicted that the gene must be an "aperiodic crystal" — a molecule with a non-repeating structure that carries information in its pattern. This was essentially a prediction of DNA, made a decade before Watson and Crick's discovery. The gene, Schrödinger intuited, was not a substance but a message — a code written in the three-dimensional language of molecular structure. The aperiodic crystal prediction was remarkably precise in spirit, if not in detail. Schrodinger argued that heredity must be carried by a molecule whose structure is regular enough to be stable and irregular enough to encode information, a code rather than a crystal. DNA's double helix, with its repeating backbone and variable base pairs, is exactly such a structure.

"What is Life?" remains one of the most influential popular science books ever written. Its central insight — that life is a process of importing order to combat entropy — has become a cornerstone of biophysics. The book's later reputation has been mixed. Its physics is dated in places, and its treatment of consciousness is speculative. But its central question, how order persists in a universe that tends toward disorder, remains one of the deepest in science, and it is still asked in Schrodinger's terms.`,
    passageAnnotations: [
      { id: 'sp10-a1', type: 'claim', text: "Living systems, he argued, are not closed but open: they continuously import order from their environment (food, sunlight) and export disorder (heat, waste).", note: "Core argument: life counteracts entropy increase by importing ordered energy" },
      { id: 'sp10-a2', type: 'evidence', text: "Francis Crick, who co-discovered the structure of DNA, explicitly credited Schrödinger with inspiring his move from physics to biology.", note: "Historical evidence: Schrödinger inspired the discoverers of DNA" },
      { id: 'sp10-a3', type: 'keyword', text: 'aperiodic crystal', note: "Key concept: aperiodic crystal — Schrödinger's prediction of gene structure" },
      { id: 'sp10-a4', type: 'attitude', text: 'life is a process of importing order to combat entropy', note: "Author's attitude: life is a process of importing order to counteract entropy" },
    ],
    items: [
      {
        id: 'sp10-q1', kind: 'choice', stem: 'Schrödinger\'s answer to how living things maintain order was that:',
        options: [
          { id: 'A', text: 'they violate the second law of thermodynamics' },
          { id: 'B', text: 'they are closed systems that generate their own energy' },
          { id: 'C', text: 'they are open systems that import order and export disorder' },
          { id: 'D', text: 'they operate outside the laws of physics' },
        ],
        correctIds: ['C'],
        analysis: "Paragraph 3 \"Living systems...are not closed but open: they continuously import order from their environment and export disorder\" directly corresponds to C.",
        distractors: [
          { optionId: 'A', type: "Concept substitution", why: "Schrödinger explicitly says life does not violate the second law of thermodynamics, but locally reduces entropy by importing ordered energy" },
        ],
        vocabNotes: ["negentropy n. negative entropy", "eddy n. a whirlpool"],
        score: 2,
      },
      {
        id: 'sp10-q2', kind: 'choice', stem: 'Schrödinger predicted that the gene would be:',
        options: [
          { id: 'A', text: 'a simple repeating crystal' },
          { id: 'B', text: 'an aperiodic crystal with non-repeating information' },
          { id: 'C', text: 'a protein molecule' },
          { id: 'D', text: 'a liquid solution' },
        ],
        correctIds: ['B'],
        analysis: "Paragraph 5 \"the gene must be an aperiodic crystal — a molecule with a non-repeating structure that carries information\" directly corresponds to B.",
        distractors: [
          { optionId: 'A', type: "Concept substitution", why: "It is aperiodic, not simple repeating" },
        ],
        vocabNotes: ["aperiodic adj. not periodic", "fidelity n. faithfulness"],
        score: 2,
      },
      {
        id: 'sp10-q3', kind: 'choice', stem: 'The book\'s influence on molecular biology is mentioned to show that:',
        options: [
          { id: 'A', text: 'physics is more important than biology' },
          { id: 'B', text: 'interdisciplinary thinking can drive revolutionary discoveries' },
          { id: 'C', text: 'Schrödinger was a better biologist than physicist' },
          { id: 'D', text: 'popular science books are unreliable sources' },
        ],
        correctIds: ['B'],
        analysis: "Paragraph 4 The example of Crick and Watson shows that interdisciplinary thinking (physics → biology) drove the discovery of DNA.",
        distractors: [
          { optionId: 'A', type: "Over-inference", why: "The article is not comparing the importance of physics and biology" },
        ],
        vocabNotes: ["electrifying adj. thrilling, exciting", "interdisciplinary adj. involving multiple disciplines"],
        score: 2,
      },
    
      {
        id: 'sp10-q4', kind: 'choice', stem: 'Schrodinger\'s image of order that \'pays for its order with interest\' implies that',
        options: [
          { id: 'A', text: 'order is maintained by importing free energy and exporting entropy' },
          { id: 'B', text: 'cells can violate the second law' },
          { id: 'C', text: 'order costs nothing once it is established' },
          { id: 'D', text: 'life is a closed system' },
        ],
        correctIds: ['A'],
        analysis: 'The passage explains that an organism maintains internal order at the expense of its surroundings, exporting entropy as heat and waste; the debt metaphor captures that cost.',
        distractors: [
          { optionId: 'B', type: "Opposite meaning", why: 'The passage insists that living things do not violate physical law.' },
          { optionId: 'D', type: "Opposite meaning", why: 'The whole argument depends on organisms being open systems.' },
        ],
        vocabNotes: ['negentropy n. negative entropy; order maintained by exporting disorder', 'open system n. a system that exchanges matter and energy with its surroundings'],
        score: 2,
      },
      {
        id: 'sp10-q5', kind: 'choice', stem: 'The word \'aperiodic\' is used to describe a structure that',
        options: [
          { id: 'A', text: 'repeats at irregular intervals' },
          { id: 'B', text: 'does not repeat, and can therefore carry a code' },
          { id: 'C', text: 'is physically unstable' },
          { id: 'D', text: 'has no material form' },
        ],
        correctIds: ['B'],
        analysis: 'Schrodinger predicted a molecule regular enough to be stable and irregular enough to encode information; a repeating crystal cannot carry a message because every position is predictable.',
        distractors: [
          { optionId: 'A', type: "Literal misreading", why: '\'Aperiodic\' means not periodic at all, not periodic at odd intervals.' },
          { optionId: 'D', type: "Concept substitution", why: 'The crystal is physical; its information is carried by its pattern.' },
        ],
        vocabNotes: ['aperiodic adj. not repeating in a regular pattern', 'encode v. to carry information in a structure'],
        score: 2,
      },
    ],
    tips: ["Understand Schrödinger's core analogy: life = a locally ordered system that counteracts entropy increase", "Note the predictive power of the aperiodic crystal concept for the discovery of DNA"],
    vocabNotes: ["entropy n. entropy", "negentropy n. negative entropy", "aperiodic adj. not periodic", "fidelity n. faithfulness", "electrifying adj. thrilling, exciting"],
  },

  // ════════════════════════════════════════════════════════
  // 11. Popper: if it cannot be falsified, it is not science
  // ════════════════════════════════════════════════════════
  {
    id: 'sp-11',
    type: 'reading',
    source: 'builtin',
    sourceLabel: 'Stanford Encyclopedia Review',
    title: 'Popper\'s Falsification: Science That Cannot Be Wrong Is Not Science',
    suggestedMinutes: 5,
    passage: `Karl Popper was troubled by a simple question: what distinguishes science from non-science? The logical positivists had answered: science is verified by observation. But Popper noticed that almost any theory can be "verified" by selectively choosing evidence. Freudian psychoanalysis, for instance, could explain any human behaviour — aggression confirmed the death drive, kindness confirmed sublimation, and neither could ever be disproved. Popper's book, 'Logik der Forschung', appeared in German in 1934 and in English only in 1959, as 'The Logic of Scientific Discovery'. Its target was the Vienna Circle, whose verificationism he had once admired. He later said that the decisive experience was not philosophy but politics: the confidence of Marxists and psychoanalysts, who could explain any outcome, struck him as a form of unfalsifiable faith.

Popper's radical answer was falsification. A theory is scientific not if it can be confirmed but if it can be refuted. Einstein's general relativity was scientific because it made specific, risky predictions — light would bend by a precise amount during a solar eclipse — that could have been proved wrong. When Arthur Eddington observed the predicted bending in 1919, the theory survived its most dangerous test. Psychoanalysis, by contrast, was not scientific because no observation could contradict it. The 1919 eclipse is the canonical case. Einstein's theory predicted a specific deflection of starlight; Newtonian gravity predicted half as much. Eddington's expedition measured the larger value, and the result made Einstein famous. Popper was struck less by the confirmation than by the risk: the theory had staked its credibility on a number, and the number could have come out wrong.

This criterion solved the demarcation problem — the boundary between science and non-science — but created new puzzles. Scientific practice, historians of science pointed out, does not actually work this way. Scientists do not abandon theories at the first failed prediction. They adjust auxiliary hypotheses, check experimental apparatus, and look for systematic errors. Popper responded that he was describing the logic of science, not its sociology — how scientists should reason, not how they do reason. The historian's objection has a name: the Duhem-Quine thesis. A theory is never tested alone; it is tested together with auxiliary assumptions about instruments, background conditions and other laws. When a prediction fails, something in the network is wrong, but which part is not determined. Popper knew this, and his reply was that the scientist chooses which part to hold fixed, a decision of method rather than of logic.

The implications extend beyond philosophy. In medicine, randomised controlled trials are designed around Popperian logic: the null hypothesis is assumed true until evidence forces its rejection. In everyday reasoning, Popper's criterion offers a powerful heuristic: before believing a claim, ask what evidence would disprove it. If nothing could, the claim is not knowledge — it is faith. The randomised trial is Popperian in spirit but not in origin. Austin Bradford Hill designed the 1948 streptomycin trial for tuberculosis with randomisation and blinded assessment, and the structure has been the gold standard ever since. The null hypothesis, the p-value and the pre-registered protocol are all devices for making a claim vulnerable to the data.

Popper's most unsettling conclusion is that scientific knowledge is always provisional. We never prove a theory true; we merely fail to prove it false — so far. Every scientific truth carries an invisible asterisk: "pending refutation." The provisionality has a cost. If no theory is ever proved, then scientific knowledge is a set of survivors rather than certainties, and the difference between a well-tested theory and a lucky guess is a matter of degree. Popper accepted the cost. For him, the willingness to be wrong was not a weakness of science but its defining virtue.`,
    passageAnnotations: [
      { id: 'sp11-a1', type: 'claim', text: 'A theory is scientific not if it can be confirmed but if it can be refuted', note: "Core argument: the criterion for a scientific theory is falsifiability, not verifiability" },
      { id: 'sp11-a2', type: 'evidence', text: "Einstein's general relativity was scientific because it made specific, risky predictions", note: "Positive evidence: the falsifiability of Einstein's theory" },
      { id: 'sp11-a3', type: 'keyword', text: 'falsification', note: "Key concept: falsification — Popper's core criterion" },
      { id: 'sp11-a4', type: 'attitude', text: "Every scientific truth carries an invisible asterisk: \"pending refutation", note: "Author's attitude: all scientific truths carry an invisible asterisk of \"yet to be falsified\"" },
    ],
    items: [
      {
        id: 'sp11-q1', kind: 'choice', stem: 'Popper considered Freudian psychoanalysis unscientific because:',
        options: [
          { id: 'A', text: 'it was not based on any observations' },
          { id: 'B', text: 'no observation could potentially disprove it' },
          { id: 'C', text: 'it was too complex to understand' },
          { id: 'D', text: 'it contradicted Einstein\'s theory' },
        ],
        correctIds: ['B'],
        analysis: "Paragraph 1 \"Psychoanalysis...could explain any human behaviour...and neither could ever be disproved\" — it cannot be falsified.",
        distractors: [
          { optionId: 'A', type: "Concept substitution", why: "Psychoanalysis is indeed based on observation; the problem is that it can explain everything, and no observation can refute it" },
        ],
        vocabNotes: ["sublimation n. sublimation (psychological term)", "demarcation n. demarcation"],
        score: 2,
      },
      {
        id: 'sp11-q2', kind: 'choice', stem: 'The historian of science objection to Popper is that:',
        options: [
          { id: 'A', text: 'Einstein\'s theory was actually disproven' },
          { id: 'B', text: 'real scientists do not abandon theories at the first failed prediction' },
          { id: 'C', text: 'psychoanalysis is actually scientific' },
          { id: 'D', text: 'Popper\'s criterion is too lenient' },
        ],
        correctIds: ['B'],
        analysis: "Paragraph 3 \"Scientists do not abandon theories at the first failed prediction. They adjust auxiliary hypotheses\" — real scientific practice does not follow strict falsification.",
        distractors: [
          { optionId: 'D', type: "Concept substitution", why: "The criticism is not that Popper's criterion is too loose, but that it is too strict (it does not match actual scientific practice)" },
        ],
        vocabNotes: ["auxiliary adj. supplementary", "heuristic n. a heuristic method"],
        score: 2,
      },
      {
        id: 'sp11-q3', kind: 'choice', stem: 'The "invisible asterisk" metaphor means that:',
        options: [
          { id: 'A', text: 'science is unreliable' },
          { id: 'B', text: 'scientific knowledge is always provisional and subject to future refutation' },
          { id: 'C', text: 'scientists should be more confident in their findings' },
          { id: 'D', text: 'all theories will eventually be disproven' },
        ],
        correctIds: ['B'],
        analysis: "Final paragraph \"We never prove a theory true; we merely fail to prove it false — so far\" — scientific knowledge is always provisional.",
        distractors: [
          { optionId: 'A', type: "Over-inference", why: "Provisional does not mean unreliable; it only means there is a possibility of being falsified" },
        ],
        vocabNotes: ["provisional adj. temporary", "refutation n. refutation, falsification"],
        score: 2,
      },
    
      {
        id: 'sp11-q4', kind: 'choice', stem: 'Popper\'s account implies that a theory which no conceivable observation could refute is',
        options: [
          { id: 'A', text: 'probably true' },
          { id: 'B', text: 'not scientific' },
          { id: 'C', text: 'more general than scientific theories' },
          { id: 'D', text: 'experimentally confirmed' },
        ],
        correctIds: ['B'],
        analysis: 'Falsifiability is Popper\'s criterion of demarcation: a claim that nothing could contradict is, on his account, outside science.',
        distractors: [
          { optionId: 'A', type: "Over-inference", why: 'Unfalsifiability says nothing about truth; it concerns the status of the claim.' },
          { optionId: 'C', type: "Concept substitution", why: 'Generality is not the issue; the absence of a possible refutation is.' },
        ],
        vocabNotes: ['falsifiability n. the property of being able to be shown false', 'demarcation n. the boundary between science and non-science'],
        score: 2,
      },
      {
        id: 'sp11-q5', kind: 'choice', stem: 'The Duhem-Quine thesis is introduced to explain why',
        options: [
          { id: 'A', text: 'a failed prediction does not by itself identify the guilty assumption' },
          { id: 'B', text: 'experiments are always reliable' },
          { id: 'C', text: 'theories are never tested' },
          { id: 'D', text: 'scientists routinely ignore evidence' },
        ],
        correctIds: ['A'],
        analysis: 'The passage says a theory is tested together with auxiliary assumptions, so when a prediction fails something in the network is wrong but which part is not determined.',
        distractors: [
          { optionId: 'B', type: "Opposite meaning", why: 'The thesis concerns the difficulty of isolating error, not the reliability of instruments.' },
          { optionId: 'D', type: "Over-inference", why: 'Scientists do revise theories; the point is that the revision requires a judgement.' },
        ],
        vocabNotes: ['auxiliary hypothesis n. an additional assumption needed to derive a prediction', 'network n. a set of interconnected claims'],
        score: 2,
      },
    ],
    tips: ["Understand Popper's core distinction: falsifiable vs unfalsifiable", "Note the author's argument expands from logic → history → everyday application"],
    vocabNotes: ["falsification n. falsification", "demarcation n. demarcation", "heuristic n. heuristic", "provisional adj. temporary", "refutation n. refutation"],
  },

  // ════════════════════════════════════════════════════════
  // 12. McLuhan: the medium is the message
  // ════════════════════════════════════════════════════════
  {
    id: 'sp-12',
    type: 'reading',
    source: 'builtin',
    sourceLabel: 'The Guardian',
    title: 'McLuhan: The Medium Is the Message',
    suggestedMinutes: 5,
    passage: `When Marshall McLuhan declared that "the medium is the message" in 1964, most people thought he was being provocative for its own sake. Television, they assumed, was simply a delivery system for content — what mattered was the programme, not the box. McLuhan insisted this was exactly wrong. McLuhan was a Canadian professor of English literature, not a sociologist, and his method was closer to collage than to argument. 'Understanding Media' (1964) is a collection of probes, puns and assertions rather than a systematic treatise. Its style was part of its message: McLuhan wrote in the medium he was analysing, and he expected readers to complete the fragments.

His argument was deceptively simple: the medium through which information travels shapes human consciousness more profoundly than the information itself. The printing press did not merely deliver books; it created the habit of linear, sequential thinking that defined modernity. Television did not merely broadcast news; it restructured attention spans, political discourse, and the boundary between public and private life. The content of any medium, McLuhan argued, is always another medium — the content of writing is speech, the content of print is writing, the content of the internet is everything that came before. The printing press example is the historical core of the argument. Print standardised spelling, fixed texts, and made possible the private, silent reading that underpins both science and the novel. It also created the idea of an author as owner of a text, a concept that made little sense in a manuscript culture of copying and commentary.

McLuhan distinguished between "hot" and "cool" media. Hot media (radio, film, photography) are high-definition: they fill the senses and require little participation from the audience. Cool media (television, telephone, comics) are low-definition: they leave gaps that the audience must actively fill. This distinction explains why radio created passive listeners while television — paradoxically, given its richer visual content — created more engaged viewers. The hot-cool distinction is the part of McLuhan's vocabulary that has aged worst, partly because he used it inconsistently, and partly because the categories have blurred. But the underlying claim, that different media demand different kinds of attention, has been revived by every study of screens, notifications and fragmented reading.

McLuhan also coined the term "global village" — the idea that electronic media would collapse distance and create a single, interconnected community of shared experience. Fifty years before social media, he predicted that this village would not be a peaceful utopia but a place of intense tribal conflict, because instant communication revives the emotional intensity of pre-literate oral culture. The global village was a prediction made in 'The Gutenberg Galaxy' (1962), and its dark side has proved more accurate than its utopian side. McLuhan expected electronic media to restore the tribal, participatory character of oral culture, and he warned that tribal loyalty is not the same thing as cosmopolitan tolerance.

McLuhan's ideas, once dismissed as academic provocation, have become essential vocabulary for understanding the digital age. His reputation has oscillated: celebrity in the 1960s, obscurity in the 1980s, revival with the internet. The revival is partly a matter of vocabulary, since media, global village and the medium is the message are now common property, and partly a recognition that his central question, how a medium shapes what can be said in it, remains unanswered.`,
    passageAnnotations: [
      { id: 'sp12-a1', type: 'claim', text: 'the medium through which information travels shapes human consciousness more profoundly than the information itself', note: "Core argument: the medium's influence on human consciousness is deeper than the information itself" },
      { id: 'sp12-a2', type: 'evidence', text: 'The printing press did not merely deliver books; it created the habit of linear, sequential thinking', note: "Evidence: printing created linear habits of thought" },
      { id: 'sp12-a3', type: 'keyword', text: 'global village', note: "Key concept: global village — McLuhan's prophecy of the internet age" },
      { id: 'sp12-a4', type: 'attitude', text: 'this village would not be a peaceful utopia but a place of intense tribal conflict', note: "Author's attitude: the global village is not a utopia, but a place of tribal conflict" },
    ],
    items: [
      {
        id: 'sp12-q1', kind: 'choice', stem: 'According to McLuhan, the most important thing about television was:',
        options: [
          { id: 'A', text: 'the quality of its programmes' },
          { id: 'B', text: 'how it restructured attention and public life' },
          { id: 'C', text: 'its ability to replace newspapers' },
          { id: 'D', text: 'its high-definition image quality' },
        ],
        correctIds: ['B'],
        analysis: "Paragraph 2 \"Television...restructured attention spans, political discourse, and the boundary between public and private life\" — the medium's influence lies in reshaping patterns of human behavior.",
        distractors: [
          { optionId: 'A', type: "Concept substitution", why: "This is exactly the view McLuhan opposed — content is not the most important thing" },
        ],
        vocabNotes: ["discourse n. discourse, discussion", "linear adj. linear"],
        score: 2,
      },
      {
        id: 'sp12-q2', kind: 'choice', stem: 'The "global village" concept predicted that electronic media would:',
        options: [
          { id: 'A', text: 'create world peace through understanding' },
          { id: 'B', text: 'collapse distance but also intensify tribal conflict' },
          { id: 'C', text: 'make everyone speak the same language' },
          { id: 'D', text: 'eliminate the need for physical travel' },
        ],
        correctIds: ['B'],
        analysis: "Final paragraph \"instant communication revives the emotional intensity of pre-literate oral culture\" — distance shrinks but conflict intensifies.",
        distractors: [
          { optionId: 'A', type: "Opposite meaning", why: "McLuhan explicitly says the global village is \"not a peaceful utopia\"" },
        ],
        vocabNotes: ["tribal adj. relating to a tribe", "utopia n. an ideal society"],
        score: 2,
      },
      {
        id: 'sp12-q3', kind: 'choice', stem: 'The distinction between "hot" and "cool" media is based on:',
        options: [
          { id: 'A', text: 'the temperature of the device' },
          { id: 'B', text: 'how much audience participation is required' },
          { id: 'C', text: 'whether the content is fictional or factual' },
          { id: 'D', text: 'the cost of the technology' },
        ],
        correctIds: ['B'],
        analysis: "Paragraph 3 \"Cool media...leave gaps that the audience must actively fill\" — cool media require more participation.",
        distractors: [
          { optionId: 'A', type: "Literal misreading", why: "hot/cool is a metaphor, not actual temperature" },
        ],
        vocabNotes: ["participation n. involvement", "paradoxically adv. in a contradictory manner"],
        score: 2,
      },
    
      {
        id: 'sp12-q4', kind: 'choice', stem: 'McLuhan\'s claim that \'the content of any medium is always another medium\' suggests that',
        options: [
          { id: 'A', text: 'media have no content at all' },
          { id: 'B', text: 'to understand a medium, one should look at the earlier medium it contains' },
          { id: 'C', text: 'television is superior to print' },
          { id: 'D', text: 'content matters more than form' },
        ],
        correctIds: ['B'],
        analysis: 'The examples run writing into speech, print into writing, and the internet into everything before it: each new medium takes an older one as its content, which is where its effects should be sought.',
        distractors: [
          { optionId: 'A', type: "Degree error", why: 'The claim is not that content is absent, but that it is always another medium.' },
          { optionId: 'D', type: "Opposite meaning", why: 'The whole argument reverses the usual priority of content over form.' },
        ],
        vocabNotes: ['medium n. a channel through which communication takes place', 'content n. what is carried by a medium'],
        score: 2,
      },
      {
        id: 'sp12-q5', kind: 'choice', stem: 'The word \'probes\' in the first paragraph suggests that McLuhan\'s writing is',
        options: [
          { id: 'A', text: 'systematic and exhaustive' },
          { id: 'B', text: 'exploratory rather than conclusive' },
          { id: 'C', text: 'statistical in method' },
          { id: 'D', text: 'autobiographical' },
        ],
        correctIds: ['B'],
        analysis: 'The passage says his method was closer to collage than to argument and that he expected readers to complete the fragments; probes are exploratory attempts, not finished proofs.',
        distractors: [
          { optionId: 'A', type: "Opposite meaning", why: 'Collage and fragments are the opposite of systematic exposition.' },
          { optionId: 'C', type: "Irrelevant option", why: 'No statistical method appears anywhere in the passage.' },
        ],
        vocabNotes: ['probe n. an exploratory attempt to test an idea', 'collage n. a composition made by assembling fragments'],
        score: 2,
      },
    ],
    tips: ["Understand McLuhan's core metaphor: media ≠ container, but shaping force", "Note that the definition of hot/cool media is counterintuitive"],
    vocabNotes: ["medium n. medium", "discourse n. discourse", "tribal adj. relating to a tribe", "utopia n. an ideal society", "participation n. involvement"],
  },

  // ════════════════════════════════════════════════════════
  // 13. Foucault: the panopticon
  // ════════════════════════════════════════════════════════
  {
    id: 'sp-13',
    type: 'reading',
    source: 'builtin',
    sourceLabel: 'The New York Review of Books',
    title: 'The Panopticon: Foucault on Surveillance and Power',
    suggestedMinutes: 5,
    passage: `In 1785, the philosopher Jeremy Bentham designed a prison called the Panopticon: a circular building with cells arranged around a central watchtower. Every inmate could be observed at any moment, but no inmate could know whether they were being watched at any given moment. The genius of the design was that surveillance became self-enforcing — prisoners, uncertain of the watcher's gaze, would regulate their own behaviour. Bentham's design was never fully built in his lifetime, though a version was constructed at Millbank and later at Presidio Modelo in Cuba. Its logic was industrial: a workshop, a school, a hospital and a prison could all be organised around the same principle of central inspection. Bentham called it a mill for grinding rogues honest. The building was never a prison only; the same geometry was adapted for schools and factories, which is precisely why Foucault found it suggestive.

Michel Foucault seized upon Bentham's design as a metaphor for modern power. In "Discipline and Punish" (1975), he argued that the Panopticon represented a fundamental shift in how power operates. Pre-modern power was spectacular: public executions, chain gangs, visible displays of sovereign authority. Modern power, by contrast, is disciplinary: it operates through internalised surveillance, routine examination, and the constant possibility of being watched. Foucault's argument was that the Panopticon was less a building than a diagram of a new kind of power. Sovereign power was exercised in bursts, the execution, the tax, the war, and was visible in its exercise. Disciplinary power is continuous, quiet and productive: it does not take life but shapes it, measuring, ranking and correcting.

Foucault traced this shift through changes in punishment. The public execution — a spectacle of sovereign violence — gave way to the prison, where punishment became invisible, administrative, and continuous. The goal was no longer to terrify the public but to reform the individual through constant observation and classification. Schools, hospitals, factories, and military barracks all adopted the same Panoptic logic: observe, classify, normalise. The prison was one institution among many. The clinic turned patients into cases; the school turned children into pupils ranked by examination; the factory turned workers into units of time. Foucault's term for this was normalisation: the establishment of a standard against which deviation becomes visible and correctable. The examination is the ritual in which the standard is applied.

The implications for the digital age are immediate. We carry Panopticons in our pockets — smartphones that track location, browsing history, and social connections. Social media creates a voluntary Panopticon: we curate our behaviour for an imagined audience of followers, performing normalcy without anyone needing to watch from a tower. CCTV cameras, credit scores, and algorithmic profiling extend the logic further: power operates not through visible force but through the internalised awareness that we are always potentially being watched. The digital extension is not a metaphor. Loyalty cards, browser cookies and location histories produce exactly the kind of continuous, individualised record that the Panopticon could only promise. The difference is that participation is voluntary and often pleasurable: we carry the tower ourselves, and we call it convenience.

Foucault's insight was that the most effective power is the kind you don't notice — the kind you enforce upon yourself. Critics have argued that Foucault overstates the reach of disciplinary power and understates resistance. He revised his account in later work, turning to governmentality and the ways populations are managed through statistics and incentives. But the central image, power that works by being internalised, has proved durable because the machinery has become ordinary.`,
    passageAnnotations: [
      { id: 'sp13-a1', type: 'claim', text: 'the Panopticon represented a fundamental shift in how power operates', note: "Core argument: the panopticon represents a fundamental shift in how power operates" },
      { id: 'sp13-a2', type: 'evidence', text: "The public execution — a spectacle of sovereign violence — gave way to the prison, where punishment became invisible, administrative, and continuous.", note: "Evidence: the shift from public execution to invisible prison" },
      { id: 'sp13-a3', type: 'keyword', text: "internalised surveillance", note: "Key concept: disciplinary power — operates through internalized surveillance" },
      { id: 'sp13-a4', type: 'attitude', text: 'the most effective power is the kind you don\'t notice — the kind you enforce upon yourself', note: "Author's attitude: the most effective power is the power you exert over yourself" },
    ],
    items: [
      {
        id: 'sp13-q1', kind: 'choice', stem: 'The genius of the Panopticon design was that:',
        options: [
          { id: 'A', text: 'prisoners could see each other at all times' },
          { id: 'B', text: 'the watchtower was hidden from view' },
          { id: 'C', text: 'surveillance became self-enforcing through uncertainty' },
          { id: 'D', text: 'prisoners were physically restrained' },
        ],
        correctIds: ['C'],
        analysis: "Paragraph 1 \"surveillance became self-enforcing — prisoners, uncertain of the watcher's gaze, would regulate their own behaviour\" — uncertainty makes surveillance self-enforcing.",
        distractors: [
          { optionId: 'A', type: "Unsupported claim", why: "The design emphasis is that prisoners are watched by the central tower, not that prisoners watch each other" },
        ],
        vocabNotes: ["enforce v. to enforce", "inmate n. prisoner"],
        score: 2,
      },
      {
        id: 'sp13-q2', kind: 'choice', stem: 'Foucault argued that modern power differs from pre-modern power in that modern power:',
        options: [
          { id: 'A', text: 'relies on spectacular public displays' },
          { id: 'B', text: 'operates through internalised surveillance and classification' },
          { id: 'C', text: 'is less effective than pre-modern power' },
          { id: 'D', text: 'is only exercised in prisons' },
        ],
        correctIds: ['B'],
        analysis: "Paragraph 2 \"Modern power...is disciplinary: it operates through internalised surveillance, routine examination, and the constant possibility of being watched\" — disciplinary power operates through internalization.",
        distractors: [
          { optionId: 'A', type: "Opposite meaning", why: "This is a feature of pre-modern power, not modern power" },
        ],
        vocabNotes: ["disciplinary adj. disciplinary", "sovereign adj. sovereign", "normalise v. to normalize"],
        score: 2,
      },
      {
        id: 'sp13-q3', kind: 'choice', stem: 'The passage suggests that social media functions as a Panopticon because:',
        options: [
          { id: 'A', text: 'it uses physical surveillance cameras' },
          { id: 'B', text: 'governments can read all private messages' },
          { id: 'C', text: 'users curate their behaviour for an imagined audience' },
          { id: 'D', text: 'it prevents people from expressing opinions' },
        ],
        correctIds: ['C'],
        analysis: "Paragraph 4 \"we curate our behaviour for an imagined audience of followers, performing normalcy without anyone needing to watch from a tower\" — users self-censor for an imagined audience.",
        distractors: [
          { optionId: 'A', type: "Over-specific claim", why: "The panopticon logic of social media is psychological, not physical cameras" },
        ],
        vocabNotes: ["curate v. to curate", "algorithmic adj. algorithmic"],
        score: 2,
      },
    
      {
        id: 'sp13-q4', kind: 'choice', stem: 'Foucault\'s account implies that disciplinary power is effective because',
        options: [
          { id: 'A', text: 'it is exercised openly and violently' },
          { id: 'B', text: 'its subjects internalise the possibility of being watched' },
          { id: 'C', text: 'it relies on a single central tower' },
          { id: 'D', text: 'it is resisted by institutions' },
        ],
        correctIds: ['B'],
        analysis: 'The passage says power operates through internalised surveillance and the constant possibility of being watched, and the final line calls the most effective power the kind you enforce upon yourself.',
        distractors: [
          { optionId: 'A', type: "Opposite meaning", why: 'That describes pre-modern sovereign power, which the passage contrasts with discipline.' },
          { optionId: 'C', type: "Concept substitution", why: 'The tower is a device for producing uncertainty; the mechanism is internalisation.' },
        ],
        vocabNotes: ['internalise v. to adopt a standard as one\'s own', 'surveillance n. close observation of people'],
        score: 2,
      },
      {
        id: 'sp13-q5', kind: 'choice', stem: 'In the passage, \'normalisation\' refers to',
        options: [
          { id: 'A', text: 'the establishment of a standard against which deviation is measured' },
          { id: 'B', text: 'the return of institutions to private ownership' },
          { id: 'C', text: 'the homogenisation of language' },
          { id: 'D', text: 'the abolition of examinations' },
        ],
        correctIds: ['A'],
        analysis: 'The passage defines it as the establishment of a standard against which deviation becomes visible and correctable, with the examination as its ritual.',
        distractors: [
          { optionId: 'B', type: "Irrelevant option", why: 'Ownership is not discussed; the term concerns measurement and correction.' },
          { optionId: 'D', type: "Opposite meaning", why: 'The examination is the ritual through which normalisation operates.' },
        ],
        vocabNotes: ['normalisation n. the process of making behaviour conform to a standard', 'deviation n. a departure from an expected norm'],
        score: 2,
      },
    ],
    tips: ["Understand Foucault's core distinction: pre-modern power = display, modern power = internalized surveillance", "Note the extension of panopticon logic into the digital age"],
    vocabNotes: ["panopticon n. panopticon", "disciplinary adj. disciplinary", "surveillance n. surveillance", "normalise v. to normalize", "internalise v. to internalize"],
  },

  // ════════════════════════════════════════════════════════
  // 14. Heidegger: the question concerning technology
  // ════════════════════════════════════════════════════════
  {
    id: 'sp-14',
    type: 'reading',
    source: 'builtin',
    sourceLabel: 'Aeon',
    title: 'Heidegger and the Question Concerning Technology',
    suggestedMinutes: 5,
    passage: `Martin Heidegger's 1954 essay "The Question Concerning Technology" is one of the most influential — and most misunderstood — philosophical texts about technology. It is not, as many assume, an attack on machines. It is an investigation into what technology reveals about the nature of Being itself. Heidegger wrote the essay in 1953 and published it in 1954, in the aftermath of the war and in the shadow of his own political compromise. His concern was not gadgets but the way modern technology reveals the world: as a collection of resources awaiting use. The essay is difficult, and its difficulty is deliberate, because Heidegger thought that ordinary language was itself shaped by the technological way of seeing.

Heidegger begins with a distinction between ancient and modern technology. A windmill, he notes, works with the wind — it harnesses a natural force without exhausting it. A hydroelectric dam, by contrast, transforms the Rhine River into a standing reserve of energy: the river ceases to be a river and becomes a power source. This transformation, Heidegger argues, is not merely technical but ontological — it changes what the river is. The Rhine example is the essay's most quoted passage. The dam does not merely use the river; it redefines it as a store of energy, and the river's other meanings, as landscape, as route, as legend, become invisible. Heidegger contrasted this with the peasant's windmill, which lets the wind blow while it works. The contrast has been criticised as romantic, but its analytical point stands: technologies disclose some properties and conceal others.

Modern technology, in Heidegger's analysis, enframes the world as "standing reserve" — resources to be ordered, optimised, and exploited. A forest becomes timber, a mountain becomes ore, a river becomes electricity. The danger is not that machines are destructive but that this enframing becomes the only way we see the world. We forget that the forest was once sacred, that the river was once a god, that nature was once something other than a warehouse. Heidegger's word for this is Gestell, usually translated as enframing. It is not a thing but a way of ordering that treats everything, including human beings, as available for optimisation. The danger is not that the world will run out of resources but that it will run out of other ways of appearing. When everything is a resource, nothing can be sacred, and the question of why anything matters becomes unaskable.

Heidegger's most provocative claim is that technology is not merely a human activity but a mode of revealing — a way in which Being discloses itself. The essence of technology, he writes, is nothing technological. It is a way of seeing that reduces everything to calculable, optimisable resources. The antidote, Heidegger suggests, is not to reject technology but to cultivate a different relationship with Being — through art, through wonder, through what he calls "releasement toward things." His proposed response was Gelassenheit, releasement: a way of using technology without being claimed by it. He also turned to poetry, especially Holderlin, as a mode of language that escapes the logic of calculation. Critics have found this response vague, and some have found it evasive, given that Heidegger never adequately confronted his own political past.

Heidegger's essay remains a touchstone for philosophers of technology, who continue to debate whether his insights offer genuine alternatives or merely poetic resistance to inevitable progress. The essay's influence has been broad. Environmental philosophers use it to describe the commodification of nature; historians of technology use it to periodise the modern; critics of artificial intelligence use it to ask what kinds of relation to the world our tools make impossible. Whether or not one accepts his diagnosis, the question he posed remains open.`,
    passageAnnotations: [
      { id: 'sp14-a1', type: 'claim', text: "Modern technology, in Heidegger's analysis, enframes the world as \"standing reserve\" — resources to be ordered, optimised, and exploited.", note: "Core argument: modern technology frames the world as standing reserve" },
      { id: 'sp14-a2', type: 'evidence', text: "A hydroelectric dam, by contrast, transforms the Rhine River into a standing reserve of energy: the river ceases to be a river and becomes a power source.", note: "Comparative evidence: windmill vs hydroelectric dam" },
      { id: 'sp14-a3', type: 'keyword', text: 'enframing', note: "Key concept: enframing — Heidegger's description of the essence of modern technology" },
      { id: 'sp14-a4', type: 'attitude', text: "The essence of technology, he writes, is nothing technological.", note: "Author's attitude: the essence of technology is not technological" },
    ],
    items: [
      {
        id: 'sp14-q1', kind: 'choice', stem: 'Heidegger\'s example of the Rhine River being transformed into a hydroelectric dam illustrates:',
        options: [
          { id: 'A', text: 'the efficiency of modern engineering' },
          { id: 'B', text: 'how modern technology changes the ontological status of natural things' },
          { id: 'C', text: 'the superiority of modern over ancient technology' },
          { id: 'D', text: 'the environmental damage caused by dams' },
        ],
        correctIds: ['B'],
        analysis: "Paragraph 2 \"the river ceases to be a river and becomes a power source...is not merely technical but ontological\" — technology changes the mode of being of things.",
        distractors: [
          { optionId: 'D', type: "Over-specific claim", why: "Heidegger is concerned not with environmental issues but with ontological issues" },
        ],
        vocabNotes: ["ontological adj. ontological", "harness v. to harness"],
        score: 2,
      },
      {
        id: 'sp14-q2', kind: 'choice', stem: 'Heidegger\'s concept of "enframing" (Gestell) refers to:',
        options: [
          { id: 'A', text: 'the physical frame that holds a machine together' },
          { id: 'B', text: 'a way of seeing that reduces everything to calculable resources' },
          { id: 'C', text: 'the aesthetic design of modern buildings' },
          { id: 'D', text: 'the legal framework governing technology' },
        ],
        correctIds: ['B'],
        analysis: "Paragraph 4 \"It is a way of seeing that reduces everything to calculable, optimisable resources\" — enframing is a way of seeing that reduces everything to calculable resources.",
        distractors: [
          { optionId: 'A', type: "Literal misreading", why: "enframing is not a physical frame, but an ontological framing" },
        ],
        vocabNotes: ["standing reserve n. standing reserve", "releasement n. releasement"],
        score: 2,
      },
      {
        id: 'sp14-q3', kind: 'choice', stem: 'Heidegger\'s proposed antidote to the danger of technology is:',
        options: [
          { id: 'A', text: 'to reject all modern technology' },
          { id: 'B', text: 'to regulate technology through government' },
          { id: 'C', text: 'to cultivate a different relationship with Being through art and wonder' },
          { id: 'D', text: 'to return to pre-industrial society' },
        ],
        correctIds: ['C'],
        analysis: "Paragraph 4 \"The antidote...is not to reject technology but to cultivate a different relationship with Being — through art, through wonder\" — not to reject technology, but to change the relationship.",
        distractors: [
          { optionId: 'A', type: "Opposite meaning", why: "Heidegger explicitly says \"not to reject technology\"" },
        ],
        vocabNotes: ["antidote n. antidote", "touchstone n. touchstone"],
        score: 2,
      },
    
      {
        id: 'sp14-q4', kind: 'choice', stem: 'Heidegger\'s contrast between the windmill and the dam is meant to show that',
        options: [
          { id: 'A', text: 'older technologies were more efficient' },
          { id: 'B', text: 'different technologies disclose the world in different ways' },
          { id: 'C', text: 'dams are inherently immoral' },
          { id: 'D', text: 'wind power should replace hydroelectric power' },
        ],
        correctIds: ['B'],
        analysis: 'The passage says the contrast is analytical rather than nostalgic: technologies disclose some properties and conceal others, and the dam redefines the river as a store of energy.',
        distractors: [
          { optionId: 'A', type: "Irrelevant option", why: 'Efficiency is not the axis of the comparison; disclosure is.' },
          { optionId: 'D', type: "Over-specific claim", why: 'Heidegger offers no policy recommendation about energy sources.' },
        ],
        vocabNotes: ['disclose v. to reveal or make accessible', 'enframing n. Heidegger\'s term for the way technology orders the world as resource'],
        score: 2,
      },
      {
        id: 'sp14-q5', kind: 'choice', stem: 'The term \'standing reserve\' describes',
        options: [
          { id: 'A', text: 'resources held in readiness for use' },
          { id: 'B', text: 'a military garrison' },
          { id: 'C', text: 'energy stored in batteries' },
          { id: 'D', text: 'a philosophical archive' },
        ],
        correctIds: ['A'],
        analysis: 'The passage says modern technology enframes the world as standing reserve: a forest becomes timber, a mountain becomes ore, a river becomes electricity, all ordered and available.',
        distractors: [
          { optionId: 'B', type: "Literal misreading", why: 'The phrase is a translation of a technical term, not a description of troops.' },
          { optionId: 'C', type: "Concept substitution", why: 'The reserve is a way of regarding things, not a physical store.' },
        ],
        vocabNotes: ['standing reserve n. Heidegger\'s Bestand: things regarded as available resources', 'ontological adj. concerning the nature of what exists'],
        score: 2,
      },
    ],
    tips: ["Understand Heidegger's core distinction: ancient technology = cooperation, modern technology = enframing", "Note that \"enframing\" is not a physical frame, but an ontological framing"],
    vocabNotes: ["ontological adj. ontological", "enframing n. enframing", "standing reserve n. standing reserve", "releasement n. releasement", "touchstone n. touchstone"],
  },

  // ════════════════════════════════════════════════════════
  // 15. Hannah Arendt: the banality of evil
  // ════════════════════════════════════════════════════════
  {
    id: 'sp-15',
    type: 'reading',
    source: 'builtin',
    sourceLabel: 'The New Yorker',
    title: 'Hannah Arendt: The Banality of Evil',
    suggestedMinutes: 5,
    passage: `In 1961, Hannah Arendt travelled to Jerusalem to report on the trial of Adolf Eichmann, the Nazi bureaucrat who had organised the logistics of the Holocaust. What she found shocked her — not because Eichmann was a monster, but because he was not one. He was, she concluded, terrifyingly ordinary. The trial took place in 1961 in a glass booth in a Jerusalem courtroom, and Arendt covered it for The New Yorker. Eichmann had been captured in Argentina by Israeli agents the previous year. The phrase that became the essay's title belongs to the report's final pages, and it was meant as a description of a phenomenon, not a verdict on a person.

Arendt coined the phrase "the banality of evil" to describe what she observed. Eichmann was not a sadist or a fanatic. He was a careerist — a man who followed orders, filed reports, and worried about promotions. He spoke in clichés and bureaucratic jargon. He claimed he had never harboured anti-Semitic feelings. He was, in Arendt's memorable phrase, "terribly and terrifyingly normal." What struck her was the gap between the man and the deeds. Eichmann spoke in officialese, in office language, and repeated slogans about the Reich and the movement. He was not stupid, and he was not a fanatic; he was thoughtless in a specific, bureaucratic sense. He had stopped asking what he was doing.

This observation provoked outrage. Critics accused Arendt of minimising the Holocaust, of exculpating Eichmann, of failing to understand the depths of Nazi evil. But Arendt's point was precisely the opposite: the most terrible evil does not require terrible people. It requires ordinary people who stop thinking — who follow orders without questioning, who accept the rules of the system they inhabit, who treat other human beings as administrative problems to be processed. The controversy was intense and has not entirely died. Some critics argued that Arendt misread the evidence and that Eichmann was a convinced antisemite; others objected to her account of the Jewish councils, which they considered unfair. Her defenders replied that her point was structural: the most extreme crimes can be committed by people who are ordinary in every other respect.

Arendt drew on her earlier work on totalitarianism, which argued that modern bureaucracy creates conditions in which responsibility is diffused across an entire system. No single person feels responsible for the final outcome because each person only handles one step in the process. The bureaucrat who signs the deportation order, the train driver who transports the prisoners, the guard who opens the gas — each can claim to be merely doing their job. The diffusion of responsibility is one of Arendt's most useful ideas for the present. It explains how a chain of small, defensible decisions can end in an atrocity, and why each participant can honestly say that they did not do it. The system, not the individual, becomes the agent, and a system cannot be put on trial.

Arendt's concept remains urgently relevant. In an age of algorithmic decision-making, corporate bureaucracy, and political polarisation, her warning is clear: evil does not always look evil. Sometimes it looks like efficiency, like compliance, like just doing what you're told. Her warning has been applied to corporations, algorithms and bureaucracies of every kind. The phrase is often misused to suggest that evil is banal in the sense of trivial; Arendt meant the opposite. The banality is in the person, not in the crime. It is precisely because ordinary people can do extraordinary harm that the habit of thinking matters.`,
    passageAnnotations: [
      { id: 'sp15-a1', type: 'claim', text: 'the most terrible evil does not require terrible people. It requires ordinary people who stop thinking', note: "Core argument: the greatest evil does not require terrible people, only ordinary people who stop thinking" },
      { id: 'sp15-a2', type: 'evidence', text: 'Eichmann was not a sadist or a fanatic. He was a careerist — a man who followed orders', note: "Evidence: Eichmann was not a pervert, just a bureaucrat" },
      { id: 'sp15-a3', type: 'keyword', text: 'banality of evil', note: "Key concept: the banality of evil — Arendt's core contribution" },
      { id: 'sp15-a4', type: 'attitude', text: 'evil does not always look evil. Sometimes it looks like efficiency, like compliance', note: "Author's attitude: evil does not necessarily look like evil; sometimes it looks like efficiency and obedience" },
    ],
    items: [
      {
        id: 'sp15-q1', kind: 'choice', stem: 'Arendt was shocked at the Eichmann trial because:',
        options: [
          { id: 'A', text: 'Eichmann showed no remorse for his crimes' },
          { id: 'B', text: 'Eichmann was terrifyingly ordinary rather than a monster' },
          { id: 'C', text: 'Eichmann denied the Holocaust had happened' },
          { id: 'D', text: 'Eichmann was more intelligent than expected' },
        ],
        correctIds: ['B'],
        analysis: "Paragraph 2 \"Eichmann was not a sadist or a fanatic. He was a careerist...terribly and terrifyingly normal\" — what shocked Arendt was his ordinariness.",
        distractors: [
          { optionId: 'A', type: "Unsupported claim", why: "What shocked Arendt was not the lack of remorse, but the lack of malice" },
        ],
        vocabNotes: ["banality n. banality", "careerist n. careerist"],
        score: 2,
      },
      {
        id: 'sp15-q2', kind: 'choice', stem: 'The "banality of evil" concept means that:',
        options: [
          { id: 'A', text: 'evil acts are always committed by ordinary people' },
          { id: 'B', text: 'ordinary people can commit great evil by stopping to think and following orders' },
          { id: 'C', text: 'evil is always banal and uninteresting' },
          { id: 'D', text: 'the Holocaust was not as evil as people think' },
        ],
        correctIds: ['B'],
        analysis: "Paragraph 3 \"the most terrible evil does not require terrible people. It requires ordinary people who stop thinking\" — the core meaning of the banality of evil.",
        distractors: [
          { optionId: 'D', type: "Over-inference", why: "Arendt is not downplaying the Holocaust, but analyzing the conditions under which it occurred" },
        ],
        vocabNotes: ["cliché n. cliché", "bureaucratic adj. bureaucratic"],
        score: 2,
      },
      {
        id: 'sp15-q3', kind: 'choice', stem: 'Arendt\'s earlier work on totalitarianism argued that modern bureaucracy:',
        options: [
          { id: 'A', text: 'prevents evil by creating clear chains of command' },
          { id: 'B', text: 'diffuses responsibility so no single person feels accountable' },
          { id: 'C', text: 'is more efficient than older forms of government' },
          { id: 'D', text: 'was invented by the Nazi regime' },
        ],
        correctIds: ['B'],
        analysis: "Paragraph 4 \"modern bureaucracy creates conditions in which responsibility is diffused across an entire system\" — bureaucracy diffuses responsibility.",
        distractors: [
          { optionId: 'A', type: "Opposite meaning", why: "Arendt's view is the opposite — a clear chain of command does not prevent evil" },
        ],
        vocabNotes: ["diffuse v. to diffuse", "totalitarianism n. totalitarianism"],
        score: 2,
      },
    
      {
        id: 'sp15-q4', kind: 'choice', stem: 'Arendt\'s phrase \'the banality of evil\' is best understood as the claim that',
        options: [
          { id: 'A', text: 'evil is trivial' },
          { id: 'B', text: 'ordinary people can commit extreme harm by not thinking' },
          { id: 'C', text: 'Eichmann was insane' },
          { id: 'D', text: 'bureaucracy is always evil' },
        ],
        correctIds: ['B'],
        analysis: 'The passage is explicit that the phrase does not mean evil is trivial: the banality is in the person, and the danger is that ordinary people stop thinking and follow the rules of their system.',
        distractors: [
          { optionId: 'A', type: "Opposite meaning", why: 'Arendt meant the opposite: the crime is not banal, the person is.' },
          { optionId: 'C', type: "Opposite meaning", why: 'The passage stresses that Eichmann was not a fanatic or a monster.' },
        ],
        vocabNotes: ['banality n. ordinariness, lack of distinction', 'thoughtlessness n. the failure to think about what one is doing'],
        score: 2,
      },
      {
        id: 'sp15-q5', kind: 'choice', stem: 'The word \'officialese\' refers to',
        options: [
          { id: 'A', text: 'the jargon of bureaucratic office' },
          { id: 'B', text: 'a dialect of Hebrew' },
          { id: 'C', text: 'legal evidence' },
          { id: 'D', text: 'formal ceremony' },
        ],
        correctIds: ['A'],
        analysis: 'The passage says Eichmann spoke in officialese, in office language, and repeated slogans; the suffix marks a style of speech, not a language.',
        distractors: [
          { optionId: 'B', type: "Literal misreading", why: 'The passage explains the term itself as office language.' },
          { optionId: 'C', type: "Concept substitution", why: 'It describes a manner of speaking, not a category of evidence.' },
        ],
        vocabNotes: ['officialese n. the characteristic jargon of officials', 'euphemism n. an inoffensive term for something harsh'],
        score: 2,
      },
    ],
    tips: ["Understand Arendt's core distinction: evil does not require malice, only thoughtlessness", "Note that \"the banality of evil\" is not excusing Eichmann, but analyzing the conditions under which evil occurs"],
    vocabNotes: ["banality n. banality", "careerist n. careerist", "cliché n. cliché", "diffuse v. to diffuse", "totalitarianism n. totalitarianism"],
  },

  // ════════════════════════════════════════════════════════
  // 16. Walter Benjamin: the work of art in the age of mechanical reproduction
  // ════════════════════════════════════════════════════════
  {
    id: 'sp-16',
    type: 'reading',
    source: 'builtin',
    sourceLabel: 'London Review of Books',
    title: 'Walter Benjamin: Art in the Age of Mechanical Reproduction',
    suggestedMinutes: 5,
    passage: `In 1936, Walter Benjamin published one of the twentieth century's most influential essays: "The Work of Art in the Age of Mechanical Reproduction." His central question was deceptively simple: what happens to art when it can be copied? The essay was written in Paris in 1935 and published in 1936 in a German emigre journal in New York. Its argument was shaped by photography and film, both of which had already transformed the arts, and by the political catastrophes of the decade. Benjamin revised it several times, and the different versions differ on the question of politics and technology.

Before mechanical reproduction — printing, photography, film — every artwork had a unique existence. The Mona Lisa was in one place, at one time, seen by one person at a moment. This uniqueness, Benjamin argued, gave the artwork its "aura" — a sense of distance, authority, and presence that surrounded the original like an invisible halo. The aura is easiest to understand negatively: it is what disappears when an object is copied. It includes the here and now of the original, its history, its wear, its place, and the authority that comes from that uniqueness. A relic in a cathedral has aura; a photograph of it does not. Benjamin called the aura the unique phenomenon of a distance, however close it may be.

Mechanical reproduction destroys the aura. A photograph of the Mona Lisa can be reproduced millions of times, placed in textbooks, projected on screens, printed on coffee mugs. The image becomes ubiquitous — available everywhere, to everyone, at any time. What is lost, Benjamin argued, is not the image itself but the ritual and authority that surrounded the original. Art was once tied to religious ceremony, courtly display, and the sacred space of the museum. Reproduction liberates art from these contexts — and in doing so, transforms its function entirely. The liberation is double-edged. Reproduction frees art from ritual, which allows it to become political, that is, to be used for purposes other than worship or display. But it also makes art available for manipulation on an industrial scale. Benjamin saw the two possibilities as competing, and he thought the outcome would be decided politically rather than technologically.

Benjamin saw this transformation as politically ambiguous. On one hand, the destruction of aura was democratising: mass culture gave ordinary people access to images and experiences previously reserved for elites. Film, in particular, created a new form of collective experience — audiences shared emotions simultaneously, creating what Benjamin called a "distraction" that was actually a new form of perception. The idea of distraction is easy to misread. Benjamin did not mean that audiences were inattentive; he meant that film engages attention in a different mode, habitual, collective, constantly shifting. Architecture, he noted, has always been received in this way: we absorb it by using it rather than by contemplating it. Film, he argued, trains perception for the pace of modern life.

On the other hand, mechanical reproduction made art available for political manipulation. Fascism, Benjamin noted, aestheticised politics — turning war and violence into spectacle. Communism, he countered, should politicise art — turning aesthetic experience into a tool for social transformation. Benjamin's essay, written as fascism swept Europe, remains a warning about the political uses of mass culture. The essay's ending is famous and contested. Fascism, Benjamin wrote, aestheticises politics, turning war into a spectacle, while communism responds by politicising art. The formula is too neat for the history that followed, but the warning is not: images can be mobilised for domination, and the machinery of reproduction makes that mobilisation cheap.`,
    passageAnnotations: [
      { id: 'sp16-a1', type: 'claim', text: "What is lost, Benjamin argued, is not the image itself but the ritual and authority that surrounded the original.", note: "Core argument: mechanical reproduction destroys not the image, but the ritual and authority of the original" },
      { id: 'sp16-a2', type: 'evidence', text: "A photograph of the Mona Lisa can be reproduced millions of times, placed in textbooks, projected on screens, printed on coffee mugs.", note: "Evidence: the infinite reproduction of photographs of the Mona Lisa" },
      { id: 'sp16-a3', type: 'keyword', text: 'aura', note: "Key concept: aura — Benjamin's description of the uniqueness of the original" },
      { id: 'sp16-a4', type: 'attitude', text: "Fascism, Benjamin noted, aestheticised politics — turning war and violence into spectacle.", note: "Author's attitude: fascism aestheticizes politics; communism should politicize art" },
    ],
    items: [
      {
        id: 'sp16-q1', kind: 'choice', stem: 'Benjamin\'s concept of "aura" refers to:',
        options: [
          { id: 'A', text: 'the physical glow of a painting under museum lighting' },
          { id: 'B', text: 'the sense of distance, authority, and presence surrounding an original artwork' },
          { id: 'C', text: 'the market value of a rare painting' },
          { id: 'D', text: 'the emotional response of the viewer' },
        ],
        correctIds: ['B'],
        analysis: "Paragraph 2 \"a sense of distance, authority, and presence that surrounded the original like an invisible halo\" — aura is the original's sense of authority and distance.",
        distractors: [
          { optionId: 'A', type: "Literal misreading", why: "aura is not physical light, but a spiritual dimension" },
        ],
        vocabNotes: ["aura n. aura", "ubiquitous adj. ubiquitous"],
        score: 2,
      },
      {
        id: 'sp16-q2', kind: 'choice', stem: 'Benjamin saw mechanical reproduction as politically ambiguous because:',
        options: [
          { id: 'A', text: 'it made art more expensive and exclusive' },
          { id: 'B', text: 'it could both democratise culture and enable political manipulation' },
          { id: 'C', text: 'it destroyed all forms of artistic expression' },
          { id: 'D', text: 'it was only available to the wealthy' },
        ],
        correctIds: ['B'],
        analysis: "Paragraph 4 \"the destruction of aura was democratising\" + final paragraph \"mechanical reproduction made art available for political manipulation\" — both democratization and manipulation.",
        distractors: [
          { optionId: 'A', type: "Opposite meaning", why: "Reproduction makes art cheaper and more widespread, not more expensive" },
        ],
        vocabNotes: ["aestheticise v. to aestheticize", "distraction n. distraction"],
        score: 2,
      },
      {
        id: 'sp16-q3', kind: 'choice', stem: 'The essay was written as a warning about:',
        options: [
          { id: 'A', text: 'the decline of traditional art schools' },
          { id: 'B', text: 'the political uses of mass culture under fascism' },
          { id: 'C', text: 'the superiority of photography over painting' },
          { id: 'D', text: 'the need to preserve all original artworks' },
        ],
        correctIds: ['B'],
        analysis: "Final paragraph \"Fascism...aestheticised politics — turning war and violence into spectacle\" + \"written as fascism swept Europe\" — a warning about fascism's use of mass culture.",
        distractors: [
          { optionId: 'D', type: "Over-inference", why: "Benjamin is not calling for the protection of the original, but analyzing the political impact of reproduction" },
        ],
        vocabNotes: ["manipulation n. manipulation", "spectacle n. spectacle"],
        score: 2,
      },
    
      {
        id: 'sp16-q4', kind: 'choice', stem: 'Benjamin\'s notion of \'aura\' is best captured by',
        options: [
          { id: 'A', text: 'the market value of an artwork' },
          { id: 'B', text: 'the authority lent by an object\'s unique place in time and space' },
          { id: 'C', text: 'the technical quality of a reproduction' },
          { id: 'D', text: 'the emotional response of a viewer' },
        ],
        correctIds: ['B'],
        analysis: 'The passage defines the aura negatively as what disappears when an object is copied, and positively as the here and now of the original, its history, its wear and its place.',
        distractors: [
          { optionId: 'A', type: "Concept substitution", why: 'Price is a market fact; aura is about uniqueness and its authority.' },
          { optionId: 'D', type: "Over-inference", why: 'The aura belongs to the object\'s presence, not to a viewer\'s feelings.' },
        ],
        vocabNotes: ['aura n. the authority of an original\'s unique presence', 'reproduction n. a copy made by technical means'],
        score: 2,
      },
      {
        id: 'sp16-q5', kind: 'choice', stem: 'In the passage, \'distraction\' is used to describe',
        options: [
          { id: 'A', text: 'a failure of attention' },
          { id: 'B', text: 'a mode of collective, habitual attention' },
          { id: 'C', text: 'political propaganda' },
          { id: 'D', text: 'the loss of memory' },
        ],
        correctIds: ['B'],
        analysis: 'The passage warns that the word is easy to misread: Benjamin did not mean inattention but a different mode, habitual and collective, compared to the way architecture is absorbed by use.',
        distractors: [
          { optionId: 'A', type: "Surface reading", why: 'The passage explicitly denies that the term means inattentiveness.' },
          { optionId: 'C', type: "Misattribution", why: 'Propaganda belongs to the closing discussion of politics, not to the term itself.' },
        ],
        vocabNotes: ['distraction n. a mode of dispersed, habitual attention', 'habitual adj. done by repeated use rather than deliberate focus'],
        score: 2,
      },
    ],
    tips: ["Understand Benjamin's core distinction: aura (original) vs reproduction (de-ritualization)", "Note \"political ambiguity\" — the same technology can both democratize and be manipulated"],
    vocabNotes: ["aura n. aura", "ubiquitous adj. ubiquitous", "aestheticise v. to aestheticize", "spectacle n. spectacle", "manipulation n. manipulation"],
  },

  // ════════════════════════════════════════════════════════
  // 17. Zhuangzi dreams of a butterfly: philosophy of mind
  // ════════════════════════════════════════════════════════
  {
    id: 'sp-17',
    type: 'reading',
    source: 'builtin',
    sourceLabel: 'Philosophy Now',
    title: 'Zhuangzi\'s Butterfly: Philosophy of Mind',
    suggestedMinutes: 5,
    passage: `The most famous passage in the Zhuangzi — one of the foundational texts of Chinese philosophy — is disarmingly brief: "Once Zhuangzi dreamt he was a butterfly, a butterfly flitting and fluttering around, happy with himself and doing as he pleased. He didn't know he was Zhuangzi. Suddenly he woke up and there he was, solid and unmistakable Zhuangzi. But he didn't know if he was Zhuangzi who had dreamt he was a butterfly, or a butterfly dreaming he was Zhuangzi." The passage comes from the second chapter of the Zhuangzi, 'Discussion on Making All Things Equal', one of the most playful and least systematic texts in the classical Chinese canon. The butterfly is not presented as a paradox to be solved but as an experience to be honoured: a moment of uncertainty that the text refuses to resolve. The chapter's Chinese title, Qiwulun, is usually rendered as the equality of things and opinions, and the butterfly story is its most famous illustration of that equality.

This parable, written around the fourth century BCE, anticipates questions that Western philosophy would not seriously address for two millennia. It is, on one reading, about the problem of other minds: how can we know that our experience of being conscious is not an illusion? Descartes would ask a similar question in 1641 — "How do I know I am not dreaming?" — but Zhuangzi goes further. Descartes concluded that he could be certain of his own existence (cogito ergo sum); Zhuangzi offers no such certainty. The comparison with Descartes is instructive but imperfect. Descartes used doubt as a tool to reach certainty; Zhuangzi uses it to loosen the grip of certainty. The Zhuangzi's method is literary and ironic, telling stories that undermine the teller, and its aim is not a proof but a change in how one lives with uncertainty.

The parable also raises the question of personal identity. If Zhuangzi can be a butterfly in his dream, and a butterfly can be Zhuangzi in its dream, then the boundary between self and other, between dreaming and waking, is not as stable as we assume. The Buddhist tradition, which influenced and was influenced by Daoism, would develop this insight into the doctrine of anatta — the absence of a fixed, permanent self. The Buddhist doctrine of anatta is not identical to Zhuangzi's insight, but the two traditions share a suspicion of the fixed self. The Daoist image is transformation rather than emptiness: things turn into one another, and the boundaries between kinds are provisional. The butterfly is not a symbol of nothingness but of the fluency of being. For the Daoist, the boundary between species is a matter of perspective rather than a fact about the world.

Western philosophers have struggled with the same puzzle. Daniel Dennett has argued that consciousness is a kind of "user illusion" — a convenient fiction that the brain tells itself. Thomas Metzinger has proposed that the self is a "transparent self-model" — a representation so convincing that we cannot see through it. These ideas echo Zhuangzi's intuition that the self is not a thing but a process — not a butterfly or a philosopher, but the dreaming itself. The modern versions of the argument differ in method but converge on the conclusion. Dennett's user illusion is a claim about how the brain constructs a self-model; Metzinger's transparent self-model is a claim about why the model is invisible. Both treat the self as an achievement of processing rather than a substance, a view that would have been intelligible to Zhuangzi.

Zhuangzi's genius was to present these insights not as abstract arguments but as a story — a story that, like a dream, slips through your fingers the moment you try to grasp it. The refusal to conclude is the point. Where a Western dialogue would end with a proposition, the Zhuangzi ends with an image that keeps moving. The reader is left in the same position as the dreamer: unable to decide, and therefore forced to notice that a decision was expected.`,
    passageAnnotations: [
      { id: 'sp17-a1', type: 'claim', text: "he didn't know if he was Zhuangzi who had dreamt he was a butterfly, or a butterfly dreaming he was Zhuangzi", note: "Core argument: the boundary between self and other is unstable" },
      { id: 'sp17-a2', type: 'evidence', text: "Descartes would ask a similar question in 1641 — \"How do I know I am not dreaming?\" — but Zhuangzi goes further.", note: "Comparative evidence: the similarities and transcendence of Descartes and Zhuangzi" },
      { id: 'sp17-a3', type: 'keyword', text: 'personal identity', note: "Key concept: personal identity — what is the essence of the self" },
      { id: 'sp17-a4', type: 'attitude', text: 'the self is not a thing but a process — not a butterfly or a philosopher, but the dreaming itself', note: "Author's attitude: the self is not a substance, but a process" },
    ],
    items: [
      {
        id: 'sp17-q1', kind: 'choice', stem: 'The passage suggests that Zhuangzi\'s parable anticipates Western philosophy by:',
        options: [
          { id: 'A', text: 'several years' },
          { id: 'B', text: 'several centuries' },
          { id: 'C', text: 'about two thousand years' },
          { id: 'D', text: 'exactly the same time' },
        ],
        correctIds: ['C'],
        analysis: "Paragraph 2 \"anticipates questions that Western philosophy would not seriously address for two millennia\" — Zhuangzi was two thousand years ahead of the West.",
        distractors: [
          { optionId: 'B', type: "Degree error", why: "Not a few hundred years, but two thousand years" },
        ],
        vocabNotes: ["anticipate v. to anticipate", "millennia n. millennia (plural)"],
        score: 2,
      },
      {
        id: 'sp17-q2', kind: 'choice', stem: 'Zhuangzi goes further than Descartes because:',
        options: [
          { id: 'A', text: 'Zhuangzi was a more skilled writer' },
          { id: 'B', text: 'Zhuangzi did not even conclude that he could be certain of his own existence' },
          { id: 'C', text: 'Descartes was a Christian and Zhuangzi was not' },
          { id: 'D', text: 'Zhuangzi lived in a different country' },
        ],
        correctIds: ['B'],
        analysis: "Paragraph 2 \"Descartes concluded that he could be certain of his own existence; Zhuangzi offers no such certainty\" — Zhuangzi did not even arrive at the certainty of \"I think, therefore I am.\"",
        distractors: [
          { optionId: 'A', type: "Irrelevant option", why: "Writing technique is not a measure of philosophical depth" },
        ],
        vocabNotes: ["cogito ergo sum I think, therefore I am (Latin)"],
        score: 2,
      },
      {
        id: 'sp17-q3', kind: 'choice', stem: 'The final paragraph suggests that Zhuangzi\'s genius lies in:',
        options: [
          { id: 'A', text: 'using logical arguments to prove his point' },
          { id: 'B', text: 'presenting philosophical insights as a story rather than abstract argument' },
          { id: 'C', text: 'writing in a language that is easy to translate' },
          { id: 'D', text: 'being the first philosopher to discuss dreams' },
        ],
        correctIds: ['B'],
        analysis: "Final paragraph \"Zhuangzi's genius was to present these insights not as abstract arguments but as a story\" — expressing philosophical insight through story rather than abstract argument.",
        distractors: [
          { optionId: 'A', type: "Opposite meaning", why: "Zhuangzi precisely does not use logical argument, but parable" },
        ],
        vocabNotes: ["anatta n. anatta (Buddhist term)", "transparent adj. transparent"],
        score: 2,
      },
    
      {
        id: 'sp17-q4', kind: 'choice', stem: 'The author\'s comparison of Zhuangzi with Descartes suggests that',
        options: [
          { id: 'A', text: 'both sought certainty through doubt' },
          { id: 'B', text: 'they use doubt for opposite purposes: one to secure certainty, the other to loosen it' },
          { id: 'C', text: 'Descartes was influenced by Daoism' },
          { id: 'D', text: 'Zhuangzi anticipated modern physics' },
        ],
        correctIds: ['B'],
        analysis: 'The passage says Descartes used doubt as a tool to reach certainty while Zhuangzi uses it to loosen the grip of certainty, and that the Zhuangzi refuses to resolve the question.',
        distractors: [
          { optionId: 'A', type: "Degree error", why: 'The comparison turns on a difference, not a shared aim.' },
          { optionId: 'C', type: "Unsupported claim", why: 'No influence is claimed; the two are compared for contrast.' },
        ],
        vocabNotes: ['scepticism n. the attitude of doubting claims to knowledge', 'cogito n. Descartes\' \'I think\', the basis of his certainty'],
        score: 2,
      },
      {
        id: 'sp17-q5', kind: 'choice', stem: 'The word \'provisional\' in the third paragraph most nearly means',
        options: [
          { id: 'A', text: 'temporary and subject to revision' },
          { id: 'B', text: 'legally binding' },
          { id: 'C', text: 'carefully measured' },
          { id: 'D', text: 'traditionally accepted' },
        ],
        correctIds: ['A'],
        analysis: 'The sentence says the boundaries between kinds are provisional, in contrast with the fixed distinctions the passage is questioning.',
        distractors: [
          { optionId: 'B', type: "Literal misreading", why: 'The legal sense does not fit a discussion of species boundaries.' },
          { optionId: 'D', type: "Opposite meaning", why: 'Provisional means open to revision, not settled by tradition.' },
        ],
        vocabNotes: ['provisional adj. temporary, subject to later change', 'boundary n. a dividing line between categories'],
        score: 2,
      },
    ],
    tips: ["Understand the core difference between Zhuangzi and Descartes: Descartes found certainty, Zhuangzi did not", "Note the core view of modern philosophy of mind that \"the self is not a substance, but a process\""],
    vocabNotes: ["anticipate v. to anticipate", "millennia n. millennia", "anatta n. anatta", "cogito ergo sum I think, therefore I am", "transparent adj. transparent"],
  },

  // ════════════════════════════════════════════════════════
  // 18. The Ship of Theseus: what makes you you?
  // ════════════════════════════════════════════════════════
  {
    id: 'sp-18',
    type: 'reading',
    source: 'builtin',
    sourceLabel: 'BBC Culture',
    title: 'The Ship of Theseus: What Makes You You?',
    suggestedMinutes: 5,
    passage: `The Ship of Theseus is one of the oldest thought experiments in Western philosophy. Plutarch, writing in the first century CE, told the story of a ship preserved by the Athenians as a memorial to their hero Theseus. Over the years, as its wooden planks rotted, each was replaced with new timber. Eventually, every original piece had been swapped out. The question: was it still the same ship? Plutarch's account is brief, and he reports the puzzle rather than solving it. The Athenians kept the ship as a relic, replacing decayed timber so that it could remain on display, a practice that turned the memorial into a process. The philosophical question is whether the practice preserved the ship or merely its shape.

The problem deepens when Plutarch adds a twist: what if someone collected all the old, discarded planks and reassembled them into a ship? Which one is the "real" Ship of Theseus — the one in the harbour, or the one made from the original parts? Hobbes took up the puzzle in 'Leviathan' and drew a political moral: if the ship can be rebuilt from old planks, then identity is a matter of convention rather than substance. His answer, roughly, is that the ship is whatever the community agrees to call the ship. Identity becomes a social fact, not a physical one. The puzzle has a legal analogue: courts routinely decide whether a rebuilt or renamed entity is the same legal person, and they rely on continuity of purpose rather than continuity of matter.

This puzzle has been debated for two thousand years because it exposes a fundamental problem with our concept of identity. We intuitively feel that things — and people — persist through time. You are the same person you were ten years ago, despite the fact that nearly every cell in your body has been replaced. But on what basis do we make this claim? Not physical continuity, since your matter has changed. Not psychological continuity, since your memories, beliefs, and desires have also changed. The cellular fact is real: most of the body's cells are replaced over years, and the atoms are exchanged even faster. Yet nobody seriously doubts that they are the same person. The puzzle is not about matter but about the criterion we use, and the fact that we use several criteria which happen to conflict in the imagined cases.

The philosopher John Locke proposed that personal identity is rooted in consciousness — specifically, in memory. You are the same person as your ten-year-old self because you remember being that child. But this solution creates its own puzzles: if you develop amnesia and forget your childhood entirely, do you cease to be the same person? And what about false memories — if you vividly "remember" events that never happened, does that make them part of your identity? Locke's memory criterion was an attempt to make identity depend on psychology rather than substance. Reid's objection is the strongest: the brave officer who remembers his boyhood but not his own later deeds would, on Locke's account, be both the same and not the same as the boy. The criterion seems to fail exactly where it is needed. Reid's objection is often summarised as the brave officer paradox, and it remains the standard test for any psychological criterion.

Derek Parfit, perhaps the most important philosopher of personal identity in the twentieth century, argued that the question itself is confused. There is no deep fact about whether you are "the same person" — there is only psychological continuity and connectedness, which come in degrees. Identity, Parfit concluded, is not what matters. What matters is survival — the continuation of your experiences, values, and relationships, even if the "you" that carries them is not, in any metaphysically robust sense, the same entity. Parfit's conclusion was radical and, he insisted, liberating. If identity is not what matters, then the fear of death may be misplaced, and the concern we have for our future selves may be better understood as concern for a successor. His arguments are contested, but the question they raise is not: what, exactly, are we trying to preserve when we try to preserve ourselves?`,
    passageAnnotations: [
      { id: 'sp18-a1', type: 'claim', text: 'Identity, Parfit concluded, is not what matters. What matters is survival — the continuation of your experiences, values, and relationships', note: "Core argument: identity does not matter; what matters is continuity" },
      { id: 'sp18-a2', type: 'evidence', text: 'nearly every cell in your body has been replaced', note: "Physical evidence: almost all human body cells are replaced" },
      { id: 'sp18-a3', type: 'keyword', text: 'Ship of Theseus', note: "Key concept: the Ship of Theseus — one of the oldest thought experiments" },
      { id: 'sp18-a4', type: 'attitude', text: "the question itself is confused. There is no deep fact about whether you are \"the same person", note: "Author's attitude: the question itself is confused; there is no deep fact about identity" },
    ],
    items: [
      {
        id: 'sp18-q1', kind: 'choice', stem: 'The Ship of Theseus thought experiment raises the problem of:',
        options: [
          { id: 'A', text: 'whether ancient ships should be preserved' },
          { id: 'B', text: 'how identity persists through material change' },
          { id: 'C', text: 'whether Athenians were good sailors' },
          { id: 'D', text: 'how to build ships from old materials' },
        ],
        correctIds: ['B'],
        analysis: "Paragraph 2 \"it exposes a fundamental problem with our concept of identity\" — the Ship of Theseus reveals the problem of how identity persists through material change.",
        distractors: [
          { optionId: 'A', type: "Literal misreading", why: "It is not about cultural relic preservation, it is about the philosophy of identity." },
        ],
        vocabNotes: ["plank n. a plank", "persist v. to continue to exist"],
        score: 2,
      },
      {
        id: 'sp18-q2', kind: 'choice', stem: 'Locke\'s theory of personal identity based on memory faces the problem that:',
        options: [
          { id: 'A', text: 'memory is always perfectly accurate' },
          { id: 'B', text: 'amnesia would seem to destroy personal identity' },
          { id: 'C', text: 'everyone has the same memories' },
          { id: 'D', text: 'memory cannot be scientifically measured' },
        ],
        correctIds: ['B'],
        analysis: "Paragraph 4 \"if you develop amnesia and forget your childhood entirely, do you cease to be the same person?\" — forgetting seems to destroy identity.",
        distractors: [
          { optionId: 'A', type: "Opposite meaning", why: "The article mentions false memories to show that memory is not always accurate." },
        ],
        vocabNotes: ["amnesia n. amnesia", "psychological adj. psychological"],
        score: 2,
      },
      {
        id: 'sp18-q3', kind: 'choice', stem: 'Parfit argued that what matters for personal identity is:',
        options: [
          { id: 'A', text: 'having the same physical body' },
          { id: 'B', text: 'having the same soul' },
          { id: 'C', text: 'psychological continuity and connectedness, not strict identity' },
          { id: 'D', text: 'being remembered by others' },
        ],
        correctIds: ['C'],
        analysis: "Final paragraph \"There is only psychological continuity and connectedness, which come in degrees\" — psychological continuity and connectedness, not strict identity.",
        distractors: [
          { optionId: 'A', type: "Concept substitution", why: "Parfit explicitly denies that the physical body is the basis of identity." },
        ],
        vocabNotes: ["metaphysically adv. metaphysically", "continuity n. continuity"],
        score: 2,
      },
    
      {
        id: 'sp18-q4', kind: 'choice', stem: 'Parfit\'s conclusion implies that',
        options: [
          { id: 'A', text: 'personal identity is a matter of degree of psychological continuity' },
          { id: 'B', text: 'identity is determined by the body' },
          { id: 'C', text: 'memory is irrelevant to survival' },
          { id: 'D', text: 'the puzzle has no solution' },
        ],
        correctIds: ['A'],
        analysis: 'The passage says Parfit held that there is no deep fact about sameness, only psychological continuity and connectedness, which come in degrees, and that identity is not what matters.',
        distractors: [
          { optionId: 'B', type: "Opposite meaning", why: 'Parfit\'s view is the opposite of bodily identity.' },
          { optionId: 'C', type: "Over-inference", why: 'He keeps psychological continuity; he denies that it amounts to strict identity.' },
        ],
        vocabNotes: ['psychological continuity n. the connectedness of memories and traits over time', 'degrees n. levels of a property rather than all-or-nothing'],
        score: 2,
      },
      {
        id: 'sp18-q5', kind: 'choice', stem: 'The \'brave officer paradox\' is used to show that',
        options: [
          { id: 'A', text: 'memory is unreliable' },
          { id: 'B', text: 'the memory criterion can conflict with itself across a life' },
          { id: 'C', text: 'soldiers age faster than civilians' },
          { id: 'D', text: 'identity is a legal fiction' },
        ],
        correctIds: ['B'],
        analysis: 'The passage presents Reid\'s objection: the officer remembers his boyhood but not his later deeds, so on Locke\'s criterion he would be both the same and not the same as the boy.',
        distractors: [
          { optionId: 'A', type: "Over-inference", why: 'The paradox is about the criterion\'s consistency, not about memory\'s accuracy.' },
          { optionId: 'D', type: "Unsupported claim", why: 'Legal fictions are mentioned elsewhere; the paradox concerns metaphysical identity.' },
        ],
        vocabNotes: ['criterion n. a standard by which something is judged', 'paradox n. a case that yields contradictory conclusions'],
        score: 2,
      },
    ],
    tips: ["Understand Parfit's core distinction: identity vs survival.", "Note the two-layer dilemma of the thought experiment: the replaced ship vs the reassembled ship."],
    vocabNotes: ["plank n. a plank", "persist v. to continue to exist", "amnesia n. amnesia", "continuity n. continuity", "metaphysically adv. metaphysically"],
  },

  // ════════════════════════════════════════════════════════
  // 19. Bayes: reasoning under uncertainty
  // ════════════════════════════════════════════════════════
  {
    id: 'sp-19',
    type: 'reading',
    source: 'builtin',
    sourceLabel: 'Nautilus',
    title: 'Thomas Bayes: Reasoning Under Uncertainty',
    suggestedMinutes: 5,
    passage: `Thomas Bayes was an eighteenth-century English minister whose most famous work was published after his death. His essay, "An Essay towards solving a Problem in the Doctrine of Chances," introduced a formula that would eventually reshape statistics, artificial intelligence, and our understanding of rational thought itself. Bayes never published the essay himself. It was found among his papers and communicated to the Royal Society by his friend Richard Price in 1763. The theorem's modern form, and much of its early development, came independently from Pierre-Simon Laplace, who used it to estimate the masses of planets and the reliability of testimony.

Bayes' theorem addresses a simple but profound problem: how should we update our beliefs when we encounter new evidence? The formula is elegant: the probability of a hypothesis given the evidence equals the probability of the evidence given the hypothesis, multiplied by the prior probability of the hypothesis, divided by the total probability of the evidence. In symbols: P(H|E) = P(E|H) × P(H) / P(E). The formula is a consequence of the definition of conditional probability, and it is simple enough to derive in a few lines. Its difficulty is not mathematical but conceptual: it requires that prior probabilities be assigned, and there is no universally accepted rule for doing so. That requirement is the source of both its power and its controversy.

The key insight is the prior — the probability you assign to a hypothesis before seeing the evidence. Bayesian reasoning is not purely objective; it starts with a subjective estimate and revises it. If you believe strongly that it will rain tomorrow (high prior), a partly cloudy sky (weak evidence) will not change your mind much. If you are neutral on the question (moderate prior), the same evidence will shift your belief more significantly. The choice of prior is the Bayesian's burden and the frequentist's objection. Laplace's principle of insufficient reason assigned equal probabilities to unknown cases; later statisticians found it inconsistent, and modern practice uses reference priors, empirical priors or hierarchical models. The debate about objectivity in statistics is, in large part, a debate about where priors come from.

This framework has revolutionary implications for medicine, law, and everyday reasoning. Consider a medical test for a rare disease. The test is 99% accurate. You test positive. What is the probability you actually have the disease? Most people — including many doctors — answer 99%. But if the disease affects only one in ten thousand people, Bayes' theorem shows the actual probability is less than 1%. The base rate (the prior) matters enormously. The medical test example is the classic illustration of the base-rate fallacy, documented by Kahneman and Tversky in the 1970s. The result is counterintuitive because the mind attends to the test's accuracy and neglects the prevalence of the disease. The same structure explains why screening programmes for rare conditions produce many false positives, and why that fact must be communicated carefully.

Bayesian reasoning also explains why conspiracy theories are so persistent. When someone is deeply committed to a hypothesis (extremely high prior), no amount of evidence can shift their belief significantly. Every piece of counter-evidence is reinterpreted as further confirmation — the government is covering up the truth, which proves the conspiracy is real. Bayesian updating, taken to extremes, can become a trap: the stronger your prior, the less evidence matters. The conspiracy example is a warning about belief revision, not an argument against caution. A high prior is sometimes justified, and evidence is sometimes weak. The pathology is the refusal to revise at all, the conversion of a prior into an axiom. Bayesian reasoning cannot cure that, but it can make the refusal visible.

Bayes' theorem was largely ignored for two centuries. Today, it powers spam filters, search engines, medical diagnostics, and machine learning — a formula ahead of its time. The computational barrier was formidable: exact Bayesian inference is intractable for most real models. The development of Markov chain Monte Carlo methods in the late twentieth century, and of variational inference since, made approximate Bayesian analysis practical. The revival is recent, and its consequences are still unfolding.`,
    passageAnnotations: [
      { id: 'sp19-a1', type: 'claim', text: 'Bayesian reasoning is not purely objective; it starts with a subjective estimate and revises it', note: "Core argument: Bayesian reasoning starts from subjective priors and then updates." },
      { id: 'sp19-a2', type: 'evidence', text: "if the disease affects only one in ten thousand people, Bayes' theorem shows the actual probability is less than 1", note: "Mathematical evidence: the true positive rate of a rare disease test is far lower than intuition suggests." },
      { id: 'sp19-a3', type: 'keyword', text: 'prior', note: "Key concept: prior probability — a subjective estimate before seeing evidence." },
      { id: 'sp19-a4', type: 'attitude', text: 'the stronger your prior, the less evidence matters', note: "Author's attitude: the stronger the prior, the less important the evidence (both an advantage and a trap)." },
    ],
    items: [
      {
        id: 'sp19-q1', kind: 'choice', stem: 'The key insight of Bayesian reasoning is:',
        options: [
          { id: 'A', text: 'probability is always objective' },
          { id: 'B', text: 'our beliefs should be updated based on prior probability and new evidence' },
          { id: 'C', text: 'mathematics cannot be applied to real-world problems' },
          { id: 'D', text: 'all medical tests are unreliable' },
        ],
        correctIds: ['B'],
        analysis: "Paragraph 2 \"how should we update our beliefs when we encounter new evidence\" + formula P(H|E) = P(E|H) × P(H) / P(E) — the core is updating beliefs based on priors and new evidence.",
        distractors: [
          { optionId: 'A', type: "Opposite meaning", why: "Bayesian reasoning precisely acknowledges that probability is subjective (the prior)." },
        ],
        vocabNotes: ["prior n. prior", "posterior n. posterior"],
        score: 2,
      },
      {
        id: 'sp19-q2', kind: 'choice', stem: 'In the medical test example, why is the actual probability of having the disease less than 1%?',
        options: [
          { id: 'A', text: 'because the test is not actually 99% accurate' },
          { id: 'B', text: 'because the base rate of the disease is very low (one in ten thousand)' },
          { id: 'C', text: 'because doctors make calculation errors' },
          { id: 'D', text: 'because the patient is lying about symptoms' },
        ],
        correctIds: ['B'],
        analysis: "Paragraph 4 \"if the disease affects only one in ten thousand people\" — an extremely low base rate (prior) causes the true positive rate to be far lower than the test accuracy.",
        distractors: [
          { optionId: 'A', type: "Unsupported claim", why: "The test accuracy is indeed 99%; the problem lies in the base rate." },
        ],
        vocabNotes: ["base rate n. base rate", "diagnostics n. diagnostics"],
        score: 2,
      },
      {
        id: 'sp19-q3', kind: 'choice', stem: 'The passage suggests that conspiracy theories persist because:',
        options: [
          { id: 'A', text: 'conspiracy theorists are unintelligent' },
          { id: 'B', text: 'extremely strong priors make evidence nearly irrelevant to belief updating' },
          { id: 'C', text: 'there is always some evidence for conspiracy theories' },
          { id: 'D', text: 'Bayesian reasoning does not apply to social phenomena' },
        ],
        correctIds: ['B'],
        analysis: "Paragraph 5 \"When someone is deeply committed to a hypothesis (extremely high prior), no amount of evidence can shift their belief significantly\" — an extremely strong prior makes evidence almost irrelevant.",
        distractors: [
          { optionId: 'A', type: "Irrelevant option", why: "The article is not criticizing the intelligence of conspiracy theorists." },
        ],
        vocabNotes: ["reinterpret v. to reinterpret", "counter-evidence n. counter-evidence"],
        score: 2,
      },
    
      {
        id: 'sp19-q4', kind: 'choice', stem: 'The medical-test example implies that a positive result on a highly accurate test',
        options: [
          { id: 'A', text: 'guarantees that the disease is present' },
          { id: 'B', text: 'may still leave the disease unlikely if its base rate is very low' },
          { id: 'C', text: 'is meaningless' },
          { id: 'D', text: 'should be ignored' },
        ],
        correctIds: ['B'],
        analysis: 'The passage shows that when a disease affects one in ten thousand, a 99 per cent accurate positive result still leaves the actual probability below one per cent; the prior matters.',
        distractors: [
          { optionId: 'A', type: "Opposite meaning", why: 'The example is designed to refute exactly that intuition.' },
          { optionId: 'C', type: "Degree error", why: 'The result is informative; it is simply weaker than it seems.' },
        ],
        vocabNotes: ['base rate n. the prevalence of a condition in a population', 'false positive n. a positive result in the absence of the condition'],
        score: 2,
      },
      {
        id: 'sp19-q5', kind: 'choice', stem: 'In Bayesian reasoning, the \'prior\' refers to',
        options: [
          { id: 'A', text: 'the probability assigned before seeing the evidence' },
          { id: 'B', text: 'the evidence collected first' },
          { id: 'C', text: 'the accuracy of the test' },
          { id: 'D', text: 'the final conclusion' },
        ],
        correctIds: ['A'],
        analysis: 'The passage defines it as the probability you assign to a hypothesis before seeing the evidence, which the evidence then revises.',
        distractors: [
          { optionId: 'B', type: "Concept substitution", why: 'The prior is a belief, not a piece of evidence.' },
          { optionId: 'D', type: "Opposite meaning", why: 'The posterior, not the prior, is the revised conclusion.' },
        ],
        vocabNotes: ['prior n. a probability held before new evidence', 'posterior n. the revised probability after evidence'],
        score: 2,
      },
    ],
    tips: ["Understand the core of the Bayesian formula: P(H|E) = P(E|H) × P(H) / P(E).", "Note the dual nature of the prior: it is both the starting point of rationality and a possible source of bias."],
    vocabNotes: ["prior n. prior", "posterior n. posterior", "base rate n. base rate", "diagnostics n. diagnostics", "reinterpret v. to reinterpret"],
  },

  // ════════════════════════════════════════════════════════
  // 20. Taleb: the black swan
  // ════════════════════════════════════════════════════════
  {
    id: 'sp-20',
    type: 'reading',
    source: 'builtin',
    sourceLabel: 'Financial Times',
    title: 'The Black Swan: Nassim Taleb on the Limits of Prediction',
    suggestedMinutes: 5,
    passage: `For centuries, Europeans believed that all swans were white. It was a certainty grounded in millennia of observation — every swan ever recorded was white. Then, in 1697, Dutch explorers discovered black swans in Australia. A single observation destroyed a universal claim. The black swan was already a Latin proverb, used to describe something presumed not to exist. The Dutch explorer Willem de Vlamingh is usually credited with the 1697 sighting in Western Australia, and the birds became evidence that a universal claim had been too confidently made.

Nassim Nicholas Taleb borrowed this image for his 2007 book "The Black Swan," which argues that history is dominated by rare, unpredictable events that we rationalise only after they occur. The fall of the Berlin Wall, the rise of the internet, the 2008 financial crisis — all were "black swans": events that were extreme outliers, carried massive impact, and were retrospectively explained as inevitable. Taleb's book appeared in 2007, a year before the crisis that made its argument famous. He had been arguing for years that financial models underestimated tail risk, and the crisis gave his critique an audience. The book's success owes as much to timing as to originality: the ideas were in the air, but Taleb packaged them for a general reader.

Taleb identifies three characteristics of black swans. First, they are outliers — they lie outside the realm of regular expectations. Second, they carry extreme impact. Third, we concoct explanations for them after the fact, creating the illusion that they were predictable. This third characteristic is the most dangerous: our narrative fallacy — the tendency to construct stories that make the past seem orderly — blinds us to the role of randomness. The narrative fallacy is closely related to what psychologists call hindsight bias: once an event has occurred, we overestimate how predictable it was. The two together produce a false sense of understanding, and that sense is dangerous because it discourages preparation for the unexpected. The remedy is not to predict better but to build systems that can survive being wrong.

The problem, Taleb argues, is that we use the wrong tools to predict the future. Bell curves and Gaussian distributions work well for "mediocristan" — a world where individual events cluster around the average. Height, weight, and blood pressure all follow bell curves. But wealth, book sales, and social media followers belong to "extremistan" — a world where a single outlier can dominate the entire distribution. In extremistan, the bell curve is not just inaccurate but dangerous, because it systematically underestimates the probability of extreme events. The distinction between mediocristan and extremistan is a distinction between thin-tailed and fat-tailed distributions. In a thin-tailed world, the average is representative and outliers are rare; in a fat-tailed world, the average may be dominated by a single observation. Taleb's claim is that the domains that matter most for modern life, finance, technology and pandemics, are fat-tailed.

Taleb's practical advice is to build systems that are "antifragile" — not merely robust (able to withstand shocks) but actually strengthened by them. A fragile system breaks under stress; a robust system survives; an antifragile system improves. The human immune system, evolution, and the scientific method are all antifragile: they benefit from disorder. Antifragility is the constructive part of the argument. A system that benefits from volatility needs exposure to small stressors, redundancy and optionality, the freedom to take advantage of upside without being destroyed by downside. The barbell strategy, which combines extreme safety with small speculative bets, is the practical version of the idea.

"The Black Swan" is ultimately a book about epistemic humility — the recognition that we know less than we think, and that the most important events are precisely those we cannot predict. The book has been criticised for repetition, for overstating the unpredictability of events, and for the difficulty of testing its claims. Its defence is that it is not a predictive theory but a guide to living with prediction's limits, a modern version of an old sceptical tradition, written in the language of trading floors.`,
    passageAnnotations: [
      { id: 'sp20-a1', type: 'claim', text: 'history is dominated by rare, unpredictable events that we rationalise only after they occur', note: "Core argument: history is dominated by rare, unpredictable events." },
      { id: 'sp20-a2', type: 'evidence', text: "The fall of the Berlin Wall, the rise of the internet, the 2008 financial crisis — all were \"black swans", note: "Evidence: the fall of the Berlin Wall, the rise of the Internet, the 2008 financial crisis." },
      { id: 'sp20-a3', type: 'keyword', text: 'black swan', note: "Key concept: black swan — extreme, unpredictable, and rationalized after the fact." },
      { id: 'sp20-a4', type: 'attitude', text: 'the most important events are precisely those we cannot predict', note: "Author's attitude: the most important events are precisely the ones we cannot predict." },
    ],
    items: [
      {
        id: 'sp20-q1', kind: 'choice', stem: 'Taleb defines a "black swan" event as one that:',
        options: [
          { id: 'A', text: 'is predicted by experts before it happens' },
          { id: 'B', text: 'is an extreme outlier with massive impact that is retrospectively explained as inevitable' },
          { id: 'C', text: 'follows a normal distribution' },
          { id: 'D', text: 'only occurs in financial markets' },
        ],
        correctIds: ['B'],
        analysis: "Paragraph 2 \"events that were extreme outliers, carried massive impact, and were retrospectively explained as inevitable\" — the three characteristics of a black swan.",
        distractors: [
          { optionId: 'A', type: "Opposite meaning", why: "Black swans are precisely unpredictable." },
        ],
        vocabNotes: ["outlier n. outlier", "retrospectively adv. retrospectively"],
        score: 2,
      },
      {
        id: 'sp20-q2', kind: 'choice', stem: 'The distinction between "mediocristan" and "extremistan" means that:',
        options: [
          { id: 'A', text: 'bell curves work well for all types of data' },
          { id: 'B', text: 'some domains are dominated by averages while others are dominated by extreme outliers' },
          { id: 'C', text: 'height and wealth follow the same distribution' },
          { id: 'D', text: 'extremistan is a real country' },
        ],
        correctIds: ['B'],
        analysis: "Paragraph 4 \"Height, weight, and blood pressure all follow bell curves. But wealth, book sales...belong to extremistan\" — the two worlds follow different distributions.",
        distractors: [
          { optionId: 'A', type: "Opposite meaning", why: "Taleb explicitly says that the bell curve in extremistan is \"not only inaccurate but dangerous.\"" },
        ],
        vocabNotes: ["Gaussian adj. Gaussian", "distribution n. distribution"],
        score: 2,
      },
      {
        id: 'sp20-q3', kind: 'choice', stem: 'An "antifragile" system is one that:',
        options: [
          { id: 'A', text: 'breaks under stress' },
          { id: 'B', text: 'survives stress unchanged' },
          { id: 'C', text: 'is actually strengthened by stress and disorder' },
          { id: 'D', text: 'avoids all forms of stress' },
        ],
        correctIds: ['C'],
        analysis: "Paragraph 5 \"an antifragile system improves...The human immune system, evolution, and the scientific method are all antifragile: they benefit from disorder\" — antifragile systems benefit from disorder.",
        distractors: [
          { optionId: 'B', type: "Concept substitution", why: "robust means unaffected, while antifragile means growing stronger under pressure." },
        ],
        vocabNotes: ["antifragile adj. antifragile", "epistemic adj. epistemic"],
        score: 2,
      },
    
      {
        id: 'sp20-q4', kind: 'choice', stem: 'Taleb\'s distinction between mediocristan and extremistan implies that',
        options: [
          { id: 'A', text: 'bell curves are useless everywhere' },
          { id: 'B', text: 'the choice of statistical model should depend on whether a domain is thin- or fat-tailed' },
          { id: 'C', text: 'wealth is more predictable than height' },
          { id: 'D', text: 'averages are always misleading' },
        ],
        correctIds: ['B'],
        analysis: 'The passage says bell curves work for mediocristan and fail for extremistan, and that in extremistan the curve is not just inaccurate but dangerous.',
        distractors: [
          { optionId: 'A', type: "Degree error", why: 'The passage says bell curves work well in mediocristan; the claim is domain-specific.' },
          { optionId: 'C', type: "Opposite meaning", why: 'Wealth belongs to extremistan, the less predictable domain.' },
        ],
        vocabNotes: ['fat-tailed adj. having more extreme values than a normal distribution', 'mediocristan n. Taleb\'s term for thin-tailed domains'],
        score: 2,
      },
      {
        id: 'sp20-q5', kind: 'choice', stem: 'The term \'antifragile\' describes a system that',
        options: [
          { id: 'A', text: 'resists shocks without change' },
          { id: 'B', text: 'is strengthened by stress' },
          { id: 'C', text: 'is immune to failure' },
          { id: 'D', text: 'avoids all risk' },
        ],
        correctIds: ['B'],
        analysis: 'The passage distinguishes fragile, robust and antifragile: the first breaks, the second survives, and the third improves under stress, as the immune system and evolution do.',
        distractors: [
          { optionId: 'A', type: "Concept substitution", why: 'That describes robustness, which the passage explicitly distinguishes from antifragility.' },
          { optionId: 'C', type: "Over-inference", why: 'Antifragile systems can still fail; they benefit from small stressors, not immunity to all harm.' },
        ],
        vocabNotes: ['antifragile adj. benefiting from shocks and volatility', 'robust adj. able to withstand stress without being strengthened'],
        score: 2,
      },
    ],
    tips: ["Understand Taleb's three-level distinction: fragile → robust → antifragile.", "Note the core difference between mediocristan and extremistan."],
    vocabNotes: ["outlier n. outlier", "retrospectively adv. retrospectively", "antifragile adj. antifragile", "epistemic adj. epistemic", "narrative fallacy n. narrative fallacy"],
  },
]
