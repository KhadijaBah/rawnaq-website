// Arabic Calligraphy Learning Website - Main JavaScript

// Global variables
let currentScript = '';
let currentStage = 1;
let userProgress = {
    lettersCompleted: 0,
    wordsCompleted: 0,
    sentencesCompleted: 0,
    totalScore: 0,
    achievements: []
};

// Arabic letters for each script
const scriptLetters = {
    kufic: ['ا', 'ب', 'ت', 'ث', 'ج', 'ح', 'خ', 'د', 'ذ', 'ر', 'ز', 'س', 'ش', 'ص', 'ض', 'ط', 'ظ', 'ع', 'غ', 'ف', 'ق', 'ك', 'ل', 'م', 'ن', 'ه', 'و', 'ي'],
    thuluth: ['ا', 'ب', 'ت', 'ث', 'ج', 'ح', 'خ', 'د', 'ذ', 'ر', 'ز', 'س', 'ش', 'ص', 'ض', 'ط', 'ظ', 'ع', 'غ', 'ف', 'ق', 'ك', 'ل', 'م', 'ن', 'ه', 'و', 'ي'],
    naskh: ['ا', 'ب', 'ت', 'ث', 'ج', 'ح', 'خ', 'د', 'ذ', 'ر', 'ز', 'س', 'ش', 'ص', 'ض', 'ط', 'ظ', 'ع', 'غ', 'ف', 'ق', 'ك', 'ل', 'م', 'ن', 'ه', 'و', 'ي'],
    ruqah: ['ا', 'ب', 'ت', 'ث', 'ج', 'ح', 'خ', 'د', 'ذ', 'ر', 'ز', 'س', 'ش', 'ص', 'ض', 'ط', 'ظ', 'ع', 'غ', 'ف', 'ق', 'ك', 'ل', 'م', 'ن', 'ه', 'و', 'ي'],
    diwani: ['ا', 'ب', 'ت', 'ث', 'ج', 'ح', 'خ', 'د', 'ذ', 'ر', 'ز', 'س', 'ش', 'ص', 'ض', 'ط', 'ظ', 'ع', 'غ', 'ف', 'ق', 'ك', 'ل', 'م', 'ن', 'ه', 'و', 'ي'],
    persian: ['ا', 'ب', 'ت', 'ث', 'ج', 'ح', 'خ', 'د', 'ذ', 'ر', 'ز', 'س', 'ش', 'ص', 'ض', 'ط', 'ظ', 'ع', 'غ', 'ف', 'ق', 'ك', 'ل', 'م', 'ن', 'ه', 'و', 'ي']
};

// Practice words for each script
const practiceWords = {
    kufic: ['بيت', 'قلم', 'مدرسة', 'كتاب', 'باب', 'نور'],
    thuluth: ['جمال', 'حكمة', 'علم', 'نور', 'سلام', 'حب'],
    naskh: ['قراءة', 'كتابة', 'تعلم', 'نظام', 'عمل', 'وقت'],
    ruqah: ['يوم', 'عمل', 'بيت', 'مدرسة', 'طريق', 'صديق'],
    diwani: ['سلطان', 'امر', 'ملك', 'دولة', 'عهد', 'حكم'],
    persian: ['گل', 'ماه', 'عشق', 'دل', 'سخن', 'روح']
};

// Practice sentences
const practiceSentences = [
    'الخط العربي هو جمال اللغة',
    'تعلم الخط يتطلب الصبر والمثابرة',
    'الخطاط هو فنان يصنع الجمال',
    'في كل حرف قصة وتاريخ عريق',
    'الخط العربي تراثنا العريق'
];

// Brush settings
let currentBrush = {
    type: 'qalam',
    size: 5,
    color: '#1e3a8a',
    opacity: 1.0
};

// Canvas and drawing variables
let canvas, ctx;
let isDrawing = false;
let lastX = 0;
let lastY = 0;

// Initialize the application
document.addEventListener('DOMContentLoaded', function() {
    initializeApp();
    loadUserProgress();
    setupEventListeners();
    initializeAnimations();
});

function initializeApp() {
    // Initialize canvas if on training page
    if (document.getElementById('drawingCanvas')) {
        setupCanvas();
    }
    
    // Initialize any page-specific functionality
    const currentPage = window.location.pathname.split('/').pop();
    switch(currentPage) {
        case 'scripts.html':
            initializeScriptSelection();
            break;
        case 'letter-training.html':
            initializeLetterTraining();
            break;
        case 'word-practice.html':
            initializeWordPractice();
            break;
        case 'sentence-evaluation.html':
            initializeSentenceEvaluation();
            break;
        case 'gallery.html':
            initializeGallery();
            break;
        case 'account.html':
            initializeAccount();
            break;
    }
}

function setupCanvas() {
    canvas = document.getElementById('drawingCanvas');
    if (canvas) {
        ctx = canvas.getContext('2d');
        canvas.width = canvas.offsetWidth;
        canvas.height = canvas.offsetHeight;
        
        // Set canvas styles
        ctx.lineCap = 'round';
        ctx.lineJoin = 'round';
        
        // Add canvas event listeners
        canvas.addEventListener('mousedown', startDrawing);
        canvas.addEventListener('mousemove', draw);
        canvas.addEventListener('mouseup', stopDrawing);
        canvas.addEventListener('mouseout', stopDrawing);
        
        // Touch events for mobile
        canvas.addEventListener('touchstart', handleTouch);
        canvas.addEventListener('touchmove', handleTouch);
        canvas.addEventListener('touchend', stopDrawing);
    }
}

function startDrawing(e) {
    isDrawing = true;
    const rect = canvas.getBoundingClientRect();
    lastX = e.clientX - rect.left;
    lastY = e.clientY - rect.top;
}

function draw(e) {
    if (!isDrawing) return;
    
    const rect = canvas.getBoundingClientRect();
    const currentX = e.clientX - rect.left;
    const currentY = e.clientY - rect.top;
    
    ctx.strokeStyle = currentBrush.color;
    ctx.lineWidth = currentBrush.size;
    ctx.globalAlpha = currentBrush.opacity;
    
    ctx.beginPath();
    ctx.moveTo(lastX, lastY);
    ctx.lineTo(currentX, currentY);
    ctx.stroke();
    
    lastX = currentX;
    lastY = currentY;
}

function stopDrawing() {
    isDrawing = false;
}

function handleTouch(e) {
    e.preventDefault();
    const touch = e.touches[0];
    const mouseEvent = new MouseEvent(e.type === 'touchstart' ? 'mousedown' : 
                                     e.type === 'touchmove' ? 'mousemove' : 'mouseup', {
        clientX: touch.clientX,
        clientY: touch.clientY
    });
    canvas.dispatchEvent(mouseEvent);
}

function clearCanvas() {
    if (ctx) {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
    }
}

function setupEventListeners() {
    // Navigation menu toggle
    const menuToggle = document.getElementById('menuToggle');
    const mobileMenu = document.getElementById('mobileMenu');
    
    if (menuToggle && mobileMenu) {
        menuToggle.addEventListener('click', () => {
            mobileMenu.classList.toggle('hidden');
        });
    }
    
    // Brush controls
    const brushSize = document.getElementById('brushSize');
    const brushColor = document.getElementById('brushColor');
    const brushType = document.getElementById('brushType');
    
    if (brushSize) {
        brushSize.addEventListener('input', (e) => {
            currentBrush.size = e.target.value;
        });
    }
    
    if (brushColor) {
        brushColor.addEventListener('change', (e) => {
            currentBrush.color = e.target.value;
        });
    }
    
    if (brushType) {
        brushType.addEventListener('change', (e) => {
            currentBrush.type = e.target.value;
            updateBrushSettings();
        });
    }
}

function updateBrushSettings() {
    // Update brush appearance based on type
    switch(currentBrush.type) {
        case 'qalam':
            currentBrush.size = Math.max(3, currentBrush.size);
            break;
        case 'flat':
            currentBrush.size = Math.max(5, currentBrush.size);
            break;
        case 'pointed':
            currentBrush.size = Math.max(2, currentBrush.size);
            break;
    }
}

function initializeAnimations() {
    // Animate hero text on homepage
    const heroTitle = document.getElementById('heroTitle');
    if (heroTitle) {
        anime({
            targets: heroTitle,
            opacity: [0, 1],
            translateY: [50, 0],
            duration: 1000,
            easing: 'easeOutQuad'
        });
    }
    
    // Animate script cards
    const scriptCards = document.querySelectorAll('.script-card');
    if (scriptCards.length > 0) {
        anime({
            targets: scriptCards,
            opacity: [0, 1],
            translateY: [30, 0],
            duration: 800,
            delay: anime.stagger(100),
            easing: 'easeOutQuad'
        });
    }
}

function initializeScriptSelection() {
    const scriptCards = document.querySelectorAll('.script-card');
    scriptCards.forEach(card => {
        card.addEventListener('click', () => {
            const scriptType = card.dataset.script;
            selectScript(scriptType);
        });
    });
}

function selectScript(scriptType) {
    currentScript = scriptType;
    localStorage.setItem('selectedScript', scriptType);
    
    // Show selection feedback
    showNotification(`تم اختيار الخط ${getScriptName(scriptType)}`, 'success');
    
    // Navigate to letter training after a short delay
    setTimeout(() => {
        window.location.href = 'letter-training.html';
    }, 1500);
}

function getScriptName(scriptType) {
    const names = {
        kufic: 'الكوفي',
        thuluth: 'الثلث',
        naskh: 'النسخ',
        ruqah: 'الرقعة',
        diwani: 'الديواني',
        persian: 'الفارسي'
    };
    return names[scriptType] || scriptType;
}

function initializeLetterTraining() {
    currentScript = localStorage.getItem('selectedScript') || 'naskh';
    displayCurrentLetter();
    
    // Setup letter training controls
    const nextLetterBtn = document.getElementById('nextLetter');
    const retryLetterBtn = document.getElementById('retryLetter');
    
    if (nextLetterBtn) {
        nextLetterBtn.addEventListener('click', nextLetter);
    }
    
    if (retryLetterBtn) {
        retryLetterBtn.addEventListener('click', retryLetter);
    }
}

function displayCurrentLetter() {
    const letterDisplay = document.getElementById('currentLetter');
    const targetLetter = document.getElementById('targetLetter');
    
    if (letterDisplay && targetLetter) {
        const letters = scriptLetters[currentScript];
        const currentLetterIndex = parseInt(localStorage.getItem('currentLetterIndex') || '0');
        const letter = letters[currentLetterIndex];
        
        letterDisplay.textContent = letter;
        targetLetter.textContent = letter;
        
        // Apply script-specific styling
        applyScriptStyling(letterDisplay, currentScript);
        applyScriptStyling(targetLetter, currentScript);
    }
}

function applyScriptStyling(element, script) {
    element.className = `script-${script} text-6xl font-bold text-navy-800`;
}

function nextLetter() {
    const letters = scriptLetters[currentScript];
    let currentLetterIndex = parseInt(localStorage.getItem('currentLetterIndex') || '0');
    
    // Analyze current drawing
    const accuracy = analyzeDrawing();
    
    if (accuracy > 70) {
        currentLetterIndex = (currentLetterIndex + 1) % letters.length;
        localStorage.setItem('currentLetterIndex', currentLetterIndex);
        
        userProgress.lettersCompleted++;
        userProgress.totalScore += accuracy;
        saveUserProgress();
        
        clearCanvas();
        displayCurrentLetter();
        showFeedback(`ممتاز! دقة الرسم: ${accuracy}%`, 'success');
        
        // Check if completed all letters
        if (currentLetterIndex === 0) {
            showCompletionMessage();
        }
    } else {
        showFeedback(`حاول مرة أخرى. دقة الرسم: ${accuracy}%`, 'error');
    }
}

function retryLetter() {
    clearCanvas();
    showFeedback('حاول مرة أخرى', 'info');
}

function analyzeDrawing() {
    // Simple accuracy simulation - in a real app, this would use AI analysis
    return Math.floor(Math.random() * 30) + 70; // 70-100% accuracy
}

function showFeedback(message, type) {
    const feedback = document.getElementById('feedback');
    if (feedback) {
        feedback.textContent = message;
        feedback.className = `feedback ${type} show`;
        
        setTimeout(() => {
            feedback.classList.remove('show');
        }, 3000);
    }
}

function showCompletionMessage() {
    const modal = document.getElementById('completionModal');
    if (modal) {
        modal.classList.remove('hidden');
        
        const continueBtn = document.getElementById('continueToWords');
        if (continueBtn) {
            continueBtn.addEventListener('click', () => {
                window.location.href = 'word-practice.html';
            });
        }
    }
}

function initializeWordPractice() {
    currentScript = localStorage.getItem('selectedScript') || 'naskh';
    displayCurrentWord();
    
    const nextWordBtn = document.getElementById('nextWord');
    const retryWordBtn = document.getElementById('retryWord');
    
    if (nextWordBtn) {
        nextWordBtn.addEventListener('click', nextWord);
    }
    
    if (retryWordBtn) {
        retryWordBtn.addEventListener('click', retryWord);
    }
}

function displayCurrentWord() {
    const wordDisplay = document.getElementById('currentWord');
    const targetWord = document.getElementById('targetWord');
    
    if (wordDisplay && targetWord) {
        const words = practiceWords[currentScript];
        const currentWordIndex = parseInt(localStorage.getItem('currentWordIndex') || '0');
        const word = words[currentWordIndex];
        
        wordDisplay.textContent = word;
        targetWord.textContent = word;
        
        applyScriptStyling(wordDisplay, currentScript);
        applyScriptStyling(targetWord, currentScript);
    }
}

function nextWord() {
    const words = practiceWords[currentScript];
    let currentWordIndex = parseInt(localStorage.getItem('currentWordIndex') || '0');
    
    const accuracy = analyzeDrawing();
    
    if (accuracy > 75) {
        currentWordIndex = (currentWordIndex + 1) % words.length;
        localStorage.setItem('currentWordIndex', currentWordIndex);
        
        userProgress.wordsCompleted++;
        userProgress.totalScore += accuracy;
        saveUserProgress();
        
        clearCanvas();
        displayCurrentWord();
        showFeedback(`جميل! دقة الكتابة: ${accuracy}%`, 'success');
        
        if (currentWordIndex === 0) {
            showWordCompletionMessage();
        }
    } else {
        showFeedback(`حاول مرة أخرى. دقة الكتابة: ${accuracy}%`, 'error');
    }
}

function retryWord() {
    clearCanvas();
    showFeedback('حاول مرة أخرى', 'info');
}

function showWordCompletionMessage() {
    const modal = document.getElementById('wordCompletionModal');
    if (modal) {
        modal.classList.remove('hidden');
        
        const continueBtn = document.getElementById('continueToSentences');
        if (continueBtn) {
            continueBtn.addEventListener('click', () => {
                window.location.href = 'sentence-evaluation.html';
            });
        }
    }
}

function initializeSentenceEvaluation() {
    currentScript = localStorage.getItem('selectedScript') || 'naskh';
    displayCurrentSentence();
    
    const evaluateBtn = document.getElementById('evaluateSentence');
    const nextSentenceBtn = document.getElementById('nextSentence');
    
    if (evaluateBtn) {
        evaluateBtn.addEventListener('click', evaluateSentence);
    }
    
    if (nextSentenceBtn) {
        nextSentenceBtn.addEventListener('click', nextSentence);
    }
}

function displayCurrentSentence() {
    const sentenceDisplay = document.getElementById('currentSentence');
    const targetSentence = document.getElementById('targetSentence');
    
    if (sentenceDisplay && targetSentence) {
        const sentenceIndex = parseInt(localStorage.getItem('currentSentenceIndex') || '0');
        const sentence = practiceSentences[sentenceIndex];
        
        sentenceDisplay.textContent = sentence;
        targetSentence.textContent = sentence;
        
        applyScriptStyling(sentenceDisplay, currentScript);
        applyScriptStyling(targetSentence, currentScript);
    }
}

function evaluateSentence() {
    const accuracy = analyzeDrawing();
    
    // Display evaluation results
    const resultsDiv = document.getElementById('evaluationResults');
    if (resultsDiv) {
        resultsDiv.innerHTML = `
            <div class="bg-white p-6 rounded-lg shadow-lg">
                <h3 class="text-xl font-bold mb-4 text-navy-800">نتائج التقييم</h3>
                <div class="space-y-3">
                    <div class="flex justify-between">
                        <span>نسبة التطابق:</span>
                        <span class="font-bold text-green-600">${accuracy}%</span>
                    </div>
                    <div class="w-full bg-gray-200 rounded-full h-3">
                        <div class="bg-green-600 h-3 rounded-full" style="width: ${accuracy}%"></div>
                    </div>
                    <div class="text-sm text-gray-600">
                        ${getEvaluationFeedback(accuracy)}
                    </div>
                </div>
            </div>
        `;
        resultsDiv.classList.remove('hidden');
    }
    
    userProgress.sentencesCompleted++;
    userProgress.totalScore += accuracy;
    saveUserProgress();
}

function getEvaluationFeedback(accuracy) {
    if (accuracy >= 90) {
        return 'ممتاز! خطك جميل ومتميز';
    } else if (accuracy >= 80) {
        return 'جيد جدا! هناك تحسن ملحوظ';
    } else if (accuracy >= 70) {
        return 'جيد! استمر في التمرين';
    } else {
        return 'حاول مرة أخرى وركز على التفاصيل';
    }
}

function nextSentence() {
    let currentSentenceIndex = parseInt(localStorage.getItem('currentSentenceIndex') || '0');
    currentSentenceIndex = (currentSentenceIndex + 1) % practiceSentences.length;
    localStorage.setItem('currentSentenceIndex', currentSentenceIndex);
    
    clearCanvas();
    displayCurrentSentence();
    
    const resultsDiv = document.getElementById('evaluationResults');
    if (resultsDiv) {
        resultsDiv.classList.add('hidden');
    }
}

function initializeGallery() {
    // Load and display user artworks
    loadGalleryItems();
    
    // Setup filter and sort functionality
    const filterSelect = document.getElementById('galleryFilter');
    const sortSelect = document.getElementById('gallerySort');
    
    if (filterSelect) {
        filterSelect.addEventListener('change', filterGallery);
    }
    
    if (sortSelect) {
        sortSelect.addEventListener('change', sortGallery);
    }
}

function loadGalleryItems() {
    const gallery = document.getElementById('galleryGrid');
    if (!gallery) return;
    
    // Sample gallery items - in real app, this would load from server
    const sampleItems = [
        { id: 1, script: 'thuluth', title: 'بسم الله', author: 'أحمد', likes: 15, image: 'sample1.jpg' },
        { id: 2, script: 'naskh', title: 'القرآن', author: 'فاطمة', likes: 23, image: 'sample2.jpg' },
        { id: 3, script: 'diwani', title: 'السلام', author: 'محمد', likes: 18, image: 'sample3.jpg' }
    ];
    
    gallery.innerHTML = sampleItems.map(item => `
        <div class="bg-white rounded-lg shadow-lg overflow-hidden">
            <div class="h-48 bg-gray-200 flex items-center justify-center">
                <span class="text-gray-500">صورة العمل</span>
            </div>
            <div class="p-4">
                <h3 class="font-bold text-lg mb-2">${item.title}</h3>
                <p class="text-gray-600 mb-2">خط: ${getScriptName(item.script)}</p>
                <p class="text-gray-600 mb-3">بواسطة: ${item.author}</p>
                <div class="flex justify-between items-center">
                    <button class="like-btn flex items-center text-red-500" data-id="${item.id}">
                        <span class="mr-1">❤️</span>
                        <span>${item.likes}</span>
                    </button>
                    <button class="share-btn text-blue-500" data-id="${item.id}">
                        مشاركة
                    </button>
                </div>
            </div>
        </div>
    `).join('');
    
    // Add event listeners
    document.querySelectorAll('.like-btn').forEach(btn => {
        btn.addEventListener('click', () => likeItem(btn.dataset.id));
    });
    
    document.querySelectorAll('.share-btn').forEach(btn => {
        btn.addEventListener('click', () => shareItem(btn.dataset.id));
    });
}

function likeItem(id) {
    // Like functionality
    showNotification('تم الإعجاب بالعمل', 'success');
}

function shareItem(id) {
    // Share functionality
    showNotification('تم نسخ رابط المشاركة', 'success');
}

function filterGallery() {
    // Filter gallery items
    showNotification('تم تطبيق الفلتر', 'info');
}

function sortGallery() {
    // Sort gallery items
    showNotification('تم ترتيب العناصر', 'info');
}

function initializeAccount() {
    displayUserProgress();
    displayAchievements();
    
    // Setup progress reset button
    const resetBtn = document.getElementById('resetProgress');
    if (resetBtn) {
        resetBtn.addEventListener('click', resetProgress);
    }
}

function displayUserProgress() {
    const progressDiv = document.getElementById('userProgress');
    if (progressDiv) {
        progressDiv.innerHTML = `
            <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div class="bg-white p-6 rounded-lg shadow-lg text-center">
                    <div class="text-3xl font-bold text-navy-800 mb-2">${userProgress.lettersCompleted}</div>
                    <div class="text-gray-600">حرف مكتمل</div>
                </div>
                <div class="bg-white p-6 rounded-lg shadow-lg text-center">
                    <div class="text-3xl font-bold text-navy-800 mb-2">${userProgress.wordsCompleted}</div>
                    <div class="text-gray-600">كلمة مكتملة</div>
                </div>
                <div class="bg-white p-6 rounded-lg shadow-lg text-center">
                    <div class="text-3xl font-bold text-navy-800 mb-2">${userProgress.sentencesCompleted}</div>
                    <div class="text-gray-600">جملة مكتملة</div>
                </div>
            </div>
            <div class="mt-6 bg-white p-6 rounded-lg shadow-lg">
                <h3 class="text-xl font-bold mb-4 text-navy-800">النقاط الكلية</h3>
                <div class="text-4xl font-bold text-green-600">${userProgress.totalScore}</div>
            </div>
        `;
    }
}

function displayAchievements() {
    const achievementsDiv = document.getElementById('achievements');
    if (achievementsDiv) {
        const achievements = [
            { name: 'مبتدئ الخط', condition: userProgress.lettersCompleted >= 10 },
            { name: 'متعلم نشيط', condition: userProgress.wordsCompleted >= 5 },
            { name: 'خطاط ماهر', condition: userProgress.sentencesCompleted >= 3 }
        ];
        
        achievementsDiv.innerHTML = achievements.map(achievement => `
            <div class="achievement ${achievement.condition ? 'unlocked' : 'locked'} bg-white p-4 rounded-lg shadow-lg text-center">
                <div class="text-2xl mb-2">${achievement.condition ? '🏆' : '🔒'}</div>
                <div class="font-bold ${achievement.condition ? 'text-green-600' : 'text-gray-400'}">${achievement.name}</div>
            </div>
        `).join('');
    }
}

function resetProgress() {
    if (confirm('هل أنت متأكد من إعادة تعيين التقدم؟')) {
        userProgress = {
            lettersCompleted: 0,
            wordsCompleted: 0,
            sentencesCompleted: 0,
            totalScore: 0,
            achievements: []
        };
        saveUserProgress();
        displayUserProgress();
        displayAchievements();
        showNotification('تم إعادة تعيين التقدم', 'info');
    }
}

function loadUserProgress() {
    const saved = localStorage.getItem('userProgress');
    if (saved) {
        userProgress = JSON.parse(saved);
    }
}

function saveUserProgress() {
    localStorage.setItem('userProgress', JSON.stringify(userProgress));
}

function showNotification(message, type = 'info') {
    // Create notification element
    const notification = document.createElement('div');
    notification.className = `notification ${type} fixed top-4 right-4 bg-white p-4 rounded-lg shadow-lg z-50 transform translate-x-full transition-transform duration-300`;
    notification.textContent = message;
    
    document.body.appendChild(notification);
    
    // Show notification
    setTimeout(() => {
        notification.classList.remove('translate-x-full');
    }, 100);
    
    // Hide notification after 3 seconds
    setTimeout(() => {
        notification.classList.add('translate-x-full');
        setTimeout(() => {
            document.body.removeChild(notification);
        }, 300);
    }, 3000);
}

// Utility functions
function getRandomLetter() {
    const letters = Object.values(scriptLetters[currentScript]);
    return letters[Math.floor(Math.random() * letters.length)];
}

function getRandomWord() {
    const words = practiceWords[currentScript];
    return words[Math.floor(Math.random() * words.length)];
}

// Export functions for global access
window.clearCanvas = clearCanvas;
window.nextLetter = nextLetter;
window.retryLetter = retryLetter;
window.nextWord = nextWord;
window.retryWord = retryWord;
window.evaluateSentence = evaluateSentence;
window.nextSentence = nextSentence;
window.resetProgress = resetProgress;