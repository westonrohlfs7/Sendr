const express = require("express");
const app = express();
const PORT = process.env.PORT || 3000;

const openers = {
  overwhelmed: {
    soft: [
      "I’ve got a lot on my mind today.",
      "Today feels heavier than usual for me.",
      "I’m feeling a little overloaded today.",
      "My head feels crowded right now."
    ],
    honest: [
      "I’m overwhelmed today.",
      "I’ve got too much on my mind right now.",
      "I’m mentally overloaded today.",
      "Today’s been a lot for me."
    ],
    direct: [
      "I’m overwhelmed.",
      "I’ve got too much on my mind right now.",
      "Today is too heavy for me to act normal.",
      "I’m overloaded and need to reset."
    ]
  },

  not_okay: {
    soft: [
      "I’m not really okay today.",
      "I’m having a harder day than usual.",
      "I’m struggling a bit today.",
      "I’m not at my best right now."
    ],
    honest: [
      "I’m not okay today.",
      "I’m having a rough day mentally.",
      "I’m struggling more than I want to admit.",
      "I’m not doing great right now."
    ],
    direct: [
      "I’m not okay.",
      "I’m having a hard mental day.",
      "I’m struggling today.",
      "I’m not doing well right now."
    ]
  },

  need_space: {
    soft: [
      "I need a little space today.",
      "I’m feeling closed off and need some room.",
      "I need a little quiet today.",
      "I’m pulling inward a bit today."
    ],
    honest: [
      "I need some space today.",
      "I need a little time to myself.",
      "I’m stepping back so I can reset.",
      "I need room to get my head straight."
    ],
    direct: [
      "I need space today.",
      "I’m pulling back today.",
      "I need time alone right now.",
      "I’m not up for much interaction today."
    ]
  },

  burned_out: {
    soft: [
      "I’m really drained today.",
      "I’m running low right now.",
      "I feel worn down today.",
      "I don’t have much left in the tank today."
    ],
    honest: [
      "I’m burned out right now.",
      "I’m mentally and emotionally drained.",
      "I’m depleted today.",
      "I’m running on empty."
    ],
    direct: [
      "I’m burned out.",
      "I’ve got nothing left in the tank today.",
      "I’m drained and need recovery.",
      "I’m tapped out right now."
    ]
  },

  miss_you: {
    soft: [
      "You’ve been on my mind today.",
      "I’ve been missing you today.",
      "Just wanted to say I miss you.",
      "I’ve really been feeling your absence today."
    ],
    honest: [
      "I miss you.",
      "I’ve been thinking about you all day.",
      "You’ve been heavy on my mind today.",
      "I really wish you were here today."
    ],
    direct: [
      "I miss you.",
      "I want you here.",
      "You’ve been on my mind all day.",
      "Your absence feels loud today."
    ]
  },

  love_you: {
    soft: [
      "Just wanted to remind you that I love you.",
      "No big reason, just love you and wanted to say it.",
      "Thinking about you and feeling grateful for you.",
      "Just sending love your way."
    ],
    honest: [
      "I love you.",
      "Just wanted to say I love you plainly.",
      "You matter to me a lot.",
      "No extra words, I love you."
    ],
    direct: [
      "I love you.",
      "Just saying it clearly: I love you.",
      "You matter to me.",
      "Love you. That’s it."
    ]
  },

  stressed: {
    soft: [
      "I’m feeling pretty stressed today.",
      "Today’s been a lot and I’m carrying that.",
      "I’ve got a lot on my mind right now.",
      "Just one of those high-stress days."
    ],
    honest: [
      "I’m stressed today.",
      "I’ve got a lot going on mentally right now.",
      "Today’s pressure is getting to me.",
      "I’m carrying a lot of stress."
    ],
    direct: [
      "I’m stressed.",
      "Today’s pressure is a lot.",
      "I’ve got too much on my mind.",
      "I’m under a lot of stress right now."
    ]
  },

  thinking_of_you: {
    soft: [
      "You crossed my mind today.",
      "Just thinking about you and wanted to say hi.",
      "You’ve been on my mind today.",
      "Randomly thought of you and wanted to reach out."
    ],
    honest: [
      "I’ve been thinking about you.",
      "You’ve been on my mind today.",
      "Just wanted to say you crossed my mind.",
      "Thinking about you today."
    ],
    direct: [
      "Thinking about you.",
      "You’ve been on my mind.",
      "You crossed my mind today.",
      "Just saying hi."
    ]
  }
};

const closers = {
  partner: {
    soft: [
      "It’s not about you, I just wanted to be honest.",
      "I care about you, I just needed to say it clearly.",
      "I didn’t want you left guessing.",
      "I just wanted you to know where I’m at."
    ],
    honest: [
      "I just wanted to be real with you.",
      "I didn’t want to act normal when I’m not.",
      "I wanted to say it instead of making you read between the lines.",
      "I’d rather be honest than quiet."
    ],
    direct: [
      "That’s where I’m at.",
      "I wanted to say it plainly.",
      "I’d rather be direct than vague.",
      "That’s the truth today."
    ]
  },

  friend: {
    soft: [
      "Just being real with you.",
      "Didn’t want to fake normal.",
      "Just wanted to say it out loud.",
      "Keeping it honest."
    ],
    honest: [
      "Just being straight with you.",
      "Didn’t want to leave it unsaid.",
      "Wanted to be honest instead of acting fine.",
      "Just saying it plainly."
    ],
    direct: [
      "Just keeping it real.",
      "That’s the truth today.",
      "Saying it directly.",
      "That’s where I’m at."
    ]
  },

  family: {
    soft: [
      "Just wanted to be honest about that.",
      "I didn’t want to leave you guessing.",
      "Just keeping it real with you.",
      "Wanted to say it clearly."
    ],
    honest: [
      "I’d rather be honest than quiet.",
      "Just saying it plainly.",
      "Wanted to be direct about it.",
      "That’s where I’m at today."
    ],
    direct: [
      "That’s where I’m at.",
      "Just saying it clearly.",
      "I wanted to be direct.",
      "That’s the truth today."
    ]
  },

  anyone: {
    soft: [
      "Just wanted to say it clearly.",
      "Didn’t want to leave it unsaid.",
      "Just being honest.",
      "Wanted to put words to it."
    ],
    honest: [
      "Just being real.",
      "Wanted to be honest instead of vague.",
      "Saying it plainly.",
      "That’s where I’m at."
    ],
    direct: [
      "That’s where I’m at.",
      "Just saying it directly.",
      "Plain and simple.",
      "That’s the truth."
    ]
  }
};

const labels = {
  overwhelmed: "Overwhelmed",
  not_okay: "Not Okay",
  need_space: "Need Space",
  burned_out: "Burned Out",
  miss_you: "Miss You",
  love_you: "Love You",
  stressed: "Stressed",
  thinking_of_you: "Thinking Of You"
};

function cleanText(text) {
  return String(text || "")
    .replace(/\s+/g, " ")
    .replace(/[<>]/g, "")
    .trim();
}

function buildContextLine(feeling, context, tone) {
  if (!context) return "";

  const short = context.length > 90 ? context.slice(0, 90).trim() + "..." : context;

  if (["miss_you", "love_you", "thinking_of_you"].includes(feeling)) {
    if (tone === "soft") return `Especially because ${short}.`;
    if (tone === "honest") return `Especially with ${short} on my mind.`;
    return `Especially because ${short}.`;
  }

  if (tone === "soft") return `Especially with ${short} going on.`;
  if (tone === "honest") return `Especially with ${short} happening.`;
  return `Because ${short}.`;
}

function maybeShorten(message) {
  const parts = message.split(" ");
  if (parts.length <= 12) return message;

  const sentences = message.match(/[^.!?]+[.!?]?/g) || [message];
  if (sentences.length > 1) return sentences[0].trim();

  return parts.slice(0, 12).join(" ").trim().replace(/[.,;:!?-]+$/, "") + ".";
}

function refineMessage(message, tone, refine) {
  if (!refine || refine === "none") return { message, tone };

  if (refine === "shorter") {
    return { message: maybeShorten(message), tone };
  }

  if (refine === "softer") {
    if (tone === "direct") return { message, tone: "honest" };
    if (tone === "honest") return { message, tone: "soft" };
    return { message, tone };
  }

  if (refine === "firmer") {
    if (tone === "soft") return { message, tone: "honest" };
    if (tone === "honest") return { message, tone: "direct" };
    return { message, tone };
  }

  return { message, tone };
}

function buildMessage({ feeling, person, tone, context, last, refine }) {
  let workingTone = tone;
  const refined = refineMessage("", tone, refine);
  workingTone = refined.tone;

  const openerGroup = openers[feeling] || openers.overwhelmed;
  const openerList = openerGroup[workingTone] || openerGroup.soft;

  const closerGroup = closers[person] || closers.anyone;
  const closerList = closerGroup[workingTone] || closerGroup.soft;

  const contextLine = buildContextLine(feeling, context, workingTone);

  const candidates = [];

  for (const opener of openerList) {
    for (const closer of closerList) {
      let message = opener;
      if (contextLine) message += " " + contextLine;
      message += " " + closer;

      if (refine === "shorter") {
        message = maybeShorten(message);
      }

      candidates.push(message);
    }
  }

  let pool = candidates;
  if (last) {
    const filtered = candidates.filter(item => item !== last);
    if (filtered.length > 0) pool = filtered;
  }

  return {
    message: pool[Math.floor(Math.random() * pool.length)],
    toneUsed: workingTone
  };
}

app.use(express.static("public"));

app.get("/api/message", (req, res) => {
  const feeling = req.query.feeling || "overwhelmed";
  const person = req.query.person || "partner";
  const tone = req.query.tone || "soft";
  const context = cleanText(req.query.context || "");
  const last = cleanText(req.query.last || "");
  const refine = req.query.refine || "none";

  const built = buildMessage({
    feeling,
    person,
    tone,
    context,
    last,
    refine
  });

  res.json({
    label: labels[feeling] || "Overwhelmed",
    message: built.message,
    toneUsed: built.toneUsed
  });
});

app.listen(PORT, "0.0.0.0", () => {
  console.log(`Sendr running on port ${PORT}`);
});