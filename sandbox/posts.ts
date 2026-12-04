export type DemoPost = {
  title: string;
  topics: string[];
  /** Omit for a published post. */
  status?: "scheduled" | "draft";
  body: string;
};

/** Peter Parker's posts, oldest first. Dates are assigned by scripts/build-sandbox.ts. */
export const demoPosts: DemoPost[] = [
  {
    title: "An adhesive that knows when to leave",
    topics: ["Chemistry", "Materials science"],
    body: `In tenth grade I tried to make a glue strong enough to hold my weight and polite enough to go away afterwards.

The strong part took two weeks. The polite part took most of a year.

Adhesives get judged on how well they hold. Nobody grades them on leaving. If you've ever peeled a bandage off your own ribs at 3 a.m., you know the release is half the product.

What finally worked was treating it as a timing problem. The fluid has to stay liquid under pressure, set almost instantly when it hits air, carry a load, then fall apart by itself. Mine lasts about an hour. I've thought about the person who'd have to scrape it off the Queensboro Bridge, and an hour is plenty.

Things I'd tell a student starting on polymers:

→ Test outdoors. Humidity ruined more of my batches than bad chemistry did. So did pigeons.
→ Write the temperature next to every failure. My best formula was a reject from March that behaved beautifully in July.
→ Carry a spare cartridge. I have no citation for this one. I can only say that running out feels exactly as bad as you'd imagine, and you get a surprising amount of time to think about it.

I once took an early version to an adhesives company. They loved it until I mentioned the dissolving. Could I make it permanent? I said probably, and went home on the subway with my samples in a lunch bag.

What's the best thing you've made that was designed to disappear?

#MaterialsScience #Chemistry`,
  },
  {
    title: "Tuesday dinner at F.E.A.S.T.",
    topics: ["F.E.A.S.T.", "Volunteering"],
    body: `Dinner at F.E.A.S.T. starts at 5:30 on Tuesdays. I have been on time four times this year.

I know the number because my Aunt May keeps it on the whiteboard, under the allergy list.

If you haven't come across it, F.E.A.S.T. stands for Food, Emergency Aid, Shelter and Training. People remember the food. The training is the part I'd love more of you to know about. Last month a man named Walt, who'd been sleeping in the shelter since spring, rewired the dead outlet behind the serving line while I was still looking for the manual. He'd been a union electrician for nineteen years. Nobody had asked.

So now we ask. There's a card at the front desk with one question on it: "What are you good at?"

We've found a pastry chef, two bookkeepers and a retired court stenographer who can type faster than I can talk, which people tell me is fast.

My own card says "reaching high shelves." May wrote it. The light bulbs in the main hall are twenty feet up and we don't own a ladder that tall, and at some point everybody stopped asking how they get changed.

We need help on weeknights, mostly with serving and cleanup. A résumé clinic volunteer would be wonderful. You don't need experience, and you don't need to be punctual. I'm living proof that they'll keep you anyway.

Come by on a Tuesday. If I'm not there yet, start without me. Something probably came up.

#Volunteering #FEAST #NewYork`,
  },
  {
    title: "Building a water filter with Bruce Banner",
    topics: ["Biophysics", "Collaboration"],
    body: `Bruce Banner sent me a water filter and a note that said "Please try to break this."

I get a lot of requests that start that way. They're usually less polite.

Bruce's lab has been working on purification that could take waterborne disease out of a town's supply without needing a power grid to do it. He had the physics handled. He wanted somebody from the biochemistry side to look at what happens on the membrane after six months of real, disgusting use.

So I gave it the East River.

Day 1, it was flawless. By day 9, a film of bacteria had settled in and started a small civilization. The filter still worked, but the flow had dropped by half, and a filter that's too slow gets bypassed by the people it was built for.

We fixed it by roughening the surface. Tiny ridges, too small to see, spaced so that a cell can't get a comfortable grip. I've spent a strange amount of my life thinking about what makes things stick to walls. It was nice to work the problem backwards.

Working with Bruce has also improved how I give feedback. I used to open with the problem. Now I open with what's going well, I keep my voice even, and I make sure we've both had lunch. I'd recommend this with any colleague. With Bruce I'd also recommend a room with a high ceiling.

Who's the collaborator who changed how you deliver bad news?

#Biophysics #CleanWater #Research`,
  },
  {
    title: "The pendulum lesson",
    topics: ["Teaching", "Physics"],
    body: `I used to teach science at Midtown High, where I was also once a student, and where one locker still has a dent shaped like my head.

My favorite lesson was the pendulum. I'd hang a bowling ball from the gym ceiling and ask one question: where in the swing is the rope most likely to snap?

Almost everyone picks the top. It looks scary up there.

It's the bottom. If you start with the rope out level, then at the lowest point it's holding three times the weight of whatever is on the end. You're moving fastest, and the rope has to carry you and also turn you back upward. Your shoulder will explain this to you before any textbook does.

Then I'd ask the second question: if you wanted to travel as far as possible, when would you let go?

At the bottom, you shoot out sideways and start dropping at once. At the top, you've stopped, so you fall straight down and have a moment to reflect. The good answer is in between, on the way up, while you still have speed and it's pointed somewhere useful.

A girl in the back row said, "That sounds like advice."

I told her it was physics. I've thought about it most days since.

One student asked how I'd gotten the rope up there, since the custodian had the only lift and it was broken. I said that was an excellent question, and assigned reading.

Which teacher gave you an answer you only understood later?

#Physics #Teaching #STEM`,
  },
  {
    title: "I lost my doctorate",
    topics: ["Career", "Academia"],
    body: `I had a doctorate. Then I didn't.

The short version: my dissertation turned out to match another scientist's earlier work, and the university took the degree back. The long version involves a period when I was not myself, and I've never found a way to tell it that fits on a form.

What I can talk about is the morning after.

I had run a company with my name on the building. Now I was updating a résumé with a hole in the middle of it, at a kitchen table with one short leg, next to a rent notice. I could have spent years arguing. Some days I still draft the email.

Here's what helped instead.

I called Dr. Connors, who has had a few setbacks of his own and grown back from all of them. He didn't ask if I'd done it. He asked what I was curious about.

I went back to being a beginner. I washed glassware for people younger than me. They were kind about it, mostly. One of them taught me a better way to run a gel.

I also stopped introducing myself by title. It turns out that "Hi, I'm Peter, I can probably fix that" opens nearly every door in New York. The rest have windows.

If you've lost a credential, a job or a good name this year, you still know what you know. Nobody can revoke the hours.

And if you're hiring, I'm available most days. Nights are harder.

#Careers #Academia #StartingOver`,
  },
];
