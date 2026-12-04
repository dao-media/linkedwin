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
    title: "The gecko problem",
    topics: ["Biophysics"],
    body: `A few years ago, some researchers worked out how big a human's sticky pads would need to be for us to climb walls like a gecko.

The answer was about 40 percent of your total body surface. They also put it in shoe sizes, which was cruel and very funny.

The reason is scaling. A gecko's grip comes from millions of tiny hairs on its toes, each one splitting into even finer tips. They get so close to the wall that the weak attraction between molecules starts to add up. It works beautifully on a small animal. But when you get bigger, your weight grows faster than your skin does, and eventually you run out of hand.

I read that paper three times. I checked the math. The math is good.

I then sat in my kitchen for a while and looked at my fingertips.

What I love about biology is how often a correct calculation is only correct for the mechanism you assumed. The researchers never claimed that climbing was impossible. They showed that this one method doesn't stretch to our size. If somebody ever did turn up on the side of a building, the right response would be to ask what else is going on in there.

For the record, I would be very happy to review that grant application. I'd probably have to recuse myself from the data collection.

#Biophysics #Biomimicry`,
  },
  {
    title: "Invoice number 41",
    topics: ["Career", "Photography"],
    body: `For most of my twenties, my income depended on one newspaper publisher liking one photograph.

He never liked the photograph.

He'd hold it at arm's length, tell me it was blurry, ask whether I'd taken it while falling off something, and offer me half. Then it would run on page one.

I was a science student paying for textbooks, so I took the half. Here is what I'd tell any freelancer who's doing the same right now.

Put the price in writing before you hand over the work. A number said out loud in a loud office has a half-life of about nine seconds.

Keep the rights to anything you might need later. I sold some very personal pictures for grocery money, and I still see them on mugs.

Be early once. You will be forgiven for a surprising number of things if the first deadline went well. I can't prove this from experience, but I've watched other people do it.

And know what you have that nobody else does. Better photographers than me worked in that building. They had better cameras, too. What I had was an unusual talent for already being there.

I sent invoice number 41 in the spring of my junior year. If anyone from accounts payable is reading this, I've moved, but I'm easy to find. Just start shouting about me on television. It's worked before.

#Freelancing #Photography`,
  },
  {
    title: "What spiders hear",
    topics: ["Biology"],
    body: `Spiders don't have ears. They still know you're coming.

Their legs are covered in extremely fine hairs called trichobothria, and each one sits loosely in a little socket. When the air moves, the hair moves. A wasp beating its wings some distance away is enough to set them off, so the spider gets a warning before anything touches it.

I explained this to a class once and a student asked, "What does it feel like?"

It's a great question, and a spider can't answer it. I imagine it's less like hearing and more like a sentence you haven't finished reading yet. Something at the back of the skull says "left," and you're already going left, and a moment later you find out why. I imagine it's extremely useful. I also imagine it makes it hard to enjoy a surprise party.

That's only a guess, obviously.

The engineering side is real, though. People are building artificial hair sensors for drones and robots, so that a machine can feel a gust or an obstacle instead of having to see it. Cameras fail in smoke and darkness. Air always moves.

If you're a student looking for a project, start here. It needs mechanics, biology and a bit of signal processing, and the test equipment can be as simple as a desk fan.

Just don't sneak up on your teacher to demonstrate. He'll spill his coffee on the ceiling.

#Biology #Sensors #Robotics`,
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
    title: "My first day at Horizon Labs",
    topics: ["Collaboration", "Career"],
    body: `My job interview at Horizon Labs lasted about forty seconds, and for most of it the building was trying to fall down.

I was there as a guest. One of the scientists, Sajani Jaffrey, had a machine running that had stopped taking suggestions. People who were much better qualified than me were backing toward the exits. I saw what it was doing, did some arithmetic out loud, and hit the thing that needed hitting.

Max Modell, who ran the place, looked at the quiet machine and then at me. He asked where I worked. I said I sold photographs.

He gave me a lab.

I've thought a lot about what Max did there. My résumé was a list of jobs I'd been let go from, and he never asked for it. He'd seen me solve a problem, so he gave me a door with a lock on it and said he didn't mind what hours I kept as long as I made something good. You can't imagine what those two sentences did for me. I kept some very strange hours.

Sajani never entirely forgave me for touching her machine, by the way. She was right. I should have asked. We ended up working together for years, and she checked my wiring every single time.

If you run a team, watch how people behave when something's on fire. Then read the résumé.

#Hiring #Research`,
  },
  {
    title: "Wheatcakes and the Maillard reaction",
    topics: ["Chemistry", "Teaching"],
    body: `My Aunt May taught me chemistry years before any school did. She just called it breakfast.

Her wheatcakes are famous in a four-block radius of Forest Hills. When I was nine I asked why the outside went brown and the inside didn't. She said, "Because I know when to flip them."

That's a complete answer. Here's the longer one.

When the surface gets hot enough, somewhere around 280°F, amino acids and sugars in the batter start reacting with each other. One reaction feeds another, and you end up with hundreds of new flavor compounds. That's the Maillard reaction. It's also toast, coffee and the crust on good bread. The inside of a wheatcake is full of water, and water won't get much hotter than its boiling point, so the middle stays soft and pale.

This is why a wet pan ruins everything. It's also why you shouldn't keep pressing down with the spatula, Peter, I've told you, leave it alone.

I have a background in biochemistry. I've tried to improve her recipe with better temperature control and a pinch of baking soda to speed up the browning. It worked exactly as predicted. They were darker, faster and more complex.

She ate one politely and made a fresh batch her way.

Hers were better. I've got no mechanism to offer for that. Some results you just have to accept and have seconds of.

#FoodScience #Chemistry`,
  },
  {
    title: "Sore",
    topics: ["Biology", "Physiology"],
    body: `Myth of the week: your muscles ache the next day because of lactic acid.

They don't. Lactate is mostly cleared within an hour or so after you stop moving, and your body is happy to burn it as fuel. The ache that shows up a day or two later is linked to tiny amounts of damage in the muscle fibers and the inflammation that comes with repairing it.

The worst offender is eccentric movement, where a muscle is working while it's being stretched. Walking downhill does it. Lowering a heavy box does it. So does grabbing hold of something while the rest of you is still traveling at speed, for example if you were catching a bus.

I catch a lot of buses.

I've become a reluctant expert in recovery, so here's what the evidence and my shoulders agree on. Gentle movement helps more than lying on the floor, though the floor has its place. Sleep does more than anything you can buy. Protein matters. Ice feels wonderful and mostly buys you comfort.

The best protection is having done the same thing recently. Muscles adapt quickly, and the second session always hurts less than the first. This is called the repeated bout effect, and it's the most optimistic idea in physiology. The thing that flattened you on Monday is slightly less able to flatten you on Thursday.

I remind myself of that on the stairs. On the days I take the stairs.

#Physiology #Science`,
  },
  {
    title: "Coats",
    topics: ["F.E.A.S.T.", "Volunteering"],
    body: `F.E.A.S.T. needs coats, and I have opinions about which ones.

Please don't send the one you'd be embarrassed to wear. We get a lot of those. I understand why, and we'll sort them, but picture being handed it. A coat is often the first thing a person is given when they arrive, and it tells them what we think of them.

Here's what goes fastest:

Men's large and extra large. Anything with a working zipper. Anything with deep pockets, because if you're carrying everything you own, pockets are furniture. Kids' sizes, always. Dark colors, which surprised me until a woman named Dolores explained that they hide the dirt on days when there's nowhere to wash.

Gloves too. I go through a lot of gloves myself, so I know good ones are expensive.

If something's torn, bring it anyway. I run a small repair table on Thursdays. I taught myself to sew in high school out of necessity, and I can fix a ripped seam in about four minutes. People ask where a biochemist picked that up. I say I'm hard on my clothes.

My aunt would like me to add that hot soup is available for anyone dropping off a donation, and that you'll be expected to sit down and eat it.

Don't argue with her about this. I've faced a lot of determined people, and I've never seen anybody win.

#FEAST #CoatDrive #NewYork`,
  },
  {
    title: "Seventeen hours awake",
    topics: ["Biology", "Lab life"],
    body: `After roughly seventeen hours awake, people perform about as badly on some tests as they would after a couple of drinks. By twenty-four hours it's closer to being over the legal driving limit.

I learned this from a journal article I was reading at 4:10 a.m.

The part that should worry you is the next finding. Tired people are terrible at noticing how tired they are. Their scores keep falling while their confidence levels off. You feel as though you've adjusted. You haven't. You've just lost the instrument that does the measuring.

For years I treated sleep as the thing that was left over once everyone else had been looked after. I was proud of it, if I'm honest. Then I mislabeled a whole tray of samples and lost three weeks of a colleague's work. She didn't shout. She put a blanket on the lab couch and wrote my name on it.

So I have rules now. No pipetting after midnight. No important emails after one. If I find myself explaining why I'm the only person in the city who can deal with something, I've got to eat a sandwich first and see if it's still true.

It usually isn't. There are, it turns out, quite a few other capable people in this city, and some of them don't even need to sleep.

I'm going to bed. If you hear sirens, I'm trying very hard not to.

#Sleep #Research`,
  },
  {
    title: "How to fix a microscope with a toaster",
    topics: ["Lab life", "Engineering"],
    body: `The department's good microscope died on a Friday, and the repair quote was more than my rent. To be fair, so are most things.

The fault was in the heated stage, which keeps cells at body temperature while you watch them. A heating wire had burned through. A heating wire is just a length of metal that resists current and gets warm about it.

You know what else has one of those?

I want to be clear that I used a dead toaster. I'm not a monster.

I cut a length of the wire, measured its resistance, and worked out how much I needed for a gentle 98.6 degrees instead of a bagel. A cheap temperature sensor and a small controller did the rest. The cells were comfortable by dinnertime. The whole repair cost eleven dollars, and nine of that was a replacement fuse I should have checked first.

I grew up taking things out of other people's trash and making them work, mostly because that was the budget. I've since had access to laboratories with more money than some countries. I was a slower thinker in those. If you can order the part, you don't have to understand it.

A request for anyone who teaches: let students open the broken thing. Unplug it, obviously. Then give them a screwdriver and go and stand somewhere else.

The microscope still works. It does smell faintly of raisin bread.

#Engineering #LabLife`,
  },
  {
    title: "Working for Tony Stark",
    topics: ["Collaboration", "Career"],
    body: `I spent a while as Tony Stark's assistant. People usually want to know about the cars.

I'd rather tell you about the trash can.

Tony prototypes faster than anyone I've met. He'd have an idea at breakfast, a working version by lunch, and by four o'clock it would be in the bin because he'd thought of a better one. The first time I saw it happen I fished the thing out. It was the most beautiful actuator I'd ever held. I could have lived for a year on what was in that can.

He found me with my arm in it up to the shoulder. He said, "Parker, if you keep the old one, you'll spend all week defending it."

I come from a long line of people who keep the old one. We save string. So it took me some time to see what he meant. He wasn't being careless with money, or not only that. He'd separated being fond of an idea from needing it to survive.

I've borrowed the habit and adjusted it for my tax bracket. I build the first version from the cheapest materials I can find, so I won't feel bad about losing it. Cardboard. Tape. One time, a colander.

We didn't agree on everything. We've had some real disagreements, actually, a couple of them quite loud.

I did keep the actuator. It's holding up my bookshelf.

#Prototyping #Engineering`,
  },
  {
    title: "Legs without muscles",
    topics: ["Biology", "Biophysics"],
    body: `You've probably noticed that dead spiders curl up. There's a lovely reason.

A spider has muscles to pull its legs inward. At a couple of the major joints, though, it has nothing to push them back out. It does that with pressure. The spider squeezes its body, fluid rushes into the legs, and they extend, a bit like those paper party blowers. When the animal dies the pressure goes, the pulling muscles win, and the legs fold in.

So a jumping spider can leap many times its own body length on what is basically plumbing.

I find this more impressive than strength. Strength is easy to admire and expensive to run. Hydraulics let you put the heavy parts in the middle and keep the limbs light, so you can change direction in a hurry. Engineers working on small soft robots have been borrowing the trick for years.

One student asked me whether a person with a spider's abilities would jump the same way.

I said that a person has perfectly good muscles for straightening a leg, so I'd expect them to use those, and that I'd expect their knees to make an alarming noise in cold weather. She wrote this down. She asked how I could be so specific about the noise.

I told her to always ask what evidence a claim is based on, gave her full marks, and moved the class on to beetles.

#Biology #SoftRobotics`,
  },
  {
    title: "The Tacoma Narrows correction",
    topics: ["Physics", "Teaching"],
    body: `Nearly every physics textbook I was given in school had the same photograph: the Tacoma Narrows Bridge, 1940, twisting like ribbon before it fell. The caption always said "resonance."

It's a wonderful picture attached to the wrong word.

Resonance is when you push a swing in time with its natural rhythm. You need a push that keeps a beat. The wind that day was fairly steady. What brought the bridge down was flutter, where the deck's own twisting changed how the air flowed around it, and that air then twisted it further. The bridge was supplying the timing itself. Every movement made the next one worse.

I think about the difference whenever I'm on a bridge in high wind, which comes up more than you'd think. You can hear the cables. The big ones are lower than a voice, and you feel them in your hands before anything else.

Your hands on the railing, I mean. On the walkway.

Why does one word matter? Because the two problems have different solutions. If it's resonance, you change the rhythm. If it's flutter, you change the shape, or let the wind through, or add damping. Get the name wrong and you'll fix something that wasn't broken.

That's true of bridges, experiments and most arguments I've had with people I love.

Check your captions.

#Physics #Engineering`,
  },
  {
    title: "Let go",
    topics: ["Career", "Leadership"],
    body: `Things I have been fired from: a newspaper (several times), a different newspaper, a school, a laboratory, and a pizza place where I'd worked for one evening.

I've compared notes with a lot of people, and I think I might be unusually good at it.

The reasons given were nearly always the same. "We never know where you are." That's fair. I'd read it out in a steady voice if you put it on a plaque. I had reasons, and some of them were good, but a manager standing next to an empty chair can't do anything with a good reason they've never been told.

So here's the advice I'd give to anyone with something big going on outside work. It might be a parent who's ill, or a child, or a condition you don't want to name.

You don't owe anybody the whole story. You do owe them a usable forecast. "I may have to leave suddenly, about twice a week, and I'll always finish by the next morning" is a sentence a decent boss can plan around. It took me eleven jobs to say it.

The first person I said it to thought for a second and asked, "Can you do Saturdays?"

That was it. That was the entire conversation I'd been dreading for ten years.

The pizza place was about the delivery time, incidentally. I'd like it known that the pizza arrived. It just came in from an unusual direction.

#Careers #WorkLife`,
  },
  {
    title: "Cornstarch and courage",
    topics: ["Physics", "Teaching"],
    body: `Mix two parts cornstarch with one part water and you get a liquid you can punch.

Pour it and it runs. Hit it and it turns solid under your fist. If you fill a big enough tub, you can sprint across the top. Then you stop to enjoy your achievement, and you sink.

It's called shear thickening. Under gentle movement the grains slide past each other on a film of water. Push hard and fast and they jam together, with no time to get out of each other's way. There's serious research into using fluids like this in flexible body armor, so that it's soft while you move and stiff when something hits you. I follow that field closely. Call it a personal interest.

Ketchup does the opposite. It's thick until you shake it, then it lands on your shirt. That's shear thinning, and I've built a fair part of my life around a fluid that behaves that way.

I do the tub demonstration every time I'm asked to visit a school. Some kids run at it immediately. Some want to see the numbers first. Last month a very small boy stood at the edge for ten minutes while everyone else had a turn, then took off his glasses, handed them to me, and went.

He made it all the way across. He didn't stop in the middle.

I held on to his glasses until he got back. I know how that goes.

#Physics #STEM`,
  },
  {
    title: "Contracts, with Matt Murdock",
    topics: ["Collaboration", "Career"],
    body: `If you invent something, talk to a lawyer before you talk to a company. I did it in the other order, twice.

The person who finally sorted me out was Matt Murdock. He does a lot of work for people who can't pay, which is how we met, and we've helped each other with a few evening projects around Hell's Kitchen since then.

I brought him a licensing agreement for a small medical adhesive. It was thirty pages long. I'd read it carefully and thought it was generous. Matt had me read it aloud. Around page twelve he held up a hand and said, "You slowed down there."

I hadn't noticed. I went back. It was a clause giving the company everything else I ever thought of.

That's his method, and I recommend it to everyone. Read the contract out loud to another person. Your voice will trip over the parts your eyes were willing to skip. Matt is unnervingly good at hearing it. I've tried to bluff him at cards, and I'd have saved time by handing him my wallet.

Three clauses to look for: who owns improvements, what happens if they never make the thing, and how you get out.

He charged me one sandwich. I asked if he wanted me to walk him home, since it was late and raining and it's a rough neighborhood.

He laughed for quite a long time.

#Inventors #Contracts`,
  },
  {
    title: "Most mutations do nothing",
    topics: ["Biology", "Genetics"],
    body: `You were born with somewhere around sixty small changes in your DNA that neither of your parents had.

Congratulations. You're a mutant. I've met several, and they're lovely people.

Almost all of those changes do nothing at all. They land in stretches that don't code for anything, or they swap one instruction for another that means the same. A few cause harm. A very few turn out to be handy. Movies have given us the idea that mutation is a lightning bolt, when it's closer to typos in an enormous book that nobody proofreads properly.

Radiation raises the number of typos. It doesn't choose them. If you exposed someone to a dose of something peculiar, say at a public science demonstration, the overwhelmingly likely results would be nothing, or illness. A neat, coordinated set of improvements that all worked together by the next morning would be so improbable that I'd want to see the paperwork.

I've run that calculation more often than is healthy. I never know what to do with the answer.

What I tell students is that "unlikely" and "impossible" belong in different columns, and that you shouldn't build your life around either one. Look at what actually happened. Then ask the question probability can't help you with, which is what you plan to do about it.

Also, please read the safety signs on field trips. They're there for everyone.

#Genetics #Biology`,
  },
  {
    title: "Faraday's excellent cage",
    topics: ["Physics"],
    body: `If lightning is close and you're near a car, get inside and shut the doors.

It has very little to do with the rubber tires, whatever your uncle told you. My uncle told me that too, and he was right about nearly everything else. A bolt that has just crossed a mile of air isn't going to be put off by four inches of rubber.

It's the metal. Charge spreads around the outside of a conducting shell and leaves the inside alone. Michael Faraday showed this in 1836 by building a room covered in metal foil, having it blasted with electricity, and sitting in it. I admire that man more than I can say. He had a theory, and he went and sat in the theory.

You're inside a Faraday cage whenever you use a microwave. The mesh in the door lets light out and keeps the microwaves in, because the holes are far smaller than the wavelength.

Practical notes, some of them learned the hard way. Don't touch the metal frame during a strike. Convertibles don't count. Rubber gloves help with household current, and they're not going to do much about a person-sized quantity of it. And don't assume that it's over because the sparks have stopped. Stored charge is patient.

I once knew an electrical lineman who was struck on the job. He was never the same afterwards. I keep hoping he'll get some proper help.

#Physics #Safety`,
  },
  {
    title: "Stopping distance",
    topics: ["Physics"],
    body: `There's one physics lesson I teach sitting down.

When something falls, the fall does no damage. What matters is how it stops. The longer the stop takes, the gentler the force. It's why cars are built to crumple, why climbers use ropes that stretch, and why you bend your knees when you land.

On the board it's a tidy little equation. Change in momentum equals force multiplied by time. If you've got plenty of time, you need very little force. If you stop something all at once, the force is enormous, even when you meant it kindly. Even when you caught it.

When I was younger I thought being fast enough was the whole problem. I got there in time once, and it turned out I hadn't understood the second half of the equation.

So now I make sure that every class I teach understands it. We drop eggs. We catch them in bedsheets held loosely, with people at the corners who know to give a little as it lands. The first group always pulls the sheet tight, because tight feels safe. I let them see what happens. Then we clean up and try again with some slack.

By the end of the hour nobody loses an egg.

I keep one of the sheets folded in my desk. If you teach this lesson, take your time over it. Somebody in the room might need it one day.

#Physics #Teaching`,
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
    title: "Reed Richards and the whiteboard",
    topics: ["Collaboration", "Physics"],
    body: `Reed Richards once invited me to check some math, and I arrived to find that the whiteboard went around a corner.

It continued down a hallway. There was a stepladder, which I thought was odd, because I've never seen Reed need one. I think it was there for guests.

The problem was about how materials behave when you squeeze them into shapes they'd rather not be in. He'd solved it in general, for every material, in more dimensions than I keep socks in. What he wanted to know was why the actual sample in the actual lab kept tearing.

I asked if I could touch it.

He seemed surprised. It was cold. The lab was kept at a temperature that suited the instruments, and the polymer had gone stiff. I put it inside my jacket for ten minutes and it stretched like taffy.

Reed stared at it, then went around the corner and added a term to line 340.

I'm not telling you this to show that I outsmarted Reed Richards. Nobody has, and he still had to explain to me why it worked. I'm telling you because I nearly didn't ask. I was the least qualified person in that building, and that includes the children.

When you're the junior person in the room, you often have one advantage. You've recently been somewhere with no heating.

#Research #MaterialsScience`,
  },
  {
    title: "Symbiosis",
    topics: ["Biology", "Wellbeing"],
    body: `Biologists use "symbiosis" for any two species living closely together. It doesn't promise that both of them are enjoying it.

In mutualism, both sides gain. Clownfish and anemones are the poster couple. In commensalism, one gains and the other barely notices. In parasitism, one gains and the other pays. The awkward part is that these aren't fixed. The same partnership can slide from one to the next when food runs short or the weather changes.

I had a relationship like that in my twenties. I'll spare you the details.

At the start it was fantastic. I had more energy than I'd ever had. I was confident. I dressed better, all in black, and several people commented. I didn't feel tired, and I didn't feel guilty, and I put that down to finally growing up.

My friends noticed before I did. I'd become sharp with people. I was sleeping eight hours and waking up exhausted, as though I'd been out all night. When somebody suggested that this thing might not be good for me, I was furious, and that should have told me everything.

Leaving was loud and unpleasant. It involved a church bell.

If something makes you feel powerful and everyone who loves you is getting quieter, run the numbers again. Ask who's feeding whom.

I went back to my old clothes. They're a little bright, but they're mine.

#Biology #MentalHealth`,
  },
  {
    title: "Résumé night",
    topics: ["F.E.A.S.T.", "Volunteering", "Career"],
    body: `"I haven't done anything."

That's what nearly everyone says when they sit down at the F.E.A.S.T. résumé table. I've heard it from a man who raised four younger brothers, and from a woman who ran a hotel kitchen for a decade in another country.

We meet on the first Wednesday of the month. There are three laptops, one printer with a personality, and a plate of whatever my aunt has baked. It takes about an hour per person. We don't start with jobs. We start with "What do people ask you for help with?"

Then we write it down in the words an employer would use. Last time, "I kept everybody calm" became "de-escalated conflicts in a 200-bed facility." It's the same sentence. One of them gets a phone call.

Gaps come up a lot. People are ashamed of them. I show them mine, which has more holes than a good Swiss cheese, plus a company that exploded. I don't mean that as a figure of speech. I tell them that a gap is a place where something happened that you don't have to explain to a stranger.

Eleven people who came through since spring are now in work. One of them interviewed me for a job. I didn't get it. He was right, I'd have been a nightmare.

We need volunteers who've done any hiring at all. An hour is plenty. Bring paper, and please be kind to the printer.

#FEAST #Careers`,
  },
  {
    title: "Two-thirds of an octopus's neurons",
    topics: ["Biology"],
    body: `An octopus has around 500 million neurons, and about two-thirds of them are in its arms.

Each arm can taste, touch, and sort out a good deal of its own movement without checking in with headquarters. The brain says something like "crab, over there," and the arms handle the details. They can even keep responding for a while after they've been separated from the rest of the animal, a fact I would like to un-know.

Roboticists love this. If you control eight flexible limbs from one central computer, you drown in calculations, because a soft arm can bend anywhere. If you give each limb some sense of its own, the problem gets much smaller.

I knew a brilliant man who worked on exactly that. He gave one of the first lectures I ever attended, when I was still in high school, and I went home afterwards and covered my bedroom wall in diagrams. He had a gift for making hard things sound inevitable.

It went wrong for him later, and I've spent more time than most people thinking about why. I don't believe it was the machines. He'd stopped having anybody around who could tell him no. Eight good arms, and nobody's hand on his shoulder.

Find yourself one person who's allowed to say "that's a bad idea." Pay them in lunch if you have to.

#Biology #Robotics`,
  },
  {
    title: "Flying without wings",
    topics: ["Biology", "Physics"],
    body: `In 1832, Charles Darwin was sixty miles off the coast of Argentina when the rigging of his ship filled with tiny spiders. They had flown there.

Spiders don't have wings. Many of them climb to a high point, stand on tiptoe, lift their abdomens and let out silk until something carries them off. It's called ballooning. For a long time everybody assumed it was just the wind.

Then in 2018, two researchers in Bristol put spiders in a box with no moving air and switched on an electric field like the one that exists naturally around plants and trees. The spiders got up on tiptoe. Some took off. They can apparently feel the field through the hairs on their legs.

So before it goes, the spider stands on the edge, checks the conditions, commits to a line it can't really steer, and trusts that there'll be something on the other end to hold on to.

I've never related to a sentence more.

There's a lesson in here for anybody finishing school this year. Spiders don't balloon because they know where they're going to land. They do it because staying put with four hundred brothers and sisters is worse. Most of them come down a few feet away and try again.

Get up somewhere high. Check the air. Have a spare line.

And call your aunt when you land.

#Biology #Physics`,
  },
  {
    title: "Anna Maria's kitchen",
    topics: ["Collaboration", "Career"],
    body: `The best scientist I ever worked with at Parker Industries ran experiments at home between courses.

Anna Maria Marconi would call me at seven in the evening and say, "Come and taste this, and bring your laptop." Half of it would be dinner. The other half would be a problem that had been stuck for a week, laid out on the counter in order, like ingredients.

She's the person who taught me to write things down as recipes. I used to keep the method in my head, because my head was usually nearby. She asked what would happen to the project if I vanished for three days. I said that was unlikely. She looked at me for quite a while.

She'd already worked out a number of things about me by then. She's like that. She never once made me feel stupid about it.

So we wrote recipes. Every step, every temperature, what it should look like when it's going right, and what it smells like when it isn't. Within a month, anyone on the team could run anything. I vanished for three days shortly after that. Nobody had to phone me. I was delighted, and slightly hurt.

If your team depends on your being available, that isn't loyalty on their part. You've given them a single point of failure and you've given it a desk.

Write the recipe. Then go and have dinner.

#Leadership #Biotech`,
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
    title: "Ziconotide",
    topics: ["Biology", "Chemistry"],
    body: `There's a painkiller that came from a snail that can kill you.

Cone snails hunt fish. They're slow, so they cheat, with a harpoon full of a venom that contains a hundred or more different toxins. One of those blocks a particular channel that nerves use to pass along pain signals. Chemists made a synthetic copy, and it's now given to people with severe pain who can't be helped by anything else.

It isn't a one-off. A well-known diabetes drug traces back to the saliva of the Gila monster. A family of blood pressure drugs began with a Brazilian pit viper.

Venom makes a wonderful starting point because evolution has already done the hard part, which is hitting one target precisely. All we do is change the dose and the intention.

I find that comforting. A bite can be the worst thing that ever happened to you, and somewhere inside it there might be something that helps somebody. It takes a lot of work to get it out. It can take years, and it's fair to be angry at the snail for some of them.

If you're looking for a research area, only a tiny fraction of animal venoms have been studied properly. Spiders alone are thought to make millions of different compounds.

I've got a small sample I could contribute. It's a long story. I'd want it back.

#Pharmacology #Biochemistry`,
  },
  {
    title: "Uncle Ben's toolbox",
    topics: ["Career", "Family"],
    body: `My uncle had one toolbox and he lent it to the entire street.

There was a list taped inside the lid, in pencil, of who had what. The Andersons had the socket set for most of one year, as far as I could tell. When I was about ten I told him he should charge for it. He asked me what I thought the hammer was for.

I said hitting nails. He said, "Then it's no use to anybody in the box."

That was the whole conversation. He went back to fixing the screen door. He wasn't a man for speeches, though people seem to think he was. He made one good point in a car once and it got around.

I've still got the toolbox. The list is there too, and I've kept it going. A neighbor has the level. Somebody at the shelter has both of the good screwdrivers, and I know I'm not getting those back.

I've met many talented people who are saving it all for something. They're waiting for the right job, or the right salary, or for someone important to notice. I understand. I tried it myself, for a very short time, when I was fifteen and had just discovered that I was good at something. I decided that it was mine and I'd look after number one.

It's the most expensive week I've ever had.

Lend out the hammer.

#Community`,
  },
  {
    title: "Reviewer 2",
    topics: ["Academia", "Research"],
    body: `I've been called a menace in print, on billboards, and by a man with a megaphone. None of it prepared me for Reviewer 2.

For anyone outside academia, this is how it works. You spend two years on a study. You send it to a journal. A few anonymous experts pick it apart. Reviewer 1 likes it and asks about a comma. Reviewer 2 wonders, at length, whether you've ever been inside a laboratory.

Over time I've developed a system.

On day one, I read it and close the laptop. I go out for some air. I go up for some air, if possible. I don't reply.

On day two, I copy every comment into a table and delete the adjectives. "This baffling and careless choice of control" turns into "choice of control." It's amazing how small the thing gets.

On day three, I fix whatever they're right about. It's always more than I'd hoped. On my last paper, Reviewer 2 had spotted a real error on page six, buried under three paragraphs about my character.

You can be insulted by someone who's correct. It took me a long time to learn that, and I've had a lot of practice, most of it in daily newspaper form.

I do a fair bit of reviewing myself these days, and I have one rule. I sign my name. If you've spent enough of your life around people who won't show their faces, you start to feel strongly about it. Mostly.

#Academia #PeerReview`,
  },
  {
    title: "Eight eyes",
    topics: ["Biology"],
    body: `If you've ever felt that a jumping spider was looking at you, it was.

They have eight eyes. Six of them are for noticing. They cover almost the full circle around the animal and pick up any movement. The two large ones in front are for looking. They see color and fine detail, but only in a narrow strip, so the spider moves its retinas around inside its head to scan you, piece by piece, as if it were reading.

So there are two systems. One is wide and quick and says "something." The other is slow and careful and says "what."

People have a version of this. The edge of your vision is poor at detail and excellent at motion, and you'll flinch before you know why. Most of the trouble I see comes from letting one system do the other's job. You react to something you should have looked at. Or you stand there looking, when you really should have ducked.

My advice for crossing any street in Manhattan: trust the corners of your eyes, then check with the middle.

I had terrible eyesight as a kid. Thick glasses, tape on the bridge, the full set. It cleared up overnight when I was fifteen, and my optician still brings it up. He'd like to write a paper.

I've told him that a sample size of one isn't publishable. I moved to a different optician.

#Biology #Vision`,
  },
  {
    title: "Why the big nuts rise",
    topics: ["Physics"],
    body: `Shake a can of mixed nuts and the biggest ones end up on top. Physicists have been arguing about why for decades, which I think is very good value for a snack.

Part of the answer is that small pieces slip down into gaps that open underneath the large ones, and each shake lifts the large ones a little. Part of it is that the whole can circulates, rising in the middle and sinking at the sides, and the big nuts can't fit into the narrow stream going back down. Shape matters too. It depends on the can.

Sand is the same sort of puzzle. It pours like a liquid, holds you up like a solid, and fills the air like a gas. A dune can stand for a year and go all at once. We still don't have one clean set of equations for it.

I know a fellow who's had a rough life and who understands sand better than any professor I've met. He did some bad things for a reason that would break your heart. We've been on opposite sides of some very messy arguments. I still find bits of them in my shoes.

He told me once that the trick is knowing when to hold together and when to let go.

I'd been trying to write that paper for six months. I offered to put him down as an author. He said he'd rather not have his name on anything.

#Physics #Materials`,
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
  {
    title: "Self-timer",
    topics: ["Photography"],
    body: `People ask how I got the angles.

I used to photograph some fairly chaotic events for a living, and the question came up at every party I managed to attend. Other photographers were on the ground behind a police line. My pictures seemed to have been taken from a lamppost.

They were. I put the camera on the lamppost.

It's a technique wildlife photographers have used forever. You don't chase the animal. You work out where it's going to be, fix the camera in place, set an automatic trigger, and stay out of the frame. Or in my case, you go and stand somewhere else entirely, for reasons of your own.

Here's what matters if you want to try it.

Secure the camera properly. I used an adhesive. Shoot wide, because you won't be there to adjust. Expect two hundred pictures of a brick wall, a lot of elbows, and one miracle. And choose your spot for the light, since you can't move the sun.

The thing I never solved is that a camera on a wall has no judgment. It will record the worst second of somebody's day with perfect focus. I threw away more pictures than I sold. My editor would have paid double for some of them.

You can always take another photograph. I've never managed to take one back.

#Photography #Ethics`,
  },
  {
    title: "Adenosine",
    topics: ["Chemistry", "Biology"],
    body: `Coffee doesn't give you energy. It hides the bill.

While you're awake, a molecule called adenosine builds up in your brain. The more there is, the sleepier you feel. Caffeine happens to be a similar shape, so it slips into the same receptors and just sits there, like somebody saving a seat with a coat. The adenosine can't get in. It also doesn't go away. It stands in the aisle and waits.

When the caffeine clears, everyone sits down at once. That's the crash.

Half of it is still in your system roughly five hours later, though that varies a lot from person to person. An espresso at 4 p.m. is a half-strength espresso at 9. I used to have mine at 11 p.m., on purpose, because that's when my day tended to pick up.

A word about the machine in the third-floor lounge. I fixed it in March. I may have improved the pressure system slightly, because I had some valves left over from another project that involves pushing liquid through a very small hole very quickly. It makes an excellent shot.

Please stand to one side. If it clogs, don't look into the nozzle, don't press the button twice, and don't use the good mugs.

If you do get stuck to the counter, it wears off in about an hour. I'm sorry, Deborah.

#Chemistry #Coffee`,
  },
  {
    title: "Curt Connors and the axolotl",
    topics: ["Collaboration", "Biology"],
    body: `Cut off an axolotl's leg and it grows a new one, with bones, nerves, skin and all. It doesn't leave a scar.

You and I heal fast and badly. We rush to close the gap, fill it with scar tissue, and call it finished. The axolotl does something braver. Cells near the wound step back from their old jobs, gather in a bud, and start building again using signals that tell them where they are and what's missing.

I've spent many hours on this with Dr. Curt Connors, who taught at Empire State and has more personal reason than most to care about the answer. He's the most patient teacher I've had. He's also proof that patience can run out. Years ago, he tested something on himself before it was ready, and the side effects were considerable.

So when we work together now, there's a sign above the bench in his handwriting. It says WHO ELSE HAS CHECKED THIS?

We don't begin until somebody can answer. It slows us down, and he's the one who insists on it.

I used to think the mark of a great scientist was being willing to take the risk yourself. It feels noble. Mostly it means nobody's there to write down what went wrong.

The axolotls are doing well. Curt talks to them. They seem to like him, and I try not to read too much into it.

#Regeneration #Biology`,
  },
  {
    title: "Grade it in pencil",
    topics: ["Teaching"],
    body: `A student once handed in a physics test with nothing on it except one sentence. "I had to pick up my little brother and I didn't study."

The policy was a zero. I had the red pen in my hand.

I also had a black eye I was passing off as a cabinet door, and I'd been eleven minutes late to the test I was grading. So I thought I'd better sit with it for a moment.

I wrote "Thursday, lunch, bring your brother" and gave it back.

They both came. The brother was six and ate my sandwich. She sat the test at the next desk and got a B, and she explained problem four better than I'd taught it. We carried on like that for the rest of the term. She's an engineer now. She builds water pumps, and she still writes in complete sentences.

I'm not against deadlines. I've got a deep respect for them, like a person who lives near a volcano. But a deadline measures two things, whether you know the material and whether your life allowed you to prove it on a Tuesday. If all we write down is one number, we ought to be curious about which of those it was.

Somebody did the same for me when I was sixteen and couldn't explain where I'd been. She never asked twice. I think about her whenever I pick up the pen.

I use pencil these days.

#Teaching #Education`,
  },
  {
    title: "Walking on water",
    topics: ["Physics", "Biology"],
    body: `Water striders are the only animals that make me feel clumsy.

They stand on a pond as if it were a floor. Water molecules cling to each other, and at the surface that clinging acts like a thin stretched skin. The insect's legs are covered in waxy hairs that trap air, so the skin dents and doesn't break. Each leg can support many times the animal's own weight.

It's entirely a small creature's game. The force holding you up depends on the length of the edge where you touch the water. Your weight depends on your volume. Double your size and you get twice the support and eight times the weight. For a person to stand on a pond, they'd need feet measured in miles.

I mention this because I was asked, by a nine-year-old at a science fair, whether someone who was really good at sticking to things could stick to a river.

I said no, and I said it with a lot of feeling. You can't hold on to something that keeps agreeing with you. Grip needs a surface that pushes back. Water just politely moves over and lets you through, and then it's in your ears, and your evening is ruined, and your phone is gone.

"You sound really sure," she said.

I told her that I'd reviewed the literature. She got first prize. Her volcano was outstanding.

#Physics #ScienceFair`,
  },
  {
    title: "Position wanted",
    topics: ["Career"],
    body: `POSITION WANTED

Scientist, New York City. Biochemistry, biophysics, some engineering. Will also do lightbulbs.

Experience: Sixteen employers, two of whom are still speaking to me. Founded and lost one multinational company. Taught high school. Once held a doctorate, currently between doctorates.

Strengths: I work well under pressure, and under rubble. Quick learner. Quicker everything else. I can carry the new centrifuge up by myself, so you won't need to wait for the delivery guys.

Weaknesses: Punctuality. I also make jokes when I'm nervous, and I'm told it's a lot.

Availability: Days, mostly. I may need to step out. I'll always come back, and I might be a bit damp.

Salary: Yes, please.

References: My aunt will speak highly of me for as long as you let her. A certain publisher will call me the worst photographer in the history of the medium, then ask whether I've got anything from Tuesday. Please take both of these as positive.

What I'm hoping for: a bench, a window that opens, a team that likes hard problems, and something useful at the end of it. I'd like to make things that help people who'll never know my name. I have quite a bit of experience in that area.

I've interviewed at some very impressive places with tall glass lobbies. I'd honestly prefer a basement with good people in it.

Messages are open. If I don't answer right away, I'm hanging around somewhere with no signal.

#OpenToWork`,
  },
  {
    title: "Nobody can farm spiders",
    topics: ["Materials science", "Biology"],
    body: `Weight for weight, the silk a spider hangs from is stronger than most steel, and it can soak up more energy than Kevlar before it breaks. So why aren't we all wearing it?

Because you can't farm spiders. Put a thousand in a room and a week later you have one large spider.

People have tried some remarkable ways around this. Scientists have put silk genes into bacteria, yeast, silkworms, and famously into goats, who produced the protein in their milk. We can make the ingredients now. The spinning is the hard part.

Inside the spider, silk is stored as a thick liquid. As it travels down a narrowing duct, the acidity changes, water is drawn out, and the pull of the leg lines up the proteins. It turns from a fluid to a solid fiber in a fraction of a second, at room temperature, using water. Our factories need heat and harsh solvents to make something worse.

I got curious about this as a teenager and went at it from the other end. I skipped the protein and tried to copy the process. You need the right fluid, the right nozzle and the right pressure. I had a chemistry set, a watch strap, and no supervision of any kind.

I'm not going to publish the formula. I will say that the nozzle matters more than people think, and that you should point it away from your homework.

#SpiderSilk #MaterialsScience`,
  },
  {
    title: "Frequently asked questions about bruises",
    topics: ["Biology", "Physiology"],
    body: `Colleagues often ask me about bruises. I've put together some answers to save everyone time.

Why do they change color? Red blood cells leak into the tissue and your body takes them apart. Hemoglobin goes from red to bluish purple, then gets broken down into a green pigment called biliverdin, then a yellow one called bilirubin. You're watching a recycling plant.

Can you tell how old one is from the color? Only roughly. Yellow usually means it's at least a day or so old. Anyone who claims to do better than that is guessing.

Why do some people heal faster? Age, nutrition, sleep, medication, where the bruise is, and plain luck. Occasionally there's another factor. More research is needed.

Is it normal for one to be gone by lunchtime? No.

What was the question again? I forget.

How did you get that one? Door. And that one? Different door. Peter, that one's shaped like a hand. It was a very ornate door.

Should I see a doctor? Yes, if it's large and appears for no reason, if it's very painful or swollen, if it's on your head, or if you bruise far more easily than you used to. I mean it. Don't be a hero about this.

Is someone hurting you? Thank you for asking. Truly. Please keep asking people that. I'm all right, and I've got somebody I can talk to. If you don't, start with one person.

#Health #Biology`,
  },
  {
    title: "The walk-in fridge",
    topics: ["F.E.A.S.T.", "Engineering"],
    body: `At 6:40 on Saturday morning the walk-in refrigerator at F.E.A.S.T. stopped working, with four hundred pounds of donated chicken inside.

Here's how the day went.

6:45. My aunt calls. I'm already awake. I'm also already outside, for unrelated reasons.

6:52. I arrive. She asks how I got across town in seven minutes. I say the lights were green.

7:10. The compressor's fine. The fan that moves air over the cold coils has seized, so the cold is staying where it's made. A fridge doesn't add cold, it carries heat away, and nothing was carrying it.

7:30. The repair company can come on Tuesday.

7:31. I take the fan out of my own window.

8:15. Walt, our resident electrician, looks at my wiring and says a word I won't repeat. He does it again properly.

9:00. Thirty-eight degrees and falling. The chicken's safe. The volunteers applaud, and somebody puts a hairnet on me.

We were lucky. That fridge is older than I am, and it feeds about three hundred people a day. We're raising money for a new one, and small amounts help more than you'd think. If you work for a company that replaces kitchen equipment, please ask what happens to the old units.

My apartment is extremely hot now. I've been sleeping on the roof, which is nice, actually. You can see everything from there.

#FEAST #Community`,
  },
  {
    title: "Measuring things with Bruce Banner",
    topics: ["Collaboration", "Physics"],
    body: `Bruce Banner owns the most carefully calibrated radiation detector I've ever seen. He checks it every morning, like other people check the weather.

I'd asked for his help with a cheap badge for hospital workers. The people who run X-ray and scanning departments wear badges that track their dose, but in a lot of clinics the results take weeks to come back. We wanted something that changes color where you can see it.

Bruce handled the physics, and I worked on a polymer film that darkens as it absorbs energy. It took forty-one versions. Number twelve was beautiful and reacted to sunlight. Number thirty reacted to soup.

I expected Bruce to be frustrated. He's got a reputation. What I saw was a man who had built his whole day around noticing small changes early. He'd say "I'm going to take a walk" in a perfectly pleasant voice, and he'd go, and he'd come back, and we'd carry on. Nobody made a fuss of it. After a month I'd started doing it as well.

It struck me that we were designing a badge that does what he does. It shows you a little color while there's still plenty of time.

We've both had an unusual relationship with radiation. It came up once, over noodles. Neither of us said very much. He paid.

Version forty-one is in testing now. It's green. That was his joke, and I'm honored to have been there for it.

#Radiation #HealthTech`,
  },
  {
    title: "Why good ropes stretch",
    topics: ["Physics", "Materials science"],
    body: `There are two sorts of climbing rope, and mixing them up can kill you.

Static rope barely stretches. It's great for hauling gear, or for lowering yourself slowly. Dynamic rope can stretch by a third or so when it catches a fall. It feels alarming. It's also the reason that the climber gets up again, because it spreads the stop out over time.

A rope that catches you is really a machine for absorbing energy. Some of the energy goes into heat as the fibers rub together. A rope that stored it all and gave it back would be a bungee cord, and you'd be meeting your friends again on the way up.

So the ideal line is strong, stretchy and a bit lossy. It should give, then settle down. I've spent years trying to get that balance right, and here are my notes.

Too stiff, and your shoulder pays for it.
Too springy, and you get sick.
Too thin, and it's like grabbing a cheese wire.
Anchor it to something that was built by a good union crew.
Never trust a flagpole.
Look at where you'll be in two seconds, rather than at where you are.

I don't climb as a hobby, particularly. I'm just someone who thinks a lot about commuting.

If you do climb, retire your rope when the manufacturer tells you to. It remembers every fall, including the ones you've forgotten.

#Physics #Climbing`,
  },
  {
    title: "Two dozen pairs of falcons",
    topics: ["Biology", "New York"],
    body: `The fastest animal on Earth lives above a toll plaza.

New York City has a couple of dozen nesting pairs of peregrine falcons. They use bridges, church towers and office ledges because, to a falcon, Manhattan is just a set of cliffs full of pigeons. In a dive they can pass 200 miles an hour. There are small bony bumps in their nostrils which are thought to help them breathe at that speed.

Fifty years ago there were none nesting east of the Mississippi. DDT had thinned their eggshells until the eggs broke under the parents. The pesticide was banned, people raised chicks by hand and released them, and slowly the birds came back. Somebody carried boxes up bridge towers for years so that this could happen.

There's a pair I know fairly well. I'm not going to say which bridge. The female has a band on her left leg and a low opinion of me. I used to eat my lunch near her ledge until we had a conversation about boundaries, and I've still got the scar.

In spring she leaves the chicks for a few minutes at a time. They stand at the edge and flap and scream and don't go. Then one day one of them simply leans forward.

I always want to shout advice. I never do. She's got it handled, and I think I'd only put them off.

Look up more often. It's busy up there.

#Wildlife #NYC`,
  },
  {
    title: "Hobie Brown's harness",
    topics: ["Collaboration", "Engineering"],
    body: `Hobie Brown used to wash windows on skyscrapers, and he's one of the best engineers I've ever worked with. Those facts are related.

When you hang off the fortieth floor for a living, you form opinions about equipment. Hobie thought the standard harness was designed by somebody who had never been thirsty, or cold, or in need of a bathroom. So he built his own. Then he built better gloves, and then some other things that we needn't get into.

He came to work with me at Parker Industries, and I put him in a design review with six people who had excellent degrees. They'd made a safety clip. On paper it was perfect. Hobie put on a pair of wet gloves, shut his eyes, and tried to open it. It took him nineteen seconds.

He didn't say anything. He just handed it to the next person, along with the gloves.

We redesigned the clip. After that we had a box of wet gloves in every meeting room.

You can learn an enormous amount from someone who has used the thing in bad weather. They're often not in the room, because the room asked for a degree.

We've covered for each other at work a few times, Hobie and I. He's slightly taller. Almost nobody noticed, though somebody did say that I seemed more confident that day.

I was pleased for him.

#Engineering #Design`,
  },
  {
    title: "What went wrong at Parker Industries",
    topics: ["Career", "Leadership"],
    body: `I ran a company with offices on several continents. Then I didn't, and it was my doing. People still ask me what happened, so here's an honest list.

1. I didn't build the beginning. Someone else laid the foundations while I was, let's say, away from my desk. I inherited a plan that I'd never have written, and I was too embarrassed to ask basic questions about it.

2. I gave things away too quickly. I'd spent my life being broke, and I wanted everybody to have the good stuff. It's a fine instinct. It needs a spreadsheet.

3. I was the bottleneck. Every big decision needed me, and I was regularly unavailable for reasons I wouldn't explain.

4. I hired a bodyguard who caused more damage than he prevented. The optics were terrible. The insurance was worse.

5. When it came down to it, I had to choose between saving the company and keeping something dangerous out of the wrong hands. I destroyed my own servers. I'd do it again. Thousands of people lost their jobs, and I'd do it again, and I think about them all the time. I've never found a way to make those two halves add up.

I wrote to everyone I could. Some of them wrote back. A few had started something new together, and they asked me to advise them.

I said yes, as long as I'm never in charge of anything.

#Leadership #Startups`,
  },
  {
    title: "The cloned cat",
    topics: ["Biology", "Genetics"],
    body: `In 2001, scientists in Texas cloned a calico cat called Rainbow. The kitten, CC, had exactly the same DNA in her cells. She was born a different color.

A calico's patches depend on which copy of a gene gets switched off in each cell, very early on, more or less by chance. Run it again and the dice fall another way. The people who'd hoped to get their old pets back were very disappointed. CC, I'm told, was a lovely cat.

Identical twins have different fingerprints, for similar reasons. Your genes are more like sheet music than a recording.

I have some strong feelings about this topic.

There was a period in my life when I genuinely wasn't sure I was the original. It's a hard thing to describe at a dinner party. I had my memories and my face, and a pile of evidence that they might belong to someone else. It kept me up at night. It kept both of us up, in fact.

What settled it was something small. A friend rang and needed help moving a sofa, and I went. Nobody at the other end of that sofa cared about my provenance.

The other fellow turned out to be a good man. He made different choices from the same beginning, and some of them were better than mine. I miss him.

You aren't a copy of your beginnings. Go and help somebody with their sofa.

#Genetics #Identity`,
  },
  {
    title: "Feynman's glass of ice water",
    topics: ["Materials science", "Teaching"],
    body: `The best science demonstration ever shown on television used a clamp, a piece of rubber and a glass of ice water.

It was 1986. The space shuttle Challenger had been lost, and a commission was trying to find out why. The physicist Richard Feynman took a sample of the rubber used to seal the rocket boosters, squeezed it in a small clamp, and dropped it into his drink. When he took it out and released the clamp, the rubber didn't spring back. It stayed squashed for a few seconds.

The launch morning had been freezing. A few seconds was too long.

All polymers have this problem somewhere. Cool them enough and their long molecules can't wriggle past each other. They go sluggish, then leathery, and eventually they behave like glass. The engineers knew. They had argued against launching the night before, and they'd been overruled.

I test everything I make in a freezer now. I started after a January evening when a line I was counting on came out like dry spaghetti. I had a few moments to consider the chemistry, and then an awning was very kind to me.

When I teach this, I don't spend long on the rubber. I ask the class who in the story had the information, and who had the power, and what it would have taken to get one to the other.

Nobody ever finishes that discussion before the bell.

#Engineering #SafetyCulture`,
  },
  {
    title: "Dear first-year",
    topics: ["Academia", "Teaching"],
    body: `Dear first-year student,

You're going to walk into Empire State University thinking that everybody else has been given a manual. I thought so too. I was so busy worrying about my aunt, who was in the hospital, that I walked past people who were trying to say hello. They decided I was stuck up. It took me months to repair that, and those people became the best friends of my life.

So, some notes.

Say hello back. Even if your head is on fire.

Sit near the front, unless you'll need to leave in a hurry, in which case choose the aisle and apologize in advance.

Find the lab technician and learn their name. They know where everything is, including the bodies. I say that fondly. Mostly.

The coffee cart on the east side of the quad is better and cheaper. Tell them Peter sent you, and then pay what I owe.

Go to office hours before you're in trouble. Professors get lonely.

Take a picture with your friends on an ordinary day. Don't wait for graduation. You'll want the ordinary one, and I can't stress this enough.

And if somebody brilliant and kind asks you to go for coffee, and you've got something important to do, think very hard about how important it is.

You're going to be fine. You're allowed to be fine and scared in the same week.

Yours, from the back row by the window,
Peter

#College #STEM`,
  },
  {
    title: "Bones keep the receipts",
    topics: ["Biology", "Physiology"],
    body: `A professional tennis player's serving arm has noticeably thicker bone than the other one.

Bone feels like scaffolding, but it's closer to a construction site. One group of cells is always taking it apart, and another is always putting it back. They respond to load. Push on a bone regularly and it's rebuilt thicker along the lines where you pushed. Stop, and it gets thinner. Astronauts can lose one percent or more of the bone density in their hips every month, because nothing is asking their hips for anything.

This has a name, Wolff's law, and it's from the 1800s. I like it a lot, because it means your skeleton is a diary. An expert can look at an X-ray and tell you that somebody carried heavy loads, or rode horses, or spent years working on their knees.

It's also why I'm shy about X-rays.

The last technician who took one of mine was quiet for some time. She asked what I did for a living. I said photography. She asked what I was photographing.

For the rest of you, the practical version is cheerful. Walking counts. Climbing stairs counts. Carrying your shopping counts. Older people gain from strength training too, and my aunt now deadlifts the soup pots on purpose.

Your bones are listening to what you do each day, and they assume you're going to keep on doing it.

Give them something good to prepare for.

#Physiology #Health`,
  },
  {
    title: "Seeing isn't data",
    topics: ["Research", "Psychology"],
    body: `I once spent twenty minutes fighting my way out of a room that wasn't there.

I'll leave out the circumstances. There was smoke, some very good projection, and a man with a theatrical background who felt underappreciated. The walls were closing in. I could have drawn them for you. They were made of light.

It left me with a lifelong interest in how easily we're fooled, and it's made me a better scientist.

Your brain doesn't show you the world. It makes a best guess and then edits out the joins. There's a blind spot in each of your eyes, and you've never noticed it, because your brain paints over the hole with whatever is nearby. Magicians make a living in that gap. So do bad graphs.

In the end, I got out by closing my eyes. I stopped asking what I could see, and paid attention to everything else. There was no echo. The air was moving through a solid wall. My instincts were bored, when they ought to have been screaming.

That's my whole method for reading research now. If a result is spectacular, I close my eyes for a moment. Does it fit with anything we know from a different direction? Who set up the lights? What would I expect to feel if it were true?

Most astonishing claims have a man behind them with a smoke machine.

He's very talented, by the way. He should've been given the part.

#CriticalThinking #Research`,
  },
  {
    title: "Made of fingernail",
    topics: ["Biology"],
    body: `A rhino's horn is made of keratin. It's the same protein as your hair and your fingernails, packed into a dense cone, with a harder core that contains calcium and melanin. The outside wears away and the center doesn't, so the animal sharpens itself like a pencil.

There's no bone in it and no medicine in it. People have been killing rhinos for a very large fingernail.

Some reserves now trim the horns under anesthetic, so that there's nothing to steal. It doesn't hurt, and they grow back. Others use dogs, drones, and local rangers, who are often paid very little to do something extremely brave. If you want to give money to conservation, look for the groups that pay the rangers.

Speaking as someone who's been charged, I can tell you a few things about momentum. A rhino can weigh two tons and run at over thirty miles an hour. You aren't going to stop that, and you'd be silly to try. But mass that's hard to stop is also hard to turn. Wait until it's committed, then be somewhere else. Ideally, be somewhere else in front of a sturdy wall.

I was talking about the zoo, of course. It was an incident at the zoo.

I felt sorry for him afterwards. Everybody sees the horn, and hardly anyone asks whether he ever wanted to wear it.

#Conservation #Wildlife`,
  },
  {
    title: "Write it down at the time",
    topics: ["Lab life", "Research"],
    body: `My lab notebook from sophomore year contains the following entry, in full:

"IT WORKED. Remember how."

I did not remember how.

It took me eleven weeks to make it work again. Here's the system I've used ever since, and it's dull, and it's saved me more time than any instrument I own.

Write while it's happening. Afterwards, you'll write what should have happened.

Use pen. If you get it wrong, cross it out with one line so that you can still read it. The mistakes are data, and they're often the better data.

Put the weather in. I'm serious. I found a humidity problem two years later because I'd complained about the rain.

Note who was there. They'll remember things that you don't, and they deserve the credit.

Record how you were. "Tired." "Left arm not great." "Distracted, big lizard." You'll start to see patterns in your own errors. Mine cluster after midnight, and around the anniversary of certain dates.

Never tear out a page. I had a colleague who tore out pages, and it was the first sign of a much larger problem.

Finally, keep the notebook somewhere sensible. I once left mine stuck to the underside of a water tower for safekeeping. It was very safe. It was so safe that I had to buy a new one.

If anybody works on rooftops near 31st Street and finds a green notebook, it's mine. Page 60 is private.

#LabLife #Research`,
  },
  {
    title: "The R train, explained",
    topics: ["Physics", "New York"],
    body: `You can learn a good deal of classical mechanics from standing up on the R train.

The train pulls away and you lurch backward. Nothing has pushed you. The floor left, and your body was happy where it was. That's inertia, Newton's first law, available for the price of one fare.

The train brakes and you go forward. It turns left and you drift right. In each case you're trying to carry on in a straight line, and the train is the one with other plans.

Now for technique. Stand sideways to the direction of travel, feet apart, because you're most stable along the line between your feet. Bend your knees a little. Keep your weight low. Don't grip the pole like it owes you money, because a locked arm passes every jolt straight to the rest of you.

I'm told I have unusual balance. A little girl once watched me for six stops while I read a paper with both hands, through the bad curve before Queens Plaza. She tried to push me over. I respected her commitment to the experimental method.

I don't always take the subway. There are quicker ways across town. But I ride it when I can, because it's the only place where the whole city has to stand next to each other and lean the same way at the same time.

I find it reassuring. We're all being thrown around by the same thing.

#Physics #NYC`,
  },
  {
    title: "Will we ever use this?",
    topics: ["Teaching"],
    body: `Every teacher gets asked. Mine came from a boy named Darnell, during trigonometry, with his head on the desk.

"Mr. Parker. When are we ever going to use this?"

There's a standard answer about engineers and bridges. I've given it. Nobody has ever sat up straighter because of it.

So I told him the truth, with a few things filed off. I said that I'd used it on my way to work. I'd needed to get from one spot to another, there was something tall in between, and I had to know how much line to let out. If you know the height and the angle, you know the length. If you get it wrong, you meet the side of a bank.

"You were flying a kite?" he said.

"Something like that."

He thought about it. He asked what happens if the wind changes halfway. That's an excellent question, and it took us the rest of the hour and most of the whiteboard. We did vectors by accident. He was annoyed when he found out.

I don't think kids are really asking about usefulness. They're asking whether the person at the front has ever cared about this stuff when it wasn't their job to. They can smell the answer.

You don't have to make it relevant to their lives. Tell them how it got into yours.

Darnell flies drones for the parks department now. He sent me a picture of the bank.

#Teaching #Math`,
  },
  {
    title: "How a mask actually works",
    topics: ["Physics", "Health"],
    body: `I know more than most people about breathing through fabric, so let me clear something up.

A good respirator isn't a sieve. If the holes were small enough to stop every particle by size, you'd pass out. It's more like a forest. The fibers are far apart, and the trick is getting things to bump into a tree.

Large particles can't follow the air around the bends, so they go straight on and hit a fiber. The tiniest ones get knocked about by air molecules and wander into a fiber by chance. The awkward ones are in the middle, at around 0.3 microns, too light for one and too heavy for the other. For those, the fibers carry a permanent electric charge that pulls them in.

That's why you shouldn't wash an N95. You rinse off the charge, and it looks exactly the same and stops working.

Fit matters even more. Air is lazy and will take any gap you leave it. If your glasses fog up, so does everyone else's afternoon.

Other observations from a long and varied career: a full-face design is warm in August. Wool is a mistake. You can't eat a hot dog without lifting it, and somebody will take a photograph. And if you sneeze in there, that's your life now.

Wear one when it counts. It does protect you. Mostly, though, it's for the people around you, and I've always thought that's the best reason to put on a mask.

#PublicHealth #Physics`,
  },
  {
    title: "How many windows are there in Manhattan?",
    topics: ["Physics", "New York"],
    body: `Somebody asked me this in an interview once. They wanted to see how I'd think. I said, "Roughly, or do you need the ones that open?"

It's called a Fermi estimate, after the physicist Enrico Fermi, who liked to get surprisingly good answers out of almost no information. You break a huge question into small ones that you can guess, and you let your mistakes cancel each other out.

Try it. About 1.6 million people live on the island. Say two people per home and five windows each. That's four million. Offices probably add as many again, and then there are hotels, schools and shops. Call it ten million, and be happy if you're within a factor of three.

The answer doesn't matter much. The habit does. If somebody tells you a number on the news, you can check in thirty seconds whether it's even in the right neighborhood.

I then told the panel which buildings had the cleanest ones, what time the sun hits the east side of the Chrysler Building, and that the forty-third floor of their own headquarters had a latch that didn't close properly.

There was a pause.

I explained that I was a photographer.

They fixed the latch. They didn't hire me. I noticed the second part because I got a letter, and the first part because I'd been meaning to mention it for weeks.

#FermiEstimate #Interviews`,
  },
  {
    title: "Science hour at the shelter",
    topics: ["F.E.A.S.T.", "Teaching"],
    body: `On Saturday mornings, the dining hall at F.E.A.S.T. turns into a laboratory with very sticky tables. I can only take the blame for some of it.

We get between six and twenty children. Some are staying with us. Some come from the neighborhood because their friends do. Nobody's asked which is which, and that's the one rule I'm strict about.

The budget is zero, so we use what the kitchen has. Red cabbage water changes color when you add vinegar or baking soda, so it'll tell you what's an acid. An egg left in vinegar loses its shell and bounces, up to a point. Two sheets of newspaper can hold down a ruler when you hit it, because of the weight of all the air above.

A girl named Imani has been here for five weeks. She's eight. She keeps her results in a notebook that a volunteer gave her, and she's never once let me skip the control group. Last Saturday she asked if she could take her notebook with her when they move into their apartment.

They're moving into an apartment.

I had to go and check on something in the pantry for a minute.

We could use magnifying glasses, notebooks, and one more adult who doesn't mind purple hands. If that's you, we start at ten. The kids will tell you I'm never there at ten. The kids are keeping a graph.

#FEAST #STEMeducation`,
  },
  {
    title: "Bacteria take a vote",
    topics: ["Biology"],
    body: `There's a squid in Hawaii that hunts by moonlight and doesn't cast a shadow.

The bobtail squid keeps glowing bacteria in a pouch on its underside. At night it matches the light coming down from above, so from below it vanishes. It's one of the best costumes in nature, and it has to be put on fresh every evening.

The clever part is the bacteria. A single one doesn't bother to glow, because nobody would notice, and it costs energy. Each of them leaks out a small signal molecule. When there's a crowd, the signal builds up, and once it passes a certain level they all switch on together. It's called quorum sensing. They're counting themselves.

Lots of bacteria do this, including some nasty ones that wait until there are enough of them to overwhelm you. So researchers are trying to jam the signal. The germs would still be there, and each one would think it was alone.

I find that idea quite haunting. The difference between a harmless speck and a force of nature is whether it knows that there are others.

I worked by myself for a long time. I thought it was safer for everybody. Then one very bad day I looked up, and there were people coming from every direction, some of whom I'd have sworn didn't like me.

Leak a little signal. You might be closer to a quorum than you think.

#Microbiology #Teamwork`,
  },
  {
    title: "In defense of vultures",
    topics: ["Biology"],
    body: `Nobody has a vulture on their coffee mug, and I think that's a shame.

A vulture's stomach acid is strong enough to break down the bacteria behind anthrax and botulism. The birds eat what would otherwise poison the water and spread disease. In the 1990s, vultures in India started dying from a painkiller that was being given to cattle. The population crashed by more than 95 percent. Carcasses piled up, feral dogs multiplied, and rabies spread. Economists have since linked the loss to hundreds of thousands of human deaths.

We found out what they did for a living when they stopped.

The bald head is practical, by the way. Feathers would get filthy. They also soar for hours, hardly flapping, by riding columns of warm air. I've watched that technique from fairly close up and it's magnificent.

I used to know an older engineer who built a flying harness on the same principle. He was brilliant. His business partner cheated him out of the company, and everybody assumed that a man of his age would go quietly. He did not. We've had words about his methods, frequently at altitude.

I've never been able to argue with how it started, though. He was useful, and then he was invisible, and then he was angry.

Check on the people who do the unglamorous work in your building. Do it before they stop.

#Conservation #Ecology`,
  },
  {
    title: "Seams",
    topics: ["Materials science"],
    body: `I've been making my own workwear since I was fifteen, and I've got notes.

Knits stretch because of their structure. The yarn runs in loops, and the loops change shape when you pull. Woven cloth is a grid, so it stretches very little, except on the diagonal. That's why a dress cut "on the bias" drapes so nicely, and why your jeans don't forgive you.

Most people get the fabric right and the thread wrong. A straight stitch in a stretchy garment will pop the first time you reach for a high shelf. Use a zigzag or a proper stretch stitch, so the thread has some slack to give. Put extra panels under the arms. Put more in than you think. Don't find this out in public.

Other lessons:

Red bleeds. Wash it separately, or enjoy your pink socks. I've enjoyed mine for years.

Test the color in daylight. Something that looked like a tasteful navy in my bedroom turned out to be very, very blue.

Make two. If you can, make six.

White lenses... sorry, white buttons show every fingerprint.

And keep a repair kit with you. I can do most of a sleeve on one crosstown bus.

I've since been given suits that were designed by billionaires, with a computer in the lining. They were extraordinary. I still reach for the one with the crooked seam at the shoulder. I know exactly what it can take, because I'm the one who keeps on fixing it.

#Textiles #MaterialsScience`,
  },
  {
    title: "The rules on the lab door",
    topics: ["Lab life", "Teaching"],
    body: `I was asked to update the safety rules for a shared lab. Here's what's now on the door.

1. Wear the goggles. They only look silly until you need them.

2. No food. This includes gum. This includes "just a cracker." I'm looking at the biophysics group.

3. If you spill something, say so right away. You won't get in trouble. You'll get in trouble if I find it with my shoe.

4. Don't work alone with anything that can explode, bite, or have opinions.

5. Know where the exits are. There are two doors. There are also five windows, and those are not exits, no matter who you've seen using them.

6. If an experiment starts to glow, and it isn't a glowing experiment, leave.

7. Never test it on yourself. I don't care how sure you are. I've known four people who were sure. Two of them have had to register as a species.

8. Check inside the radiation shielding for insects before you switch on. Yes, every time. I'll wait.

9. Label everything with your name, the date, and what it is. "Peter's goo" isn't a label. That one's on me.

10. If you're tired, go home. The samples will keep. So will the problem. I promise that nobody ever lay awake wishing they'd pipetted at 3 a.m.

Somebody has added an eleventh in green marker. It says "Why is there a footprint on the ceiling?"

I've referred the matter to facilities.

#LabSafety #Research`,
  },
  {
    title: "What an actress taught me about talks",
    topics: ["Career", "Communication"],
    body: `My worst conference talk had fifty-two slides. I know, because I apologized for each of them.

A friend of mine was in the audience. MJ is an actress, and she'd come along to be supportive. Afterwards I asked her how it went. She said, "Tiger, I loved your shoes." I'd been looking at them for forty minutes, so I suppose she'd had the chance to study them.

Then she took me to an empty theater and fixed it. This is what she told me.

Pick one person and talk to them. Finish the thought, then find another person. A room is only a lot of single people sitting down.

Stop before the important bit. You'll feel as if you've been silent for a year. It's about two seconds.

Don't say you're nervous. They're on your side, and you'll just make them worry.

If something goes wrong, use it. She once had a piece of scenery fall on her in the second act, and she gave it a line.

And cut the jokes you're hiding behind. That one stung. I make a lot of jokes when I'm scared. She'd noticed, years ago, that they get better as things get worse.

I gave the same talk a month later with nine slides. Somebody came up at the end and asked a question about the science. It had never happened before.

She was in the third row. I picked her first.

#PublicSpeaking #Science`,
  },
  {
    title: "Scorpions under a black light",
    topics: ["Biology"],
    body: `If you shine an ultraviolet torch at a scorpion, it lights up blue-green like a nightclub sign.

Every species we've checked does it, or very nearly. The glow comes from compounds in the outer layer of the shell. Freshly molted scorpions don't have it until they harden. Fossils that are hundreds of millions of years old can still glow.

And nobody's sure what it's for.

There are some good ideas. It might help them find each other. It might be a sort of sunscreen. My favorite is that the whole body works as a light detector, so a scorpion can tell if any part of it is sticking out from under cover, by turning itself into one big eye. Or it might do nothing. It could be a side effect of a chemical that's useful for some other reason.

I love telling students this one, because it's a question you can hold in your hand. It's been sitting there for anyone with a twelve-dollar flashlight, and we still don't know. You don't need a particle accelerator to find the edge of what people understand. Sometimes it's under a rock in Arizona.

A practical tip for campers: shake out your boots, and take the flashlight. You'll be amazed how many there are. You may prefer not to know.

I used to check behind me with one on the walk home. It was a specific concern. He was much larger, and he didn't glow at all, which I felt was cheating.

#Biology #OpenQuestions`,
  },
  {
    title: "Three thousand of you",
    topics: ["Career", "Community"],
    body: `There are over three thousand people following this page now. I assume that most of you are here for my aunt.

I started writing these because a careers counselor told me that I had "no visible presence." I laughed so hard that she asked if I needed some water.

Here's what I've learned from six months of it.

The posts I worked hardest on sank without a trace. The one about how to fix a fridge got four hundred comments, and at least a dozen of them were from refrigerator engineers, who are the kindest people on the internet.

You like the failures. Whenever I've written about something that I lost or broke, I've had messages from strangers saying "me too." I've kept every one of them. Some nights I read them on the roof.

Some of you turned up at F.E.A.S.T. in person. You washed dishes, and you brought coats. One of you brought a commercial dishwasher, in a van, and wouldn't give a name. I have a lot of respect for that.

And several of you have written to say that you've noticed a pattern in my schedule, and that you've got a theory.

It's a great theory. You've put real work into it. There's a map. I'd only say that correlation isn't causation, that lots of people are about my height, and that I'd be grateful if you'd keep the map to yourself.

Thank you for reading. Truly.

#Community`,
  },
  {
    title: "Tuesday, 6 a.m.",
    topics: ["Wellbeing", "New York"],
    body: `I finished a long night at about six this morning. It had been one of the hard ones, and I hadn't been in time for all of it.

I sat down on a ledge to get my breath, and I was working my way through the usual list. If I'd left sooner. If I'd gone left.

Then the lights came on in the bakery across the street. A man in an apron rolled up the shutter. A bus let out a sigh at the corner and two nurses got off it, laughing at something. A woman I've never met walked out with a broom and swept her piece of the sidewalk, and then she swept the next store's piece too.

None of them knew what sort of night it had been. They were just getting on with holding the place together.

I've spent years believing that the city depends on a few people who show up when things are at their worst. I'm grateful to those people. But it's held up by somebody making four hundred rolls in the dark, every day, whether or not there's an emergency.

If you're one of the people who open up in the morning, I don't think anybody says this to you. I sleep better because of you. When I sleep.

I went down and bought a roll. It was still warm. The man looked at my face, gave me a second one, and wouldn't take any money.

Then I went home and tried again.

#NewYork`,
  },
  {
    title: "Tardigrades don't give up",
    topics: ["Biology"],
    status: "scheduled",
    body: `In 2007, scientists put some tiny animals on the outside of a satellite and left them in open space for ten days. Many of them survived.

They were tardigrades, also known as water bears. They're about half a millimeter long, and they have eight stubby legs and a face like a vacuum cleaner. You can find them in the moss on an ordinary roof. I collect mine from a lovely patch on the north side of a water tower in Queens.

When life gets impossible, a tardigrade pulls in its legs, loses almost all of its water, and shrinks into a little barrel called a tun. Its chemistry nearly stops. It can stay like that for years. Add a drop of water, and it'll stretch, wobble and walk off as though it had only missed a bus.

People like to call them indestructible. They aren't. In normal life, they're soft and quite easy to squash. What they've got is the ability to stop. They don't push through the drought. They curl up and let it go past.

I've been held under something heavy once or twice, and I can tell you there's a time for straining every muscle you have until it shifts. I'm known for it. I'd never thought of the other option as strength.

This weekend, I'm going to try being a barrel. Please don't add water until Monday.

#Biology #Rest`,
  },
  {
    title: "Why a spider's web hums",
    topics: ["Physics", "Biology"],
    status: "scheduled",
    body: `A web isn't only a net. It's an instrument, and the spider sits in the middle with a foot on every string.

Most web-building spiders see badly. What they know about the world comes to them as vibration. A struggling fly feels different from a leaf, and a leaf feels different from a careful male who's plucking the thread to say that he isn't dinner. The spider can tell where on the web it's happening by comparing what arrives at each leg.

It tunes the thing, too. It can tighten or loosen the threads, and change how the signals travel.

A team at MIT once turned the structure of a web into sound, giving each strand its own note. It's beautiful and a little frightening. I listened to it with headphones on, and I had to take them off, because I kept turning to look at things that weren't there.

I think about this in the early hours, when the city's quiet enough to hear. If you put your hand flat on a bridge cable, you can feel the trucks, then the train, then the wind. After a few years you learn what normal feels like. Then one night something's wrong, a long way off, and you're up before you know why.

Find the thing that you can feel every string of. It might be a classroom, or a kitchen, or a block. Then stay near the middle and pay attention.

#Physics #Biology`,
  },
  {
    title: "Save the date: F.E.A.S.T. open house",
    topics: ["F.E.A.S.T.", "Volunteering"],
    status: "scheduled",
    body: `F.E.A.S.T. is having an open house, and I've been told to make it sound fun. I've also been told that I'm in charge of balloons.

Here's the plan.

Aunt May will be giving tours. She'll show you the kitchen, the dormitories and the training room, and she'll have found out your whole life story by the second landing. Don't resist. It's quicker.

Walt is running a workshop on basic home electrics. Learn to change an outlet without changing your hairstyle.

Dolores is in charge of the coat room, and she'll take donations at the side entrance.

Imani is coming back to visit, and she'll be doing the cabbage experiment. She's asked me to assist. She's also sent me a list of my errors from last time.

There'll be wheatcakes. There will not be enough wheatcakes. Come early.

If you've been thinking about volunteering and you aren't sure what you'd do, this is the day for you. Nobody will hand you a form. Just come and stand about, and see where you get pulled in. It's how all of us ended up here.

I'm giving a short talk at two o'clock about why this place matters to me. If I'm not there at two, May has a copy. If I'm not there at three, she has a second, funnier version that she wrote herself, and I'm told it's about me.

Bring a friend. Bring socks.

#FEAST #NewYork`,
  },
  {
    title: "DRAFT: the elevator post",
    topics: ["Physics"],
    status: "draft",
    body: `DRAFT, needs an ending

If an elevator cable snaps, should you jump just before it hits the bottom?

People ask me this at parties. The short answer is no. If you're falling at fifty miles an hour and you jump as hard as you possibly can, you might take off five or six. You'd also have to time it perfectly, in the dark, while floating. It's much better to lie flat on your back in the middle of the floor and spread out the force.

The good news is that it basically never happens. An elevator hangs on several cables, and any one of them can hold the whole car. If they all went, there are brakes that grab the rails by themselves. Elisha Otis proved it in New York in the 1850s by standing on a platform above a crowd and having the rope cut. He dropped a few inches and stopped. The crowd went wild. I'd have loved to see it.

There's a third option, where someone on the outside gets hold of the car. I don't recommend relying on this. It's very hard on the shoulders, the doors are never where you want them, and everybody inside is filming.

[Is that too specific? Check with MJ]

[Find a source for the number of cables]

So next time you're nervous in an elevator, remember that the stairs are statistically

Sorry, I can hear something. Back in a minute. Finish this later

#Physics #Elevators`,
  },
  {
    title: "DRAFT: letter to a new mentee",
    topics: ["Career", "Teaching"],
    status: "draft",
    body: `DRAFT, ask Miles if he minds

I've been mentoring a student from Brooklyn. He's better than I was at his age, and I'm being very mature about it.

He reached out because we had something unusual in common, and I was the only person he could think of who might understand. I nearly said no. I've lost people, and I'd decided that the safest thing I could do for anyone young was to keep well away from them.

He was going to do it anyway, though. With me or without me. So the only real question was whether he'd have somebody to call.

What I've tried to teach him: check your equipment twice. Eat before, not after. Tell your mother something true, even if you can't tell her everything. You're allowed to be scared, and you're allowed to leave.

What he's taught me: there are other ways to do it. I'd worked out every move by myself, by falling off things. I thought that was the only way to do it. He watched me for a week and then asked, very politely, why I always land on my bad knee.

I hadn't known that I had a choice.

He has his own style now. Different music, better sneakers, and a couple of tricks I can't do at all. I used to look at him and see myself. I don't any longer, and I think it's the best thing I can say about either of us.

[Too much? Take out the part about the knee]

#Mentoring`,
  },
];
