import dotenv from "dotenv";
import mongoose from "mongoose";
import { MockTest } from "../models/MockTest.js";
import { Question } from "../models/Question.js";

dotenv.config();

const SUBJECT_ID = new mongoose.Types.ObjectId("6b159c9bc784019967a8cc3a"); // general-knowledge
const TOPIC_ID = new mongoose.Types.ObjectId("6b159c9cc784019967a8cce7"); // computer-basics

/**
 * 25 verified official Kerala PSC Degree Prelims (2021-2023) IT & Computer PYQs
 * extracted visually from IT_DEGREE_PRELIMS_PYQ_2021_-_2025_MARKED_PDF.pdf
 */
const QUESTIONS = [
  // 075/21
  {
    examName: "Kerala PSC Degree Prelims 2021 Phase 1 (075/21)",
    examYear: 2021,
    questionMl: "കമ്പ്യൂട്ടറിന്റെ CPU വിലെ താത്ക്കാലിക ദ്രുതവേഗസംഭരണ സ്ഥലം അറിയപ്പെടുന്നത്.",
    questionEn: "A special temporary high speed storage area within the CPU of the computer is",
    options: ["RAM", "റെജിസ്റ്റർ (Register)", "ഹാർഡ് ഡിസ്ക്", "ROM"],
    correctOptionIndex: 1,
  },
  {
    examName: "Kerala PSC Degree Prelims 2021 Phase 1 (075/21)",
    examYear: 2021,
    questionMl: "താഴെ പറയുന്നവയിൽ ഏതാണ് ഇൻപുട്ട് ഡിവൈസ്?",
    questionEn: "Which of the following is an input device?",
    options: ["OMR", "പ്ലോട്ടർ", "പ്രിന്റർ", "സ്പീക്കർ"],
    correctOptionIndex: 0,
  },
  {
    examName: "Kerala PSC Degree Prelims 2021 Phase 1 (075/21)",
    examYear: 2021,
    questionMl: "ഒരു നെറ്റ്‌വർക്കിലെ കമ്പ്യൂട്ടറിലെ ഹാർഡ്‌വെയർ ഘടകം പരിഗണിക്കാതെ ഡാറ്റയുടെ ഒഴുക്ക് നിയന്ത്രിക്കാൻ ഉപയോഗിക്കുന്ന ഘടകം:",
    questionEn: "The hardware component in the computer on a network which controls the flow of data regardless of wireless and topology used is",
    options: ["മോഡം", "റൂട്ടർ", "NIC", "ബ്രിഡ്ജ്"],
    correctOptionIndex: 2,
  },
  {
    examName: "Kerala PSC Degree Prelims 2021 Phase 1 (075/21)",
    examYear: 2021,
    questionMl: "ഒരു പ്രോഗ്രാം സമർപ്പിക്കുന്നതിനും അത് പൂർത്തിയാക്കുന്നതിനും CPU എടുക്കുന്ന സമയമാണ്:",
    questionEn: "The elapsed time between the time of a program is submitted and time when it is completed by the CPU is",
    options: ["വെയിറ്റിംഗ് സമയം", "സീക്ക് സമയം", "ലേറ്റൻസി സമയം", "ടേൺ എറൗണ്ട് സമയം (Turn around time)"],
    correctOptionIndex: 3,
  },
  {
    examName: "Kerala PSC Degree Prelims 2021 Phase 1 (075/21)",
    examYear: 2021,
    questionMl: "താഴെ പറയുന്നവയിൽ ഏത് HTML ടാഗ് ആണ് ഡ്രോപ്പ് ഡൗൺ ലിസ്റ്റ് ഉണ്ടാക്കുവാൻ ഉപയോഗിക്കുന്നത്?",
    questionEn: "Which of the following HTML tags is used to create a drop down list?",
    options: ["<INPUT> tag", "<SELECT> tag", "<LI> tag", "<DL> tag"],
    correctOptionIndex: 1,
  },

  // 096/21
  {
    examName: "Kerala PSC Degree Prelims 2021 Phase 2 (096/21)",
    examYear: 2021,
    questionMl: "അക്സസ് സമയം ______ നെ സൂചിപ്പിക്കുന്നു.",
    questionEn: "The access time refers to the",
    options: [
      "സംഭരിച്ച ഡേറ്റാ കണ്ടെത്തുന്നതിനും വീണ്ടെടുക്കുന്നതിനും വേണ്ട സമയം",
      "നഷ്ടപ്പെട്ടുപോയ ഡേറ്റ കണ്ടെത്തുന്നതിനുള്ള സമയം",
      "ഒരു നിശ്ചിതസ്ഥാനത്ത് സംഭരിച്ച ഡേറ്റ ഡിലീറ്റ് ചെയ്യാൻ വേണ്ട സമയം",
      "ഇതൊന്നുമല്ല",
    ],
    correctOptionIndex: 0,
  },
  {
    examName: "Kerala PSC Degree Prelims 2021 Phase 2 (096/21)",
    examYear: 2021,
    questionMl: "ഉപകരണങ്ങൾ പരസ്പരം ബന്ധിപ്പിക്കാത്തതും, ഹബ് ഒരു കേന്ദ്ര കൺട്രോളറായി പ്രവർത്തിക്കുന്നതുമായ നെറ്റ്‌വർക്ക് ടോപ്പോളജി:",
    questionEn: "The network topology in which devices are not linked to each other and where hub acts as a central controller is",
    options: ["മെഷ്", "സ്റ്റാർ (Star)", "റിംഗ്", "ട്രീ"],
    correctOptionIndex: 1,
  },
  {
    examName: "Kerala PSC Degree Prelims 2021 Phase 2 (096/21)",
    examYear: 2021,
    questionMl: "ഫ്ലോ ചാർട്ട് ഒരു തരം ______ ആണ്.",
    questionEn: "A flow chart is a kind of",
    options: ["ഒരു ഡൈമെൻഷണൽ ഗ്രാഫിക്സ്", "ദ്വിമാന ഗ്രാഫിക്സ്", "ത്രിമാന ഗ്രാഫിക്സ്", "ഇവയൊന്നുമല്ല"],
    correctOptionIndex: 3,
  },

  // 101/22
  {
    examName: "Kerala PSC Degree Prelims 2022 Phase 1 (101/22)",
    examYear: 2022,
    questionMl: "ഇമ്പാക്ട് പ്രിന്റർ ഏത് വിഭാഗത്തിൽ ഉൾപ്പെടുന്നു?",
    questionEn: "Which is a category of impact printers?",
    options: ["ഇങ്ക്ജെറ്റ് പ്രിന്റർ", "ലേസർ പ്രിന്റർ", "പ്ലോട്ടർ", "ഡോട്ട് മാട്രിക്സ് പ്രിന്റർ"],
    correctOptionIndex: 3,
  },
  {
    examName: "Kerala PSC Degree Prelims 2022 Phase 1 (101/22)",
    examYear: 2022,
    questionMl: "സമൂഹമാധ്യമ ഒപ്റ്റിമൈസേഷൻ (Social Media Optimization) എന്നാൽ എന്താണ്?",
    questionEn: "What is 'Social Media Optimization'?",
    options: [
      "വ്യക്തമായ ഉള്ളടക്കം എഴുതുക",
      "സോഷ്യൽ നെറ്റ്‌വർക്ക് വഴി വളരെ വേഗം പ്രചാരം നൽകുന്ന വിധമുള്ള ഉള്ളടക്കം നിർമ്മിക്കുക",
      "സൂചികകൾ നിർമ്മിക്കാൻ എളുപ്പമുള്ള വിധം ചെറിയ ഉള്ളടക്കം നിർമ്മിക്കുക",
      "സോഷ്യൽ നെറ്റ്‌വർക്കുകൾക്കായി ഉള്ളടക്കം നിർമ്മിക്കുക",
    ],
    correctOptionIndex: 1,
  },
  {
    examName: "Kerala PSC Degree Prelims 2022 Phase 1 (101/22)",
    examYear: 2022,
    questionMl: "FIFO ഷെഡ്യൂളിംഗ് എന്നാൽ എന്താണ്?",
    questionEn: "FIFO scheduling is",
    options: [
      "ഫെയർ ഷെയർ ഷെഡ്യൂളിംഗ്",
      "നോൺ പ്രീ എംപ്റ്റീവ് ഷെഡ്യൂളിംഗ്",
      "ഡെഡ്‌ലൈൻ ഷെഡ്യൂളിംഗ്",
      "പ്രീ എംപ്റ്റീവ് ഷെഡ്യൂളിംഗ്",
    ],
    correctOptionIndex: 1,
  },
  {
    examName: "Kerala PSC Degree Prelims 2022 Phase 1 (101/22)",
    examYear: 2022,
    questionMl: "വ്യത്യസ്തങ്ങളായ പ്രോട്ടോക്കോൾ ഉപയോഗിക്കുന്ന ഡിവൈസുകളെ ബന്ധിപ്പിക്കുന്ന ഉപകരണം:",
    questionEn: "A device that connects networks that use different protocols",
    options: ["സ്വിച്ച്", "ഹബ്", "ഗേറ്റ് വേ (Gateway)", "പ്രോക്സി സെർവർ"],
    correctOptionIndex: 2,
  },
  {
    examName: "Kerala PSC Degree Prelims 2022 Phase 1 (101/22)",
    examYear: 2022,
    questionMl: "ഏതെങ്കിലും ഒരു ഡിജിറ്റൽ ആസ്തിയോ വിവരമോ ചോർത്തുന്നത് ഐ.ടി. ആക്ടിന്റെ ഏത് സെക്ഷനിലാണ് സൈബർ കുറ്റകൃത്യമായി രേഖപ്പെടുത്തിയിരിക്കുന്നത്?",
    questionEn: "Stealing any digital asset or information is listed as a cyber-crime under which Section of the IT Act?",
    options: ["65", "65-D", "67", "70"],
    correctOptionIndex: 0,
  },

  // 116/22
  {
    examName: "Kerala PSC Degree Prelims 2022 Phase 2 (116/22)",
    examYear: 2022,
    questionMl: "ആമസോൺ കിൻഡിൽ പോലെയുള്ള ഇ-ബുക്ക് റീഡർമാർ ഉപയോഗിക്കുന്ന സാങ്കേതിക വിദ്യയാണ്:",
    questionEn: "The technology used by e-book readers like Amazon kindle is",
    options: ["ഇ - ബുക്ക്", "ഇ-ബോർഡ്", "ഇ - ഇങ്ക് (E-Ink)", "ഇ-പാനൽ"],
    correctOptionIndex: 2,
  },
  {
    examName: "Kerala PSC Degree Prelims 2022 Phase 2 (116/22)",
    examYear: 2022,
    questionMl: "______ ഉപകരണത്തിന് WAN-ലേക്ക് LAN-നെ ചേർക്കാൻ ആകും.",
    questionEn: "______ device can join a LAN to a WAN.",
    options: ["ഹബ്", "ബ്രിഡ്ജ്", "റൂട്ടർ", "ഗേറ്റ് വേ (Gateway)"],
    correctOptionIndex: 3,
  },
  {
    examName: "Kerala PSC Degree Prelims 2022 Phase 2 (116/22)",
    examYear: 2022,
    questionMl: "സാധാരണ ടെക്സ്റ്റ് കൂടാതെ മറ്റ് ഡോക്യുമെന്റിലേക്കുള്ള ലിങ്കുകൾ അടങ്ങിയ ഒരു ഡോക്യുമെന്റിനെ ______ എന്ന് വിളിക്കുന്നു.",
    questionEn: "A document containing links, in addition to normal text, to other documents is called a",
    options: ["ഹൈപ്പർടെക്സ്റ്റ്", "HTML", "ഹോം പേജ്", "ഇതൊന്നുമല്ല"],
    correctOptionIndex: 0,
  },
  {
    examName: "Kerala PSC Degree Prelims 2022 Phase 2 (116/22)",
    examYear: 2022,
    questionMl: "ഒരു ഹാക്കർ ഉപയോക്താക്കളുടെ കമ്പ്യൂട്ടറുകളിലേക്കും അക്കൗണ്ടുകളിലേക്കും പ്രവേശനം നേടുന്നതിന് ക്ഷുദ്രകരമായ ലിങ്കുകൾ അയക്കുന്ന സൈബർ കുറ്റകൃത്യത്തെ ______ എന്ന് വിളിക്കുന്നു.",
    questionEn: "The cyber crime where a hacker sends malicious links to users to gain access to their computers and accounts is called",
    options: ["ഐഡന്റിറ്റി തെഫ്റ്റ്", "റാൻസംവെയർ", "സ്പൂഫിംഗ്", "ഫിഷിംഗ് (Phishing)"],
    correctOptionIndex: 3,
  },

  // 127/22
  {
    examName: "Kerala PSC Degree Prelims 2022 Phase 3 (127/22)",
    examYear: 2022,
    questionMl: "ഒരു ഫ്ലാഷ് മെമ്മറി ഏത് കമ്പ്യൂട്ടർ മെമ്മറിയിൽ പെടുന്നു?",
    questionEn: "In which category of computer memory that a FLASH MEMORY belongs to?",
    options: ["EEPROM", "SRAM", "DRAM", "SDRAM"],
    correctOptionIndex: 0,
  },
  {
    examName: "Kerala PSC Degree Prelims 2022 Phase 3 (127/22)",
    examYear: 2022,
    questionMl: "താഴെപ്പറയുന്നവയിൽ സിസ്റ്റം സോഫ്റ്റ്‌വെയർ അല്ലാത്തത് ഏതാണ്?",
    questionEn: "Which of the following is not a system software?",
    options: ["പ്രോഗ്രാമിംഗ് ലാംഗ്വേജ് ട്രാൻസ്ലേറ്റർ", "ഓപ്പറേറ്റിംഗ് സിസ്റ്റം", "സ്പ്രെഡ് ഷീറ്റ് സോഫ്റ്റ്‌വെയർ", "ഡിവൈസ് ഡ്രൈവർ"],
    correctOptionIndex: 2,
  },
  {
    examName: "Kerala PSC Degree Prelims 2022 Phase 3 (127/22)",
    examYear: 2022,
    questionMl: "ഒരു HTML പേജിൽ ഒരു ചിത്രം ചേർക്കാൻ ഉപയോഗിക്കുന്ന HTML ടാഗ് ആണ്:",
    questionEn: "The HTML tag used to insert a picture in an HTML page is",
    options: ["<img> tag", "<pic> tag", "<fig> tag", "<drw> tag"],
    correctOptionIndex: 0,
  },
  {
    examName: "Kerala PSC Degree Prelims 2022 Phase 3 (127/22)",
    examYear: 2022,
    questionMl: "ഇന്ത്യയിൽ ഇൻഫർമേഷൻ ടെക്നോളജി നിയമം നിലവിൽ വന്ന വർഷം:",
    questionEn: "In which year the Information Technology Act came into force in India?",
    options: ["2005", "2002", "2008", "2000"],
    correctOptionIndex: 3,
  },

  // 031/23
  {
    examName: "Kerala PSC Degree Prelims 2023 Phase 1 (031/23)",
    examYear: 2023,
    questionMl: "താഴെപ്പറയുന്നവയിൽ ഏത് സിസ്റ്റം സോഫ്റ്റ്‌വെയർ ആണ് ഡാറ്റ ഒബ്ജക്ട് കോഡ് ആയിട്ട് സംഭരിക്കുന്നത്?",
    questionEn: "Which of the following System Software allows storing the output as Object Code?",
    options: ["ഇന്റർപ്രെറ്റർ", "കംപൈലർ (Compiler)", "അസംബ്ലർ", "ലോഡർ"],
    correctOptionIndex: 1,
  },
  {
    examName: "Kerala PSC Degree Prelims 2023 Phase 1 (031/23)",
    examYear: 2023,
    questionMl: "താഴെപ്പറയുന്ന ഉപകരണങ്ങളിൽ ഏതൊക്കെയാണ് ഇന്റലിജെന്റ് ആയിട്ട് കണക്കാക്കുന്നത്?\nI. റൂട്ടർ  II. സ്വിച്ച്  III. ഹബ്  IV. ബ്രിഡ്ജ്",
    questionEn: "Which of the following devices are considered to be intelligent?",
    options: ["I and II", "II and IV", "I മാത്രം", "II മാത്രം"],
    correctOptionIndex: 2,
  },
  {
    examName: "Kerala PSC Degree Prelims 2023 Phase 1 (031/23)",
    examYear: 2023,
    questionMl: "TOP500 റാങ്കിംഗ് പ്രകാരം (2023) നിലവിലെ ഏറ്റവും വേഗതയേറിയ സൂപ്പർ കമ്പ്യൂട്ടർ ഏതാണ്?",
    questionEn: "The fastest Super Computer as per TOP500 ranking (2023) is",
    options: [
      "ഫ്രോണ്ടിയർ HPE ക്ര EX235a (Frontier)",
      "ലിയോനാർഡോ ബുൾസെക്വാന XH2000",
      "ഫുഗാകു സൂപ്പർ കമ്പ്യൂട്ടർ",
      "സിയറ IBM S922ൽക്",
    ],
    correctOptionIndex: 0,
  },
  {
    examName: "Kerala PSC Degree Prelims 2023 Phase 1 (031/23)",
    examYear: 2023,
    questionMl: "മൈക്രോസോഫ്റ്റ് കോർപ്പറേഷൻ നൽകുന്ന സെർച്ച് എഞ്ചിൻ ഏതാണ്?",
    questionEn: "Search engine provided by Microsoft Corporation is",
    options: ["DuckDuckGo", "Baidu", "Yandex", "Bing"],
    correctOptionIndex: 3,
  },
];

async function run() {
  await mongoose.connect(process.env.MONGO_URI);
  console.log("Connected to MongoDB:", process.env.MONGO_URI);

  const ids = [];
  let inserted = 0;
  let reused = 0;

  for (const q of QUESTIONS) {
    const existing = await Question.findOne({
      questionMl: q.questionMl,
      examName: q.examName,
    }).lean();

    if (existing) {
      ids.push(existing._id);
      reused += 1;
      continue;
    }

    const doc = await Question.create({
      subjectId: SUBJECT_ID,
      topicId: TOPIC_ID,
      category: "official_pyq",
      examName: q.examName,
      examYear: q.examYear,
      questionMl: q.questionMl,
      questionEn: q.questionEn,
      options: q.options.map((textMl) => ({ textMl })),
      correctOptionIndex: q.correctOptionIndex,
      difficulty: "medium",
      isVerified: true,
      isActive: true,
    });
    ids.push(doc._id);
    inserted += 1;
  }

  const testTitle = "കമ്പ്യൂട്ടർ & IT — Degree Prelims (2021–2023) Official PYQs";
  let test = await MockTest.findOne({ titleMl: testTitle });
  if (test) {
    test.questionIds = ids;
    test.isPublished = true;
    await test.save();
  } else {
    test = await MockTest.create({
      titleMl: testTitle,
      testType: "subject",
      subjectId: SUBJECT_ID,
      questionIds: ids,
      durationMinutes: 20,
      marksPerQuestion: 1,
      negativeMark: 0.33,
      isPublished: true,
    });
  }

  console.log(`Done! Inserted: ${inserted}, Reused: ${reused}, Total in test: ${ids.length}`);
  await mongoose.disconnect();
}

run().catch((err) => {
  console.error(err);
  process.exit(1);
});
