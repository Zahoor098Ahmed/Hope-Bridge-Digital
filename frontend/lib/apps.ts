import type { CSSProperties } from "react";

import type { IconName } from "@/components/Icon";

export type FeatureGroup = { icon: IconName; title: string; items: string[] };
export type Step = { title: string; text: string };
export type Audience = { who: string; how: string };
export type Comparison = {
  columns: string[];
  rows: string[][];
  note?: string;
};
export type Faq = { q: string; a: string };

export type AppInfo = {
  slug: "angel-talk" | "bloomlearn" | "bloom-focus" | "nexia-bridge";
  name: string;
  emoji: string;
  accent: string;
  tagline: string;
  category: string;
  summary: string;
  intro: string;
  platforms: string[];
  languages: string[];
  highlights: string[];
  audience: Audience[];
  features: FeatureGroup[];
  steps: Step[];
  comparisonTitle: string;
  comparison: Comparison;
  why: { title: string; text: string }[];
  faq?: Faq[];
  disclaimer?: string;
  credits?: string;
  taglines: string[];
};

export const apps: AppInfo[] = [
  {
    slug: "angel-talk",
    name: "Angel Talk",
    emoji: "🗣️",
    accent: "#7a5af5",
    tagline: "A voice for every child.",
    category: "AAC · Communication",
    summary:
      "A gentle AAC app that helps non-verbal and speech-delayed children say what they need, feel and think by tapping pictures that speak out loud.",
    intro:
      "A child taps a picture and Angel Talk speaks it. Tap several pictures and it builds and speaks a full sentence, like “I want water” or “I feel tired”. Behind a parent PIN, caregivers can build the child's whole vocabulary in minutes, even just by speaking.",
    platforms: ["Android", "iOS"],
    languages: ["English", "العربية"],
    highlights: [
      "Picture tiles that speak instantly, plus a sentence builder",
      "Build a whole board with one spoken sentence",
      "Full boards in English and Arabic",
      "Social stories, visual schedule, games and calm tools in one app",
    ],
    audience: [
      { who: "Children with autism (ASD)", how: "Picture-first, predictable layout, calm colours, social stories and visual schedules to reduce anxiety." },
      { who: "Apraxia, speech delay or Down syndrome", how: "Tap-to-talk words and whole phrases while speech develops." },
      { who: "Non-verbal children and teens", how: "A full communication board for requests, feelings, people, places and actions." },
      { who: "Parents & families", how: "Build a personal board in about 90 seconds, with no technical skills needed." },
      { who: "Special-education teachers & schools", how: "Bulk-create classroom vocabulary, schedules and learning games." },
      { who: "Speech-language therapists", how: "Verb-form teaching, sentence building, therapy goals and a caregiver journal." },
      { who: "Arabic-speaking families", how: "A complete board in Arabic, with tiles that can show English and Arabic at once." },
    ],
    features: [
      {
        icon: "MessageCircle",
        title: "The child's talk board",
        items: [
          "Large picture tiles that speak instantly",
          "Sentence Builder strip: tap words in order, speak them in one go",
          "Whole Phrases mode for gestalt language processors",
          "“Say It For Me” board of everyday sentences",
          "Quick Access bar: Help · Water · Bathroom · Stop",
          "Natural boy, girl, woman or man voices with adjustable pitch and speed",
        ],
      },
      {
        icon: "Sparkles",
        title: "Smart verb teaching",
        items: [
          "Add a verb once and get all four forms: Go → Went → Gone → Going",
          "Colour-coded form badges (1st, 2nd, 3rd, 4th)",
          "Verbs A–Z shelves, every verb under its own letter",
          "Edit one form and the others update with it",
        ],
      },
      {
        icon: "Mic",
        title: "Build the board by voice",
        items: [
          "Say categories, sub-categories and words in one sentence",
          "Filler words are removed automatically",
          "Tolerates common speech-recognition mistakes",
          "Review and edit everything before it is saved",
          "Works with Arabic voice commands",
        ],
      },
      {
        icon: "LayoutGrid",
        title: "Caregiver space",
        items: [
          "Add words one by one, by bulk paste or by voice",
          "About 14,800 ARASAAC symbols, plus gallery, camera, web search or AI pictures",
          "Your picture choices and deletions always stay",
          "Hide or show any word or shelf without deleting it",
          "Use counts, last used, backup and restore",
        ],
      },
      {
        icon: "BookOpen",
        title: "Learning, routine & calm",
        items: [
          "Read-aloud social stories: Dentist, Haircut, First Day of School and more",
          "Picture-based visual schedule for the day",
          "Learning games: letters, numbers, colours, shapes, animals, emotions",
          "Sensory Calmer with guided breathing",
          "Emergency Passcard for caregivers and emergency staff",
        ],
      },
      {
        icon: "ShieldCheck",
        title: "Parent tools & privacy",
        items: [
          "90-second setup creates a personalised board for your child",
          "Therapy goals, daily care and meltdown journal",
          "Content review queue and content filter",
          "PIN-protected adult area",
          "No forced account; the board is stored on the device and works offline",
        ],
      },
    ],
    steps: [
      { title: "Set up in about 90 seconds", text: "Choose the language and voice, and add your child's favourite foods, people and toys." },
      { title: "Build the board", text: "Use the ready-made shelves, or add your own words by typing, pasting or speaking." },
      { title: "Your child talks", text: "They tap pictures, build sentences and are heard." },
    ],
    comparisonTitle: "How Angel Talk compares",
    comparison: {
      columns: ["", "Angel Talk", "Premium AAC apps", "Free AAC boards"],
      rows: [
        ["Price", "Affordable, no lock-in", "Typically $250–$300, iOS-focused", "Free"],
        ["Arabic boards", "✅ Full app and vocabulary", "❌ Not in most", "⚠️ Community translations"],
        ["Two languages on one tile", "✅", "❌ Rare", "❌ Rare"],
        ["Build a board by one voice command", "✅", "❌ Manual editing", "❌ Manual editing"],
        ["Automatic verb forms with badges", "✅", "⚠️ Mostly manual", "❌"],
        ["Stories, schedule, games and calm tools", "✅ All included", "❌ Usually separate apps", "❌"],
        ["90-second personalised setup", "✅", "❌ Long setup", "❌"],
        ["Works offline", "✅ Core board", "✅", "⚠️ Mostly online"],
      ],
      note: "Premium examples: Proloquo2Go, TouchChat, LAMP WFL. Free example: Cboard. Competitor details are based on publicly available information and may change.",
    },
    why: [
      { title: "Built for Arabic-speaking families", text: "Arabic is a first-class language, not an afterthought." },
      { title: "Faster to set up", text: "Say it once, and the board is ready." },
      { title: "Teaches language, not just requests", text: "Verb forms, sentence building and social stories grow with the child." },
      { title: "One app instead of five", text: "Talk board, schedule, stories, games and calm tools together." },
      { title: "Gentle and child-friendly", text: "Soft colours, large tiles and no clutter." },
      { title: "Caregivers stay in control", text: "Every picture, word and shelf can be edited. Nothing changes behind your back." },
    ],
    credits: "Symbols: ARASAAC (CC BY-NC-SA).",
    taglines: [
      "Every child has something to say. Angel Talk helps them say it.",
      "Speak it once. Their board is ready.",
    ],
  },
  {
    slug: "bloomlearn",
    name: "BloomLearn",
    emoji: "🌱",
    accent: "#18a57b",
    tagline: "Every chapter, one calm video at a time.",
    category: "Video lessons · Science, Math & English",
    summary:
      "BloomLearn teaches school chapters through short, calm video lessons. Each video is split into small stages with English and Arabic captions, key words and a question at the end, so every child can learn at their own pace.",
    intro:
      "Children choose a subject and a chapter, then watch a narrated video lesson that moves one small step at a time. Each stage teaches one idea and one key word, captions appear in English or Arabic, and a short question at the end checks understanding. Lessons can be paused, replayed stage by stage, or shown full screen in the classroom.",
    platforms: ["Android", "iOS"],
    languages: ["English", "العربية"],
    highlights: [
      "Video lessons for Science, Math and English, chapter by chapter",
      "Every video is split into short stages a child can replay",
      "English and Arabic captions and narration",
      "A check-your-understanding question after every lesson",
    ],
    audience: [
      { who: "Young children (ages 4–10)", how: "Learn school topics by watching, listening and answering, one small step at a time." },
      { who: "Autistic children & children with learning needs", how: "Calm pacing, no flashing, clear captions and the option to replay any stage as often as needed." },
      { who: "Arabic- and English-speaking families", how: "Every lesson has English and Arabic captions, so children learn in their home language and in English." },
      { who: "Primary teachers (Grades 1–5)", how: "Show lessons full screen on a classroom screen or projector, and pause at each stage to discuss." },
      { who: "Special-education teachers & therapists", how: "Short stages and key words make it easy to pre-teach vocabulary and repeat a concept." },
      { who: "Parents", how: "A safe, ad-free way to revise the school chapter at home, with progress saved on the device." },
    ],
    features: [
      {
        icon: "Video",
        title: "Chapter video lessons",
        items: [
          "Short, narrated videos for each chapter",
          "Calm animation that shows one idea at a time",
          "Pause, replay or jump to any stage",
          "Full-screen mode for classroom screens and projectors",
        ],
      },
      {
        icon: "Layers",
        title: "Learning in stages",
        items: [
          "Each video is split into short stages",
          "Every stage teaches one key word",
          "A stage list shows where the child is in the lesson",
          "Key words collect as the lesson goes on",
        ],
      },
      {
        icon: "School",
        title: "Science, Math & English",
        items: [
          "Science: 13 Grade 3 chapters, from plants to light and shadows",
          "Math: numbers, adding, taking away and shapes",
          "English: letter sounds, colours and position words",
          "Organised by subject, grade, chapter and lesson",
        ],
      },
      {
        icon: "BookOpen",
        title: "Check understanding",
        items: [
          "A short question at the end of every lesson",
          "Gentle feedback: try again, with no pressure",
          "Replay the lesson or move on to the next one",
        ],
      },
      {
        icon: "Image",
        title: "Picture Talk",
        items: [
          "Say or type a sentence and see it drawn as a picture",
          "Understands colours, numbers and positions like under and behind",
          "Visual maths: objects drawn for the child to count",
        ],
      },
      {
        icon: "ShieldCheck",
        title: "Calm, safe and private",
        items: [
          "Calm pacing, soft colours and no flashing",
          "English and Arabic, with right-to-left layout",
          "Parent passcode protects settings",
          "No ads, and progress stays on the device",
        ],
      },
    ],
    steps: [
      { title: "Choose a chapter", text: "Pick Science, Math or English, then a chapter and a lesson." },
      { title: "Watch it in stages", text: "A short narrated video teaches one idea per stage, with captions in English or Arabic." },
      { title: "Answer and move on", text: "A quick question checks understanding. Replay any stage, or go to the next lesson." },
    ],
    comparisonTitle: "How BloomLearn is different",
    comparison: {
      columns: ["", "BloomLearn", "General video apps", "Kids' learning apps"],
      rows: [
        ["Lessons follow school chapters", "✅ Science, Math & English", "❌", "⚠️ Varies"],
        ["Short stages a child can replay", "✅", "❌ One long video", "⚠️ Some"],
        ["English and Arabic captions", "✅", "⚠️ Varies", "⚠️ Few"],
        ["A question after every lesson", "✅", "❌", "✅"],
        ["Calm pacing for autistic learners", "✅", "❌", "⚠️ Varies"],
        ["Ad-free", "✅", "⚠️ Often has ads", "⚠️ Varies"],
      ],
      note: "A general guide based on typical apps in each group.",
    },
    why: [
      { title: "Learning, not just watching", text: "Every lesson ends with a question, and key words are taught one stage at a time." },
      { title: "Follows the school chapter", text: "Lessons are organised by subject, grade and chapter, so home revision matches the classroom." },
      { title: "Made for calm attention", text: "Slow pacing, soft colours, no flashing and clear captions suit autistic and sensitive learners." },
      { title: "English and Arabic", text: "Captions and narration in both languages, with right-to-left layout." },
      { title: "In class and at home", text: "Full screen on a projector for the class, or on a phone for one child." },
      { title: "Safe and private", text: "No ads, a parent passcode, and progress that stays on the device." },
    ],
    faq: [
      {
        q: "How does BloomLearn teach a chapter?",
        a: "Each chapter has short video lessons. A lesson is split into stages, each stage shows one idea with narration and captions, and the lesson ends with a question.",
      },
      {
        q: "Which subjects and grades are included?",
        a: "Science, Math and English for primary grades. Science includes 13 Grade 3 chapters, from plants and animals to light and shadows.",
      },
      { q: "Are captions available in Arabic?", a: "Yes. Captions and narration are available in English and Arabic." },
      {
        q: "Can teachers use it in the classroom?",
        a: "Yes. Lessons can be shown full screen on a classroom screen or projector, and paused or replayed at any stage.",
      },
      {
        q: "Is it suitable for autistic children?",
        a: "BloomLearn is designed for calm attention: slow pacing, soft colours, no flashing, clear captions and the option to replay any stage.",
      },
      { q: "Is it safe for children?", a: "There are no ads, settings are protected by a parent passcode, and progress is saved on the device." },
    ],
    credits: "Pictograms: ARASAAC (CC BY-NC-SA) and OpenSymbols. Book pictures: Global Digital Library.",
    taglines: ["Every chapter, one calm video at a time.", "Watch it. Understand it. Remember it."],
  },
  {
    slug: "bloom-focus",
    name: "Bloom Focus",
    emoji: "🎯",
    accent: "#ef7d4f",
    tagline: "Little minds. Big focus.",
    category: "Attention training · Therapy support",
    summary:
      "Playful attention training that adapts to every child, guided by their therapist and practised at home with their favourite heroes.",
    intro:
      "Children play short, game-based sessions that adapt in real time: harder when they are ready, gentler when they need support. Therapists build personalised activities and follow progress, while parents start the day's training at home and stay in touch through private messaging.",
    platforms: ["Android", "iOS"],
    languages: ["English", "العربية"],
    highlights: [
      "15 adaptive focus games training 12+ attention skills",
      "40 heroes in 8 worlds cheer every win",
      "Therapist Activity Builder and Game Studio",
      "Feelings check-in and Calm Corner before every session",
    ],
    audience: [
      { who: "Children (about 4–12)", how: "Short, playful focus games with a hero buddy, stars, streaks and a Fun Zone reward." },
      { who: "Parents", how: "One “Let's go!” button, plain-language progress and private messaging with the therapist." },
      { who: "Therapists", how: "Learning profiles, an Activity Builder, Game Studio, activity plans and insights." },
      { who: "Clinics", how: "Multiple therapists, a shared library and onboarding support." },
    ],
    features: [
      {
        icon: "TrendingUp",
        title: "Always just right",
        items: [
          "Steps up when accuracy stays above 85%, back when it drops below 65%",
          "Separate difficulty ladders for speed, distractions, memory span and more",
          "Session length adapts to the child's day",
          "Calm mode: gentler visuals and fewer distractions",
        ],
      },
      {
        icon: "Star",
        title: "Their favourite hero, inside the game",
        items: [
          "Pick up to 3 heroes from 40, in 8 themed worlds",
          "Heroes say hello by name and cheer every win",
          "Make your own hero from a photo of a toy or pet",
          "Scene strength (Off / Subtle / Bold) respects sensory needs",
        ],
      },
      {
        icon: "Puzzle",
        title: "Game Studio",
        items: [
          "Make a game in 4 easy steps, no design skills needed",
          "Picture puzzle, word search, worksheet, find it, remember the order, listen for it",
          "Upload your own images, like a photo of the child's room or pet",
        ],
      },
      {
        icon: "MessagesSquare",
        title: "Private messaging",
        items: [
          "One-to-one threads, each linked to a specific child",
          "Photos, screenshots, voice notes and documents",
          "Therapy cards, quick replies and read ticks",
          "Real names on both sides",
        ],
      },
      {
        icon: "Heart",
        title: "Feelings first",
        items: [
          "Every session begins with “How are you feeling today?”",
          "Tired, worried or grumpy? The Calm Corner is offered first",
          "Therapists see check-ins too, so they understand the whole child",
        ],
      },
      {
        icon: "ChartColumn",
        title: "Progress everyone understands",
        items: [
          "Skill-by-skill progress in plain language for parents",
          "Session history with dates",
          "Streaks and stars for the child",
          "Insights and trends for the therapist",
        ],
      },
    ],
    steps: [
      { title: "The therapist sets the plan", text: "They create the child's profile, choose or build activities, and pick their heroes." },
      { title: "The child plays at home", text: "A parent taps “Let's go!”. The child checks in with how they feel, then plays today's 4 focus games." },
      { title: "Everyone sees progress", text: "Games adapt automatically. Parents see progress, therapists see insights, and everyone stays in touch." },
    ],
    comparisonTitle: "Three apps in one",
    comparison: {
      columns: ["", "For children", "For parents", "For therapists"],
      rows: [
        ["Start", "Feelings check-in with 3D faces", "One big “Let's go!” button", "A Today dashboard of who to see"],
        ["Daily use", "4 focus games with a hero buddy", "Activities from the therapist appear automatically", "Activity Builder and Game Studio"],
        ["Reward & care", "Fun Zone and Calm Corner", "Plain-language progress and streaks", "Personalised suggestions per child"],
        ["Staying connected", "Stars, streaks and confetti", "Private messaging with the therapist", "Insights and secure messaging"],
      ],
    },
    why: [
      { title: "Practice beyond the clinic", text: "Daily home practice, guided by the child's own therapist." },
      { title: "Adapts to every child", text: "Not one-size-fits-all: age, needs and sensory profile all count." },
      { title: "Everyone in one place", text: "Child, parent and therapist connected in one app." },
      { title: "Kid-safe", text: "No ads, no in-game purchases, no open chat for children." },
      { title: "Sensory-friendly", text: "Calm mode, gentle scenes and no flashing." },
      { title: "Your data stays yours", text: "Accounts are protected with secure sign-in." },
    ],
    faq: [
      { q: "What ages is Bloom Focus for?", a: "Children aged about 4 to 12. Each game adapts to the child's level, not only their age." },
      { q: "Do we need a therapist to use it?", a: "It works best when connected to a therapist, who personalises the plan and activities. Families can also follow the built-in daily training." },
      { q: "How long is a session?", a: "About 4–10 minutes a day. Short, focused practice works best for children." },
      { q: "What if my child has a hard day?", a: "Training starts with a feelings check-in. On tough days the Calm Corner is offered first, and calm mode makes games gentler." },
      { q: "Can my child use their favourite character?", a: "Yes. They can choose up to 3 heroes from 40, or make their own hero from a photo." },
      { q: "Can therapists make their own games?", a: "Yes. Game Studio lets therapists create picture puzzles, word searches, worksheets and more in 4 simple steps, using their own images." },
      { q: "Is messaging private?", a: "Yes. Each conversation is one-to-one between a family and their own therapist, about one child." },
      { q: "Is it a medical treatment?", a: "No. Bloom Focus supports therapy and home practice. It does not diagnose or treat any condition." },
    ],
    disclaimer:
      "Bloom Focus supports therapy and practice at home. It is not a medical device and does not diagnose or treat any condition. Always follow the guidance of your child's healthcare professional.",
    credits: "Hero artwork: Microsoft Fluent Emoji 3D (MIT licence).",
    taglines: ["Little minds. Big focus.", "Where therapy meets play, every day."],
  },
  {
    slug: "nexia-bridge",
    name: "Nexia Bridge",
    emoji: "🤝",
    accent: "#4f46e5",
    tagline: "One child. One team. One shared picture.",
    category: "Therapy & education platform",
    summary:
      "A therapy and education platform for autistic children where the parent, therapists, teachers and supervisor all work on one shared picture of the child, each in their own portal.",
    intro:
      "Every child has one team, and Nexia Bridge gives that team one shared record. Therapists plan and run sessions, teachers follow classroom progress, supervisors review the work, and parents see progress, do home practice and message the team, with each person seeing only what their role needs.",
    platforms: ["Android", "iOS"],
    languages: ["English", "العربية"],
    highlights: [
      "Eight portals: parent, behavior, speech, OT, remedial, teacher, supervisor and admin",
      "The therapist's Plan decides which tools and datasheets appear on Today",
      "WhatsApp-style family chat and home tasks between parents and therapists",
      "English and Arabic, with full right-to-left layout",
    ],
    audience: [
      { who: "Parents & caregivers", how: "See today's progress, targets and sessions, tick off home practice, message the therapist and open Child Mode." },
      { who: "Behavior (ABA) therapists", how: "Plan-driven datasheets, targets with mastery levels, graphs, the BIP with ABC log, function and reinforcers, and notes." },
      { who: "Speech therapists (SLP)", how: "Goals, drills and practice for sentences, articulation and recordings, with graphs and notes." },
      { who: "Occupational therapists", how: "Checklists, goals and tools such as the sensory diet and task analysis, chosen in the Plan." },
      { who: "Remedial & classroom teachers", how: "Today, goals or students, graphs, notes and a Family tab for staying in touch with parents." },
      { who: "Clinical supervisors", how: "Review new goals and sessions, observe staff, give feedback, and publish reports and templates." },
      { who: "Centres & administrators", how: "Manage accounts, centres, cases and invoices, seeing counts and summaries only, never clinical notes." },
    ],
    features: [
      {
        icon: "Users",
        title: "One child, one team",
        items: [
          "Everyone assigned to a child shares one record",
          "Parent, therapists, teachers and supervisor see the same picture",
          "A child switcher in the header for staff with several children",
          "Supervisors can ask the administrator to change a case's team",
        ],
      },
      {
        icon: "ClipboardList",
        title: "The Plan drives the tools",
        items: [
          "Therapists choose goals and tools in the Plan",
          "Today then shows only those tools and datasheets",
          "Targets with mastery levels and graphs of trends",
          "Speech exercises and OT tools such as the sensory diet",
        ],
      },
      {
        icon: "MessagesSquare",
        title: "Family chat & home tasks",
        items: [
          "WhatsApp-style chat between the parent and a therapist",
          "Read marks and small attachments, kept inside the app",
          "Therapists set home tasks; parents tick them off and add a note",
          "Colleague-only messages are never sent to parents",
        ],
      },
      {
        icon: "Mic",
        title: "Notes & dictation",
        items: [
          "SOAP-style session notes with an archive",
          "Type notes, or dictate them in the browser",
          "Session summaries saved from Today",
          "Supervisors review sessions and send feedback",
        ],
      },
      {
        icon: "ShieldCheck",
        title: "Everyone sees only their part",
        items: [
          "One portal per role: a parent never sees therapist tools",
          "Parents never see raw clinical logs or ABC events",
          "Administrators see counts and summaries, never notes or messages",
          "Parents decide which professionals can see their child",
        ],
      },
      {
        icon: "Building2",
        title: "For centres & supervisors",
        items: [
          "Review queue for new goals and saved sessions",
          "Staff observation, feedback, reports and templates",
          "Cases, centres, team transfers and archive",
          "Invoice records (draft, issued, paid, void) and an audit log",
        ],
      },
    ],
    steps: [
      { title: "The parent checks in", text: "Signs in, sees today's progress and home practice, ticks off tasks and sends a message." },
      { title: "The therapist plans and runs", text: "Builds the Plan, runs the session from Today, saves a summary, writes a note and replies to the family." },
      { title: "The supervisor reviews", text: "Approves new goals and sessions or sends feedback, observes staff and publishes reports." },
    ],
    comparisonTitle: "Who sees what",
    comparison: {
      columns: ["", "Parent", "Therapist / Teacher", "Supervisor", "Administrator"],
      rows: [
        ["Targets and goals", "Read", "Read and write", "Read and write", "Read"],
        ["Session summaries", "Read", "Read and write", "Read and review", "Summary only"],
        ["Home tasks", "Read, tick off, add a note", "Read and write", "Read", "Completion status"],
        ["ABC events", "❌", "Read and write", "Read", "❌"],
        ["Behavior plan (BIP)", "Read once not a draft", "Read and write", "Read", "Status"],
        ["Messages", "Family messages", "Read and write", "Read", "❌"],
        ["Case notes and observations", "❌", "Staff only", "Staff only", "❌"],
        ["Accounts, centres, billing", "❌", "❌", "❌", "✅"],
      ],
      note: "A parent can only ever see their own child.",
    },
    why: [
      { title: "One shared picture", text: "No more scattered updates: the whole team works from the same record of the child." },
      { title: "Right tools for each role", text: "Eight portals, each showing only what that person needs." },
      { title: "Parents stay in the loop", text: "Progress, targets, home practice and messages, without raw clinical logs." },
      { title: "Built for therapy teams", text: "ABA, speech, OT, remedial and classroom tools in one platform." },
      { title: "English and Arabic", text: "Arabic switches the whole layout to right-to-left." },
      { title: "Privacy by role", text: "Clear rules on who can see what, and parents decide who sees their child." },
    ],
    faq: [
      { q: "Who is Nexia Bridge for?", a: "Therapy and education teams working with autistic children: parents, behavior, speech and occupational therapists, remedial and classroom teachers, supervisors and centre administrators." },
      { q: "Can a parent see clinical notes?", a: "No. Parents see progress, targets, sessions, home practice and family messages. Case notes, observations and ABC events stay with staff." },
      { q: "Can the administrator read messages or notes?", a: "No. Administrators manage accounts, centres, cases and invoices, and see counts and summaries only." },
      { q: "Which languages does it support?", a: "English and Arabic. Arabic switches the whole layout to right-to-left." },
      { q: "Does it take payments?", a: "No. Billing records invoices (draft, issued, paid, void) but does not take payments." },
      { q: "Is there a mode for the child?", a: "Yes. Child Mode is a full-screen, large-button schedule for the child, with a button back to the adult portal." },
    ],
    disclaimer:
      "Nexia Bridge supports therapy and education teams. It does not diagnose or treat any condition.",
    taglines: ["One child. One team. One shared picture.", "Every professional, one shared picture of the child."],
  },
];

export const focusGames: [string, string][] = [
  ["Tap the Stars", "Sustained attention"],
  ["Flash Match", "Processing speed"],
  ["Find the Blue", "Visual attention"],
  ["Flock Focus", "Filtering distractions"],
  ["Memory Sequence", "Working memory"],
  ["Spatial Grid", "Spatial memory"],
  ["Go / No-Go", "Impulse control"],
  ["Color Clash", "Cognitive inhibition"],
  ["Switch Sort", "Cognitive flexibility"],
  ["Listen for Apple", "Auditory attention"],
  ["Follow the Path", "Following instructions"],
  ["Multi-Modal Focus", "Divided attention"],
  ["Puzzle Match", "Visual matching"],
  ["Block Builder", "Pattern copying"],
  ["Maze Path", "Planning & tracking"],
];

export const heroWorlds: { icon: IconName; name: string; heroes: string[] }[] = [
  { icon: "Rocket", name: "Space Explorers", heroes: ["Captain Blastoff", "Astro Ace", "Zib Zorp", "Robo Bolt", "Saucer Sam"] },
  { icon: "Bone", name: "Dino Land", heroes: ["Rexy Roarson", "Longneck Larry", "Zippy Zap", "Chompy Chomp", "Egg-bert"] },
  { icon: "Fish", name: "Ocean Friends", heroes: ["Splash Dash", "Inky Winky", "Finn Fang", "Puffy McPuff", "Shelly Speedster"] },
  { icon: "Castle", name: "Magic Kingdom", heroes: ["Sparkle Hoof", "Blaze Wing", "Twinkle Toes", "Wizard Whizbang", "Princess Sunbeam"] },
  { icon: "Building2", name: "Super City", heroes: ["Super Zoom", "Turbo Tom", "Choo-Choo Charlie", "Flash Fireheart", "Detective Dot"] },
  { icon: "Trees", name: "Jungle Pals", heroes: ["Leo the Brave", "Bamboo Bao", "Cheeky Chimp", "Polly Pop", "Stripes McRoar"] },
  { icon: "Dog", name: "Farm Buddies", heroes: ["Pip the Pup", "Whiskers McPurr", "Cluck Norris", "Daisy Moo", "Oinky Doinky"] },
  { icon: "Trophy", name: "Sports Stars", heroes: ["Striker Sam", "Dunk Master", "Champ the Cup", "Ace Smash", "Captain Cuddles"] },
];

export type ScienceChapter = {
  id: string;
  number: number;
  title: string;
  code: string;
  icon: IconName;
  description: string;
  concepts: string[];
};

export const bloomScienceChapters: ScienceChapter[] = [
  {
    id: "sc3-plants",
    number: 1,
    title: "Plants & Living Things",
    code: "sc3-plants",
    icon: "Sprout",
    description: "Life processes, flowering vs non-flowering plants, seed germination, root absorption, and leaf functions.",
    concepts: ["Life processes", "Germination", "Root absorption", "Leaf functions"],
  },
  {
    id: "sc3-animals",
    number: 2,
    title: "Animals",
    code: "sc3-animals",
    icon: "PawPrint",
    description: "Animal anatomy, skeletons, vertebrates vs invertebrates, life cycles, senses, and prehistoric fossils.",
    concepts: ["Vertebrates", "Invertebrates", "Life cycles", "Fossils"],
  },
  {
    id: "sc3-adaptations",
    number: 3,
    title: "Animal Groups & Adaptations",
    code: "sc3-adaptations",
    icon: "Bug",
    description: "Metamorphosis, seasonal camouflage, hibernation, migration, blubber insulation, and group survival.",
    concepts: ["Camouflage", "Hibernation & migration", "Group survival", "Trait variation"],
  },
  {
    id: "sc3-soil",
    number: 4,
    title: "Soil and Rocks",
    code: "sc3-soil",
    icon: "Mountain",
    description: "Rock weathering, mineral properties, soil layers (topsoil, subsoil, bedrock), humus, and Saudi farming.",
    concepts: ["Soil layers", "Humus & earthworms", "Weathering", "Al-Qassim & Asir farming"],
  },
  {
    id: "sc3-air",
    number: 5,
    title: "Air and Weather",
    code: "sc3-air",
    icon: "Wind",
    description: "Properties of air, atmospheric layers, respiration, weather tools (anemometer, wind vane), and water cycle.",
    concepts: ["Properties of air", "Lungs & gills", "Weather tools", "Clean wind energy"],
  },
  {
    id: "sc3-heat",
    number: 6,
    title: "Heat & Thermal Energy",
    code: "sc3-heat",
    icon: "Flame",
    description: "Heat sources, conduction, convection, radiation, thermal conductors vs insulators, and heat safety.",
    concepts: ["Conduction & convection", "Radiation", "Thermal insulators", "Heat safety"],
  },
  {
    id: "sc3-habitats",
    number: 7,
    title: "Habitats and Environments",
    code: "sc3-habitats",
    icon: "TreeDeciduous",
    description: "Worldwide ecosystems, desert adaptations (camels, Arabian oryx, ghaf trees), and habitat protection.",
    concepts: ["Desert ecosystems", "Arabian oryx & ghaf", "Habitat conservation", "Ecosystem changes"],
  },
  {
    id: "sc3-foodchains",
    number: 8,
    title: "Food Chains & Food Webs",
    code: "sc3-foodchains",
    icon: "Wheat",
    description: "Producers, primary consumers, herbivores, carnivores, predators, prey dynamics, and decomposers.",
    concepts: ["Producers & consumers", "Predator & prey", "Food chains", "Decomposers"],
  },
  {
    id: "sc3-water",
    number: 9,
    title: "Water & States of Matter",
    code: "sc3-water",
    icon: "Droplet",
    description: "Solid ice, liquid water, gaseous water vapor, boiling, freezing, condensation, and water conservation.",
    concepts: ["States of water", "Evaporation & condensation", "Freezing & boiling", "Water conservation"],
  },
  {
    id: "sc3-matter",
    number: 10,
    title: "Properties of Matter",
    code: "sc3-matter",
    icon: "Scale",
    description: "Mass, volume, density, sink or float buoyancy experiments, and solid, liquid, and gas molecular behavior.",
    concepts: ["Mass & volume", "Density & buoyancy", "States of matter", "Physical properties"],
  },
  {
    id: "sc3-materials",
    number: 11,
    title: "Materials & Their Uses",
    code: "sc3-materials",
    icon: "BrickWall",
    description: "Natural vs synthetic materials, flexibility, transparency, thermal and electrical insulation, and recycling.",
    concepts: ["Natural vs synthetic", "Flexibility & strength", "Electrical insulation", "Recycling"],
  },
  {
    id: "sc3-body",
    number: 12,
    title: "The Human Body & Health",
    code: "sc3-body",
    icon: "HeartPulse",
    description: "Vital internal organs (heart, brain, stomach, lungs), skeleton framework, paired muscles, and dental nutrition.",
    concepts: ["Vital organs", "Skeleton & muscles", "Respiration & heart", "Dental & nutrition"],
  },
  {
    id: "sc3-light",
    number: 13,
    title: "Light and Shadows",
    code: "sc3-light",
    icon: "Lightbulb",
    description: "Light sources, transparent, translucent vs opaque materials, shadow angles, and mirror reflection optics.",
    concepts: ["Light sources", "Transparent & opaque", "Shadow formation", "Mirrors & reflection"],
  },
];


export function getApp(slug: string) {
  return apps.find((a) => a.slug === slug);
}

// Inline style that themes an element (and its children) with an app's colour,
// for the bg-accent / text-accent / bg-accent-soft utilities. The soft tint adapts to dark mode.
export function accent(color: string): CSSProperties {
  return {
    "--accent": color,
    "--accent-soft": `color-mix(in srgb, ${color} 14%, var(--color-surface))`,
  } as CSSProperties;
}
