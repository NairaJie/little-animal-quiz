// data-en.js
// All the English words on the site. The other language has the same parts in data-id.js.
// Want to change a sentence? This is the file to edit.

const english = {
  // ---------- Interface text ----------
  // Words in {curly braces} are blanks that script.js fills in.
  uiText: {
    languageLabel: "Language",
    title: "Which Little Animal Are You When You Love?",
    intro: "Every heart has its own way of loving. Answer 15 gentle questions and meet the little animal who loves the way you do.",
    nameLabel: "What's your name?",
    startButton: "Start",
    progress: "Question {current} of {total}",
    backButton: "Back",
    loading: "Looking for your little animal...",
    shareButton: "Share my result",
    copied: "Copied!",
    storyButton: "Save for Stories",
    storyMaking: "Painting your picture...",
    storyTitle: "Your picture is ready!",
    storyShareButton: "Share picture",
    storyDownloadButton: "Download picture",
    storyCloseButton: "Close",
    storyError: "The picture couldn't be made here. Please try again on the quiz website.",
    retakeButton: "Take it again",
    footerNote: "Made for fun and self-reflection. This isn't a psychological assessment.",
    resultGreeting: "{name}, you are",
    resultTitleTop: "The {animal}",
    resultTitleBottom: "with {item}",
    shareText: "I'm {result}! Which little animal are you when you love?",
    resultAlt: "A {animal} holding {item}",
    strengthLabel: "Your strength",
    needLabel: "What you need",
    feelsLikeLoveLabel: "Feels like love",
    reminderLabel: "A little reminder",
  },

  // ---------- Questions ----------
  // Questions 1 to 8 score the animal, questions 9 to 15 score the item.
  // "type" is the animal or item that gets 1 point when the answer is chosen.
  questions: [
    {
      id: 1,
      group: "animal",
      text: "You sent a message to someone you care about, and three hours have passed without a reply. What happens inside you?",
      answers: [
        { text: "I assume their day is full, and I trust they'll write back when they can.", type: "capybara" },
        { text: "I keep checking my phone and wondering if I said something wrong.", type: "puppy" },
        { text: "I barely notice, because I've been happily lost in my own world.", type: "cat" },
        { text: "It bothers me more than I'd like, but I'd rather not let them know.", type: "hedgehog" },
      ],
    },
    {
      id: 2,
      group: "animal",
      text: "After a disagreement with someone you love, what feels most natural to you?",
      answers: [
        { text: "Sitting down together and talking it through gently.", type: "capybara" },
        { text: "Making up as soon as possible, because the distance hurts.", type: "puppy" },
        { text: "Taking some quiet time alone before I'm ready to talk.", type: "cat" },
        { text: "Longing to make up, yet somehow pulling further away.", type: "hedgehog" },
      ],
    },
    {
      id: 3,
      group: "animal",
      text: "Someone new is slowly becoming important to you. How does that feel?",
      answers: [
        { text: "Warm and easy, and I'm happy to see where it goes.", type: "capybara" },
        { text: "Exciting, though part of me already worries about losing them.", type: "puppy" },
        { text: "Nice, but I start to miss having space that is only mine.", type: "cat" },
        { text: "Wonderful one day, and a little frightening the next.", type: "hedgehog" },
      ],
    },
    {
      id: 4,
      group: "animal",
      text: "When life gets heavy, what do you usually do with your feelings?",
      answers: [
        { text: "I share them with someone I trust and let myself be supported.", type: "capybara" },
        { text: "I reach out right away, because being alone makes it harder.", type: "puppy" },
        { text: "I work through them by myself, and maybe mention it later.", type: "cat" },
        { text: "I almost tell someone, then decide to keep it to myself.", type: "hedgehog" },
      ],
    },
    {
      id: 5,
      group: "animal",
      text: "Someone you love is going away for a week without you. What is on your mind as you say goodbye?",
      answers: [
        { text: `"Have a lovely time, I can't wait to hear your stories."`, type: "capybara" },
        { text: `"Please keep me posted, I'm going to miss you so much."`, type: "puppy" },
        { text: '"Enjoy your trip!" And secretly, I look forward to the quiet.', type: "cat" },
        { text: `"I'll be fine," even though I'm not completely sure I will be.`, type: "hedgehog" },
      ],
    },
    {
      id: 6,
      group: "animal",
      text: "Someone tells you, sincerely, how much you mean to them. How do you receive it?",
      answers: [
        { text: "I let it sink in, and I tell them what they mean to me too.", type: "capybara" },
        { text: "I'm so happy, and I hope they'll still feel that way tomorrow.", type: "puppy" },
        { text: "I'm touched, but I get a little awkward and change the subject.", type: "cat" },
        { text: "I want to believe it, while a small voice asks if it's really true.", type: "hedgehog" },
      ],
    },
    {
      id: 7,
      group: "animal",
      text: "Someone close to you seems quieter than usual today. What is your first thought?",
      answers: [
        { text: "They may have had a long day, so I'll kindly ask how they are.", type: "capybara" },
        { text: "I wonder if it's because of me, and I want to fix it.", type: "puppy" },
        { text: "They probably need some space, so I'll leave them be.", type: "cat" },
        { text: "I worry something is wrong, but I'm afraid to ask.", type: "hedgehog" },
      ],
    },
    {
      id: 8,
      group: "animal",
      text: "When you picture a relationship that feels like home, what does it look like?",
      answers: [
        { text: "Two people who grow side by side, both together and apart.", type: "capybara" },
        { text: "Someone who stays close and often reminds me that I'm loved.", type: "puppy" },
        { text: "Someone who loves me and still respects my independence.", type: "cat" },
        { text: "Someone patient enough to wait while I learn to trust.", type: "hedgehog" },
      ],
    },
    {
      id: 9,
      group: "item",
      text: "You come home after a long, tiring day. What would comfort you the most?",
      answers: [
        { text: 'Hearing someone say, "You did so well today."', type: "letter" },
        { text: "Having someone sit beside me and simply keep me company.", type: "watch" },
        { text: "Finding a favorite little treat that someone picked out for me.", type: "gift" },
        { text: "Discovering that someone has already taken care of my chores.", type: "lunchbox" },
        { text: "Being wrapped in a long, warm hug.", type: "blanket" },
      ],
    },
    {
      id: 10,
      group: "item",
      text: "It's your birthday. Which moment would stay in your heart the longest?",
      answers: [
        { text: "Reading a heartfelt message written just for me.", type: "letter" },
        { text: "Spending the whole day with my favorite person.", type: "watch" },
        { text: "Opening a present that shows how well they know me.", type: "gift" },
        { text: "Realizing they quietly planned everything so I could relax.", type: "lunchbox" },
        { text: "Being held close as the day comes to an end.", type: "blanket" },
      ],
    },
    {
      id: 11,
      group: "item",
      text: "When you care deeply about someone, how does it usually show?",
      answers: [
        { text: "I tell them what I admire about them.", type: "letter" },
        { text: "I make time for them, even when my days are busy.", type: "watch" },
        { text: "I bring home small things that remind me of them.", type: "gift" },
        { text: "I help with what they need, often before they ask.", type: "lunchbox" },
        { text: "I naturally stay close, with a hug or a hand to hold.", type: "blanket" },
      ],
    },
    {
      id: 12,
      group: "item",
      text: "Which of these would quietly hurt you the most?",
      answers: [
        { text: "Hearing harsh or careless words from someone I love.", type: "letter" },
        { text: "Being together while their attention is somewhere else.", type: "watch" },
        { text: "Having a day that matters to me pass by forgotten.", type: "gift" },
        { text: "Struggling with something while they don't offer to help.", type: "lunchbox" },
        { text: "Reaching out for a hug and being turned away.", type: "blanket" },
      ],
    },
    {
      id: 13,
      group: "item",
      text: "Which small moment would make your heart melt?",
      answers: [
        { text: `Hearing someone say, "I'm so proud of you."`, type: "letter" },
        { text: "Talking until late at night without noticing the time.", type: "watch" },
        { text: 'Being handed something with the words, "This made me think of you."', type: "gift" },
        { text: "Being picked up in the rain without having to ask.", type: "lunchbox" },
        { text: "Resting my head on someone's shoulder in comfortable silence.", type: "blanket" },
      ],
    },
    {
      id: 14,
      group: "item",
      text: "You and someone you love have been apart for a long time. What do you look forward to the most?",
      answers: [
        { text: "Finally hearing them say how much they missed me.", type: "letter" },
        { text: "Having a whole day together with nowhere else to be.", type: "watch" },
        { text: "Exchanging the little things we saved for each other.", type: "gift" },
        { text: "Cooking their favorite meal, or having them cook mine.", type: "lunchbox" },
        { text: "That very first hug when we meet again.", type: "blanket" },
      ],
    },
    {
      id: 15,
      group: "item",
      text: "Years from now, what would you most like to remember about being loved?",
      answers: [
        { text: "The kind words that stayed with me on difficult days.", type: "letter" },
        { text: "The ordinary hours we chose to spend together.", type: "watch" },
        { text: "The little keepsakes, each with a story behind it.", type: "gift" },
        { text: "The many quiet ways they made my life easier.", type: "lunchbox" },
        { text: "The warmth of always having someone to hold on to.", type: "blanket" },
      ],
    },
  ],

  // ---------- Animals (attachment style) ----------
  animals: {
    capybara: {
      name: "Capybara",
      nickname: "The Gentle Harbor",
      attachmentStyle: "Secure",
      about: "You love the way still water holds the sky, calmly and without gripping. Being close feels safe to you, and so does being apart. People tend to breathe a little easier around you.",
      strength: "You stay steady and honest, even when conversations get hard.",
      need: "Someone who meets your openness with their own.",
      reminder: "You're allowed to lean on others too, not only be the one they lean on.",
    },
    puppy: {
      name: "Puppy",
      nickname: "The Devoted Heart",
      attachmentStyle: "Anxious",
      about: "You love with your whole heart and notice the smallest changes in the people you care about. Silence can feel louder to you than it does to others, because your connections mean so much.",
      strength: "You're warm, attentive, and never stingy with affection.",
      need: "Consistency, and reassurance given freely.",
      reminder: "A late reply isn't a goodbye. You can ask for comfort without apologizing for it.",
    },
    cat: {
      name: "Cat",
      nickname: "The Quiet Keeper",
      attachmentStyle: "Avoidant",
      about: "You love softly and from your own corner of the room. You treasure your independence, so letting someone into your space is already a tender confession.",
      strength: "You're self-reliant, thoughtful, and sincere in what you give.",
      need: "Room to breathe, and someone who doesn't mistake quiet for coldness.",
      reminder: `Try saying, "I need some time, but I'll come back." It lets people wait without worrying.`,
    },
    hedgehog: {
      name: "Hedgehog",
      nickname: "The Tender Guardian",
      attachmentStyle: "Fearful-avoidant",
      about: "You long to be held, yet closeness can make you curl up before you know why. Beneath those careful spikes is a heart that feels everything deeply.",
      strength: "You're perceptive, and gentle with other people's hidden hurts.",
      need: "Patience, and a love that moves at your pace.",
      reminder: "You don't have to open up all at once. One small, honest sentence is enough for today.",
    },
  },

  // ---------- Items (love language) ----------
  items: {
    letter: {
      name: "a Letter",
      loveLanguage: "Words of affirmation",
      text: `You carry a letter because words stay with you. A sincere "I'm proud of you" can light up your whole week, and you remember kind sentences long after they're spoken.`,
      feelsLikeLove: "A thoughtful message for no special reason.",
    },
    watch: {
      name: "a Pocket Watch",
      loveLanguage: "Quality time",
      text: "You carry a pocket watch because time is the dearest thing anyone can give you. You don't need grand plans, only someone who is truly present.",
      feelsLikeLove: "A slow afternoon with phones put away.",
    },
    gift: {
      name: "a Gift Box",
      loveLanguage: "Receiving gifts",
      text: "You carry a gift box because you see the thought inside every small thing. It was never about the price, but about being remembered.",
      feelsLikeLove: '"I saw this and thought of you."',
    },
    lunchbox: {
      name: "a Lunch Box",
      loveLanguage: "Acts of service",
      text: "You carry a lunch box because, to you, care is something people do. You notice every quiet effort that makes a day lighter.",
      feelsLikeLove: "Help that arrives before you have to ask.",
    },
    blanket: {
      name: "a Blanket",
      loveLanguage: "Physical touch",
      text: "You carry a blanket because warmth speaks to you more clearly than words. A hand to hold can settle your whole day.",
      feelsLikeLove: "A long hug that nobody rushes.",
    },
  },
};
