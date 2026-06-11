(function () {
    'use strict';

    // ==================== CONFIGURATION ====================

    const CONFIG = {
        W: 800,
        H: 600,
        PLAYER_SPEED: 160,
        NPC_RANGE: 50,
        TILE: 32,
    };

    var currentLang = 'zh';

    const SCENE_KEYS = ['schoolgate', 'maosquare', 'entrance', 'classroom', 'studyroom', 'garden', 'graduation'];

    const LOCALE = {
        zh: {
            scenes: { schoolgate:'同济大学校门', maosquare:'毛主席像广场', entrance:'外语楼正门', classroom:'智慧教室', studyroom:'自习室', garden:'杨咏曼楼花园', graduation:'毕业典礼' },
            npcs: { schoolgate:'保安', maosquare:'同学', entrance:'辅导员', classroom:'授课教师', studyroom:'学长', garden:'院长', graduation:'郭老师' },
            dialogues: {
                schoolgate:'同学你好，进入校门请出示校园卡。\n没有带？请登记姓名和学号。',
                maosquare:'——你在做什么？\n——正在给毛主席像献花。',
                entrance:'欢迎来到同济大学外国语学院。\n想成为知识达人，请完成第一场挑战。',
                classroom:'知识是成长的基础。\n完成课堂测试吧。',
                studyroom:'坚持学习的人，\n才能获得真正的成长。',
                garden:'恭喜来到最终试炼！\n完成最后挑战。',
                graduation:'恭喜你同学，你已经顺利通过了本地化这门课程，你们小组的分数是——100分！\n恭喜你从【译界菜鸟】晋升【翻译新星】！'
            },
            rewards: { entrance:'学生证', classroom:'阅读徽章', studyroom:'知识徽章', garden:'外语楼传奇称号' },
            levels: ['译界菜鸟','学习者','阅读达人','知识学者','外语楼传奇'],
            achievements: ['致敬伟人','向毛主席像献花'],
            ui: {
                loading: '加载中...', loadingSub: '同济外语楼大冒险',
                taskTitle: '当前任务', lv: 'Lv.', exp: 'EXP',
                hintNpc: '按 <span>E</span> 与NPC交谈', hintContinue: '按 <span>E</span> 继续',
                gateTitle: '入校登记', gateDesc: '请登记姓名和学号后入校。',
                gateName: '姓名', gateNamePlc: '请输入姓名', gateId: '学号', gateIdPlc: '请输入学号', gateSubmit: '提交登记',
                gateErr: '请输入姓名和学号。', gateSuccess: '登记成功！欢迎',
                gateWelcome: '同学入校！',
                registered: '已登记入校，欢迎',
                allDone: '已完成本区域所有挑战！',
                registerFirst: '请先找保安登记入校。',
                completeFirst: '请先完成当前区域挑战。',
                offered: '已向毛主席像献过花。',
                newArea: '新区域已解锁',
                achUnlock: '成就解锁！',
                levelUp: 'LEVEL UP!',
                quizProg: '第', quizOf: '/', quizQ: '题',
                correct: '回答正确！获得 10 经验值。',
                wrong: '回答错误。正确答案：',
                got: '获得',
                endingH1: '恭喜完成', endingH2: '同济外语楼试炼！',
                statExp: '总经验值', statCorrect: '正确题数',
                statAcc: '正确率', statLevel: '最终等级',
                statAch: '成就', title: '获得称号：',
                restart: '重新开始游戏',
                congrats: '恭喜通关！',
                npcTalk: '与郭老师对话',
                gradTitle: '获得称号：【翻译新星】',
                loadingBg: '加载背景中...',
            },
            quests: [
                { q: '世界上最长的河流是？', o: ['长江','尼罗河','亚马逊河','密西西比河'], a: '尼罗河' },
                { q: '联合国官方语言中不包括以下哪种？', o: ['阿拉伯语','葡萄牙语','西班牙语','俄语'], a: '葡萄牙语' },
                { q: '「Château」在法语中是什么意思？', o: ['教堂','城堡','花园','图书馆'], a: '城堡' },
                { q: '以下哪部作品不是莎士比亚所著？', o: ['《哈姆雷特》','《李尔王》','《浮士德》','《麦克白》'], a: '《浮士德》' },
                { q: '语言学中，研究语言意义的学科是？', o: ['语音学','句法学','语义学','语用学'], a: '语义学' },
                { q: '同济大学的校训是？', o: ['自强不息，厚德载物','同舟共济','博学而笃志，切问而近思','实事求是'], a: '同舟共济' },
                { q: '以下哪种语言不属于印欧语系？', o: ['英语','法语','芬兰语','波斯语'], a: '芬兰语' },
                { q: '翻译理论中，「动态对等」是由谁提出的？', o: ['尤金·奈达','彼得·纽马克','雅各布森','韦努蒂'], a: '尤金·奈达' },
                { q: '日语中的「勉強」（benkyou）是什么意思？', o: ['勉强','学习','努力','考试'], a: '学习' },
                { q: '世界上使用人数最多的语言是？', o: ['英语','西班牙语','汉语','印地语'], a: '汉语' }
            ]
        },
        en: {
            scenes: { schoolgate:'Tongji University Gate', maosquare:'Mao Zedong Square', entrance:'FLB Entrance', classroom:'Smart Classroom', studyroom:'Study Room', garden:'Yang Yongman Garden', graduation:'Graduation Ceremony' },
            npcs: { schoolgate:'Security Guard', maosquare:'Student', entrance:'Counselor', classroom:'Teacher', studyroom:'Senior Student', garden:'Dean', graduation:'Teacher Guo' },
            dialogues: {
                schoolgate:'Hello student, please show your campus card to enter.\nDon\'t have it? Register your name and student ID.',
                maosquare:'——What are you doing?\n——Offering flowers to Chairman Mao\'s statue.',
                entrance:'Welcome to the School of Foreign Languages, Tongji University.\nBecome a knowledge master — complete this challenge.',
                classroom:'Knowledge is the foundation of growth.\nComplete the classroom test.',
                studyroom:'Those who persist in learning\ntruly grow.',
                garden:'Welcome to the final trial!\nComplete the last challenge.',
                graduation:'Congratulations! You passed the Localization course. Your group score — 100 points!\nPromoted from [Translation Rookie] to [Translation Rising Star]!'
            },
            rewards: { entrance:'Student ID', classroom:'Reading Badge', studyroom:'Knowledge Badge', garden:'FLB Legend Title' },
            levels: ['Translation Rookie','Learner','Reading Master','Knowledge Scholar','FLB Legend'],
            achievements: ['Tribute to a Great Man','Offer flowers to Mao statue'],
            ui: {
                loading: 'Loading...', loadingSub: 'Tongji FLB Adventure',
                taskTitle: 'Current Task', lv: 'Lv.', exp: 'EXP',
                hintNpc: 'Press <span>E</span> to talk', hintContinue: 'Press <span>E</span> to continue',
                gateTitle: 'Gate Registration', gateDesc: 'Enter your name and student ID.',
                gateName: 'Name', gateNamePlc: 'Enter your name', gateId: 'Student ID', gateIdPlc: 'Enter student ID', gateSubmit: 'Submit',
                gateErr: 'Please enter name and student ID.', gateSuccess: 'Welcome,',
                gateWelcome: '!',
                registered: 'Registered, welcome',
                allDone: 'All challenges completed in this area!',
                registerFirst: 'Please register with the guard first.',
                completeFirst: 'Complete current area challenges first.',
                offered: 'Already offered flowers.',
                newArea: 'New Area Unlocked',
                achUnlock: 'Achievement Unlocked!',
                levelUp: 'LEVEL UP!',
                quizProg: 'Q', quizOf: '/', quizQ: '',
                correct: 'Correct! +10 EXP.',
                wrong: 'Incorrect. Answer: ',
                got: 'Acquired',
                endingH1: 'Congratulations', endingH2: 'Tongji FLB Trial Complete!',
                statExp: 'Total EXP', statCorrect: 'Correct',
                statAcc: 'Accuracy', statLevel: 'Final Level',
                statAch: 'Achievements', title: 'Title: ',
                restart: 'Restart Game',
                congrats: 'Congratulations!',
                npcTalk: 'Talk to Teacher Guo',
                gradTitle: 'Title: [Translation Rising Star]',
                loadingBg: 'Loading background...',
            },
            quests: [
                { q: 'What is the longest river in the world?', o: ['Yangtze River','Nile River','Amazon River','Mississippi River'], a: 'Nile River' },
                { q: 'Which is NOT an official UN language?', o: ['Arabic','Portuguese','Spanish','Russian'], a: 'Portuguese' },
                { q: 'What does "Château" mean in French?', o: ['Church','Castle','Garden','Library'], a: 'Castle' },
                { q: 'Which is NOT by Shakespeare?', o: ['Hamlet','King Lear','Faust','Macbeth'], a: 'Faust' },
                { q: 'Which branch of linguistics studies meaning?', o: ['Phonetics','Syntax','Semantics','Pragmatics'], a: 'Semantics' },
                { q: 'What is the motto of Tongji University?', o: ['Self-improvement','Together in One Boat','Learn and Question','Seek Truth'], a: 'Together in One Boat' },
                { q: 'Which language is NOT Indo-European?', o: ['English','French','Finnish','Persian'], a: 'Finnish' },
                { q: 'Who proposed "dynamic equivalence"?', o: ['Eugene Nida','Peter Newmark','Roman Jakobson','Lawrence Venuti'], a: 'Eugene Nida' },
                { q: 'What does Japanese "勉強" (benkyou) mean?', o: ['Reluctant','Study','Effort','Exam'], a: 'Study' },
                { q: 'Most spoken language by native speakers?', o: ['English','Spanish','Chinese','Hindi'], a: 'Chinese' }
            ]
        },
        ja: {
            scenes: { schoolgate:'同済大学校門', maosquare:'毛主席像広場', entrance:'外国語楼正門', classroom:'スマート教室', studyroom:'自習室', garden:'楊咏曼楼庭園', graduation:'卒業式' },
            npcs: { schoolgate:'警備員', maosquare:'同級生', entrance:'指導員', classroom:'担当教師', studyroom:'先輩', garden:'学部長', graduation:'郭先生' },
            dialogues: {
                schoolgate:'こんにちは、入校には学生証を提示してください。\nお持ちでない方は名前と学籍番号を登録してください。',
                maosquare:'——何をしていますか？\n——毛主席像に花を捧げています。',
                entrance:'同済大学外国語学部へようこそ。\n知識マスターを目指して、最初の挑戦を完了しましょう。',
                classroom:'知識は成長の基盤です。\n教室のテストを完了しましょう。',
                studyroom:'学び続ける人だけが\n本当の成長を得られます。',
                garden:'最終試練へようこそ！\n最後の挑戦を完了しましょう。',
                graduation:'おめでとうございます！ローカリゼーションコースに合格しました。グループの点数は——100点！\n【翻訳初心者】から【翻訳新星】へ昇進です！'
            },
            rewards: { entrance:'学生証', classroom:'読解バッジ', studyroom:'知識バッジ', garden:'外国語楼伝説の称号' },
            levels: ['翻訳初心者','学習者','読解達人','知識学者','外国語楼の伝説'],
            achievements: ['偉人への敬意','毛主席像に花を捧げる'],
            ui: {
                loading: '読み込み中...', loadingSub: '同済外国語楼アドベンチャー',
                taskTitle: '現在の任務', lv: 'Lv.', exp: 'EXP',
                hintNpc: '<span>E</span>キーで話す', hintContinue: '<span>E</span>キーで続ける',
                gateTitle: '入校登録', gateDesc: '名前と学籍番号を登録してください。',
                gateName: '名前', gateNamePlc: '名前を入力', gateId: '学籍番号', gateIdPlc: '学籍番号を入力', gateSubmit: '送信',
                gateErr: '名前と学籍番号を入力してください。', gateSuccess: '登録成功！',
                gateWelcome: 'さんようこそ！',
                registered: '登録済み',
                allDone: 'このエリアの挑戦を全て完了しました！',
                registerFirst: '先に警備員に登録してください。',
                completeFirst: '先に現在のエリアの挑戦を完了してください。',
                offered: '花を捧げました。',
                newArea: '新エリア解放',
                achUnlock: '実績解除！',
                levelUp: 'レベルアップ！',
                quizProg: '第', quizOf: '/', quizQ: '問',
                correct: '正解！+10経験値。',
                wrong: '不正解。正解：',
                got: '獲得',
                endingH1: 'おめでとうございます', endingH2: '同済外国語楼の試練完了！',
                statExp: '総経験値', statCorrect: '正解数',
                statAcc: '正解率', statLevel: '最終レベル',
                statAch: '実績', title: '称号：',
                restart: 'ゲームを再開',
                congrats: 'クリアおめでとう！',
                npcTalk: '郭先生と話す',
                gradTitle: '称号：【翻訳新星】',
                loadingBg: '背景を読み込み中...',
            },
            quests: [
                { q: '世界で最も長い川は？', o: ['長江','ナイル川','アマゾン川','ミシシッピ川'], a: 'ナイル川' },
                { q: '国連の公用語に含まれないのは？', o: ['アラビア語','ポルトガル語','スペイン語','ロシア語'], a: 'ポルトガル語' },
                { q: '「Château」はフランス語でどういう意味？', o: ['教会','城','庭園','図書館'], a: '城' },
                { q: 'シェイクスピアの作品でないのは？', o: ['ハムレット','リア王','ファウスト','マクベス'], a: 'ファウスト' },
                { q: '言語学で意味を研究する分野は？', o: ['音声学','統語論','意味論','語用論'], a: '意味論' },
                { q: '同済大学の校訓は？', o: ['自強不息・厚徳載物','同舟共済','博学篤志・切問近思','実事求是'], a: '同舟共済' },
                { q: 'インド・ヨーロッパ語族に属さないのは？', o: ['英語','フランス語','フィンランド語','ペルシア語'], a: 'フィンランド語' },
                { q: '翻訳理論で「動的等価」を提唱したのは？', o: ['ユージン・ナイダ','ピーター・ニューマーク','ロマーン・ヤーコブソン','ロレンス・ヴェヌティ'], a: 'ユージン・ナイダ' },
                { q: '日本語の「勉強」の意味は？', o: ['無理やり','学習','努力','試験'], a: '学習' },
                { q: '世界で最も多くの人が話す言語は？', o: ['英語','スペイン語','中国語','ヒンディー語'], a: '中国語' }
            ]
        }
    };

    function t(key) {
        var val = LOCALE[currentLang];
        var parts = key.split('.');
        for (var ti = 0; ti < parts.length; ti++) {
            if (val) val = val[parts[ti]];
        }
        if (val !== undefined && val !== null) return val;
        val = LOCALE.zh;
        for (var ti = 0; ti < parts.length; ti++) {
            if (val) val = val[parts[ti]];
        }
        return val !== undefined && val !== null ? val : key;
    }

    function setLanguage(lang) {
        if (!LOCALE[lang]) return;
        currentLang = lang;
        relangQuests();
        var u = LOCALE[lang].ui;
        var loadingEl = document.querySelector('#loading-screen > div:first-child');
        if (loadingEl) loadingEl.childNodes[0].textContent = u.loading;
        document.querySelector('.loading-sub').textContent = u.loadingSub;
        document.querySelector('#task-title').textContent = u.taskTitle;
        document.querySelector('#dialogue-continue').innerHTML = u.hintContinue;
        document.querySelector('#gate-form-title').textContent = u.gateTitle;
        document.querySelector('#gate-form-desc').textContent = u.gateDesc;
        var gateLabels = document.querySelectorAll('.gate-form-field label');
        if (gateLabels.length >= 2) {
            gateLabels[0].textContent = u.gateName;
            gateLabels[1].textContent = u.gateId;
        }
        var gateInputs = document.querySelectorAll('.gate-form-field input');
        if (gateInputs.length >= 2) {
            gateInputs[0].placeholder = u.gateNamePlc;
            gateInputs[1].placeholder = u.gateIdPlc;
        }
        document.querySelector('#gate-form-submit').textContent = u.gateSubmit;
        document.querySelector('#ending-panel h1').textContent = u.endingH1;
        document.querySelector('#ending-panel h2').textContent = u.endingH2;
        document.querySelector('#restart-btn').textContent = u.restart;
        if (engine) {
            if (engine.quizActive) {
                engine.quizActive = false;
                engine.el.quizOverlay.classList.remove('active');
            }
            engine.updateHUD();
            if (engine.el.levelupText) engine.el.levelupText.textContent = u.levelUp;
            var langBtn = document.querySelector('#lang-btn');
            if (langBtn) langBtn.textContent = lang === 'zh' ? 'EN/日本語' : lang === 'en' ? '中文/日本語' : '中文/EN';
        }
    }

    var exitRX = 60;
    var exitRY = 160;

    const SCENE_CONFIG = {
        schoolgate: {
            bg: '4d1195cfd520b572a3703e5d981be649.png',
            name: '同济大学校门',
            spawn: { x: 120, y: 500 },
            exit: { x: 760, y: 300, rx: exitRX, ry: exitRY },
            npc: {
                x: 400, y: 510,
                name: '保安',
                dialogue: '同学你好，进入校门请出示校园卡。\n没有带？请登记姓名和学号。',
                interactType: 'gateEntry'
            }
        },
        maosquare: {
            bg: '335db259586560d41306533ede9735d9.png',
            name: '毛主席像广场',
            spawn: { x: 120, y: 500 },
            exit: { x: 760, y: 300, rx: exitRX, ry: exitRY },
            npc: {
                x: 400, y: 460,
                name: '同学',
                dialogue: '——你在做什么？\n——正在给毛主席像献花。',
                interactType: 'dialogueOnly'
            },
            clickables: [
                {
                    x: 400, y: 350,
                    name: '毛主席像',
                    range: 50,
                    action: 'flowerOffering'
                }
            ]
        },
        entrance: {
            bg: 'entance.png.png',
            name: '外语楼正门',
            spawn: { x: 120, y: 500 },
            exit: { x: 760, y: 300, rx: exitRX, ry: exitRY },
            npc: {
                x: 400, y: 510,
                name: '辅导员',
                dialogue: '欢迎来到同济大学外国语学院。\n想成为知识达人，请完成第一场挑战。',
                reward: '学生证'
            }
        },
        classroom: {
            bg: 'classroom.png.png',
            name: '智慧教室',
            spawn: { x: 120, y: 500 },
            exit: { x: 760, y: 300, rx: exitRX, ry: exitRY },
            npc: {
                x: 400, y: 460,
                name: '授课教师',
                dialogue: '知识是成长的基础。\n完成课堂测试吧。',
                reward: '阅读徽章'
            }
        },
        studyroom: {
            bg: 'studyroom.png.png',
            name: '自习室',
            spawn: { x: 120, y: 500 },
            exit: { x: 760, y: 300, rx: exitRX, ry: exitRY },
            npc: {
                x: 267, y: 460,
                name: '学长',
                dialogue: '坚持学习的人，\n才能获得真正的成长。',
                reward: '知识徽章'
            }
        },
        garden: {
            bg: 'garden.png.png',
            name: '杨咏曼楼花园',
            spawn: { x: 120, y: 500 },
            exit: { x: 760, y: 300, rx: exitRX, ry: exitRY },
            npc: {
                x: 400, y: 510,
                name: '院长',
                dialogue: '恭喜来到最终试炼！\n完成最后挑战。',
                reward: '外语楼传奇称号'
            }
        },
        graduation: {
            bg: '6833c311debca4ca57054a23fe3b9bd2.jpg',
            name: '毕业典礼',
            spawn: { x: 400, y: 540 },
            exit: null,
            npc: {
                x: 400, y: 440,
                name: '郭老师',
                dialogue: '恭喜你同学，你已经顺利通过了本地化这门课程，你们小组的分数是——100分！\n恭喜你从【译界菜鸟】晋升【翻译新星】！',
                interactType: 'graduationEnding'
            }
        }
    };

    const SCENE_QUESTIONS = {
        schoolgate: [],
        maosquare: [],
        entrance: [0, 1],
        classroom: [2, 3, 4],
        studyroom: [5, 6, 7],
        garden: [8, 9],
        graduation: []
    };

    const NPC_IMAGE_FILES = {
        schoolgate: 'assets/characters/保安.png',
        entrance: 'assets/characters/辅导员.png',
        classroom: 'assets/characters/校长.png',
        studyroom: 'assets/characters/学长.png',
        garden: 'assets/characters/院长.png',
        graduation: 'assets/characters/郭老师.png'
    };

    const LEVELS = [
        { level: 1, exp: 0 },
        { level: 2, exp: 20 },
        { level: 3, exp: 50 },
        { level: 4, exp: 80 },
        { level: 5, exp: 100 }
    ];

    const ACHIEVEMENT_DEFS = {
        flowerOffering: { name: '致敬伟人', description: '向毛主席像献花', hidden: true }
    };

    // ==================== SOUND MANAGER ====================

    function SoundManager() {
        this.ctx = null;
        try {
            this.ctx = new (window.AudioContext || window.webkitAudioContext)();
        } catch (e) {}
    }

    SoundManager.prototype.play = function (type) {
        if (!this.ctx) return;
        try {
            var osc = this.ctx.createOscillator();
            var gain = this.ctx.createGain();
            osc.connect(gain);
            gain.connect(this.ctx.destination);
            var t = this.ctx.currentTime;
            switch (type) {
                case 'dialogue':
                    osc.frequency.value = 660;
                    gain.gain.setValueAtTime(0.18, t);
                    gain.gain.exponentialRampToValueAtTime(0.001, t + 0.15);
                    osc.start(t); osc.stop(t + 0.15);
                    break;
                case 'success':
                    osc.frequency.setValueAtTime(523, t);
                    osc.frequency.setValueAtTime(659, t + 0.1);
                    osc.frequency.setValueAtTime(784, t + 0.2);
                    gain.gain.setValueAtTime(0.25, t);
                    gain.gain.exponentialRampToValueAtTime(0.001, t + 0.4);
                    osc.start(t); osc.stop(t + 0.4);
                    break;
                case 'correct':
                    osc.frequency.setValueAtTime(440, t);
                    osc.frequency.setValueAtTime(554, t + 0.08);
                    osc.frequency.setValueAtTime(659, t + 0.16);
                    gain.gain.setValueAtTime(0.2, t);
                    gain.gain.exponentialRampToValueAtTime(0.001, t + 0.35);
                    osc.start(t); osc.stop(t + 0.35);
                    break;
                case 'wrong':
                    osc.type = 'sawtooth';
                    osc.frequency.value = 180;
                    gain.gain.setValueAtTime(0.14, t);
                    gain.gain.exponentialRampToValueAtTime(0.001, t + 0.3);
                    osc.start(t); osc.stop(t + 0.3);
                    break;
                case 'levelup':
                    osc.frequency.setValueAtTime(523, t);
                    osc.frequency.setValueAtTime(659, t + 0.12);
                    osc.frequency.setValueAtTime(784, t + 0.24);
                    osc.frequency.setValueAtTime(1047, t + 0.36);
                    gain.gain.setValueAtTime(0.22, t);
                    gain.gain.exponentialRampToValueAtTime(0.001, t + 0.6);
                    osc.start(t); osc.stop(t + 0.6);
                    break;
                case 'achievement':
                    osc.frequency.setValueAtTime(659, t);
                    osc.frequency.setValueAtTime(784, t + 0.15);
                    osc.frequency.setValueAtTime(988, t + 0.3);
                    osc.frequency.setValueAtTime(1319, t + 0.45);
                    gain.gain.setValueAtTime(0.22, t);
                    gain.gain.exponentialRampToValueAtTime(0.001, t + 0.75);
                    osc.start(t); osc.stop(t + 0.75);
                    break;
                case 'transition':
                    osc.type = 'triangle';
                    osc.frequency.setValueAtTime(300, t);
                    osc.frequency.exponentialRampToValueAtTime(800, t + 0.3);
                    gain.gain.setValueAtTime(0.16, t);
                    gain.gain.exponentialRampToValueAtTime(0.001, t + 0.4);
                    osc.start(t); osc.stop(t + 0.4);
                    break;
                case 'celebration':
                    var o2 = this.ctx.createOscillator();
                    var g2 = this.ctx.createGain();
                    o2.connect(g2); g2.connect(this.ctx.destination);
                    var o3 = this.ctx.createOscillator();
                    var g3 = this.ctx.createGain();
                    o3.connect(g3); g3.connect(this.ctx.destination);
                    var o4 = this.ctx.createOscillator();
                    var g4 = this.ctx.createGain();
                    o4.connect(g4); g4.connect(this.ctx.destination);
                    o2.type = 'triangle'; o3.type = 'sawtooth'; o4.type = 'square';
                    var v1 = 0.16, v2 = 0.1, v3 = 0.05, v4 = 0.03;
                    gain.gain.setValueAtTime(v1, t);
                    g2.gain.setValueAtTime(v2, t);
                    g3.gain.setValueAtTime(v3, t);
                    g4.gain.setValueAtTime(v4, t);
                    osc.frequency.setValueAtTime(523, t);
                    osc.frequency.setValueAtTime(659, t + 0.12);
                    osc.frequency.setValueAtTime(784, t + 0.24);
                    osc.frequency.setValueAtTime(1047, t + 0.36);
                    osc.frequency.setValueAtTime(1319, t + 0.48);
                    osc.frequency.setValueAtTime(1568, t + 0.6);
                    osc.frequency.setValueAtTime(2093, t + 0.72);
                    o2.frequency.setValueAtTime(262, t);
                    o2.frequency.setValueAtTime(330, t + 0.12);
                    o2.frequency.setValueAtTime(392, t + 0.24);
                    o2.frequency.setValueAtTime(523, t + 0.36);
                    o2.frequency.setValueAtTime(659, t + 0.48);
                    o2.frequency.setValueAtTime(784, t + 0.6);
                    o2.frequency.setValueAtTime(1047, t + 0.72);
                    o3.frequency.setValueAtTime(392, t);
                    o3.frequency.setValueAtTime(494, t + 0.12);
                    o3.frequency.setValueAtTime(587, t + 0.24);
                    o3.frequency.setValueAtTime(784, t + 0.36);
                    o3.frequency.setValueAtTime(988, t + 0.48);
                    o3.frequency.setValueAtTime(1175, t + 0.6);
                    o3.frequency.setValueAtTime(1568, t + 0.72);
                    o4.frequency.setValueAtTime(659, t);
                    o4.frequency.setValueAtTime(784, t + 0.12);
                    o4.frequency.setValueAtTime(988, t + 0.24);
                    o4.frequency.setValueAtTime(1175, t + 0.36);
                    o4.frequency.setValueAtTime(1568, t + 0.48);
                    o4.frequency.setValueAtTime(1760, t + 0.6);
                    o4.frequency.setValueAtTime(2637, t + 0.72);
                    var endV = 0.001;
                    gain.gain.exponentialRampToValueAtTime(endV, t + 1.0);
                    g2.gain.exponentialRampToValueAtTime(endV, t + 1.05);
                    g3.gain.exponentialRampToValueAtTime(endV, t + 1.0);
                    g4.gain.exponentialRampToValueAtTime(endV, t + 0.9);
                    osc.start(t); osc.stop(t + 1.0);
                    o2.start(t); o2.stop(t + 1.05);
                    o3.start(t); o3.stop(t + 1.0);
                    o4.start(t); o4.stop(t + 0.9);
                    break;
            }
        } catch (e) {}
    };

    SoundManager.prototype.bgmPlaying = false;
    SoundManager.prototype.bgmTimer = null;

    SoundManager.prototype.startBGM = function () {
        if (!this.ctx || this.bgmPlaying) return;
        if (this.ctx.state === 'suspended') this.ctx.resume();
        this.bgmPlaying = true;
        this._scheduleBGM();
    };

    SoundManager.prototype.stopBGM = function () {
        this.bgmPlaying = false;
        if (this.bgmTimer) {
            clearTimeout(this.bgmTimer);
            this.bgmTimer = null;
        }
    };

    SoundManager.prototype._bgmTone = function (freq, dur, type, vol, st) {
        try {
            var osc = this.ctx.createOscillator();
            var gain = this.ctx.createGain();
            osc.connect(gain);
            gain.connect(this.ctx.destination);
            osc.type = type;
            osc.frequency.setValueAtTime(freq, st);
            gain.gain.setValueAtTime(vol, st);
            gain.gain.exponentialRampToValueAtTime(0.001, st + dur);
            osc.start(st);
            osc.stop(st + dur);
        } catch (e) {}
    };

    SoundManager.prototype._bgmNoise = function (dur, vol, st) {
        try {
            var buf = this.ctx.createBuffer(1, this.ctx.sampleRate * dur, this.ctx.sampleRate);
            var d = buf.getChannelData(0);
            for (var i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
            var src = this.ctx.createBufferSource();
            src.buffer = buf;
            var g = this.ctx.createGain();
            src.connect(g);
            g.connect(this.ctx.destination);
            g.gain.setValueAtTime(vol, st);
            g.gain.exponentialRampToValueAtTime(0.001, st + dur);
            src.start(st);
        } catch (e) {}
    };

    SoundManager.prototype._scheduleBGM = function () {
        if (!this.bgmPlaying || !this.ctx) return;
        var bpm = 128;
        var beat = 60 / bpm;
        var t = this.ctx.currentTime + 0.03;
        var self = this;
        var chords = [[262,330,392],[294,349,440],[349,440,523],[392,494,587]];
        var bassN = [262, 294, 349, 392];
        for (var b = 0; b < 16; b++) {
            var ci = Math.floor(b / 4);
            var ni = b % 4;
            var st = t + b * beat;
            if (ni === 0 || ni === 2) this._bgmTone(bassN[ci], beat * 0.7, 'triangle', 0.055, st);
            var arp = chords[ci];
            var pat = [arp[0], arp[2], arp[1], arp[2]];
            this._bgmTone(pat[ni], beat * 0.25, 'square', 0.025, st);
            this._bgmNoise(beat * 0.04, 0.014, st);
        }
        this.bgmTimer = setTimeout(function () { self._scheduleBGM(); }, 16 * beat * 1000 - 40);
    };

    SoundManager.prototype.resume = function () {
        if (this.ctx && this.ctx.state === 'suspended') {
            this.ctx.resume();
        }
    };

    const SAVE_KEY = 'tongji_adventure_save';

    // ==================== EMBEDDED QUESTIONS (fallback) ====================

    var QUESTIONS = [];

    function relangQuests() {
        var qs = LOCALE[currentLang] ? LOCALE[currentLang].quests : LOCALE.zh.quests;
        QUESTIONS = [];
        for (var qi = 0; qi < qs.length; qi++) {
            QUESTIONS.push({
                question: qs[qi].q,
                options: qs[qi].o.slice(),
                answer: qs[qi].a
            });
        }
    }

    async function loadQuestions() {
        relangQuests();
    }

    // ==================== GAME STATE ====================

    function createGameState() {
        return {
            level: 1,
            exp: 0,
            currentScene: 'schoolgate',
            completedQuestions: [],
            playerName: '',
            studentId: '',
            achievements: [],
            sceneFlags: {},
            save: function () {
                try {
                    localStorage.setItem(SAVE_KEY, JSON.stringify({
                        level: this.level,
                        exp: this.exp,
                        currentScene: this.currentScene,
                        completedQuestions: this.completedQuestions,
                        playerName: this.playerName,
                        studentId: this.studentId,
                        achievements: this.achievements,
                        sceneFlags: this.sceneFlags
                    }));
                } catch (e) { /* ignore */ }
            },
            load: function () {
                try {
                    var data = localStorage.getItem(SAVE_KEY);
                    if (!data) return false;
                    var d = JSON.parse(data);
                    this.level = d.level || 1;
                    this.exp = d.exp || 0;
                    this.currentScene = d.currentScene || 'schoolgate';
                    this.completedQuestions = d.completedQuestions || [];
                    this.playerName = d.playerName || '';
                    this.studentId = d.studentId || '';
                    this.achievements = d.achievements || [];
                    this.sceneFlags = d.sceneFlags || {};
                    return true;
                } catch (e) { return false; }
            },
            clear: function () {
                try { localStorage.removeItem(SAVE_KEY); } catch (e) { /* ignore */ }
            },
            getLevelInfo: function () {
                var info = LEVELS[0];
                for (var i = LEVELS.length - 1; i >= 0; i--) {
                    if (this.exp >= LEVELS[i].exp) { info = LEVELS[i]; break; }
                }
                this.level = info.level;
                return info;
            },
            getExpProgress: function () {
                var cur = this.getLevelInfo();
                var idx = LEVELS.findIndex(function (l) { return l.level === cur.level; });
                if (idx >= LEVELS.length - 1) return 1;
                var next = LEVELS[idx + 1];
                return Math.min((this.exp - cur.exp) / (next.exp - cur.exp), 1);
            },
            addExp: function (amount) {
                this.exp += amount;
                var oldLevel = this.level;
                this.getLevelInfo();
                return this.level > oldLevel;
            },
            isQuestionCompleted: function (qid) {
                return this.completedQuestions.indexOf(qid) !== -1;
            },
            completeQuestion: function (qid) {
                if (this.completedQuestions.indexOf(qid) === -1) {
                    this.completedQuestions.push(qid);
                }
            },
            getSceneQuestions: function (key) {
                return SCENE_QUESTIONS[key] || [];
            },
            areSceneQuestionsComplete: function (key) {
                var qs = this.getSceneQuestions(key);
                for (var i = 0; i < qs.length; i++) {
                    if (!this.isQuestionCompleted(qs[i])) return false;
                }
                return true;
            },
            getNextScene: function () {
                var idx = SCENE_KEYS.indexOf(this.currentScene);
                if (idx >= 0 && idx < SCENE_KEYS.length - 1) return SCENE_KEYS[idx + 1];
                return null;
            },
            getTotalQuestions: function () {
                return QUESTIONS.length;
            },
            getCorrectCount: function () {
                return this.completedQuestions.length;
            },
            getAccuracy: function () {
                var total = this.getTotalQuestions();
                return total === 0 ? 0 : Math.round(this.getCorrectCount() / total * 100);
            },
            isAllComplete: function () {
                return this.completedQuestions.length >= this.getTotalQuestions();
            }
        };
    }

    // ==================== SPRITE LOADING & GENERATION ====================

    function createCharacterSprite(w, h, pixels) {
        var c = document.createElement('canvas');
        c.width = w;
        c.height = h;
        var ctx = c.getContext('2d');
        for (var i = 0; i < pixels.length; i++) {
            var p = pixels[i];
            ctx.fillStyle = p.color;
            ctx.fillRect(p.x, p.y, p.w || 1, p.h || 1);
        }
        return c;
    }

    function generatePlayerSprite(frame) {
        var p = [];
        var legOffset = (frame === 1) ? 1 : 0;
        p.push({ x: 10, y: 0, w: 12, h: 6, color: '#5c3317' });
        p.push({ x: 8, y: 3, w: 16, h: 4, color: '#5c3317' });
        p.push({ x: 10, y: 7, w: 12, h: 10, color: '#ffd5b4' });
        p.push({ x: 12, y: 10, w: 3, h: 2, color: '#000' });
        p.push({ x: 19, y: 10, w: 3, h: 2, color: '#000' });
        p.push({ x: 14, y: 14, w: 4, h: 1, color: '#c4876a' });
        p.push({ x: 8, y: 17, w: 16, h: 12, color: '#3a6ea5' });
        p.push({ x: 4, y: 18, w: 5, h: 8, color: '#ffd5b4' });
        p.push({ x: 23, y: 18, w: 5, h: 8, color: '#ffd5b4' });
        p.push({ x: 9, y: 29, w: 6, h: 8, color: '#2c4a6e' });
        p.push({ x: 17 + legOffset, y: 29, w: 6, h: 8, color: '#2c4a6e' });
        p.push({ x: 8, y: 37, w: 7, h: 4, color: '#4a3728' });
        p.push({ x: 17 + legOffset, y: 37, w: 7, h: 4, color: '#4a3728' });
        return createCharacterSprite(32, 42, p);
    }

    function generateNPCSprite(color) {
        var p = [];
        p.push({ x: 9, y: 0, w: 14, h: 6, color: '#4a4a4a' });
        p.push({ x: 7, y: 3, w: 18, h: 4, color: '#4a4a4a' });
        p.push({ x: 10, y: 7, w: 12, h: 10, color: '#ffd5b4' });
        p.push({ x: 12, y: 10, w: 3, h: 2, color: '#000' });
        p.push({ x: 19, y: 10, w: 3, h: 2, color: '#000' });
        p.push({ x: 14, y: 14, w: 4, h: 1, color: '#c4876a' });
        p.push({ x: 8, y: 17, w: 16, h: 12, color: color || '#6688aa' });
        p.push({ x: 4, y: 18, w: 5, h: 8, color: '#ffd5b4' });
        p.push({ x: 23, y: 18, w: 5, h: 8, color: '#ffd5b4' });
        p.push({ x: 9, y: 29, w: 6, h: 8, color: '#444' });
        p.push({ x: 17, y: 29, w: 6, h: 8, color: '#444' });
        p.push({ x: 8, y: 37, w: 7, h: 4, color: '#333' });
        p.push({ x: 17, y: 37, w: 7, h: 4, color: '#333' });
        return createCharacterSprite(32, 42, p);
    }

    function generatePlayerSprites() {
        return {
            stand: generatePlayerSprite(0),
            walk1: generatePlayerSprite(0),
            walk2: generatePlayerSprite(1)
        };
    }

    function loadImage(src) {
        return new Promise(function (resolve) {
            var img = new Image();
            img.onload = function () { resolve(img); };
            img.onerror = function () { resolve(null); };
            img.src = src;
        });
    }

    function chromaKeyImage(img, threshold) {
        threshold = threshold || 100;
        var c = document.createElement('canvas');
        c.width = img.width;
        c.height = img.height;
        var ctx = c.getContext('2d');
        ctx.drawImage(img, 0, 0);
        var imageData = ctx.getImageData(0, 0, c.width, c.height);
        var data = imageData.data;
        for (var ci = 3; ci < data.length; ci += 4) {
            if (data[ci] < 255) return c;
        }
        function sampleColor(x, y) {
            var idx = (y * c.width + x) * 4;
            return { r: data[idx], g: data[idx + 1], b: data[idx + 2] };
        }
        var corners = [
            sampleColor(0, 0),
            sampleColor(c.width - 1, 0),
            sampleColor(0, c.height - 1),
            sampleColor(c.width - 1, c.height - 1)
        ];
        var bgR = 0, bgG = 0, bgB = 0;
        for (var i = 0; i < corners.length; i++) {
            bgR += corners[i].r;
            bgG += corners[i].g;
            bgB += corners[i].b;
        }
        bgR = Math.round(bgR / 4);
        bgG = Math.round(bgG / 4);
        bgB = Math.round(bgB / 4);
        for (var i = 0; i < data.length; i += 4) {
            var dr = data[i] - bgR;
            var dg = data[i + 1] - bgG;
            var db = data[i + 2] - bgB;
            var dist = Math.sqrt(dr * dr + dg * dg + db * db);
            var mn = Math.min(data[i], data[i + 1], data[i + 2]);
            if (dist < threshold || mn > 232) {
                data[i + 3] = 0;
            }
        }
        ctx.putImageData(imageData, 0, 0);
        return c;
    }

    function loadCharacterImage(src) {
        return loadImage(src).then(function (img) {
            if (!img) return null;
            try {
                return chromaKeyImage(img);
            } catch (e) {
                console.warn('[游戏] 抠图失败，使用原图', e);
                return img;
            }
        });
    }

    // ==================== GAME ENGINE ====================

    function GameEngine() {
        this.canvas = document.getElementById('game-canvas');
        this.ctx = this.canvas.getContext('2d');
        this.state = createGameState();
        this.backgrounds = {};
        this.playerSprites = null;
        this.npcSprite = null;
        this.sceneKey = 'schoolgate';
        this.player = { x: 0, y: 0 };
        this.keys = {};
        this.animFrame = 0;
        this.animTimer = 0;
        this.running = false;
        this.quizActive = false;
        this.dialogueActive = false;
        this.gateFormActive = false;
        this.lastTime = 0;
        this.bgLoaded = {};
        this.transitioning = false;
        this.endingShown = false;
        this.particles = [];
        this.fireworksActive = false;
        this.fireworkTimer = 0;
        this.externalPlayerImg = null;
        this.externalNpcImg = null;
        this.npcSceneImages = {};
        this.sound = new SoundManager();

        this.el = {
            loading: document.getElementById('loading-screen'),
            level: document.getElementById('level-display'),
            expBar: document.getElementById('exp-bar-fill'),
            expText: document.getElementById('exp-text'),
            taskTitle: document.getElementById('task-title'),
            taskText: document.getElementById('task-text'),
            interactHint: document.getElementById('interact-hint'),
            quizOverlay: document.getElementById('quiz-overlay'),
            quizProgress: document.getElementById('quiz-progress'),
            quizQuestion: document.getElementById('quiz-question'),
            quizOptions: document.getElementById('quiz-options'),
            quizFeedback: document.getElementById('quiz-feedback'),
            dialogueOverlay: document.getElementById('dialogue-overlay'),
            dialogueName: document.getElementById('dialogue-npc-name'),
            dialogueText: document.getElementById('dialogue-text'),
            dialogueContinue: document.getElementById('dialogue-continue'),
            notification: document.getElementById('notification'),
            levelupOverlay: document.getElementById('levelup-overlay'),
            levelupText: document.getElementById('levelup-text'),
            levelupDetail: document.getElementById('levelup-detail'),
            endingOverlay: document.getElementById('ending-overlay'),
            endingStats: document.getElementById('ending-stats'),
            endingTitle: document.getElementById('ending-title-final'),
            restartBtn: document.getElementById('restart-btn'),
            gateFormOverlay: document.getElementById('gate-form-overlay'),
            gateFormName: document.getElementById('gate-form-name'),
            gateFormId: document.getElementById('gate-form-id'),
            gateFormSubmit: document.getElementById('gate-form-submit'),
            gateFormError: document.getElementById('gate-form-error')
        };
    }

    GameEngine.prototype.loadCharacterImages = async function () {
        var self = this;
        var playerImg = await loadCharacterImage('assets/characters/player.png');
        if (playerImg) {
            this.externalPlayerImg = playerImg;
            console.log('[游戏] 已加载外部玩家图片');
        }
        for (var key in NPC_IMAGE_FILES) {
            if (NPC_IMAGE_FILES.hasOwnProperty(key)) {
                var npcImg = await loadCharacterImage(NPC_IMAGE_FILES[key]);
                if (npcImg) {
                    self.npcSceneImages[key] = npcImg;
                    console.log('[游戏] 已加载NPC图片: ' + NPC_IMAGE_FILES[key]);
                }
            }
        }
    };

    GameEngine.prototype.init = async function () {
        await loadQuestions();
        this.playerSprites = generatePlayerSprites();
        this.npcSprite = generateNPCSprite('#6688aa');
        this.initNPCSprites();
        await this.loadCharacterImages();
        var hasSave = this.state.load();
        if (hasSave && this.state.isAllComplete()) {
            this.sceneKey = this.state.currentScene;
        } else if (hasSave) {
            this.sceneKey = this.state.currentScene;
        } else {
            this.sceneKey = 'schoolgate';
        }
        this.player.x = SCENE_CONFIG[this.sceneKey].spawn.x;
        this.player.y = SCENE_CONFIG[this.sceneKey].spawn.y;
        var self = this;
        document.addEventListener('keydown', function (e) {
            self.sound.resume();
            self.sound.startBGM();
            var key = e.key.toLowerCase();
            self.keys[key] = true;
            if (['w', 'a', 's', 'd', 'e'].indexOf(key) !== -1) e.preventDefault();
            if (key === 'e') {
                if (self.dialogueActive) {
                    self.onDialogueContinue();
                } else if (self.gateFormActive) {
                    // let form handle keys
                } else {
                    self.onInteractKey();
                }
            }
            if (key === 'r' && !self.quizActive && !self.gateFormActive) {
                self.restartGame();
            }
        });
        document.addEventListener('keyup', function (e) {
            self.keys[e.key.toLowerCase()] = false;
        });

        this.canvas.addEventListener('click', function (e) {
            self.sound.resume();
            self.sound.startBGM();
            self.handleCanvasClick(e);
        });

        this.el.gateFormSubmit.addEventListener('click', function () {
            self.sound.resume();
            self.sound.startBGM();
            self.handleGateSubmit();
        });
        this.el.gateFormName.addEventListener('keydown', function (e) {
            if (e.key === 'Enter') {
                e.preventDefault();
                self.el.gateFormId.focus();
            }
        });
        this.el.gateFormId.addEventListener('keydown', function (e) {
            if (e.key === 'Enter') {
                e.preventDefault();
                self.handleGateSubmit();
            }
        });

        var restartHudBtn = document.getElementById('restart-hud-btn');
        if (restartHudBtn) {
            restartHudBtn.addEventListener('click', function () {
                self.sound.resume();
                self.restartGame();
            });
        }

        var langBtn = document.getElementById('lang-btn');
        if (langBtn) {
            langBtn.addEventListener('click', function () {
                self.sound.resume();
                var langs = ['zh', 'en', 'ja'];
                var idx = langs.indexOf(currentLang);
                var nextLang = langs[(idx + 1) % langs.length];
                setLanguage(nextLang);
            });
        }

        setLanguage('zh');
        this.running = true;
        this.lastTime = performance.now();
        await this.loadSceneBackgrounds();
        this.hideLoading();
        this.gameLoop(performance.now());
    };

    GameEngine.prototype.hideLoading = function () {
        var el = this.el.loading;
        el.classList.add('hidden');
        setTimeout(function () { el.style.display = 'none'; }, 600);
    };

    GameEngine.prototype.loadSceneBackgrounds = function () {
        var self = this;
        var promises = SCENE_KEYS.map(function (key) {
            var bgFile = SCENE_CONFIG[key].bg;
            if (!bgFile) { self.bgLoaded[key] = true; return Promise.resolve(); }
            return new Promise(function (resolve) {
                var img = new Image();
                img.onload = function () {
                    self.backgrounds[key] = img;
                    self.bgLoaded[key] = true;
                    resolve();
                };
                img.onerror = function () {
                    console.warn('[游戏] 无法加载背景: ' + bgFile);
                    self.bgLoaded[key] = false;
                    resolve();
                };
                img.src = 'assets/backgrounds/' + bgFile;
            });
        });
        return Promise.all(promises);
    };

    GameEngine.prototype.gameLoop = function (now) {
        if (!this.running) return;
        var dt = Math.min((now - this.lastTime) / 1000, 0.05);
        this.lastTime = now;
        this.update(dt);
        this.render();
        var self = this;
        requestAnimationFrame(function (t) { self.gameLoop(t); });
    };

    GameEngine.prototype.update = function (dt) {
        if (this.quizActive || this.dialogueActive || this.gateFormActive) return;
        var speed = CONFIG.PLAYER_SPEED;
        var vx = 0, vy = 0;
        if (this.keys['a']) vx -= 1;
        if (this.keys['d']) vx += 1;
        if (this.keys['w']) vy -= 1;
        if (this.keys['s']) vy += 1;
        if (vx !== 0 && vy !== 0) {
            vx *= 0.707;
            vy *= 0.707;
        }
        this.player.x += vx * speed * dt;
        this.player.y += vy * speed * dt;
        this.player.x = Math.max(16, Math.min(CONFIG.W - 16, this.player.x));
        this.player.y = Math.max(16, Math.min(CONFIG.H - 16, this.player.y));
        if (vx !== 0 || vy !== 0) {
            this.animTimer += dt;
            if (this.animTimer > 0.2) {
                this.animTimer = 0;
                this.animFrame = this.animFrame === 0 ? 1 : 0;
            }
        } else {
            this.animFrame = 0;
            this.animTimer = 0;
        }
        var cfg = SCENE_CONFIG[this.sceneKey];
        var nearNpc = false;
        if (cfg && cfg.npc) {
            var dx = this.player.x - cfg.npc.x;
            var dy = this.player.y - cfg.npc.y;
            var dist = Math.sqrt(dx * dx + dy * dy);
            nearNpc = dist < CONFIG.NPC_RANGE;
        }
        var nearClickable = false;
        var clickableHint = '';
        if (cfg && cfg.clickables) {
            for (var ci = 0; ci < cfg.clickables.length; ci++) {
                var cl = cfg.clickables[ci];
                var cdx = this.player.x - cl.x;
                var cdy = this.player.y - cl.y;
                var cdist = Math.sqrt(cdx * cdx + cdy * cdy);
                if (cdist < (cl.range || 50)) {
                    nearClickable = true;
                    if (cl.action === 'flowerOffering' && currentLang === 'zh' && this.state.achievements.indexOf('flowerOffering') === -1) {
                        clickableHint = t('achievements.0');
                    } else if (cl.action === 'flowerOffering' && currentLang === 'zh') {
                        clickableHint = t('ui.offered');
                    }
                    break;
                }
            }
        }
        if (nearClickable && clickableHint) {
            this.el.interactHint.textContent = clickableHint;
            this.el.interactHint.classList.add('visible');
        } else if (nearNpc) {
            this.el.interactHint.innerHTML = t('ui.hintNpc');
            this.el.interactHint.classList.add('visible');
        } else {
            this.el.interactHint.classList.remove('visible');
        }
        if (cfg && cfg.exit) {
            var ex = cfg.exit.x, ey = cfg.exit.y;
            var rx = cfg.exit.rx || 60, ry = cfg.exit.ry || 160;
            var pdx = (this.player.x - ex) / rx;
            var pdy = (this.player.y - ey) / ry;
            if (pdx * pdx + pdy * pdy <= 1) {
                this.handleExit();
            }
        }
        this.updateHUD();
        if (this.fireworksActive) {
            this.fireworkTimer += dt;
            if (this.fireworkTimer > 0.4) {
                this.fireworkTimer = 0;
                this.addFireworkBurst();
            }
            for (var pi = this.particles.length - 1; pi >= 0; pi--) {
                var pp = this.particles[pi];
                pp.x += pp.vx * dt;
                pp.y += pp.vy * dt;
                pp.vy += 120 * dt;
                pp.life -= pp.decay * dt;
                if (pp.life <= 0) this.particles.splice(pi, 1);
            }
        }
    };

    GameEngine.prototype.initNPCSprites = function () {
        this.npcSprites = {};
        var colors = {
            schoolgate: '#445566',
            maosquare: '#6688aa',
            entrance: '#5588aa',
            classroom: '#6688aa',
            studyroom: '#668855',
            garden: '#8866aa',
            graduation: '#cc8844'
        };
        for (var key in colors) {
            if (colors.hasOwnProperty(key)) {
                this.npcSprites[key] = generateNPCSprite(colors[key]);
            }
        }
    };

    GameEngine.prototype.render = function () {
        var ctx = this.ctx;
        var W = CONFIG.W, H = CONFIG.H;
        ctx.clearRect(0, 0, W, H);
        var bg = this.backgrounds[this.sceneKey];
        if (bg) {
            var scale = Math.max(W / bg.width, H / bg.height);
            var bw = bg.width * scale;
            var bh = bg.height * scale;
            var bx = (W - bw) / 2;
            var by = (H - bh) / 2;
            ctx.imageSmoothingEnabled = false;
            ctx.drawImage(bg, bx, by, bw, bh);
        } else if (this.sceneKey === 'graduation') {
            var grad = ctx.createLinearGradient(0, 0, 0, H);
            grad.addColorStop(0, '#1a0533');
            grad.addColorStop(0.4, '#2d1b4e');
            grad.addColorStop(0.7, '#1a1a2e');
            grad.addColorStop(1, '#0d0d1a');
            ctx.fillStyle = grad;
            ctx.fillRect(0, 0, W, H);
            if (!this.endingShown) {
                ctx.fillStyle = 'rgba(255, 215, 0, 0.03)';
                for (var si = 0; si < 40; si++) {
                    var sx = (si * 137 + 50) % W;
                    var sy = (si * 97 + 20) % (H * 0.6);
                    ctx.beginPath();
                    ctx.arc(sx, sy, 1 + (si % 3), 0, Math.PI * 2);
                    ctx.fill();
                }
            }
        } else {
            ctx.fillStyle = '#222';
            ctx.fillRect(0, 0, W, H);
            ctx.fillStyle = '#666';
            ctx.font = '16px "Microsoft YaHei", sans-serif';
            ctx.textAlign = 'center';
            ctx.fillText(t('ui.loadingBg'), W / 2, H / 2);
        }
        var nearNpc = false;
        var cfg = SCENE_CONFIG[this.sceneKey];
        if (cfg && cfg.npc) {
            var dx = this.player.x - cfg.npc.x;
            var dy = this.player.y - cfg.npc.y;
            nearNpc = Math.sqrt(dx * dx + dy * dy) < CONFIG.NPC_RANGE;
        }
        function drawCharacter(img, cx, groundY, targetH, smooth) {
            if (!img) return;
            var scale = targetH / img.height;
            var cw = Math.round(img.width * scale);
            var ch = Math.round(img.height * scale);
            ctx.imageSmoothingEnabled = smooth === true;
            ctx.drawImage(img, Math.round(cx - cw / 2), groundY - ch, cw, ch);
        }
        if (cfg && cfg.npc) {
            ctx.fillStyle = 'rgba(0,0,0,0.25)';
            ctx.beginPath();
            ctx.ellipse(cfg.npc.x, cfg.npc.y + 8, 20, 6, 0, 0, Math.PI * 2);
            ctx.fill();
            if (nearNpc) {
                ctx.shadowColor = '#ffee88';
                ctx.shadowBlur = 18;
            }
            var extNpcImg = this.npcSceneImages[this.sceneKey];
            if (extNpcImg) {
                drawCharacter(extNpcImg, cfg.npc.x, cfg.npc.y, 120, true);
            } else {
                var npcImg = this.npcSprites[this.sceneKey] || this.npcSprite;
                ctx.drawImage(npcImg, cfg.npc.x - 16, cfg.npc.y - 42);
            }
            ctx.shadowBlur = 0;
            ctx.fillStyle = 'rgba(0,0,0,0.5)';
            ctx.fillRect(cfg.npc.x - 30, cfg.npc.y - 48, 60, 16);
            ctx.fillStyle = '#fff';
            ctx.font = '11px "Microsoft YaHei", sans-serif';
            ctx.textAlign = 'center';
            ctx.fillText(t('npcs.' + this.sceneKey), cfg.npc.x, cfg.npc.y - 36);
            ctx.fillStyle = nearNpc ? '#ffdd44' : '#ffee88';
            ctx.beginPath();
            ctx.arc(cfg.npc.x, cfg.npc.y - 4, nearNpc ? 5 : 3, 0, Math.PI * 2);
            ctx.fill();
        }
        ctx.fillStyle = 'rgba(0,0,0,0.25)';
        ctx.beginPath();
        ctx.ellipse(this.player.x, this.player.y + 8, 18, 5, 0, 0, Math.PI * 2);
        ctx.fill();
        if (this.externalPlayerImg) {
            drawCharacter(this.externalPlayerImg, this.player.x, this.player.y, 120);
        } else {
            var sprite = this.animFrame === 0 ? this.playerSprites.stand : this.playerSprites.walk2;
            ctx.drawImage(sprite, this.player.x - 16, this.player.y - 42);
        }
        if (cfg && cfg.exit) {
            var canExit = true;
            if (this.sceneKey === 'schoolgate') {
                canExit = !!this.state.sceneFlags['schoolgateRegistered'];
            }
            var pulse = Math.sin(performance.now() / 300) * 0.2 + 0.8;
            var ex = cfg.exit.x, ey = cfg.exit.y;
            var rx = cfg.exit.rx || 60, ry = cfg.exit.ry || 160;
            ctx.fillStyle = canExit
                ? 'rgba(68, 255, 136, ' + (0.08 * pulse) + ')'
                : 'rgba(255, 100, 100, ' + (0.06 * pulse) + ')';
            ctx.beginPath();
            ctx.ellipse(ex, ey, rx, ry, 0, 0, Math.PI * 2);
            ctx.fill();
            ctx.strokeStyle = canExit ? 'rgba(68, 255, 136, 0.3)' : 'rgba(255, 100, 100, 0.25)';
            ctx.lineWidth = 1.5;
            ctx.setLineDash([4, 6]);
            ctx.beginPath();
            ctx.ellipse(ex, ey, rx, ry, 0, 0, Math.PI * 2);
            ctx.stroke();
            ctx.setLineDash([]);
            ctx.fillStyle = canExit ? '#8f8' : '#f88';
            ctx.font = 'bold 13px "Microsoft YaHei", sans-serif';
            ctx.textAlign = 'center';
            ctx.fillText('▶ 出口', ex, ey - ry - 16);
        }
        if (cfg && cfg.clickables) {
            for (var ci = 0; ci < cfg.clickables.length; ci++) {
                var cl = cfg.clickables[ci];
                if (cl.action === 'flowerOffering' && currentLang !== 'zh') continue;
                var pulse2 = Math.sin(performance.now() / 400) * 0.3 + 0.7;
                ctx.fillStyle = 'rgba(218, 165, 32, ' + (0.1 * pulse2) + ')';
                ctx.beginPath();
                ctx.arc(cl.x, cl.y, (cl.range || 50), 0, Math.PI * 2);
                ctx.fill();
                ctx.strokeStyle = 'rgba(218, 165, 32, 0.35)';
                ctx.lineWidth = 1.5;
                ctx.setLineDash([4, 6]);
                ctx.beginPath();
                ctx.arc(cl.x, cl.y, (cl.range || 50), 0, Math.PI * 2);
                ctx.stroke();
                ctx.setLineDash([]);
                ctx.fillStyle = 'rgba(218, 165, 32, 0.9)';
                ctx.font = 'bold 12px "Microsoft YaHei", sans-serif';
                ctx.textAlign = 'center';
                ctx.fillText('✦ ' + cl.name, cl.x, cl.y - (cl.range || 50) - 10);
            }
        }
        if (this.fireworksActive) {
            for (var pi = 0; pi < this.particles.length; pi++) {
                var pp = this.particles[pi];
                ctx.globalAlpha = Math.max(0, pp.life);
                ctx.fillStyle = pp.color;
                ctx.fillRect(pp.x - pp.size / 2, pp.y - pp.size / 2, pp.size, pp.size);
            }
            ctx.globalAlpha = 1;
        }
    };

    GameEngine.prototype.updateHUD = function () {
        var info = this.state.getLevelInfo();
        this.el.level.textContent = t('ui.lv') + ' ' + info.level + ' ' + t('levels.' + (info.level - 1));
        this.el.expBar.style.width = Math.round(this.state.getExpProgress() * 100) + '%';
        this.el.expText.textContent = t('ui.exp') + ': ' + this.state.exp;
        var cfg = SCENE_CONFIG[this.sceneKey];
        var sceneName = t('scenes.' + this.sceneKey);
        var qs = this.state.getSceneQuestions(this.sceneKey);
        var done = 0;
        for (var i = 0; i < qs.length; i++) {
            if (this.state.isQuestionCompleted(qs[i])) done++;
        }
        if (qs.length === 0) {
            if (this.sceneKey === 'schoolgate') {
                if (this.state.sceneFlags['schoolgateRegistered']) {
                    this.el.taskText.textContent = t('ui.gateSuccess') + ' ' + (this.state.playerName || '') + '\n' + t('scenes.schoolgate');
                } else {
                    this.el.taskText.textContent = t('scenes.schoolgate') + '\n' + t('ui.hintNpc');
                }
            } else if (this.sceneKey === 'maosquare') {
                if (currentLang !== 'zh') {
                    this.el.taskText.textContent = t('scenes.maosquare');
                } else {
                    var hasOffering = this.state.achievements.indexOf('flowerOffering') !== -1;
                    this.el.taskText.textContent = t('scenes.maosquare') + '\n' + (hasOffering ? t('ui.offered') : '✦ ' + t('achievements.0'));
                }
            } else if (this.sceneKey === 'graduation') {
                this.el.taskText.textContent = t('scenes.graduation') + '\n' + (this.endingShown ? t('ui.congrats') : t('ui.npcTalk'));
            } else {
                this.el.taskText.textContent = sceneName;
            }
        } else if (this.state.isAllComplete()) {
            this.el.taskText.textContent = sceneName + '\n' + t('ui.congrats');
        } else {
            this.el.taskText.textContent = sceneName + '\n(' + done + '/' + qs.length + ')';
        }
    };

    GameEngine.prototype.onInteractKey = function () {
        if (this.quizActive || this.dialogueActive || this.gateFormActive) return;
        var cfg = SCENE_CONFIG[this.sceneKey];
        if (!cfg || !cfg.npc) return;
        var dx = this.player.x - cfg.npc.x;
        var dy = this.player.y - cfg.npc.y;
        var dist = Math.sqrt(dx * dx + dy * dy);
        if (dist >= CONFIG.NPC_RANGE) return;

        var npc = cfg.npc;

        if (npc.interactType === 'gateEntry') {
            if (this.state.sceneFlags['schoolgateRegistered']) {
                this.showNotification(t('ui.registered') + ' ' + (this.state.playerName || '') + '！');
                return;
            }
            this.showDialogue(npc);
            return;
        }

        if (npc.interactType === 'dialogueOnly') {
            this.showDialogue(npc);
            return;
        }

        if (npc.interactType === 'graduationEnding') {
            this.showDialogue(npc);
            return;
        }

        if (this.state.areSceneQuestionsComplete(this.sceneKey)) {
            this.showNotification(t('ui.allDone'));
            return;
        }
        this.showDialogue(npc);
    };

    GameEngine.prototype.showDialogue = function (npc) {
        this.dialogueActive = true;
        this.el.dialogueName.textContent = t('npcs.' + this.sceneKey);
        this.el.dialogueText.textContent = t('dialogues.' + this.sceneKey);
        this.el.dialogueOverlay.classList.add('active');
        this.sound.play('dialogue');
    };

    GameEngine.prototype.onDialogueContinue = function () {
        if (!this.dialogueActive) return;
        this.dialogueActive = false;
        this.el.dialogueOverlay.classList.remove('active');

        var cfg = SCENE_CONFIG[this.sceneKey];
        if (cfg && cfg.npc) {
            if (cfg.npc.interactType === 'gateEntry') {
                this.showGateInputForm();
                return;
            }
            if (cfg.npc.interactType === 'dialogueOnly') {
                return;
            }
            if (cfg.npc.interactType === 'graduationEnding') {
                this.showGraduationEnding();
                return;
            }
        }
        this.startQuiz();
    };

    // ==================== GATE INPUT FORM ====================

    GameEngine.prototype.showGateInputForm = function () {
        this.gateFormActive = true;
        this.el.gateFormName.value = '';
        this.el.gateFormId.value = '';
        this.el.gateFormError.textContent = '';
        this.el.gateFormError.style.display = 'none';
        this.el.gateFormOverlay.classList.add('active');
        this.sound.play('dialogue');
        var self = this;
        setTimeout(function () { self.el.gateFormName.focus(); }, 100);
    };

    GameEngine.prototype.handleGateSubmit = function () {
        var name = this.el.gateFormName.value.trim();
        var id = this.el.gateFormId.value.trim();
        if (!name || !id) {
            this.el.gateFormError.textContent = t('ui.gateErr');
            this.el.gateFormError.style.display = 'block';
            return;
        }
        this.state.playerName = name;
        this.state.studentId = id;
        this.state.sceneFlags['schoolgateRegistered'] = true;
        this.state.save();
        this.el.gateFormOverlay.classList.remove('active');
        this.gateFormActive = false;
        this.sound.play('success');
        this.showNotification(t('ui.gateSuccess') + ' ' + name + t('ui.gateWelcome'));
        this.showExpFloat('+10 EXP');
        this.state.addExp(10);
        var leveledUp = this.state.getLevelInfo().level > 1;
        if (leveledUp) this.showLevelUp();
        this.updateHUD();
    };

    // ==================== FLOWER OFFERING ====================

    GameEngine.prototype.doFlowerOffering = function () {
        if (this.state.achievements.indexOf('flowerOffering') !== -1) {
            return;
        }
        this.state.achievements.push('flowerOffering');
        this.state.sceneFlags['flowerOfferingDone'] = true;
        this.state.save();
        this.sound.play('achievement');
        this.showAchievementNotification(t('achievements.0'));
        this.state.addExp(20);
        var leveledUp = this.state.getLevelInfo().level > 1;
        if (leveledUp) this.showLevelUp();
        this.updateHUD();
    };

    GameEngine.prototype.showAchievementNotification = function (name) {
        var el = this.el.notification;
        el.innerHTML = '<div class="notif-bg"><div class="notif-title">' + t('ui.achUnlock') + '</div><div class="notif-sub">「' + name + '」</div></div>';
        el.classList.add('visible');
        var self = this;
        clearTimeout(this._notifTimer);
        this._notifTimer = setTimeout(function () {
            el.classList.remove('visible');
        }, 2200);
    };

    // ==================== CLICKABLE INTERACTION ====================

    GameEngine.prototype.handleCanvasClick = function (e) {
        if (this.quizActive || this.dialogueActive || this.gateFormActive) return;
        var cfg = SCENE_CONFIG[this.sceneKey];
        if (!cfg || !cfg.clickables) return;
        var rect = this.canvas.getBoundingClientRect();
        var scaleX = CONFIG.W / rect.width;
        var scaleY = CONFIG.H / rect.height;
        var mx = (e.clientX - rect.left) * scaleX;
        var my = (e.clientY - rect.top) * scaleY;
        for (var i = 0; i < cfg.clickables.length; i++) {
            var c = cfg.clickables[i];
            var dx = mx - c.x;
            var dy = my - c.y;
            var dist = Math.sqrt(dx * dx + dy * dy);
            if (dist < (c.range || 50)) {
                if (c.action === 'flowerOffering' && currentLang === 'zh') {
                    if (this.state.achievements.indexOf('flowerOffering') === -1) {
                        this.doFlowerOffering();
                    } else {
                        this.showNotification(t('ui.offered'));
                    }
                }
                return;
            }
        }
    };

    // ==================== QUIZ ====================

    GameEngine.prototype.startQuiz = function () {
        var self = this;
        var qs = this.state.getSceneQuestions(this.sceneKey);
        var remaining = [];
        for (var i = 0; i < qs.length; i++) {
            if (!this.state.isQuestionCompleted(qs[i])) remaining.push(qs[i]);
        }
        if (remaining.length === 0) {
            this.showNotification(t('ui.allDone'));
            return;
        }
        this.quizActive = true;
        this.quizQuestionQueue = remaining;
        this.quizIndex = 0;
        this.showQuestion();
    };

    GameEngine.prototype.showQuestion = function () {
        if (this.quizIndex >= this.quizQuestionQueue.length) {
            this.closeQuiz();
            return;
        }
        var qid = this.quizQuestionQueue[this.quizIndex];
        var q = QUESTIONS[qid];
        if (!q) { this.quizIndex++; this.showQuestion(); return; }
        this.el.quizProgress.textContent = t('ui.quizProg') + ' ' + (this.quizIndex + 1) + ' ' + t('ui.quizOf') + ' ' + this.quizQuestionQueue.length + ' ' + t('ui.quizQ');
        this.el.quizQuestion.textContent = q.question;
        this.el.quizFeedback.textContent = '';
        this.el.quizFeedback.className = '';
        var opts = this.el.quizOptions;
        opts.innerHTML = '';
        var labels = ['A', 'B', 'C', 'D'];
        var self = this;
        for (var i = 0; i < 4; i++) {
            var btn = document.createElement('div');
            btn.className = 'quiz-option';
            btn.textContent = labels[i] + '. ' + (q.options[i] || '');
            btn.dataset.index = i;
            btn.addEventListener('click', function () { self.handleAnswer(parseInt(this.dataset.index)); });
            opts.appendChild(btn);
        }
        this.el.quizOverlay.classList.add('active');
        this.currentQid = qid;
        this.currentAnswer = q.answer;
        this.currentOptions = q.options;
    };

    GameEngine.prototype.handleAnswer = function (idx) {
        var opts = this.el.quizOptions.querySelectorAll('.quiz-option');
        for (var i = 0; i < opts.length; i++) {
            opts[i].classList.add('disabled');
        }
        var selected = this.currentOptions[idx];
        var correct = selected === this.currentAnswer;
        var correctIdx = this.currentOptions.indexOf(this.currentAnswer);
        if (correctIdx >= 0) opts[correctIdx].classList.add('correct');
        if (!correct) opts[idx].classList.add('wrong');
        var fb = this.el.quizFeedback;
        if (correct) {
            this.sound.play('correct');
            fb.textContent = t('ui.correct');
            fb.className = 'correct';
        } else {
            this.sound.play('wrong');
            fb.textContent = t('ui.wrong') + this.currentAnswer;
            fb.className = 'wrong';
        }
        var self = this;
        setTimeout(function () {
            if (correct) {
                var leveledUp = self.state.addExp(10);
                self.state.completeQuestion(self.currentQid);
                self.showExpFloat('+10 EXP');
                if (leveledUp) self.showLevelUp();
            }
            self.state.save();
            self.updateHUD();
            self.quizIndex++;
            if (self.quizIndex >= self.quizQuestionQueue.length) {
                setTimeout(function () { self.closeQuiz(); }, 400);
            } else {
                setTimeout(function () { self.showQuestion(); }, 200);
            }
        }, 1200);
    };

    GameEngine.prototype.closeQuiz = function () {
        this.quizActive = false;
        this.el.quizOverlay.classList.remove('active');
        var cfg = SCENE_CONFIG[this.sceneKey];
        if (cfg && cfg.npc && this.state.areSceneQuestionsComplete(this.sceneKey)) {
            this.showNotification(t('ui.got') + ' ' + t('rewards.' + this.sceneKey) + '！');
            var nextKey = this.state.getNextScene();
            if (nextKey) {
                var self = this;
                setTimeout(function () {
                    self.showNewArea(t('scenes.' + nextKey));
                }, 1200);
            }
        }
        this.updateHUD();
    };

    GameEngine.prototype.handleExit = function () {
        if (this.quizActive || this.dialogueActive) return;
        if (this.transitioning) return;
        var cfg = SCENE_CONFIG[this.sceneKey];
        if (!cfg) return;

        if (this.sceneKey === 'schoolgate') {
            if (!this.state.sceneFlags['schoolgateRegistered']) {
                var now = Date.now();
                if (this._exitNotifTime && now - this._exitNotifTime < 2000) return;
                this._exitNotifTime = now;
                this.showNotification(t('ui.registerFirst'));
                return;
            }
        }

        if (!this.state.areSceneQuestionsComplete(this.sceneKey)) {
            var now = Date.now();
            if (this._exitNotifTime && now - this._exitNotifTime < 2000) return;
            this._exitNotifTime = now;
            this.showNotification(t('ui.completeFirst'));
            return;
        }
        var nextKey = this.state.getNextScene();
        if (!nextKey) {
            if (this.sceneKey === 'garden' && !this.endingShown) {
                this.transitioning = true;
                this.endingShown = true;
                this.showEnding();
                var self = this;
                setTimeout(function () { self.transitioning = false; }, 500);
            }
            return;
        }
        this.transitioning = true;
        this.state.currentScene = nextKey;
        this.state.save();
        this.transitionTo(nextKey);
        var self = this;
        setTimeout(function () { self.transitioning = false; }, 500);
    };

    GameEngine.prototype.transitionTo = function (key) {
        this.sound.play('transition');
        this.sceneKey = key;
        var cfg = SCENE_CONFIG[key];
        if (cfg) {
            this.player.x = cfg.spawn.x;
            this.player.y = cfg.spawn.y;
        }
        this.el.interactHint.classList.remove('visible');
        this.updateHUD();
    };

    // ==================== UI EFFECTS ====================

    GameEngine.prototype.showNotification = function (text) {
        var el = this.el.notification;
        el.innerHTML = '<div class="notif-bg"><div class="notif-sub">' + text + '</div></div>';
        el.classList.add('visible');
        var self = this;
        clearTimeout(this._notifTimer);
        this._notifTimer = setTimeout(function () {
            el.classList.remove('visible');
        }, 1800);
    };

    GameEngine.prototype.showExpFloat = function (text) {
        var el = document.createElement('div');
        el.className = 'exp-float';
        el.textContent = text;
        el.style.left = '400px';
        el.style.top = '280px';
        document.getElementById('game-wrapper').appendChild(el);
        var self = this;
        setTimeout(function () {
            if (el.parentNode) el.parentNode.removeChild(el);
        }, 1000);
    };

    GameEngine.prototype.showLevelUp = function () {
        this.sound.play('levelup');
        var info = this.state.getLevelInfo();
        this.el.levelupText.textContent = t('ui.levelUp');
        this.el.levelupDetail.textContent = t('ui.lv') + ' ' + info.level + ' ' + t('levels.' + (info.level - 1));
        this.el.levelupOverlay.classList.add('active');
        var self = this;
        setTimeout(function () {
            self.el.levelupOverlay.classList.remove('active');
        }, 1800);
    };

    GameEngine.prototype.showNewArea = function (name) {
        var el = document.createElement('div');
        el.className = 'new-area';
        el.innerHTML = '<div style="font-size:20px;color:#ffdd88;font-weight:bold;">' + t('ui.newArea') + '</div><div style="font-size:16px;color:#fff;margin-top:6px;">' + name + '</div>';
        el.style.left = '50%';
        el.style.top = '40%';
        el.style.transform = 'translate(-50%, -50%)';
        document.getElementById('game-wrapper').appendChild(el);
        var self = this;
        setTimeout(function () {
            if (el.parentNode) el.parentNode.removeChild(el);
        }, 2200);
    };

    GameEngine.prototype.showEnding = function () {
        this.sound.stopBGM();
        this.sound.play('celebration');
        var stats = this.el.endingStats;
        stats.innerHTML = '';
        var lvInfo = this.state.getLevelInfo();
        var items = [
            { label: t('ui.statExp'), value: this.state.exp + ' EXP' },
            { label: t('ui.statCorrect'), value: this.state.getCorrectCount() + ' / ' + this.state.getTotalQuestions() },
            { label: t('ui.statAcc'), value: this.state.getAccuracy() + '%' },
            { label: t('ui.statLevel'), value: t('ui.lv') + ' ' + lvInfo.level + ' ' + t('levels.' + (lvInfo.level - 1)) }
        ];
        var achParts = [];
        var achKeys = Object.keys(ACHIEVEMENT_DEFS);
        for (var ai = 0; ai < achKeys.length; ai++) {
            var unlocked = this.state.achievements.indexOf(achKeys[ai]) !== -1;
            if (unlocked) {
                achParts.push(t('achievements.' + ai));
            } else if (!ACHIEVEMENT_DEFS[achKeys[ai]].hidden) {
                achParts.push('???');
            }
        }
        if (achParts.length > 0) {
            items.push({ label: t('ui.statAch'), value: achParts.join(' / ') });
        }
        for (var i = 0; i < items.length; i++) {
            var row = document.createElement('div');
            row.className = 'ending-stat';
            row.innerHTML = '<span class="ending-stat-label">' + items[i].label + '</span><span class="ending-stat-value">' + items[i].value + '</span>';
            stats.appendChild(row);
        }
        this.el.endingTitle.textContent = t('ui.title') + '「外语楼知识达人」';
        this.el.endingOverlay.classList.add('active');
        var self = this;
        this.el.restartBtn.onclick = function () {
            self.sound.stopBGM();
            self.state.clear();
            self.state.level = 1;
            self.state.exp = 0;
            self.state.currentScene = 'schoolgate';
            self.state.completedQuestions = [];
            self.state.playerName = '';
            self.state.studentId = '';
            self.state.achievements = [];
            self.state.sceneFlags = {};
            self.endingShown = false;
            self.transitioning = false;
            self.transitionTo('schoolgate');
            self.el.endingOverlay.classList.remove('active');
            self.updateHUD();
        };
    };

    // ==================== FIREWORK EFFECTS ====================

    GameEngine.prototype.addFireworkBurst = function () {
        var cx = Math.random() * CONFIG.W;
        var cy = 50 + Math.random() * CONFIG.H * 0.4;
        var colors = ['#ff0', '#f0f', '#0ff', '#f44', '#4f4', '#44f', '#ff8800', '#ff4488', '#88ff44', '#fff'];
        var count = 25 + Math.floor(Math.random() * 30);
        for (var fi = 0; fi < count; fi++) {
            var angle = Math.random() * Math.PI * 2;
            var speed = 50 + Math.random() * 140;
            this.particles.push({
                x: cx, y: cy,
                vx: Math.cos(angle) * speed,
                vy: Math.sin(angle) * speed,
                life: 1,
                decay: 0.3 + Math.random() * 0.6,
                color: colors[Math.floor(Math.random() * colors.length)],
                size: 2 + Math.random() * 3
            });
        }
    };

    GameEngine.prototype.showGraduationEnding = function () {
        this.sound.stopBGM();
        this.sound.play('celebration');
        this.endingShown = true;
        this.fireworksActive = true;
        var stats = this.el.endingStats;
        stats.innerHTML = '';
        var lvInfo = this.state.getLevelInfo();
        var items = [
            { label: t('ui.statExp'), value: this.state.exp + ' EXP' },
            { label: t('ui.statCorrect'), value: this.state.getCorrectCount() + ' / ' + this.state.getTotalQuestions() },
            { label: t('ui.statAcc'), value: this.state.getAccuracy() + '%' },
            { label: t('ui.statLevel'), value: t('ui.lv') + ' ' + lvInfo.level + ' ' + t('levels.' + (lvInfo.level - 1)) }
        ];
        var achParts = [];
        var achKeys = Object.keys(ACHIEVEMENT_DEFS);
        for (var ai = 0; ai < achKeys.length; ai++) {
            var unlocked = this.state.achievements.indexOf(achKeys[ai]) !== -1;
            if (unlocked) achParts.push(t('achievements.' + ai));
            else if (!ACHIEVEMENT_DEFS[achKeys[ai]].hidden) achParts.push('???');
        }
        if (achParts.length > 0) {
            items.push({ label: t('ui.statAch'), value: achParts.join(' / ') });
        }
        for (var i = 0; i < items.length; i++) {
            var row = document.createElement('div');
            row.className = 'ending-stat';
            row.innerHTML = '<span class="ending-stat-label">' + items[i].label + '</span><span class="ending-stat-value">' + items[i].value + '</span>';
            stats.appendChild(row);
        }
        this.el.endingTitle.textContent = t('ui.gradTitle');
        this.el.endingOverlay.classList.add('active');
        this.el.endingOverlay.classList.add('settlement-mode');
        var self = this;
        this.el.restartBtn.onclick = function () {
            self.fireworksActive = false;
            self.particles = [];
            self.restartGame();
        };
    };

    // ==================== RESTART ====================

    GameEngine.prototype.restartGame = function () {
        if (this.quizActive) return;
        this.sound.stopBGM();
        this.state.clear();
        this.state.level = 1;
        this.state.exp = 0;
        this.state.currentScene = 'schoolgate';
        this.state.completedQuestions = [];
        this.state.playerName = '';
        this.state.studentId = '';
        this.state.achievements = [];
        this.state.sceneFlags = {};
        this.endingShown = false;
        this.fireworksActive = false;
        this.particles = [];
        this.transitioning = false;
        this.quizActive = false;
        this.dialogueActive = false;
        this.gateFormActive = false;
        this.el.quizOverlay.classList.remove('active');
        this.el.dialogueOverlay.classList.remove('active');
        this.el.gateFormOverlay.classList.remove('active');
        this.el.endingOverlay.classList.remove('active');
        this.el.endingOverlay.classList.remove('settlement-mode');
        this.transitionTo('schoolgate');
        this.updateHUD();
    };

    // ==================== INITIALIZATION ====================

    var engine = new GameEngine();
    engine.init();

})();
