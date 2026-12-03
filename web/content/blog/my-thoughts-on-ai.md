---
title: "My thoughts on AI"
date: 2026-12-03
description: A CS and math junior on where AI is heading, what it means for jobs, and why I'm worried.
---

I'm a junior in university studying CS and math, and I want to write down where I think the world is heading over the next few years. Partly to get it out of my head, and partly because I don't think most people around me see it coming.

I read [AI 2027](https://ai-2027.com) in 2025. I found it interesting, but it felt like science fiction. The best models then were GPT-5 and Claude Opus 4, and they still made silly mistakes. I couldn't see them getting anywhere near what the scenario described in two years. Now that we're close to 2027, we're there. In the past few weeks the Riemann hypothesis was solved, a problem Terence Tao expected to stay open until around 2050. Encryption we rely on is starting to fall. And whoever holds the frontier keeps vagueposting about the end of the world.

I'm not a doomer, but it's getting hard not to be. [This video by Dwarkesh Patel](https://www.youtube.com/watch?v=f-D4266zN_U&t=1226s) sums up the situation better than I can, and I agree with nearly every claim in it. The public has no idea how capable these models already are. Picture superhuman models running in huge agent swarms, working on frontier problems across every field, and improving their own successors until there's nothing left for a human to add.

Not long ago, people laughed at LLMs. They screenshotted every mistake and called them stupid. Now many of those same people are just a proxy between the model and their own work. I don't think this slows down, because everything is hill-climbable. Almost anything a person does can be written down as an eval, and any eval can be turned into a reinforcement learning environment, including long, multi-step tasks. Models can then generate synthetic data and new environments to train the next generation. That loop is how AlphaGo Zero became superhuman: it played against itself and improved. Point the same loop at AI research and you get recursive self-improvement (RSI). I know RSI depends on a lot more than this, but it's hard not to find the trend alarming.

Even expertise doesn't protect you for long. The people who can still tell what's going on are experts in narrow fields, but every weakness an expert finds becomes new training data and a new target to climb. Math PhDs are already being outpaced. In the end, the models end up far above the experts in everything. There's one gap I've seen from doing AI research myself, which is research taste. Models still aren't good at coming up with the experiment that uncovers something new. But I suspect that's hill-climbable too. I don't see a moat anywhere.

Scaling hasn't stopped either. OpenAI's chart of pretraining loss is still going down, not flattening out:

![Base model log-perplexity by release date, from GPT-3.5 to an internal model](screenshot-2026-12-03-at-1-56-54-pm.png "OpenAI's base model log-perplexity by release date. Lower means a better model, and each capability line has been crossed in turn, most recently solving a Millennium Prize problem.")

So what does this mean for jobs? Every employer now has to ask whether a person can add more value than a frontier model, and for more and more jobs, I don't think anyone can honestly say yes. Junior positions are getting slashed already, and as these multi-agent swarms keep improving, senior hiring will most likely get slashed as well. More and more of the people I know are stuck job hunting after graduation. There are other causes, like companies over-hiring during COVID, but the trend is still alarming. I think entrepreneurship will explode, because if nobody can get hired but anyone can start a company with agents, everyone will start one. I'm already starting to see that happen, and I expect it to keep growing. I've been joking around with my friends about it, but a career switch to underwater welding or working on an offshore oil rig seems promising.

When I walk around campus, I don't think most students understand what's at stake. Most of them are about to enter fields where AI is already better and cheaper than they are, and they just won't be employable.

I also don't think universal basic income works in America the way things are set up now. Who pays for it, for everyone? Even if it did work, it would split society into two classes: the few who own the models and the compute, and everyone else living on a check. That's a planned economy, and nobody has voted for one. Maybe AI can help design something better. I hope so. I don't expect the US government to slow things down either. The Trump administration is betting heavily on AI succeeding, so pacing it isn't in its interest. And underneath all of this is the risk that nobody stays in control of systems smarter than us, including the labs building them. I honestly don't know how likely that is, and that uncertainty is part of what scares me.

As for me, I really enjoy CS, so I'm probably staying in it. I'll take whatever work I can find and keep learning every day, because there isn't much else to do but adapt. I think the government will have to step in eventually, and maybe some kind of UBI can be done well. Until then, I think the next few years will be dark and painful for my generation. All I can do is hope for my friends, my family, and everyone else going through this.

We're in the singularity. This is the biggest moment in human history, bigger than any boom before it. I believe AI will solve deep, hard problems and do real good for the world. What worries me is that the system we live in won't change fast enough to share that good with everyone.

Godspeed.
