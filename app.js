(function () {
  "use strict";

  const SAMPLE_PACKAGES = [
    {
      key: "responsible-ai",
      topic: "How Small Businesses Can Use AI Responsibly",
      format: "Guide",
      title: "A Practical Guide to Responsible AI for Small Businesses",
      wordCount: 590,
      image: "assets/01_responsible_ai.png",
      imageAlt: "Editorial illustration about responsible AI use in a small business.",
      imageCaption: "Bundled sample visual: responsible AI for small businesses.",
      markdown: String.raw`# A Practical Guide to Responsible AI for Small Businesses

**Topic:** How Small Businesses Can Use AI Responsibly  
**Format:** Guide  
**Word count:** 590

![Sample visual](01_responsible_ai.png)

## Start With a Real Business Problem

Artificial intelligence can help a small business save time, serve customers faster, and turn scattered information into useful ideas. The best starting point is not buying the newest tool. It is choosing one clear, low-risk problem. A neighbourhood bakery might draft social posts, a repair shop might summarize customer feedback, and a consultant might create a first outline for a proposal. These jobs are useful but still easy for a person to review. Write down the task, the expected benefit, and what a good result should look like before testing any AI system.

## Keep People in Charge

AI should support a decision, not quietly become the decision-maker. Assign an owner to review every customer-facing output. The reviewer should check facts, tone, prices, promises, and anything that could affect a person. This matters because generative AI can produce confident wording even when the underlying detail is wrong. For higher-impact areas such as hiring, credit, medical advice, or legal decisions, a small business should obtain qualified guidance and use stronger controls. A simple rule works well: the greater the possible harm, the more human oversight is required.

## Protect Customer and Employee Data

Do not paste personal, confidential, or commercially sensitive information into an AI tool unless the business has deliberately approved that use. Remove names, contact details, account numbers, health details, and internal secrets from prompts. Check the provider's data retention, training, access, and deletion settings. Give employees a short list of approved tools and explain what data is prohibited. Store API keys in a secure environment file rather than inside source code. Collect only the minimum information needed for the task, and delete generated files when they no longer serve a business purpose.

## Test for Quality and Fairness

Create a small test set before using the workflow regularly. Include typical requests, difficult cases, and examples involving different groups of customers. Review whether the output is accurate, respectful, accessible, and consistent with company policy. Record common failures so the prompt or process can be improved. If an AI system repeatedly produces stereotypes, unsupported claims, or misleading images, pause the use case rather than treating those failures as normal. A monthly spot check is often enough for a low-risk pilot, while important workflows need closer monitoring.

## Be Open About AI Use

People should not be misled about who or what created an experience. If AI materially creates an image, article, or support response, add a clear disclosure where it is useful. Make it easy for customers to reach a human, correct a mistake, or ask how their information was used. Keep a simple log containing the tool, purpose, owner, review date, and known limitations. This is not heavy bureaucracy; it is a lightweight way to build trust and remember why a decision was made.

## Use a Small Pilot and Improve

Run the first use case for two to four weeks. Track time saved, editing effort, quality issues, customer feedback, and cost. Continue only when the benefit is real and the risks are controlled. Expand one use case at a time instead of automating the whole business at once. Responsible AI is not a one-time checklist. It is a habit of choosing appropriate problems, protecting people and data, checking results, and improving the process as the technology changes.

## Quick Checklist

Before launch, confirm that the purpose and owner are clear; prohibited data is documented; a person reviews the result; difficult examples have been tested; AI use is disclosed when appropriate; and there is a way to report or correct errors. With these basics in place, a small business can gain practical value from AI without giving up judgment, privacy, or customer trust.`
    },
    {
      key: "urban-gardening",
      topic: "The Future of Urban Gardening",
      format: "Trend Analysis",
      title: "The Future of Urban Gardening: From Hobby to City Infrastructure",
      wordCount: 600,
      image: "assets/02_urban_gardening.png",
      imageAlt: "Editorial illustration showing productive green spaces integrated into a city.",
      imageCaption: "Bundled sample visual: the future of urban gardening.",
      markdown: String.raw`# The Future of Urban Gardening: From Hobby to City Infrastructure

**Topic:** The Future of Urban Gardening  
**Format:** Trend Analysis  
**Word count:** 600

![Sample visual](02_urban_gardening.png)

## A New Role for Growing in Cities

Urban gardening is moving beyond a few pots on a balcony. In many cities, it is becoming part of how neighbourhoods think about food, heat, water, community, and unused space. Rooftops, schoolyards, warehouses, apartment walls, and small public plots can all support some form of growing. These projects will not replace rural agriculture, but they can supply fresh herbs and vegetables, shorten selected supply chains, and help residents understand where food comes from. The next phase will be defined less by novelty and more by practical integration into everyday city life.

## Smarter, Smaller Growing Systems

Compact technology is making cultivation possible in places that once seemed unsuitable. Modular raised beds, vertical towers, hydroponic systems, low-cost sensors, and efficient lighting let growers use limited space more carefully. Sensors can track moisture, temperature, and nutrient levels, while simple automation can reduce overwatering. The important trend is not technology for its own sake. Successful systems hide complexity and give residents clear actions. Affordable, repairable equipment will matter more than impressive dashboards that require specialist support.

## Climate Adaptation Will Drive Investment

Cities face hotter summers, intense rainfall, and pressure on green space. Gardens can contribute shade, absorb some stormwater, support pollinators, and cool small local areas. Future projects are likely to combine food production with these wider benefits. A rooftop might include vegetables, native flowers, rainwater storage, and shaded community seating. Public funding may increasingly favour designs that provide several outcomes at once. However, planners will need realistic evidence: a garden's environmental value depends on its size, location, maintenance, water use, and the materials used to build it.

## Community Models Will Matter

Urban gardening succeeds when people have a reason and a structure to keep participating. Shared plots can strengthen social connections, support education, and create welcoming spaces for older adults and children. New models may include apartment subscriptions, school partnerships, local restaurant sponsorship, and paid garden coordinators. These arrangements solve a common weakness: enthusiasm is high at launch, but maintenance becomes unclear later. The future is therefore as much about governance as growing. Clear ownership, accessible design, schedules, and conflict-resolution rules will distinguish lasting gardens from abandoned pilots.

## Limits and Risks

Urban growing has constraints. Land can be expensive, roofs require structural checks, and contaminated soil may need testing or replacement. Hydroponic systems use equipment and electricity, while outdoor projects can struggle with pests, theft, or irregular volunteer capacity. Claims about local food can also be exaggerated. A small garden will not feed an entire neighbourhood. Strong projects state their purpose honestly, whether it is education, community wellbeing, limited produce, climate resilience, or a combination. They also plan for water, safety, accessibility, and long-term operating costs from the start.

## What to Watch Next

The strongest signal will be integration with buildings and public services. Watch for building codes that encourage productive roofs, housing developments that include shared gardens, and city programs that connect growers with schools and food banks. Better crop varieties for compact spaces and simpler automation will lower the entry barrier. Data may help teams compare yields and water use, provided it does not turn a community activity into an overly technical exercise. The winning solutions will fit the people and place rather than copy a standard model.

## Outlook

Urban gardening is likely to become a modest but valuable layer of city infrastructure. Its greatest impact will come from combining fresh food with learning, biodiversity, cooling, water management, and social connection. The future is not a single futuristic farm. It is a network of many appropriately scaled spaces, supported by simple tools and clear community ownership. Cities that treat these gardens as long-term systems rather than decorative experiments will gain the most.`
    },
    {
      key: "digital-detox",
      topic: "Why a Digital Detox Matters",
      format: "Opinion",
      title: "A Digital Detox Is Not Anti-Technology—It Is How We Take Back Attention",
      wordCount: 598,
      image: "assets/03_digital_detox.png",
      imageAlt: "Editorial illustration of a calm, screen-free moment outdoors.",
      imageCaption: "Bundled sample visual: reclaiming attention through a digital detox.",
      markdown: String.raw`# A Digital Detox Is Not Anti-Technology—It Is How We Take Back Attention

**Topic:** Why a Digital Detox Matters  
**Format:** Opinion  
**Word count:** 598

![Sample visual](03_digital_detox.png)

## The Problem Is Not the Phone Alone

The phrase digital detox can sound dramatic, as if a weekend without a screen will cure every modern problem. That is not the point. Technology is useful, often essential, and deeply woven into work, relationships, and access to information. The real problem is that many digital products compete for attention every minute. Alerts, infinite feeds, autoplay, and the fear of missing out make checking feel automatic. A detox matters because it creates enough distance to notice which habits serve us and which habits quietly control the day.

## Attention Needs Recovery Time

Constant switching has a cost. A message interrupts a task, a quick check becomes ten minutes, and the mind must repeatedly rebuild its focus. Even enjoyable content can leave little room for boredom, reflection, or sustained thought. A planned period with fewer digital demands gives attention a chance to settle. This does not need to be a week in the wilderness. One screen-free meal, notifications turned off for an afternoon, or a phone left outside the bedroom can expose how often we reach for stimulation without making a conscious choice.

## Relationships Benefit From Visible Presence

People can be physically together while each person is elsewhere mentally. A phone on the table sends a subtle message that another conversation may become more important at any moment. Putting devices away is therefore more than a productivity trick; it is a social signal. It tells a child, friend, or partner that the current moment has priority. Digital tools also sustain valuable relationships across distance, so the goal is not rejection. It is choosing when a screen connects us and when it prevents us from giving full attention to someone nearby.

## The Strongest Objection

Critics reasonably argue that detox advice can be unrealistic. Many people work on screens, manage family responsibilities through messaging, or depend on online communities. Telling them simply to disconnect ignores those realities and can turn a design problem into personal blame. That criticism is useful. A healthy detox should be flexible, accessible, and aimed at optional or compulsive use rather than essential communication. Employers and product designers also share responsibility by reducing unnecessary alerts, respecting quiet hours, and avoiding patterns that make stopping deliberately difficult.

## Make the Reset Specific

A vague promise to use the phone less rarely lasts. A better experiment names a time, place, and replacement. For seven days, keep the first thirty minutes after waking screen-free and replace scrolling with breakfast, stretching, or a short walk. Turn off nonessential notifications. Move tempting apps away from the home screen. Set a charging place outside the bedroom. Tell important contacts how to reach you in an emergency. At the end, note sleep, mood, concentration, and whether anything truly important was missed.

## Return With Rules, Not Guilt

The purpose of a detox is not to prove moral strength or count perfect offline hours. It is to return to technology with clearer boundaries. Keep the habits that made life better and discard the ones that only created inconvenience. Perhaps email remains off until work begins, social media has a defined window, or family meals stay device-free. Small rules are more sustainable than an all-or-nothing ban because they recognize that technology will remain part of life.

## Choose Your Attention

Attention shapes experience. What repeatedly receives it can become a skill, a relationship, a worry, or simply a blur of other people's priorities. A digital detox matters because it reminds us that attention can still be directed. The most useful outcome is not less technology in every situation. It is more intention: using a device when it genuinely helps, and being able to put it down when something else deserves the moment.`
    }
  ];

  const CONTENT_BLUEPRINTS = {
    Article: {
      titles: [
        "{topic}: A Clearer View of the Opportunity",
        "Making Sense of {topic}",
        "{topic}: From Interesting Idea to Useful Practice"
      ],
      openings: [
        "Most conversations about {topic} begin with possibility. A more useful place to begin is with purpose: what should become clearer, easier, or more valuable for the people involved? That question moves the subject away from slogans and toward choices that can be examined. It also makes room for different experiences. What works in one setting may be unnecessary in another, and a promising idea still needs careful design, realistic expectations, and a way to learn from the result.",
        "At first glance, {topic} can look like a single issue with an obvious direction. Look closer and it becomes a set of connected decisions about people, priorities, resources, and timing. That complexity is not a reason to avoid the subject. It is a reason to replace quick reactions with a practical frame. By separating the real opportunity from the surrounding noise, readers can see where action is worthwhile, where caution belongs, and what a sensible first move could be.",
        "The interesting question about {topic} is not whether it sounds promising. It is whether the idea can create durable value without adding avoidable friction. That calls for a balanced view. Enthusiasm can reveal possibilities, while skepticism can expose weak assumptions; neither is sufficient alone. A productive approach combines the two, starts with the people affected, and treats early decisions as testable choices rather than permanent commitments.",
        "Imagine reviewing {topic} one year from now. The most meaningful story would not be about attention at launch, but about what continued to work after the novelty faded. That long view changes the conversation. It favors clear outcomes over impressive language, manageable experiments over sweeping promises, and evidence over instinct. It also reminds us that useful progress usually comes from several small adjustments made by people who understand the setting."
      ],
      sections: [
        {
          title: "Start with the real need",
          body: "A strong response begins by naming the situation in plain language. Who experiences the problem, what do they do today, and where does the current approach fall short? This prevents a solution from searching for a problem. It also reveals whether the best next step is new technology, a clearer process, better communication, or simply more time and attention. The answer may be modest, but a precise need gives every later decision a reliable reference point."
        },
        {
          title: "Look beyond the headline",
          body: "The public story around {reference} may emphasize dramatic benefits or dramatic risks. Daily reality is usually more specific. Costs include learning, maintenance, review, and coordination, not only the initial purchase or decision. Benefits may appear as fewer repeated tasks, better access, stronger confidence, or a smoother experience. Listing those practical effects makes comparison easier and helps people avoid judging the idea by visibility alone."
        },
        {
          title: "Design for the people involved",
          body: "Any change succeeds through the people who use it, support it, and feel its consequences. Invite those perspectives early, especially from people who may face extra barriers. Their questions often reveal missing instructions, inaccessible choices, unclear ownership, or assumptions that were invisible to the original team. Participation does not mean every preference can be adopted. It means tradeoffs are understood before they become expensive and trust is treated as part of quality."
        },
        {
          title: "Use evidence that fits the decision",
          body: "Useful evidence does not need to be complicated. Choose a small set of signals connected to the original purpose: time saved, errors avoided, participation, satisfaction, cost, or another observable outcome. Add short conversations so numbers are not separated from experience. Establish a baseline before changing anything, then compare like with like. If the result is mixed, record what worked for whom instead of compressing every outcome into a single success label."
        },
        {
          title: "Keep the first move reversible",
          body: "A limited pilot creates room to learn without making people absorb the full cost of an untested direction. Define its scope, owner, review date, and stopping conditions. Keep a familiar alternative available when practical. Reversibility improves decisions because teams can be honest about uncertainty rather than defending a large commitment. It also turns mistakes into information: a weak result can narrow the next question instead of ending the wider conversation."
        },
        {
          title: "Plan for ordinary maintenance",
          body: "Good ideas often weaken at the unglamorous stage of upkeep. Someone must answer questions, update guidance, resolve exceptions, and decide when the approach no longer fits. Those responsibilities should be visible from the start. A short operating note can identify the owner, routine checks, feedback route, and escalation point. This is not bureaucracy for its own sake. It is how an attractive concept becomes dependable enough for everyday use."
        }
      ],
      closings: [
        "The best way forward with {topic} is neither automatic enthusiasm nor automatic rejection. It is disciplined curiosity: define the need, include the people affected, test at a useful scale, and pay attention to evidence. That approach may produce a smaller answer than the headline promised, but it is more likely to produce one that lasts. Progress becomes credible when the practical details are as thoughtful as the original idea.",
        "{topic} becomes easier to understand when it is treated as a series of choices rather than a verdict to be delivered. A clear purpose, a reversible first step, honest measures, and visible ownership create a foundation for responsible progress. The goal is not to remove uncertainty before acting. It is to act in a way that makes learning possible and gives people a fair chance to improve the next decision.",
        "There is no universal formula for {topic}, but there is a reliable discipline: begin with context, make tradeoffs visible, and review what happens after the first decision. Done well, that process replaces vague momentum with informed movement. It respects both ambition and limits, helping people build an approach that is useful in practice rather than impressive only on paper."
      ]
    },
    Guide: {
      titles: [
        "A Practical Guide to {topic}",
        "{topic}: A Step-by-Step Starting Guide",
        "How to Approach {topic} with Confidence"
      ],
      openings: [
        "A useful plan for {topic} does not need to begin with a large commitment. It needs a clear outcome, a manageable first step, and a way to notice what happens. This guide turns the topic into a sequence that a small team or individual can adapt. The aim is not instant perfection. It is to move from a broad intention to an informed routine while keeping decisions visible, risks proportionate, and improvement possible.",
        "When {topic} feels broad, the easiest mistake is trying to solve everything at once. A better approach is to create a small working cycle: define the need, choose boundaries, test the experience, review evidence, and improve. Each pass makes the next one more informed. The steps below are deliberately practical, so they can be used as a planning conversation, a pilot checklist, or a way to repair an effort that has lost focus.",
        "The difference between an idea and a workable approach to {topic} is often a series of ordinary decisions. Who owns the next action? What does good look like? Which risks need attention now, and which can wait? This guide organizes those questions into concrete steps. It favors small experiments and clear review points, allowing progress without pretending that every detail can be known in advance.",
        "Getting started with {topic} is easier when the first version is designed for learning. Rather than building the final answer immediately, create a safe, useful trial that can reveal what people need. The following steps combine planning, participation, measurement, and review. Use them in order for a new effort, or begin with the step that addresses the clearest weakness in work already underway."
      ],
      sections: [
        {
          title: "Define a useful outcome",
          body: "Write one sentence describing what should improve and for whom. Avoid broad goals such as raising awareness or becoming more innovative unless they connect to an observable change. A stronger outcome might describe a task becoming easier, information becoming clearer, or participation becoming more consistent. Add one sign that would show progress and one constraint that must be respected. This short statement becomes the brief against which later ideas can be tested."
        },
        {
          title: "Choose a manageable scope",
          body: "Select one setting, audience, or use case for the first attempt. Set a beginning, an end, and a review date. A narrow scope is not a lack of ambition; it protects attention and makes cause and effect easier to understand. List what is intentionally outside the pilot so new requests do not quietly expand it. If the work succeeds, those boundaries can be reconsidered with evidence instead of guesswork."
        },
        {
          title: "Invite practical perspectives",
          body: "Speak with the people who will use, support, or be affected by the approach. Ask what they do now, where friction appears, and what would make a new option trustworthy. Include someone likely to challenge the plan as well as someone enthusiastic about it. Capture themes rather than personal details. Then show participants what changed because of their input; feedback is more credible when people can see that it influenced a decision."
        },
        {
          title: "Build safeguards into the routine",
          body: "Identify the most plausible ways the effort could confuse, exclude, expose, or disappoint people. Match each important risk with a simple control, such as a review step, clear permission, accessible alternative, data limit, or named escalation route. Controls should be easy to follow during a busy day. If a safeguard depends on perfect memory, turn it into a prompt, checklist, template, or required pause in the process."
        },
        {
          title: "Run a small real-world test",
          body: "Use realistic examples rather than only ideal cases. Keep notes on time, questions, mistakes, workarounds, and moments when the process helps. Tell participants that the version is a test and provide a straightforward way to stop or request support. Resist changing several things at once; a stable trial makes the results easier to interpret. Fix urgent problems immediately, but save lower-priority refinements for the scheduled review."
        },
        {
          title: "Review, decide, and improve",
          body: "Return to the original outcome and compare the evidence with the baseline. Decide whether to continue, revise, pause, or end the effort. Document the reason in a few sentences, including any groups that experienced a different result. If continuing, choose only the next most valuable improvement and assign an owner. Regular, lightweight reviews keep {reference} aligned with real needs after the launch energy has faded."
        }
      ],
      closings: [
        "Before expanding {topic}, confirm five things: the intended outcome is clear, the scope is still manageable, affected people have a voice, safeguards work during normal use, and someone owns the next review. If any answer is uncertain, improve that part before adding scale. A dependable approach grows through repeated learning, not one perfect launch. Small, well-observed steps make progress easier to explain, maintain, and trust.",
        "Use this guide as a cycle rather than a one-time checklist for {topic}. Define, scope, listen, protect, test, and review; then repeat with better information. The process is intentionally simple enough to survive busy schedules. Its value comes from making assumptions visible and giving people a regular moment to decide whether the work is still useful, fair, and worth continuing.",
        "A thoughtful start to {topic} should leave you with more than a completed task. It should produce a clearer understanding of the people, conditions, and tradeoffs involved. Keep the brief short, the first test realistic, and the review honest. That combination creates momentum without hiding uncertainty and provides a solid base for whatever comes next."
      ]
    },
    Opinion: {
      titles: [
        "{topic} Deserves a More Deliberate Approach",
        "Why We Need to Think Differently About {topic}",
        "The Case for Taking {topic} Seriously"
      ],
      openings: [
        "The debate around {topic} is too often reduced to a choice between excitement and resistance. That framing is convenient, but it is not useful. The better position is deliberate engagement: recognize what the idea could improve, insist on evidence, and retain the ability to change course. This is not a cautious compromise between two louder views. It is a stronger standard, because it asks supporters and critics to connect their claims to the lives and decisions actually affected.",
        "We should stop treating {topic} as a slogan that people must either endorse or dismiss. The issue deserves a more practical question: under what conditions does it make life meaningfully better? That shift matters because broad promises are easy to repeat and broad fears are easy to amplify. Both can distract from design, access, responsibility, and maintenance. My view is straightforward: move forward where the purpose is clear, but make every important assumption open to review.",
        "There is a tempting story about {topic}: choose the right side, act decisively, and let momentum settle the details. I believe the opposite is true. The details are the position. Who benefits, who carries the extra work, what alternatives remain, and how mistakes are corrected determine whether the idea deserves support. A responsible stance can still be ambitious, but ambition should be measured by lasting value rather than the speed or visibility of adoption.",
        "If {topic} is going to earn public confidence, it must do more than sound modern, necessary, or well intentioned. It must work in ordinary conditions for people with different needs and levels of influence. That is why I favor a test-and-learn approach with clear boundaries. It allows useful ideas to develop while refusing the common assumption that inconvenience, exclusion, or weak evidence are simply the price of progress."
      ],
      sections: [
        {
          title: "Purpose should outrank novelty",
          body: "A new approach deserves attention when it solves a real problem, not merely because it is available. Starting with purpose changes what counts as success. The team must explain the current difficulty, the people affected, and the improvement it expects. That discipline can reveal that a modest process change is more valuable than a dramatic intervention. It can also reveal a strong use case that deserves investment. Either result is better than moving on fashion alone."
        },
        {
          title: "Convenience is not the only value",
          body: "Speed and ease matter, but they do not capture the full experience. Dignity, understanding, autonomy, access, and trust may be equally important. An option that saves minutes for one group can create confusion or unpaid work for another. Those effects should not be treated as side notes. A fair assessment asks who receives the convenience, who manages exceptions, and whether people can still choose a workable alternative when the default does not fit."
        },
        {
          title: "Evidence must include experience",
          body: "Metrics can show whether a process is used, how long it takes, and where errors occur. They cannot explain every reason behind those results. Short interviews, observation, and open feedback add context that a dashboard misses. The point is not to reject numbers, but to stop asking them to carry the whole argument. Decisions about {reference} are stronger when measurable outcomes and lived experience challenge and clarify each other."
        },
        {
          title: "The strongest counterargument",
          body: "Critics may say that deliberate review slows useful progress and gives every objection the power to block change. That risk is real when consultation has no boundaries or decision owner. Yet speed without review creates its own delay through rework, resistance, and avoidable harm. The answer is not endless discussion. It is a time-limited process with clear criteria, representative input, and a named person responsible for deciding what happens next."
        },
        {
          title: "Responsibility should stay visible",
          body: "When outcomes disappoint, responsibility often dissolves into references to the system, the process, or an earlier decision. That is unacceptable. Every important effort needs an owner who can explain the purpose, monitor results, address complaints, and pause the work when conditions change. Shared participation can improve a decision, but it should not make accountability impossible to locate. Visible ownership is a practical promise that someone remains answerable after launch."
        },
        {
          title: "Progress needs an exit as well as an entrance",
          body: "Starting is celebrated; stopping is often interpreted as failure. A mature approach defines both. Before launch, teams should state the conditions for expansion, revision, or closure. This makes later evidence easier to discuss because the decision does not depend entirely on pride or sunk cost. Ending a weak experiment can be a sign of good judgment, while continuing a strong one becomes more credible when the same standard was applied to both possibilities."
        }
      ],
      closings: [
        "My position on {topic} is therefore conditional but firm: pursue it where there is a real purpose, design it with the affected people, and keep responsibility visible. Reject the idea that scrutiny is the enemy of momentum. Good scrutiny directs momentum toward outcomes that can be defended after the excitement passes. If an approach cannot withstand clear questions about evidence, access, and ownership, it is not ready to demand trust.",
        "{topic} should be judged by the quality of the choices made around it, not by the confidence of its advocates or critics. We can welcome experimentation while insisting on boundaries, alternatives, and review. That is not indecision. It is a commitment to progress that remains connected to people and evidence. The goal is a result worth keeping, not merely a launch worth announcing.",
        "The case for a deliberate approach to {topic} is ultimately a case for better ambition. It asks us to pursue meaningful outcomes, notice unequal costs, and learn quickly enough to correct course. Moving carefully does not have to mean moving timidly. It means directing energy toward a version of progress that people can understand, challenge, and trust."
      ]
    },
    "Trend Analysis": {
      titles: [
        "{topic}: Signals, Risks, and What Comes Next",
        "The Next Chapter of {topic}",
        "{topic}: Reading the Direction of Change"
      ],
      openings: [
        "{topic} is moving from a specialist conversation into a broader period of experimentation. The most important change is not a single invention or announcement. It is the growing connection between tools, expectations, institutions, and everyday behavior. That combination can make a trend feel sudden even when its parts have developed slowly. To understand the direction, it helps to separate durable signals from short-lived attention and to watch where people commit time, budget, rules, and responsibility.",
        "The story of {topic} is becoming less about novelty and more about integration. Early examples proved that the idea could attract interest; the next phase will test whether it fits ordinary settings, constrained budgets, and diverse needs. That shift changes the winners. Visibility matters less than reliability, and impressive demonstrations matter less than systems that can be maintained. The trend is real, but its eventual shape will depend on choices that are still open.",
        "Several small signals around {topic} are beginning to reinforce one another. People expect simpler experiences, organizations want clearer evidence, and providers are trying to make complex capabilities easier to adopt. Together, those pressures create momentum. They also create tension between speed and quality. The next stage will not be defined only by what becomes possible, but by which approaches can earn trust, support consistent use, and survive closer scrutiny.",
        "A useful analysis of {topic} starts by resisting the loudest prediction. Trends rarely move in a straight line. They advance through practical successes, pause when costs become visible, and change direction as rules or expectations evolve. The current picture suggests continued growth, but growth will be uneven. Context, infrastructure, skills, and public confidence will determine where adoption deepens and where interest remains mostly symbolic."
      ],
      sections: [
        {
          title: "The signal behind the noise",
          body: "A durable signal appears when behavior changes, not only when discussion increases. Look for teams assigning ownership, revising routines, building supporting skills, or creating budgets that extend beyond a pilot. Those commitments suggest that {reference} is becoming part of normal planning. By contrast, isolated demonstrations and repeated announcements can create visibility without capacity. The distinction matters because adoption depends on maintenance long after an initial decision attracts attention."
        },
        {
          title: "What is driving the shift",
          body: "Three pressures commonly reinforce the direction: people want a better experience, organizations want to use resources more effectively, and providers are lowering the effort required to begin. None guarantees a good outcome. Simpler entry can encourage shallow use, while cost pressure can push teams to overlook hidden labor or unequal effects. The strongest momentum will come where these drivers align with a clear need rather than where adoption is treated as a goal by itself."
        },
        {
          title: "Where opportunity is opening",
          body: "The near-term opportunity lies in focused applications that complement existing strengths. These uses are easier to test, explain, and adjust than sweeping replacements. They can also produce practical learning about access, workflow, and support. Smaller organizations may benefit from adaptable tools and shared resources, while larger institutions may be able to connect several efforts. In both cases, the advantage will come from fit and execution, not from being first in name alone."
        },
        {
          title: "Risks becoming more visible",
          body: "As use expands, second-order costs become harder to ignore. Maintenance may be unclear, quality can vary, and people without time, confidence, or access may receive less value. Rules may also lag behind practice, leaving teams uncertain about responsibility. These risks will not necessarily stop the trend, but they will influence its design. Providers that make limits visible and organizations that offer alternatives will be better positioned than those that treat every concern as resistance."
        },
        {
          title: "The role of standards and trust",
          body: "Common expectations can help a growing field move from experimentation to dependable use. Standards do not need to dictate one method. They can establish basic language for quality, transparency, accessibility, privacy, or review. Trust will emerge from how those commitments work in practice: whether people receive clear information, whether problems can be corrected, and whether claims match evidence. A recognizable baseline makes meaningful differences between approaches easier to see."
        },
        {
          title: "What to watch next",
          body: "Watch for integration rather than isolated growth. Signs include new roles, changes to procurement or planning, simpler training, and services designed around the capability instead of added as an afterthought. Also watch who leaves the market or changes direction; consolidation can reveal where enthusiasm exceeded sustainable demand. Finally, pay attention to user expectations. Once people experience a genuinely better process, that experience can become a stronger driver than promotional claims."
        }
      ],
      closings: [
        "The outlook for {topic} is continued but uneven development. The strongest approaches will connect a specific need with maintainable operations, trustworthy evidence, and an experience people can understand. The weakest will rely on novelty while underestimating support and long-term cost. The next chapter will therefore be less dramatic than many predictions, but more consequential: it is the stage when experiments either become useful infrastructure or quietly disappear.",
        "{topic} is unlikely to resolve into one dominant model. Expect several approaches shaped by different settings, resources, and public expectations. That diversity can be healthy if results remain comparable and limitations remain visible. The clearest signal to watch is not how often the trend is mentioned, but how often it becomes an ordinary, supported part of work that people choose to keep.",
        "What comes next for {topic} will be determined by integration, not attention alone. Momentum is likely to continue, but evidence and trust will decide where it lasts. Leaders should watch the practical signals: ownership, maintenance, accessible design, standards, and honest review. Those details may appear less exciting than a bold forecast, yet they are where a trend becomes a durable change."
      ]
    }
  };

  const EXPANSION_SECTIONS = [
    {
      title: "Questions worth carrying forward",
      body: "As the work develops, return to a few grounding questions. Is the original need still the right one? Are the people most affected experiencing the intended benefit? Has any new burden appeared, and is there a clear owner for it? What evidence would justify the next step, and what evidence would justify stopping? These questions keep learning connected to decisions. They also make it easier to explain changes without pretending that the first plan contained every answer."
    },
    {
      title: "Make learning easy to share",
      body: "A short record can prevent useful lessons from disappearing. Note the purpose, the choice made, the evidence reviewed, and the next review date. Include what did not work as well as what did. The record should be readable by someone who was not in the original conversation. Clear documentation supports continuity, reduces repeated debate, and gives future participants a fair starting point without turning a practical effort into a reporting exercise."
    }
  ];

  const VISUAL_PALETTES = [
    { name: "Harbour", background: "#0b4e49", ink: "#13231e", accent: "#e5a84c", secondary: "#84b8a9", light: "#f5eddd" },
    { name: "Terracotta", background: "#b85d43", ink: "#21362f", accent: "#efbe62", secondary: "#6d9d8e", light: "#fbf0df" },
    { name: "Moss", background: "#466446", ink: "#1d2b24", accent: "#e29c3f", secondary: "#a9c5a1", light: "#f6efd9" },
    { name: "Midnight", background: "#16313a", ink: "#101f22", accent: "#d9863d", secondary: "#6db3aa", light: "#f3eadc" },
    { name: "Clay", background: "#7f493b", ink: "#172d29", accent: "#e2a53c", secondary: "#8ab4a5", light: "#f8eddc" }
  ];

  function countWords(text) {
    const matches = String(text).match(/\b[\w'-]+\b/g);
    return matches ? matches.length : 0;
  }

  function cleanTopic(value) {
    return String(value)
      .replace(/[\r\n\t]+/g, " ")
      .replace(/[*_`#[\]<>]/g, "")
      .replace(/\s+/g, " ")
      .trim();
  }

  function normalizeTopicKey(value) {
    return cleanTopic(value)
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, " ")
      .trim();
  }

  function findSample(topic) {
    const key = normalizeTopicKey(topic);
    return SAMPLE_PACKAGES.find((sample) => normalizeTopicKey(sample.topic) === key) || null;
  }

  function hashString(value) {
    let hash = 2166136261;
    for (let index = 0; index < value.length; index += 1) {
      hash ^= value.charCodeAt(index);
      hash = Math.imul(hash, 16777619);
    }
    return hash >>> 0;
  }

  function seededRandom(seed) {
    let value = seed >>> 0;
    return function random() {
      value += 0x6d2b79f5;
      let next = value;
      next = Math.imul(next ^ (next >>> 15), next | 1);
      next ^= next + Math.imul(next ^ (next >>> 7), next | 61);
      return ((next ^ (next >>> 14)) >>> 0) / 4294967296;
    };
  }

  function shuffled(items, random) {
    const copy = items.slice();
    for (let index = copy.length - 1; index > 0; index -= 1) {
      const target = Math.floor(random() * (index + 1));
      [copy[index], copy[target]] = [copy[target], copy[index]];
    }
    return copy;
  }

  function fillTemplate(template, context) {
    return template
      .replace(/\{topic\}/g, context.topic)
      .replace(/\{reference\}/g, context.reference);
  }

  function assembleArticle(title, opening, sections, closing, format) {
    const sectionMarkdown = sections.map((section, index) => {
      const prefix = format === "Guide" ? `Step ${index + 1}: ` : "";
      return `## ${prefix}${section.title}\n\n${section.body}`;
    });
    return [`# ${title}`, opening, ...sectionMarkdown, `## ${format === "Trend Analysis" ? "Outlook" : "A considered next step"}`, closing].join("\n\n");
  }

  function buildCustomArticle(topicInput, format, variationId) {
    const topic = cleanTopic(topicInput);
    const blueprint = CONTENT_BLUEPRINTS[format];
    if (!topic) {
      throw new Error("A topic is required.");
    }
    if (!blueprint) {
      throw new Error("The selected content format is not supported.");
    }

    const random = seededRandom(hashString(`${topic}|${format}|${variationId}`));
    const reference = countWords(topic) > 10 ? "the subject" : topic;
    const context = { topic, reference };
    const titleIndex = Math.floor(variationId / 10) % blueprint.titles.length;
    const openingIndex = variationId % blueprint.openings.length;
    const closingIndex = Math.floor(variationId / 100) % blueprint.closings.length;
    const title = fillTemplate(blueprint.titles[titleIndex], context);
    const opening = fillTemplate(blueprint.openings[openingIndex], context);
    const closing = fillTemplate(blueprint.closings[closingIndex], context);
    const sections = shuffled(blueprint.sections, random).map((section) => ({
      title: section.title,
      body: fillTemplate(section.body, context)
    }));

    let includedSections = sections.slice();
    let markdown = assembleArticle(title, opening, includedSections, closing, format);

    while (countWords(markdown) > 800 && includedSections.length > 4) {
      includedSections = includedSections.slice(0, -1);
      markdown = assembleArticle(title, opening, includedSections, closing, format);
    }

    let expansionIndex = Math.floor(random() * EXPANSION_SECTIONS.length);
    while (countWords(markdown) < 540) {
      const expansion = EXPANSION_SECTIONS[expansionIndex % EXPANSION_SECTIONS.length];
      includedSections.push({
        title: expansion.title,
        body: fillTemplate(expansion.body, context)
      });
      expansionIndex += 1;
      markdown = assembleArticle(title, opening, includedSections, closing, format);
    }

    const wordCount = countWords(markdown);
    if (wordCount < 500 || wordCount > 800) {
      throw new Error(`The offline draft could not meet the 500-800 word range (${wordCount} words).`);
    }

    return {
      title,
      markdown,
      wordCount,
      openingIndex,
      sectionOrder: includedSections.map((section) => section.title)
    };
  }

  function escapeHtml(value) {
    return String(value)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#039;");
  }

  function formatInline(value) {
    return escapeHtml(value).replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>");
  }

  function renderMarkdown(markdown) {
    const lines = markdown.split(/\r?\n/);
    const html = [];
    const sourceMeta = [];
    let listType = null;
    let skippedTitle = false;

    function closeList() {
      if (listType) {
        html.push(`</${listType}>`);
        listType = null;
      }
    }

    lines.forEach((line) => {
      const trimmed = line.trim();
      const metadata = trimmed.match(/^\*\*([^:]+):\*\*\s*(.+)$/);

      if (!trimmed) {
        closeList();
        return;
      }
      if (/^!\[.*\]\(.+\)$/.test(trimmed)) {
        closeList();
        return;
      }
      if (metadata) {
        closeList();
        sourceMeta.push(`<p><strong>${escapeHtml(metadata[1])}</strong>${escapeHtml(metadata[2])}</p>`);
        return;
      }
      if (trimmed.startsWith("# ")) {
        closeList();
        if (!skippedTitle) {
          skippedTitle = true;
          return;
        }
        html.push(`<h3>${formatInline(trimmed.slice(2))}</h3>`);
        return;
      }
      if (trimmed.startsWith("## ")) {
        closeList();
        html.push(`<h3>${formatInline(trimmed.slice(3))}</h3>`);
        return;
      }
      if (/^[-*]\s+/.test(trimmed)) {
        if (listType !== "ul") {
          closeList();
          listType = "ul";
          html.push("<ul>");
        }
        html.push(`<li>${formatInline(trimmed.replace(/^[-*]\s+/, ""))}</li>`);
        return;
      }
      if (/^\d+\.\s+/.test(trimmed)) {
        if (listType !== "ol") {
          closeList();
          listType = "ol";
          html.push("<ol>");
        }
        html.push(`<li>${formatInline(trimmed.replace(/^\d+\.\s+/, ""))}</li>`);
        return;
      }

      closeList();
      html.push(`<p>${formatInline(trimmed)}</p>`);
    });

    closeList();
    if (sourceMeta.length) {
      html.unshift(`<div class="article-source-meta">${sourceMeta.join("")}</div>`);
    }
    return html.join("");
  }

  function slugify(value) {
    const slug = cleanTopic(value)
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-+|-+$/g, "")
      .slice(0, 48);
    return slug || "content-package";
  }

  function detectMotif(topic) {
    const value = topic.toLowerCase();
    if (/(garden|plant|nature|green|food|farm|climate|forest)/.test(value)) return "botanical";
    if (/(city|urban|street|building|neighbour|neighbor)/.test(value)) return "city";
    if (/(ai|digital|data|tech|online|computer|automation)/.test(value)) return "network";
    if (/(health|well|detox|mind|attention|sleep|care)/.test(value)) return "ripple";
    if (/(business|work|team|company|market|finance)/.test(value)) return "blocks";
    if (/(learn|school|education|book|read|skill)/.test(value)) return "pages";
    return "constellation";
  }

  function wrapCanvasText(context, text, maxWidth) {
    const words = text.split(/\s+/);
    const lines = [];
    let line = "";
    words.forEach((word) => {
      const testLine = line ? `${line} ${word}` : word;
      if (line && context.measureText(testLine).width > maxWidth) {
        lines.push(line);
        line = word;
      } else {
        line = testLine;
      }
    });
    if (line) lines.push(line);
    return lines;
  }

  function drawBackgroundComposition(context, width, height, palette, composition, random) {
    context.fillStyle = palette.background;
    context.fillRect(0, 0, width, height);

    if (composition === 0) {
      context.fillStyle = palette.accent;
      context.beginPath();
      context.arc(width * 0.79, height * 0.22, height * 0.18, 0, Math.PI * 2);
      context.fill();
      context.strokeStyle = palette.light;
      context.lineWidth = 3;
      for (let index = 0; index < 4; index += 1) {
        context.beginPath();
        context.arc(width * 0.79, height * 0.22, height * (0.25 + index * 0.08), 0.15, Math.PI * 1.18);
        context.stroke();
      }
    } else if (composition === 1) {
      const columnWidth = width / 7;
      for (let index = 0; index < 7; index += 1) {
        context.fillStyle = index % 2 ? palette.secondary : palette.background;
        context.globalAlpha = index % 2 ? 0.32 : 1;
        context.fillRect(index * columnWidth, 0, columnWidth + 1, height);
      }
      context.globalAlpha = 1;
      context.fillStyle = palette.accent;
      context.fillRect(width * 0.64, 0, width * 0.09, height);
    } else if (composition === 2) {
      context.fillStyle = palette.secondary;
      context.globalAlpha = 0.48;
      context.beginPath();
      context.moveTo(0, height * 0.54);
      context.bezierCurveTo(width * 0.26, height * 0.34, width * 0.42, height * 0.72, width * 0.68, height * 0.48);
      context.bezierCurveTo(width * 0.82, height * 0.36, width * 0.91, height * 0.45, width, height * 0.28);
      context.lineTo(width, height);
      context.lineTo(0, height);
      context.closePath();
      context.fill();
      context.globalAlpha = 1;
      context.fillStyle = palette.accent;
      context.fillRect(0, height * 0.78, width, height * 0.055);
    } else {
      context.save();
      context.translate(width * 0.72, height * 0.45);
      for (let index = 0; index < 6; index += 1) {
        context.save();
        context.rotate((random() - 0.5) * 0.8);
        context.fillStyle = index % 2 ? palette.secondary : palette.accent;
        context.globalAlpha = 0.5 + random() * 0.35;
        const size = 100 + random() * 190;
        context.fillRect(-size / 2 + (random() - 0.5) * 260, -size / 2 + (random() - 0.5) * 260, size, size * 0.72);
        context.restore();
      }
      context.restore();
      context.globalAlpha = 1;
    }

    context.fillStyle = palette.light;
    context.globalAlpha = 0.05;
    for (let index = 0; index < 560; index += 1) {
      const size = random() * 2.2 + 0.4;
      context.fillRect(random() * width, random() * height, size, size);
    }
    context.globalAlpha = 1;
  }

  function drawMotif(context, motif, palette, random) {
    const baseX = 880;
    const baseY = 380;
    context.save();
    context.strokeStyle = palette.light;
    context.fillStyle = palette.light;
    context.lineWidth = 5;

    if (motif === "botanical") {
      context.beginPath();
      context.moveTo(baseX, 650);
      context.bezierCurveTo(900, 520, 830, 420, 920, 260);
      context.stroke();
      for (let index = 0; index < 7; index += 1) {
        const y = 560 - index * 48;
        const side = index % 2 ? 1 : -1;
        context.save();
        context.translate(880 + side * 22, y);
        context.rotate(side * 0.62);
        context.beginPath();
        context.ellipse(side * 46, 0, 58, 24, 0, 0, Math.PI * 2);
        context.globalAlpha = 0.55 + index * 0.05;
        context.fill();
        context.restore();
      }
    } else if (motif === "city") {
      for (let index = 0; index < 8; index += 1) {
        const buildingWidth = 48 + random() * 58;
        const buildingHeight = 100 + random() * 260;
        const x = 690 + index * 66;
        context.globalAlpha = 0.42 + index * 0.05;
        context.fillRect(x, 650 - buildingHeight, buildingWidth, buildingHeight);
      }
      context.globalAlpha = 1;
    } else if (motif === "network" || motif === "constellation") {
      const points = Array.from({ length: 10 }, () => ({
        x: 660 + random() * 470,
        y: 170 + random() * 410
      }));
      context.globalAlpha = 0.65;
      points.forEach((point, index) => {
        const target = points[(index + 3) % points.length];
        context.beginPath();
        context.moveTo(point.x, point.y);
        context.lineTo(target.x, target.y);
        context.stroke();
      });
      context.globalAlpha = 1;
      points.forEach((point, index) => {
        context.beginPath();
        context.fillStyle = index % 3 === 0 ? palette.accent : palette.light;
        context.arc(point.x, point.y, index % 3 === 0 ? 17 : 10, 0, Math.PI * 2);
        context.fill();
      });
    } else if (motif === "ripple") {
      for (let index = 0; index < 6; index += 1) {
        context.globalAlpha = 0.82 - index * 0.1;
        context.beginPath();
        context.arc(baseX, baseY, 42 + index * 50, 0, Math.PI * 2);
        context.stroke();
      }
      context.globalAlpha = 1;
      context.fillStyle = palette.accent;
      context.beginPath();
      context.arc(baseX, baseY, 22, 0, Math.PI * 2);
      context.fill();
    } else if (motif === "blocks") {
      for (let row = 0; row < 3; row += 1) {
        for (let column = 0; column < 3; column += 1) {
          const offset = row * 28;
          context.globalAlpha = 0.5 + (row + column) * 0.07;
          context.fillRect(700 + column * 140 + offset, 220 + row * 130, 105, 92);
        }
      }
      context.globalAlpha = 1;
    } else if (motif === "pages") {
      for (let index = 0; index < 5; index += 1) {
        context.save();
        context.translate(720 + index * 70, 260 + index * 58);
        context.rotate(-0.15 + index * 0.06);
        context.globalAlpha = 0.52 + index * 0.08;
        context.fillRect(0, 0, 300, 180);
        context.restore();
      }
      context.globalAlpha = 1;
    }
    context.restore();
  }

  function drawFormatMark(context, format, palette) {
    context.save();
    context.translate(1050, 82);
    context.strokeStyle = palette.ink;
    context.fillStyle = palette.ink;
    context.lineWidth = 4;
    context.globalAlpha = 0.8;

    if (format === "Guide") {
      for (let index = 0; index < 3; index += 1) {
        context.beginPath();
        context.arc(0, index * 22, 4, 0, Math.PI * 2);
        context.fill();
        context.fillRect(14, index * 22 - 2, 70 - index * 8, 4);
      }
    } else if (format === "Opinion") {
      context.font = "700 72px Georgia, serif";
      context.fillText("\u201c", -5, 48);
      context.fillText("\u201d", 50, 48);
    } else if (format === "Trend Analysis") {
      context.beginPath();
      context.moveTo(0, 55);
      context.lineTo(28, 30);
      context.lineTo(52, 42);
      context.lineTo(86, 2);
      context.stroke();
      context.beginPath();
      context.moveTo(70, 4);
      context.lineTo(88, 2);
      context.lineTo(86, 20);
      context.stroke();
    } else {
      for (let index = 0; index < 4; index += 1) {
        context.fillRect(0, index * 17, 82 - index * 7, 4);
      }
    }
    context.restore();
  }

  function generateProceduralVisual(topic, format, variationId) {
    const canvas = document.createElement("canvas");
    canvas.width = 1280;
    canvas.height = 720;
    const context = canvas.getContext("2d");
    if (!context) {
      throw new Error("Canvas is not available in this browser.");
    }

    const random = seededRandom(hashString(`${topic}|${format}|visual|${variationId}`));
    const paletteIndex = variationId % VISUAL_PALETTES.length;
    const composition = Math.floor(variationId / 10) % 4;
    const palette = VISUAL_PALETTES[paletteIndex];
    const motif = detectMotif(topic);

    drawBackgroundComposition(context, canvas.width, canvas.height, palette, composition, random);
    drawMotif(context, motif, palette, random);

    context.fillStyle = palette.light;
    context.fillRect(66, 66, 4, 588);
    context.font = "700 20px Arial, sans-serif";
    context.letterSpacing = "2px";
    context.fillText(format.toUpperCase(), 100, 110);

    context.font = "italic 700 62px Georgia, serif";
    const lines = wrapCanvasText(context, topic, 540).slice(0, 4);
    const lineHeight = 68;
    const textStart = 205 - Math.max(0, lines.length - 2) * 20;
    lines.forEach((line, index) => {
      context.fillText(line, 100, textStart + index * lineHeight);
    });

    context.font = "700 15px Arial, sans-serif";
    context.fillStyle = palette.accent;
    context.fillRect(100, 570, 190, 38);
    context.fillStyle = palette.ink;
    context.fillText(`VARIATION ${variationId}`, 116, 595);
    context.fillStyle = palette.light;
    context.globalAlpha = 0.76;
    context.font = "16px Arial, sans-serif";
    context.fillText(`${palette.name} palette / composition ${composition + 1}`, 100, 640);
    context.globalAlpha = 1;
    drawFormatMark(context, format, palette);

    return {
      url: canvas.toDataURL("image/png"),
      alt: `Procedural editorial illustration for ${topic}, ${format.toLowerCase()}, variation ${variationId}.`,
      caption: `Simulated local visual / ${palette.name} palette / composition ${composition + 1}.`,
      palette: palette.name,
      composition: composition + 1
    };
  }

  const exportedApi = {
    SAMPLE_PACKAGES,
    buildCustomArticle,
    countWords,
    normalizeTopicKey
  };

  if (typeof module !== "undefined" && module.exports) {
    module.exports = exportedApi;
  }

  if (typeof document === "undefined") {
    return;
  }

  const elements = {
    form: document.getElementById("generator-form"),
    topic: document.getElementById("topic"),
    generateButton: document.getElementById("generate-button"),
    error: document.getElementById("form-error"),
    topicChips: Array.from(document.querySelectorAll(".topic-chip")),
    progressView: document.getElementById("progress-view"),
    progressBar: document.getElementById("progress-bar"),
    progressSteps: Array.from(document.querySelectorAll(".progress-steps li")),
    statusLive: document.getElementById("status-live"),
    cancelButton: document.getElementById("cancel-button"),
    resultView: document.getElementById("result-view"),
    resultTitle: document.getElementById("result-title"),
    resultFormat: document.getElementById("result-format"),
    resultWordCount: document.getElementById("result-word-count"),
    resultVariation: document.getElementById("result-variation"),
    prototypeNote: document.getElementById("prototype-note"),
    articleBody: document.getElementById("article-body"),
    resultImage: document.getElementById("result-image"),
    imageCaption: document.getElementById("image-caption"),
    articleDownload: document.getElementById("article-download"),
    imageDownload: document.getElementById("image-download"),
    downloadMessage: document.getElementById("download-message"),
    resetButton: document.getElementById("reset-button")
  };

  const reducedMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const state = {
    controller: null,
    articleUrl: null,
    lastVariationId: null,
    isGenerating: false
  };

  function setFormat(format) {
    const option = elements.form.querySelector(`input[name="format"][value="${format}"]`);
    if (option) option.checked = true;
  }

  function getSelectedFormat() {
    const selected = elements.form.querySelector('input[name="format"]:checked');
    return selected ? selected.value : "Article";
  }

  function createVariationId() {
    let variationId;
    do {
      if (window.crypto && window.crypto.getRandomValues) {
        const values = new Uint32Array(1);
        window.crypto.getRandomValues(values);
        variationId = 100000 + (values[0] % 900000);
      } else {
        variationId = 100000 + Math.floor(Math.random() * 900000);
      }
    } while (variationId === state.lastVariationId);
    state.lastVariationId = variationId;
    return variationId;
  }

  function setFormDisabled(disabled) {
    state.isGenerating = disabled;
    elements.generateButton.disabled = disabled;
    elements.topic.disabled = disabled;
    elements.form.querySelectorAll('input[name="format"]').forEach((input) => {
      input.disabled = disabled;
    });
    elements.topicChips.forEach((chip) => {
      chip.disabled = disabled;
    });
  }

  function clearFormMessage() {
    elements.error.hidden = true;
    elements.error.textContent = "";
    elements.topic.removeAttribute("aria-invalid");
  }

  function showFormMessage(message, markTopicInvalid) {
    elements.error.textContent = message;
    elements.error.hidden = false;
    if (markTopicInvalid) {
      elements.topic.setAttribute("aria-invalid", "true");
    }
  }

  function scrollToElement(element) {
    element.scrollIntoView({
      behavior: reducedMotion ? "auto" : "smooth",
      block: "start"
    });
  }

  function resetProgressSteps() {
    elements.progressSteps.forEach((step) => {
      step.classList.remove("is-active", "is-complete");
      const label = step.querySelector(".step-state");
      if (label) label.textContent = "Queued";
    });
    elements.progressBar.style.width = "0%";
  }

  function activateProgressStep(index, message) {
    elements.progressSteps.forEach((step, stepIndex) => {
      const label = step.querySelector(".step-state");
      step.classList.toggle("is-active", stepIndex === index);
      step.classList.toggle("is-complete", stepIndex < index);
      if (label) {
        label.textContent = stepIndex < index ? "Done" : stepIndex === index ? "Working" : "Queued";
      }
    });
    elements.progressBar.style.width = `${(index / elements.progressSteps.length) * 100}%`;
    elements.statusLive.textContent = message;
  }

  function completeProgress() {
    elements.progressSteps.forEach((step) => {
      step.classList.remove("is-active");
      step.classList.add("is-complete");
      const label = step.querySelector(".step-state");
      if (label) label.textContent = "Done";
    });
    elements.progressBar.style.width = "100%";
    elements.statusLive.textContent = "Package ready.";
  }

  function wait(duration, signal) {
    return new Promise((resolve, reject) => {
      const timer = window.setTimeout(resolve, duration);
      signal.addEventListener("abort", () => {
        window.clearTimeout(timer);
        reject(new DOMException("Generation cancelled.", "AbortError"));
      }, { once: true });
    });
  }

  function releaseArticleUrl() {
    if (state.articleUrl) {
      URL.revokeObjectURL(state.articleUrl);
      state.articleUrl = null;
    }
  }

  function prepareArticleDownload(markdown, filename) {
    releaseArticleUrl();
    const blob = new Blob([markdown], { type: "text/markdown;charset=utf-8" });
    state.articleUrl = URL.createObjectURL(blob);
    elements.articleDownload.href = state.articleUrl;
    elements.articleDownload.download = filename;
  }

  function renderResult(contentPackage) {
    elements.resultTitle.textContent = contentPackage.title;
    elements.resultFormat.textContent = contentPackage.format;
    elements.resultWordCount.textContent = `${contentPackage.wordCount} words / within range`;
    elements.resultVariation.textContent = `Variation ${contentPackage.variationId}`;
    elements.articleBody.innerHTML = renderMarkdown(contentPackage.markdown);
    elements.prototypeNote.textContent = contentPackage.isSample
      ? "Bundled sample package: the complete local Markdown and matching image are shown without any network request."
      : "Simulated offline output: this custom-topic article and visual were assembled locally for the prototype. The live Streamlit version connects to an AI API.";

    elements.downloadMessage.textContent = "";
    elements.imageDownload.removeAttribute("aria-disabled");
    elements.resultImage.onerror = function handleImageError() {
      elements.imageDownload.setAttribute("aria-disabled", "true");
      elements.downloadMessage.textContent = "The image could not be loaded. Check that the assets folder is beside index.html.";
    };
    elements.resultImage.onload = function handleImageLoad() {
      elements.imageDownload.removeAttribute("aria-disabled");
    };
    elements.resultImage.src = contentPackage.imageUrl;
    elements.resultImage.alt = contentPackage.imageAlt;
    elements.imageCaption.textContent = contentPackage.imageCaption;

    elements.imageDownload.href = contentPackage.imageUrl;
    elements.imageDownload.download = contentPackage.imageFilename;
    prepareArticleDownload(contentPackage.markdown, contentPackage.articleFilename);

    elements.progressView.hidden = true;
    elements.resultView.hidden = false;
    setFormDisabled(false);
    window.setTimeout(() => {
      scrollToElement(elements.resultView);
      elements.resultTitle.setAttribute("tabindex", "-1");
      elements.resultTitle.focus({ preventScroll: true });
    }, reducedMotion ? 0 : 120);
  }

  async function runGeneration(topic, requestedFormat) {
    clearFormMessage();
    releaseArticleUrl();
    elements.resultView.hidden = true;
    elements.progressView.hidden = false;
    resetProgressSteps();
    setFormDisabled(true);
    scrollToElement(elements.progressView);

    const controller = new AbortController();
    state.controller = controller;
    const signal = controller.signal;
    const variationId = createVariationId();
    const sample = findSample(topic);
    const durations = reducedMotion ? [90, 90, 90, 90] : [650, 720, 780, 560];
    let contentPackage;

    try {
      activateProgressStep(0, sample ? "Loading the complete local sample draft." : `Writing a simulated ${requestedFormat.toLowerCase()} draft.`);

      if (sample) {
        contentPackage = {
          title: sample.title,
          markdown: sample.markdown,
          wordCount: sample.wordCount,
          format: sample.format,
          isSample: true,
          imageUrl: sample.image,
          imageAlt: sample.imageAlt,
          imageCaption: sample.imageCaption
        };
      } else {
        const custom = buildCustomArticle(topic, requestedFormat, variationId);
        contentPackage = {
          title: custom.title,
          markdown: custom.markdown,
          wordCount: custom.wordCount,
          format: requestedFormat,
          isSample: false
        };
      }
      await wait(durations[0], signal);

      activateProgressStep(1, `Checking length: ${contentPackage.wordCount} words, within the 500-800 word brief.`);
      if (contentPackage.wordCount < 500 || contentPackage.wordCount > 800) {
        throw new Error(`Content length check failed at ${contentPackage.wordCount} words.`);
      }
      await wait(durations[1], signal);

      activateProgressStep(2, sample ? "Pairing the bundled sample image." : "Drawing a topic-aware procedural visual on this device.");
      if (!sample) {
        const visual = generateProceduralVisual(topic, requestedFormat, variationId);
        contentPackage.imageUrl = visual.url;
        contentPackage.imageAlt = visual.alt;
        contentPackage.imageCaption = visual.caption;
      }
      await wait(durations[2], signal);

      activateProgressStep(3, "Preparing the Markdown and PNG downloads.");
      const stem = `${slugify(topic)}-${variationId}`;
      contentPackage.variationId = variationId;
      contentPackage.articleFilename = `${stem}.md`;
      contentPackage.imageFilename = `${stem}.png`;
      await wait(durations[3], signal);

      completeProgress();
      await wait(reducedMotion ? 40 : 240, signal);
      state.controller = null;
      renderResult(contentPackage);
    } catch (error) {
      state.controller = null;
      elements.progressView.hidden = true;
      setFormDisabled(false);

      if (error && error.name === "AbortError") {
        showFormMessage("Generation cancelled. Your topic is still here and can be edited.", false);
        elements.topic.focus();
        return;
      }

      showFormMessage(`The offline package could not be created. ${error.message || "Please try again."}`, false);
      elements.generateButton.focus();
    }
  }

  function cancelGeneration() {
    if (state.controller) {
      state.controller.abort();
    }
  }

  function resetPrototype() {
    if (state.controller) {
      state.controller.abort();
      state.controller = null;
    }
    releaseArticleUrl();
    elements.form.reset();
    elements.topic.value = "";
    elements.resultImage.removeAttribute("src");
    elements.resultImage.alt = "";
    elements.resultView.hidden = true;
    elements.progressView.hidden = true;
    elements.downloadMessage.textContent = "";
    clearFormMessage();
    resetProgressSteps();
    setFormDisabled(false);
    scrollToElement(elements.form);
    window.setTimeout(() => elements.topic.focus(), reducedMotion ? 0 : 120);
  }

  elements.topicChips.forEach((chip) => {
    chip.addEventListener("click", () => {
      elements.topic.value = chip.dataset.topic || "";
      setFormat(chip.dataset.format || "Article");
      clearFormMessage();
      elements.generateButton.focus();
    });
  });

  elements.form.addEventListener("submit", (event) => {
    event.preventDefault();
    if (state.isGenerating) return;

    const topic = cleanTopic(elements.topic.value);
    if (!topic) {
      showFormMessage("Enter a topic or choose one of the local samples.", true);
      elements.topic.focus();
      return;
    }

    elements.topic.value = topic;
    runGeneration(topic, getSelectedFormat());
  });

  elements.cancelButton.addEventListener("click", cancelGeneration);
  elements.resetButton.addEventListener("click", resetPrototype);
  elements.imageDownload.addEventListener("click", (event) => {
    if (elements.imageDownload.getAttribute("aria-disabled") === "true" || !elements.imageDownload.href) {
      event.preventDefault();
      elements.downloadMessage.textContent = "The PNG is not available. Try generating the package again.";
      return;
    }
    window.setTimeout(() => {
      elements.downloadMessage.textContent = "If no download starts, right-click the visual and choose Save image as.";
    }, 350);
  });

  window.addEventListener("beforeunload", releaseArticleUrl);
})();
