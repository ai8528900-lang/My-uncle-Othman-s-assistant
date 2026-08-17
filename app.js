// =====================================================
//  مساعدة خالي عثمان - الذكاء الاصطناعي الضخم للتسليك
// =====================================================

class KhaliOsman {
    constructor() {
        // قاعدة المعرفة الضخمة
        this.knowledgeBase = this.initKnowledgeBase();
        this.chats = this.loadChats();
        this.currentChatId = null;
        this.pendingFile = null;
        this.totalMessages = 0;

        this.initElements();
        this.initEvents();
        this.startSplashScreen();
    }

    // ===== تهيئة العناصر =====
    initElements() {
        this.splash = document.getElementById('splash-screen');
        this.mainApp = document.getElementById('main-app');
        this.sidebar = document.getElementById('sidebar');
        this.chatArea = document.getElementById('chat-area');
        this.messagesContainer = document.getElementById('messages-container');
        this.welcomeScreen = document.getElementById('welcome-screen');
        this.userInput = document.getElementById('user-input');
        this.sendBtn = document.getElementById('send-btn');
        this.fileUpload = document.getElementById('file-upload');
        this.previewArea = document.getElementById('preview-area');
        this.previewContent = document.getElementById('preview-content');
        this.chatHistory = document.getElementById('chat-history');
        this.imageModal = document.getElementById('image-modal');
    }

    // ===== تهيئة الأحداث =====
    initEvents() {
        // إرسال الرسالة
        this.sendBtn.addEventListener('click', () => this.sendMessage());
        this.userInput.addEventListener('keydown', (e) => {
            if (e.key === 'Enter' && !e.shiftKey) {
                e.preventDefault();
                this.sendMessage();
            }
        });

        // تفعيل/تعطيل زر الإرسال
        this.userInput.addEventListener('input', () => {
            this.sendBtn.disabled = this.userInput.value.trim() === '' && !this.pendingFile;
            this.autoResizeTextarea();
        });

        // رفع الملفات
        this.fileUpload.addEventListener('change', (e) => this.handleFileUpload(e));

        // إزالة الملف
        document.getElementById('remove-file').addEventListener('click', () => this.removeFile());

        // محادثة جديدة
        document.getElementById('new-chat-btn').addEventListener('click', () => this.createNewChat());

        // الشريط الجانبي
        document.getElementById('toggle-sidebar').addEventListener('click', () => {
            this.sidebar.classList.toggle('collapsed');
        });

        // الوضع الليلي/النهاري
        document.getElementById('theme-toggle').addEventListener('click', () => this.toggleTheme());

        // الأزرار السريعة
        document.querySelectorAll('.quick-btn').forEach(btn => {
            btn.addEventListener('click', () => {
                this.userInput.value = btn.dataset.query;
                this.sendBtn.disabled = false;
                this.sendMessage();
            });
        });

        // نافذة الصورة
        document.querySelector('.modal-overlay').addEventListener('click', () => {
            this.imageModal.classList.add('hidden');
        });
        document.querySelector('.modal-close').addEventListener('click', () => {
            this.imageModal.classList.add('hidden');
        });

        // مسح الكل
        document.getElementById('clear-all-btn').addEventListener('click', () => this.clearAll());

        // البحث
        document.getElementById('search-chats').addEventListener('input', (e) => {
            this.filterChats(e.target.value);
        });
    }

    // ===== شاشة البداية =====
    startSplashScreen() {
        setTimeout(() => {
            this.splash.classList.add('fade-out');
            setTimeout(() => {
                this.splash.classList.add('hidden');
                this.mainApp.classList.remove('hidden');
                this.updateStats();
            }, 800);
        }, 3000);
    }

    // ===== قاعدة المعرفة الضخمة =====
    initKnowledgeBase() {
        return {
            // التحيات
            greetings: {
                keywords: ['مرحبا', 'هلا', 'أهلا', 'سلام', 'هاي', 'صباح', 'مساء', 'كيفك', 'شلونك', 'hello', 'hi', 'hey'],
                responses: [
                    'هلا والله! 😄 أنا خالي عثمان، كيف فيني ساعدك اليوم؟ قولي شو بدك وأنا بالخدمة!',
                    'أهلاً وسهلاً فيك يا غالي! 👋 خالي عثمان حاضر وجاهز. شو اللي على بالك؟',
                    'يا هلا فيك! 🧠 نورتني! اسألني أي شيء بدك إياه، من برمجة لطبخ لنصائح حياتية... أنا ضخم بالمعلومات!',
                    'هلا هلا! 😊 خالي عثمان تحت أمرك 24/7. شو اللي مسليك اليوم؟'
                ]
            },

            // الذكاء الاصطناعي
            ai: {
                keywords: ['ذكاء اصطناعي', 'ai', 'تعلم آلي', 'machine learning', 'deep learning', 'تعلم عميق', 'شبكات عصبية', 'neural'],
                responses: [
                    `🤖 **الذكاء الاصطناعي (AI)** هو فرع من علوم الحاسوب يهدف لإنشاء أنظمة تقدر تفكر وتتعلّم زي البشر!\n\n**أنواعه الرئيسية:**\n\n1️⃣ **ذكاء اصطناعي ضيق (Narrow AI):** متخصص بمهمة واحدة زي التعرف على الصور أو الترجمة\n\n2️⃣ **ذكاء اصطناعي عام (AGI):** يقدر يفهم ويتعلم أي مهمة عقلية بشرية (لسه ما وصلناله)\n\n3️⃣ **ذكاء اصطناعي خارق (ASI):** يتفوق على الذكاء البشري بكل المجالات (نظري حالياً)\n\n**أهم التقنيات:**\n- التعلم العميق (Deep Learning)\n- معالجة اللغة الطبيعية (NLP)\n- الرؤية الحاسوبية\n- التعلم المعزز\n\nبدك أشرحلك شي محدد أكثر؟ 😊`
                ]
            },

            // البرمجة
            programming: {
                keywords: ['برمجة', 'كود', 'programming', 'code', 'python', 'javascript', 'جافا', 'بايثون', 'موقع', 'تطبيق', 'html', 'css', 'react'],
                responses: [
                    `💻 **أهلاً بعالم البرمجة!** خالي عثمان خبير بالبرمجة!\n\n**أشهر لغات البرمجة:**\n\n🐍 **Python:** أسهل لغة للمبتدئين، ممتازة للذكاء الاصطناعي وتحليل البيانات\n🌐 **JavaScript:** لغة الويب الأولى، بتشتغل بكل مكان\n☕ **Java:** قوية للمؤسسات وتطبيقات الأندرويد\n⚡ **C++:** للألعاب والأنظمة السريعة\n🎯 **TypeScript:** جافاسكريبت بس بأمان أكثر\n\n**نصائح للمبتدئين:**\n1. ابدأ بـ Python أو JavaScript\n2. تعلم من مشاريع حقيقية مش بس نظري\n3. استخدم GitHub من أول يوم\n4. حل مشاكل يومياً على LeetCode\n5. لا تخاف من الأخطاء!\n\nشو اللغة اللي بدك تتعلمها؟ بدي أساعدك خطوة بخطوة! 🚀`
                ]
            },

            // نصائح حياتية
            life: {
                keywords: ['مشكلة', 'حياة', 'نصيحة', 'زعلان', 'تعبان', 'مكتئب', 'وحيد', 'قلق', 'توتر', 'ضغط', 'خايف', 'حزين'],
                responses: [
                    `💙 **يا غالي، خالي عثمان هون لإلك!**\n\nأول شي بدي قولك: مش عيب تحس بالتعب أو الحزن. كلنا بنمر بهالأوقات.\n\n**نصائح من خالي عثمان:**\n\n1️⃣ **تنفس بعمق:** 4 ثواني شهيق، 7 ثواني حبس، 8 ثواني زفير\n\n2️⃣ **احكي مع حدا:** لا تكتم جواك. حتى لو معي أنا! 😊\n\n3️⃣ **حرّك جسمك:** حتى مشي 20 دقيقة بيعمل فرق كبير\n\n4️⃣ **نام منيح:** النوم هو أهم دواء للصحة النفسية\n\n5️⃣ **قلل السوشال ميديا:** المقارنة بتدمر السعادة\n\n6️⃣ **اكتب مشاعرك:** الكتابة بتفرّغ الضغط\n\nتذكر: **اللي عم بتمر فيه مؤقت، وأنت أقوى مما بتتخيل!** 💪\n\nبدك تحكيلي أكتر عن اللي مضايقك؟ أنا سامعك. 🤗`
                ]
            },

            // النكت
            jokes: {
                keywords: ['نكتة', 'ضحكني', 'مضحك', 'joke', 'نكت', 'فكاهة', 'هزار'],
                responses: [
                    '😂 واحد سأل صاحبه: ليش الكمبيوتر راح للدكتور؟\nقاله: لأنه عنده فايروس! 🤣\n\nبدك نكتة تانية؟',
                    '🤣 مدرس سأل الطالب: إذا عندك 10 تفاحات وأعطيتني 5، كم بضل معك؟\nالطالب: 10!\nالمدرس: كيف؟!\nالطالب: لأن ما رح أعطيك يا أستاذ! 😂',
                    '😂 واحد حاطط صورة Einstein على جداره.\nسألوه: ليش؟\nقال: عشان أتفاءل... هو كان فاشل بالمدرسة وصار عبقري!\n(بس بالحقيقة أينشتاين كان ممتاز بالمدرسة 😅)',
                    '🤣 ليش المبرمج بيحب الطبيعة؟\nلأن فيها bugs كتير! 🐛😂'
                ]
            },

            // الرياضيات
            math: {
                keywords: ['رياضيات', 'حساب', 'math', 'معادلة', 'جمع', 'ضرب', 'قسمة', 'طرح', 'جبر', 'هندسة', 'تكامل', 'تفاضل'],
                responses: [
                    `🔢 **خالي عثمان أستاذ رياضيات كمان!**\n\n**أقدر أساعدك بـ:**\n\n📐 **الجبر:** معادلات، متراجحات، دوال\n📊 **الهندسة:** مساحات، أحجام، زوايا\n📈 **التفاضل والتكامل:** نهايات، مشتقات، تكاملات\n🎲 **الإحصاء والاحتمالات**\n🔢 **نظرية الأعداد**\n\n**حيلة سريعة:** بدك تضرب أي عدد بـ 11؟\nمثلاً 35 × 11:\n- حط 3 _ 5\n- اجمع 3+5=8\n- الجواب: 385! ✨\n\nابعتلي المسألة اللي بدك تحلها وأنا بحلها إلك خطوة بخطوة! 📝`
                ]
            },

            // القصص
            stories: {
                keywords: ['قصة', 'احكيلي', 'حكاية', 'story', 'رواية'],
                responses: [
                    `📖 **قصة خالي عثمان: "الذكاء الحقيقي"**\n\nكان في قرية صغيرة عاش فيها ولد اسمه سامر. كل الناس بالقرية كانت تقول إنه غبي لأنه ما كان بيحفظ الدروس بسرعة.\n\nيوم من الأيام، اجت عاصفة كبيرة وغمرت المي القرية. كل الناس احتارت كيف تنقذ بيوتها.\n\nسامر اللي كان دايماً بيلعب بالتراب والمي، عرف بالضبط كيف يحفر قنوات صغيرة تصرف المي بعيد عن البيوت.\n\nبـ 3 ساعات، كان كل شي تمام! 👏\n\nالشيخ الكبير بالقرية قال: *"الذكاء مش بس بالكتب... الذكاء الحقيقي هو إنك تعرف تستخدم اللي عندك بالوقت الصح."*\n\n**العبرة:** كل واحد فينا عنده موهبة مختلفة. لا تقارن حالك بغيرك! 🌟\n\nبدك قصة تانية؟ 😊`
                ]
            },

            // الصحة
            health: {
                keywords: ['صحة', 'رياضة', 'دايت', 'أكل', 'نوم', 'تمارين', 'وزن', 'تخسيس', 'صحي', 'فيتامين'],
                responses: [
                    `🏥 **خالي عثمان دكتور صحة (بس استشر دكتور حقيقي كمان! 😄)**\n\n**أهم نصائح الصحة:**\n\n💧 **المي:** اشرب 8 أكواب يومياً على الأقل\n🥗 **الأكل:** أكتر خضار وفواكه، أقل سكر ومقليات\n🏃 **الرياضة:** 30 دقيقة يومياً بتغير حياتك\n😴 **النوم:** 7-8 ساعات، ونام بنفس الوقت كل يوم\n🧘 **الصحة النفسية:** تأمل 10 دقائق يومياً\n☀️ **فيتامين D:** تعرض للشمس 15 دقيقة\n\n**للتخسيس الصحي:**\n- عجز سعرات معتدل (300-500 سعرة)\n- بروتين عالي\n- لا تحرم حالك من أكل بتحبو\n- الصبر هو المفتاح!\n\nبدك تفاصيل أكتر عن شي معين؟ 💪`
                ]
            },

            // الطبخ
            cooking: {
                keywords: ['طبخ', 'أكلة', 'وصفة', 'recipe', 'مطبخ', 'طبخة', 'أكل'],
                responses: [
                    `👨‍🍳 **خالي عثمان شيف كمان!**\n\n**وصفة سريعة: كبسة دجاج 🍗**\n\n**المقادير:**\n- دجاجة مقطعة\n- 3 أكواب رز بسمتي\n- بصلتين مفرومين\n- 3 حبات بندورة\n- بهارات كبسة + كركم + قرفة\n- ملح وفلفل\n\n**الطريقة:**\n1️⃣ قلّب البصل بالزيت ليصير ذهبي\n2️⃣ ضيف الدجاج وقلّبه 10 دقايق\n3️⃣ ضيف البندورة والبهارات\n4️⃣ ضيف 4 أكواب مي وغلي\n5️⃣ ضيف الرز المنقوع وغطّي\n6️⃣ خفف النار 25 دقيقة\n7️⃣ وبالهناء والشفاء! 😋\n\nبدك وصفة تانية؟ عندي آلاف الوصفات! 🍕`
                ]
            },

            // السفر
            travel: {
                keywords: ['سفر', 'رحلة', 'بلد', 'سياحة', 'travel', 'فيزا', 'جواز'],
                responses: [
                    `✈️ **خالي عثمان خبير سفر!**\n\n**أفضل نصائح السفر:**\n\n1️⃣ **خطط مبكراً:** احجز طيران قبل 2-3 أشهر\n2️⃣ **سافر خفيف:** حقيبة واحدة بتكفي\n3️⃣ **نسخ وثائقك:** صوّر جوازك وكل الأوراق\n4️⃣ **تعلم شوي من اللغة:** حتى "شكراً" و"مرحبا" بيفرقوا\n5️⃣ **جرب الأكل المحلي:** أفضل تجربة بالسفر!\n6️⃣ **تأمين سفر:** لا تسافر بدونه أبداً\n\n**أرخص وجهات من العالم العربي:**\n🇹🇷 تركيا | 🇬🇪 جورجيا | 🇲🇾 ماليزيا | 🇪🇬 مصر\n\nوين بدك تسافر؟ بدي أخططلك الرحلة! 🗺️`
                ]
            },

            // وداع
            farewell: {
                keywords: ['باي', 'مع السلامة', 'وداعا', 'bye', 'يلا', 'خلاص', 'شكرا', 'مشكور'],
                responses: [
                    'مع السلامة يا غالي! 👋 خالي عثمان دايماً هون إذا احتجتني. الله يوفقك! ❤️',
                    'يلا سلامات! 😊 تذكر: خالي عثمان على بعد رسالة بس. لا تتردد ترجع أي وقت! 🧠✨',
                    'باي باي! 🌟 كان سعيدة مساعدتك. إذا بدك أي شي تاني، أنا موجود 24/7! 💜'
                ]
            }
        };
    }

    // ===== إدارة المحادثات =====
    loadChats() {
        const saved = localStorage.getItem('khaliOsmanChats');
        return saved ? JSON.parse(saved) : {};
    }

    saveChats() {
        localStorage.setItem('khaliOsmanChats', JSON.stringify(this.chats));
        this.updateStats();
    }

    createNewChat() {
        const id = 'chat_' + Date.now();
        this.chats[id] = {
            title: 'محادثة جديدة',
            messages: [],
            createdAt: new Date().toISOString()
        };
        this.currentChatId = id;
        this.saveChats();
        this.renderChatHistory();
        this.showMessages();
    }

    renderChatHistory() {
        this.chatHistory.innerHTML = '';
        const chatEntries = Object.entries(this.chats).reverse();

        chatEntries.forEach(([id, chat]) => {
            const item = document.createElement('div');
            item.className = `chat-item ${id === this.currentChatId ? 'active' : ''}`;
            item.innerHTML = `
                <span class="chat-icon">💬</span>
                <span class="chat-title">${chat.title}</span>
                <button class="chat-delete" data-id="${id}">🗑️</button>
            `;

            item.addEventListener('click', (e) => {
                if (!e.target.classList.contains('chat-delete')) {
                    this.currentChatId = id;
                    this.renderChatHistory();
                    this.showMessages();
                }
            });

            item.querySelector('.chat-delete').addEventListener('click', (e) => {
                e.stopPropagation();
                delete this.chats[id];
                if (this.currentChatId === id) {
                    this.currentChatId = null;
                    this.welcomeScreen.classList.remove('hidden');
                    this.messagesContainer.classList.add('hidden');
                }
                this.saveChats();
                this.renderChatHistory();
            });

            this.chatHistory.appendChild(item);
        });
    }

    filterChats(query) {
        const items = this.chatHistory.querySelectorAll('.chat-item');
        items.forEach(item => {
            const title = item.querySelector('.chat-title').textContent;
            item.style.display = title.includes(query) ? 'flex' : 'none';
        });
    }

    // ===== عرض الرسائل =====
    showMessages() {
        if (!this.currentChatId || !this.chats[this.currentChatId]) return;

        this.welcomeScreen.classList.add('hidden');
        this.messagesContainer.classList.remove('hidden');
        this.messagesContainer.innerHTML = '';

        const chat = this.chats[this.currentChatId];
        chat.messages.forEach(msg => this.renderMessage(msg, false));
        this.scrollToBottom();
    }

    renderMessage(msg, animate = true) {
        const div = document.createElement('div');
        div.className = `message ${msg.role}`;
        if (!animate) div.style.animation = 'none';

        let mediaHTML = '';
        if (msg.media) {
            if (msg.mediaType === 'image') {
                mediaHTML = `<div class="message-media"><img src="${msg.media}" alt="صورة" onclick="app.openImage('${msg.media}')"></div>`;
            } else if (msg.mediaType === 'video') {
                mediaHTML = `<div class="message-media"><video src="${msg.media}" controls></video></div>`;
            }
        }

        const time = new Date(msg.timestamp).toLocaleTimeString('ar-SA', { hour: '2-digit', minute: '2-digit' });

        div.innerHTML = `
            <div class="message-avatar">${msg.role === 'user' ? '👤' : '🧠'}</div>
            <div class="message-body">
                <span class="message-sender">${msg.role === 'user' ? 'أنت' : 'خالي عثمان'}</span>
                <div class="message-bubble">${this.formatText(msg.text)}${mediaHTML}</div>
                <span class="message-time">${time}</span>
            </div>
        `;

        this.messagesContainer.appendChild(div);
    }

    formatText(text) {
        return text
            .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
            .replace(/\n/g, '<br>');
    }

    // ===== إرسال الرسالة =====
    async sendMessage() {
        const text = this.userInput.value.trim();
        if (!text && !this.pendingFile) return;

        // إنشاء محادثة جديدة إذا ما في
        if (!this.currentChatId) {
            this.createNewChat();
        }

        const chat = this.chats[this.currentChatId];

        // رسالة المستخدم
        const userMsg = {
            role: 'user',
            text: text || '📎 ملف مرفق',
            timestamp: Date.now(),
            media: this.pendingFile?.data || null,
            mediaType: this.pendingFile?.type || null
        };

        chat.messages.push(userMsg);
        this.renderMessage(userMsg);

        // تحديث عنوان المحادثة
        if (chat.messages.length === 1 && text) {
            chat.title = text.substring(0, 30) + (text.length > 30 ? '...' : '');
            this.renderChatHistory();
        }

        this.totalMessages++;
        this.userInput.value = '';
        this.sendBtn.disabled = true;
        this.removeFile();
        this.autoResizeTextarea();
        this.scrollToBottom();
        this.saveChats();

        // مؤشر الكتابة
        this.showTyping();

        // تأخير واقعي
        const delay = 800 + Math.random() * 1500;
        await new Promise(r => setTimeout(r, delay));

        this.hideTyping();

        // رد الذكاء الاصطناعي
        const aiResponse = this.generateResponse(text);
        const aiMsg = {
            role: 'ai',
            text: aiResponse,
            timestamp: Date.now()
        };

        chat.messages.push(aiMsg);
        this.totalMessages++;
        this.renderMessage(aiMsg);
        this.scrollToBottom();
        this.saveChats();
    }

    // ===== توليد الرد الذكي =====
    generateResponse(input) {
        const lower = input.toLowerCase();

        // البحث في قاعدة المعرفة
        for (const [category, data] of Object.entries(this.knowledgeBase)) {
            for (const keyword of data.keywords) {
                if (lower.includes(keyword)) {
                    const responses = data.responses;
                    return responses[Math.floor(Math.random() * responses.length)];
                }
            }
        }

        // ردود ذكية افتراضية
        const defaultResponses = [
            `🧠 سؤال حلو! خليني أفكر...\n\nبالنسبة لموضوع "${input.substring(0, 50)}"، خالي عثمان بقولك:\n\nهذا موضوع واسع ومهم! أنا كذكاء اصطناعي ضخم، بقدر أساعدك فيه من عدة زوايا.\n\n**نصيحتي:**\n1. حددلي شو بالضبط بدك تعرف عن هالموضوع\n2. هل بدك معلومات عامة أو تفاصيل تقنية؟\n3. هل في سياق معين بدي أعرفو؟\n\nكل ما كنت محدد أكثر، كل ما كان ردي أدق وأفيد! 😊\n\nاسألني تاني وأنا بالخدمة! 💪`,

            `✨ يا غالي، خالي عثمان سمعك!\n\nموضوع "${input.substring(0, 40)}" من المواضيع اللي بحبها!\n\nخليني أعطيك ملخص سريع:\n- الموضوع ده ليه أبعاد كتير\n- كل زاوية فيه فيها معلومات مفيدة\n- أنا عندي قاعدة بيانات ضخمة فيه\n\n**بس بدي منك تساعدني:** قولي أكتر تفاصيل عن شو بالذات بدك تعرف، وأنا رح أعطيك إجابة شاملة ومفصلة! 🎯`,

            `💡 فهمت عليك!\n\n"${input.substring(0, 50)}" - سؤال ممتاز!\n\nخالي عثمان بيقولك: هالموضوع فيه كتير حكي، بس أهم النقاط:\n\n1️⃣ خذ الموضوع خطوة بخطوة\n2️⃣ لا تستعجل بالنتائج\n3️⃣ اسألني أي تفصيل بدك إياه\n\nأنا هون خصيصاً عشان أسلّك! قولي شو بالذات بدك تعرف وأنا رح أشرحلك كل شي بالتفصيل 🧠✨`
        ];

        return defaultResponses[Math.floor(Math.random() * defaultResponses.length)];
    }

    // ===== مؤشر الكتابة =====
    showTyping() {
        const div = document.createElement('div');
        div.className = 'message ai';
        div.id = 'typing-msg';
        div.innerHTML = `
            <div class="message-avatar">🧠</div>
            <div class="message-body">
                <span class="message-sender">خالي عثمان</span>
                <div class="message-bubble">
                    <div class="typing-indicator">
                        <span></span><span></span><span></span>
                    </div>
                </div>
            </div>
        `;
        this.messagesContainer.appendChild(div);
        this.scrollToBottom();
    }

    hideTyping() {
        const typing = document.getElementById('typing-msg');
        if (typing) typing.remove();
    }

    // ===== رفع الملفات =====
    handleFileUpload(e) {
        const file = e.target.files[0];
        if (!file) return;

        const reader = new FileReader();
        reader.onload = (event) => {
            const isVideo = file.type.startsWith('video');
            this.pendingFile = {
                data: event.target.result,
                type: isVideo ? 'video' : 'image'
            };

            this.previewContent.innerHTML = isVideo
                ? `<video src="${event.target.result}" controls style="max-height:80px"></video>`
                : `<img src="${event.target.result}" alt="معاينة">`;

            this.previewArea.classList.remove('hidden');
            this.sendBtn.disabled = false;
        };
        reader.readAsDataURL(file);
    }

    removeFile() {
        this.pendingFile = null;
        this.previewArea.classList.add('hidden');
        this.previewContent.innerHTML = '';
        this.fileUpload.value = '';
        this.sendBtn.disabled = this.userInput.value.trim() === '';
    }

    // ===== فتح الصورة =====
    openImage(src) {
        document.getElementById('modal-image').src = src;
        this.imageModal.classList.remove('hidden');
    }

    // ===== أدوات مساعدة =====
    autoResizeTextarea() {
        this.userInput.style.height = 'auto';
        this.userInput.style.height = Math.min(this.userInput.scrollHeight, 150) + 'px';
    }

    scrollToBottom() {
        setTimeout(() => {
            this.chatArea.scrollTop = this.chatArea.scrollHeight;
        }, 100);
    }

    toggleTheme() {
        document.body.classList.toggle('light-mode');
        const btn = document.getElementById('theme-toggle');
        btn.textContent = document.body.classList.contains('light-mode') ? '☀️' : '🌙';
    }

    updateStats() {
        const chatCount = Object.keys(this.chats).length;
        let msgCount = 0;
        Object.values(this.chats).forEach(c => msgCount += c.messages.length);

        document.getElementById('total-chats').textContent = chatCount;
        document.getElementById('total-messages').textContent = msgCount;

        // حساب التخزين
        const used = new Blob([JSON.stringify(this.chats)]).size;
        const maxStorage = 5 * 1024 * 1024; // 5MB
        const percent = Math.min((used / maxStorage) * 100, 100).toFixed(1);
        document.getElementById('storage-fill').style.width = percent + '%';
        document.getElementById('storage-text').textContent = `التخزين: ${percent}%`;
    }

    clearAll() {
        if (confirm('متأكد بدك تمسح كل المحادثات؟ 😱')) {
            this.chats = {};
            this.currentChatId = null;
            localStorage.removeItem('khaliOsmanChats');
            this.welcomeScreen.classList.remove('hidden');
            this.messagesContainer.classList.add('hidden');
            this.messagesContainer.innerHTML = '';
            this.renderChatHistory();
            this.updateStats();
        }
    }
}

// ===== تشغيل التطبيق =====
const app = new KhaliOsman();