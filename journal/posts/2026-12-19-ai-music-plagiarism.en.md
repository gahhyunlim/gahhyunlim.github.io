---
title: Can AI Catch Music Plagiarism?
---
Can AI Catch Music Plagiarism?

- Thoughts on AI's role at the border between reference and plagiarism

**Introduction**

Watching the various plagiarism scandals that have caused a stir at home and abroad, I've secretly appointed myself judge and handed down my own verdicts: okay, this one's a bit shameless~ this one must feel pretty unfair, huh? But if you ask me what grounds I have for those verdicts, that's honestly a hard one to answer. Now that K-pop's influence is global by default, these tacky moves have become much rarer, but look at the handful of Korean songs from just a few years ago that lifted the grammar of famous Billboard hits, only a few months apart, and did well in Korea. Anyone who has been through the process of composing and arranging firsthand would have known instinctively that there was an impure intention. At this point, a more relatable example might be the excessive borrowing of references in one-click AI music. Still, whether the plagiarist is a human or an AI, the line between reference and plagiarism is far too blurry to draw precisely, and it isn't easy to tell following the grammar of a genre apart from copying one particular song. Even if it's a cheap move, whether it can be recognized as plagiarism in the legal sense is another matter.

If we treat "popular music" as one big genre, my claim is that there are almost no "new" things a musician can try within it. Then what is it that people feel is new? I think it's a new combination of familiar things. At least in popular music, there is no such thing as innovation. The popular music that ordinary people like us can generally "enjoy" follows a minimum of musical grammar. But just as speech has many languages, each with its own grammar, music has grammar for each genre. When familiar things are shaped into a new combination, we feel we've met something new. Then is there any music that isn't plagiarism? It's all grammar that has been used somewhere anyway. Is there such a thing as a completely new creation?

Widening the question this far is really closer to a philosophical debate, so let's move on to the real world. What, then, are the grounds for deciding in court whether something is plagiarism?

![](/assets/journal/2026-12-w4-plagiarism-01.png)

[Supreme Court of Korea, Decision 2013Da14828, August 13, 2015 (Damages)](https://www.nepla.ai/case/%EB%8C%80%EB%B2%95%EC%9B%90/2013%EB%8B%A414828)

This is a precedent from a copyright lawsuit in Korea. See the link for details, and let's just look at the summary of the ruling. Vague, so vague. Judge it comprehensively, centered on melody but taking in rhythm and harmony? So if the melody isn't similar, it's fine for the rhythm and harmony to be similar? And conversely, even if the music has a completely different mood, it's plagiarism if the melody is similar? Of course, I'm sure our country's legal professionals don't make judgments this simplistic. Anyway, from what I found, there don't seem to be many cases where a Korean court has officially ruled something plagiarism. (The court of public opinion, on the other hand..) Let's look at a US case too.

[Skidmore v. Zeppelin, No. 16-56057 (9th Cir. 2020) :: Justia](https://law.justia.com/cases/federal/appellate-courts/ca9/16-56057/16-56057-2020-03-09.html)
Skidmore v. Led Zeppelin (2020)

Ugh, my head hurts. I no longer want to look into this.

![](/assets/journal/2026-12-w4-plagiarism-02.png)

Thanks, Claude

The standards in US plagiarism precedents don't feel clear to me either. But hey, I'm no legal expert.. I'm not trying to argue about whether the law is well made or not. My point is that it isn't possible to set a clear threshold for plagiarism that everyone would agree on.

Then could we use AI to create a clearer baseline for plagiarism? That's today's topic. Ah, the introduction got way too long.. and there's still so far to go..

How far along is current research on detecting plagiarism with AI? First, let's find out what standards the models are being trained on. Worldwide, court precedents, reliability aside, simply don't add up to enough data to train on, so it seems many studies artificially create plagiarized and non-plagiarized songs to train with.

| **Study** | **How the answers (labels) are made** | **Criteria and features** | **Source** |
|---|---|---|---|
| MPD-Set (Shanghai Jiao Tong University and others) | A simulated dataset made under the guidance of researchers at professional music institutions (2,000 songs) | Reflects real types of plagiarism on three levels: melody, rhythm and tonality. Evaluated on a separate dataset of real plagiarism pairs only | [https://arxiv.org/abs/2107.09889](https://arxiv.org/abs/2107.09889) |
| MelodySim (SUTD, Singapore, 2025) | Creates "plagiarism pairs" by keeping the main melody and altering the other elements to various degrees | Melody-centered. Rationale: an analysis of 17 lawsuits found melody was the top factor in judgments, followed by the song's "overall impression" | [https://arxiv.org/abs/2505.20979](https://arxiv.org/abs/2505.20979) |
| COPYCAT (Oct 2026) | Keeps only certain instrument tracks of the original and regenerates the rest of the backing with AI → 3 variations per original | Treats plagiarism detection as a "version (cover song) identification" problem. Isolates which instrument elements contribute how much to the plagiarism signal | [https://arxiv.org/abs/2610.09075](https://arxiv.org/abs/2610.09075) |
| SMP dataset (Mippia, Korea, 2025–2026) | Releases pairs of similar songs based on real cases | Splits songs into meaningful segments and compares them by instrument and structure | [https://arxiv.org/abs/2509.08282](https://arxiv.org/abs/2509.08282) [https://arxiv.org/abs/2601.21260](https://arxiv.org/abs/2601.21260) |
| MCIC (real court case data) | Song pairs from 116 court cases | Too small for training, so mainly used for validation | Cited in the MelodySim paper |

The fact that the answer key used for training is already ambiguous seems like a big stumbling block. Even among humans, the criteria for plagiarism haven't been defined. If a small number of researchers label the answers themselves, "this is plagiarism, this isn't," and train an AI on that, can it really give us a meaningful analysis with actual legal force?

Now let's take a slightly closer look at the training process.

**1. Turning music into numbers**

A computer can't hear sound. You need a step that turns sound into numbers a computer can understand. Going into the details is hard and exhausting. Please refer to the sources below. To be honest, I can't judge whether these papers are trustworthy. Because I don't know much, yeah…

MelodySim: [https://arxiv.org/abs/2505.20979](https://arxiv.org/abs/2505.20979)
SMP part 1 (Mippia): [https://arxiv.org/abs/2509.08282](https://arxiv.org/abs/2509.08282)
MPD-Set: [https://arxiv.org/abs/2107.09889](https://arxiv.org/abs/2107.09889)

**2. Embedding: turning a song into a point on a coordinate plane**

An embedding turns something that can't be scored into a score sheet so it can be compared. For example,

Song A
How upbeat : 8
How sad : 2
Tempo : 7

You make categories like this and give them scores. Then

Song A (8, 2, 7)
Song B (1, 8, 1)
Song C (8, 3, 7)

![](/assets/journal/2026-12-w4-plagiarism-03-en.png)

-> So which ones are similar? You can judge that Song A and Song C are similar.

A real AI is far, far more complex than this. It finds hundreds of categories on its own, scores them, and makes its judgment
An AI trained to treat a song's mood as important will represent songs with a similar mood with similar numbers,
and an AI trained to treat melody as important will represent songs with similar melodies with similar numbers.

**3. So what counts as plagiarism?**

![](/assets/journal/2026-12-w4-plagiarism-04-en.png)

Now that we have the scores, we need to work out which songs are similar. But this isn't as simple as you'd think. Here's an example. Say we split one song into 100 segments and analyze it. One song has a single segment that matches almost 100% while the rest is barely related, and another song is vaguely similar in every part. Then which one is plagiarism? Both? Neither? In the end, this is a matter of judgment that people have to take on.

**4. Finding the original**

![](/assets/journal/2026-12-w4-plagiarism-05-en.png)

Say an AI that somehow catches plagiarism by some standard has arrived. This AI can now listen to a suspicious song, pull out similar ones from among the songs stored as score sheets, and show them to you. Just like when you type a search term into Naver and related posts come up.

Here's another problem. Does the song that comes out as the number one match automatically become the plagiarized one? First, depending on the training criteria, each AI will pick a different song as number one. And another problem: a song that isn't registered won't even be included in the list of similar songs. So you'd have to register all the music in the world to be able to call it "fair," but before we even ask whether that's possible, ethical issues already put the brakes on it. Would musicians welcome this? Having their creations turned into scores and compared with other songs for similarity?

**5. Grading the AI: precision, recall, F1**

Let's set all of the problems above aside for now. To actually use AI to judge whether something is plagiarism, we also have to see which one of these AI guys is the smartest and most trustworthy. Songs that you can call "clearly plagiarism" are extremely rare to begin with, so if the AI just goes "none of these are plagiarism lol," its accuracy comes out quite high. If only one song in 100 is plagiarized, saying none of them are gives you 99% accuracy.

![](/assets/journal/2026-12-w4-plagiarism-06-en.png)

So we can't use accuracy as a metric. Instead, we'll measure what are called **precision** and **recall** and combine them into a score called **F1** to see how reliable this guy's arrest record is.

Precision : of the songs the AI picked as plagiarism, how many really are
Recall : of all the plagiarized songs, how many the AI caught
F1 : an overall score combining the two

At a glance, precision and recall look similar, but there's a big difference.

Precision is the share of songs that really are plagiarism among those the AI says "this is plagiarism" about. If it's low, innocent songs that aren't plagiarism get wrongly arrested.

Recall is the share of plagiarized songs that were actually caught. If recall is low, a lot of plagiarized songs slip through.

Ah, okay, so what about it? You have to make a deadly either-or choice.

![](/assets/journal/2026-12-w4-plagiarism-07-en.png)

Setting a loose standard (over 60 points is plagiarism) : catches a lot of plagiarism, but also cracks down on songs that aren't plagiarism
Setting a strict standard (only over 90 points is plagiarism) : fewer songs are wrongly accused, but plagiarized songs get missed

It's the same question again in the end. What is the legally recognized standard for plagiarism?

[https://developers.google.com/machine-learning/crash-course/classification/accuracy-precision-recall](https://developers.google.com/machine-learning/crash-course/classification/accuracy-precision-recall)
Classification: Accuracy, recall, precision, and related metrics

Researchers in this field argue that AI can quickly find new suspected cases of plagiarism and check which training data a generative AI copied. But.. the problem with plagiarism in the first place is whether or not to count vague imitation as plagiarism, and drawing that line seems truly difficult. Also, in today's demanding music market, where you have to show and be recognized for originality not only within the music but also in concept, image-making and marketing, arguing about uniqueness on the basis of melody, rhythm and chord progressions might not even be a meaningful discussion. And in the end, what matters most is whether the public turns its back on you or not… Someone who plagiarizes cleverly, then pounds the ground insisting it's unfair and slips away with a well-crafted excuse, probably has a better chance of surviving in the scene than an honest person who looks back on themselves and admits they may have plagiarized unconsciously, no? In that case, by borrowing the results of whichever AI judges their own plagiarism method favorably, they could slither out of plagiarism disputes even more slyly. It's hard, so hard!

Conclusion :

- There is still no socially agreed standard for plagiarism.
- On top of that, there are few precedents and their standards go back and forth, so reliability is questionable from the AI training stage onward
- Even if you train it by some standard, being strict means innocent people suffer, and being lenient means nothing gets caught
- Songs that were blatantly copied from the start can be caught even with today's technology, but I doubt what role AI can play at the ambiguous border
- Then again, music comes as an all-in-one art gift set anyway, so I do wonder if a narrow debate about plagiarism within the music itself means all that much.

MelodySim paper : [https://arxiv.org/abs/2505.20979](https://arxiv.org/abs/2505.20979)
COPYCAT paper: [https://arxiv.org/abs/2610.09075](https://arxiv.org/abs/2610.09075)

- Plagiarism disputes in the US

Blurred Lines ruling: [https://www.digitalmusicnews.com/2015/07/15/judge-says-marvin-gayes-extate-is-entitled-to-50-of-blurred-lines-royalties/](https://www.digitalmusicnews.com/2015/07/15/judge-says-marvin-gayes-extate-is-entitled-to-50-of-blurred-lines-royalties/)
Sam Smith and Tom Petty: [https://www.billboard.com/articles/business/6450921/sam-smith-tom-petty-stay-with-me](https://www.billboard.com/articles/business/6450921/sam-smith-tom-petty-stay-with-me)
Olivia Rodrigo and Paramore: [https://www.billboard.com/pro/olivia-rodrigo-good-4-u-credits-paramore-misery-business/](https://www.billboard.com/pro/olivia-rodrigo-good-4-u-credits-paramore-misery-business/)
