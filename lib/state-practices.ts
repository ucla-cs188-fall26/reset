import type { Practice } from "./practice-data"

/** Short authored exercises; evidence labels do not imply validation of these exact scripts. */
export const STATE_PRACTICES: (Practice & { closing: string })[] = [
  {
    "id": "one-small-step",
    "name": "One Small Step",
    "category": "journaling",
    "categoryLabel": "Journaling",
    "icon": "book",
    "accent": "sand",
    "difficulty": "Gentle",
    "durations": [
      2,
      5,
      10
    ],
    "tagline": "Reduce a blocked or overloaded moment to one manageable action.",
    "whatIsIt": "Reduce a blocked or overloaded moment to one manageable action. A short guided reflection; write a few words or think through the prompts.",
    "howTo": [
      {
        "title": "Name the pressure",
        "detail": "Write down the demand or obstacle taking up the most room. A few words is enough."
      },
      {
        "title": "Shrink the task",
        "detail": "Separate what you can influence from what you cannot. Choose one action small enough to begin today."
      },
      {
        "title": "Make a little space",
        "detail": "Decide what can wait, be simplified, or need help. Rest can be the next step too."
      }
    ],
    "whyItHelps": "This structure gives you a way to move from repetitive thoughts toward a specific, manageable choice.",
    "evidenceStrength": "Emerging",
    "evidence": "An app-authored exercise informed by broader self-help approaches. This exact sequence and its ranking for this feeling have not been clinically tested.",
    "keyReferences": [
      "NHS Every Mind Matters \u2014 self-help CBT techniques; NHS \u2014 help with loneliness"
    ],
    "whenNotTo": [
      "Pause if reflection becomes repetitive or makes you feel worse. You can stop or choose a different practice."
    ],
    "benefits": [
      "Perspective",
      "A manageable next step"
    ],
    "feelings": [
      "overwhelmed",
      "frustrated"
    ],
    "goals": [
      "emotional-balance",
      "reflection"
    ],
    "places": [
      "home",
      "desk",
      "bed"
    ],
    "closing": "Choose a time for your small step. You do not have to solve everything now."
  },
  {
    "id": "connection-step",
    "name": "A Small Connection",
    "category": "journaling",
    "categoryLabel": "Journaling",
    "icon": "book",
    "accent": "sand",
    "difficulty": "Gentle",
    "durations": [
      2,
      5,
      10
    ],
    "tagline": "Make room for one safe, low-pressure point of connection.",
    "whatIsIt": "Make room for one safe, low-pressure point of connection. A short guided reflection; write a few words or think through the prompts.",
    "howTo": [
      {
        "title": "Name the connection you miss",
        "detail": "Is it company, being understood, or shared activity? There is no wrong answer."
      },
      {
        "title": "Choose a safe opening",
        "detail": "Think of a trusted person, a familiar group, or a welcoming public place. Avoid anyone who makes you feel unsafe."
      },
      {
        "title": "Plan an invitation",
        "detail": "Draft a simple message such as: \u201cWould you like to catch up this week?\u201d Sending it is optional; attending a shared activity is another option."
      }
    ],
    "whyItHelps": "This structure gives you a way to move from repetitive thoughts toward a specific, manageable choice.",
    "evidenceStrength": "Emerging",
    "evidence": "An app-authored exercise informed by broader self-help approaches. This exact sequence and its ranking for this feeling have not been clinically tested.",
    "keyReferences": [
      "NHS Every Mind Matters \u2014 self-help CBT techniques; NHS \u2014 help with loneliness"
    ],
    "whenNotTo": [
      "Pause if reflection becomes repetitive or makes you feel worse. You can stop or choose a different practice."
    ],
    "benefits": [
      "Perspective",
      "A manageable next step"
    ],
    "feelings": [
      "lonely"
    ],
    "goals": [
      "emotional-balance",
      "reflection"
    ],
    "places": [
      "home",
      "desk",
      "bed"
    ],
    "closing": "One response does not measure your worth. Connection can grow through small, repeated encounters."
  },
  {
    "id": "repair-with-care",
    "name": "Responsibility with Kindness",
    "category": "journaling",
    "categoryLabel": "Journaling",
    "icon": "book",
    "accent": "sand",
    "difficulty": "Gentle",
    "durations": [
      2,
      5,
      10
    ],
    "tagline": "Separate what is yours to repair from the urge to punish yourself.",
    "whatIsIt": "Separate what is yours to repair from the urge to punish yourself. A short guided reflection; write a few words or think through the prompts.",
    "howTo": [
      {
        "title": "Describe the facts",
        "detail": "Name what happened without calling yourself a bad person. Feeling guilty does not by itself mean you caused harm."
      },
      {
        "title": "Check your responsibility",
        "detail": "What was within your control? What belongs to circumstances or someone else? You do not have to take all the blame."
      },
      {
        "title": "Choose a proportionate repair",
        "detail": "If you caused harm, consider an apology, restitution, or a change in behavior. Respect the other person\u2019s boundaries. If there is nothing to repair, practice allowing the feeling without acting on it."
      }
    ],
    "whyItHelps": "This structure gives you a way to move from repetitive thoughts toward a specific, manageable choice.",
    "evidenceStrength": "Emerging",
    "evidence": "An app-authored exercise informed by broader self-help approaches. This exact sequence and its ranking for this feeling have not been clinically tested.",
    "keyReferences": [
      "NHS Every Mind Matters \u2014 self-help CBT techniques; NHS \u2014 help with loneliness"
    ],
    "whenNotTo": [
      "Pause if reflection becomes repetitive or makes you feel worse. You can stop or choose a different practice."
    ],
    "benefits": [
      "Perspective",
      "A manageable next step"
    ],
    "feelings": [
      "guilt"
    ],
    "goals": [
      "emotional-balance",
      "reflection"
    ],
    "places": [
      "home",
      "desk",
      "bed"
    ],
    "closing": "Accountability can be a small action. Repeated checking or self-punishment is not required."
  },
  {
    "id": "curiosity-step",
    "name": "Follow a Little Curiosity",
    "category": "journaling",
    "categoryLabel": "Journaling",
    "icon": "book",
    "accent": "sand",
    "difficulty": "Gentle",
    "durations": [
      2,
      5,
      10
    ],
    "tagline": "Find a small source of interest and give it a short try.",
    "whatIsIt": "Find a small source of interest and give it a short try. A short guided reflection; write a few words or think through the prompts.",
    "howTo": [
      {
        "title": "Notice what is missing",
        "detail": "Do you want novelty, challenge, company, or meaning? Pick the closest one."
      },
      {
        "title": "Choose a tiny experiment",
        "detail": "Try a sketch, a new question, a different view from your window, or a message to a friend. Choose something accessible right now."
      },
      {
        "title": "Begin without a big commitment",
        "detail": "Spend the rest of this session trying it. You can stop or change direction; interest does not have to arrive before you begin."
      }
    ],
    "whyItHelps": "This structure gives you a way to move from repetitive thoughts toward a specific, manageable choice.",
    "evidenceStrength": "Emerging",
    "evidence": "An app-authored exercise informed by broader self-help approaches. This exact sequence and its ranking for this feeling have not been clinically tested.",
    "keyReferences": [
      "NHS Every Mind Matters \u2014 self-help CBT techniques; NHS \u2014 help with loneliness"
    ],
    "whenNotTo": [
      "Pause if reflection becomes repetitive or makes you feel worse. You can stop or choose a different practice."
    ],
    "benefits": [
      "Perspective",
      "A manageable next step"
    ],
    "feelings": [
      "boredom"
    ],
    "goals": [
      "energy",
      "reflection"
    ],
    "places": [
      "home",
      "desk",
      "bed"
    ],
    "closing": "Notice what held even a little interest. That is information for your next experiment."
  },
  {
    "id": "boundary-writing",
    "name": "From Grievance to Boundary",
    "category": "journaling",
    "categoryLabel": "Journaling",
    "icon": "book",
    "accent": "sand",
    "difficulty": "Gentle",
    "durations": [
      2,
      5,
      10
    ],
    "tagline": "Name the hurt and choose a boundary without replaying the whole argument.",
    "whatIsIt": "Name the hurt and choose a boundary without replaying the whole argument. A short guided reflection; write a few words or think through the prompts.",
    "howTo": [
      {
        "title": "Name one incident",
        "detail": "Write a brief factual description. You do not need to retell every grievance."
      },
      {
        "title": "Name the unmet need",
        "detail": "Was it fairness, respect, rest, or reciprocity? Acknowledge the hurt without deciding what the other person intended."
      },
      {
        "title": "Choose what you can protect",
        "detail": "Draft one request or boundary: \u201cI can help with X; I cannot take on Y.\u201d You can keep it private. Forgiveness or confrontation is not required."
      }
    ],
    "whyItHelps": "This structure gives you a way to move from repetitive thoughts toward a specific, manageable choice.",
    "evidenceStrength": "Emerging",
    "evidence": "An app-authored exercise informed by broader self-help approaches. This exact sequence and its ranking for this feeling have not been clinically tested.",
    "keyReferences": [
      "NHS Every Mind Matters \u2014 self-help CBT techniques; NHS \u2014 help with loneliness"
    ],
    "whenNotTo": [
      "Pause if reflection becomes repetitive or makes you feel worse. You can stop or choose a different practice."
    ],
    "benefits": [
      "Perspective",
      "A manageable next step"
    ],
    "feelings": [
      "resentment",
      "frustrated"
    ],
    "goals": [
      "emotional-balance",
      "reflection"
    ],
    "places": [
      "home",
      "desk",
      "bed"
    ],
    "closing": "Close the note. If contact feels unsafe, choose distance or support rather than confrontation."
  },
  {
    "id": "balanced-perspective",
    "name": "A Fairer View of Yourself",
    "category": "journaling",
    "categoryLabel": "Journaling",
    "icon": "book",
    "accent": "sand",
    "difficulty": "Gentle",
    "durations": [
      2,
      5,
      10
    ],
    "tagline": "Examine one self-critical prediction and find a more balanced view.",
    "whatIsIt": "Examine one self-critical prediction and find a more balanced view. A short guided reflection; write a few words or think through the prompts.",
    "howTo": [
      {
        "title": "Catch the thought",
        "detail": "Write the judgment or prediction: \u201cThey will think I am inadequate.\u201d Treat it as a thought, not a verdict."
      },
      {
        "title": "Look at the evidence",
        "detail": "What supports it? What does not? Are you comparing your private struggles to someone else\u2019s visible successes?"
      },
      {
        "title": "Make the thought fairer",
        "detail": "Try a specific, believable alternative: \u201cI am still learning, and I can ask one question.\u201d Choose a small action that matters to you."
      }
    ],
    "whyItHelps": "This structure gives you a way to move from repetitive thoughts toward a specific, manageable choice.",
    "evidenceStrength": "Emerging",
    "evidence": "An app-authored exercise informed by broader self-help approaches. This exact sequence and its ranking for this feeling have not been clinically tested.",
    "keyReferences": [
      "NHS Every Mind Matters \u2014 self-help CBT techniques; NHS \u2014 help with loneliness"
    ],
    "whenNotTo": [
      "Pause if reflection becomes repetitive or makes you feel worse. You can stop or choose a different practice."
    ],
    "benefits": [
      "Perspective",
      "A manageable next step"
    ],
    "feelings": [
      "insecurity"
    ],
    "goals": [
      "confidence",
      "reflection"
    ],
    "places": [
      "home",
      "desk",
      "bed"
    ],
    "closing": "You do not have to feel completely confident to take a small, meaningful step."
  }
]
