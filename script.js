// Database of PYQs (Previous Year Questions)
const questionBank = {
    math: [
        {
            question: "If A and B are two sets such that n(A) = 3, n(B) = 6 and A ⊆ B, then the number of elements in A ∪ B is:",
            options: ["3", "6", "9", "18"],
            correct: 1,
            explanation: "Since A ⊆ B, all elements of A are in B. Therefore, A ∪ B = B. So, n(A ∪ B) = n(B) = 6."
        },
        {
            question: "The value of sin(π/3) cos(π/6) + cos(π/3) sin(π/6) is:",
            options: ["sin(π/2)", "cos(π/2)", "sin(π)", "cos(π)"],
            correct: 0,
            explanation: "Using sin(A+B) formula: sin(π/3+π/6) = sin(π/2) = 1"
        },
        {
            question: "The derivative of x³ with respect to x is:",
            options: ["3x²", "2x²", "3x", "x²"],
            correct: 0,
            explanation: "Using power rule: d/dx(x^n) = n*x^(n-1), so d/dx(x³) = 3x²"
        },
        {
            question: "If a line makes angles 90°, 135°, 45° with the x, y, z axes respectively, then its direction cosines are:",
            options: ["(0, -1/√2, 1/√2)", "(0, 1/√2, 1/√2)", "(1, 1/√2, 1/√2)", "(0, -1/√2, -1/√2)"],
            correct: 1,
            explanation: "Direction cosines are (cos90°, cos135°, cos45°) = (0, -1/√2, 1/√2)"
        },
        {
            question: "The probability of getting a prime number when a die is thrown is:",
            options: ["1/2", "1/3", "2/3", "1/6"],
            correct: 0,
            explanation: "Prime numbers on a die: 2, 3, 5. So probability = 3/6 = 1/2"
        },
        {
            question: "The equation of a circle with center (2, -3) and radius 5 is:",
            options: ["(x-2)² + (y+3)² = 25", "(x+2)² + (y-3)² = 25", "(x-2)² + (y-3)² = 25", "(x+2)² + (y+3)² = 25"],
            correct: 0,
            explanation: "Standard form: (x-h)² + (y-k)² = r² where (h,k) is center and r is radius"
        },
        {
            question: "The value of ∫(1 to 2) x dx is:",
            options: ["1.5", "2", "2.5", "3"],
            correct: 0,
            explanation: "∫x dx = x²/2. From 1 to 2: (4/2) - (1/2) = 2 - 0.5 = 1.5"
        },
        {
            question: "If A is a square matrix of order 3 and |A| = 5, then |adj A| is:",
            options: ["5", "25", "125", "625"],
            correct: 1,
            explanation: "For a square matrix of order n, |adj A| = |A|^(n-1). So |adj A| = 5² = 25"
        },
        {
            question: "The focus of parabola y² = 8x is:",
            options: ["(2,0)", "(0,2)", "(4,0)", "(0,4)"],
            correct: 0,
            explanation: "For y² = 4ax, focus is (a,0). Here 4a = 8, so a = 2. Focus = (2,0)"
        },
        {
            question: "The distance between points (1,2,3) and (4,5,6) is:",
            options: ["3√3", "3√2", "3", "√27"],
            correct: 0,
            explanation: "Distance = √[(4-1)² + (5-2)² + (6-3)²] = √[9+9+9] = √27 = 3√3"
        },
        {
            question: "If f(x) = x² - 4x + 5, then f'(1) is:",
            options: ["-2", "0", "2", "4"],
            correct: 0,
            explanation: "f'(x) = 2x - 4, so f'(1) = 2(1) - 4 = -2"
        },
        {
            question: "The value of tan(π/4) is:",
            options: ["0", "1", "√3", "1/√3"],
            correct: 1,
            explanation: "tan(π/4) = 1"
        },
        {
            question: "If A = {1,2,3} and B = {2,3,4}, then A ∩ B is:",
            options: ["{1,2}", "{2,3}", "{3,4}", "{1,4}"],
            correct: 1,
            explanation: "Intersection contains elements common to both sets: 2 and 3"
        },
        {
            question: "The conjugate of complex number 3 + 4i is:",
            options: ["3 - 4i", "-3 + 4i", "-3 - 4i", "4 + 3i"],
            correct: 0,
            explanation: "Conjugate of a+bi is a-bi"
        },
        {
            question: "The general solution of dy/dx = y is:",
            options: ["y = ce^x", "y = cx", "y = ce^{-x}", "y = c/x"],
            correct: 0,
            explanation: "dy/dx = y ⇒ dy/y = dx ⇒ ln|y| = x + c ⇒ y = ce^x"
        },
        {
            question: "The value of cos(π) is:",
            options: ["1", "0", "-1", "1/2"],
            correct: 2,
            explanation: "cos(π) = -1"
        },
        {
            question: "If a line has slope 2 and passes through (1,3), its equation is:",
            options: ["y = 2x + 1", "y = 2x - 1", "y = 2x + 3", "y = 2x - 3"],
            correct: 0,
            explanation: "y - y1 = m(x - x1) ⇒ y - 3 = 2(x - 1) ⇒ y = 2x + 1"
        },
        {
            question: "The value of lim(x→0) sin(x)/x is:",
            options: ["0", "1", "∞", "Does not exist"],
            correct: 1,
            explanation: "This is a standard limit result: lim(x→0) sin(x)/x = 1"
        },
        {
            question: "If vector a = i + 2j + 3k, then |a| is:",
            options: ["√6", "√14", "√12", "√10"],
            correct: 1,
            explanation: "|a| = √(1² + 2² + 3²) = √(1+4+9) = √14"
        },
        {
            question: "The sum of first 10 natural numbers is:",
            options: ["45", "50", "55", "60"],
            correct: 2,
            explanation: "Sum = n(n+1)/2 = 10×11/2 = 55"
        }
    ],
    
    physics: [
        {
            question: "The SI unit of electric current is:",
            options: ["Volt", "Ampere", "Ohm", "Watt"],
            correct: 1,
            explanation: "Ampere is the SI unit of electric current"
        },
        {
            question: "Which law states that every action has an equal and opposite reaction?",
            options: ["Newton's First Law", "Newton's Second Law", "Newton's Third Law", "Law of Gravitation"],
            correct: 2,
            explanation: "Newton's Third Law of Motion"
        },
        {
            question: "The unit of force in SI system is:",
            options: ["Joule", "Pascal", "Newton", "Watt"],
            correct: 2,
            explanation: "Newton is the SI unit of force"
        },
        {
            question: "The speed of light in vacuum is approximately:",
            options: ["3 × 10^8 m/s", "3 × 10^6 m/s", "3 × 10^5 m/s", "3 × 10^3 m/s"],
            correct: 0,
            explanation: "Speed of light in vacuum is 299,792,458 m/s ≈ 3 × 10^8 m/s"
        },
        {
            question: "Ohm's law states that:",
            options: ["V = IR", "I = VR", "R = VI", "P = VI"],
            correct: 0,
            explanation: "Ohm's Law: Voltage = Current × Resistance"
        },
        {
            question: "The process of converting AC to DC is called:",
            options: ["Amplification", "Rectification", "Modulation", "Oscillation"],
            correct: 1,
            explanation: "Rectification is the process of converting AC to DC"
        },
        {
            question: "The unit of resistance is:",
            options: ["Volt", "Ampere", "Ohm", "Farad"],
            correct: 2,
            explanation: "Ohm is the unit of electrical resistance"
        },
        {
            question: "Which of these is a vector quantity?",
            options: ["Mass", "Time", "Temperature", "Force"],
            correct: 3,
            explanation: "Force has both magnitude and direction, making it a vector quantity"
        },
        {
            question: "The lens used to correct myopia is:",
            options: ["Convex lens", "Concave lens", "Cylindrical lens", "Bifocal lens"],
            correct: 1,
            explanation: "Myopia (nearsightedness) is corrected using concave lenses"
        },
        {
            question: "The unit of frequency is:",
            options: ["Hertz", "Decibel", "Watt", "Newton"],
            correct: 0,
            explanation: "Hertz (Hz) is the unit of frequency"
        },
        {
            question: "Kirchhoff's current law is based on conservation of:",
            options: ["Energy", "Charge", "Momentum", "Mass"],
            correct: 1,
            explanation: "Kirchhoff's Current Law is based on conservation of charge"
        },
        {
            question: "The density of water is maximum at:",
            options: ["0°C", "4°C", "10°C", "100°C"],
            correct: 1,
            explanation: "Water has maximum density at 4°C"
        },
        {
            question: "The time period of a simple pendulum depends on:",
            options: ["Mass of bob", "Material of bob", "Length of pendulum", "All of these"],
            correct: 2,
            explanation: "Time period T = 2π√(L/g), depends only on length"
        },
        {
            question: "Which electromagnetic wave has the shortest wavelength?",
            options: ["Radio waves", "Microwaves", "X-rays", "Gamma rays"],
            correct: 3,
            explanation: "Gamma rays have the shortest wavelength in electromagnetic spectrum"
        },
        {
            question: "The force between two charged particles is given by:",
            options: ["Newton's Law", "Coulomb's Law", "Ohm's Law", "Faraday's Law"],
            correct: 1,
            explanation: "Coulomb's Law gives the force between two charges"
        },
        {
            question: "The principle behind nuclear reactor is:",
            options: ["Nuclear fission", "Nuclear fusion", "Chemical reaction", "Radioactive decay"],
            correct: 0,
            explanation: "Nuclear reactors work on the principle of controlled nuclear fission"
        },
        {
            question: "A convex mirror always produces:",
            options: ["Real and inverted image", "Real and erect image", "Virtual and inverted image", "Virtual and erect image"],
            correct: 3,
            explanation: "Convex mirrors always produce virtual, erect and diminished images"
        },
        {
            question: "The unit of power is:",
            options: ["Joule", "Watt", "Newton", "Pascal"],
            correct: 1,
            explanation: "Watt is the SI unit of power"
        },
        {
            question: "Sound waves are:",
            options: ["Transverse waves", "Longitudinal waves", "Electromagnetic waves", "None of these"],
            correct: 1,
            explanation: "Sound waves are longitudinal waves"
        },
        {
            question: "The critical angle for water-air interface is about:",
            options: ["42°", "48°", "90°", "30°"],
            correct: 1,
            explanation: "Critical angle for water-air interface is approximately 48.6°"
        }
    ],
    
    chemistry: [
        {
            question: "The atomic number of Carbon is:",
            options: ["6", "12", "14", "8"],
            correct: 0,
            explanation: "Carbon has atomic number 6"
        },
        {
            question: "Which gas is known as laughing gas?",
            options: ["Nitrous oxide", "Carbon dioxide", "Oxygen", "Nitrogen"],
            correct: 0,
            explanation: "Nitrous oxide (N₂O) is known as laughing gas"
        },
        {
            question: "The pH of pure water at 25°C is:",
            options: ["0", "7", "14", "1"],
            correct: 1,
            explanation: "Pure water is neutral with pH = 7 at 25°C"
        },
        {
            question: "Which element is liquid at room temperature?",
            options: ["Mercury", "Bromine", "Both A and B", "None"],
            correct: 2,
            explanation: "Both Mercury (metal) and Bromine (non-metal) are liquid at room temperature"
        },
        {
            question: "The chemical formula of baking soda is:",
            options: ["NaHCO₃", "Na₂CO₃", "NaOH", "NaCl"],
            correct: 0,
            explanation: "Baking soda is Sodium Bicarbonate (NaHCO₃)"
        },
        {
            question: "Which is the lightest gas?",
            options: ["Hydrogen", "Helium", "Oxygen", "Nitrogen"],
            correct: 0,
            explanation: "Hydrogen is the lightest gas with atomic mass 1"
        },
        {
            question: "The process of converting sugar to alcohol is called:",
            options: ["Fermentation", "Distillation", "Sublimation", "Evaporation"],
            correct: 0,
            explanation: "Fermentation converts sugar to alcohol"
        },
        {
            question: "Rusting of iron is an example of:",
            options: ["Reduction", "Oxidation", "Displacement", "Neutralization"],
            correct: 1,
            explanation: "Rusting is oxidation of iron"
        },
        {
            question: "The pH of acidic solution is:",
            options: ["Greater than 7", "Equal to 7", "Less than 7", "None"],
            correct: 2,
            explanation: "Acidic solutions have pH < 7"
        },
        {
            question: "The hardest natural substance is:",
            options: ["Gold", "Iron", "Diamond", "Platinum"],
            correct: 2,
            explanation: "Diamond is the hardest natural substance"
        },
        {
            question: "Which gas is used in fire extinguishers?",
            options: ["Carbon dioxide", "Oxygen", "Nitrogen", "Hydrogen"],
            correct: 0,
            explanation: "CO₂ is used in fire extinguishers as it doesn't support combustion"
        },
        {
            question: "The chemical name of table salt is:",
            options: ["Sodium chloride", "Sodium carbonate", "Calcium chloride", "Magnesium sulfate"],
            correct: 0,
            explanation: "Table salt is Sodium Chloride (NaCl)"
        },
        {
            question: "Number of periods in modern periodic table:",
            options: ["6", "7", "8", "9"],
            correct: 1,
            explanation: "There are 7 periods in the modern periodic table"
        },
        {
            question: "Which metal is extracted from bauxite ore?",
            options: ["Iron", "Copper", "Aluminum", "Silver"],
            correct: 2,
            explanation: "Aluminum is extracted from bauxite ore"
        },
        {
            question: "The most abundant gas in atmosphere is:",
            options: ["Oxygen", "Carbon dioxide", "Nitrogen", "Argon"],
            correct: 2,
            explanation: "Nitrogen constitutes about 78% of Earth's atmosphere"
        },
        {
            question: "Vinegar contains:",
            options: ["Acetic acid", "Citric acid", "Hydrochloric acid", "Sulfuric acid"],
            correct: 0,
            explanation: "Vinegar contains 5-8% acetic acid"
        },
        {
            question: "The atomic mass unit is based on:",
            options: ["Hydrogen-1", "Carbon-12", "Oxygen-16", "Nitrogen-14"],
            correct: 1,
            explanation: "1 amu = 1/12th mass of Carbon-12 atom"
        },
        {
            question: "Which is a noble gas?",
            options: ["Helium", "Hydrogen", "Oxygen", "Nitrogen"],
            correct: 0,
            explanation: "Helium is a noble gas (Group 18)"
        },
        {
            question: "The process of separating petroleum into components is:",
            options: ["Distillation", "Evaporation", "Filtration", "Crystallization"],
            correct: 0,
            explanation: "Fractional distillation separates petroleum components"
        },
        {
            question: "Soap is a:",
            options: ["Salt", "Acid", "Base", "Neutral"],
            correct: 0,
            explanation: "Soap is a salt of fatty acids"
        }
    ],
    
    biology: [
        {
            question: "The powerhouse of the cell is:",
            options: ["Nucleus", "Mitochondria", "Ribosome", "Golgi apparatus"],
            correct: 1,
            explanation: "Mitochondria are called the powerhouse as they produce ATP"
        },
        {
            question: "Photosynthesis occurs in:",
            options: ["Chloroplast", "Mitochondria", "Nucleus", "Ribosome"],
            correct: 0,
            explanation: "Photosynthesis occurs in chloroplasts containing chlorophyll"
        },
        {
            question: "The longest bone in human body is:",
            options: ["Femur", "Tibia", "Humerus", "Radius"],
            correct: 0,
            explanation: "Femur (thigh bone) is the longest bone"
        },
        {
            question: "Blood group O has:",
            options: ["A antigens", "B antigens", "Both A and B", "No antigens"],
            correct: 3,
            explanation: "Blood group O has no antigens on RBCs"
        },
        {
            question: "The process of cell division is called:",
            options: ["Mitosis", "Meiosis", "Both", "None"],
            correct: 2,
            explanation: "Cell division occurs through mitosis (somatic) and meiosis (gametes)"
        },
        {
            question: "The smallest bone in human body is:",
            options: ["Stapes", "Malleus", "Incus", "Femur"],
            correct: 0,
            explanation: "Stapes in the middle ear is the smallest bone"
        },
        {
            question: "Enzyme that digests proteins is:",
            options: ["Amylase", "Lipase", "Pepsin", "Trypsin"],
            correct: 2,
            explanation: "Pepsin digests proteins in stomach"
        },
        {
            question: "Normal human body temperature is:",
            options: ["37°C", "98.6°F", "Both A and B", "36°C"],
            correct: 2,
            explanation: "Normal body temperature is 37°C or 98.6°F"
        },
        {
            question: "The study of fossils is called:",
            options: ["Paleontology", "Archaeology", "Geology", "Anthropology"],
            correct: 0,
            explanation: "Paleontology is the study of fossils"
        },
        {
            question: "DNA is found in:",
            options: ["Nucleus", "Mitochondria", "Both", "Cytoplasm"],
            correct: 2,
            explanation: "DNA is found in nucleus and mitochondria"
        },
        {
            question: "The vitamin produced in skin by sunlight is:",
            options: ["Vitamin A", "Vitamin B", "Vitamin C", "Vitamin D"],
            correct: 3,
            explanation: "Vitamin D is synthesized in skin by sunlight"
        },
        {
            question: "The universal donor blood group is:",
            options: ["A", "B", "AB", "O"],
            correct: 3,
            explanation: "O negative is universal donor as it has no antigens"
        },
        {
            question: "The brain is protected by:",
            options: ["Skull", "Meninges", "Cerebrospinal fluid", "All of these"],
            correct: 3,
            explanation: "Brain is protected by skull, meninges and cerebrospinal fluid"
        },
        {
            question: "Male reproductive cells are called:",
            options: ["Sperm", "Ovum", "Zygote", "Embryo"],
            correct: 0,
            explanation: "Sperm are male reproductive cells"
        },
        {
            question: "The largest gland in human body is:",
            options: ["Liver", "Pancreas", "Thyroid", "Pituitary"],
            correct: 0,
            explanation: "Liver is the largest gland"
        },
        {
            question: "Number of chromosomes in humans:",
            options: ["23", "46", "48", "24"],
            correct: 1,
            explanation: "Humans have 46 chromosomes (23 pairs)"
        },
        {
            question: "Plants release oxygen during:",
            options: ["Photosynthesis", "Respiration", "Transpiration", "All"],
            correct: 0,
            explanation: "Oxygen is released during photosynthesis"
        },
        {
            question: "HIV virus attacks:",
            options: ["Red blood cells", "White blood cells", "Platelets", "Nerve cells"],
            correct: 1,
            explanation: "HIV attacks T-helper white blood cells"
        },
        {
            question: "The basic unit of life is:",
            options: ["Tissue", "Organ", "Cell", "Molecule"],
            correct: 2,
            explanation: "Cell is the basic structural and functional unit of life"
        },
        {
            question: "Plant hormone responsible for growth is:",
            options: ["Auxin", "Gibberellin", "Cytokinin", "All"],
            correct: 3,
            explanation: "All these hormones promote plant growth"
        }
    ],
    
    gta: [
        {
            question: "Who was the first Prime Minister of India?",
            options: ["Mahatma Gandhi", "Jawaharlal Nehru", "Indira Gandhi", "Rajendra Prasad"],
            correct: 1,
            explanation: "Jawaharlal Nehru was the first Prime Minister of India"
        },
        {
            question: "The capital of India is:",
            options: ["Mumbai", "Kolkata", "New Delhi", "Chennai"],
            correct: 2,
            explanation: "New Delhi is the capital of India"
        },
        {
            question: "How many states are there in India?",
            options: ["28", "29", "30", "31"],
            correct: 0,
            explanation: "India has 28 states and 8 union territories"
        },
        {
            question: "Which is the longest river in India?",
            options: ["Ganga", "Yamuna", "Brahmaputra", "Godavari"],
            correct: 0,
            explanation: "Ganga is the longest river in India (2525 km)"
        },
        {
            question: "The currency of India is:",
            options: ["Rupee", "Dollar", "Euro", "Yen"],
            correct: 0,
            explanation: "Indian Rupee is the currency of India"
        },
        {
            question: "Who wrote the Indian National Anthem?",
            options: ["Rabindranath Tagore", "Bankim Chandra Chatterjee", "Sarojini Naidu", "Mahatma Gandhi"],
            correct: 0,
            explanation: "Rabindranath Tagore wrote Jana Gana Mana"
        },
        {
            question: "The largest state in India by area is:",
            options: ["Maharashtra", "Madhya Pradesh", "Rajasthan", "Uttar Pradesh"],
            correct: 2,
            explanation: "Rajasthan is the largest state (342,239 sq km)"
        },
        {
            question: "Which is the national animal of India?",
            options: ["Lion", "Elephant", "Tiger", "Peacock"],
            correct: 2,
            explanation: "Royal Bengal Tiger is the national animal"
        },
        {
            question: "The Indian Parliament consists of:",
            options: ["Lok Sabha only", "Rajya Sabha only", "Both Lok Sabha and Rajya Sabha", "None"],
            correct: 2,
            explanation: "Parliament consists of Lok Sabha and Rajya Sabha"
        },
        {
            question: "Who is known as the Father of the Indian Constitution?",
            options: ["Mahatma Gandhi", "Jawaharlal Nehru", "B.R. Ambedkar", "Sardar Patel"],
            correct: 2,
            explanation: "Dr. B.R. Ambedkar was the chief architect of Indian Constitution"
        },
        {
            question: "The first woman Prime Minister of India was:",
            options: ["Sarojini Naidu", "Indira Gandhi", "Pratibha Patil", "Sonia Gandhi"],
            correct: 1,
            explanation: "Indira Gandhi was the first woman Prime Minister"
        },
        {
            question: "Which planet is known as the Red Planet?",
            options: ["Venus", "Mars", "Jupiter", "Saturn"],
            correct: 1,
            explanation: "Mars is called the Red Planet due to iron oxide on surface"
        },
        {
            question: "The largest ocean in the world is:",
            options: ["Atlantic Ocean", "Indian Ocean", "Pacific Ocean", "Arctic Ocean"],
            correct: 2,
            explanation: "Pacific Ocean is the largest and deepest ocean"
        },
        {
            question: "Who discovered gravity?",
            options: ["Albert Einstein", "Isaac Newton", "Galileo", "Archimedes"],
            correct: 1,
            explanation: "Sir Isaac Newton formulated the law of universal gravitation"
        },
        {
            question: "The hardest substance in human body is:",
            options: ["Bone", "Tooth enamel", "Nails", "Cartilage"],
            correct: 1,
            explanation: "Tooth enamel is the hardest substance in human body"
        },
        {
            question: "Which gas is most abundant in Earth's atmosphere?",
            options: ["Oxygen", "Carbon dioxide", "Nitrogen", "Argon"],
            correct: 2,
            explanation: "Nitrogen constitutes about 78% of atmosphere"
        },
        {
            question: "The chemical symbol for gold is:",
            options: ["Go", "Gd", "Au", "Ag"],
            correct: 2,
            explanation: "Au (Aurum) is the chemical symbol for gold"
        },
        {
            question: "How many colors are there in a rainbow?",
            options: ["5", "6", "7", "8"],
            correct: 2,
            explanation: "Rainbow has 7 colors: VIBGYOR"
        },
        {
            question: "Which organ pumps blood in human body?",
            options: ["Lungs", "Liver", "Heart", "Kidney"],
            correct: 2,
            explanation: "Heart pumps blood throughout the body"
        },
        {
            question: "The tallest mountain in the world is:",
            options: ["K2", "Kanchenjunga", "Mount Everest", "Makalu"],
            correct: 2,
            explanation: "Mount Everest (8848 m) is the highest mountain"
        }
    ]
};

// Application State
let appState = {
    selectedSubjects: [],
    currentTest: {
        questions: [],
        currentSubjectIndex: 0,
        currentQuestionIndex: 0,
        answers: [],
        markedForReview: [],
        startTime: null,
        timer: null,
        totalTime: 0
    },
    results: null
};

// DOM Elements
const screens = {
    testSelection: document.getElementById('testSelection'),
    testInterface: document.getElementById('testInterface'),
    resultsScreen: document.getElementById('resultsScreen'),
    solutionsScreen: document.getElementById('solutionsScreen')
};

const elements = {
    durationInfo: document.getElementById('durationInfo'),
    startTestBtn: document.getElementById('startTest'),
    currentSubject: document.getElementById('currentSubject'),
    currentQ: document.getElementById('currentQ'),
    timer: document.getElementById('timer'),
    questionText: document.getElementById('questionText'),
    optionsContainer: document.getElementById('optionsContainer'),
    questionPalette: document.getElementById('questionPalette'),
    prevBtn: document.getElementById('prevBtn'),
    nextBtn: document.getElementById('nextBtn'),
    markReviewBtn: document.getElementById('markReview'),
    clearResponseBtn: document.getElementById('clearResponse'),
    submitTestBtn: document.getElementById('submitTest'),
    totalScore: document.getElementById('totalScore'),
    totalMarks: document.getElementById('totalMarks'),
    percentage: document.getElementById('percentage'),
    subjectResults: document.getElementById('subjectResults'),
    answersTable: document.getElementById('answersTable'),
    viewSolutionsBtn: document.getElementById('viewSolutions'),
    downloadPDFBtn: document.getElementById('downloadPDF'),
    newTestBtn: document.getElementById('newTest'),
    backToResultsBtn: document.getElementById('backToResults'),
    solutionsContainer: document.getElementById('solutionsContainer')
};

// Initialize Application
function initApp() {
    setupEventListeners();
    loadSubjectSelection();
}

// Setup Event Listeners
function setupEventListeners() {
    // Subject selection
    document.querySelectorAll('.subject-card').forEach(card => {
        card.addEventListener('click', () => {
            const checkbox = card.querySelector('input[type="checkbox"]');
            checkbox.checked = !checkbox.checked;
            checkbox.dispatchEvent(new Event('change'));
        });
    });

    document.querySelectorAll('input[name="subjects"]').forEach(checkbox => {
        checkbox.addEventListener('change', updateSelectedSubjects);
    });

    // Start Test button
    elements.startTestBtn.addEventListener('click', startTest);

    // Navigation buttons
    elements.prevBtn.addEventListener('click', () => navigateQuestion(-1));
    elements.nextBtn.addEventListener('click', () => navigateQuestion(1));
    elements.markReviewBtn.addEventListener('click', toggleMarkForReview);
    elements.clearResponseBtn.addEventListener('click', clearResponse);
    elements.submitTestBtn.addEventListener('click', submitTest);

    // Results screen buttons
    elements.viewSolutionsBtn.addEventListener('click', showSolutions);
    elements.downloadPDFBtn.addEventListener('click', downloadPDF);
    elements.newTestBtn.addEventListener('click', startNewTest);
    elements.backToResultsBtn.addEventListener('click', () => showScreen('resultsScreen'));
}

// Update selected subjects
function updateSelectedSubjects() {
    appState.selectedSubjects = Array.from(document.querySelectorAll('input[name="subjects"]:checked'))
        .map(cb => cb.value);
    
    updateDurationInfo();
    
    // Update card visual state
    document.querySelectorAll('.subject-card').forEach(card => {
        const checkbox = card.querySelector('input[type="checkbox"]');
        card.classList.toggle('selected', checkbox.checked);
    });
}

// Update duration information
function updateDurationInfo() {
    const subjectCount = appState.selectedSubjects.length;
    const totalMinutes = subjectCount * 45;
    
    if (subjectCount === 0) {
        elements.durationInfo.textContent = 'Select subjects to see duration';
    } else {
        const hours = Math.floor(totalMinutes / 60);
        const minutes = totalMinutes % 60;
        elements.durationInfo.textContent = `${hours > 0 ? hours + 'h ' : ''}${minutes}m (${subjectCount} subject${subjectCount > 1 ? 's' : ''})`;
    }
    
    elements.startTestBtn.disabled = subjectCount === 0;
}

// Start the test
function startTest() {
    if (appState.selectedSubjects.length === 0) {
        alert('Please select at least one subject');
        return;
    }

    // Prepare test questions
    appState.currentTest.questions = [];
    appState.selectedSubjects.forEach(subject => {
        const subjectQuestions = [...questionBank[subject]];
        // Shuffle questions for this subject
        shuffleArray(subjectQuestions);
        // Take first 20 questions (or all if less than 20)
        const selectedQuestions = subjectQuestions.slice(0, Math.min(20, subjectQuestions.length));
        appState.currentTest.questions.push({
            subject: subject,
            questions: selectedQuestions
        });
    });

    // Initialize test state
    appState.currentTest.currentSubjectIndex = 0;
    appState.currentTest.currentQuestionIndex = 0;
    appState.currentTest.answers = [];
    appState.currentTest.markedForReview = [];
    appState.currentTest.startTime = new Date();
    appState.currentTest.totalTime = appState.selectedSubjects.length * 45 * 60; // in seconds

    // Initialize answers array
    appState.currentTest.questions.forEach((subjectData, subjectIndex) => {
        appState.currentTest.answers[subjectIndex] = new Array(subjectData.questions.length).fill(-1);
        appState.currentTest.markedForReview[subjectIndex] = new Array(subjectData.questions.length).fill(false);
    });

    // Start timer
    startTimer();

    // Load first question
    loadCurrentQuestion();
    
    // Show test interface
    showScreen('testInterface');
}

// Shuffle array function
function shuffleArray(array) {
    for (let i = array.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [array[i], array[j]] = [array[j], array[i]];
    }
    return array;
}

// Start timer
function startTimer() {
    if (appState.currentTest.timer) {
        clearInterval(appState.currentTest.timer);
    }

    let timeLeft = appState.currentTest.totalTime;
    updateTimerDisplay(timeLeft);

    appState.currentTest.timer = setInterval(() => {
        timeLeft--;
        updateTimerDisplay(timeLeft);

        if (timeLeft <= 0) {
            clearInterval(appState.currentTest.timer);
            submitTest();
        }
    }, 1000);
}

// Update timer display
function updateTimerDisplay(seconds) {
    const minutes = Math.floor(seconds / 60);
    const secs = seconds % 60;
    elements.timer.textContent = `${minutes.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
}

// Load current question
function loadCurrentQuestion() {
    const subjectIndex = appState.currentTest.currentSubjectIndex;
    const questionIndex = appState.currentTest.currentQuestionIndex;
    
    const subjectData = appState.currentTest.questions[subjectIndex];
    const question = subjectData.questions[questionIndex];
    
    // Update subject and question number
    const subjectName = getSubjectFullName(subjectData.subject);
    elements.currentSubject.textContent = subjectName;
    elements.currentQ.textContent = questionIndex + 1;
    
    // Update question text
    elements.questionText.textContent = `Q${questionIndex + 1}: ${question.question}`;
    
    // Clear and update options
    elements.optionsContainer.innerHTML = '';
    question.options.forEach((option, index) => {
        const optionDiv = document.createElement('div');
        optionDiv.className = 'option';
        if (appState.currentTest.answers[subjectIndex][questionIndex] === index) {
            optionDiv.classList.add('selected');
        }
        
        optionDiv.innerHTML = `
            <div class="option-label">${String.fromCharCode(65 + index)}</div>
            <div class="option-text">${option}</div>
        `;
        
        optionDiv.addEventListener('click', () => selectOption(index));
        elements.optionsContainer.appendChild(optionDiv);
    });
    
    // Update mark for review button
    const isMarked = appState.currentTest.markedForReview[subjectIndex][questionIndex];
    elements.markReviewBtn.textContent = isMarked ? 'Unmark Review' : 'Mark for Review';
    elements.markReviewBtn.classList.toggle('btn-warning', !isMarked);
    elements.markReviewBtn.classList.toggle('btn-secondary', isMarked);
    
    // Update question palette
    updateQuestionPalette();
    
    // Update navigation buttons
    elements.prevBtn.disabled = questionIndex === 0 && subjectIndex === 0;
}

// Select option
function selectOption(optionIndex) {
    const subjectIndex = appState.currentTest.currentSubjectIndex;
    const questionIndex = appState.currentTest.currentQuestionIndex;
    
    appState.currentTest.answers[subjectIndex][questionIndex] = optionIndex;
    
    // Update UI
    document.querySelectorAll('.option').forEach((option, index) => {
        option.classList.toggle('selected', index === optionIndex);
    });
    
    // Update palette
    updateQuestionPalette();
}

// Toggle mark for review
function toggleMarkForReview() {
    const subjectIndex = appState.currentTest.currentSubjectIndex;
    const questionIndex = appState.currentTest.currentQuestionIndex;
    
    const isMarked = appState.currentTest.markedForReview[subjectIndex][questionIndex];
    appState.currentTest.markedForReview[subjectIndex][questionIndex] = !isMarked;
    
    elements.markReviewBtn.textContent = !isMarked ? 'Unmark Review' : 'Mark for Review';
    elements.markReviewBtn.classList.toggle('btn-warning', isMarked);
    elements.markReviewBtn.classList.toggle('btn-secondary', !isMarked);
    
    // Update palette
    updateQuestionPalette();
}

// Clear response
function clearResponse() {
    const subjectIndex = appState.currentTest.currentSubjectIndex;
    const questionIndex = appState.currentTest.currentQuestionIndex;
    
    appState.currentTest.answers[subjectIndex][questionIndex] = -1;
    
    // Update UI
    document.querySelectorAll('.option').forEach(option => {
        option.classList.remove('selected');
    });
    
    // Update palette
    updateQuestionPalette();
}

// Navigate between questions
function navigateQuestion(direction) {
    const subjectIndex = appState.currentTest.currentSubjectIndex;
    const questionIndex = appState.currentTest.currentQuestionIndex;
    const subjectData = appState.currentTest.questions[subjectIndex];
    
    let newSubjectIndex = subjectIndex;
    let newQuestionIndex = questionIndex + direction;
    
    if (newQuestionIndex < 0) {
        // Go to previous subject
        if (subjectIndex > 0) {
            newSubjectIndex = subjectIndex - 1;
            newQuestionIndex = appState.currentTest.questions[newSubjectIndex].questions.length - 1;
        } else {
            newQuestionIndex = 0; // Already at first question
        }
    } else if (newQuestionIndex >= subjectData.questions.length) {
        // Go to next subject
        if (subjectIndex < appState.currentTest.questions.length - 1) {
            newSubjectIndex = subjectIndex + 1;
            newQuestionIndex = 0;
        } else {
            newQuestionIndex = subjectData.questions.length - 1; // Already at last question
        }
    }
    
    appState.currentTest.currentSubjectIndex = newSubjectIndex;
    appState.currentTest.currentQuestionIndex = newQuestionIndex;
    
    loadCurrentQuestion();
}

// Update question palette
function updateQuestionPalette() {
    elements.questionPalette.innerHTML = '';
    
    appState.currentTest.questions.forEach((subjectData, subjectIndex) => {
        subjectData.questions.forEach((_, questionIndex) => {
            const btn = document.createElement('button');
            btn.className = 'palette-btn';
            btn.textContent = questionIndex + 1;
            
            if (subjectIndex === appState.currentTest.currentSubjectIndex && 
                questionIndex === appState.currentTest.currentQuestionIndex) {
                btn.classList.add('current');
            }
            
            if (appState.currentTest.answers[subjectIndex][questionIndex] !== -1) {
                btn.classList.add('answered');
            }
            
            if (appState.currentTest.markedForReview[subjectIndex][questionIndex]) {
                btn.classList.add('marked');
            }
            
            btn.addEventListener('click', () => {
                appState.currentTest.currentSubjectIndex = subjectIndex;
                appState.currentTest.currentQuestionIndex = questionIndex;
                loadCurrentQuestion();
            });
            
            elements.questionPalette.appendChild(btn);
        });
    });
}

// Submit test
function submitTest() {
    if (appState.currentTest.timer) {
        clearInterval(appState.currentTest.timer);
    }
    
    calculateResults();
    showResults();
}

// Calculate results
function calculateResults() {
    let totalScore = 0;
    let totalQuestions = 0;
    let subjectWiseResults = [];
    
    appState.currentTest.questions.forEach((subjectData, subjectIndex) => {
        let subjectScore = 0;
        let subjectQuestions = subjectData.questions.length;
        totalQuestions += subjectQuestions;
        
        subjectData.questions.forEach((question, questionIndex) => {
            const userAnswer = appState.currentTest.answers[subjectIndex][questionIndex];
            if (userAnswer !== -1 && userAnswer === question.correct) {
                subjectScore++;
                totalScore++;
            }
        });
        
        subjectWiseResults.push({
            subject: subjectData.subject,
            subjectName: getSubjectFullName(subjectData.subject),
            score: subjectScore,
            total: subjectQuestions,
            percentage: (subjectScore / subjectQuestions * 100).toFixed(1)
        });
    });
    
    appState.results = {
        totalScore: totalScore,
        totalQuestions: totalQuestions,
        percentage: (totalScore / totalQuestions * 100).toFixed(1),
        subjectWise: subjectWiseResults,
        answers: appState.currentTest.answers,
        questions: appState.currentTest.questions
    };
}

// Show results
function showResults() {
    // Update total score
    elements.totalScore.textContent = appState.results.totalScore;
    elements.totalMarks.textContent = appState.results.totalQuestions;
    elements.percentage.textContent = `${appState.results.percentage}%`;
    
    // Update subject-wise results
    elements.subjectResults.innerHTML = '';
    appState.results.subjectWise.forEach(result => {
        const card = document.createElement('div');
        card.className = 'subject-result-card';
        card.innerHTML = `
            <h4>${result.subjectName}</h4>
            <div class="subject-score">${result.score}/${result.total}</div>
            <p>${result.percentage}%</p>
        `;
        elements.subjectResults.appendChild(card);
    });
    
    // Update answers table
    elements.answersTable.innerHTML = '';
    
    // Add table header
    const header = document.createElement('div');
    header.className = 'table-header';
    header.innerHTML = `
        <span>Q.No</span>
        <span>Subject</span>
        <span>Your Answer</span>
        <span>Correct Answer</span>
        <span>Status</span>
    `;
    elements.answersTable.appendChild(header);
    
    // Add question rows
    let globalQNo = 1;
    appState.results.questions.forEach((subjectData, subjectIndex) => {
        subjectData.questions.forEach((question, questionIndex) => {
            const row = document.createElement('div');
            row.className = 'table-row';
            
            const userAnswer = appState.results.answers[subjectIndex][questionIndex];
            const isCorrect = userAnswer === question.correct;
            
            row.innerHTML = `
                <span>${globalQNo}</span>
                <span>${getSubjectFullName(subjectData.subject)}</span>
                <span>${userAnswer !== -1 ? String.fromCharCode(65 + userAnswer) : 'Not Attempted'}</span>
                <span>${String.fromCharCode(65 + question.correct)}</span>
                <span class="${isCorrect ? 'correct' : 'incorrect'}">
                    ${isCorrect ? 'Correct' : 'Incorrect'}
                </span>
            `;
            elements.answersTable.appendChild(row);
            globalQNo++;
        });
    });
    
    showScreen('resultsScreen');
}

// Show solutions
function showSolutions() {
    elements.solutionsContainer.innerHTML = '';
    
    let globalQNo = 1;
    appState.results.questions.forEach((subjectData, subjectIndex) => {
        subjectData.questions.forEach((question, questionIndex) => {
            const solutionCard = document.createElement('div');
            solutionCard.className = 'solution-card';
            
            const userAnswer = appState.results.answers[subjectIndex][questionIndex];
            const isCorrect = userAnswer === question.correct;
            
            solutionCard.innerHTML = `
                <div class="solution-question">
                    <strong>Q${globalQNo}:</strong> ${question.question}
                </div>
                <div class="solution-answer">
                    <div><strong>Your Answer:</strong> ${userAnswer !== -1 ? String.fromCharCode(65 + userAnswer) + '. ' + question.options[userAnswer] : 'Not Attempted'}</div>
                    <div class="correct-answer"><strong>Correct Answer:</strong> ${String.fromCharCode(65 + question.correct)}. ${question.options[question.correct]}</div>
                    <div><strong>Status:</strong> <span class="${isCorrect ? 'correct' : 'incorrect'}">${isCorrect ? 'Correct' : 'Incorrect'}</span></div>
                </div>
                <div class="explanation">
                    <strong>Explanation:</strong> ${question.explanation}
                </div>
            `;
            
            elements.solutionsContainer.appendChild(solutionCard);
            globalQNo++;
        });
    });
    
    showScreen('solutionsScreen');
}

// Download PDF
async function downloadPDF() {
    const { jsPDF } = window.jspdf;
    const doc = new jsPDF();
    
    // Add title
    doc.setFontSize(20);
    doc.text('CUET Mock Test Results', 105, 20, { align: 'center' });
    
    // Add date
    doc.setFontSize(12);
    doc.text(`Test Date: ${new Date().toLocaleDateString()}`, 105, 30, { align: 'center' });
    
    // Add overall score
    doc.setFontSize(16);
    doc.text(`Overall Score: ${appState.results.totalScore}/${appState.results.totalQuestions} (${appState.results.percentage}%)`, 105, 45, { align: 'center' });
    
    // Add subject-wise scores
    let yPos = 60;
    doc.setFontSize(14);
    doc.text('Subject-wise Performance:', 20, yPos);
    yPos += 10;
    
    appState.results.subjectWise.forEach(result => {
        doc.setFontSize(12);
        doc.text(`${result.subjectName}: ${result.score}/${result.total} (${result.percentage}%)`, 30, yPos);
        yPos += 10;
    });
    
    // Add detailed analysis
    yPos += 10;
    doc.setFontSize(14);
    doc.text('Question-wise Analysis:', 20, yPos);
    yPos += 10;
    
    doc.setFontSize(10);
    let globalQNo = 1;
    appState.results.questions.forEach((subjectData, subjectIndex) => {
        subjectData.questions.forEach((question, questionIndex) => {
            const userAnswer = appState.results.answers[subjectIndex][questionIndex];
            const isCorrect = userAnswer === question.correct;
            
            let text = `Q${globalQNo}: ${getSubjectFullName(subjectData.subject).substring(0, 3)} - `;
            text += `Your: ${userAnswer !== -1 ? String.fromCharCode(65 + userAnswer) : 'NA'} | `;
            text += `Correct: ${String.fromCharCode(65 + question.correct)} | `;
            text += `Status: ${isCorrect ? '✓' : '✗'}`;
            
            if (yPos > 280) {
                doc.addPage();
                yPos = 20;
            }
            
            doc.text(text, 25, yPos);
            yPos += 7;
            globalQNo++;
        });
    });
    
    // Save PDF
    doc.save(`CUET_Mock_Results_${new Date().toISOString().slice(0, 10)}.pdf`);
}

// Start new test
function startNewTest() {
    // Reset state
    appState = {
        selectedSubjects: [],
        currentTest: {
            questions: [],
            currentSubjectIndex: 0,
            currentQuestionIndex: 0,
            answers: [],
            markedForReview: [],
            startTime: null,
            timer: null,
            totalTime: 0
        },
        results: null
    };
    
    // Reset checkboxes
    document.querySelectorAll('input[name="subjects"]').forEach(checkbox => {
        checkbox.checked = false;
    });
    
    // Update UI
    updateSelectedSubjects();
    showScreen('testSelection');
}

// Show specific screen
function showScreen(screenName) {
    Object.values(screens).forEach(screen => {
        screen.classList.remove('active');
    });
    screens[screenName].classList.add('active');
}

// Get full subject name
function getSubjectFullName(subjectCode) {
    const names = {
        'math': 'Mathematics',
        'physics': 'Physics',
        'chemistry': 'Chemistry',
        'biology': 'Biology',
        'gta': 'General Test'
    };
    return names[subjectCode] || subjectCode;
}

// Load subject selection
function loadSubjectSelection() {
    // Set up initial state
    updateSelectedSubjects();
}

// Initialize the app when DOM is loaded
document.addEventListener('DOMContentLoaded', initApp);