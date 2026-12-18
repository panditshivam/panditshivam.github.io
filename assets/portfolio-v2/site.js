"use strict";
{
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const fine = matchMedia("(hover: hover) and (pointer: fine)").matches;
  const esc = (t) => String(t).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);

  const cases = {"graphrag": {"category": "KNOWLEDGE SYSTEMS / CODE & THEORY", "title": "Connecting the dots. Grounding the answer.", "body": "<h3>The challenge</h3><p>Enterprise questions often require evidence spread across documents and relationships. An answer needs both the right context and a way to trace it back to its sources.</p><h3>My contribution</h3><p>I architected an enterprise GraphRAG platform combining entity and relationship extraction, knowledge graphs, semantic traversal, and vector retrieval for grounded multi-hop reasoning with source traceability.</p><p>I built a formal evaluation framework that separates retrieval quality from answer quality, includes adversarial and out-of-scope cases, and supports iterative grounding improvements.</p><h3>Selected outcomes</h3><ul><li>89% multi-hop fact recovery versus 53% for a leading enterprise benchmark.</li><li>2.9× faster average inference on the comparison benchmark.</li><li>Internal evaluation quality improved from 43.1% to 54.6%, with zero confirmed hallucinations in the reported evaluation after tuning.</li></ul><p class=\"dialog-note\">The comparison covered 22 ground-truth questions across six categories. Results describe this internal evaluation; they do not imply that the system cannot hallucinate outside it. The internal quality score is a separate evaluation metric.</p>"}, "decisions": {"category": "DECISION INTELLIGENCE / CODE & THEORY", "title": "From market signals to better decisions.", "body": "<h3>The challenge</h3><p>Commercial teams need recommendations that account for customer behavior, market signals, margins, and operational constraints—and explanations they can question.</p><h3>My contribution</h3><p>I architected a production pricing engine covering approximately $1.6B in trailing-12-month revenue, built on approximately $8.8B in historical transactions. The system combines feature engineering, comparable-price logic, recency weighting, conversion adjustments, and commercial guardrails.</p><p>I designed an agentic “Explain the Price” layer using model outputs, costs, discounts, order-size adjustments, and active experiments. It supports follow-up questions on comparable deals and win likelihood.</p><h3>Selected outcomes</h3><ul><li>Controlled experiments contributed $13.5M+ in estimated annualized margin impact across eight tests.</li><li>A temporally validated, 31-feature churn model flagged approximately 2,430 at-risk customers per quarter.</li><li>A separate economic signal pipeline connected 52 external indicators to end-market analysis.</li></ul><p class=\"dialog-note\">Revenue figures describe engine coverage and historical data scope. Margin impact is an annualized estimate from controlled experiments, not a statement of realized cash earnings. The chart is illustrative.</p>"}, "voice": {"category": "MULTILINGUAL AI / STEALTH STARTUP", "title": "Less lost in translation. More human connection.", "body": "<h3>The challenge</h3><p>Language can become a barrier to a phone conversation, accessing a service, or bringing a small business into digital commerce.</p><h3>My contribution</h3><p>As co-founder and CTO of a stealth startup, I co-founded and engineered a mobile-to-mobile, real-time voice translation platform. I also led ONDC and Bhashini integrations and voice-assisted merchant onboarding.</p><h3>Selected outcomes</h3><ul><li>Approximately 0.45-second latency and 3,000+ bilingual calls during pilot programs.</li><li>Translation systems across Hindi, Tamil, Bengali, and Gujarati with 20% higher fluency against baseline benchmarks.</li><li>Merchant onboarding workflows supporting 500+ sellers and reducing listing time by 40%.</li><li>Winner of the ONDC-Bhashini Sprint 2024; runner-up at Bhashini Velocity 2024.</li></ul><p class=\"dialog-note\">Reported outcomes reflect specific pilots, deployments, and baseline comparisons described in my professional profile.</p>"}, "content": {"category": "CONTENT INTELLIGENCE / CODE & THEORY", "title": "More context. Less manual curation.", "body": "<h3>The challenge</h3><p>Finding relevant stories across a multi-million-article corpus requires more than keyword matches. Editorial workflows need context from entities, external trends, relationships, and geography.</p><h3>My contribution</h3><p>I led the architecture of a production content-intelligence platform combining semantic retrieval, embeddings, ANN/vector search, lexical retrieval, ranking, recommendations, entity intelligence, and geospatial signals.</p><p>I designed LLM-assisted retrieval augmentation, tagging, drafting support, and distribution workflows, connecting structured and unstructured data on a managed cloud data and ML stack.</p><h3>Production discipline</h3><ul><li>Hybrid retrieval and recommendation workflows reduced manual curation by 50%+.</li><li>Prompt/version control, evaluation, tracing, observability, and regression checks supported reliable operations.</li></ul><p class=\"dialog-note\">The diagram illustrates the workflow. It does not display client documents or proprietary implementation details.</p>"}, "vision": {"category": "GENERATIVE VISION / CODE & THEORY", "title": "Creative control. Production discipline.", "body": "<h3>The challenge</h3><p>Node-based generative workflows are useful for exploration. Production services also need modular interfaces, traceable intermediate artifacts, controlled configurations, and repeatable evaluation.</p><h3>My contribution</h3><p>I re-engineered generative workflows into modular Python services using Stable Diffusion XL, LoRA, IP-Adapter, SAM-HQ, and GroundingDINO for image-conditioned generation, segmentation, and controllable multimodal workflows.</p><h3>Engineering for production</h3><ul><li>Separated generation and segmentation stages into services with explicit inputs and outputs.</li><li>Added stage-level tracing and artifact validation to inspect intermediate results.</li><li>Introduced model/config versioning, deterministic controls, and regression checks to support reproducibility and production readiness.</li></ul><p class=\"dialog-note\">The card illustrates the processing stages rather than a generated client asset.</p>"}, "health": {"category": "HEALTHCARE AI / APPLIED RESEARCH", "title": "Earlier signals. More informed care.", "body": "<h3>The research question</h3><p>Can longitudinal corneal tomography help identify keratoconus progression earlier and support more informed clinical decisions?</p><h3>My contribution</h3><p>At Techsophy, I collaborated with clinicians at a leading eye hospital to develop CNN-based progression models using tomography data from 1,200+ subjects. The work combined medical-image modeling, longitudinal validation, demographic analysis, and explainable ML.</p><h3>Research direction</h3><p>The work supported progression prediction up to approximately 500 days in advance within the research setting. My ongoing Ph.D. focus extends this interest to explainable multimodal AI for clinically safe decision-support systems.</p><p><a href=\"https://pubmed.ncbi.nlm.nih.gov/35343267/\" target=\"_blank\" rel=\"noopener noreferrer\">Read the KEDOP publication ↗</a></p><p class=\"dialog-note\">This is a summary of research, not a clinical tool or an independently validated claim of prospective clinical performance.</p>"}};
  let posts = [{"s":"dev","u":"https://dev.to/panditshivam/opencode-moved-to-rune-keep-its-web-ui-cache-headers-intact-lgc","t":"OpenCode moved to Rune. Keep its Web UI cache headers intact.","tags":["webdev","python","tutorial"],"d":"2026-12-18","i":""},{"s":"dev","u":"https://dev.to/panditshivam/why-molmo-3-splits-an-image-location-into-base-256-digits-4l2j","t":"Why Molmo 3 splits an image location into base-256 digits","tags":["machinelearning","python","ai"],"d":"2026-12-18","i":""},{"s":"dev","u":"https://dev.to/panditshivam/mistral-5-nano-has-67b-active-parameters-what-needs-to-fit-in-memory-1ji9","t":"Mistral 5 Nano has 6.7B active parameters. What needs to fit in memory?","tags":["ai","machinelearning","python"],"d":"2026-12-18","i":""},{"s":"dev","u":"https://dev.to/panditshivam/a-build-cache-can-only-reuse-the-pieces-it-can-see-4gcj","t":"A build cache can only reuse the pieces it can see","tags":["programming","devops","python"],"d":"2026-12-17","i":""},{"s":"dev","u":"https://dev.to/panditshivam/gemini-live-duplex-1-makes-the-playback-queue-part-of-the-conversation-22ef","t":"Gemini Live Duplex 1 makes the playback queue part of the conversation","tags":["ai","python","architecture"],"d":"2026-12-17","i":""},{"s":"dev","u":"https://dev.to/panditshivam/tokenizers-v1-editing-the-configuration-does-not-update-the-encoder-553d","t":"Tokenizers v1: editing the configuration does not update the encoder","tags":["python","tutorial","machinelearning"],"d":"2026-12-17","i":""},{"s":"dev","u":"https://dev.to/panditshivam/your-grpo-batch-can-be-busy-and-still-have-no-reward-contrast-5d4k","t":"Your GRPO batch can be busy and still have no reward contrast","tags":["machinelearning","python","ai"],"d":"2026-12-09","i":"assets/articles/grpo-flat-reward-groups/reward-contrast.png"},{"s":"dev","u":"https://dev.to/panditshivam/specter3s-ranking-score-and-corpus-recall-answer-different-questions-19co","t":"SPECTER3's ranking score and corpus recall answer different questions","tags":["machinelearning","python","ai"],"d":"2026-12-09","i":"assets/articles/specter3-ranking-retrieval-boundary/candidate-flow.png"},{"s":"dev","u":"https://dev.to/panditshivam/before-copying-new-ssh-host-keys-check-what-your-client-can-parse-2425","t":"Before copying new SSH host keys, check what your client can parse","tags":["security","devops","tutorial"],"d":"2026-12-09","i":"assets/articles/ssh-known-hosts-parser-boundary/parser-boundary.png"},{"s":"dev","u":"https://dev.to/panditshivam/nvdriver-has-two-version-settings-for-a-reason-329j","t":"nvdriver has two version settings for a reason","tags":["rust","opensource","programming"],"d":"2026-12-01","i":""},{"s":"dev","u":"https://dev.to/panditshivam/your-http-parser-must-give-the-body-its-bytes-back-5eip","t":"Your HTTP parser must give the body its bytes back","tags":["python","testing","programming"],"d":"2026-12-01","i":""},{"s":"dev","u":"https://dev.to/panditshivam/averaging-multimodal-queries-needs-a-zero-vector-rule-2npj","t":"Averaging multimodal queries needs a zero-vector rule","tags":["machinelearning","python","learning"],"d":"2026-12-01","i":""},{"s":"dev","u":"https://dev.to/panditshivam/the-cursor-moved-why-did-the-terminal-view-stay-still-1b4b","t":"The cursor moved. Why did the terminal view stay still?","tags":["javascript","testing","programming"],"d":"2026-11-30","i":""},{"s":"dev","u":"https://dev.to/panditshivam/passing-code-can-still-contain-a-broken-explanation-fi8","t":"Passing code can still contain a broken explanation","tags":["testing","python","ai"],"d":"2026-11-30","i":""},{"s":"dev","u":"https://dev.to/panditshivam/conflicting-chess-labels-are-a-target-design-decision-1820","t":"Conflicting chess labels are a target-design decision","tags":["machinelearning","python","learning"],"d":"2026-11-30","i":""},{"s":"dev","u":"https://dev.to/panditshivam/peat-gives-settings-changes-their-own-rollout-56oh","t":"Peat gives settings changes their own rollout","tags":["kubernetes","devops","postgres"],"d":"2026-11-29","i":""},{"s":"dev","u":"https://dev.to/panditshivam/int8-inference-needs-an-order-of-operations-4bcc","t":"INT8 inference needs an order of operations","tags":["machinelearning","python","programming"],"d":"2026-11-29","i":""},{"s":"dev","u":"https://dev.to/panditshivam/when-lower-makes-a-sqlite-search-miss-its-own-text-5g4d","t":"When LOWER makes a SQLite search miss its own text","tags":["database","python","sql"],"d":"2026-11-29","i":""},{"s":"dev","u":"https://dev.to/panditshivam/before-adding-another-iterator-bound-check-the-compiler-version-4oin","t":"Before adding another Iterator bound, check the compiler version","tags":["rust","programming","testing"],"d":"2026-11-28","i":""},{"s":"dev","u":"https://dev.to/panditshivam/build-the-public-graph-from-allowed-fields-1d3n","t":"Build the public graph from allowed fields","tags":["privacy","python","ai"],"d":"2026-11-28","i":""},{"s":"dev","u":"https://dev.to/panditshivam/a-cheap-database-branch-still-needs-an-isolation-rule-4bn6","t":"A cheap database branch still needs an isolation rule","tags":["database","python","algorithms"],"d":"2026-11-28","i":""},{"s":"dev","u":"https://dev.to/panditshivam/a-shared-swarm-reward-cannot-tell-you-who-helped-1b5m","t":"A shared swarm reward cannot tell you who helped","tags":["ai","machinelearning","python"],"d":"2026-11-27","i":""},{"s":"dev","u":"https://dev.to/panditshivam/what-does-a-parse-throughput-number-actually-include-122e","t":"What does a Parse throughput number actually include?","tags":["ai","performance","python"],"d":"2026-11-27","i":""},{"s":"dev","u":"https://dev.to/panditshivam/two-token-rates-two-different-winners-2kle","t":"Two token rates, two different winners","tags":["ai","performance","machinelearning"],"d":"2026-11-27","i":""},{"s":"dev","u":"https://dev.to/panditshivam/a-correct-research-answer-can-come-from-the-wrong-files-49bm","t":"A correct research answer can come from the wrong files","tags":["ai","python","security"],"d":"2026-11-26","i":""},{"s":"dev","u":"https://dev.to/panditshivam/speculative-decoding-changes-how-many-experts-touch-memory-4eik","t":"Speculative decoding changes how many experts touch memory","tags":["machinelearning","ai","python"],"d":"2026-11-26","i":""},{"s":"dev","u":"https://dev.to/panditshivam/your-voice-agent-found-passages-did-it-find-the-right-ones-29k7","t":"Your voice agent found passages. Did it find the right ones?","tags":["ai","python","testing"],"d":"2026-11-26","i":""},{"s":"dev","u":"https://dev.to/panditshivam/before-a-rust-rewrite-stop-adding-cumulative-profile-times-4h2b","t":"Before a Rust rewrite, stop adding cumulative profile times","tags":["python","performance","programming"],"d":"2026-11-25","i":""},{"s":"dev","u":"https://dev.to/panditshivam/microducks-controller-has-two-clocks-keep-both-in-the-logs-oan","t":"Microduck's controller has two clocks. Keep both in the logs.","tags":["robotics","machinelearning","python"],"d":"2026-11-25","i":""},{"s":"dev","u":"https://dev.to/panditshivam/bonsai-25-count-the-packing-bits-before-you-budget-memory-9l1","t":"Bonsai 2.5: count the packing bits before you budget memory","tags":["machinelearning","ai","python"],"d":"2026-11-25","i":""},{"s":"dev","u":"https://dev.to/panditshivam/gpui-has-a-new-repo-check-the-package-source-before-switching-22f6","t":"GPUI has a new repo. Check the package source before switching.","tags":["rust","opensource","programming"],"d":"2026-11-24","i":""},{"s":"dev","u":"https://dev.to/panditshivam/a-point-tracker-can-get-the-coordinates-right-and-still-lose-jaccard-51h","t":"A point tracker can get the coordinates right and still lose Jaccard","tags":["machinelearning","programming","python"],"d":"2026-11-24","i":""},{"s":"dev","u":"https://dev.to/panditshivam/test-the-grader-before-you-trust-the-agent-score-3pp","t":"Test the grader before you trust the agent score","tags":["ai","python","testing"],"d":"2026-11-24","i":""},{"s":"dev","u":"https://dev.to/panditshivam/when-a-robot-misses-the-stack-which-model-needs-fixing-59i4","t":"When a robot misses the stack, which model needs fixing?","tags":["ai","robotics","machinelearning"],"d":"2026-11-06","i":""},{"s":"dev","u":"https://dev.to/panditshivam/two-speech-models-can-tie-overall-and-serve-different-audiences-337o","t":"Two speech models can tie overall and serve different audiences","tags":["ai","machinelearning","python"],"d":"2026-11-06","i":""},{"s":"dev","u":"https://dev.to/panditshivam/widening-an-unleash-rollout-should-keep-the-people-already-in-2e0l","t":"Widening an Unleash rollout should keep the people already in","tags":["javascript","tutorial","testing"],"d":"2026-11-06","i":""},{"s":"dev","u":"https://dev.to/panditshivam/the-lemmings-demo-makes-each-line-of-text-a-platform-n97","t":"The Lemmings demo makes each line of text a platform","tags":["javascript","css","webdev"],"d":"2026-11-05","i":""},{"s":"dev","u":"https://dev.to/panditshivam/my-first-phonon-wav-with-the-model-and-language-pinned-49g6","t":"My first Phonon WAV, with the model and language pinned","tags":["ai","python","tutorial"],"d":"2026-11-05","i":""},{"s":"dev","u":"https://dev.to/panditshivam/go-json-v2-when-an-empty-patch-stops-being-empty-564m","t":"Go JSON v2: when an empty patch stops being empty","tags":["go","json","testing"],"d":"2026-11-05","i":""},{"s":"dev","u":"https://dev.to/panditshivam/statebenchs-matched-traces-make-a-better-reading-test-m8c","t":"StateBench’s matched traces make a better reading test","tags":["ai","machinelearning","python"],"d":"2026-11-04","i":"assets/articles/statebench-matched-traces/assignment-matrix.png"},{"s":"dev","u":"https://dev.to/panditshivam/two-coroutines-one-journal-a-restate-restart-demo-46fp","t":"Two coroutines, one journal: a Restate restart demo","tags":["typescript","javascript","tutorial"],"d":"2026-11-04","i":"assets/articles/restate-coroutine-restart/recovery-lanes.png"},{"s":"dev","u":"https://dev.to/panditshivam/updating-rustup-1293-while-keeping-the-compiler-fixed-3p5n","t":"Updating Rustup 1.29.3 while keeping the compiler fixed","tags":["rust","tutorial","programming"],"d":"2026-11-04","i":"assets/articles/rustup-manager-update/version-tracks.png"},{"s":"dev","u":"https://dev.to/panditshivam/what-counts-as-feedback-in-weight-space-programming-5gc4","t":"What counts as feedback in weight-space programming?","tags":["ai","machinelearning","llm"],"d":"2026-11-03","i":"assets/articles/weight-space-feedback/feedback-loop.png"},{"s":"dev","u":"https://dev.to/panditshivam/defining-revenue-for-an-sql-agent-one-row-at-a-time-a4h","t":"Defining revenue for an SQL agent, one row at a time","tags":["sql","database","ai"],"d":"2026-11-03","i":"assets/articles/revenue-metric-grain/order-grain.png"},{"s":"dev","u":"https://dev.to/panditshivam/a-small-temperature-alarm-in-toit-20-41fk","t":"A small temperature alarm in Toit 2.0","tags":["programming","iot","tutorial"],"d":"2026-11-03","i":"assets/articles/toit-temperature-alarm/alarm-trace.png"},{"s":"dev","u":"https://dev.to/panditshivam/the-smaller-token-bill-can-buy-fewer-working-builds-13h1","t":"The smaller token bill can buy fewer working builds","tags":["ai","testing","python"],"d":"2026-11-02","i":"assets/articles/agent-success-ledger/success-ledger.png"},{"s":"dev","u":"https://dev.to/panditshivam/my-parser-read-past-the-input-addresssanitizer-stayed-quiet-4mbi","t":"My parser read past the input. AddressSanitizer stayed quiet.","tags":["c","testing","debugging"],"d":"2026-11-02","i":"assets/articles/asan-logical-input/input-boundary.png"},{"s":"dev","u":"https://dev.to/panditshivam/nibnib-says-4bpp-the-file-still-has-a-header-56e4","t":"Nibnib says 4bpp. The file still has a header.","tags":["rust","programming","tutorial"],"d":"2026-11-02","i":"assets/articles/nibnib-file-overhead/round-trip.png"},{"s":"dev","u":"https://dev.to/panditshivam/hackertubes-biggest-recommendation-choice-happens-before-the-feed-nk8","t":"HackerTube’s biggest recommendation choice happens before the feed","tags":["ai","machinelearning","webdev"],"d":"2026-11-01","i":"media/hackertube-candidate-pool/candidate-funnel.png"},{"s":"dev","u":"https://dev.to/panditshivam/boolean-neurons-work-the-input-boundary-is-where-it-gets-interesting-37d0","t":"Boolean neurons work. The input boundary is where it gets interesting.","tags":["machinelearning","python","computerscience"],"d":"2026-11-01","i":"media/boolean-neuron-boundary/input-boundary.png"},{"s":"dev","u":"https://dev.to/panditshivam/omnidiff-in-scripts-a-changed-file-can-still-exit-successfully-1502","t":"OmniDiff in scripts: a changed file can still exit successfully","tags":["git","rust","testing"],"d":"2026-11-01","i":"media/omnidiff-exit-codes/return-codes.png"},{"s":"dev","u":"https://dev.to/panditshivam/granite-switch-411-check-the-release-tag-before-loading-weights-18g","t":"Granite Switch 4.1.1: check the release tag before loading weights","tags":["ai","python","machinelearning"],"d":"2026-10-31","i":"media/granite-switch-release-tag/revision-check.png"},{"s":"dev","u":"https://dev.to/panditshivam/prosperos-useful-timeout-trick-keep-the-command-return-a-handle-5ac3","t":"Prospero’s useful timeout trick: keep the command, return a handle","tags":["ai","programming","testing"],"d":"2026-10-31","i":"media/prospero-command-handle/lifecycle.png"},{"s":"dev","u":"https://dev.to/panditshivam/i-made-a-graveyard-for-deleted-code-one-of-the-ghosts-wasnt-dead-11i1","t":"I made a graveyard for deleted code. One of the ghosts wasn’t dead.","tags":["devchallenge","hf26challenge","ai"],"d":"2026-10-30","i":""},{"s":"dev","u":"https://dev.to/panditshivam/i-changed-the-rows-postgresqls-statistics-still-remembered-them-4k38","t":"I changed the rows. PostgreSQL's statistics still remembered them.","tags":["postgres","database","sql"],"d":"2026-10-30","i":"media/postgres-stale-statistics/states.png"},{"s":"dev","u":"https://dev.to/panditshivam/a-climate-csv-can-parse-perfectly-and-still-mean-the-wrong-thing-2cdb","t":"A climate CSV can parse perfectly and still mean the wrong thing","tags":["python","datascience","ai"],"d":"2026-10-30","i":"media/science-csv-contract/contract.png"},{"s":"dev","u":"https://dev.to/panditshivam/mistral-large-4-makes-two-different-sparse-choices-40ce","t":"Mistral Large 4 makes two different sparse choices","tags":["ai","machinelearning","python"],"d":"2026-10-30","i":"media/mistral-two-sparsities/two-axes.png"},{"s":"dev","u":"https://dev.to/panditshivam/ghostlight-archive-follow-a-thought-through-a-haunted-house-4dl0","t":"Ghostlight Archive: three lost memories, one very stubborn ghost","tags":["devchallenge","hf26challenge","javascript"],"d":"2026-10-29","i":"media/ghostlight-archive/ghostlight-game.png"},{"s":"dev","u":"https://dev.to/panditshivam/mqtt-delivered-the-message-did-the-database-commit-4n34","t":"MQTT delivered the message. Did the database commit?","tags":["mqtt","python","testing"],"d":"2026-10-29","i":"media/mqtt-commit-gap/commit-gap.png"},{"s":"dev","u":"https://dev.to/panditshivam/the-words-can-be-right-while-the-meeting-is-wrong-3c98","t":"The words can be right while the meeting is wrong","tags":["python","machinelearning","ai"],"d":"2026-10-29","i":"media/nemotron-speaker-metric/speaker-lanes.png"},{"s":"dev","u":"https://dev.to/panditshivam/your-trace-ui-can-hide-a-secret-that-sqlite-still-stores-2kho","t":"Your trace UI can hide a secret that SQLite still stores","tags":["python","security"],"d":"2026-10-28","i":"assets/articles/trace-canary-storage/figure.png"},{"s":"dev","u":"https://dev.to/panditshivam/before-trusting-a-novelty-judge-count-the-verdicts-that-move-5752","t":"Before trusting a novelty judge, count the verdicts that move","tags":["python","machinelearning"],"d":"2026-10-28","i":"assets/articles/novelty-judge-flips/figure.png"},{"s":"dev","u":"https://dev.to/panditshivam/lfm3s-small-backbone-still-has-a-growing-kv-cache-14g1","t":"LFM3’s small backbone still has a growing KV cache","tags":["huggingface","python"],"d":"2026-10-28","i":"assets/articles/lfm3-kv-budget/figure.png"},{"s":"dev","u":"https://dev.to/panditshivam/what-the-vkore-npu-release-lets-you-check-3abo","t":"What the VKORE NPU release lets you check","tags":["machinelearning","ai"],"d":"2026-10-27","i":"assets/articles/vkore-evaluation-boundary/figure.png"},{"s":"dev","u":"https://dev.to/panditshivam/decisionformer-has-two-confidence-fields-check-which-one-you-are-thresholding-58go","t":"DecisionFormer has two confidence fields. Check which one you are thresholding.","tags":["machinelearning","python","ai"],"d":"2026-10-27","i":"assets/articles/decisionformer-confidence-contract/figure.png"},{"s":"dev","u":"https://dev.to/panditshivam/a-hugging-face-download-should-leave-a-receipt-28h5","t":"A Hugging Face download should leave a receipt","tags":["huggingface","python"],"d":"2026-10-27","i":"assets/articles/hf-download-receipt/figure.png"},{"s":"dev","u":"https://dev.to/panditshivam/paperpilot-runs-locally-your-agent-still-has-a-data-boundary-51b9","t":"PaperPilot runs locally. Your agent still has a data boundary.","tags":["ai","privacy","opensource"],"d":"2026-10-26","i":"assets/articles/paperpilot-local-boundary/local-tool-agent-boundary.png"},{"s":"dev","u":"https://dev.to/panditshivam/sixteen-jax-devices-on-a-cpu-and-one-gradient-bug-worth-finding-25f6","t":"Sixteen JAX devices on a CPU, and one gradient bug worth finding","tags":["python","machinelearning","tutorial"],"d":"2026-10-26","i":"assets/articles/jax-cpu-gradient-mesh/gradient-reduction.png"},{"s":"dev","u":"https://dev.to/panditshivam/the-first-llm-router-metric-i-check-is-the-missing-row-count-2c6m","t":"The first LLM router metric I check is the missing-row count","tags":["ai","machinelearning","python"],"d":"2026-10-26","i":"assets/articles/router-collapse-audit/coverage-and-concentration.png"},{"s":"dev","u":"https://dev.to/panditshivam/litpivot-makes-a-quiet-research-bug-visible-the-metric-can-outlive-the-idea-51ck","t":"LitPivot makes a quiet research bug visible: the metric can outlive the idea","tags":["ai","machinelearning","research"],"d":"2026-10-25","i":"assets/articles/litpivot-metric-drift/same-score-different-evidence.png"},{"s":"dev","u":"https://dev.to/panditshivam/claude-can-write-the-proof-you-still-have-to-choose-the-theorem-300a","t":"Claude can write the proof. You still have to choose the theorem.","tags":["python","ai","security"],"d":"2026-10-25","i":"assets/articles/proof-scope-overflow/guard-domain.png"},{"s":"dev","u":"https://dev.to/panditshivam/the-openspec-update-i-want-first-is-the-one-that-writes-nothing-4ejo","t":"The OpenSpec update I want first is the one that writes nothing","tags":["ai","tutorial","opensource"],"d":"2026-10-25","i":"assets/articles/openspec-update-preview/preview-before-replacement.png"},{"s":"dev","u":"https://dev.to/panditshivam/mundo-puts-a-simulator-inside-the-world-model-heres-what-to-inspect-3lbe","t":"Mundo puts a simulator inside the world model. Here’s what to inspect.","tags":["simulation","python","ai"],"d":"2026-10-24","i":"assets/articles/mundo-state-before-pixels/mass-ambiguity.png"},{"s":"dev","u":"https://dev.to/panditshivam/kimi-k31-pro-104b-active-parameters-still-carry-a-28t-backpack-ah6","t":"Kimi K3.1 Pro: 104B active parameters still carry a 2.8T backpack","tags":["python","ai","machinelearning"],"d":"2026-10-24","i":"assets/articles/kimi-moe-memory/weight-payload.png"},{"s":"dev","u":"https://dev.to/panditshivam/mcp-tasks-the-retry-bug-hiding-behind-a-successful-job-1hnh","t":"MCP Tasks: the retry bug hiding behind a successful job","tags":["mcp","python","tutorial"],"d":"2026-10-24","i":"assets/articles/mcp-task-recovery/retry-acceptance.png"},{"s":"dev","u":"https://dev.to/panditshivam/thinkingboxs-2020-column-is-useful-it-still-isnt-a-reliability-guarantee-53pg","t":"ThinkingBox’s 20/20 column is useful. It still isn’t a reliability guarantee.","tags":["machinelearning","ai"],"d":"2026-10-23","i":""},{"s":"dev","u":"https://dev.to/panditshivam/openshells-default-policy-is-only-the-start-of-the-access-story-2bjh","t":"OpenShell’s default policy is only the start of the access story","tags":["ai","security","architecture"],"d":"2026-10-23","i":""},{"s":"dev","u":"https://dev.to/panditshivam/bun-has-a-formatter-now-start-with-the-command-that-writes-nothing-1120","t":"Bun has a formatter now. Start with the command that writes nothing.","tags":["bunjs","javascript","tutorial"],"d":"2026-10-23","i":""},{"s":"dev","u":"https://dev.to/panditshivam/before-copying-googles-rust-rules-read-the-scope-labels-3lm5","t":"Before copying Google's Rust rules, read the scope labels","tags":["rust"],"d":"2026-10-22","i":""},{"s":"dev","u":"https://dev.to/panditshivam/typescript-71-can-check-an-import-attribute-and-still-miss-a-missing-file-53f1","t":"TypeScript 7.1 can check an import attribute and still miss a missing file","tags":["typescript","javascript"],"d":"2026-10-22","i":""},{"s":"dev","u":"https://dev.to/panditshivam/claude-duet-makes-should-i-interrupt-you-a-product-feature-438d","t":"Claude Duet makes “should I interrupt you?” a product feature","tags":["ai","news"],"d":"2026-10-22","i":""},{"s":"dev","u":"https://dev.to/panditshivam/sloth-inbox-let-a-tiny-open-model-sort-the-notes-you-keep-avoiding-5h5i","t":"Sloth Inbox: let a tiny open model sort the notes you keep avoiding","tags":["devchallenge","hf26challenge","ai"],"d":"2026-10-21","i":""},{"s":"dev","u":"https://dev.to/panditshivam/deepinfer-is-open-here-is-where-the-engine-stops-3kfg","t":"DeepInfer is open. Here is where the engine stops.","tags":["ai","opensource","machinelearning"],"d":"2026-10-21","i":""},{"s":"dev","u":"https://dev.to/panditshivam/try-tsrs-without-replacing-your-typescript-build-4mcl","t":"Try tsrs without replacing your TypeScript build","tags":["typescript","rust","tutorial"],"d":"2026-10-21","i":""},{"s":"dev","u":"https://dev.to/panditshivam/gpt-vs-deepseek-vs-gemini-argon-one-ball-three-animations-2bef","t":"GPT vs DeepSeek vs Gemini Argon: one ball, three animations","tags":["ai","javascript","testing"],"d":"2026-10-20","i":""},{"s":"dev","u":"https://dev.to/panditshivam/10x-faster-generation-14x-faster-workflow-a-python-lab-3l0i","t":"10x faster generation, 1.4x faster workflow: a Python lab","tags":["python","performance","asyncio"],"d":"2026-10-20","i":""},{"s":"dev","u":"https://dev.to/panditshivam/deepseek-flash-1017-skips-jinja-read-its-prompts-with-python-hab","t":"DeepSeek Flash 1017 skips Jinja. Read its prompts with Python","tags":["ai","python","opensource"],"d":"2026-10-20","i":""},{"s":"dev","u":"https://dev.to/panditshivam/free-minimax-zero-api-keys-build-a-read-only-sql-report-app-1bj7","t":"Free MiniMax, zero API keys: build a read-only SQL report app","tags":["ai","python","sqlite"],"d":"2026-10-20","i":""},{"s":"dev","u":"https://dev.to/panditshivam/mercury-3-is-fast-your-agent-still-has-to-wait-for-its-tools-116i","t":"Mercury 3 is fast. Your agent still has to wait for its tools.","tags":["ai","machinelearning","programming"],"d":"2026-10-20","i":""},{"s":"dev","u":"https://dev.to/panditshivam/deepseek-flash-1017-check-the-alias-the-harness-and-the-checkpoint-1h7k","t":"DeepSeek Flash 1017: check the alias, the harness and the checkpoint","tags":["ai","opensource","programming"],"d":"2026-10-20","i":""},{"s":"dev","u":"https://dev.to/panditshivam/minimax-m31-flash-is-space-bunny-heres-what-you-can-actually-use-iog","t":"MiniMax M3.1 Flash is Space Bunny. Here’s what you can actually use.","tags":["ai","news","programming"],"d":"2026-10-20","i":""},{"s":"dev","u":"https://dev.to/panditshivam/python-returned-zero-the-coin-model-still-assigned-a-positive-probability-4i9o","t":"Python returned zero. The coin model still assigned a positive probability.","tags":["python","statistics","math"],"d":"2026-10-19","i":"assets/log-likelihood/weights.png"},{"s":"dev","u":"https://dev.to/panditshivam/the-cookie-jar-behind-ab-testing-fishers-test-to-churn-2981","t":"The cookie jar behind A/B testing: Fisher’s test to churn","tags":["statistics","datascience","python"],"d":"2026-10-18","i":"assets/cookie-jar-ab-testing/fisher-tails.png"},{"s":"dev","u":"https://dev.to/panditshivam/probabilities-can-sum-to-one-and-still-describe-the-wrong-experiment-1dl","t":"Probabilities can sum to one and still describe the wrong experiment","tags":["python","scipy","statistics"],"d":"2026-10-18","i":"assets/hypergeometric-support/probability-support.png"},{"s":"dev","u":"https://dev.to/panditshivam/openjev-vs-openai-decisions-fewer-missed-defects-more-false-alarms-4b9a","t":"OpenJev vs OpenAI Decisions: fewer missed defects, more false alarms","tags":["machinelearning"],"d":"2026-10-17","i":"assets/openjev-inspection/accuracy-and-errors.png"},{"s":"dev","u":"https://dev.to/panditshivam/openjev-and-keyword-rules-tied-on-18-issues-the-labels-needed-a-closer-look-an","t":"OpenJev on text and images: a tie, then a scoring surprise","tags":["ai","machinelearning","python"],"d":"2026-10-17","i":""},{"s":"medium","u":"https://medium.com/kritrimlabs-ai/navigating-the-abundance-of-llm-content-a-comprehensive-guide-af41c1224531","t":"Navigating the Abundance of LLM Content","k":"GENERATIVE AI / PERSPECTIVES","d":"","i":""},{"s":"medium","u":"https://panditshivam.medium.com/animatediff-revolutionize-text-to-image-generation-and-animation-33d74920cc11","t":"AnimateDiff: Text-to-Image Generation and Animation","k":"CREATIVE AI / EXPLORATION","d":"","i":""},{"s":"medium","u":"https://medium.com/kritrimlabs-ai/why-is-everyone-talking-about-large-language-models-llms-422d140fafa6","t":"Why Is Everyone Talking About Large Language Models?","k":"MACHINE LEARNING / EXPLAINED","d":"","i":""}];

  /* toast */
  const toast = $("#toast");
  let tt;
  const say = (msg) => { toast.textContent = msg; toast.classList.add("show"); clearTimeout(tt); tt = setTimeout(() => toast.classList.remove("show"), 2600); };

  /* header, progress, active link, glow */
  const top = $("#top"), bar = $("#progress"), links = $("#links"), pill = $(".pill", links);
  const navLinks = $$("a", links);
  const movePill = (a) => {
    if (!a || innerWidth <= 1080) { pill.style.opacity = 0; return; }
    pill.style.left = a.offsetLeft + "px"; pill.style.width = a.offsetWidth + "px"; pill.style.opacity = 1;
  };
  const onScroll = () => {
    const h = document.documentElement.scrollHeight - innerHeight;
    bar.style.transform = `scaleX(${h > 0 ? scrollY / h : 0})`;
    top.classList.toggle("solid", scrollY > 30);
    let cur = null;
    for (const a of navLinks) { const s = $(a.hash); if (s && s.getBoundingClientRect().top < innerHeight * 0.4) cur = a; }
    navLinks.forEach((a) => a.classList.toggle("on", a === cur));
    movePill(cur);
    const tl = $("#tl");
    if (tl) {
      const r = tl.getBoundingClientRect();
      const p = Math.min(1, Math.max(0, (innerHeight * 0.6 - r.top) / r.height));
      tl.style.setProperty("--p", p);
      $$(".job", tl).forEach((j) => j.classList.toggle("lit", j.getBoundingClientRect().top < innerHeight * 0.6));
    }
  };
  addEventListener("scroll", onScroll, { passive: true });
  addEventListener("resize", onScroll);
  onScroll();

  const glow = $("#glow");
  if (fine && !still) {
    addEventListener("pointermove", (e) => { glow.style.opacity = 1; glow.style.left = e.clientX + "px"; glow.style.top = e.clientY + "px"; }, { passive: true });
  }

  /* mobile menu */
  const burger = $("#burger");
  const closeMenu = () => { burger.setAttribute("aria-expanded", "false"); burger.setAttribute("aria-label", "Open menu"); links.classList.remove("open"); };
  burger.addEventListener("click", () => {
    const open = burger.getAttribute("aria-expanded") !== "true";
    burger.setAttribute("aria-expanded", String(open));
    burger.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    links.classList.toggle("open", open);
  });
  navLinks.forEach((a) => a.addEventListener("click", closeMenu));

  /* reveal on scroll + count up */
  const countUp = (el) => {
    const to = +el.dataset.to, dec = +(el.dataset.dec || 0), pre = el.dataset.pre || "", suf = el.dataset.suf || "";
    if (still) return;
    const t0 = performance.now(), dur = 1400;
    const step = (t) => {
      const k = Math.min(1, (t - t0) / dur), e = 1 - (1 - k) ** 3;
      el.textContent = pre + (to * e).toFixed(dec) + suf;
      if (k < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  };
  const io = new IntersectionObserver((ents) => {
    for (const en of ents) {
      if (!en.isIntersecting) continue;
      en.target.classList.add("in");
      $$("[data-to]", en.target).forEach(countUp);
      io.unobserve(en.target);
    }
  }, { threshold: 0.12 });
  $$(".rv, .w").forEach((el) => io.observe(el));

  /* magnetic buttons */
  if (fine && !still) {
    $$(".mag").forEach((b) => {
      b.addEventListener("pointermove", (e) => {
        const r = b.getBoundingClientRect();
        b.style.transform = `translate(${(e.clientX - r.left - r.width / 2) * 0.18}px, ${(e.clientY - r.top - r.height / 2) * 0.3}px)`;
      });
      b.addEventListener("pointerleave", () => (b.style.transform = ""));
    });
  }

  /* rotating role */
  const roles = ["grounded GenAI", "GraphRAG systems", "agentic decision support", "production ML", "explainable multimodal AI"];
  const rot = $("#rot");
  if (!still) {
    let i = 0, n = roles[0].length, del = true;
    const tick = () => {
      const w = roles[i];
      n += del ? -1 : 1;
      rot.textContent = w.slice(0, n);
      let wait = del ? 35 : 60;
      if (!del && n === w.length) { del = true; wait = 2200; }
      else if (del && n === 0) { del = false; i = (i + 1) % roles.length; wait = 300; }
      setTimeout(tick, wait);
    };
    setTimeout(tick, 2400);
  }

  /* hero network */
  const cv = $("#net"), field = cv.parentElement, read = $("#read");
  const ctx = cv.getContext("2d");
  const hubs = [
    { t: "GraphRAG", s: "Knowledge: grounded, traceable answers", x: 0.3, y: 0.32 },
    { t: "Decision intelligence", s: "Reasoning: signals into decisions", x: 0.72, y: 0.38 },
    { t: "Explainable AI", s: "Trust: models people can question", x: 0.34, y: 0.72 },
    { t: "Production ML", s: "Execution: dependable in production", x: 0.7, y: 0.74 },
  ];
  let W = 0, H = 0, dpr = 1, nodes = [], pulses = [], mouse = { x: -1e4, y: -1e4 }, hover = -1;
  const size = () => {
    const r = field.getBoundingClientRect();
    dpr = Math.min(2, devicePixelRatio || 1); W = r.width; H = r.height;
    cv.width = W * dpr; cv.height = H * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const count = Math.round(Math.min(90, (W * H) / 5200));
    nodes = Array.from({ length: count }, () => ({ x: Math.random() * W, y: Math.random() * H, vx: (Math.random() - 0.5) * 0.3, vy: (Math.random() - 0.5) * 0.3, r: 1.2 + Math.random() * 1.8 }));
    hubs.forEach((h) => { h.px = h.x * W; h.py = h.y * H; });
  };
  const ro = new ResizeObserver(size);
  ro.observe(field);
  size();
  const link = Math.max(90, 110);
  const frame = () => {
    ctx.clearRect(0, 0, W, H);
    for (const n of nodes) {
      if (!still) { n.x += n.vx; n.y += n.vy; }
      if (n.x < 0 || n.x > W) n.vx *= -1;
      if (n.y < 0 || n.y > H) n.vy *= -1;
      const dx = n.x - mouse.x, dy = n.y - mouse.y, d = Math.hypot(dx, dy);
      if (d < 120 && d > 0) { n.x += (dx / d) * 1.6; n.y += (dy / d) * 1.6; }
    }
    ctx.lineWidth = 1;
    for (let a = 0; a < nodes.length; a++) {
      for (let b = a + 1; b < nodes.length; b++) {
        const d = Math.hypot(nodes[a].x - nodes[b].x, nodes[a].y - nodes[b].y);
        if (d < link) { ctx.strokeStyle = `rgba(127,214,176,${(1 - d / link) * 0.22})`; ctx.beginPath(); ctx.moveTo(nodes[a].x, nodes[a].y); ctx.lineTo(nodes[b].x, nodes[b].y); ctx.stroke(); }
      }
      for (const h of hubs) {
        const d = Math.hypot(nodes[a].x - h.px, nodes[a].y - h.py);
        if (d < link * 1.4) { ctx.strokeStyle = `rgba(255,91,58,${(1 - d / (link * 1.4)) * 0.28})`; ctx.beginPath(); ctx.moveTo(nodes[a].x, nodes[a].y); ctx.lineTo(h.px, h.py); ctx.stroke(); }
      }
    }
    ctx.strokeStyle = "rgba(238,242,238,.18)";
    ctx.setLineDash([4, 6]);
    for (let a = 0; a < hubs.length; a++) for (let b = a + 1; b < hubs.length; b++) { ctx.beginPath(); ctx.moveTo(hubs[a].px, hubs[a].py); ctx.lineTo(hubs[b].px, hubs[b].py); ctx.stroke(); }
    ctx.setLineDash([]);
    for (const n of nodes) { ctx.fillStyle = "rgba(207,224,216,.75)"; ctx.beginPath(); ctx.arc(n.x, n.y, n.r, 0, 7); ctx.fill(); }
    pulses = pulses.filter((p) => p.k < 1);
    for (const p of pulses) {
      p.k += 0.012;
      const x = p.a.px + (p.b.px - p.a.px) * p.k, y = p.a.py + (p.b.py - p.a.py) * p.k;
      ctx.fillStyle = "#ff5b3a"; ctx.shadowColor = "#ff5b3a"; ctx.shadowBlur = 16;
      ctx.beginPath(); ctx.arc(x, y, 4, 0, 7); ctx.fill(); ctx.shadowBlur = 0;
    }
    const t = performance.now() / 1000;
    hubs.forEach((h, i) => {
      const on = i === hover, r = (on ? 15 : 11) + (still ? 0 : Math.sin(t * 2 + i) * 1.5);
      ctx.fillStyle = "rgba(255,91,58,.16)"; ctx.beginPath(); ctx.arc(h.px, h.py, r * 2.4, 0, 7); ctx.fill();
      ctx.fillStyle = on ? "#ff7457" : "#ff5b3a"; ctx.beginPath(); ctx.arc(h.px, h.py, r, 0, 7); ctx.fill();
      ctx.fillStyle = "#eef2ee"; ctx.font = `600 ${W < 420 ? 12 : 14}px Sora, sans-serif`;
      ctx.textAlign = h.x < 0.5 ? "right" : "left";
      ctx.fillText(h.t, h.px + (h.x < 0.5 ? -r * 2.6 : r * 2.6), h.py + 5);
    });
    if (!still || pulses.length) requestAnimationFrame(frame);
  };
  requestAnimationFrame(frame);
  const hubAt = (x, y) => hubs.findIndex((h) => Math.hypot(h.px - x, h.py - y) < 34);
  const fire = (i) => {
    hubs.forEach((h, j) => { if (j !== i) pulses.push({ a: hubs[i], b: h, k: 0 }); });
    read.innerHTML = `<b>${esc(hubs[i].t)}</b>${esc(hubs[i].s)}`;
    if (still) requestAnimationFrame(frame);
  };
  field.addEventListener("pointermove", (e) => {
    const r = cv.getBoundingClientRect(); mouse.x = e.clientX - r.left; mouse.y = e.clientY - r.top;
    const h = hubAt(mouse.x, mouse.y);
    if (h !== hover) { hover = h; field.style.cursor = h >= 0 ? "pointer" : "default"; if (h >= 0) read.innerHTML = `<b>${esc(hubs[h].t)}</b>${esc(hubs[h].s)}`; }
  });
  field.addEventListener("pointerleave", () => { mouse.x = mouse.y = -1e4; hover = -1; });
  field.addEventListener("click", (e) => {
    const r = cv.getBoundingClientRect(); const i = hubAt(e.clientX - r.left, e.clientY - r.top);
    fire(i >= 0 ? i : Math.floor(Math.random() * hubs.length));
  });
  if (!still) setInterval(() => { if (!document.hidden) pulses.push({ a: hubs[Math.floor(Math.random() * 4)], b: hubs[Math.floor(Math.random() * 4)], k: 0 }); }, 1800);

  /* waveform + pipelines */
  const wave = $("#wave");
  [10, 17, 26, 13, 35, 47, 28, 17, 37, 50, 33, 22, 42, 29, 14, 26, 18, 9].forEach((h, i) => {
    const b = document.createElement("i"); b.style.height = h + "px"; b.style.animationDelay = i * 0.07 + "s"; wave.append(b);
  });
  if (!still) {
    $$(".pipe.cyc").forEach((p, k) => {
      const s = $$("span", p); let i = k;
      setInterval(() => { s.forEach((x, j) => x.classList.toggle("hot", j === i % s.length)); i++; }, 1100);
    });
  }

  /* work cards: spotlight, tilt, filter */
  const cards = $$(".w");
  cards.forEach((c) => {
    c.addEventListener("pointermove", (e) => {
      const r = c.getBoundingClientRect(), x = e.clientX - r.left, y = e.clientY - r.top;
      c.style.setProperty("--mx", x + "px"); c.style.setProperty("--my", y + "px");
      if (fine && !still) { c.style.setProperty("--rx", ((y / r.height - 0.5) * -4).toFixed(2) + "deg"); c.style.setProperty("--ry", ((x / r.width - 0.5) * 5).toFixed(2) + "deg"); }
    });
    c.addEventListener("pointerleave", () => { c.style.setProperty("--rx", "0deg"); c.style.setProperty("--ry", "0deg"); });
  });
  const fbtns = $$("[data-filter]");
  const filter = (btn) => {
    const go = () => {
      fbtns.forEach((b) => { b.classList.toggle("on", b === btn); b.setAttribute("aria-pressed", String(b === btn)); });
      let n = 0;
      cards.forEach((c) => { const show = btn.dataset.filter === "all" || c.dataset.cat === btn.dataset.filter; c.classList.toggle("out", !show); if (show) n++; });
      $("#fstatus").textContent = `${n} case ${n === 1 ? "study" : "studies"} shown.`;
    };
    document.startViewTransition && !still ? document.startViewTransition(go) : go();
  };
  fbtns.forEach((b) => b.addEventListener("click", () => filter(b)));

  /* case drawer */
  const order = cards.map((c) => c.dataset.case);
  const dlg = $("#case");
  let cur = 0, opener = null;
  const show = (i) => {
    cur = (i + order.length) % order.length;
    const c = cases[order[cur]];
    const [a, b] = c.category.split(" / "); const nice = { "CODE & THEORY": "Code & Theory", "STEALTH STARTUP": "Stealth Startup", "APPLIED RESEARCH": "Applied research" }; $("#case-cat").textContent = a.charAt(0) + a.slice(1).toLowerCase() + " · " + (nice[b] || b);
    $("#case-title").textContent = c.title;
    $("#case-body").innerHTML = c.body;
    $(".dbox", dlg).scrollTop = 0;
  };
  cards.forEach((c, i) => c.addEventListener("click", () => { opener = c; show(i); dlg.showModal(); document.body.classList.add("lock"); }));
  $("#cprev").addEventListener("click", () => show(cur - 1));
  $("#cnext").addEventListener("click", () => show(cur + 1));
  dlg.addEventListener("keydown", (e) => { if (e.key === "ArrowRight") show(cur + 1); if (e.key === "ArrowLeft") show(cur - 1); });

  $$("dialog").forEach((d) => {
    d.addEventListener("click", (e) => { if (e.target === d || e.target.closest("[data-close]")) d.close(); });
    d.addEventListener("close", () => { document.body.classList.remove("lock"); if (d === dlg && opener) opener.focus(); });
  });

  /* writing rail */
  const rail = $("#rail"), q = $("#q"), wcount = $("#wcount"), wall = $("#wall");
  const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  const when = (d) => { const m = /^(\d{4})-(\d{2})-(\d{2})/.exec(d || ""); return m ? `${MONTHS[+m[2] - 1]} ${+m[3]}, ${m[1]}` : ""; };
  const label = (p) => p.s === "dev" ? (p.tags || []).slice(0, 2).map((t) => "#" + t).join(" ") : p.k.charAt(0) + p.k.slice(1).toLowerCase();
  const tile = (p) => p.s === "dev" ? ((p.tags || [])[0] || "dev.to") : p.k.split("/")[0];
  const card = (p) => `<a class="post" href="${esc(p.u)}" target="_blank" rel="noopener noreferrer"><div class="pi">${p.i ? `<img src="${esc(p.i)}" alt="" loading="lazy" />` : `<b>${esc(tile(p))}</b>`}</div><div><small>${esc(label(p))}</small><h3>${esc(p.t)}</h3><span>${p.s === "dev" ? "Read on dev.to" : "Read on Medium"} ↗${p.d ? ` · ${when(p.d)}` : ""}</span></div></a>`;
  const draw = () => {
    const s = q.value.trim().toLowerCase();
    const list = posts.filter((p) => !s || (p.t + " " + (p.k || "") + " " + (p.tags || []).join(" ")).toLowerCase().includes(s));
    rail.innerHTML = list.length ? list.map(card).join("") : `<p class="empty">No articles match “${esc(q.value)}”.</p>`;
    const dev = posts.filter((p) => p.s === "dev").length;
    wcount.textContent = s ? `${list.length} of ${posts.length} articles` : `${posts.length} articles · ${dev} on dev.to`;
    rail.scrollLeft = 0;
  };
  /* the daily dev.to refresh rewrites this file; the list built into the page is the fallback */
  fetch("assets/portfolio-v2/writing.json", { cache: "no-cache" })
    .then((r) => (r.ok ? r.json() : null))
    .then((list) => { if (Array.isArray(list) && list.length) { posts = list; draw(); } })
    .catch(() => {});
  q.addEventListener("input", draw);
  draw();
  const page = (dir) => rail.scrollBy({ left: dir * rail.clientWidth * 0.85, behavior: still ? "auto" : "smooth" });
  $("#wprev").addEventListener("click", () => page(-1));
  $("#wnext").addEventListener("click", () => page(1));
  rail.addEventListener("keydown", (e) => { if (e.key === "ArrowRight") page(1); if (e.key === "ArrowLeft") page(-1); });
  wall.addEventListener("click", () => {
    const on = rail.classList.toggle("all");
    wall.setAttribute("aria-pressed", String(on)); wall.textContent = on ? "Show as carousel" : "Show all";
    $(".arrows").style.visibility = on ? "hidden" : "";
  });

  /* moments lightbox */
  const lb = $("#lb");
  $$(".mo").forEach((m) => m.addEventListener("click", () => { $("#lbimg").src = m.dataset.src; $("#lbimg").alt = $("img", m).alt; $("#lbcap").textContent = m.dataset.cap; lb.showModal(); }));

  /* copy email */
  const copyMail = async () => {
    try { await navigator.clipboard.writeText("shivampandit@icloud.com"); say("Email copied: shivampandit@icloud.com"); }
    catch { say("Copy isn’t available here. The address is shivampandit@icloud.com"); }
  };
  $("#copy").addEventListener("click", copyMail);

  /* command menu */
  const cmd = $("#cmd"), cq = $("#cq"), clist = $("#clist");
  const go = (id) => () => { $(id).scrollIntoView({ behavior: still ? "auto" : "smooth" }); };
  const items = [
    { t: "Selected work", s: "Section", f: go("#work") },
    { t: "About me", s: "Section", f: go("#about") },
    { t: "The journey", s: "Section", f: go("#journey") },
    { t: "Research and publications", s: "Section", f: go("#research") },
    { t: "Writing", s: "Section", f: go("#writing") },
    { t: "Contact", s: "Section", f: go("#contact") },
    ...order.map((k, i) => ({ t: cases[k].title, s: "Case study", f: () => cards[i].click() })),
    { t: "Copy email address", s: "Action", f: copyMail },
    { t: "GitHub", s: "Link", f: () => $('a[href="https://github.com/panditshivam"]').click() },
    { t: "LinkedIn", s: "Link", f: () => $('a[href="https://linkedin.com/in/panditshivam"]').click() },
    { t: "Writing on dev.to", s: "Link", f: () => $('a[href="https://dev.to/panditshivam"]').click() },
  ];
  let shown = [], sel = 0;
  const list = () => {
    const s = cq.value.trim().toLowerCase();
    shown = items.filter((x) => !s || (x.t + " " + x.s).toLowerCase().includes(s));
    sel = Math.min(sel, Math.max(0, shown.length - 1));
    clist.innerHTML = shown.map((x, i) => `<li><button class="${i === sel ? "sel" : ""}" data-i="${i}" role="option" aria-selected="${i === sel}"><span>${esc(x.t)}</span><small>${esc(x.s)}</small></button></li>`).join("") || `<li class="empty" style="padding:14px">Nothing found</li>`;
  };
  const run = (i) => { const x = shown[i]; if (!x) return; cmd.close(); setTimeout(x.f, 60); };
  const openCmd = () => { if (cmd.open) return; cq.value = ""; sel = 0; list(); cmd.showModal(); cq.focus(); };
  $("#kbtn").addEventListener("click", openCmd);
  cq.addEventListener("input", () => { sel = 0; list(); });
  clist.addEventListener("click", (e) => { const b = e.target.closest("[data-i]"); if (b) run(+b.dataset.i); });
  cq.addEventListener("keydown", (e) => {
    if (e.key === "ArrowDown") { sel = Math.min(sel + 1, shown.length - 1); list(); e.preventDefault(); }
    if (e.key === "ArrowUp") { sel = Math.max(sel - 1, 0); list(); e.preventDefault(); }
    if (e.key === "Enter") run(sel);
  });
  addEventListener("keydown", (e) => {
    const typing = /input|textarea/i.test(document.activeElement.tagName);
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") { e.preventDefault(); openCmd(); }
    else if (e.key === "/" && !typing && !document.querySelector("dialog[open]")) { e.preventDefault(); openCmd(); }
  });

  $("#year").textContent = new Date().getFullYear();
}
