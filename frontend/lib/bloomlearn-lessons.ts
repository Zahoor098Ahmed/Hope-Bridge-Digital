/**
 * BloomLearn sample video lessons (demo content for the website).
 *
 * A lesson plays like a real explainer video: a title card, then stages. Each stage has a short
 * paragraph (`lines`), narrated one sentence at a time with captions in English or Arabic.
 * Items in the scene appear on the sentence that mentions them (`on`), the camera slowly
 * moves, and stages cross-fade into each other.
 *
 * To use a real recorded video instead, put the file in `frontend/public/videos/`, set
 * `videoSrc: "/videos/your-file.mp4"` on the lesson, and give every scene an `at` time
 * (in seconds) where that stage starts in the video. The stages, captions and question
 * then follow the real video.
 */

export type Subject = "science" | "math" | "english";
export type Bilingual = { en: string; ar: string };

/** Scene backdrops, drawn with CSS gradients. */
export type SceneBg = "garden" | "soil" | "sea" | "sky" | "desert" | "board" | "room";

/** Gentle motions available to scene items (all switch off in Calm mode). */
export type Motion = "pop" | "grow" | "rise" | "rain" | "away" | "drift" | "glow" | "slide";

export type SceneItem = {
  /** An emoji, or "roots" to draw plant roots. Leave out when this item is a `label`. */
  e?: string;
  /** A text label shown as a pill, in the caption language. */
  label?: Bilingual;
  /** Centre of the item, in % of the frame. */
  x: number;
  y: number;
  /** Size, in % of the frame width (labels ignore it). */
  s?: number;
  m?: Motion;
  /** Motion delay in seconds. */
  d?: number;
  z?: number;
  /** Sentence (0-based) on which the item appears. Default: from the start of the stage. */
  on?: number;
  /** Sentence on which the item disappears. */
  off?: number;
};

export type Scene = {
  bg: SceneBg;
  /** Stage name, also the key word the stage teaches. */
  title: Bilingual;
  /** The stage's paragraph, one sentence per entry. */
  lines: Bilingual[];
  items: SceneItem[];
  /** Large on-screen text (a sum, a letter...), changing on the given sentence. */
  big?: { t: string; on?: number }[];
  /** Start time in a real video (only used with `videoSrc`). */
  at?: number;
};

export type Lesson = {
  id: string;
  subject: Subject;
  grade: Bilingual;
  chapter: { n: number } & Bilingual;
  title: Bilingual;
  /** Emoji shown on the lesson card and title card. */
  thumb: string;
  scenes: Scene[];
  quiz: { q: Bilingual; options: Bilingual[]; answer: number };
  /** Optional real video file; see the note at the top of this file. */
  videoSrc?: string;
};

export const subjects: { id: Subject; label: Bilingual; emoji: string }[] = [
  { id: "science", label: { en: "Science", ar: "العلوم" }, emoji: "🔬" },
  { id: "math", label: { en: "Math", ar: "الرياضيات" }, emoji: "➗" },
  { id: "english", label: { en: "English", ar: "اللغة الإنجليزية" }, emoji: "🔤" },
];

const g3 = { en: "Grade 3", ar: "الصف الثالث" };
const g1 = { en: "Grade 1", ar: "الصف الأول" };
const L = (en: string, ar: string): Bilingual => ({ en, ar });

/** A row of `n` identical items, centred on `cx`. */
function row(e: string, n: number, y: number, s: number, gap: number, cx = 50, extra: Partial<SceneItem> = {}): SceneItem[] {
  const start = cx - ((n - 1) * gap) / 2;
  return Array.from({ length: n }, (_, i) => ({ e, x: start + i * gap, y, s, d: extra.m ? i * 0.18 : undefined, ...extra }));
}

export const lessons: Lesson[] = [
  /* ───────────────────────────── Science ───────────────────────────── */
  {
    id: "sci-plants",
    subject: "science",
    grade: g3,
    chapter: { n: 1, ...L("Plants & Living Things", "النباتات والكائنات الحية") },
    title: L("How a plant drinks water", "كيف يشرب النبات الماء"),
    thumb: "🌱",
    scenes: [
      {
        bg: "soil",
        title: L("A tiny seed", "بذرة صغيرة"),
        lines: [
          L("Every plant begins its life as a tiny seed hidden in the soil.", "تبدأ حياة كل نبات ببذرة صغيرة مختبئة في التربة."),
          L("Inside the seed is a baby plant, waiting for water and warmth.", "في داخل البذرة نبتة صغيرة تنتظر الماء والدفء."),
          L("When the soil becomes wet and warm, the seed starts to wake up.", "وعندما تصبح التربة رطبة ودافئة، تبدأ البذرة في الاستيقاظ."),
        ],
        items: [
          { e: "🌰", x: 50, y: 60, s: 10, m: "pop" },
          { label: L("Seed", "بذرة"), x: 66, y: 52 },
          { e: "☀️", x: 84, y: 14, s: 9, m: "glow", on: 1 },
          { e: "💧", x: 40, y: 22, s: 4.5, m: "rain", on: 2 },
          { e: "💧", x: 56, y: 22, s: 4.5, m: "rain", d: 0.5, on: 2 },
          { e: "💧", x: 48, y: 22, s: 4.5, m: "rain", d: 1, on: 2 },
        ],
      },
      {
        bg: "soil",
        title: L("Roots grow down", "الجذور تنمو إلى الأسفل"),
        lines: [
          L("First, a small root pushes its way down into the soil.", "أولًا، يخرج جذر صغير ويشقّ طريقه إلى أسفل في التربة."),
          L("The root grows longer and splits into many thin roots.", "يطول الجذر ويتفرّع إلى جذور رفيعة كثيرة."),
          L("Roots hold the plant firmly in the ground, like an anchor holds a ship.", "تثبّت الجذورُ النباتَ في الأرض جيدًا، كما تثبّت المرساةُ السفينة."),
        ],
        items: [
          { e: "🌱", x: 50, y: 27, s: 12, m: "grow" },
          { e: "roots", x: 50, y: 45, s: 10, m: "grow", off: 1 },
          { e: "roots", x: 50, y: 49, s: 22, m: "grow", on: 1 },
          { label: L("Roots", "الجذور"), x: 76, y: 62, on: 1 },
          { e: "⚓", x: 18, y: 72, s: 8, m: "pop", on: 2 },
        ],
      },
      {
        bg: "soil",
        title: L("Drinking water", "شرب الماء"),
        lines: [
          L("Roots are covered with tiny hairs that soak up water from the soil.", "تغطي الجذورَ شعيراتٌ دقيقة تمتصّ الماء من التربة."),
          L("Along with the water, they take in minerals that keep the plant healthy.", "ومع الماء، تمتصّ أملاحًا معدنية تحافظ على صحة النبات."),
          L("This is how a plant drinks, even though it has no mouth!", "هكذا يشرب النبات، مع أنّه ليس له فم!"),
        ],
        items: [
          { e: "🌿", x: 50, y: 25, s: 14 },
          { e: "roots", x: 50, y: 49, s: 22 },
          { e: "💧", x: 30, y: 72, s: 5, m: "glow" },
          { e: "💧", x: 68, y: 76, s: 5, m: "glow", d: 0.6 },
          { e: "💧", x: 44, y: 86, s: 5, m: "glow", d: 1.2 },
          { label: L("Water", "الماء"), x: 18, y: 60 },
          { e: "✨", x: 62, y: 64, s: 5, m: "glow", on: 1 },
          { e: "✨", x: 36, y: 60, s: 5, m: "glow", d: 0.8, on: 1 },
          { label: L("Minerals", "أملاح معدنية"), x: 80, y: 62, on: 1 },
          { e: "😮", x: 84, y: 18, s: 8, m: "pop", on: 2 },
        ],
      },
      {
        bg: "soil",
        title: L("Up the stem", "عبر الساق"),
        lines: [
          L("Next, the water travels up the stem, like juice through a straw.", "بعد ذلك، يصعد الماء عبر الساق مثل العصير في المصّاصة."),
          L("Tiny tubes inside the stem carry it all the way to the leaves.", "وتنقله أنابيب دقيقة داخل الساق حتى يصل إلى الأوراق."),
          L("Now every part of the plant gets the water it needs.", "والآن يحصل كل جزء من النبات على الماء الذي يحتاجه."),
        ],
        items: [
          { e: "🌿", x: 50, y: 22, s: 17 },
          { e: "roots", x: 50, y: 49, s: 22 },
          { e: "💧", x: 50, y: 44, s: 4, m: "rise" },
          { e: "💧", x: 50, y: 44, s: 4, m: "rise", d: 0.9 },
          { e: "💧", x: 50, y: 44, s: 4, m: "rise", d: 1.8 },
          { e: "🧃", x: 82, y: 22, s: 8, m: "pop", off: 1 },
          { label: L("Stem", "الساق"), x: 70, y: 28, on: 1 },
          { label: L("Leaves", "الأوراق"), x: 28, y: 12, on: 2 },
        ],
      },
      {
        bg: "garden",
        title: L("Food from sunlight", "غذاء من ضوء الشمس"),
        lines: [
          L("In the leaves, water, air and sunlight work together to make the plant's food.", "في الأوراق، يعمل الماء والهواء وضوء الشمس معًا لصنع غذاء النبات."),
          L("With this food, the plant grows taller and stronger every day.", "وبهذا الغذاء، ينمو النبات أطول وأقوى كل يوم."),
          L("And one day, it may even grow a beautiful flower!", "وفي يومٍ ما، قد تنمو له زهرة جميلة!"),
        ],
        items: [
          { e: "☀️", x: 82, y: 18, s: 12, m: "glow" },
          { e: "🌿", x: 46, y: 60, s: 18, off: 2 },
          { label: L("Sunlight", "ضوء الشمس"), x: 66, y: 30 },
          { e: "💨", x: 20, y: 34, s: 7, m: "drift" },
          { e: "🌻", x: 46, y: 50, s: 28, m: "grow", on: 2 },
          { e: "🐝", x: 72, y: 46, s: 6, m: "drift", on: 2 },
        ],
      },
    ],
    quiz: {
      q: L("Which part of the plant drinks water from the soil?", "أيّ جزء من النبات يمتصّ الماء من التربة؟"),
      options: [L("The roots", "الجذور"), L("The flower", "الزهرة"), L("The sun", "الشمس")],
      answer: 0,
    },
  },
  {
    id: "sci-water",
    subject: "science",
    grade: g3,
    chapter: { n: 9, ...L("Water & States of Matter", "الماء وحالات المادة") },
    title: L("The water cycle", "دورة الماء"),
    thumb: "🌧️",
    scenes: [
      {
        bg: "sea",
        title: L("The sun heats the sea", "الشمس تُسخّن البحر"),
        lines: [
          L("The sun shines down on the sea and warms the water.", "تُشرق الشمس على البحر فتُدفئ ماءه."),
          L("Warm water slowly turns into a gas called water vapour.", "ويتحوّل الماء الدافئ ببطء إلى غاز يُسمّى بخار الماء."),
          L("We cannot see it, but the vapour rises up into the sky.", "لا نستطيع رؤيته، لكنّ البخار يصعد إلى السماء."),
        ],
        items: [
          { e: "☀️", x: 78, y: 18, s: 13, m: "glow" },
          { e: "💨", x: 30, y: 58, s: 7, m: "rise", on: 1 },
          { e: "💨", x: 48, y: 60, s: 7, m: "rise", d: 0.9, on: 1 },
          { e: "💨", x: 64, y: 58, s: 7, m: "rise", d: 1.8, on: 1 },
          { label: L("Evaporation", "التبخّر"), x: 34, y: 30, on: 2 },
        ],
      },
      {
        bg: "sky",
        title: L("Clouds form", "تكوُّن السحب"),
        lines: [
          L("High up in the sky, the air is cold.", "في أعلى السماء يكون الهواء باردًا."),
          L("The cold air turns the vapour back into tiny drops of water.", "فيُحوّل الهواءُ الباردُ البخارَ إلى قطرات ماء صغيرة."),
          L("Millions of these drops join together to make a cloud.", "وتتجمّع ملايين القطرات معًا لتكوّن سحابة."),
        ],
        items: [
          { e: "❄️", x: 18, y: 20, s: 7, m: "glow" },
          { e: "💧", x: 40, y: 40, s: 4, m: "pop", on: 1, off: 2 },
          { e: "💧", x: 52, y: 34, s: 4, m: "pop", d: 0.3, on: 1, off: 2 },
          { e: "💧", x: 62, y: 44, s: 4, m: "pop", d: 0.6, on: 1, off: 2 },
          { e: "☁️", x: 50, y: 34, s: 26, m: "pop", on: 2 },
          { label: L("Condensation", "التكثّف"), x: 50, y: 62, on: 2 },
        ],
      },
      {
        bg: "sky",
        title: L("Rain falls", "هطول المطر"),
        lines: [
          L("As more drops join, the cloud becomes heavy and grey.", "كلّما تجمّعت قطرات أكثر، ثقلت السحابة وصار لونها رماديًّا."),
          L("When it is too heavy, the water falls down as rain.", "وعندما تصبح ثقيلة جدًّا، يسقط الماء على شكل مطر."),
          L("In very cold places, it can fall as snow instead.", "وفي الأماكن الباردة جدًّا، قد يسقط ثلجًا بدلًا من المطر."),
        ],
        items: [
          { e: "☁️", x: 50, y: 24, s: 24, off: 1 },
          { e: "🌧️", x: 50, y: 24, s: 24, on: 1 },
          ...[38, 46, 54, 62, 50].map((x, i) => ({ e: "💧", x, y: 44, s: 4, m: "rain" as const, d: i * 0.35, on: 1 })),
          { e: "❄️", x: 18, y: 40, s: 5, m: "rain", on: 2 },
          { e: "❄️", x: 82, y: 40, s: 5, m: "rain", d: 0.7, on: 2 },
          { e: "⛄", x: 84, y: 80, s: 10, m: "pop", on: 2 },
          { label: L("Rain", "المطر"), x: 22, y: 70, on: 1 },
        ],
      },
      {
        bg: "sea",
        title: L("Back to the sea", "العودة إلى البحر"),
        lines: [
          L("Rain flows into rivers, and rivers flow back to the sea.", "يجري المطر في الأنهار، وتجري الأنهار عائدةً إلى البحر."),
          L("Then the sun warms the water again, and the journey starts over.", "ثمّ تُدفئ الشمس الماء من جديد، وتبدأ الرحلة مرة أخرى."),
          L("This never-ending journey is called the water cycle.", "وتُسمّى هذه الرحلة التي لا تنتهي دورةَ الماء."),
        ],
        items: [
          { e: "🌧️", x: 24, y: 20, s: 13 },
          { e: "💧", x: 24, y: 36, s: 3.5, m: "rain" },
          { e: "💧", x: 28, y: 36, s: 3.5, m: "rain", d: 0.6 },
          { e: "☀️", x: 78, y: 18, s: 12, m: "glow", on: 1 },
          { e: "💨", x: 58, y: 60, s: 6, m: "rise", on: 1 },
          { e: "🔄", x: 50, y: 34, s: 11, m: "pop", on: 2 },
          { label: L("The water cycle", "دورة الماء"), x: 50, y: 50, on: 2 },
        ],
      },
    ],
    quiz: {
      q: L("What turns sea water into vapour?", "ما الذي يحوّل ماء البحر إلى بخار؟"),
      options: [L("The wind", "الرياح"), L("The sun's heat", "حرارة الشمس"), L("The moon", "القمر")],
      answer: 1,
    },
  },
  {
    id: "sci-desert",
    subject: "science",
    grade: g3,
    chapter: { n: 7, ...L("Habitats & Environments", "المواطن والبيئات") },
    title: L("Life in the desert", "الحياة في الصحراء"),
    thumb: "🐪",
    scenes: [
      {
        bg: "desert",
        title: L("The desert", "الصحراء"),
        lines: [
          L("The desert is a hot, dry place with very little rain.", "الصحراء مكان حارّ وجافّ، وأمطاره قليلة جدًّا."),
          L("In the day the sand is very hot, but at night it can be cold.", "في النهار تكون الرمال حارّة جدًّا، لكنّها قد تبرد في الليل."),
          L("Even so, many animals and plants make their home here.", "ومع ذلك، تعيش هنا حيوانات ونباتات كثيرة."),
        ],
        items: [
          { e: "☀️", x: 80, y: 18, s: 13, m: "glow" },
          { e: "🌡️", x: 64, y: 42, s: 8, m: "pop", on: 1 },
          { e: "🌙", x: 20, y: 18, s: 9, m: "pop", on: 1 },
          { e: "🌴", x: 24, y: 56, s: 16, m: "pop", on: 2 },
          { e: "🦎", x: 72, y: 76, s: 8, m: "slide", on: 2 },
        ],
      },
      {
        bg: "desert",
        title: L("The camel", "الجمل"),
        lines: [
          L("The camel is called the ship of the desert.", "يُسمّى الجمل سفينةَ الصحراء."),
          L("Its wide, soft feet help it walk on sand without sinking.", "تساعده أقدامه العريضة الليّنة على المشي فوق الرمال دون أن يغوص فيها."),
          L("Long eyelashes protect its eyes from blowing sand.", "وتحمي رموشه الطويلة عينيه من الرمال المتطايرة."),
        ],
        items: [
          { e: "🐪", x: 50, y: 58, s: 28, m: "slide" },
          { e: "⛵", x: 84, y: 22, s: 7, m: "pop", off: 1 },
          { label: L("Wide feet", "أقدام عريضة"), x: 50, y: 88, on: 1 },
          { e: "💨", x: 16, y: 40, s: 8, m: "drift", on: 2 },
          { label: L("Long eyelashes", "رموش طويلة"), x: 76, y: 30, on: 2 },
        ],
      },
      {
        bg: "desert",
        title: L("The hump", "السنام"),
        lines: [
          L("The camel's hump stores fat, not water.", "يخزّن سنام الجمل الدهون، وليس الماء."),
          L("When food is hard to find, its body uses this fat for energy.", "وعندما يصعب العثور على الطعام، يستخدم جسمه هذه الدهون للحصول على الطاقة."),
          L("That is why a camel can travel for days without eating.", "لهذا يستطيع الجمل أن يسافر أيامًا دون أن يأكل."),
        ],
        items: [
          { e: "🐪", x: 50, y: 58, s: 28, m: "glow" },
          { label: L("Hump", "السنام"), x: 46, y: 26 },
          { e: "⚡", x: 74, y: 34, s: 8, m: "pop", on: 1 },
          { e: "🗓️", x: 22, y: 30, s: 9, m: "pop", on: 2 },
        ],
      },
      {
        bg: "desert",
        title: L("The ghaf tree", "شجرة الغاف"),
        lines: [
          L("The ghaf tree grows in the deserts of Arabia.", "تنمو شجرة الغاف في صحاري الجزيرة العربية."),
          L("Its roots grow very deep to reach water far underground.", "تمتدّ جذورها عميقًا جدًّا لتصل إلى الماء في باطن الأرض."),
          L("Its shade gives desert animals a cool place to rest.", "ويمنح ظلُّها حيواناتِ الصحراء مكانًا باردًا للراحة."),
        ],
        items: [
          { e: "🌳", x: 50, y: 42, s: 24, m: "grow" },
          { e: "roots", x: 50, y: 75, s: 26, m: "grow", on: 1 },
          { label: L("Deep roots", "جذور عميقة"), x: 80, y: 82, on: 1 },
          { e: "🐪", x: 80, y: 56, s: 14, m: "slide", on: 2 },
          { e: "🐑", x: 22, y: 60, s: 10, m: "slide", on: 2 },
        ],
      },
    ],
    quiz: {
      q: L("Why do camels have wide feet?", "لماذا للجمل أقدام عريضة؟"),
      options: [L("To swim in the sea", "ليسبح في البحر"), L("To climb trees", "ليتسلّق الأشجار"), L("To walk on sand", "ليمشي على الرمال")],
      answer: 2,
    },
  },

  /* ───────────────────────────── Math ───────────────────────────── */
  {
    id: "math-add-subtract",
    subject: "math",
    grade: g1,
    chapter: { n: 3, ...L("Adding & Taking Away", "الجمع والطرح") },
    title: L("Adding and taking away", "الجمع والطرح"),
    thumb: "🍊",
    scenes: [
      {
        bg: "board",
        title: L("Counting", "العدّ"),
        lines: [
          L("Let's count the oranges together: one, two.", "لنعدّ البرتقال معًا: واحد، اثنان."),
          L("We have two oranges.", "لدينا برتقالتان."),
          L("Now look, three more oranges are coming!", "انظر الآن، ثلاث برتقالات أخرى قادمة!"),
        ],
        big: [{ t: "2", on: 1 }],
        items: [...row("🍊", 2, 66, 11, 12, 28, { m: "pop" }), ...row("🍊", 3, 66, 11, 12, 70, { m: "slide", on: 2 })],
      },
      {
        bg: "board",
        title: L("Adding", "الجمع"),
        lines: [
          L("When we put groups together, we are adding.", "عندما نضع المجموعات معًا، فنحن نجمع."),
          L("Two oranges plus three oranges. Let's count them all: one, two, three, four, five.", "برتقالتان زائد ثلاث برتقالات. لنعدّها كلّها: واحد، اثنان، ثلاثة، أربعة، خمسة."),
          L("Two plus three equals five!", "اثنان زائد ثلاثة يساوي خمسة!"),
        ],
        big: [{ t: "2 + 3" }, { t: "2 + 3 = ?", on: 1 }, { t: "2 + 3 = 5", on: 2 }],
        items: [...row("🍊", 2, 66, 11, 12, 28), ...row("🍊", 3, 66, 11, 12, 70), ...row("⭐", 5, 84, 3.5, 12, 50, { m: "pop", on: 1 })],
      },
      {
        bg: "sky",
        title: L("Taking away", "الطرح"),
        lines: [
          L("Now look at these five balloons.", "انظر الآن إلى هذه البالونات الخمس."),
          L("Oh no! Two balloons fly away into the sky.", "أوه! طارت بالونتان بعيدًا في السماء."),
          L("When some things go away, we are taking away. We call it subtracting.", "عندما يذهب بعض الأشياء بعيدًا، فنحن نأخذ منها. ونسمّي ذلك الطرح."),
        ],
        big: [{ t: "5" }, { t: "5 − 2", on: 1 }],
        items: [
          ...row("🎈", 3, 62, 11, 12, 34, { m: "pop" }),
          ...row("🎈", 2, 62, 11, 12, 76, { m: "pop", off: 1 }),
          ...row("🎈", 2, 62, 11, 12, 76, { m: "away", on: 1 }),
        ],
      },
      {
        bg: "sky",
        title: L("What is left?", "كم بقي؟"),
        lines: [
          L("Let's count the balloons that are left: one, two, three.", "لنعدّ البالونات الباقية: واحد، اثنان، ثلاثة."),
          L("Five take away two leaves three.", "خمسة ناقص اثنين يساوي ثلاثة."),
          L("Adding puts things together, and taking away leaves fewer.", "الجمع يضمّ الأشياء معًا، والطرح يجعلها أقلّ."),
        ],
        big: [{ t: "5 − 2 = ?" }, { t: "5 − 2 = 3", on: 1 }],
        items: [...row("🎈", 3, 62, 11, 12, 50, { m: "glow" }), { e: "➕", x: 18, y: 24, s: 9, m: "pop", on: 2 }, { e: "➖", x: 82, y: 24, s: 9, m: "pop", on: 2 }],
      },
    ],
    quiz: {
      q: L("What is 5 − 2?", "كم يساوي ٥ − ٢؟"),
      options: [L("2", "٢"), L("7", "٧"), L("3", "٣")],
      answer: 2,
    },
  },
  {
    id: "math-shapes",
    subject: "math",
    grade: g1,
    chapter: { n: 6, ...L("Shapes", "الأشكال") },
    title: L("Shapes around us", "الأشكال من حولنا"),
    thumb: "🔺",
    scenes: [
      {
        bg: "board",
        title: L("Circle", "الدائرة"),
        lines: [
          L("This is a circle. It is round and has no corners.", "هذه دائرة. إنّها مستديرة وليس لها زوايا."),
          L("A clock is shaped like a circle.", "الساعة على شكل دائرة."),
          L("A plate and a cookie are circles too.", "والطبق والبسكويتة على شكل دائرة أيضًا."),
        ],
        big: [{ t: "circle" }],
        items: [
          { e: "🟡", x: 50, y: 62, s: 16, m: "pop" },
          { e: "🕐", x: 22, y: 66, s: 12, m: "pop", on: 1 },
          { e: "🍽️", x: 78, y: 66, s: 12, m: "pop", on: 2 },
          { e: "🍪", x: 78, y: 40, s: 8, m: "pop", d: 0.4, on: 2 },
        ],
      },
      {
        bg: "board",
        title: L("Square", "المربّع"),
        lines: [
          L("This is a square. It has four straight sides.", "هذا مربّع. له أربعة أضلاع مستقيمة."),
          L("All four sides are the same length.", "وأضلاعه الأربعة متساوية في الطول."),
          L("A picture frame and a gift box can be squares.", "قد يكون إطار الصورة وعلبة الهدية على شكل مربّع."),
        ],
        big: [{ t: "square" }],
        items: [
          { e: "🟦", x: 50, y: 60, s: 16, m: "pop" },
          { label: L("4 equal sides", "٤ أضلاع متساوية"), x: 50, y: 86, on: 1 },
          { e: "🖼️", x: 22, y: 64, s: 12, m: "pop", on: 2 },
          { e: "🎁", x: 78, y: 64, s: 12, m: "pop", d: 0.4, on: 2 },
        ],
      },
      {
        bg: "board",
        title: L("Triangle", "المثلث"),
        lines: [
          L("This is a triangle. It has three sides and three corners.", "هذا مثلث. له ثلاثة أضلاع وثلاث زوايا."),
          L("A slice of pizza looks like a triangle.", "تشبه شريحةُ البيتزا المثلث."),
          L("So does a tent!", "وكذلك الخيمة!"),
        ],
        big: [{ t: "triangle" }],
        items: [
          { e: "🔺", x: 50, y: 60, s: 16, m: "pop" },
          { e: "🍕", x: 22, y: 64, s: 12, m: "pop", on: 1 },
          { e: "⛺", x: 78, y: 64, s: 13, m: "pop", on: 2 },
        ],
      },
      {
        bg: "board",
        title: L("Shapes everywhere", "الأشكال في كل مكان"),
        lines: [
          L("Circles, squares and triangles are all around us.", "الدوائر والمربّعات والمثلثات موجودة من حولنا."),
          L("Look around your room. How many shapes can you find?", "انظر حولك في غرفتك. كم شكلًا تستطيع أن تجد؟"),
          L("Great looking! Shapes are everywhere.", "أحسنت! الأشكال في كل مكان."),
        ],
        big: [{ t: "shapes", on: 2 }],
        items: [
          { e: "🟡", x: 26, y: 58, s: 14, m: "glow" },
          { e: "🟦", x: 50, y: 58, s: 14, m: "glow", d: 0.4 },
          { e: "🔺", x: 74, y: 58, s: 14, m: "glow", d: 0.8 },
          { e: "🔍", x: 82, y: 22, s: 10, m: "pop", on: 1 },
        ],
      },
    ],
    quiz: {
      q: L("Which shape has three sides?", "أيّ شكل له ثلاثة أضلاع؟"),
      options: [L("Circle", "الدائرة"), L("Triangle", "المثلث"), L("Square", "المربّع")],
      answer: 1,
    },
  },

  /* ───────────────────────────── English ───────────────────────────── */
  {
    id: "eng-phonics",
    subject: "english",
    grade: g1,
    chapter: { n: 1, ...L("Phonics", "أصوات الحروف") },
    title: L("Letter sounds: A, B, C", "أصوات الحروف: A وB وC"),
    thumb: "🔤",
    scenes: [
      {
        bg: "board",
        title: L("The letter A", "حرف A"),
        lines: [
          L("This is the letter A.", "هذا هو حرف A."),
          L("A makes the sound /a/, like at the start of apple.", "يُنطق حرف A بصوت /a/ كما في بداية كلمة apple."),
          L("Apple, ant, alligator. Can you hear the /a/ sound?", "apple وant وalligator. هل تسمع صوت /a/؟"),
        ],
        big: [{ t: "Aa" }],
        items: [
          { e: "🍎", x: 28, y: 70, s: 13, m: "pop", on: 1 },
          { e: "🐜", x: 50, y: 72, s: 11, m: "pop", on: 2 },
          { e: "🐊", x: 72, y: 72, s: 13, m: "pop", d: 0.4, on: 2 },
        ],
      },
      {
        bg: "board",
        title: L("The letter B", "حرف B"),
        lines: [
          L("This is the letter B.", "هذا هو حرف B."),
          L("B makes the sound /b/, like at the start of ball.", "يُنطق حرف B بصوت /b/ كما في بداية كلمة ball."),
          L("Ball, bus, banana. Say it with me: /b/, /b/, /b/!", "ball وbus وbanana. قلها معي: /b/، /b/، /b/!"),
        ],
        big: [{ t: "Bb" }],
        items: [
          { e: "⚽", x: 28, y: 70, s: 12, m: "pop", on: 1 },
          { e: "🚌", x: 50, y: 72, s: 13, m: "pop", on: 2 },
          { e: "🍌", x: 72, y: 72, s: 12, m: "pop", d: 0.4, on: 2 },
        ],
      },
      {
        bg: "board",
        title: L("The letter C", "حرف C"),
        lines: [
          L("This is the letter C.", "هذا هو حرف C."),
          L("C makes the sound /k/, like at the start of cat.", "يُنطق حرف C بصوت /k/ كما في بداية كلمة cat."),
          L("Cat, car, cake. Listen for the /k/ sound!", "cat وcar وcake. استمع إلى صوت /k/!"),
        ],
        big: [{ t: "Cc" }],
        items: [
          { e: "🐱", x: 28, y: 70, s: 12, m: "pop", on: 1 },
          { e: "🚗", x: 50, y: 72, s: 13, m: "pop", on: 2 },
          { e: "🎂", x: 72, y: 72, s: 12, m: "pop", d: 0.4, on: 2 },
        ],
      },
      {
        bg: "board",
        title: L("A, B, C together", "A وB وC معًا"),
        lines: [
          L("Let's say them together: A, B, C.", "لنقلها معًا: A، B، C."),
          L("Apple starts with A, ball starts with B, and cat starts with C.", "تبدأ apple بحرف A، وتبدأ ball بحرف B، وتبدأ cat بحرف C."),
          L("Great job! You learned three letter sounds.", "أحسنت! تعلّمت أصوات ثلاثة حروف."),
        ],
        big: [{ t: "A B C" }],
        items: [
          { e: "🍎", x: 30, y: 70, s: 12, m: "glow", on: 1 },
          { e: "⚽", x: 50, y: 70, s: 12, m: "glow", d: 0.4, on: 1 },
          { e: "🐱", x: 70, y: 70, s: 12, m: "glow", d: 0.8, on: 1 },
          { e: "⭐", x: 84, y: 22, s: 10, m: "pop", on: 2 },
        ],
      },
    ],
    quiz: {
      q: L("Which word starts with the letter B?", "أيّ كلمة تبدأ بحرف B؟"),
      options: [L("ball", "ball (كرة)"), L("apple", "apple (تفاحة)"), L("cat", "cat (قطّة)")],
      answer: 0,
    },
  },
  {
    id: "eng-where",
    subject: "english",
    grade: g1,
    chapter: { n: 4, ...L("Position words", "كلمات المكان") },
    title: L("Where is Kitty?", "أين كيتي؟"),
    thumb: "🐱",
    scenes: [
      {
        bg: "room",
        title: L("on", "on · فوق"),
        lines: [
          L("Meet Kitty the cat. And here is a big box.", "تعرّف إلى القطّة كيتي. وهذا صندوق كبير."),
          L("Kitty jumps up. Now the cat is on the box.", "تقفز كيتي إلى الأعلى. الآن القطّة فوق الصندوق."),
          L("On means on top of something.", "كلمة on تعني فوق الشيء."),
        ],
        items: [
          { e: "📦", x: 50, y: 72, s: 20, z: 1 },
          { e: "🐱", x: 22, y: 74, s: 14, m: "slide", z: 2, off: 1 },
          { e: "🐱", x: 50, y: 44, s: 14, m: "pop", z: 2, on: 1 },
          { label: L("on", "on · فوق"), x: 78, y: 40, on: 2 },
        ],
      },
      {
        bg: "room",
        title: L("in", "in · داخل"),
        lines: [
          L("Now Kitty climbs inside the box.", "الآن تدخل كيتي إلى داخل الصندوق."),
          L("The cat is in the box. We can only see her head!", "القطّة داخل الصندوق. لا نرى إلا رأسها!"),
          L("In means inside something.", "كلمة in تعني داخل الشيء."),
        ],
        items: [
          { e: "🐱", x: 50, y: 60, s: 11, m: "pop", z: 1 },
          { e: "📦", x: 50, y: 72, s: 20, z: 2 },
          { label: L("in", "in · داخل"), x: 78, y: 40, on: 2 },
        ],
      },
      {
        bg: "room",
        title: L("next to", "next to · بجانب"),
        lines: [
          L("Kitty jumps out and sits beside the box.", "تقفز كيتي إلى الخارج وتجلس بجانب الصندوق."),
          L("The cat is next to the box.", "القطّة بجانب الصندوق."),
          L("Next to means right beside something.", "عبارة next to تعني بجانب الشيء مباشرةً."),
        ],
        items: [
          { e: "📦", x: 40, y: 72, s: 20 },
          { e: "🐱", x: 70, y: 74, s: 14, m: "slide" },
          { label: L("next to", "next to · بجانب"), x: 72, y: 46, on: 2 },
        ],
      },
      {
        bg: "room",
        title: L("behind", "behind · خلف"),
        lines: [
          L("Now Kitty wants to play hide and seek.", "الآن تريد كيتي أن تلعب لعبة الغمّيضة."),
          L("The cat is behind the box. Can you see her ears?", "القطّة خلف الصندوق. هل ترى أذنيها؟"),
          L("On, in, next to, behind. Well done!", "on وin وnext to وbehind. أحسنت!"),
        ],
        items: [
          { e: "🐱", x: 56, y: 58, s: 14, m: "pop", z: 1 },
          { e: "📦", x: 48, y: 70, s: 20, z: 2 },
          { label: L("behind", "behind · خلف"), x: 80, y: 40, on: 1 },
          { e: "⭐", x: 84, y: 20, s: 9, m: "pop", on: 2 },
        ],
      },
    ],
    quiz: {
      q: L("At the start, where did Kitty jump?", "في البداية، أين قفزت كيتي؟"),
      options: [L("Under the box", "تحت الصندوق"), L("On the box", "فوق الصندوق"), L("Into a bag", "إلى داخل حقيبة")],
      answer: 1,
    },
  },
];

/* ───────────────────────────── Timeline ───────────────────────────── */

export type Lang = "en" | "ar";

/** One piece of the lesson's timeline: the title card, or one narrated sentence of a stage. */
export type Segment = { start: number; end: number } & ({ kind: "intro" } | { kind: "line"; scene: number; line: number });

export const INTRO_SECONDS = 4;

/** Rough narration length of a sentence, used for timing (narration can stretch it; see the player). */
function estimate(text: string, lang: Lang) {
  const words = text.trim().split(/\s+/).length;
  return Math.max(2.4, words / (lang === "ar" ? 2.1 : 2.6) + 0.5);
}

/** Lays the lesson out in time: title card, then every sentence of every stage. */
export function buildTimeline(lesson: Lesson, lang: Lang): { segments: Segment[]; duration: number } {
  const segments: Segment[] = [];
  if (lesson.videoSrc && lesson.scenes.every((s) => s.at !== undefined)) {
    // Real video: stages start at the given times; sentences share each stage evenly.
    lesson.scenes.forEach((s, i) => {
      const end = lesson.scenes[i + 1]?.at ?? s.at! + s.lines.length * 6;
      const step = (end - s.at!) / s.lines.length;
      s.lines.forEach((_, k) => segments.push({ kind: "line", scene: i, line: k, start: s.at! + k * step, end: s.at! + (k + 1) * step }));
    });
    return { segments, duration: segments.at(-1)!.end };
  }
  let t = 0;
  segments.push({ kind: "intro", start: 0, end: INTRO_SECONDS });
  t = INTRO_SECONDS;
  lesson.scenes.forEach((s, i) =>
    s.lines.forEach((ln, k) => {
      const d = estimate(ln[lang], lang);
      segments.push({ kind: "line", scene: i, line: k, start: t, end: t + d });
      t += d;
    })
  );
  return { segments, duration: t + 1 };
}

export function segmentAt(segments: Segment[], t: number) {
  let i = 0;
  segments.forEach((s, k) => {
    if (t >= s.start) i = k;
  });
  return i;
}

/** Where each stage starts on the timeline. */
export function sceneStarts(segments: Segment[], sceneCount: number) {
  return Array.from({ length: sceneCount }, (_, i) => segments.find((s) => s.kind === "line" && s.scene === i)!.start);
}

export function formatTime(sec: number) {
  const s = Math.max(0, Math.floor(sec));
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;
}
