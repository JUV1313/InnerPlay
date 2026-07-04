export type GameId = "absence" | "spotlight" | "choice" | "pride" | "resentment";

export type Game = {
  id: GameId;
  title: string;
  construct: string;
  description: string;
  duration: string;
  instruction: string;
  route: string;
  accent: "iris" | "saffron" | "verdant";
  science: string;
  question: string;
};

export const GAMES: Game[] = [
  {
    id: "absence",
    title: "מסביב לחסר",
    construct: "אבל · קשר מתמשך · בניית משמעות",
    description: "מה קורה כשלא מצליחים לסגור את מה שחסר?",
    duration: "דקה וחצי",
    instruction: "גרור את השברים. שים לב למה המרחב מאפשר.",
    route: "/experience/absence",
    accent: "iris",
    science:
      "החוויה נשענת על רעיונות בפסיכולוגיה של אבל: תנודה בין עיסוק באובדן לבין בניית חיים מחדש, קשר מתמשך עם מה שאבד, ובניית משמעות חדשה סביב החסר.",
    question: "מה אצלך עדיין דורש סגירה, ואולי בעצם דורש נשיאה אחרת?",
  },
  {
    id: "spotlight",
    title: "הזרקור",
    construct: "הטיית הזרקור · אשליית השקיפות",
    description: "כמה מהמבטים שאנחנו מרגישים באמת מופנים אלינו?",
    duration: "דקה",
    instruction: "עברו את החדר.",
    route: "/experience/spotlight",
    accent: "saffron",
    science:
      "החוויה נשענת על רעיונות כמו spotlight effect ואשליית השקיפות, שממחישים כיצד אנשים נוטים להעריך ביתר כמה אחרים מבחינים בהם או קוראים את מצבם הפנימי.",
    question: "איפה בחיים שלך הזרקור הפנימי דולק גם כשאף אחד כמעט לא מחזיק פנס?",
  },
  {
    id: "choice",
    title: "בחרתי, לכן צדקתי",
    construct: "דיסוננס קוגניטיבי · הצדקה אחרי בחירה",
    description: "לפעמים הסיבות מגיעות רק אחרי שכבר בחרנו.",
    duration: "דקה",
    instruction: "בחר מהר. אל תסביר.",
    route: "/experience/choice",
    accent: "iris",
    science:
      "החוויה נשענת על תיאוריית הדיסוננס הקוגניטיבי ועל רעיונות של הצדקה לאחר בחירה. היא אינה מוכיחה שהבחירה שגויה, אלא ממחישה איך הסיפור יכול להיבנות אחרי הפעולה.",
    question: "איזו החלטה שלך קיבלה סיפור משכנע רק אחרי שכבר עשית אותה?",
  },
  {
    id: "pride",
    title: "גובה בלי קרקע",
    construct: "גאווה אותנטית · גאווה היבריסטית",
    description: "יש גובה שנבנה מיסודות, ויש גובה שמנתק מהקרקע.",
    duration: "דקה",
    instruction: "הגביהו את הצורה.",
    route: "/experience/pride",
    accent: "verdant",
    science:
      "החוויה נשענת על הבחנה בין גאווה שמבוססת על הישג, מאמץ וביטחון לבין גאווה שמחליקה להתפארות, ראווה ודומיננטיות. זו מטאפורה משחקית, לא אבחנה אישיותית.",
    question: "איפה בחיים שלך אתה בונה גובה, ואיפה אתה מנפח אותו כדי שלא יראו את הסדקים?",
  },
  {
    id: "resentment",
    title: "פנקס העוולות",
    construct: "טינה · רומינציית כעס · ייחוס עוינות",
    description: "כל פגיעה שנשמרת נותנת תחושת צדק, וגם מוסיפה משקל.",
    duration: "דקה וחצי",
    instruction: "בחר במה להחזיק.",
    route: "/experience/resentment",
    accent: "saffron",
    science:
      "החוויה נשענת על רעיונות של רומינציית כעס, ייחוס כוונה עוינת והאופן שבו עיסוק חוזר בפגיעה יכול לצבוע מצבים עמומים בעתיד.",
    question: "איזה סיפור ישן עדיין צובע אצלך מצבים חדשים?",
  },
];

export function getGame(id?: string) {
  return GAMES.find((game) => game.id === id) ?? GAMES[0];
}
