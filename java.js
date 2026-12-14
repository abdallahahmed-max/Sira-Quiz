const questions = [
    // 1 - 5: المستوى الأول (4 خيارات)
    {
        type: "choice",
        question: "في أي مدينة وُلد النبي محمد ﷺ؟",
        options: ["المدينة المنورة", "مكة المكرمة", "الطائف", "القدس"],
        answer: "مكة المكرمة"
    },
    {
        type: "choice",
        question: "ما اسم الغار الذي كان يتعبد فيه النبي ﷺ قبل البعثة ونزل فيه أول الوحي؟",
        options: ["غار ثور", "غار حراء", "غار أحد", "غار الصفوة"],
        answer: "غار حراء"
    },
    {
        type: "choice",
        question: "إلى أي مدينة هاجر النبي ﷺ وأصحابه؟",
        options: ["الطائف", "المدينة المنورة", "خيبر", "تبوك"],
        answer: "المدينة المنورة"
    },
    {
        type: "choice",
        question: "ما أول عمل قام به النبي ﷺ عند وصوله إلى المدينة المنورة؟",
        options: ["بناء المسجد النبوي", "غزوة بدر", "صلح الحديبية", "فتح مكة"],
        answer: "بناء المسجد النبوي"
    },
    {
        type: "choice",
        question: "في أي عام هجري كان فتح مكة المكرمة؟",
        options: ["السنة 2 للهجرة", "السنة 5 للهجرة", "السنة 8 للهجرة", "السنة 10 للهجرة"],
        answer: "السنة 8 للهجرة"
    },

    // 6 - 10: المستوى الثاني (6 خيارات وصعوبة أعلى)
    {
        type: "choice",
        question: "من هو الصحابي الذي رافق النبي ﷺ في الهجرة واختبأ معه في غار ثور؟",
        options: ["عمر بن الخطاب", "عثمان بن عفان", "أبو بكر الصديق", "علي بن أبي طالب", "طلحة بن عبيد الله", "الزبير بن العوام"],
        answer: "أبو بكر الصديق"
    },
    {
        type: "choice",
        question: "ما الغزوة التي أشار فيها سلمان الفارسي رضي الله عنه بحفر الخندق حول المدينة؟",
        options: ["غزوة بدر", "غزوة أحد", "غزوة الخندق (الأحزاب)", "غزوة حنين", "غزوة مؤتة", "غزوة تبوك"],
        answer: "غزوة الخندق (الأحزاب)"
    },
    {
        type: "choice",
        question: "من هو الصحابي الذي أرسله النبي ﷺ إلى أهل المدينة ليعلمهم القرآن قبل الهجرة الكبرى؟",
        options: ["مصعب بن عمير", "بلال بن رباح", "زيد بن حارثة", "عبد الله بن مسعود", "سعد بن معاذ", "حذيفة بن اليمان"],
        answer: "مصعب بن عمير"
    },
    {
        type: "choice",
        question: "ما اسم المعاهدة التي وقّعتها قريش مع النبي ﷺ في السنة السادسة للهجرة؟",
        options: ["بيعة العقبة", "صحيفة المدينة", "صلح الحديبية", "حلف الفضول", "معاهدة تبوك", "بيعة الرضوان"],
        answer: "صلح الحديبية"
    },
    {
        type: "choice",
        question: "من هي أول من آمنت من النساء بالنبي ﷺ؟",
        options: ["عائشة بنت أبي بكر", "خديجة بنت خويلد", "فاطمة الزهراء", "حفصة بنت عمر", "أم سلمة", "زينب بنت جحش"],
        answer: "خديجة بنت خويلد"
    },

    // 11 - 15: المستوى الثالث (إجابة كتابية مرنة بدون خيارات)
    {
        type: "text",
        question: "ما اسم مرضعة النبي ﷺ من بني سعد التي أقام عندها في البادية؟",
        displayAnswer: "حليمة السعدية",
        acceptedAnswers: ["حليمه السعديه", "حليمة السعدية", "حليمه", "حليمة", "السعديه", "السعدية"]
    },
    {
        type: "text",
        question: "ما اسم الجبل الذي يقع في المدينة المنورة وقال عنه النبي ﷺ: «أُحُد جبل يحبنا ونحبه»؟",
        displayAnswer: "جبل أحد",
        acceptedAnswers: ["احد", "أحد", "جبل احد", "جبل أحد"]
    },
    {
        type: "text",
        question: "ما اسم الصحابي الذي كان دليل النبي ﷺ وأبي بكر في طريق الهجرة وكان على الشرك آنذاك؟",
        displayAnswer: "عبد الله بن أريقط",
        acceptedAnswers: ["عبد الله بن اريقط", "عبد الله بن أريقط", "ابن اريقط", "ابن أريقط", "اريقط", "أريقط"]
    },
    {
        type: "text",
        question: "ما الغزوة الأولى الكبرى التي انتصر فيها المسلمون في السنة الثانية للهجرة؟",
        displayAnswer: "غزوة بدر",
        acceptedAnswers: ["بدر", "غزوه بدر", "غزوة بدر", "بدر الكبرى"]
    },
    {
        type: "text",
        question: "ما اسم الرحلة الليلية التي أُسري فيها بالنبي ﷺ من المسجد الحرام إلى المسجد الأقصى ثم عُرج به إلى السماوات؟",
        displayAnswer: "الإسراء والمعراج",
        acceptedAnswers: ["الاسراء والمعراج", "الإسراء والمعراج", "الاسراء", "الإسراء", "المعراج"]
    }
];

let currentQuestionIndex = 0;
let score = 0;

const levelBadgeEl = document.getElementById("level-badge");
const questionEl = document.getElementById("question");
const optionsEl = document.getElementById("options");
const textAnswerBoxEl = document.getElementById("text-answer-box");
const textInputEl = document.getElementById("text-input");
const submitTextBtn = document.getElementById("submit-text-btn");
const feedbackMsgEl = document.getElementById("feedback-msg");
const nextBtn = document.getElementById("next-btn");
const quizEl = document.getElementById("quiz");
const resultEl = document.getElementById("result");
const scoreTextEl = document.getElementById("score-text");
const restartBtn = document.getElementById("restart-btn");

function normalizeArabic(text) {
    return text
        .toLowerCase()
        .trim()
        .replace(/[إأآا]/g, "ا")
        .replace(/ى/g, "ي")
        .replace(/ة/g, "ه")
        .replace(/[\u064B-\u065F]/g, "")
        .replace(/[^\w\u0600-\u06FF\s']/g, "")
        .replace(/\s+/g, " ");
}

function isFlexibleMatch(userInput, acceptedList) {
    const cleanInput = normalizeArabic(userInput);
    if (!cleanInput || cleanInput.length < 2) return false;

    return acceptedList.some(candidate => {
        const cleanCandidate = normalizeArabic(candidate);
        if (cleanInput === cleanCandidate) return true;
        if (cleanCandidate.length >= 3 && cleanInput.includes(cleanCandidate)) return true;
        if (cleanInput.length >= 3 && cleanCandidate.includes(cleanInput)) return true;
        return false;
    });
}

function loadQuestion() {
    nextBtn.classList.add("hidden");
    optionsEl.innerHTML = "";
    feedbackMsgEl.textContent = "";
    textInputEl.value = "";
    textInputEl.disabled = false;
    submitTextBtn.disabled = false;

    const currentQ = questions[currentQuestionIndex];
    levelBadgeEl.textContent = currentQ.level;
    questionEl.textContent = `${currentQuestionIndex + 1}. ${currentQ.question}`;

    if (currentQ.type === "choice") {
        textAnswerBoxEl.classList.add("hidden");
        optionsEl.classList.remove("hidden");

        currentQ.options.forEach(option => {
            const button = document.createElement("button");
            button.textContent = option;
            button.classList.add("option-btn");
            button.addEventListener("click", () => selectOption(button, option, currentQ.answer));
            optionsEl.appendChild(button);
        });
    } else {
        optionsEl.classList.add("hidden");
        textAnswerBoxEl.classList.remove("hidden");
        textInputEl.focus();
    }
}

function selectOption(selectedBtn, selectedAnswer, correctAnswer) {
    const allButtons = document.querySelectorAll(".option-btn");
    allButtons.forEach(btn => {
        btn.disabled = true;
        if (btn.textContent === correctAnswer) {
            btn.classList.add("correct");
        }
    });

    if (selectedAnswer === correctAnswer) {
        score++;
    } else {
        selectedBtn.classList.add("wrong");
    }

    nextBtn.classList.remove("hidden");
}

function handleTextSubmit() {
    const userAnswer = textInputEl.value;
    if (!userAnswer.trim()) {
        feedbackMsgEl.style.color = "#dc3545";
        feedbackMsgEl.textContent = "يرجى كتابة إجابة أولاً.";
        return;
    }

    const currentQ = questions[currentQuestionIndex];
    textInputEl.disabled = true;
    submitTextBtn.disabled = true;

    const matched = isFlexibleMatch(userAnswer, currentQ.acceptedAnswers);
    if (matched) {
        score++;
        feedbackMsgEl.style.color = "#28a745";
        feedbackMsgEl.textContent = `أحسنت! إجابة مقبولة وصحيحة (${currentQ.displayAnswer}).`;
    } else {
        feedbackMsgEl.style.color = "#dc3545";
        feedbackMsgEl.textContent = `الإجابة النموذجية: ${currentQ.displayAnswer}`;
    }

    nextBtn.classList.remove("hidden");
}

submitTextBtn.addEventListener("click", handleTextSubmit);

textInputEl.addEventListener("keydown", (event) => {
    if (event.key === "Enter" && !submitTextBtn.disabled) {
        handleTextSubmit();
    }
});

nextBtn.addEventListener("click", () => {
    currentQuestionIndex++;
    if (currentQuestionIndex < questions.length) {
        loadQuestion();
    } else {
        showResult();
    }
});

function showResult() {
    quizEl.classList.add("hidden");
    levelBadgeEl.classList.add("hidden");
    resultEl.classList.remove("hidden");
    scoreTextEl.textContent = `لقد حصلت على ${score} من أصل ${questions.length} إجابات صحيحة!`;
}

restartBtn.addEventListener("click", () => {
    currentQuestionIndex = 0;
    score = 0;
    levelBadgeEl.classList.remove("hidden");
    resultEl.classList.add("hidden");
    quizEl.classList.remove("hidden");
    loadQuestion();
});

loadQuestion();