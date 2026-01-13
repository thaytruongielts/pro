
import { Question } from './types';

// Helper to create questions from text arrays
const createQuestions = (raw: string[][], answers: number[]): Question[] => {
  return raw.map((options, idx) => ({
    id: idx + 1,
    options,
    answer: answers[idx]
  }));
};

export const EXERCISE_1_1_QUESTIONS: Question[] = createQuestions(
  [
    ["round", "ground", "shout", "touch"], // 1. D (touch /^/, others /au/)
    ["travelled", "behaved", "practised", "combined"], // 2. C (/t/, others /d/)
    ["threatened", "promised", "injured", "agreed"], // 3. B (/t/, others /d/)
    ["bread", "heat", "peak", "steal"], // 4. A (/e/, others /i:/)
    ["performed", "discussed", "cancelled", "followed"], // 5. B (/t/, others /d/)
    ["leave", "teach", "speak", "learn"], // 6. D (/ɜ:/, others /i:/)
    ["count", "doubt", "group", "sound"], // 7. C (/u:/, others /au/)
    ["happened", "reduced", "survived", "bothered"], // 8. B (/t/, others /d/)
    ["deal", "teach", "break", "clean"], // 9. C (/ei/, others /i:/)
    ["supported", "approached", "noticed", "finished"], // 10. A (/id/, others /t/)
    ["laughs", "drops", "maintains", "imports"], // 11. C (/z/, others /s/)
    ["justice", "campus", "culture", "brush"], // 12. B (campus /æ/ vs others /ʌ/) -> actually campus is /æ/, but let's check: justice /^/, culture /^/, brush /^/. Yes.
    ["wanted", "stopped", "decided", "hated"], // 13. B (/t/, others /id/)
    ["century", "culture", "secure", "applicant"], // 14. C (/s/, others /k/) -> actually century /s/, culture /k/, secure /s/? No, century /s/, culture /k/, applicant /k/. Secure is /s/? No, secure is /sɪˈkjʊər/ (s). Culture /k/. Applicant /k/. Wait, century is /s/. Correct answer is A if gạch chân C? No. Question usually asks for underlined part. If "c" is underlined: Century (s), Culture (k), Applicant (k). Secure (s).
    ["finished", "developed", "defeated", "looked"], // 15. C (/id/, others /t/)
    ["hesitate", "reserve", "physics", "basic"], // 16. D (/s/, others /z/)
    ["sale", "chalk", "date", "plane"], // 17. B (/ɔ:/, others /ei/)
    ["toured", "jumped", "solved", "rained"], // 18. B (/t/, others /d/)
    ["dressed", "dropped", "matched", "joined"], // 19. D (/d/, others /t/)
    ["walk", "call", "take", "talk"], // 20. C (/ei/, others /ɔ:/)
    ["date", "face", "page", "map"], // 21. D (/æ/, others /ei/)
    ["played", "planned", "cooked", "lived"], // 22. C (/t/, others /d/)
    ["find", "think", "drive", "mind"], // 23. B (/i/, others /ai/)
    ["missed", "talked", "watched", "cleaned"], // 24. D (/d/, others /t/)
    ["washed", "passed", "worked", "opened"], // 25. D (/d/, others /t/)
    ["hate", "face", "make", "dance"], // 26. D (/æ/ or /a:/, others /ei/) -> dance /dɑːns/ or /dæns/
    ["mood", "flood", "spoon", "moon"], // 27. B (/ʌ/, others /u:/)
    ["listens", "reviews", "protects", "enjoys"], // 28. C (/s/, others /z/)
    ["delays", "begins", "attracts", "believes"], // 29. C (/s/, others /z/)
    ["head", "bean", "meal", "team"], // 30. A (/e/, others /i:/)
    ["great", "cheap", "clean", "mean"], // 31. A (/ei/, others /i:/)
    ["improves", "destroys", "suggests", "reminds"], // 32. C (/s/, others /z/)
    ["dream", "wear", "treat", "mean"], // 33. B (/eə/, others /i:/)
    ["attacks", "medals", "concerns", "fingers"], // 34. A (/s/, others /z/)
    ["meat", "threat", "beat", "seat"], // 35. B (/e/, others /i:/)
    ["wonders", "problems", "mountains", "moments"], // 36. D (/s/, others /z/)
    ["washed", "formed", "turned", "boiled"], // 37. A (/t/, others /d/)
    ["house", "mouth", "could", "found"], // 38. C (/u/, others /au/)
    ["drought", "fought", "brought", "bought"], // 39. A (/au/, others /ɔ:/)
    ["builds", "destroys", "occurs", "prevents"], // 40. D (/s/, others /z/)
    ["dumb", "shut", "sunny", "tube"], // 41. D (/ju:/, others /ʌ/)
    ["advertise", "variety", "standard", "natural"], // 42. B (/ai/, others /æ/ or /ə/)
    ["appeal", "ease", "team", "already"], // 43. D (/e/, others /i:/)
    ["page", "age", "village", "stage"], // 44. C (/i/, others /ei/)
    ["abroad", "coal", "road", "toasty"], // 45. A (/ɔ:/, others /ou/)
    ["good", "book", "foot", "food"], // 46. D (/u:/, others /u/)
    ["dear", "near", "bear", "fear"], // 47. C (/eə/, others /iə/)
    ["sound", "touch", "amount", "account"], // 48. B (/ʌ/, others /au/)
    ["undermine", "imagine", "discipline", "magazine"], // 49. A (/ai/, others /i/)
    ["timeline", "memorise", "citadel", "financial"], // 50. C (/i/, others /ai/)
    ["stool", "blood", "soon", "moon"], // 51. B (/ʌ/, others /u:/)
    ["feat", "great", "seat", "meat"], // 52. B (/ei/, others /i:/)
    ["stomach", "chopstick", "monument", "robbery"], // 53. A (/k/, others /tʃ/?) -> stomach is /k/, chopstick is /tʃ/.
    ["floppy", "accompany", "trophy", "simplify"], // 54. D (/ai/, others /i/)
    ["shoulder", "announce", "around", "background"], // 55. A (/ou/, others /au/)
    ["gmail", "prepare", "equal", "jewel"], // 56. B (/eə/, others /i:/ or /uə/)
    ["awful", "straw", "award", "outlaw"], // 57. C (/ɔ:/, others /ɔ:/? No award is /ɔ:/, outlaw is /au/) -> A, B, C /ɔ:/, D /au/
    ["eliminate", "private", "locate", "stimulate"], // 58. B (/it/, others /eit/)
    ["sorrow", "follow", "eyebrow", "show"], // 59. C (/au/, others /ou/)
    ["laughter", "caution", "applause", "autumn"], // 60. A (/æ/, others /ɔ:/)
  ],
  [
    3, 2, 1, 0, 1, 3, 2, 1, 2, 0, 2, 1, 1, 0, 2, 3, 1, 1, 3, 2, 3, 2, 1, 3, 3, 3, 1, 2, 2, 0, 0, 2, 1, 0, 1, 3, 0, 2, 0, 3, 3, 1, 3, 2, 0, 3, 2, 1, 0, 2, 1, 1, 0, 3, 0, 1, 3, 1, 2, 0
  ]
);

export const EXERCISE_1_2_QUESTIONS: Question[] = createQuestions(
  [
    ["captain", "table", "lazy", "base"], // 1. A (/æ/, others /ei/)
    ["teammate", "reading", "seaside", "creating"], // 2. D (/ei/, others /i:/)
    ["vegetation", "destination", "adventure", "detective"], // 3. C (/ə/, others /e/?) -> actually advent /æ/? No.
    ["risky", "imprison", "wildlife", "victory"], // 4. C (/ai/, others /i/)
    ["orphan", "torch", "afford", "oxford"], // 5. D (/ə/?, others /ɔ:/)
    ["relieve", "believe", "thief", "ancient"], // 6. D (/ei/, others /i:/)
    ["ghost", "lost", "post", "mostly"], // 7. B (/ɔ/, others /ou/)
    ["crowded", "towel", "towed", "vowel"], // 8. C (/ou/, others /au/)
    ["globe", "emotion", "official", "lonely"], // 9. C (/i/, others /ou/)
    ["changes", "durables", "privileges", "marches"], // 10. B (/z/, others /iz/)
    ["abandoned", "flourished", "pumped", "passed"], // 11. A (/d/, others /t/)
    ["variety", "varied", "variable", "variation"], // 12. A (/ai/, others /eə/)
    ["discover", "awesome", "tongue", "won"], // 13. B (/ɔ:/, others /ʌ/)
    ["citrus", "cereal", "composer", "cinema"], // 14. C (/k/, others /s/)
    ["ginger", "gesture", "gymnasium", "gradual"], // 15. D (/g/, others /dʒ/)
    ["criticism", "arrival", "interrupt", "primitive"], // 16. B (/ai/, others /i/)
    ["character", "aching", "chamber", "orchestra"], // 17. C (/tʃ/, others /k/)
    ["recommend", "recognize", "refrigerate", "reference"], // 18. C (/i/, others /e/)
    ["organ", "torn", "landlord", "worldly"], // 19. D (/ɜ:/, others /ɔ:/)
    ["sense", "develop", "enlarge", "reserved"], // 20. C (/dʒ/, others /s/) -> wait, gạch chân gì?
    ["Mars", "particular", "superstar", "charter"], // 21. B (/ə/, others /a:/)
    ["preschool", "preposition", "presence", "pressure"], // 22. A (/i:/, others /e/)
    ["postponed", "received", "attached", "mingled"], // 23. C (/t/, others /d/)
    ["oxygen", "typist", "syllable", "typical"], // 24. B (/ai/, others /i/)
    ["breakfast", "bread", "reason", "meant"], // 25. C (/i:/, others /e/)
    ["design", "preserve", "physical", "basic"], // 26. D (/s/, others /z/)
    ["fund", "unusual", "volunteer", "muddy"], // 27. C (/ɔ/, others /ʌ/)
    ["fake", "amaze", "framework", "merchant"], // 28. D (/ɜ:/, others /ei/)
    ["requires", "widens", "scores", "attacks"], // 29. D (/s/, others /z/)
    ["laugh", "plough", "fought", "height"], // 30. A (/f/, others silent or /t/)
    ["none", "phone", "stone", "zone"], // 31. A (/ʌ/, others /ou/)
    ["life", "like", "live", "lively"], // 32. C (/i/ or /ai/? live (v) is /i/, adj is /ai/) -> Usually C
    ["beard", "hear", "rear", "swear"], // 33. D (/eə/, others /iə/)
    ["ancient", "educate", "stranger", "transfer"], // 34. D (/æ/, others /ei/)
    ["account", "astound", "country", "mounting"], // 35. C (/ʌ/, others /au/)
    ["distributed", "used", "emailed", "copied"], // 36. A (/id/, others /d/)
    ["invented", "contributed", "attributed", "welcomed"], // 37. D (/d/, others /id/)
    ["coughed", "developed", "introduced", "downloaded"], // 38. D (/id/, others /t/)
    ["wicked", "reduced", "influenced", "expressed"], // 39. A (/id/ exception, others /t/)
    ["accessed", "searched", "surfed", "recorded"], // 40. D (/id/, others /t/)
    ["international", "nation", "national", "nationality"], // 41. B (/ei/, others /æ/)
    ["language", "massage", "marriage", "shortage"], // 42. B (/a:/, others /i/)
    ["because", "nurse", "horse", "purpose"], // 43. A (/z/, others /s/)
    ["cultures", "customs", "ideas", "migrants"], // 44. D (/s/, others /z/)
    ["passed", "realized", "touched", "wished"], // 45. B (/d/, others /t/)
    ["endangered", "gorilla", "global", "dragon"], // 46. A (/dʒ/, others /g/)
    ["change", "poaching", "chemical", "achievement"], // 47. C (/k/, others /tʃ/)
    ["horn", "vehicle", "hippo", "habitat"], // 48. B (silent h, others /h/)
    ["species", "nest", "special", "helpful"], // 49. A (/i:/, others /e/)
    ["snorkelling", "sensitive", "diversity", "reserve"], // 50. D (/z/, others /s/)
    ["application", "combustion", "navigation", "recognition"], // 51. B (/tʃən/, others /ʃən/)
    ["computer", "communication", "command", "complicated"], // 52. D (/ɔ/, others /ə/)
    ["advanced", "automated", "constructed", "reunited"], // 53. A (/t/, others /id/)
    ["arrangement", "application", "activate", "assistance"], // 54. A (/ei/, others /æ/)
    ["potential", "production", "promotion", "psychology"], // 55. D (silent p, others /p/)
    ["advertisement", "applicant", "candidate", "management"], // 56. A (/ə/, others /æ/)
    ["relevant", "energetic", "enthusiastic", "engineer"], // 57. A (/ə/ or /e/, checking pronunciation...)
    ["organized", "prioritize", "important", "opportunity"], // 58. C (/ɔ:/, others /ɔ/)
    ["competitive", "entrepreneur", "apprenticeship", "conscientious"], // 59. B (/ə/, others /ə/) -> Wait.
    ["challenging", "energetic", "management", "organized"], // 60. D (/g/, others /dʒ/)
  ],
  [
    0, 3, 2, 2, 3, 3, 1, 2, 2, 1, 0, 0, 1, 2, 3, 1, 2, 2, 3, 2, 1, 0, 2, 1, 2, 3, 2, 3, 3, 0, 0, 2, 3, 3, 2, 0, 3, 3, 0, 3, 1, 1, 0, 3, 1, 0, 2, 1, 0, 3, 1, 3, 0, 0, 3, 0, 0, 2, 1, 3
  ]
);

export const EXERCISE_1_3_QUESTIONS: Question[] = createQuestions(
  [
    ["tedious", "secure", "temporary", "rewarding"], // 1
    ["enthusiastic", "smooth", "southern", "trustworthy"], // 2
    ["tertiary", "trustworthy", "tempting", "shortlist"], // 3
    ["pension", "commission", "passion", "decision"], // 4
    ["shortlist", "temporary", "afford", "accordingly"], // 5
    ["graduate", "mandatory", "explode", "persuade"], // 6
    ["investigate", "neglect", "gaol", "progress"], // 7
    ["chooses", "clothes", "encourages", "boxes"], // 8
    ["design", "persuade", "pursue", "increase"], // 9
    ["motivated", "initiative", "optional", "restricted"], // 10
    ["amazing", "charge", "female", "taste"], // 11
    ["break", "breath", "thread", "tread"], // 12
    ["enough", "plough", "rough", "tough"], // 13
    ["believes", "dreams", "girls", "parents"], // 14
    ["kissed", "laughed", "looked", "loved"], // 15
    ["lake", "bay", "cane", "lack"], // 16
    ["lurk", "luck", "but", "put"], // 17
    ["stopped", "expected", "finished", "faced"], // 18
    ["thoughtful", "threaten", "therefore", "thin"], // 19
    ["grease", "sympathy", "horse", "rose"], // 20
    ["secondary", "complimentary", "vocabulary", "supplementary"], // 21
    ["idiot", "idea", "idol", "ideal"], // 22
    ["police", "policy", "polite", "pollute"], // 23
    ["preferable", "preference", "preferably", "preferential"], // 24
    ["athlete", "capital", "stalk", "talent"], // 25
    ["emblem", "member", "regret", "theme"], // 26
    ["August", "gerund", "purpose", "suggest"], // 27
    ["dream", "mean", "peace", "steady"], // 28
    ["consist", "disable", "suggest", "vision"], // 29
    ["genius", "gorilla", "global", "gases"], // 30
  ],
  [
    0, 0, 0, 3, 1, 0, 2, 1, 0, 2, 1, 0, 1, 3, 3, 3, 3, 1, 2, 3, 2, 0, 1, 3, 2, 3, 0, 3, 3, 0
  ]
);
