// Auto-synced from NICU_infusions_reviewed_v6_2026-12-27
(function() {
'use strict';

const DRUGS = [
      {
        id: 'adrenaline',
        stdConc: {
          unit: 'mcg/mL',
          std: 10,
          stdLt500: 5,
          min: null,
          max: null,
          isHardMax: false,
          source: 'ISMP/VON (Nov 2022)',
          noteEn: 'Standard: 10 mcg/mL (5 if <500 g) — 24 mL conc. = 60 × Wt × Dose mcg/mL; often above standard, pharmacy approval needed',
          noteAr: 'التركيز القياسي: 10 mcg/mL (5 لو <500 g) — تركيز 24 mL = 60 × Wt × Dose؛ غالباً أعلى من القياسي وتحتاج موافقة الصيدلية'
        },
        name: 'ADRENALINE',
        altName: 'epinephrine',
        category: 'vasoactive',
        unit: 'mcg/kg/min',
        unitType: 'mcg_kg_min',
        stockStatus: 'confirmed',
        pendingDecision: false,
        defaultDose: 0.05,
        sliderMin: 0.01,
        sliderMax: 1.0,
        sliderStep: 0.01,
        presets: [0.02, 0.05, 0.1, 0.2, 0.3, 0.5, 1.0],
        stocks: [
          {
            id: 'adr_1',
            label: '1 mg/mL (1:1,000)',
            subLabel: '1,000 mcg/mL',
            badgeAr: 'مؤكد بالوحدة',
            badgeEn: 'Unit confirmed',
            isConfirmed: true,
            stockValue: 1000, // mcg/mL
            stockUnit: 'mcg/mL',
            factor: 1.44,
            equationText: '(Wt × Dose × 1440) ÷ 1,000 = Wt × Dose × 1.44'
          },
          {
            id: 'adr_025',
            label: '0.25 mg/mL (Egyptian)',
            subLabel: '250 mcg/mL',
            badgeAr: 'بديل مصري — تأكد من الأمبول',
            badgeEn: 'Egyptian alt — check ampoule',
            isConfirmed: false,
            stockValue: 250,
            stockUnit: 'mcg/mL',
            factor: 5.76,
            equationText: '(Wt × Dose × 1440) ÷ 250 = Wt × Dose × 5.76'
          }
        ],
        trap: {
          ar: '⚠️ فخ خطير (10× جرعة زائدة): لا تستخدم أبداً المعامل القديم ×14.4 مع أمبول 1 mg/mL (كان ×14.4 مخصصاً فقط لتركيز 0.1 mg/mL). يوجد أيضاً بالسوق المصري 0.25 mg/mL (معامل ×5.76) — تحقق من الأمبول فعلياً قبل السحب.',
          en: '⚠️ CRITICAL 10× OVERDOSE TRAP: NEVER use old ×14.4 with this 1 mg/mL ampoule (×14.4 was for 0.1 mg/mL only). Egyptian 0.25 mg/mL is also listed (factor ×5.76) — check the ampoule carefully.'
        },
        diluents: ['D5W (preferred)', 'D10W'],
        diluentNote: {
          ar: 'لا يُحضَّر في المحلول الملحي (NS) وحده — الجلوكوز (D5W مفضّل أو D10W) يحمي الدواء من الأكسدة.',
          en: 'Do NOT prepare in saline (NS) alone — dextrose (D5W preferred, D10W) protects against oxidation.'
        },
        chosenDose: {
          ar: 'ابدأ 0.05 mcg/kg/min، وعاير حسب الاستجابة؛ عند 0.2–0.3 أعد التقييم وأضف دواءً ثانياً؛ الحد الأقصى 1 فقط للصدمة المستعصية بتوجيه الاستشاري.',
          en: 'Start 0.05, titrate to response; at 0.2–0.3 reassess + add 2nd agent; max 1 only refractory, consultant-directed.'
        },
        rationale: {
          ar: 'البداية المنخفضة متفق عليها في 3 مراجع؛ السقف الأعلى قرار للوحدة — لا تصعد تلقائياً إلى 1.',
          en: 'Low start agreed by 3 books; ceiling is a unit decision — do not drift to 1 by default.'
        },
        sources: {
          neofax: { ref: 'Neofax (screenshot)', text: 'General start 0.1, max 1; septic shock start 0.05, max 0.3; correct acidosis first' },
          gomella: { ref: 'Gomella p1256', text: 'Initial 0.05–0.3, titrate to max 1' },
          cloherty: { ref: 'Cloherty p495/497/530', text: 'PPHN start 0.02–0.05, limit 0.1 then add 2nd agent (table range 0.02–0.5, start 0.05); shock 0.05–0.3' },
          bedside: { ref: 'Bedside pp202–206', text: '0.05–0.2, max 0.2; increase 0.01–0.02 q30–60 min (septic cold shock +0.05 q30 min)' }
        },
        doseAlerts: (dose) => {
          if (dose > 1.0) return [{ level: 'error', ar: 'يتجاوز الحد الأقصى المذكور في جميع المراجع (1 mcg/kg/min)!', en: 'Exceeds maximum documented dose (1 mcg/kg/min)!' }];
          if (dose > 0.3) return [{ level: 'error', ar: 'أعلى من 0.3: للصدمة المستعصية فقط وبتوجيه الاستشاري (حتى حد أقصى 1).', en: 'Above 0.3: refractory shock only, consultant-directed (max 1).' }];
          if (dose >= 0.2) return [{ level: 'warning', ar: 'عند 0.2–0.3 mcg/kg/min: أعد تقييم الحالة وفكّر في إضافة دواء ثانٍ.', en: 'At 0.2–0.3 mcg/kg/min: reassess + add 2nd agent.' }];
          if (dose < 0.02 && dose > 0) return [{ level: 'info', ar: 'أقل من أقل بداية مذكورة في PPHN (0.02 mcg/kg/min).', en: 'Below usual PPHN start (0.02 mcg/kg/min).' }];
          return [];
        }
      },
      {
        id: 'noradrenaline',
        stdConc: {
          unit: 'mcg/mL',
          std: 16,
          stdLt500: 4,
          min: null,
          max: null,
          isHardMax: false,
          source: 'ISMP/VON via Neofax',
          noteEn: 'Standard: 16 mcg/mL base (4 if <500 g) — 24 mL conc. = 60 × Wt × Dose mcg/mL; usually far above standard, pharmacy approval needed',
          noteAr: 'التركيز القياسي: 16 mcg/mL كقاعدة (4 لو <500 g) — تركيز 24 mL = 60 × Wt × Dose؛ غالباً أعلى بكثير من القياسي وتحتاج موافقة الصيدلية'
        },
        name: 'NORADRENALINE',
        altName: 'norepinephrine',
        category: 'vasoactive',
        unit: 'mcg/kg/min',
        unitType: 'mcg_kg_min',
        stockStatus: 'assumed',
        pendingDecision: true,
        pendingNote: {
          ar: 'قرار معلق للوحدة: المراجع الثلاثة تبدأ منخفضاً (0.02–0.05)، بينما Neofax يبدأ مرتفعاً (0.2–0.5).',
          en: 'Pending unit decision: 3 books start low (0.02–0.05), whereas Neofax starts high (0.2–0.5).'
        },
        defaultDose: 0.05,
        sliderMin: 0.01,
        sliderMax: 1.5,
        sliderStep: 0.01,
        presets: [0.02, 0.05, 0.1, 0.2, 0.4, 0.5, 1.0],
        stocks: [
          {
            id: 'nor_1',
            label: '1 mg/mL (as BASE)',
            subLabel: '4 mg/4 mL base = 8 mg/4 mL tartrate (1,000 mcg/mL)',
            badgeAr: 'مفترض — تأكد من الأمبول',
            badgeEn: 'Assumed — confirm ampoule',
            isConfirmed: false,
            stockValue: 1000,
            stockUnit: 'mcg/mL',
            factor: 1.44,
            equationText: '(Wt × Dose × 1440) ÷ 1,000 = Wt × Dose × 1.44'
          }
        ],
        trap: {
          ar: '⚠️ تنبيه الملح vs القاعدة (BASE): الأمبولات المصرية المكتوب عليها 4 mg/4 mL (قاعدة) أو 8 mg/4 mL (ملح tartrate) تحتوي نفس التركيز: 1 mg/mL قاعدة! الجرعة تُحسب كـ BASE.',
          en: '⚠️ SALT vs BASE: Egyptian ampoules labelled 4 mg/4 mL (base) OR 8 mg/4 mL (tartrate salt) are the same 1 mg/mL BASE. Dose is in mcg/kg/min as BASE.'
        },
        diluents: ['D5W', 'D5NS', 'NS', 'LR'],
        diluentNote: {
          ar: 'اخلط في محاليل الجلوكوز؛ المحلول الملحي (NS) وحده غير مُوصى به. يُحفظ بعيداً عن الضوء.',
          en: 'Mix in dextrose; saline alone NOT recommended. Protect from light.'
        },
        chosenDose: {
          ar: 'ابدأ 0.05 كقاعدة، وزِد +0.05 كل 30 دقيقة، الحد المعتاد 0.4؛ أعلى من 0.4 أعد التقييم (الحد الأقصى 1 للصدمة الدافئة المستعصية).',
          en: 'Start 0.05 base, +0.05 q30 min, usual max 0.4; >0.4 reassess (max 1 refractory).'
        },
        rationale: {
          ar: '3 كتب تبدأ منخفضاً؛ بداية Neofax العالية (0.2–0.5) لا تزال قرار وحدة غير محسوم (Pending).',
          en: '3 books start low; Neofax high start is an unresolved unit decision — pending.'
        },
        sources: {
          neofax: { ref: 'Neofax (DynaMedex)', text: 'Septic shock >35 wk initial 0.2–0.5, usual 0.2–2, titrate q30 min to BP' },
          gomella: { ref: 'Gomella p1289', text: 'Initial 0.02–0.1, max 2' },
          cloherty: { ref: 'Cloherty p495/497', text: 'PPHN initial 0.02–0.05, cutoff ~0.1 like epinephrine (table 0.02–0.5, start 0.05); Shock chapter: no numeric dose' },
          bedside: { ref: 'Bedside pp202–206', text: 'Base start 0.05, +0.05 q30 min, max 0.4; unresponsive warm shock max 1' }
        },
        doseAlerts: (dose) => {
          if (dose > 2.0) return [{ level: 'error', ar: 'يتجاوز الحد الأقصى في جميع المراجع (2 mcg/kg/min)!', en: 'Exceeds all cited max doses (2 mcg/kg/min)!' }];
          if (dose > 1.0) return [{ level: 'error', ar: 'أعلى من سقف الشيت/Bedside (1 mcg/kg/min)؛ Neofax وGomella يذكران حتى 2.', en: 'Exceeds Bedside/sheet max (1); Neofax/Gomella mention up to 2.' }];
          if (dose > 0.4) return [{ level: 'warning', ar: 'أعلى من الحد المعتاد (0.4): أعد التقييم (الأقصى 1 للصدمة الدافئة المستعصية).', en: 'Above usual max (0.4): reassess; max 1 for refractory warm shock.' }];
          return [];
        }
      },
      {
        id: 'dobutamine',
        stdConc: {
          unit: 'mcg/mL',
          std: 2000,
          stdLt500: 2000,
          min: null,
          max: 4000,
          isHardMax: true,
          source: 'Neofax',
          noteEn: 'Standard: 2,000 mcg/mL; max 4,000 mcg/mL — 24 mL conc. = 60 × Wt × Dose mcg/mL (check ≤ 4,000)',
          noteAr: 'القياسي: 2,000 mcg/mL؛ الأقصى: 4,000 mcg/mL — تركيز 24 mL = 60 × Wt × Dose (تأكد ≤ 4,000)'
        },
        name: 'DOBUTAMINE',
        altName: 'inotropic support',
        category: 'vasoactive',
        unit: 'mcg/kg/min',
        unitType: 'mcg_kg_min',
        stockStatus: 'confirmed',
        pendingDecision: false,
        defaultDose: 5,
        sliderMin: 1,
        sliderMax: 25,
        sliderStep: 0.5,
        presets: [2.5, 5, 7.5, 10, 15, 20],
        stocks: [
          {
            id: 'dob_125',
            label: '250 mg/20 mL (12.5 mg/mL)',
            subLabel: '12,500 mcg/mL',
            badgeAr: 'مؤكد بالوحدة',
            badgeEn: 'Unit vial confirmed',
            isConfirmed: true,
            stockValue: 12500,
            stockUnit: 'mcg/mL',
            factor: 0.1152,
            equationText: '(Wt × Dose × 1440) ÷ 12,500 = Wt × Dose × 0.1152'
          },
          {
            id: 'dob_50',
            label: '250 mg/5 mL (50 mg/mL)',
            subLabel: '50,000 mcg/mL (Egyptian alt)',
            badgeAr: 'بديل مصري (4× أركز) — تحقق من الفيال',
            badgeEn: 'Egyptian alt (4× stronger) — check vial',
            isConfirmed: false,
            stockValue: 50000,
            stockUnit: 'mcg/mL',
            factor: 0.0288,
            equationText: '(Wt × Dose × 1440) ÷ 50,000 = Wt × Dose × 0.0288'
          }
        ],
        trap: {
          ar: '⚠️ اختلاف حجم الفيال (فرق 4×): الفيال المؤكد بالوحدة 250 mg/20 mL (×0.1152). يوجد بالسوق المصري فيال 250 mg/5 mL أركز 4 مرات (×0.0288) — راجع حجم الفيال دائماً.',
          en: '⚠️ VIAL VOLUME TRAP (4× difference): Unit vial confirmed is 250 mg/20 mL (×0.1152). Egyptian alternative 250 mg/5 mL is 4× stronger (×0.0288) — always check vial volume.'
        },
        diluents: ['D5W', 'D5NS', 'D10W', 'LR', 'NS'],
        diluentNote: {
          ar: 'متوافق مع جميع المحاليل القياسية المذكورة. يُفضل عبر وريد كبير وتجنّب البولص (Bolus).',
          en: 'Compatible with all listed standard diluents. Large vein preferred; avoid bolus.'
        },
        chosenDose: {
          ar: 'ابدأ 5 (أو 2.5 لو مبتسر/هش)، المعتاد 5–10، الحد الأقصى 20؛ أعلى من 10 فقط مع متابعة الإيكو ومعدل النبض.',
          en: 'Start 5 (2.5 if fragile/preterm), usual 5–10, max 20; >10 only with echo/HR watch.'
        },
        rationale: {
          ar: 'نطاق العمل العملي في Bedside/Cloherty؛ لم يُعتمد سقف Neofax البالغ 25.',
          en: 'Bedside/Cloherty working range; Neofax 25 not adopted as ceiling.'
        },
        sources: {
          neofax: { ref: 'Neofax (screenshot)', text: 'Usual 2–25, begin low, titrate; large vein, avoid bolus' },
          gomella: { ref: 'Gomella p1253', text: '2–20 continuous, max 20' },
          cloherty: { ref: 'Cloherty p495/530/583', text: 'PPHN start 2.5–5 (5–10: tachycardia↑); shock 5–15; table usual 1–20' },
          bedside: { ref: 'Bedside pp202–204', text: '5–10; start 5, +5 q30 min; >10 associated with tachycardia' }
        },
        doseAlerts: (dose) => {
          if (dose > 25) return [{ level: 'error', ar: 'يتجاوز جميع الجرعات المذكورة في المراجع (>25)!', en: 'Exceeds all cited max doses (>25)!' }];
          if (dose > 20) return [{ level: 'error', ar: 'يتجاوز سقف الشيت/Gomella/Cloherty (20) — Neofax يصل إلى 25 (غير معتمد كسقف).', en: 'Exceeds sheet/Gomella/Cloherty max (20); Neofax lists 25 (not adopted).' }];
          if (dose > 10) return [{ level: 'warning', ar: 'أعلى من 10 mcg/kg/min: خطر تسرّع القلب — راقب الإيكو ومعدل النبض.', en: '>10 mcg/kg/min: associated with tachycardia — echo/HR watch required.' }];
          return [];
        }
      },
      {
        id: 'dopamine',
        stdConc: {
          unit: 'mcg/mL',
          std: 1600,
          stdLt500: 800,
          min: null,
          max: null,
          isHardMax: false,
          source: 'ISMP/VON (Nov 2022)',
          noteEn: 'Standard: 1,600 mcg/mL (800 if <500 g) — 24 mL conc. = 60 × Wt × Dose mcg/mL',
          noteAr: 'التركيز القياسي: 1,600 mcg/mL (800 لو <500 g) — تركيز 24 mL = 60 × Wt × Dose'
        },
        name: 'DOPAMINE',
        altName: 'vasopressor / inotrope',
        category: 'vasoactive',
        unit: 'mcg/kg/min',
        unitType: 'mcg_kg_min',
        stockStatus: 'confirmed',
        pendingDecision: false,
        defaultDose: 5,
        sliderMin: 1,
        sliderMax: 25,
        sliderStep: 0.5,
        presets: [2, 5, 7.5, 10, 15, 20],
        stocks: [
          {
            id: 'dop_40',
            label: '200 mg/5 mL (40 mg/mL)',
            subLabel: '40,000 mcg/mL',
            badgeAr: 'مؤكد بالوحدة',
            badgeEn: 'Unit ampoule confirmed',
            isConfirmed: true,
            stockValue: 40000,
            stockUnit: 'mcg/mL',
            factor: 0.036,
            equationText: '(Wt × Dose × 1440) ÷ 40,000 = Wt × Dose × 0.036'
          }
        ],
        trap: null,
        diluents: ['D5W', 'D5NS', 'D10W', 'LR', 'NS'],
        diluentNote: {
          ar: 'متوافق مع جميع المحاليل القياسية المذكورة. حجم الدواء عادة صغير جداً — راجع دقة السحب بالسرنجة.',
          en: 'Compatible with all listed standard diluents. Calculated drug volume is often small — verify syringe precision.'
        },
        chosenDose: {
          ar: 'ابدأ 2–5 وعاير؛ المعتاد 5–10، الحد الأقصى 20؛ أعلى من 10 أعد التقييم / أضف دواءً ثانياً.',
          en: 'Start 2–5, titrate; usual 5–10, max 20; >10 reassess/add agent.'
        },
        rationale: {
          ar: 'جميع المراجع تتفق على سقف 20؛ البداية المنخفضة تتجنب تجاوز الجرعة.',
          en: 'All sources cap at 20; low start avoids overshoot.'
        },
        sources: {
          neofax: { ref: 'Neofax (screenshot)', text: 'Septic shock initial 2, titrate to max 20' },
          gomella: { ref: 'Gomella p1253', text: '1–20 (low 1–5, moderate 5–15, high >15)' },
          cloherty: { ref: 'Cloherty p495/530', text: 'PPHN start 2.5–5, limit 7.5–10 if deterioration; shock low 0.5–2, intermediate 5–9, high 10–20; table 2–20 start 5' },
          bedside: { ref: 'Bedside pp202–203', text: 'Transitional compromise 5–10; PDA flowchart 5–20' }
        },
        doseAlerts: (dose) => {
          if (dose > 20) return [{ level: 'error', ar: 'يتجاوز الحد الأقصى المتفق عليه في جميع المراجع (20 mcg/kg/min)!', en: 'Exceeds max dose across all sources (20 mcg/kg/min)!' }];
          if (dose > 10) return [{ level: 'warning', ar: 'أعلى من 10 mcg/kg/min: أعد التقييم وأضف دواءً ثانياً (في PPHN الحد 7.5–10 عند التدهور).', en: '>10 mcg/kg/min: reassess/add 2nd agent (PPHN limit 7.5–10 if deterioration).' }];
          return [];
        }
      },
      {
        id: 'milrinone',
        stdConc: {
          unit: 'mcg/mL',
          std: 200,
          stdLt500: 200,
          min: null,
          max: 200,
          isHardMax: true,
          source: 'Neofax',
          noteEn: 'Max/standard: 200 mcg/mL — 24 mL conc. = 60 × Wt × Dose mcg/mL (check ≤ 200)',
          noteAr: 'الأقصى/القياسي: 200 mcg/mL — تركيز 24 mL = 60 × Wt × Dose (تأكد ≤ 200)'
        },
        name: 'MILRINONE',
        altName: 'PDE3 inhibitor / inodilator',
        category: 'vasoactive',
        unit: 'mcg/kg/min',
        unitType: 'mcg_kg_min',
        stockStatus: 'assumed',
        pendingDecision: false,
        defaultDose: 0.33,
        sliderMin: 0.1,
        sliderMax: 1.2,
        sliderStep: 0.01,
        presets: [0.2, 0.25, 0.33, 0.5, 0.75],
        stocks: [
          {
            id: 'mil_1',
            label: '1 mg/mL (10 mg/10 mL)',
            subLabel: '1,000 mcg/mL (Egyptian ampoule)',
            badgeAr: 'مفترض — تأكد من الأمبول',
            badgeEn: 'Assumed — confirm ampoule',
            isConfirmed: false,
            stockValue: 1000,
            stockUnit: 'mcg/mL',
            factor: 1.44,
            equationText: '(Wt × Dose × 1440) ÷ 1,000 = Wt × Dose × 1.44'
          }
        ],
        trap: {
          ar: '⚠️ جرعة التحميل (Loading dose) مستبعدة تماماً من هذا الشيت! تجنّب الاستخدام إذا كان ضغط الدم غير مستقر أو مع قصور الكلى.',
          en: '⚠️ Loading dose EXCLUDED from this sheet. Avoid if BP not robust or in renal impairment. Watch BP + renal function.'
        },
        diluents: ['D5W', 'NS', 'LR'],
        diluentNote: {
          ar: 'متوافق مع D5W وNS وLR. راقب ضغط الدم ووظائف الكلى باستمرار.',
          en: 'Compatible with D5W, NS, LR. Watch BP and renal function closely.'
        },
        chosenDose: {
          ar: 'ابدأ 0.25–0.33 (0.2 لو مبتسر <30 أسبوع)، الحد الأقصى 0.75، بدون جرعة تحميل. راقب الضغط والكلى.',
          en: 'Start 0.25–0.33 (0.2 if preterm <30 wk), max 0.75, no loading. Watch BP + renal function.'
        },
        rationale: {
          ar: 'نطاق إجماع المراجع؛ لم يُعتمد سقف Cloherty البالغ 1.0.',
          en: 'Consensus range; Cloherty 1.0 not adopted.'
        },
        sources: {
          neofax: { ref: 'Neofax (DynaMedex)', text: 'Maintenance 0.3–0.75; preterm <30 wk trial used 0.2 after initial phase; PPHN series 0.33–0.99' },
          gomella: { ref: 'Gomella p1283', text: 'Continuous 0.25–0.75 (centres start ~0.5)' },
          cloherty: { ref: 'Cloherty p495/497', text: 'PPHN 0.33–1, table start 0.33, range 0.2–1; Shock/Cardiac chapters: no numeric dose' },
          bedside: { ref: 'Bedside pp206/347', text: 'aPHN 0.25 up to 0.75, no loading; cold shock + normal BP 0.33; avoid if BP not robust / renal impairment' }
        },
        doseAlerts: (dose, wt, pma) => {
          const alerts = [];
          if (dose > 1.0) alerts.push({ level: 'error', ar: 'يتجاوز جميع الجرعات المذكورة (>1.0)!', en: 'Exceeds all cited max doses (>1.0)!' });
          else if (dose > 0.75) alerts.push({ level: 'error', ar: 'يتجاوز سقف الشيت/Neofax/Gomella (0.75) — Cloherty 1.0 غير معتمد.', en: 'Exceeds sheet/Neofax/Gomella max (0.75); Cloherty 1.0 not adopted.' });
          if (pma === 'lt32' && dose > 0.2) alerts.push({ level: 'info', ar: 'تذكير للمبتسرين (<30 أسبوع): تم استخدام 0.2 mcg/kg/min في تجربة المبتسرين بعد المرحلة الأولية.', en: 'Preterm note (<30 wk): trial used 0.2 mcg/kg/min after initial phase.' });
          return alerts;
        }
      },
      {
        id: 'midazolam',
        stdConc: {
          unit: 'mg/mL',
          std: 1,
          stdLt500: 0.2,
          min: null,
          max: null,
          isHardMax: false,
          source: 'ISMP/VON (Nov 2022)',
          noteEn: 'Standard: 1 mg/mL (0.2 if <500 g) — 24 mL conc. = Wt × Dose mg/mL',
          noteAr: 'التركيز القياسي: 1 mg/mL (0.2 لو <500 g) — تركيز 24 mL = Wt × Dose'
        },
        name: 'MIDAZOLAM',
        altName: 'sedation on ventilation',
        category: 'sedation',
        unit: 'mg/kg/hour',
        unitType: 'mg_kg_hr',
        stockStatus: 'assumed',
        pendingDecision: false,
        defaultDose: 0.03,
        sliderMin: 0.01,
        sliderMax: 0.2,
        sliderStep: 0.005,
        presets: [0.02, 0.03, 0.04, 0.06, 0.1],
        stocks: [
          {
            id: 'mid_5',
            label: '5 mg/mL',
            subLabel: '5,000 mcg/mL',
            badgeAr: 'مفترض — تأكد من الأمبول',
            badgeEn: 'Assumed — confirm ampoule',
            isConfirmed: false,
            stockValue: 5, // mg/mL
            stockUnit: 'mg/mL',
            factor: 4.8,
            equationText: '(Wt × Dose × 24) ÷ 5 = Wt × Dose × 4.8'
          },
          {
            id: 'mid_1',
            label: '1 mg/mL (Egyptian alt)',
            subLabel: '1,000 mcg/mL',
            badgeAr: '⚠️ فخ تركيز (5× أخف) — معامل ×24',
            badgeEn: '⚠️ STRENGTH TRAP (5× weaker) — factor ×24',
            isConfirmed: false,
            stockValue: 1,
            stockUnit: 'mg/mL',
            factor: 24,
            equationText: '(Wt × Dose × 24) ÷ 1 = Wt × Dose × 24'
          }
        ],
        trap: {
          ar: '⚠️ فخ التركيز والوحدة والاستطباب: (1) يوجد في مصر أمبولات 1 mg/mL (معامل ×24) مقابل 5 mg/mL (معامل ×4.8). (2) الوحدة هنا mg/kg/hour وليست mcg. (3) للتهدئة على جهاز التنفس فقط — محاليل التشنجات مختلفة ومنفصلة!',
          en: '⚠️ STRENGTH, UNIT & INDICATION TRAP: (1) 1 mg/mL ampoules also exist in Egypt (factor ×24 vs ×4.8 for 5 mg/mL). (2) Unit is mg/kg/hour. (3) Sedation on ventilation ONLY — seizure infusions are separate!'
        },
        diluents: ['D5W', 'NS', 'Sterile water'],
        diluentNote: {
          ar: 'متوافق مع D5W وNS وماء الحقن المعقم (sterile water for injection). خفّض الجرعة مع الأفيونات واسحبه تدريجياً.',
          en: 'Compatible with D5W, NS, sterile water for injection. Reduce dose with opioids and wean gradually.'
        },
        chosenDose: {
          ar: 'البداية: <32 أسبوع 0.02–0.03؛ ≥32 أسبوع 0.03–0.06؛ الحد المعتاد 0.06؛ أعلى من 0.06 للاستشاري/الأخصائي فقط.',
          en: 'Start: <32 wk 0.02–0.03; ≥32 wk 0.03–0.06; usual max 0.06; >0.06 specialist only.'
        },
        rationale: {
          ar: 'سقف Gomella؛ لم يُعتمد سقف خبراء Neofax (0.2). تجنّب/احذر بشدة تحت 1500 جرام و<35 أسبوع PMA.',
          en: 'Gomella ceiling; Neofax expert 0.2 not adopted. Avoid/caution <1500 g and <35 wk PMA; reduce with opioids, wean.'
        },
        sources: {
          neofax: { ref: 'Neofax (DynaMedex)', text: '24–<32 wk initial 0.02–0.03; >32 wk initial 0.06; some experts up to 0.2; caution <1500 g (IVH/PVL/death risk)' },
          gomella: { ref: 'Gomella p1283', text: '<32 wk initial 0.03; >32 wk initial 0.06; range 0.01–0.06; no IV loading in neonates' },
          cloherty: { ref: 'Cloherty p494/1092', text: 'PPHN adjunct 0.05–0.1; postop algorithm 0.03–0.1, not recommended <35 wk PMA' },
          bedside: { ref: 'Bedside', text: 'No sedation-infusion dose (seizures only p372: 0.06–0.3 — different indication)' }
        },
        doseAlerts: (dose, wt, pma) => {
          const alerts = [];
          if (wt > 0 && wt < 1.5) alerts.push({ level: 'error', ar: 'تحذير وزن <1500 جم: خطر IVH/PVL/وفاة — تجنّب أو استخدم بأقصى حذر!', en: 'Weight <1500 g CAUTION: IVH/PVL/death risk — avoid/extreme caution!' });
          if (pma === 'lt32' || pma === '32_34') alerts.push({ level: 'warning', ar: 'عمر رحمي <35 أسبوع PMA: غير مُوصى به في Cloherty؛ <32 أسبوع ابدأ 0.02–0.03.', en: 'PMA <35 wk: not recommended in Cloherty; if <32 wk start 0.02–0.03.' });
          if (dose > 0.2) alerts.push({ level: 'error', ar: 'يتجاوز جميع جرعات التهدئة! لا تخلط بين جرعة التهدئة والتشنجات.', en: 'Exceeds sedation ceiling! Do not confuse with seizure dosing.' });
          else if (dose > 0.06) alerts.push({ level: 'warning', ar: 'أعلى من الحد المعتاد للتهدئة (0.06 mg/kg/hour): أخصائي/استشاري فقط (Neofax 0.2 غير معتمد).', en: '>0.06 mg/kg/hour: specialist only (Neofax expert 0.2 not adopted).' });
          return alerts;
        }
      },
      {
        id: 'fentanyl',
        stdConc: {
          unit: 'mcg/mL',
          std: 10,
          stdLt500: 10,
          min: 2,
          max: 25,
          isHardMax: true,
          source: 'Neofax',
          noteEn: 'Usual: 10 mcg/mL; range 2–25 mcg/mL — 24 mL conc. = Wt × Dose mcg/mL (check 2–25)',
          noteAr: 'المعتاد: 10 mcg/mL؛ النطاق: 2–25 mcg/mL — تركيز 24 mL = Wt × Dose (تأكد 2–25)'
        },
        name: 'FENTANYL',
        altName: 'opioid analgesia',
        category: 'sedation',
        unit: 'mcg/kg/hour',
        unitType: 'mcg_kg_hr',
        stockStatus: 'assumed',
        pendingDecision: false,
        defaultDose: 0.5,
        sliderMin: 0.25,
        sliderMax: 4,
        sliderStep: 0.25,
        presets: [0.5, 1.0, 1.5, 2.0, 3.0],
        stocks: [
          {
            id: 'fen_50',
            label: '0.05 mg/mL (100 mcg/2 mL)',
            subLabel: '50 mcg/mL (Egyptian ampoule)',
            badgeAr: 'مفترض — تأكد من الأمبول',
            badgeEn: 'Assumed — confirm ampoule',
            isConfirmed: false,
            stockValue: 50, // mcg/mL
            stockUnit: 'mcg/mL',
            factor: 0.48,
            equationText: '(Wt × Dose × 24) ÷ 50 = Wt × Dose × 0.48'
          }
        ],
        trap: {
          ar: '⚠️ فخ الوحدة (1000×): الوحدة هنا mcg/kg/hour وليست mg! المعامل ×0.48 يُستخدم فقط مع الجرعة بوحدة mcg/kg/hour. جرعة التحميل الاختيارية (1–2 mcg/kg خلال 30 دقيقة) ليست جزءاً من سرنجة 24 mL.',
          en: '⚠️ UNIT TRAP (1000×): Dose is in mcg/kg/hour (NOT mg). Factor ×0.48 is ONLY valid for mcg/kg/hour. Optional loading 1–2 mcg/kg over 30 min is NOT part of the 24 mL syringe.'
        },
        diluents: ['D5W', 'NS'],
        diluentNote: {
          ar: 'متوافق مع D5W وNS.',
          en: 'Compatible with D5W, NS.'
        },
        chosenDose: {
          ar: 'ابدأ 0.5 mcg/kg/hour، المعتاد 0.5–2، الحد الأقصى 3.',
          en: 'Start 0.5, usual 0.5–2, max 3 mcg/kg/hour.'
        },
        rationale: {
          ar: 'إجماع Neofax/Cloherty؛ جرعة التحميل الاختيارية خارج هذا الشيت.',
          en: 'Consensus of Neofax/Cloherty; optional loading 1–2 mcg/kg over 30 min is separate.'
        },
        sources: {
          neofax: { ref: 'Neofax (DynaMedex)', text: 'Continuous 0.5–3; consensus recommendation 0.5–2' },
          gomella: { ref: 'Gomella p1259', text: '0.5–1, titrate up to 3 (ECLS 1–5 is separate)' },
          cloherty: { ref: 'Cloherty p494/1089/1092', text: 'Ventilation 0.5–2; postop start 0.5, range 0.5–2; PPHN adjunct 1–3' },
          bedside: { ref: 'Bedside', text: 'No numeric continuous-infusion dose (morphine infusion preferred pp314–316; fentanyl listed for procedures/LISA bolus)' }
        },
        doseAlerts: (dose) => {
          if (dose > 3) return [{ level: 'error', ar: 'يتجاوز الحد الأقصى للشيت (3 mcg/kg/hour)! (نطاق ECLS 1–5 منفصل).', en: 'Exceeds sheet max (3 mcg/kg/hour)! (ECLS 1–5 is separate).' }];
          if (dose > 2) return [{ level: 'warning', ar: 'أعلى من الإجماع (0.5–2) — يصل إلى 3 في PPHN وGomella.', en: '>2 mcg/kg/hour: above consensus 0.5–2 (up to 3 for PPHN/Gomella).' }];
          return [];
        }
      },
      {
        id: 'prostin',
        stdConc: {
          unit: 'mcg/mL',
          std: 10,
          stdLt500: 10,
          min: 2,
          max: 20,
          isHardMax: true,
          source: 'Neofax / ISMP-VON',
          noteEn: 'Standard: 10 mcg/mL; range 2–20 mcg/mL — 24 mL conc. = 60 × Wt × Dose mcg/mL (check 2–20; small baby/low dose may fall below 2)',
          noteAr: 'القياسي: 10 mcg/mL؛ النطاق: 2–20 mcg/mL — تركيز 24 mL = 60 × Wt × Dose (تأكد 2–20؛ المبتسر/الجرعة الصغيرة قد تنزل عن 2)'
        },
        name: 'PROSTIN VR',
        altName: 'alprostadil (PGE1)',
        category: 'ductal',
        unit: 'mcg/kg/min',
        unitType: 'mcg_kg_min',
        stockStatus: 'assumed',
        pendingDecision: true,
        pendingNote: {
          ar: 'قرار معلق للقلب/الوحدة: بداية Cloherty المنخفضة (0.01–0.05) مقابل بداية Neofax/Gomella (0.05–0.1).',
          en: 'Pending cardiology/unit decision: Cloherty low start (0.01–0.05) vs Neofax/Gomella initial (0.05–0.1).'
        },
        defaultDose: 0.05,
        sliderMin: 0.005,
        sliderMax: 0.4,
        sliderStep: 0.005,
        presets: [0.01, 0.02, 0.03, 0.05, 0.1, 0.2],
        stocks: [
          {
            id: 'pro_500',
            label: '500 mcg/mL (direct ampoule)',
            subLabel: '1 mL ampoule = 500 mcg/mL',
            badgeAr: 'مفترض — تأكد من الأمبول',
            badgeEn: 'Assumed — confirm ampoule',
            isConfirmed: false,
            stockValue: 500,
            stockUnit: 'mcg/mL',
            factor: 2.88,
            equationText: '(Wt × Dose × 1440) ÷ 500 = Wt × Dose × 2.88'
          },
          {
            id: 'pro_50',
            label: '50 mcg/mL (intermediate dilution)',
            subLabel: '1 mL of 500 mcg/mL + 9 mL NS',
            badgeAr: 'تحضير وسيط — لا يُحقن مباشرة أبداً!',
            badgeEn: 'Intermediate — NEVER infuse directly!',
            isConfirmed: false,
            stockValue: 50,
            stockUnit: 'mcg/mL',
            factor: 28.8,
            isIntermediate: true,
            equationText: '(Wt × Dose × 1440) ÷ 50 = Wt × Dose × 28.8'
          }
        ],
        trap: {
          ar: '⚠️ تحذير الصنف والتخفيف الوسيط: (1) لا تستبدل أبداً بأمبولات alprostadil 20 mcg (مثل Prostavasin) — مستحضر مختلف! (2) لا تستخدم جرعة dinoprostone (PGE2) من Bedside. (3) المحلول الوسيط 50 mcg/mL (1 mL + 9 mL NS) يُستخدم فوراً لتحضير الـ24 mL ولا يُحقن مباشرة أبداً!',
          en: '⚠️ PRODUCT & INTERMEDIATE TRAP: (1) Do NOT substitute alprostadil 20 mcg ampoules (e.g. Prostavasin) — different product! (2) Do NOT use Bedside dinoprostone (PGE2) dose. (3) 50 mcg/mL intermediate (1 mL + 9 mL NS): use immediately for final dilution — NEVER infuse directly!'
        },
        diluents: ['D5W', 'NS'],
        diluentNote: {
          ar: 'أضف المحلول المخفِّف أولاً ثم الدواء؛ تخلّص من المحلول إذا أصبح عَكِراً (hazy). تأكد من تبديل متواصل بدون انقطاع.',
          en: 'Add diluent to chamber first, then drug; discard if hazy. Ensure uninterrupted changeover.'
        },
        chosenDose: {
          ar: 'ابدأ 0.01–0.05 حسب الحالة (0.05 لو حمضي/غير مستقر أو القناة تُغلق)، وعاير لأقل جرعة فعالة حتى 0.01.',
          en: 'Start 0.01–0.05 by condition (0.05 if acidotic/unwell or duct closing), titrate to lowest effective, maintenance down to 0.01.'
        },
        rationale: {
          ar: 'بداية Cloherty المنخفضة + جرعة صيانة Neofax؛ القرار مقابل Neofax/Gomella (0.05–0.1) لا يزال معلقاً.',
          en: 'Cloherty low start + Neofax maintenance; cardiology/unit decision vs Neofax/Gomella 0.05–0.1 initial — pending.'
        },
        sources: {
          neofax: { ref: 'Neofax (DynaMedex)', text: 'Initial 0.05–0.1, titrate; maintenance may be as low as 0.01; higher initial usually no more effective, more adverse effects' },
          gomella: { ref: 'Gomella p1228', text: 'Initial 0.05–0.1; maintenance 0.01–0.4, lowest rate maintaining oxygenation' },
          cloherty: { ref: 'Cloherty p583', text: 'Usual starting dose 0.01–0.05' },
          bedside: { ref: 'Bedside p340', text: 'Dinoprostone (PGE2, DIFFERENT drug) 0.005–0.05 — do NOT use for Prostin; alprostadil named only as alternative, no dose in chapter' }
        },
        doseAlerts: (dose) => {
          if (dose > 0.4) return [{ level: 'error', ar: 'يتجاوز الحد الأقصى في جميع المراجع (0.4 mcg/kg/min)!', en: 'Exceeds all cited max doses (0.4 mcg/kg/min)!' }];
          if (dose > 0.1) return [{ level: 'error', ar: 'أعلى من 0.1: صيانة Gomella حتى 0.4؛ المعدلات العالية تزيد توقف التنفس والهبوط.', en: '>0.1: Gomella maintenance up to 0.4; higher rates increase adverse effects.' }];
          if (dose > 0.05) return [{ level: 'warning', ar: '0.05–0.1: نطاق البداية في Neofax/Gomella؛ الشيت يفضّل 0.01–0.05 (قرار القلب معلق).', en: '0.05–0.1: Neofax/Gomella initial range; sheet favors 0.01–0.05 (pending decision).' }];
          return [];
        }
      }
    ];

const I18N = {
      ar: {
        title: 'حاسبة السوائل والمحاليل الوريدية لحديثي الولادة',
        subtitle: 'حجم نهائي <span class="ltr" style="white-space:nowrap">24 mL</span> • معدل المضخة <span class="ltr" style="white-space:nowrap">1 mL/hour</span> • لحديثي الولادة فقط • <span class="ltr" style="white-space:nowrap">v7 (29 Dec 2026)</span>',
        draftBadge: 'مسودة (DRAFT) — يلزم اعتماد صيدلية الحضانة قبل الاستخدام السريري',
        storageNote: 'مدد التخزين محذوفة عمداً (تعتمد على العلامة التجارية) — اتبع النشرة الفعلية للمنتج وسياسة التعقيم المحلية.',
        langBtn: 'English',
        tabCalc: 'التسريبات',
        tabFluids: 'السوائل والإلكتروليت',
        tabSheet: 'الجدول السريع',
        tabSources: 'مقارنة المراجع',
        tabSafety: 'التحذيرات والتحضير',
        weightLabel: 'وزن الرضيع (بالجرام)',
        pmaLabel: 'العمر الرحمي (اختياري)',
        pmaUnset: 'غير محدد',
        pmaLt32: '< 32 أسبوع',
        pma3234: '32–34 أسبوع',
        pmaGe35: '≥ 35 أسبوع',
        weightWarnLow: 'تحذير: وزن صغير جداً (<300 g) — راجع القيمة!',
        weightWarnHigh: 'تحذير: وزن مرتفع لحديثي الولادة (>6000 g) — هذا الشيت لحديثي الولادة فقط!',
        weightInvalid: 'أدخل وزناً صحيحاً أكبر من 0',
        doseLabel: 'الجرعة المطلوبة',
        stockLabel: 'اختر تركيز الأمبول / الفيال الفعلي',
        chooseDrug: 'اختر الدواء',
        drugToDraw: 'حجم الدواء المسحوب',
        diluentToAdd: 'المحلول المضاف (لـ <span class="ltr" style="white-space:nowrap">24 mL</span>)',
        finalVol: 'الحجم النهائي للسرنجة',
        pumpRate: 'معدل المضخة',
        totalInSyringe: 'إجمالي الدواء في <span class="ltr" style="white-space:nowrap">24 mL</span>',
        finalConc: 'تركيز السرنجة النهائي',
        inTotalFluids: 'يُحسب <span class="ltr" style="white-space:nowrap">24 mL</span> يومياً ضمن إجمالي السوائل',
        exceeds24Title: 'توقّف! لا تستخدم هذه الطريقة — حجم الدواء يتجاوز <span class="ltr" style="white-space:nowrap">24 mL</span>',
        exceeds24Body: 'الكمية المحسوبة لا تسع داخل سرنجة 24 mL بمعدل 1 mL/hour. اختر تركيز أمبول أعلى (إن وجد) أو راجع الصيدلية الإكلينيكية فوراً لتخفيف أو معدل مختلف.',
        tinyVolTitle: 'تنبيه دقة القياس: حجم الدواء أقل من <span class="ltr" style="white-space:nowrap">0.1 mL</span>',
        tinyVolBody: 'الحجم صغير جداً وقد يصعب سحبه بدقة. استخدم سرنجة دقيقة أو حضّر محلولاً وسيطاً وفق سياسة الصيدلية.',
        tinyVolProstinTip: 'يُنصح بالتبديل إلى التخفيف الوسيط 50 mcg/mL أعلاه (1 mL من 500 mcg/mL + 9 mL NS) للحصول على حجم أدق — ولا تحقن الوسيط مباشرة أبداً!',
        switchProstinBtn: 'تحويل إلى 50 mcg/mL وسيط',
        equationTitle: 'تفصيل المعادلة للمراجعة المستقلة',
        compatTitle: 'المحاليل المتوافقة فقط (للتخفيف)',
        verifyTitle: 'قائمة التحقق المزدوج قبل التشغيل',
        verifySub: 'يتم تصفير التحقق تلقائياً عند تغيير الوزن أو الدواء أو التركيز أو الجرعة.',
        v1: 'تركيز الأمبول / الفيال يطابق الاختيار أعلاه بالضبط',
        v2: 'الجرعة والوحدة (mcg/kg/min vs mg/kg/hr vs mcg/kg/hr) صحيحة',
        v3: 'تمت إعادة الحساب بشكل مستقل ومطابقته للرقم الظاهر',
        v4: 'المحلول المتوافق ومعدل المضخة <span class="ltr" style="white-space:nowrap">1 mL/hour</span> تم تأكيدهما',
        verifiedDone: 'مكتمل التحقق — جاهز للتوقيع المزدوج عند السرير',
        verifiedPending: 'قيد التحقق ({n}/4)',
        copyBtn: 'نسخ ملصق السرنجة',
        printBtn: 'طباعة',
        copiedMsg: 'تم نسخ ملصق السرنجة للحافظة!',
        copyFailMsg: 'تعذّر النسخ التلقائي — يمكنك التحديد يدوياً.',
        confirmedTag: 'مؤكد',
        assumedTag: 'مفترض',
        pendingTag: 'قرار معلق',
        catAll: 'الكل',
        catVaso: 'مقويات القلب والضغط',
        catSed: 'التهدئة والمسكنات',
        catDuct: 'القناة الشريانية',
        chosenTitle: 'الأفضل / المختار للشيت',
        rationaleLabel: 'السبب:',
        sheetHeader: 'الجدول السريع المحسوب للوزن الحالي:',
        sheetNote: 'يمكنك تعديل أي جرعة مباشرة داخل الجدول أو الضغط على الدواء لفتحه في الحاسبة.',
        searchPlaceholder: 'ابحث باسم الدواء...',
        colDrug: 'الدواء / التركيز',
        colDose: 'الجرعة',
        colDraw: 'سحب دواء (mL)',
        colDil: 'مخفّف لـ24 (mL)',
        colRate: 'المعدل',
        openCalc: 'فتح',
        over24Short: '> 24 mL!',
        safetyTitle: 'أهم الفخاخ والتحذيرات عالية الخطورة',
        genEqTitle: 'المعادلات العامة (24 mL بمعدل 1 mL/hour = تكفي 24 ساعة)',
        prepTitle: 'خطوات التحضير والتبديل الآمن',
        prepItems: [
          'اسحب حجم الدواء المحسوب، ثم أضف المحلول المتوافق ليصبح الحجم النهائي بالضبط 24 mL (لا تضف 24 mL فوق الدواء!).',
          'شغّل المضخة بمعدل 1 mL/hour فقط بعد التحقق المزدوج المستقل من الجرعة والوحدة وتركيز المخزون.',
          'احسب 24 mL/يوم لكل سرنجة ضمن إجمالي سوائل الرضيع اليومية.',
          'للمحلول الوسيط من Prostin (50 mcg/mL): حضّر التخفيف النهائي فوراً في NS أو D5W — لا تحقن الوسيط مباشرة أبداً.',
          'أدوية الأوعية وProstin تتطلب تبديلاً آمناً متواصلاً دون انقطاع (uninterrupted changeover).'
        ],
        stockSummaryTitle: 'حالة تأكيد تركيزات المخزون بالوحدة (23 Dec 2026)',
        confirmedStockList: 'تركيزات مؤكدة بالوحدة (3): Adrenaline 1 mg/mL • Dopamine 200 mg/5 mL • Dobutamine 250 mg/20 mL.',
        assumedStockList: 'تركيزات مفترضة يلزم تأكيدها (5): Noradrenaline • Milrinone • Midazolam • Fentanyl • Prostin VR.',
        sourceFooterTitle: 'المصادر والاختصارات',
        sourcesBody: 'Neofax/DynaMedex (norepinephrine, milrinone, midazolam, fentanyl, alprostadil) + لقطات شاشة تطبيق Neofax بتاريخ 23 Dec 2026 (epinephrine, dobutamine, dopamine)؛ Gomella Ch.155؛ Cloherty (فصول PPHN/Shock/Cardiac/Pain)؛ Bedside Neonatal Guidelines 2025–28 (ملف «nice guidelines 26.pdf» — ليس NICE NG195). ملف اللقطات: NICU_infusions_doses_screenshots_2026-12-27.pdf. التركيزات القياسية: Neofax / ISMP-VON Neonatal Drug Concentrations (Nov 2022) عند عدم وجود تركيز في Neofax (adrenaline, dopamine). جرعات التسريب المستمر فقط (جرعات البولص والإنعاش والتحميل مستبعدة). تم فحص التركيزات المصرية مقابل قوائم EDA وقائمة الأدوية الأساسية 2018–2019 (المسجل/المسوّق لا يضمن التوفر بالمخزن).',
        abbrBody: 'NS = sodium chloride 0.9% • D5W / D10W = dextrose 5% / 10% • D5NS = dextrose 5% in NS • LR = lactated Ringer’s • Wt = weight (kg).',
        syringeDrug: 'دواء',
        syringeDil: 'محلول مخفف',
        syringeFinal: 'النهائي: 24 mL',
        noMatches: 'لا توجد أدوية مطابقة للبحث.',
        intermediateWarn: 'تذكير فوري: تحضير 50 mcg/mL يتم بخلط (1 mL من 500 mcg/mL + 9 mL NS). اسحب الحجم المحسوب أعلاه فوراً وأكمله إلى 24 mL في NS أو D5W — لا تحقنه مباشرة أبداً!'
      },
      en: {
        title: 'NICU Fluids, Electrolytes & Infusions Calculator',
        subtitle: '24 mL final volume  •  1 mL/hour  •  Newborns only  •  v7 (29 Dec 2026)',
        draftBadge: 'DRAFT — requires local NICU pharmacy approval before bedside use',
        storageNote: 'Storage times intentionally omitted (brand-dependent) — follow the actual product SmPC and local aseptic policy.',
        langBtn: 'عربي',
        tabCalc: 'Infusions',
        tabFluids: 'Fluids & Electrolytes',
        tabSheet: 'Quick Sheet',
        tabSources: 'Source Comparison',
        tabSafety: 'Safety & Prep',
        weightLabel: 'Patient Weight',
        pmaLabel: 'PMA / GA (optional)',
        pmaUnset: 'Not set',
        pmaLt32: '< 32 wk',
        pma3234: '32–34 wk',
        pmaGe35: '≥ 35 wk',
        weightWarnLow: 'Warning: very low weight (<300 g) — double-check input!',
        weightWarnHigh: 'Warning: high weight (>6000 g) — this sheet is for newborns only!',
        weightInvalid: 'Enter a valid weight > 0',
        doseLabel: 'Prescribed Dose',
        stockLabel: 'Select Exact Ampoule / Vial Stock',
        chooseDrug: 'Select Drug',
        drugToDraw: 'Drug Volume to Draw',
        diluentToAdd: 'Diluent to Add (to 24 mL)',
        finalVol: 'Final Volume',
        pumpRate: 'Pump Rate',
        totalInSyringe: 'Total in 24 mL',
        finalConc: 'Final Concentration',
        inTotalFluids: 'Count 24 mL/day in total fluids',
        exceeds24Title: 'STOP! Do NOT use this method — drug volume exceeds 24 mL',
        exceeds24Body: 'The calculated drug volume does not fit in a 24 mL syringe at 1 mL/hour. Select a higher stock strength (if available) or consult clinical pharmacy immediately.',
        tinyVolTitle: 'Precision Alert: drug volume is < 0.1 mL',
        tinyVolBody: 'Very small volume — verify syringe measurement accuracy or prepare an intermediate dilution per pharmacy policy.',
        tinyVolProstinTip: 'Consider switching to the 50 mcg/mL intermediate dilution above (1 mL of 500 mcg/mL + 9 mL NS) for better accuracy — NEVER infuse intermediate directly!',
        switchProstinBtn: 'Switch to 50 mcg/mL intermediate',
        equationTitle: 'Step-by-Step Equation Check',
        compatTitle: 'Compatible Diluents Only',
        verifyTitle: 'Independent Double-Check Checklist',
        verifySub: 'Automatically resets whenever weight, drug, stock, or dose changes.',
        v1: 'Ampoule / vial concentration matches selected stock exactly',
        v2: 'Dose and units (mcg/kg/min vs mg/kg/hr vs mcg/kg/hr) verified',
        v3: 'Calculation independently re-checked against equation',
        v4: 'Compatible diluent and 1 mL/hour pump rate confirmed',
        verifiedDone: 'All 4 items checked — ready for bedside double sign-off',
        verifiedPending: 'Verification pending ({n}/4)',
        copyBtn: 'Copy Syringe Label',
        printBtn: 'Print',
        copiedMsg: 'Syringe label copied to clipboard!',
        copyFailMsg: 'Could not copy automatically — please select manually.',
        confirmedTag: 'Confirmed',
        assumedTag: 'Assumed',
        pendingTag: 'Pending',
        catAll: 'All',
        catVaso: 'Vasoactive / Inotropes',
        catSed: 'Sedation / Analgesia',
        catDuct: 'Ductal (PGE1)',
        chosenTitle: 'Best / Chosen for Sheet',
        rationaleLabel: 'Reason:',
        sheetHeader: 'Quick Sheet Calculated for Current Weight:',
        sheetNote: 'Edit any dose directly in the table or tap a drug to open it in the calculator.',
        searchPlaceholder: 'Search drug name...',
        colDrug: 'Drug / Stock',
        colDose: 'Dose',
        colDraw: 'Draw (mL)',
        colDil: 'Diluent (mL)',
        colRate: 'Rate',
        openCalc: 'Open',
        over24Short: '> 24 mL!',
        safetyTitle: 'High-Alert Traps & Critical Warnings',
        genEqTitle: 'General Equations (24 mL at 1 mL/hour = 24-hour supply)',
        prepTitle: 'Preparation & Changeover',
        prepItems: [
          'Draw up the calculated drug volume, then add compatible diluent to a FINAL 24 mL (do NOT add 24 mL on top of the drug!).',
          'Infuse at 1 mL/hour only when dose, units, and stock are independently verified.',
          'Count 24 mL/day per infusion in total daily fluids.',
          'Prostin intermediate (50 mcg/mL): prepare final dilution immediately in NS or D5W — never infuse directly.',
          'Ensure safe, uninterrupted changeover for vasoactive drugs and Prostin.'
        ],
        stockSummaryTitle: 'Unit Stock Confirmation Status (23 Dec 2026)',
        confirmedStockList: 'Confirmed unit stocks (3): Adrenaline 1 mg/mL • Dopamine 200 mg/5 mL • Dobutamine 250 mg/20 mL.',
        assumedStockList: 'Assumed stocks requiring confirmation (5): Noradrenaline • Milrinone • Midazolam • Fentanyl • Prostin VR.',
        sourceFooterTitle: 'Sources & Abbreviations',
        sourcesBody: 'Neofax/DynaMedex monographs on Drive (norepinephrine, milrinone, midazolam, fentanyl, alprostadil) + Neofax app screenshots 23 Dec 2026 (epinephrine, dobutamine, dopamine); Gomella Ch.155; Cloherty PPHN/Shock/Cardiac/Pain chapters; Bedside Neonatal Guidelines 2025–28 (file «nice guidelines 26.pdf» — not NICE NG195). Screenshots: NICU_infusions_doses_screenshots_2026-12-27.pdf. Standard concentrations: Neofax monographs / ISMP-VON Neonatal Drug Concentrations (Nov 2022) where Neofax gives none (adrenaline, dopamine). Continuous-infusion doses only; bolus/resuscitation/loading doses excluded. Egyptian strengths checked vs EDA lists & Essential Drug List 2018–2019 (registered/marketed ≠ guaranteed stock).',
        abbrBody: 'NS = sodium chloride 0.9% • D5W / D10W = dextrose 5% / 10% • D5NS = dextrose 5% in NS • LR = lactated Ringer’s • Wt = weight (kg).',
        syringeDrug: 'Drug',
        syringeDil: 'Diluent',
        syringeFinal: 'Final: 24 mL',
        noMatches: 'No matching drugs found.',
        intermediateWarn: 'Immediate prep reminder: 50 mcg/mL = (1 mL of 500 mcg/mL + 9 mL NS). Draw the calculated volume above immediately and dilute to 24 mL final in NS or D5W — NEVER infuse directly!'
      }
    };

    // =========================================================================
    // STATE (with persisted theme & language preference)
    // =========================================================================
    const savedTheme = (() => { try { return localStorage.getItem('nicu_theme') || 'light'; } catch { return 'light'; } })();
    const savedLang = (() => { try { return localStorage.getItem('nicu_lang') || 'ar'; } catch { return 'ar'; } })();
    const savedSize = (() => { try { const v = localStorage.getItem('nicu_size'); return ['normal', 'large', 'xlarge'].includes(v) ? v : 'large'; } catch { return 'large'; } })();
    if (savedTheme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }

    const state = {
      lang: savedLang === 'en' ? 'en' : 'ar',
      theme: document.documentElement.classList.contains('dark') ? 'dark' : 'light',
      size: savedSize,
      tab: 'calc',
      weightUnit: 'g',
      weight: '',
      pma: '',
      drugId: 'adrenaline',
      calcMode: 'forward',
      uiDetails: { std: false, compat: false, eq: false, checks: false, chosen: false },
      reverse: { amount: '', amountUnit: 'mg', vol: '24', rate: '1' },
      stockIds: Object.fromEntries(DRUGS.map(d => [d.id, d.stocks[0].id])),
      doses: Object.fromEntries(DRUGS.map(d => [d.id, d.defaultDose])),
      checks: [false, false, false, false],
      altVolOpen: false,
      altMode: 'std',
      altVol: '',
      fluids: {
        goalMlKgDay: '100',
        feedMode: 'per_feed',
        feedMl: '0',
        feedEveryH: 3,
        feedIncMl: '0',
        feedIncEveryH: 12,
        feedsMlDay: '0',
        feedsMlKgDay: '0',
        activeInfusions: {},
        otherIvMlDay: '0',
        dexPct: '10',
        targetGir: '6',
        bagMode: '24h',
        naDose: '0',
        naStockId: 'nacl_09',
        kDose: '0',
        kStockId: 'kcl_15',
        caDose: '0',
        caUnit: 'ml',
        mgDose: '0',
        mgStockId: 'mgso4_50'
      },
      category: 'all',
      search: ''
    };

    function t(key) {
      return (I18N[state.lang] && I18N[state.lang][key]) ?? key;
    }
    function getDrug(id = state.drugId) {
      return DRUGS.find(d => d.id === id) || DRUGS[0];
    }
    function getStock(drug) {
      const sid = state.stockIds[drug.id];
      return drug.stocks.find(s => s.id === sid) || drug.stocks[0];
    }
    function resetChecks() {
      state.checks = [false, false, false, false];
    }
    function normalizeNumStr(raw) {
      return String(raw ?? '')
        .replace(/[\u0660-\u0669]/g, d => String(d.charCodeAt(0) - 0x0660))
        .replace(/[\u06F0-\u06F9]/g, d => String(d.charCodeAt(0) - 0x06F0))
        .replace(/[\u066B\u060C,]/g, '.')
        .replace(/\s+/g, '');
    }
    function parseNum(raw) {
      const s = normalizeNumStr(raw);
      if (s === '' || s === '.' || s === '-') return NaN;
      const n = Number(s);
      return Number.isFinite(n) ? n : NaN;
    }
    function getWeightKg() {
      const raw = parseNum(state.weight);
      if (!Number.isFinite(raw)) return NaN;
      return state.weightUnit === 'g' ? raw / 1000 : raw;
    }
    function formatWeightEquiv(wtKg) {
      if (!Number.isFinite(wtKg) || wtKg <= 0) return '—';
      return state.weightUnit === 'g'
        ? `${wtKg.toFixed(wtKg < 1 ? 3 : 2)} kg`
        : `${Math.round(wtKg * 1000).toLocaleString('en-US')} g`;
    }
    function formatRate(val) {
      if (!Number.isFinite(val) || val <= 0) return '—';
      if (Number.isInteger(val)) return String(val);
      return String(Number(val.toFixed(3)));
    }
    function formatConcNum(val) {
      if (!Number.isFinite(val)) return '—';
      if (val >= 100) return Math.round(val).toLocaleString('en-US');
      if (val >= 10) return Number(val.toFixed(1)).toString();
      return Number(val.toFixed(3)).toString();
    }
    function getStdConcInfo(drug, wtKg) {
      const sc = drug.stdConc;
      const isLt500 = Number.isFinite(wtKg) && wtKg > 0 && wtKg < 0.5;
      const std = isLt500 ? sc.stdLt500 : sc.std;
      return { ...sc, activeStd: std, isLt500 };
    }
    function checkConcAgainstV7(drug, wtKg, conc) {
      const info = getStdConcInfo(drug, wtKg);
      if (!Number.isFinite(conc) || conc <= 0) return { level: 'none', info, labelAr: '', labelEn: '' };
      if (info.max !== null && conc > info.max + 1e-6) {
        return {
          level: 'error', info,
          labelAr: `أعلى من الحد الأقصى (${formatConcNum(info.max)} ${info.unit})`,
          labelEn: `Exceeds max (${formatConcNum(info.max)} ${info.unit})`
        };
      }
      if (info.min !== null && conc < info.min - 1e-6) {
        return {
          level: 'error', info,
          labelAr: `أقل من الحد الأدنى للنطاق (${formatConcNum(info.min)} ${info.unit})`,
          labelEn: `Below range floor (${formatConcNum(info.min)} ${info.unit})`
        };
      }
      if (info.max === null && conc > info.activeStd + 1e-6) {
        return {
          level: 'warning', info,
          labelAr: `أعلى من التركيز القياسي (${formatConcNum(info.activeStd)} ${info.unit})`,
          labelEn: `Above standard (${formatConcNum(info.activeStd)} ${info.unit})`
        };
      }
      return {
        level: 'ok', info,
        labelAr: info.min !== null && info.max !== null
          ? `ضمن نطاق v7 (${formatConcNum(info.min)}–${formatConcNum(info.max)} ${info.unit})`
          : (info.max !== null
              ? `ضمن الحد الأقصى (≤ ${formatConcNum(info.max)} ${info.unit})`
              : `ضمن القياسي (≤ ${formatConcNum(info.activeStd)} ${info.unit})`),
        labelEn: info.min !== null && info.max !== null
          ? `Inside v7 range (${formatConcNum(info.min)}–${formatConcNum(info.max)} ${info.unit})`
          : (info.max !== null
              ? `Within max (≤ ${formatConcNum(info.max)} ${info.unit})`
              : `Within standard (≤ ${formatConcNum(info.activeStd)} ${info.unit})`)
      };
    }
    function getV7VolOptions(drug, res, wtKg) {
      const info = getStdConcInfo(drug, wtKg);
      const opts = [];
      if (!res.valid || res.totalAmount <= 0) return opts;
      opts.push({
        mode: 'std',
        conc: info.activeStd,
        vol: res.totalAmount / info.activeStd,
        rate: (res.totalAmount / info.activeStd) / 24,
        labelAr: `القياسي${info.isLt500 ? ' (<500 g)' : ''}`,
        labelEn: `Standard${info.isLt500 ? ' (<500 g)' : ''}`
      });
      if (info.max !== null && Math.abs(info.max - info.activeStd) > 1e-6) {
        opts.push({
          mode: 'max',
          conc: info.max,
          vol: res.totalAmount / info.max,
          rate: (res.totalAmount / info.max) / 24,
          labelAr: 'الأقصى (أقل حجم)',
          labelEn: 'Max conc (min vol)'
        });
      }
      if (info.min !== null) {
        opts.push({
          mode: 'min',
          conc: info.min,
          vol: res.totalAmount / info.min,
          rate: (res.totalAmount / info.min) / 24,
          labelAr: 'أدنى تركيز بالنطاق',
          labelEn: 'Range floor'
        });
      }
      return opts;
    }
    function getActiveAltVolume(drug, res, wtKg) {
      if (!res.valid || res.totalAmount <= 0) return { valid: false, targetV: NaN };
      const opts = getV7VolOptions(drug, res, wtKg);
      let targetV = NaN;
      let targetLabel = '';
      if (state.altMode === 'custom') {
        targetV = parseNum(state.altVol);
        targetLabel = state.lang === 'ar' ? 'مخصص' : 'Custom';
      } else {
        const picked = opts.find(o => o.mode === state.altMode) || opts[0];
        if (picked) {
          targetV = picked.vol;
          targetLabel = state.lang === 'ar' ? picked.labelAr : picked.labelEn;
        }
      }
      if (!Number.isFinite(targetV) || targetV <= 0) return { valid: false, targetV: NaN };
      const rate = targetV / 24;
      const dil = targetV - res.drugVol;
      const conc = res.totalAmount / targetV;
      const mult = 24 / targetV;
      const saved = 24 - targetV;
      const concCheck = checkConcAgainstV7(drug, wtKg, conc);
      const impossible = res.drugVol > targetV;
      const exceeds24 = targetV > 24 + 1e-6;
      const equals24 = Math.abs(targetV - 24) <= 1e-6;
      const rateTooLow = rate < 0.1 - 1e-9;
      const deadSpaceRisk = targetV < 6 - 1e-9;
      return { valid: true, targetV, targetLabel, rate, dil, conc, mult, saved, concCheck, impossible, exceeds24, equals24, rateTooLow, deadSpaceRisk };
    }
    function renderAltVolResultsHtml(drug, res, wtKg) {
      const av = getActiveAltVolume(drug, res, wtKg);
      const isAr = state.lang === 'ar';
      if (!res.valid || !av.valid) {
        return `<div class="text-xs text-[var(--muted-foreground)] py-2">${isAr ? 'أدخل حجماً نهائياً صحيحاً لحساب المعدل ومقارنة التركيز بملف v7.' : 'Enter a valid final volume to compute rate and check against v7 concentration limits.'}</div>`;
      }
      if (av.impossible) {
        return `<div class="rounded-xl border tint-error p-3 text-xs font-semibold text-[var(--error)]">⛔ ${isAr ? `لا يمكن! حجم الدواء المحسوب (${formatVol(res.drugVol)} mL) أكبر من الحجم النهائي المختار (${formatRate(av.targetV)} mL).` : `Impossible! Drug volume (${formatVol(res.drugVol)} mL) exceeds chosen volume (${formatRate(av.targetV)} mL).`}</div>`;
      }
      const multTxt = Number(av.mult.toFixed(2));
      const concBadgeCls = av.concCheck.level === 'error' ? 'tint-error text-[var(--error)]'
        : av.concCheck.level === 'warning' ? 'tint-warning text-[var(--foreground)]'
        : 'tint-success text-[var(--success)]';
      return `
        <div class="space-y-2.5">
          <div class="rounded-xl border p-2.5 text-xs font-bold ${concBadgeCls}">
            ${av.concCheck.level === 'error' ? '⛔ ' : av.concCheck.level === 'warning' ? '⚠️ ' : '✓ '}
            ${isAr ? 'فحص التركيز النهائي:' : 'Final conc check:'}
            <span class="num">${formatConcNum(av.conc)} ${av.concCheck.info.unit}</span> — ${isAr ? av.concCheck.labelAr : av.concCheck.labelEn}
          </div>
          <div class="grid grid-cols-2 sm:grid-cols-3 gap-2 text-xs">
            <div class="p-2.5 rounded-xl border border-[var(--card-border)] bg-[var(--card)]">
              <div class="text-[var(--muted-foreground)] font-medium">${isAr ? 'الحجم النهائي (v7)' : 'Final Volume (v7)'}</div>
              <div class="text-lg font-extrabold num mt-0.5">${formatRate(av.targetV)} <span class="text-xs font-semibold">mL</span></div>
            </div>
            <div class="p-2.5 rounded-xl border border-[var(--card-border)] bg-[var(--card)]">
              <div class="text-[var(--muted-foreground)] font-medium">${isAr ? 'معدل المضخة' : 'Pump Rate'}</div>
              <div class="text-lg font-extrabold text-[var(--primary)] num mt-0.5">${formatRate(av.rate)} <span class="text-xs font-semibold">mL/h</span></div>
            </div>
            <div class="p-2.5 rounded-xl border border-[var(--card-border)] bg-[var(--card)] col-span-2 sm:col-span-1">
              <div class="text-[var(--muted-foreground)] font-medium">${av.exceeds24 ? (isAr ? 'سوائل إضافية يومياً' : 'Extra Fluids/day') : (isAr ? 'السوائل الموفَّرة' : 'Fluids Saved')}</div>
              <div class="text-base font-extrabold ${av.exceeds24 ? 'text-[var(--warning)]' : 'text-[var(--success)]'} num mt-0.5">${av.exceeds24 ? `+${formatRate(-av.saved)}` : formatRate(av.saved)} <span class="text-xs font-semibold">mL/day</span></div>
            </div>
          </div>
          <div class="grid grid-cols-2 gap-2 text-xs">
            <div class="p-2 rounded-lg border border-[var(--card-border)] bg-[var(--card)]">
              <span class="text-[var(--muted-foreground)]">${isAr ? 'اسحب دواء:' : 'Draw drug:'}</span>
              <strong class="num ms-1">${formatVol(res.drugVol)} mL</strong>
            </div>
            <div class="p-2 rounded-lg border border-[var(--card-border)] bg-[var(--card)]">
              <span class="text-[var(--muted-foreground)]">${isAr ? 'مخفّف لـ' : 'Diluent to'} ${formatRate(av.targetV)} mL:</span>
              <strong class="num ms-1">${formatVol(av.dil)} mL</strong>
            </div>
          </div>
          ${av.exceeds24 ? `<div class="rounded-xl border tint-primary p-2.5 text-xs leading-relaxed">ℹ️ ${isAr ? `الحجم القياسي (<strong class="num">${formatRate(av.targetV)} mL</strong>) أكبر من 24 mL لأن 24 mL يكون <strong>أكثر تركيزاً</strong> من تركيز v7 عند هذه الجرعة/الوزن. استخدم هذا الحجم مع معدل <strong class="num">${formatRate(av.rate)} mL/h</strong> للبقاء على التركيز القياسي.` : `Standard-concentration volume (<strong class="num">${formatRate(av.targetV)} mL</strong>) exceeds 24 mL because 24 mL is MORE concentrated than the v7 limit. Infuse at <strong class="num">${formatRate(av.rate)} mL/h</strong> to stay at the standard concentration.`}</div>` : ''}
          ${av.rateTooLow ? `<div class="rounded-xl border tint-error p-2.5 text-xs font-semibold text-[var(--error)]">⛔ ${isAr ? `معدل المضخة (${formatRate(av.rate)} mL/h) أقل من الحد العملي لمعظم مضخات الحضانة (0.1 mL/h) — يُفضّل حجم أكبر أو اعتماد الصيدلية.` : `Pump rate (${formatRate(av.rate)} mL/h) is below practical syringe-pump minimum (0.1 mL/h).`}</div>` : ''}
          ${av.deadSpaceRisk ? `<div class="rounded-xl border tint-warning p-2.5 text-xs font-medium">⚠️ ${isAr ? 'انتبه للفراغ الميت في الوصلة والسرنجة (dead space ~1–3 mL): الحجم أقل من 6 mL قد لا يكفي لملء الوصلة والتحضير.' : 'Dead-space warning (~1–3 mL): final volume < 6 mL may be insufficient for priming.'}</div>` : ''}
          <div class="rounded-xl border tint-warning p-2.5 text-xs leading-relaxed">
            <strong>⚠️ ${isAr ? 'تنبيه سلامة:' : 'Safety Warning:'}</strong>
            ${isAr
              ? `اضبط المضخة بالضبط على <strong class="num">${formatRate(av.rate)} mL/h</strong> (بدل 1 mL/h) — تركها على 1 mL/h يغيّر الجرعة بمقدار <strong class="num">${multTxt}×</strong>! المصدر: ${av.concCheck.info.source}.`
              : `Set the pump to EXACTLY <strong class="num">${formatRate(av.rate)} mL/h</strong> (NOT 1 mL/h) — leaving it at 1 mL/h changes delivery by <strong class="num">${multTxt}×</strong>! Source: ${av.concCheck.info.source}.`}
          </div>
        </div>
      `;
    }

    function formatVol(val) {
      if (!Number.isFinite(val) || val < 0) return '—';
      if (val === 0) return '0.00';
      if (val < 1) return val.toFixed(3);
      return val.toFixed(2);
    }
    function formatAmount(val, unit) {
      if (!Number.isFinite(val)) return '—';
      if (unit === 'mg') return val < 1 ? `${val.toFixed(3)} mg` : `${val.toFixed(2)} mg`;
      if (val >= 10000) return `${(val / 1000).toFixed(2)} mg (${Math.round(val).toLocaleString('en-US')} mcg)`;
      if (val >= 100) return `${val.toFixed(1)} mcg`;
      return `${val.toFixed(2)} mcg`;
    }
    function escapeHtml(str) {
      return String(str).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
    }

    function calculate(drug, stock, wt, dose) {
      if (!Number.isFinite(wt) || wt <= 0 || !Number.isFinite(dose) || dose < 0) {
        return { valid: false, drugVol: NaN, diluentVol: NaN, totalAmount: NaN, totalUnit: 'mcg', finalConc: NaN, exceeds24: false, tinyVol: false, eqEvaluated: '' };
      }
      const drugVol = wt * dose * stock.factor;
      const diluentVol = 24 - drugVol;
      const exceeds24 = drugVol > 24;
      const tinyVol = drugVol > 0 && drugVol < 0.1;

      let totalAmount = 0;
      let totalUnit = 'mcg';
      let eqEvaluated = '';
      if (drug.unitType === 'mcg_kg_min') {
        totalAmount = drugVol * stock.stockValue;
        totalUnit = 'mcg';
        eqEvaluated = `(${wt} × ${dose} × 1440) ÷ ${stock.stockValue.toLocaleString('en-US')} = ${wt} × ${dose} × ${stock.factor}`;
      } else if (drug.unitType === 'mg_kg_hr') {
        totalAmount = drugVol * stock.stockValue;
        totalUnit = 'mg';
        eqEvaluated = `(${wt} × ${dose} × 24) ÷ ${stock.stockValue} = ${wt} × ${dose} × ${stock.factor}`;
      } else {
        totalAmount = drugVol * stock.stockValue;
        totalUnit = 'mcg';
        eqEvaluated = `(${wt} × ${dose} × 24) ÷ ${stock.stockValue} = ${wt} × ${dose} × ${stock.factor}`;
      }
      return { valid: true, drugVol, diluentVol, totalAmount, totalUnit, finalConc: totalAmount / 24, exceeds24, tinyVol, eqEvaluated };
    }

    function showToast(msg) {
      const box = document.getElementById('toast');
      box.textContent = msg;
      box.classList.remove('hidden');
      clearTimeout(showToast._timer);
      showToast._timer = setTimeout(() => box.classList.add('hidden'), 2400);
    }

    function copySyringeLabel() {
      const drug = getDrug();
      const stock = getStock(drug);
      const dose = parseNum(state.doses[drug.id]);
      const wt = getWeightKg();
      const res = calculate(drug, stock, wt, dose);
      if (!res.valid) return;

      const text = [
        `=== NICU 24 mL SYRINGE LABEL (DRAFT) ===`,
        `Drug: ${drug.name} (${drug.altName})`,
        `Weight: ${Math.round(wt * 1000)} g (${wt.toFixed(wt < 1 ? 3 : 2)} kg)${state.pma ? ` | PMA: ${state.pma === 'lt32' ? '<32 wk' : state.pma === '32_34' ? '32-34 wk' : '>=35 wk'}` : ''}`,
        `Dose: ${dose} ${drug.unit}`,
        `Stock: ${stock.label} (${stock.subLabel})`,
        ...( (() => {
          const av = state.altVolOpen ? getActiveAltVolume(drug, res, wt) : null;
          if (av && av.valid && !av.equals24 && !av.impossible) {
            return [
              `*** v7 STANDARD/ALT CONCENTRATION MODE (${av.targetLabel}) ***`,
              `Draw Drug: ${formatVol(res.drugVol)} mL + Diluent to ${formatRate(av.targetV)} mL (${formatVol(av.dil)} mL)`,
              `Final Volume: ${formatRate(av.targetV)} mL | Pump Rate: ${formatRate(av.rate)} mL/hour (NOT 1 mL/h!)`,
              `Final Conc: ${formatConcNum(av.conc)} ${av.concCheck.info.unit} [${av.concCheck.labelEn}]`
            ];
          }
          const c24 = checkConcAgainstV7(drug, wt, res.finalConc);
          return [
            res.exceeds24
              ? `ALERT: Drug volume ${formatVol(res.drugVol)} mL EXCEEDS 24 mL — DO NOT USE!`
              : `Draw Drug: ${formatVol(res.drugVol)} mL + Diluent to 24 mL (${formatVol(res.diluentVol)} mL)`,
            `Final Volume: 24 mL | Pump Rate: 1 mL/hour`,
            `Total in 24 mL: ${formatAmount(res.totalAmount, res.totalUnit)} | Conc: ${formatAmount(res.finalConc, res.totalUnit)}/mL`,
            `v7 Std Conc Check: ${c24.labelEn}`
          ];
        })() ),
        `Compatible Diluents: ${drug.diluents.join(', ')}`,
        `Double-check: ${state.checks.filter(Boolean).length}/4 Checked`,
        `Source: NICU_infusions_reviewed_v7 (29 Dec 2026) — DRAFT, verify independently!`
      ].join('\n');

      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(() => showToast(t('copiedMsg')), () => showToast(t('copyFailMsg')));
      } else {
        showToast(t('copyFailMsg'));
      }
    }

    function renderSyringeSVG(drugVol, exceeds24) {
      const clamped = Math.max(0, Math.min(24, Number.isFinite(drugVol) ? drugVol : 0));
      const barW = 240, startX = 36;
      const drugPx = (clamped / 24) * barW;
      const drugFill = exceeds24 ? 'var(--error)' : 'var(--primary)';
      const dilFill = 'var(--muted-bg)';
      const ticks = [0, 6, 12, 18, 24];

      return `
        <div class="syringe-wrap">
          <svg viewBox="0 0 310 72" class="syringe-svg ltr" role="img" aria-label="24 mL syringe visualization">
            <rect x="10" y="25" width="16" height="10" rx="2" fill="var(--secondary)" stroke="var(--border)" stroke-width="1"/>
            <rect x="26" y="19" width="10" height="22" rx="2" fill="var(--secondary)" stroke="var(--border)" stroke-width="1"/>
            <rect x="${startX}" y="12" width="${barW}" height="36" rx="4" fill="${dilFill}" stroke="var(--border)" stroke-width="1.5"/>
            ${drugPx > 0 ? `<rect x="${startX + 1}" y="13.5" width="${Math.max(drugPx - 1, 2)}" height="33" rx="2.5" fill="${drugFill}" opacity="0.92"/>` : ''}
            ${exceeds24 ? `<rect x="${startX}" y="12" width="${barW}" height="36" rx="4" fill="none" stroke="var(--error)" stroke-width="2.5" stroke-dasharray="6 3"/>` : ''}
            ${ticks.map(tk => {
              const x = startX + (tk / 24) * barW;
              return `
                <line x1="${x}" y1="12" x2="${x}" y2="21" stroke="var(--foreground)" stroke-width="1" opacity="0.5"/>
                <line x1="${x}" y1="39" x2="${x}" y2="48" stroke="var(--foreground)" stroke-width="1" opacity="0.5"/>
                <text x="${x}" y="64" text-anchor="middle" font-size="12" fill="var(--muted-foreground)" font-family="ui-monospace, monospace">${tk}</text>
              `;
            }).join('')}
            <rect x="${startX + barW}" y="26" width="18" height="8" fill="var(--secondary)" stroke="var(--border)" stroke-width="1"/>
            <rect x="${startX + barW + 18}" y="14" width="6" height="32" rx="2" fill="var(--muted-foreground)"/>
            ${!exceeds24 && drugPx >= 48 ? `<text x="${startX + drugPx / 2}" y="34" text-anchor="middle" font-size="12" font-weight="700" fill="var(--primary-foreground)" font-family="ui-monospace, monospace">${formatVol(drugVol)}</text>` : ''}
            ${!exceeds24 && (barW - drugPx) >= 85 ? `<text x="${startX + drugPx + (barW - drugPx) / 2}" y="34" text-anchor="middle" font-size="12" fill="var(--muted-foreground)" font-family="ui-monospace, monospace">24 mL</text>` : ''}
          </svg>
          <div class="syringe-legend">
            <span><span class="legend-dot" style="background:${drugFill}"></span>${t('syringeDrug')}: <strong class="num" style="color:var(--foreground)">${formatVol(drugVol)} mL</strong></span>
            <span><span class="legend-dot" style="background:${dilFill};border:1px solid var(--border)"></span>${t('syringeDil')}: <strong class="num" style="color:var(--foreground)">${exceeds24 ? '—' : `${formatVol(24 - drugVol)} mL`}</strong></span>
            <strong style="color:var(--foreground)">${t('syringeFinal')}</strong>
          </div>
        </div>
      `;
    }

    function renderHeader() {
      const isAr = state.lang === 'ar';
      const tabs = [
        { id: 'calc', label: t('tabCalc') },
        { id: 'fluids', label: isAr ? 'السوائل والتغذية' : 'Fluids & Nutrition' },
        { id: 'sheet', label: isAr ? 'الجدول والطوارئ' : 'Quick & Resus' },
        { id: 'beds', label: isAr ? `الحضانات${state.beds && state.beds.length ? ` (${state.beds.length})` : ''}` : `Beds${state.beds && state.beds.length ? ` (${state.beds.length})` : ''}` },
        { id: 'sources', label: isAr ? 'المراجع والإعدادات' : 'Ref & Setup' }
      ];
      return `
        <header class="header-wrap no-print">
          <div class="header-top">
            <div class="brand-row">
              <div class="brand-icon" aria-hidden="true">
                <img src="./nicu-icon-v2-192.png" alt="" class="brand-icon-img" />
              </div>
              <div style="min-width:0">
                <h1>${t('title')}</h1>
                <p class="subtitle" style="text-align:${isAr ? 'right' : 'left'}">${t('subtitle')}</p>
              </div>
            </div>
            <details class="display-menu" id="display-menu">
              <summary class="display-trigger" aria-label="${isAr ? 'إعدادات العرض' : 'Display settings'}">
                <span aria-hidden="true">⚙</span>
                <span>${isAr ? 'العرض' : 'Display'}</span>
              </summary>
              <div class="display-popover">
                <div class="pop-row">
                  <span class="pop-label">${isAr ? 'حجم الخط' : 'Text Size'}</span>
                  <div class="size-group ltr" role="group" aria-label="${isAr ? 'حجم الخط والكروت' : 'Card & Text Size'}">
                    <button type="button" data-size-btn="normal" class="size-btn ${state.size === 'normal' ? 'active' : ''}">A</button>
                    <button type="button" data-size-btn="large" class="size-btn ${state.size === 'large' ? 'active' : ''}">A+</button>
                    <button type="button" data-size-btn="xlarge" class="size-btn ${state.size === 'xlarge' ? 'active' : ''}">A++</button>
                  </div>
                </div>
                <div class="pop-row">
                  <span class="pop-label">${isAr ? 'المظهر' : 'Theme'}</span>
                  <button id="btn-theme" type="button" class="btn btn-sm" style="min-height:36px;padding:0 12px">
                    ${state.theme === 'dark' ? (isAr ? '☀ فاتح' : '☀ Light') : (isAr ? '☾ داكن' : '☾ Dark')}
                  </button>
                </div>
                <div class="pop-row">
                  <span class="pop-label">${isAr ? 'اللغة' : 'Language'}</span>
                  <button id="btn-lang" type="button" class="btn btn-sm" style="min-height:36px;padding:0 12px">${t('langBtn')}</button>
                </div>
              </div>
            </details>
          </div>

          <details class="draft-strip">
            <summary>
              <span>⚠ ${isAr ? 'مسودة — يلزم اعتماد الصيدلية' : 'DRAFT — pharmacy review needed'}</span>
              <span class="draft-strip-hint">${isAr ? 'التفاصيل' : 'Details'}</span>
            </summary>
            <div class="draft-strip-body">${t('draftBadge')} — ${t('storageNote')}</div>
          </details>

          <nav class="tabs-nav" role="tablist">
            ${tabs.map(tb => `
              <button type="button" data-tab="${tb.id}" role="tab" aria-selected="${state.tab === tb.id}"
                class="tab-btn ${state.tab === tb.id ? 'active' : ''}">${tb.label}</button>
            `).join('')}
          </nav>
        </header>
      `;
    }

    function wtAlertHtml(wt) {
      const rawEmpty = normalizeNumStr(state.weight) === '';
      if (rawEmpty) {
        return `<p class="wt-empty-hint">${state.lang === 'ar' ? 'أدخل وزن الرضيع لبدء الحساب' : 'Enter baby weight to calculate'}</p>`;
      }
      if (!Number.isFinite(wt) || wt <= 0) return `<p class="text-xs fw-bold text-error" style="margin:4px 0 0">${t('weightInvalid')}</p>`;
      if (wt < 0.3) return `<p class="text-xs fw-bold text-warning" style="margin:4px 0 0">${t('weightWarnLow')}</p>`;
      if (wt > 6.0) return `<p class="text-xs fw-bold text-error" style="margin:4px 0 0">${t('weightWarnHigh')}</p>`;
      return '';
    }

    function renderPatientBar() {
      const wtKg = getWeightKg();
      const isG = state.weightUnit === 'g';
      const isAr = state.lang === 'ar';
      return `
        <section class="card weight-card-compact">
          <div class="weight-row-compact">
            <label for="input-weight" class="section-label" style="margin:0">${isAr ? 'وزن الرضيع' : 'Weight'}</label>
            <div class="weight-input-cluster">
              <input id="input-weight" type="text" inputmode="${isG ? 'numeric' : 'decimal'}" autocomplete="off" autocorrect="off" spellcheck="false" dir="ltr" value="${escapeHtml(state.weight)}" placeholder="${isG ? (isAr ? 'مثال: 2000' : 'e.g. 2000') : (isAr ? 'مثال: 2.0' : 'e.g. 2.0')}" class="input input-lg num" />
              <div class="size-group ltr" role="group" aria-label="Weight unit">
                <button type="button" data-wt-unit="g" class="size-btn ${isG ? 'active' : ''}">g</button>
                <button type="button" data-wt-unit="kg" class="size-btn ${!isG ? 'active' : ''}">kg</button>
              </div>
              <span id="weight-grams" class="text-xs fw-bold text-muted num" style="white-space:nowrap">(${formatWeightEquiv(wtKg)})</span>
            </div>
          </div>
          <div id="weight-alert">${wtAlertHtml(wtKg)}</div>
        </section>
      `;
    }

    function getDefaultRevUnit(drug) {
      return (drug.id === 'fentanyl' || drug.id === 'prostin') ? 'mcg' : 'mg';
    }

    function computeReverseDose(drug, wt) {
      const rev = state.reverse || { amount: '', amountUnit: getDefaultRevUnit(drug), vol: '24', rate: '1' };
      const amt = parseNum(rev.amount);
      const vol = parseNum(rev.vol);
      const rate = parseNum(rev.rate);
      const unit = rev.amountUnit || getDefaultRevUnit(drug);
      const wtValid = Number.isFinite(wt) && wt > 0;
      const amtValid = Number.isFinite(amt) && amt > 0;
      const volValid = Number.isFinite(vol) && vol > 0;
      const rateValid = Number.isFinite(rate) && rate >= 0;
      if (!wtValid || !amtValid || !volValid || !rateValid) {
        return { valid: false, wtValid, amtValid, volValid, rateValid, dose: NaN, concInStdUnit: NaN, concMcgMl: NaN, concMgMl: NaN, eqText: '' };
      }
      const totalMcg = unit === 'mg' ? amt * 1000 : amt;
      const totalMg = unit === 'mg' ? amt : amt / 1000;
      const concMcgMl = totalMcg / vol;
      const concMgMl = totalMg / vol;

      let dose = NaN;
      let eqText = '';
      if (drug.unitType === 'mcg_kg_min') {
        dose = (concMcgMl * rate) / (wt * 60);
        eqText = `(${formatConcNum(totalMcg)} mcg ÷ ${formatRate(vol)} mL) × ${formatRate(rate)} mL/h ÷ (${wt.toFixed(wt < 1 ? 3 : 2)} kg × 60)`;
      } else if (drug.unitType === 'mg_kg_hr') {
        dose = (concMgMl * rate) / wt;
        eqText = `(${formatConcNum(totalMg)} mg ÷ ${formatRate(vol)} mL) × ${formatRate(rate)} mL/h ÷ ${wt.toFixed(wt < 1 ? 3 : 2)} kg`;
      } else {
        dose = (concMcgMl * rate) / wt;
        eqText = `(${formatConcNum(totalMcg)} mcg ÷ ${formatRate(vol)} mL) × ${formatRate(rate)} mL/h ÷ ${wt.toFixed(wt < 1 ? 3 : 2)} kg`;
      }
      const stdInfo = getStdConcInfo(drug, wt);
      const concInStdUnit = stdInfo.unit === 'mg/mL' ? concMgMl : concMcgMl;
      return { valid: true, wtValid, amtValid, volValid, rateValid, dose, concInStdUnit, concMcgMl, concMgMl, totalMcg, totalMg, vol, rate, unit, eqText };
    }

    function formatRevDose(val, unitType) {
      if (!Number.isFinite(val) || val < 0) return '—';
      if (val === 0) return '0';
      if (unitType === 'mcg_kg_min') {
        if (val < 0.01) return val.toFixed(4);
        if (val < 1) return val.toFixed(3).replace(/0+$/, '').replace(/\.$/, '');
        return val.toFixed(2).replace(/0+$/, '').replace(/\.$/, '');
      }
      if (val < 0.1) return val.toFixed(3).replace(/0+$/, '').replace(/\.$/, '');
      return val.toFixed(2).replace(/0+$/, '').replace(/\.$/, '');
    }

    function renderReverseOutputHtml(drug, wt) {
      const isAr = state.lang === 'ar';
      const r = computeReverseDose(drug, wt);
      const alerts = r.valid ? drug.doseAlerts(r.dose, wt, state.pma) : [];
      const stdChk = r.valid ? checkConcAgainstV7(drug, wt, r.concInStdUnit) : null;
      const canConvert = r.valid && r.dose > 0;
      const emptyMsg = !r.wtValid
        ? (isAr ? 'أدخل وزن الرضيع بالأعلى أولاً لحساب الجرعة الفعلية.' : 'Enter baby weight above first to compute the actual dose.')
        : (isAr ? 'أدخل كمية الدواء داخل السرنجة ومعدّل المضخة لعرض الجرعة الفعلية فوراً.' : 'Enter syringe drug amount and pump rate to see the exact current dose.');

      return `
        ${alerts.map(a => `
          <div class="box-soft ${a.level === 'error' ? 'tint-error text-error' : a.level === 'warning' ? 'tint-warning' : 'tint-primary'} fw-bold">
            ${a.level === 'error' ? '⛔ ' : a.level === 'warning' ? '⚠️ ' : 'ℹ️ '}${isAr ? a.ar : a.en}
          </div>
        `).join('')}

        <div class="card stack-md">
          <div class="rev-hero ${r.valid ? 'tint-primary' : 'tint-muted'}">
            <div class="kpi-label">${isAr ? 'الجرعة الفعلية الحالية' : 'Current Actual Dose'}</div>
            <div class="rev-hero-val num ${r.valid ? 'text-primary' : 'text-muted'}" style="margin-top:6px">
              ${r.valid ? formatRevDose(r.dose, drug.unitType) : '—'}
            </div>
            <div class="mono text-sm fw-bold ltr ${r.valid ? 'text-primary' : 'text-muted'}" style="margin-top:4px">${drug.unit}</div>
            ${!r.valid ? `<div class="text-xs text-muted" style="margin-top:10px">${emptyMsg}</div>` : ''}
          </div>

          ${r.valid ? `
            <div class="facts-grid">
              <div class="fact-box tint-muted">
                <div class="text-muted">${isAr ? 'تركيز السرنجة' : 'Syringe Conc.'}</div>
                <div class="fw-bold num">${formatConcNum(r.concInStdUnit)} ${stdChk.info.unit}</div>
              </div>
              <div class="fact-box tint-muted">
                <div class="text-muted">${isAr ? 'معدل المضخة' : 'Pump Rate'}</div>
                <div class="fw-bold num">${formatRate(r.rate)} mL/h</div>
              </div>
            </div>

            <div class="box-soft ${stdChk.level === 'error' ? 'tint-error text-error' : stdChk.level === 'warning' ? 'tint-warning text-warning' : 'tint-success text-success'} stack-xs text-xs">
              <div class="fw-bold">${stdChk.level === 'error' ? '⛔ ' : stdChk.level === 'warning' ? '⚠️ ' : '✓ '}${isAr ? stdChk.labelAr : stdChk.labelEn}</div>
              <div style="color:var(--foreground)">${isAr ? stdChk.info.noteAr : stdChk.info.noteEn}</div>
            </div>

            <div class="box-soft tint-muted stack-xs">
              <div class="fw-bold text-xs">${isAr ? 'الحسبة المستخدمة' : 'Calculation'}</div>
              <div class="mono text-xs ltr" style="text-align:${isAr ? 'right' : 'left'};word-break:break-word">${r.eqText} = <span class="text-primary fw-bold">${formatRevDose(r.dose, drug.unitType)} ${drug.unit}</span></div>
            </div>

            <button type="button" id="btn-rev-to-fwd" class="btn btn-primary" ${!canConvert ? 'disabled' : ''}>
              ↺ ${isAr ? 'تحويل لتحضير سرنجة 24 mL على نفس الجرعة' : 'Convert to 24 mL @ 1 mL/h prep'}
            </button>
          ` : ''}
        </div>
      `;
    }

    function renderCalcOutputHtml(drug, stock, wt, dose) {
      const isAr = state.lang === 'ar';
      const det = state.uiDetails || (state.uiDetails = { std: false, compat: false, eq: false, checks: false, chosen: false });
      const res = calculate(drug, stock, wt, dose);
      const alerts = res.valid ? drug.doseAlerts(dose, wt, state.pma) : [];
      const checkedCount = state.checks.filter(Boolean).length;
      const allChecked = checkedCount === 4;
      const c24 = checkConcAgainstV7(drug, wt, res.finalConc);
      const opts = getV7VolOptions(drug, res, wt);
      const stdOpt = opts[0];
      const avChk = (state.altVolOpen && res.valid) ? getActiveAltVolume(drug, res, wt) : null;
      const usingAlt = !!(avChk && avChk.valid && !avChk.equals24 && !avChk.impossible);
      const heroTotalVol = usingAlt ? formatRate(avChk.vol) : '24';
      const heroRate = usingAlt ? formatRate(avChk.rate) : '1';
      const heroDil = usingAlt ? formatVol(Math.max(0, avChk.vol - res.drugVol)) : (res.valid && !res.exceeds24 ? formatVol(res.diluentVol) : '—');
      const stdBadge = !res.valid ? '' : (c24.level === 'error' ? '⛔' : c24.level === 'warning' ? '⚠️' : '✓');
      const stdAccCls = !res.valid ? '' : (c24.level === 'error' ? 'acc-error' : c24.level === 'warning' ? 'acc-warning' : '');
      const yInfo = YSITE_INFO.find(x => x.id === drug.id);

      return `
        ${alerts.map(a => `
          <div class="box-soft ${a.level === 'error' ? 'tint-error text-error' : a.level === 'warning' ? 'tint-warning' : 'tint-primary'} fw-bold">
            ${a.level === 'error' ? '⛔ ' : a.level === 'warning' ? '⚠️ ' : 'ℹ️ '}${isAr ? a.ar : a.en}
          </div>
        `).join('')}

        <div class="card stack-md ${res.exceeds24 ? 'card-error-border' : ''}">
          ${res.exceeds24 ? `
            <div class="box-soft tint-error">
              <div class="text-sm fw-extra text-error">⛔ ${t('exceeds24Title')}</div>
              <div class="text-xs" style="margin-top:4px">${t('exceeds24Body')}</div>
            </div>
          ` : ''}

          ${!res.exceeds24 && res.tinyVol ? `
            <div class="box-soft tint-warning stack-xs">
              <div class="fw-bold">⚠️ ${t('tinyVolTitle')}</div>
              <div>${t('tinyVolBody')}</div>
              ${drug.id === 'prostin' && stock.id === 'pro_500' ? `
                <div class="row-between" style="padding-top:4px">
                  <span class="fw-bold">${t('tinyVolProstinTip')}</span>
                  <button type="button" id="btn-switch-prostin" class="btn btn-primary btn-sm">${t('switchProstinBtn')}</button>
                </div>
              ` : ''}
            </div>
          ` : ''}

          <!-- Hero 3 numbers: Draw • Total/Diluent • Rate -->
          <div class="kpi-grid-3">
            <div class="kpi-box ${res.exceeds24 ? 'tint-error' : 'tint-primary'}">
              <div class="kpi-label">${isAr ? 'اسحب' : 'Draw'}</div>
              <div class="kpi-value num ${res.exceeds24 ? 'text-error' : 'text-primary'}">
                ${res.valid ? formatVol(res.drugVol) : '—'} <span class="kpi-unit">mL</span>
              </div>
            </div>
            <div class="kpi-box tint-muted">
              <div class="kpi-label">${isAr ? 'كمّل لحد' : 'Total Vol'}</div>
              <div class="kpi-value num">${res.valid && !res.exceeds24 ? `${heroTotalVol} <span class="kpi-unit">mL</span>` : '—'}</div>
              <div class="kpi-sub num">${res.valid && !res.exceeds24 ? `+ ${heroDil} mL` : ''}</div>
            </div>
            <div class="kpi-box tint-muted kpi-hero-rate">
              <div class="kpi-label">${isAr ? 'المعدّل' : 'Rate'}</div>
              <div class="kpi-value num">${res.valid && !res.exceeds24 ? `${heroRate} <span class="kpi-unit">mL/h</span>` : '—'}</div>
              ${usingAlt ? `<div class="kpi-sub text-primary">${isAr ? 'حجم بديل' : 'Alt vol'}</div>` : `<div class="kpi-sub">${isAr ? 'تُحسب ضمن السوائل' : 'Count in fluids'}</div>`}
            </div>
          </div>

          ${!res.valid ? `<div class="box-soft tint-muted text-xs" style="text-align:center">${isAr ? 'أدخل وزن الرضيع بالأعلى لعرض كمية السحب والمحلول.' : 'Enter baby weight above to display draw &amp; diluent volumes.'}</div>` : renderSyringeSVG(res.drugVol, res.exceeds24)}

          <div class="row-wrap no-print">
            <button type="button" id="btn-copy-label" class="btn" style="flex:1;min-width:120px" ${!res.valid ? 'disabled' : ''}>${t('copyBtn')}</button>
            <button type="button" id="btn-open-label" class="btn btn-primary">🏷 ${isAr ? 'ملصق 5×3' : 'Label 5×3'}</button>
            <button type="button" id="btn-print" class="btn">${t('printBtn')}</button>
          </div>

          <!-- Accordion 1: v7 Standard Conc & optional <24 mL volume -->
          <details class="ui-acc ${stdAccCls} no-print" data-detail="std" ${det.std ? 'open' : ''}>
            <summary>
              <span>${stdBadge ? stdBadge + ' ' : '🧪 '}${isAr ? 'التركيز القياسي (v7) وخيار حجم أقل' : 'v7 Standard Conc. &amp; Min Volume'}</span>
              <span class="ui-acc-chev">▾</span>
            </summary>
            <div class="ui-acc-body">
              <div class="box-soft ${res.valid ? (c24.level === 'error' ? 'tint-error text-error' : c24.level === 'warning' ? 'tint-warning text-warning' : 'tint-success text-success') : 'tint-muted'} stack-xs text-xs">
                <div class="row-between" style="align-items:center">
                  <strong>${isAr ? 'تركيز 24 mL:' : '24 mL Conc:'} <span class="num">${res.valid ? formatConcNum(res.finalConc) + ' ' + c24.info.unit : '—'}</span></strong>
                  <span class="alt-vol-badge">${c24.info.source}</span>
                </div>
                <div style="color:var(--foreground)">${res.valid ? (isAr ? c24.labelAr : c24.labelEn) + ' — ' : ''}${isAr ? c24.info.noteAr : c24.info.noteEn}</div>
                ${res.valid && c24.level !== 'ok' && stdOpt ? `<div class="fw-bold">${isAr ? `القياسي: ${formatRate(stdOpt.vol)} mL @ ${formatRate(stdOpt.rate)} mL/h.` : `Standard: ${formatRate(stdOpt.vol)} mL @ ${formatRate(stdOpt.rate)} mL/h.`}</div>` : ''}
              </div>
              <div class="box-soft ${state.altVolOpen ? 'tint-primary' : 'tint-muted'} stack-sm">
                <button type="button" id="btn-toggle-alt-vol" class="alt-vol-toggle">
                  <span>💧 ${isAr
                    ? (state.altVolOpen ? 'إخفاء حسبة الحجم البديل' : (stdOpt && stdOpt.vol < 23.99 ? `اختيار أقل حجم مسموح: ${formatRate(stdOpt.vol)} mL @ ${formatRate(stdOpt.rate)}/h` : 'اختيار حجم / تركيز بديل من v7'))
                    : (state.altVolOpen ? 'Hide alt-volume mode' : (stdOpt && stdOpt.vol < 23.99 ? `Use min vol: ${formatRate(stdOpt.vol)} mL @ ${formatRate(stdOpt.rate)}/h` : 'Use v7 alt volume & rate'))}</span>
                  <span class="alt-vol-badge">${state.altVolOpen ? (isAr ? 'إغلاق ▴' : 'Hide ▴') : (isAr ? 'تفعيل ▾' : 'Enable ▾')}</span>
                </button>
                ${state.altVolOpen ? `
                  <div class="stack-sm divider-t">
                    <div class="row-wrap">
                      ${opts.map(o => `<button type="button" data-alt-mode="${o.mode}" class="btn-chip ${state.altMode === o.mode ? 'active' : ''}">${isAr ? o.labelAr : o.labelEn}: <span class="num">${formatConcNum(o.conc)} ${c24.info.unit} → ${formatRate(o.vol)} mL @ ${formatRate(o.rate)}/h</span></button>`).join('')}
                    </div>
                    <div class="row-wrap">
                      <label for="input-alt-vol" class="text-xs fw-bold text-muted">${isAr ? 'حجم مخصص:' : 'Custom vol:'}</label>
                      <input id="input-alt-vol" type="text" inputmode="decimal" autocomplete="off" autocorrect="off" spellcheck="false" dir="ltr" value="${escapeHtml(state.altMode === 'custom' ? state.altVol : (opts.find(o => o.mode === state.altMode) || opts[0] || {}).vol ? formatRate((opts.find(o => o.mode === state.altMode) || opts[0]).vol) : '')}" class="sheet-dose-inp num" />
                      <span class="text-xs fw-extra text-primary ltr">mL</span>
                    </div>
                    <div id="alt-vol-results">${renderAltVolResultsHtml(drug, res, wt)}</div>
                  </div>
                ` : ''}
              </div>
            </div>
          </details>

          <!-- Accordion 2: Diluents & Y-site -->
          <details class="ui-acc" data-detail="compat" ${det.compat ? 'open' : ''}>
            <summary>
              <span>🔗 ${isAr ? 'المذيبات والتوافق (Y-site)' : 'Diluents &amp; Y-site'}</span>
              <span class="ui-acc-chev">▾</span>
            </summary>
            <div class="ui-acc-body">
              <div class="row-wrap ltr" style="justify-content:${isAr ? 'flex-end' : 'flex-start'}">
                ${drug.diluents.map(dl => `<span class="badge tint-muted fw-extra">${dl}</span>`).join('')}
              </div>
              <p class="text-xs text-muted" style="margin:0">${isAr ? drug.diluentNote.ar : drug.diluentNote.en}</p>
              ${yInfo ? `<div class="divider-t text-xs" style="padding-top:8px"><strong>${isAr ? 'الخط المفضّل:' : 'Line:'}</strong> ${isAr ? yInfo.lineAr : yInfo.lineEn}<br><strong class="text-error">${isAr ? 'تجنّب:' : 'Avoid:'}</strong> ${isAr ? yInfo.avoidAr : yInfo.avoidEn}</div>` : ''}
            </div>
          </details>

          <!-- Accordion 3: Equation & Totals -->
          <details class="ui-acc" data-detail="eq" ${det.eq ? 'open' : ''}>
            <summary>
              <span>🧮 ${isAr ? 'المعادلة وإجمالي الدواء في السرنجة' : 'Equation &amp; Syringe Totals'}</span>
              <span class="ui-acc-chev">▾</span>
            </summary>
            <div class="ui-acc-body">
              <div class="facts-grid">
                <div class="fact-box tint-muted"><div class="text-muted">${t('totalInSyringe')}</div><div class="fw-bold num">${res.valid ? formatAmount(res.totalAmount, res.totalUnit) : '—'}</div></div>
                <div class="fact-box tint-muted"><div class="text-muted">${t('finalConc')}</div><div class="fw-bold num">${res.valid ? formatAmount(res.finalConc, res.totalUnit) + '/mL' : '—'}</div></div>
              </div>
              <div class="mono text-xs text-muted ltr" style="text-align:${isAr ? 'right' : 'left'};word-break:break-word">${stock.equationText}</div>
              ${res.valid ? `<div class="mono text-xs fw-bold ltr" style="text-align:${isAr ? 'right' : 'left'};word-break:break-word">${res.eqEvaluated} = <span class="text-primary">${formatVol(res.drugVol)} mL</span></div>` : ''}
            </div>
          </details>

          <!-- Accordion 4: 4-point double check -->
          <details class="ui-acc no-print" data-detail="checks" ${det.checks ? 'open' : ''}>
            <summary>
              <span>☑ ${isAr ? 'التحقق المزدوج' : 'Double-Check'} <span class="badge ${allChecked && !res.exceeds24 ? 'tint-success text-success' : 'tint-muted text-muted'}" style="margin-inline-start:6px">${allChecked && !res.exceeds24 ? '✓ ' + t('verifiedDone') : t('verifiedPending').replace('{n}', checkedCount)}</span></span>
              <span class="ui-acc-chev">▾</span>
            </summary>
            <div class="ui-acc-body">
              <p class="text-xs text-muted" style="margin:0">${t('verifySub')}</p>
              <div class="stack-xs">
                ${(() => {
                  const activeRate = usingAlt ? formatRate(avChk.rate) : '1';
                  const v4Dynamic = activeRate === '1' ? t('v4') : (isAr
                    ? `المحلول المتوافق، التركيز الأقصى، ومعدل المضخة الجديد <span class="ltr" style="white-space:nowrap">${activeRate} mL/hour</span> تم تأكيدهما`
                    : `Compatible diluent, max concentration, and NEW pump rate ${activeRate} mL/hour confirmed`);
                  return [t('v1'), t('v2'), t('v3'), v4Dynamic];
                })().map((label, idx) => `
                  <label class="check-item">
                    <input type="checkbox" data-check="${idx}" ${state.checks[idx] ? 'checked' : ''} />
                    <span class="${state.checks[idx] ? 'fw-bold' : 'text-muted'}">${label}</span>
                  </label>
                `).join('')}
              </div>
            </div>
          </details>
        </div>
      `;
    }

    function renderCalcTab() {
      const isAr = state.lang === 'ar';
      const drug = getDrug();
      const stock = getStock(drug);
      const wt = getWeightKg();
      const dose = parseNum(state.doses[drug.id]);
      const needsPma = drug.id === 'milrinone' || drug.id === 'midazolam';
      const det = state.uiDetails || (state.uiDetails = { std: false, compat: false, eq: false, checks: false, chosen: false });
      const rev = state.reverse || (state.reverse = { amount: '', amountUnit: getDefaultRevUnit(drug), vol: '24', rate: '1' });

      return `
        <div class="stack-lg fade-in">
          ${renderPatientBar()}

          <div class="mode-switch no-print" role="group" aria-label="${isAr ? 'وضع الحاسبة' : 'Calculator mode'}">
            <button type="button" data-calc-mode="forward" class="mode-btn ${state.calcMode === 'forward' ? 'active' : ''}">
              💉 ${isAr ? 'تحضير سرنجة (24 mL)' : 'Syringe Prep (24 mL)'}
            </button>
            <button type="button" data-calc-mode="reverse" class="mode-btn ${state.calcMode === 'reverse' ? 'active' : ''}">
              ↺ ${isAr ? 'حاسبة الجرعة العكسية' : 'Reverse Dose Calc'}
            </button>
          </div>

          <section class="stack-xs no-print">
            <div class="drug-grid-min">
              ${DRUGS.map(d => {
                const statusTitle = d.stockStatus === 'confirmed' ? t('confirmedTag') : t('assumedTag');
                return `
                  <button type="button" data-drug="${d.id}" class="drug-btn-min ${d.id === drug.id ? 'active' : ''}" title="${d.name} — ${statusTitle}">
                    <span class="drug-min-name ltr">${d.name}</span>
                    <span class="drug-dot-wrap">
                      ${d.pendingDecision ? `<span class="status-pending-q" title="${t('pendingTag')}">؟</span>` : ''}
                      <span class="status-dot ${d.stockStatus === 'confirmed' ? 'confirmed' : 'assumed'}"></span>
                    </span>
                  </button>
                `;
              }).join('')}
            </div>
          </section>

          ${state.calcMode === 'reverse' ? `
            <section class="calc-grid">
              <div class="card stack-md">
                <div class="divider-b">
                  <h2 style="margin:0;font-size:1.12rem;text-align:${isAr ? 'right' : 'left'}" class="ltr">
                    ${drug.name} <span class="text-xs text-muted" style="font-weight:500">(${drug.altName})</span>
                  </h2>
                  <div class="row-wrap" style="margin-top:6px">
                    <span class="badge tint-primary mono">${drug.unit}</span>
                    <span class="text-xs text-muted">${isAr ? 'احسب الجرعة الفعلية من سرنجة متركبة بالفعل' : 'Find the exact dose from a running syringe'}</span>
                  </div>
                </div>

                <div class="stack-xs">
                  <label for="rev-amount" class="section-label">${isAr ? 'كمية الدواء داخل السرنجة' : 'Drug amount in syringe'}</label>
                  <div class="row-wrap" style="flex-wrap:nowrap">
                    <input id="rev-amount" type="text" inputmode="decimal" autocomplete="off" autocorrect="off" spellcheck="false" dir="ltr" value="${escapeHtml(rev.amount)}" placeholder="${rev.amountUnit === 'mcg' ? (isAr ? 'مثال: 600' : 'e.g. 600') : (isAr ? 'مثال: 0.6' : 'e.g. 0.6')}" class="input input-lg num" style="flex:1;max-width:200px" />
                    <div class="size-group ltr" role="group" aria-label="Amount unit">
                      <button type="button" data-rev-unit="mg" class="size-btn ${rev.amountUnit === 'mg' ? 'active' : ''}">mg</button>
                      <button type="button" data-rev-unit="mcg" class="size-btn ${rev.amountUnit === 'mcg' ? 'active' : ''}">mcg</button>
                    </div>
                  </div>
                </div>

                <div class="stack-xs">
                  <label for="rev-vol" class="section-label">${isAr ? 'إجمالي حجم السرنجة (mL)' : 'Total syringe volume (mL)'}</label>
                  <div class="row-wrap">
                    <input id="rev-vol" type="text" inputmode="decimal" autocomplete="off" autocorrect="off" spellcheck="false" dir="ltr" value="${escapeHtml(rev.vol)}" class="input input-lg num" style="max-width:130px" />
                    <span class="text-sm fw-extra text-primary ltr">mL</span>
                    ${[12, 24, 50].map(v => `<button type="button" data-rev-vol="${v}" class="btn-chip num ${Math.abs(parseNum(rev.vol) - v) < 0.01 ? 'active' : ''}">${v} mL</button>`).join('')}
                  </div>
                </div>

                <div class="stack-xs">
                  <label for="rev-rate" class="section-label">${isAr ? 'معدّل المضخة الحالي (mL/hour)' : 'Current pump rate (mL/hour)'}</label>
                  <div class="row-wrap">
                    <input id="rev-rate" type="text" inputmode="decimal" autocomplete="off" autocorrect="off" spellcheck="false" dir="ltr" value="${escapeHtml(rev.rate)}" class="input input-lg num" style="max-width:130px" />
                    <span class="text-sm fw-extra text-primary ltr">mL/h</span>
                  </div>
                </div>

                ${needsPma ? `
                  <div class="stack-xs divider-t">
                    <label for="select-pma" class="section-label">${t('pmaLabel')}</label>
                    <select id="select-pma" class="select">
                      <option value="" ${state.pma === '' ? 'selected' : ''}>${t('pmaUnset')}</option>
                      <option value="lt32" ${state.pma === 'lt32' ? 'selected' : ''}>${t('pmaLt32')}</option>
                      <option value="32_34" ${state.pma === '32_34' ? 'selected' : ''}>${t('pma3234')}</option>
                      <option value="ge35" ${state.pma === 'ge35' ? 'selected' : ''}>${t('pmaGe35')}</option>
                    </select>
                  </div>
                ` : ''}
              </div>

              <div id="reverse-output" class="stack-lg sticky-col">
                ${renderReverseOutputHtml(drug, wt)}
              </div>
            </section>
          ` : `
            <section class="calc-grid">
              <div class="card stack-md">
                <div class="divider-b">
                  <h2 style="margin:0;font-size:1.12rem;text-align:${isAr ? 'right' : 'left'}" class="ltr">
                    ${drug.name} <span class="text-xs text-muted" style="font-weight:500">(${drug.altName})</span>
                  </h2>
                  <div class="row-wrap" style="margin-top:6px">
                    <span class="badge ${drug.stockStatus === 'confirmed' ? 'tint-success text-success' : 'tint-warning text-warning'}">
                      ${drug.stockStatus === 'confirmed' ? '✓ ' + t('confirmedTag') : '⚠ ' + t('assumedTag')}
                    </span>
                    <span class="badge tint-muted mono num">${drug.unit}</span>
                    ${drug.pendingDecision ? `<span class="badge tint-warning">${t('pendingTag')}</span>` : ''}
                  </div>
                </div>

                <div class="stack-xs">
                  <span class="section-label">${t('stockLabel')}</span>
                  ${drug.stocks.map(st => `
                    <label class="stock-option ${st.id === stock.id ? 'active' : ''}">
                      <input type="radio" name="stock-${drug.id}" value="${st.id}" data-stock="${st.id}" ${st.id === stock.id ? 'checked' : ''} />
                      <div style="min-width:0;flex:1">
                        <div class="row-between">
                          <span class="fw-bold text-sm ltr">${st.label}</span>
                          <span class="mono text-xs fw-bold text-primary ltr">×${st.factor}</span>
                        </div>
                        <div class="text-xs text-muted ltr" style="text-align:${isAr ? 'right' : 'left'}">${st.subLabel}</div>
                        <div class="text-xs fw-bold ${st.isConfirmed ? 'text-success' : 'text-warning'}" style="margin-top:2px">
                          ${isAr ? st.badgeAr : st.badgeEn}
                        </div>
                      </div>
                    </label>
                  `).join('')}
                </div>

                <div class="stack-sm divider-t">
                  <div class="row-between" style="align-items:center">
                    <label for="input-dose" class="section-label">${t('doseLabel')}</label>
                    <span class="mono text-xs fw-bold text-primary ltr">${drug.unit}</span>
                  </div>
                  <div class="row-wrap" style="flex-wrap:nowrap">
                    <input id="input-dose" type="text" inputmode="decimal" autocomplete="off" autocorrect="off" spellcheck="false" dir="ltr" value="${escapeHtml(state.doses[drug.id])}" class="input input-lg num" />
                    <input id="slider-dose" type="range" class="ltr" min="${drug.sliderMin}" max="${drug.sliderMax}" step="${drug.sliderStep}" value="${Math.min(Math.max(dose || drug.sliderMin, drug.sliderMin), drug.sliderMax)}" style="background:linear-gradient(to right, var(--primary) ${Math.round(((Math.min(Math.max(dose || drug.sliderMin, drug.sliderMin), drug.sliderMax) - drug.sliderMin) / (drug.sliderMax - drug.sliderMin)) * 100)}%, var(--secondary) 0%)" />
                  </div>
                  <div class="row-wrap ltr" style="justify-content:${isAr ? 'flex-end' : 'flex-start'}">
                    ${drug.presets.map(p => `<button type="button" data-dose="${p}" class="btn-chip num ${Math.abs(dose - p) < 0.0001 ? 'active' : ''}">${p}</button>`).join('')}
                  </div>
                </div>

                ${needsPma ? `
                  <div class="stack-xs divider-t">
                    <label for="select-pma" class="section-label">${t('pmaLabel')}</label>
                    <select id="select-pma" class="select">
                      <option value="" ${state.pma === '' ? 'selected' : ''}>${t('pmaUnset')}</option>
                      <option value="lt32" ${state.pma === 'lt32' ? 'selected' : ''}>${t('pmaLt32')}</option>
                      <option value="32_34" ${state.pma === '32_34' ? 'selected' : ''}>${t('pma3234')}</option>
                      <option value="ge35" ${state.pma === 'ge35' ? 'selected' : ''}>${t('pmaGe35')}</option>
                    </select>
                  </div>
                ` : ''}

                ${drug.pendingDecision ? `<div class="box-soft tint-warning"><strong>⏳ ${t('pendingTag')}:</strong> ${isAr ? drug.pendingNote.ar : drug.pendingNote.en}</div>` : ''}
                ${drug.trap ? `<div class="box-soft tint-error fw-bold">${isAr ? drug.trap.ar : drug.trap.en}</div>` : ''}
                ${stock.isIntermediate ? `<div class="box-soft tint-error fw-bold">${t('intermediateWarn')}</div>` : ''}

                <details class="ui-acc" data-detail="chosen" ${det.chosen ? 'open' : ''}>
                  <summary>
                    <span>ℹ️ ${isAr ? 'مرجع الجرعة وسبب الاختيار' : 'Dose Rationale &amp; Reference'}</span>
                    <span class="ui-acc-chev">▾</span>
                  </summary>
                  <div class="ui-acc-body text-xs">
                    <div>${isAr ? drug.chosenDose.ar : drug.chosenDose.en}</div>
                    <div class="text-muted"><strong style="color:var(--foreground)">${t('rationaleLabel')}</strong> ${isAr ? drug.rationale.ar : drug.rationale.en}</div>
                  </div>
                </details>
              </div>

              <div id="calc-output" class="stack-lg sticky-col">
                ${renderCalcOutputHtml(drug, stock, wt, dose)}
              </div>
            </section>
          `}
        </div>
      `;
    }

    function renderSheetTab() {
      const wt = getWeightKg();
      const cats = [
        { id: 'all', label: t('catAll') },
        { id: 'vasoactive', label: t('catVaso') },
        { id: 'sedation', label: t('catSed') },
        { id: 'ductal', label: t('catDuct') }
      ];
      const q = state.search.trim().toLowerCase();
      const filtered = DRUGS.filter(d => {
        if (state.category !== 'all' && d.category !== state.category) return false;
        if (q && !(`${d.name} ${d.altName}`.toLowerCase().includes(q))) return false;
        return true;
      });

      return `
        <div class="stack-lg fade-in">
          ${renderPatientBar()}
          <section class="card stack-md">
            <div class="row-between" style="align-items:center">
              <div>
                <h2 style="margin:0;font-size:1rem">${t('sheetHeader')} <span id="sheet-header-wt" class="text-primary num">${Number.isFinite(wt) && wt > 0 ? `${Math.round(wt * 1000).toLocaleString('en-US')} g (${wt.toFixed(wt < 1 ? 3 : 2)} kg)` : '—'}</span></h2>
                <p class="text-xs text-muted" style="margin:2px 0 0">${t('sheetNote')}</p>
              </div>
              <button type="button" id="btn-print-sheet" class="btn btn-sm no-print">${t('printBtn')}</button>
            </div>
            <div class="row-wrap no-print">
              <input id="input-search" type="search" value="${escapeHtml(state.search)}" placeholder="${t('searchPlaceholder')}" class="input input-search" />
              <div class="row-wrap">
                ${cats.map(c => `<button type="button" data-cat="${c.id}" class="btn-chip ${state.category === c.id ? 'active' : ''}">${c.label}</button>`).join('')}
              </div>
            </div>
            <div class="sheet-cards">
              ${filtered.length === 0 ? `<div class="box-soft tint-muted text-muted" style="text-align:center">${t('noMatches')}</div>` : filtered.map(d => {
                const st = getStock(d);
                const dose = parseNum(state.doses[d.id]);
                const r = calculate(d, st, wt, dose);
                return `
                  <div class="sheet-card">
                    <div class="row-between" style="align-items:center">
                      <div style="min-width:0">
                        <div class="fw-extra ltr" style="font-size:15px;text-align:${state.lang === 'ar' ? 'right' : 'left'}">${d.name}</div>
                        <div class="text-xs text-muted ltr" style="text-align:${state.lang === 'ar' ? 'right' : 'left'}">${st.label} (×${st.factor})</div>
                      </div>
                      <button type="button" data-open-drug="${d.id}" class="btn btn-sm">${t('openCalc')}</button>
                    </div>
                    <div class="row-wrap">
                      <span class="badge ${d.stockStatus === 'confirmed' ? 'tint-success text-success' : 'tint-warning text-warning'}">${d.stockStatus === 'confirmed' ? '✓ ' + t('confirmedTag') : '⚠ ' + t('assumedTag')}</span>
                      ${d.pendingDecision ? `<span class="badge tint-warning">${t('pendingTag')}</span>` : ''}
                    </div>
                    <div class="row-wrap ltr" style="justify-content:flex-start">
                      <input type="text" inputmode="decimal" autocomplete="off" autocorrect="off" spellcheck="false" dir="ltr" value="${escapeHtml(state.doses[d.id])}" data-sheet-dose="${d.id}" data-sheet-kind="card" class="sheet-dose-inp num" />
                      <span class="text-xs text-muted fw-bold">${d.unit}</span>
                    </div>
                    <div class="kpi-grid">
                      <div class="fact-box ${r.exceeds24 ? 'tint-error' : 'tint-primary'}">
                        <div class="text-xs text-muted">${t('colDraw')}</div>
                        <div data-sheet-draw="${d.id}" class="fw-extra num ${r.exceeds24 ? 'text-error' : r.tinyVol ? 'text-warning' : 'text-primary'}" style="font-size:1.15rem">${r.valid ? (r.exceeds24 ? `${formatVol(r.drugVol)} (${t('over24Short')})` : `${formatVol(r.drugVol)} mL`) : '—'}</div>
                      </div>
                      <div class="fact-box tint-muted">
                        <div class="text-xs text-muted">${t('colDil')}</div>
                        <div data-sheet-dil="${d.id}" class="fw-extra num" style="font-size:1.15rem">${r.valid && !r.exceeds24 ? `${formatVol(r.diluentVol)} mL` : '—'}</div>
                      </div>
                    </div>
                  </div>
                `;
              }).join('')}
            </div>
            <div class="sheet-table-wrap">
              <table class="sheet-table">
                <thead>
                  <tr>
                    <th>${t('colDrug')}</th>
                    <th>${t('colDose')}</th>
                    <th>${t('colDraw')}</th>
                    <th>${t('colDil')}</th>
                    <th>${t('colRate')}</th>
                    <th class="no-print"></th>
                  </tr>
                </thead>
                <tbody>
                  ${filtered.length === 0 ? `<tr><td colspan="6" style="text-align:center;padding:24px" class="text-muted">${t('noMatches')}</td></tr>` : filtered.map(d => {
                    const st = getStock(d);
                    const dose = parseNum(state.doses[d.id]);
                    const r = calculate(d, st, wt, dose);
                    return `
                      <tr>
                        <td>
                          <div class="fw-extra ltr" style="text-align:${state.lang === 'ar' ? 'right' : 'left'}">${d.name}</div>
                          <div class="text-xs text-muted ltr" style="text-align:${state.lang === 'ar' ? 'right' : 'left'}">${st.label} (×${st.factor})</div>
                          <div class="text-xs fw-bold ${d.stockStatus === 'confirmed' ? 'text-success' : 'text-warning'}">
                            ${d.stockStatus === 'confirmed' ? '✓ ' + t('confirmedTag') : '⚠ ' + t('assumedTag')}
                            ${d.pendingDecision ? ` • ${t('pendingTag')}` : ''}
                          </div>
                        </td>
                        <td>
                          <div class="row-wrap ltr" style="flex-wrap:nowrap">
                            <input type="text" inputmode="decimal" autocomplete="off" autocorrect="off" spellcheck="false" dir="ltr" value="${escapeHtml(state.doses[d.id])}" data-sheet-dose="${d.id}" class="sheet-dose-inp num" />
                            <span class="text-xs text-muted" style="white-space:nowrap">${d.unit}</span>
                          </div>
                        </td>
                        <td data-sheet-draw="${d.id}" class="fw-extra num ${r.exceeds24 ? 'text-error' : r.tinyVol ? 'text-warning' : 'text-primary'}">
                          ${r.valid ? (r.exceeds24 ? `${formatVol(r.drugVol)} (${t('over24Short')})` : `${formatVol(r.drugVol)} mL`) : '—'}
                        </td>
                        <td data-sheet-dil="${d.id}" class="fw-bold num">${r.valid && !r.exceeds24 ? `${formatVol(r.diluentVol)} mL` : '—'}</td>
                        <td class="num text-muted">1 mL/h</td>
                        <td class="no-print"><button type="button" data-open-drug="${d.id}" class="btn btn-sm">${t('openCalc')}</button></td>
                      </tr>
                    `;
                  }).join('')}
                </tbody>
              </table>
            </div>
          </section>
        </div>
      `;
    }

    function renderSourcesTab() {
      const q = state.search.trim().toLowerCase();
      const filtered = DRUGS.filter(d => !q || `${d.name} ${d.altName}`.toLowerCase().includes(q));
      return `
        <div class="stack-lg fade-in">
          <div class="row-between" style="align-items:center">
            <h2 style="margin:0;font-size:1.05rem">${t('tabSources')}</h2>
            <input id="input-search-src" type="search" value="${escapeHtml(state.search)}" placeholder="${t('searchPlaceholder')}" class="input input-search" style="max-width:260px" />
          </div>
          ${filtered.map(d => `
            <article class="card stack-md">
              <div class="row-between divider-b" style="align-items:center">
                <div>
                  <h3 style="margin:0;font-size:15px;text-align:${state.lang === 'ar' ? 'right' : 'left'}" class="ltr">${d.name} <span class="text-xs text-muted" style="font-weight:500">(${d.altName})</span></h3>
                  <div class="mono text-xs text-primary ltr" style="text-align:${state.lang === 'ar' ? 'right' : 'left'}">${d.unit}</div>
                </div>
                <div class="row-wrap">
                  ${d.pendingDecision ? `<span class="badge tint-warning">${t('pendingTag')}</span>` : ''}
                  <button type="button" data-open-drug="${d.id}" class="btn btn-sm no-print">${t('tabCalc')}</button>
                </div>
              </div>
              <div class="grid-2 ltr" style="text-align:left">
                ${['neofax', 'gomella', 'cloherty', 'bedside'].map(key => `
                  <div class="box-soft tint-muted">
                    <div class="fw-bold">${d.sources[key].ref}</div>
                    <div class="text-muted text-xs" style="margin-top:3px">${d.sources[key].text}</div>
                  </div>
                `).join('')}
              </div>
              <div class="box-soft tint-muted stack-xs text-xs"><div class="fw-bold">🧪 ${state.lang === 'ar' ? 'التركيز القياسي (v7)' : 'Standard Conc (v7)'} <span class="text-muted">(${d.stdConc.source})</span></div><div class="text-muted">${state.lang === 'ar' ? d.stdConc.noteAr : d.stdConc.noteEn}</div></div>
              <div class="box-soft tint-primary stack-xs">
                <div class="fw-bold text-primary">★ ${t('chosenTitle')}</div>
                <div>${state.lang === 'ar' ? d.chosenDose.ar : d.chosenDose.en}</div>
                <div class="text-muted text-xs"><strong>${t('rationaleLabel')}</strong> ${state.lang === 'ar' ? d.rationale.ar : d.rationale.en}</div>
              </div>
            </article>
          `).join('')}
        </div>
      `;
    }

    function renderSafetyTab() {
      const trapDrugs = DRUGS.filter(d => d.trap);
      return `
        <div class="stack-lg fade-in">
          <section class="card stack-md">
            <h2 style="margin:0;font-size:1.05rem" class="text-error">⚠️ ${t('safetyTitle')}</h2>
            <div class="grid-2">
              ${trapDrugs.map(d => `
                <div class="box-soft tint-error stack-xs">
                  <div class="fw-extra ltr" style="text-align:${state.lang === 'ar' ? 'right' : 'left'}">${d.name} <span class="text-xs text-muted" style="font-weight:500">(${d.unit})</span></div>
                  <div>${state.lang === 'ar' ? d.trap.ar : d.trap.en}</div>
                </div>
              `).join('')}
            </div>
          </section>
          <section class="card stack-sm">
            <h2 style="margin:0;font-size:1.05rem">${t('genEqTitle')}</h2>
            <div class="grid-3 ltr">
              <div class="box-soft tint-muted"><div class="fw-bold text-primary">mcg/kg/min</div><div class="mono text-xs" style="margin-top:4px">drug mL = Wt × Dose × 1440 ÷ stock (mcg/mL)</div></div>
              <div class="box-soft tint-muted"><div class="fw-bold text-primary">mg/kg/hour</div><div class="mono text-xs" style="margin-top:4px">drug mL = Wt × Dose × 24 ÷ stock (mg/mL)</div></div>
              <div class="box-soft tint-muted"><div class="fw-bold text-primary">Fentanyl (mcg/kg/hour)</div><div class="mono text-xs" style="margin-top:4px">drug mL = Wt × Dose × 0.48</div></div>
            </div>
          </section>
          <section class="card stack-sm">
            <h2 style="margin:0;font-size:1.05rem">${t('prepTitle')}</h2>
            <ul class="prep-list">${t('prepItems').map(it => `<li>${it}</li>`).join('')}</ul>
          </section>
          <section class="card stack-sm">
            <h2 style="margin:0;font-size:1.05rem">${t('stockSummaryTitle')}</h2>
            <div class="box-soft tint-success fw-bold">${t('confirmedStockList')}</div>
            <div class="box-soft tint-warning fw-bold">${t('assumedStockList')}</div>
          </section>
          <section class="card stack-sm text-xs">
            <h2 style="margin:0;font-size:1.05rem">${t('sourceFooterTitle')}</h2>
            <p class="text-muted" style="margin:0;line-height:1.6">${t('sourcesBody')}</p>
            <div class="divider-t mono ltr" style="text-align:${state.lang === 'ar' ? 'right' : 'left'}">${t('abbrBody')}</div>
          </section>
        </div>
      `;
    }

    // =========================================================================
    // TAB: FLUIDS, GIR & ELECTROLYTES (Standard Neonatal Reference Formulas)
    // =========================================================================
    const NA_STOCKS = [
      { id: 'nacl_09', label: 'NaCl 0.9% (NS)', sub: '0.154 mEq/mL', meqPerMl: 0.154 },
      { id: 'nacl_3',  label: 'NaCl 3%',        sub: '0.513 mEq/mL', meqPerMl: 0.513 },
      { id: 'nacl_10', label: 'NaCl 10%',       sub: '1.71 mEq/mL',  meqPerMl: 1.71 },
      { id: 'nacl_20', label: 'NaCl 20% (EG)',  sub: '3.42 mEq/mL',  meqPerMl: 3.42 },
      { id: 'nacl_234',label: 'NaCl 23.4%',     sub: '4.0 mEq/mL',   meqPerMl: 4.0 }
    ];
    const K_STOCKS = [
      { id: 'kcl_745', label: 'KCl 7.45% / 7.5%', sub: '1.0 mEq/mL', meqPerMl: 1.0 },
      { id: 'kcl_15',  label: 'KCl 15% (EG)',     sub: '2.0 mEq/mL', meqPerMl: 2.0 },
      { id: 'kcl_20',  label: 'KCl 20%',          sub: '2.68 mEq/mL', meqPerMl: 2.68 }
    ];
    const MG_STOCKS = [
      { id: 'mgso4_10', label: 'MgSO₄ 10%', sub: '0.81 mEq/mL (100 mg/mL)', meqPerMl: 0.81 },
      { id: 'mgso4_50', label: 'MgSO₄ 50%', sub: '4.06 mEq/mL (500 mg/mL)', meqPerMl: 4.06 }
    ];
    // Calcium Gluconate 10% USP: 100 mg/mL salt = 9.3 mg/mL elemental Ca = 0.465 mEq/mL
    const CA_GLUC_10_ELEM_MG_PER_ML = 9.3;
    const CA_GLUC_10_MEQ_PER_ML = 0.465;

    function getInfusionVolForFluids(drugId) {
      // Uses 24 mL/day standard, or active custom/v7 volume when currently selected in Infusions tab
      if (drugId === state.drugId && state.altVolOpen) {
        const d = getDrug(drugId);
        const st = getStock(d);
        const wt = getWeightKg();
        const r = calculate(d, st, wt, parseNum(state.doses[drugId]));
        const av = getActiveAltVolume(d, r, wt);
        if (av.valid && !av.impossible) return av.targetV;
      }
      return 24;
    }

    function computeFluids() {
      const f = state.fluids;
      const wt = getWeightKg();
      const wtValid = Number.isFinite(wt) && wt > 0;
      const goal = parseNum(f.goalMlKgDay);
      const goalValid = wtValid && Number.isFinite(goal) && goal >= 0;
      const tdf = goalValid ? wt * goal : NaN;

      // Enteral feeds (mL/day) with optional progressive advancement during the 24h day
      let feedsMlDay = 0;
      let feedSchedule = null; // { groups: [{vol, count, hours, startH, endH}], nextDayStart, hasInc, totalFeeds }
      if (f.feedMode === 'per_feed') {
        const per = parseNum(f.feedMl);
        const everyH = Number(f.feedEveryH || 3);
        const feedsCount = Math.round(24 / everyH);
        const incRaw = parseNum(f.feedIncMl);
        const inc = (Number.isFinite(incRaw) && incRaw > 0) ? incRaw : 0;
        const stepH = Number(f.feedIncEveryH) === 0 ? everyH : Number(f.feedIncEveryH || 12);
        if (Number.isFinite(per) && per > 0) {
          const groups = [];
          for (let i = 0; i < feedsCount; i++) {
            const tH = i * everyH;
            const stepIdx = inc > 0 ? Math.floor(tH / stepH) : 0;
            const vol = per + stepIdx * inc;
            feedsMlDay += vol;
            const last = groups[groups.length - 1];
            if (last && Math.abs(last.vol - vol) < 1e-6) {
              last.count += 1;
              last.hours += everyH;
              last.endH = tH + everyH;
            } else {
              groups.push({ vol, count: 1, hours: everyH, startH: tH, endH: tH + everyH });
            }
          }
          const nextSteps = inc > 0 ? Math.floor(24 / stepH) : 0;
          feedSchedule = {
            groups,
            nextDayStart: per + nextSteps * inc,
            hasInc: inc > 0 && groups.length > 1,
            inc,
            stepH,
            totalFeeds: feedsCount,
            everyH
          };
        }
      } else if (f.feedMode === 'ml_day') {
        const v = parseNum(f.feedsMlDay);
        feedsMlDay = Number.isFinite(v) && v > 0 ? v : 0;
      } else {
        const v = parseNum(f.feedsMlKgDay);
        feedsMlDay = wtValid && Number.isFinite(v) && v > 0 ? v * wt : 0;
      }

      // Active continuous infusions deduction
      const infItems = DRUGS.filter(d => f.activeInfusions[d.id]).map(d => ({
        id: d.id, name: d.name, vol: getInfusionVolForFluids(d.id)
      }));
      const infMlDay = infItems.reduce((acc, it) => acc + it.vol, 0);

      // Other IV / flushes / blood / lipids
      const otherRaw = parseNum(f.otherIvMlDay);
      const otherMlDay = Number.isFinite(otherRaw) && otherRaw > 0 ? otherRaw : 0;

      // Maintenance IV fluid remaining
      const ivRemMlDay = goalValid ? (tdf - feedsMlDay - infMlDay - otherMlDay) : NaN;
      const ivRateHr = Number.isFinite(ivRemMlDay) ? ivRemMlDay / 24 : NaN;
      const ivOverflow = Number.isFinite(ivRemMlDay) && ivRemMlDay < -0.01;
      const ivPositive = Number.isFinite(ivRemMlDay) && ivRemMlDay > 0;

      // Glucose / GIR
      const dexBase = parseNum(f.dexPct);
      const dexValid = Number.isFinite(dexBase) && dexBase >= 0;
      const girBase = (wtValid && ivPositive && dexValid) ? (dexBase * ivRateHr) / (6 * wt) : 0;
      const targetGir = parseNum(f.targetGir);
      const requiredDexForTarget = (wtValid && ivPositive && Number.isFinite(targetGir) && targetGir > 0)
        ? (targetGir * 6 * wt) / ivRateHr
        : NaN;

      // Daily Electrolytes (24h totals)
      const naStock = NA_STOCKS.find(x => x.id === f.naStockId) || NA_STOCKS[0];
      const kStock = K_STOCKS.find(x => x.id === f.kStockId) || K_STOCKS[0];
      const mgStock = MG_STOCKS.find(x => x.id === f.mgStockId) || MG_STOCKS[1];

      const naDose = Math.max(0, parseNum(f.naDose) || 0);
      const kDose = Math.max(0, parseNum(f.kDose) || 0);
      const caRaw = Math.max(0, parseNum(f.caDose) || 0);
      const mgDose = Math.max(0, parseNum(f.mgDose) || 0);

      const naMeq24 = wtValid ? naDose * wt : 0;
      const kMeq24 = wtValid ? kDose * wt : 0;
      const mgMeq24 = wtValid ? mgDose * wt : 0;
      const caMl24 = wtValid ? (f.caUnit === 'ml' ? caRaw * wt : (caRaw * wt) / CA_GLUC_10_ELEM_MG_PER_ML) : 0;
      const caMeq24 = caMl24 * CA_GLUC_10_MEQ_PER_ML;
      const caElemMg24 = caMl24 * CA_GLUC_10_ELEM_MG_PER_ML;

      const naMl24 = naMeq24 / naStock.meqPerMl;
      const kMl24 = kMeq24 / kStock.meqPerMl;
      const mgMl24 = mgMeq24 / mgStock.meqPerMl;
      const totalElecMl24 = naMl24 + kMl24 + caMl24 + mgMl24;

      // Resulting bag concentrations in Maintenance IV (if ivPositive)
      const ivL = ivPositive ? ivRemMlDay / 1000 : NaN;
      const naMeqL = ivPositive ? naMeq24 / ivL : 0;
      const kMeqL = ivPositive ? kMeq24 / ivL : 0;
      const caMeqL = ivPositive ? caMeq24 / ivL : 0;
      const elecExceedsIv = ivPositive && totalElecMl24 > ivRemMlDay;
      const dexActualPct = (ivPositive && dexValid && !elecExceedsIv)
        ? dexBase * ((ivRemMlDay - totalElecMl24) / ivRemMlDay)
        : 0;
      const girActual = (wtValid && ivPositive && dexValid && !elecExceedsIv)
        ? (dexActualPct * ivRateHr) / (6 * wt)
        : 0;

      // Bag Recipe scaling (24h vs fixed bag 500/250/100/50 mL)
      const bagVol = f.bagMode === '24h' ? (ivPositive ? ivRemMlDay : NaN) : Number(f.bagMode);
      const scale = (ivPositive && Number.isFinite(bagVol) && bagVol > 0) ? (bagVol / ivRemMlDay) : 0;
      const recipe = {
        bagVol,
        naMl: naMl24 * scale,
        kMl: kMl24 * scale,
        caMl: caMl24 * scale,
        mgMl: mgMl24 * scale,
        totalElecMl: totalElecMl24 * scale,
        dexMl: Number.isFinite(bagVol) ? bagVol - (totalElecMl24 * scale) : NaN,
        valid: ivPositive && Number.isFinite(bagVol) && bagVol > 0 && !elecExceedsIv
      };

      return {
        wt, wtValid, goal, goalValid, tdf,
        feedsMlDay, feedSchedule, infItems, infMlDay, otherMlDay,
        ivRemMlDay, ivRateHr, ivOverflow, ivPositive,
        dexBase, dexValid, girBase, targetGir, requiredDexForTarget,
        dexActualPct, girActual,
        naStock, kStock, mgStock,
        naDose, kDose, caRaw, mgDose,
        naMeq24, kMeq24, caMl24, caMeq24, caElemMg24, mgMeq24,
        naMl24, kMl24, mgMl24, totalElecMl24,
        naMeqL, kMeqL, caMeqL, elecExceedsIv,
        recipe
      };
    }

    function renderFluidBudgetBar(c) {
      if (!c.goalValid || c.tdf <= 0) return '';
      const total = Math.max(c.tdf, c.feedsMlDay + c.infMlDay + c.otherMlDay);
      const pct = v => Math.max(0, Math.min(100, (v / total) * 100));
      const pFeed = pct(c.feedsMlDay);
      const pInf = pct(c.infMlDay);
      const pOth = pct(c.otherMlDay);
      const pIv = c.ivPositive ? pct(c.ivRemMlDay) : 0;
      const isAr = state.lang === 'ar';
      return `
        <div class="space-y-2">
          <div class="fl-budget-bar">
            ${pFeed > 0 ? `<div style="width:${pFeed}%;background:#10b981" title="Feeds"></div>` : ''}
            ${pInf > 0 ? `<div style="width:${pInf}%;background:#f59e0b" title="Infusions"></div>` : ''}
            ${pOth > 0 ? `<div style="width:${pOth}%;background:#6366f1" title="Other IV"></div>` : ''}
            ${pIv > 0 ? `<div style="width:${pIv}%;background:var(--primary)" title="Maintenance IV"></div>` : ''}
          </div>
          <div class="flex flex-wrap gap-x-4 gap-y-1 text-xs text-muted">
            <span class="inline-flex items-center gap-1.5"><span class="w-2.5 h-2.5 rounded-sm" style="background:#10b981"></span>${isAr ? 'رضعات:' : 'Feeds:'} <strong class="num text-[var(--foreground)]">${c.feedsMlDay.toFixed(1)} mL</strong></span>
            <span class="inline-flex items-center gap-1.5"><span class="w-2.5 h-2.5 rounded-sm" style="background:#f59e0b"></span>${isAr ? 'تسريبات:' : 'Infusions:'} <strong class="num text-[var(--foreground)]">${c.infMlDay.toFixed(1)} mL</strong></span>
            ${c.otherMlDay > 0 ? `<span class="inline-flex items-center gap-1.5"><span class="w-2.5 h-2.5 rounded-sm" style="background:#6366f1"></span>${isAr ? 'أخرى:' : 'Other:'} <strong class="num text-[var(--foreground)]">${c.otherMlDay.toFixed(1)} mL</strong></span>` : ''}
            <span class="inline-flex items-center gap-1.5"><span class="w-2.5 h-2.5 rounded-sm" style="background:var(--primary)"></span>${isAr ? 'محلول أساسي:' : 'Maint IV:'} <strong class="num text-[var(--foreground)]">${c.ivPositive ? c.ivRemMlDay.toFixed(1) : '0'} mL</strong></span>
          </div>
        </div>
      `;
    }

    function renderFeedScheduleHtml(c) {
      const fs = c.feedSchedule;
      if (!fs || !fs.hasInc) return '';
      const isAr = state.lang === 'ar';
      const fixedPerHr = (c.infMlDay + c.otherMlDay) / 24;
      const tdfPerHr = c.goalValid ? (c.tdf / 24) : NaN;
      return `
        <div class="box-soft tint-muted stack-xs text-xs" id="fl-feed-sched-inner">
          <div class="fw-bold">📅 ${isAr ? 'جدول زيادة الرضعات خلال اليوم (24 ساعة)' : '24-Hour Advancing Feed Schedule'}</div>
          <div class="fl-row">
            ${fs.groups.map(g => `<span class="badge tint-muted num">${g.startH}–${g.endH}h: <strong class="text-primary">${Number(g.vol.toFixed(2))} mL</strong> × ${g.count} = ${Number((g.vol * g.count).toFixed(1))} mL</span>`).join('')}
          </div>
          <div class="text-muted">
            ${isAr ? 'إجمالي 24 س:' : '24h total:'} <strong class="num">${c.feedsMlDay.toFixed(1)} mL</strong>${c.wtValid ? ` (<span class="num">${(c.feedsMlDay / c.wt).toFixed(1)} mL/kg/d</span>)` : ''}
            • ${isAr ? 'بداية اليوم التالي:' : 'Next day start:'} <strong class="num text-success">${Number(fs.nextDayStart.toFixed(2))} mL</strong>
          </div>
          ${c.goalValid ? `
            <div class="divider-t" style="padding-top:6px">
              <strong>${isAr ? 'معدل المحلول الوريدي حسب الفترة (لثبات TDF):' : 'IV rate per period (constant TDF):'}</strong>
              <div class="fl-row" style="margin-top:4px">
                ${fs.groups.map(g => {
                  const ivP = (tdfPerHr * g.hours) - (g.vol * g.count) - (fixedPerHr * g.hours);
                  const rateP = ivP / g.hours;
                  return `<span class="badge ${rateP < 0 ? 'tint-error text-error' : 'tint-primary'} num">${g.startH}–${g.endH}h: ${rateP > 0 ? rateP.toFixed(2) : '0'} mL/h</span>`;
                }).join('')}
              </div>
            </div>
          ` : ''}
        </div>
      `;
    }

    function renderFluidsOutputHtml() {
      const c = computeFluids();
      const isAr = state.lang === 'ar';
      const dexDiluted = c.ivPositive && c.totalElecMl24 > 0 && Math.abs(c.dexBase - c.dexActualPct) >= 0.4;

      const girAlert = (!c.ivPositive || !c.dexValid) ? ''
        : c.girActual > 12 ? `<div class="box-soft tint-error text-error fw-bold text-xs">⛔ ${isAr ? `معدل الجلوكوز GIR مرتفع (${c.girActual.toFixed(2)} mg/kg/min > 12) — راجع فرط الإنسولين أو خفّض التركيز/المعدل.` : `High GIR (${c.girActual.toFixed(2)} mg/kg/min > 12) — evaluate hyperinsulinism / consultant review.`}</div>`
        : c.girActual < 4 && c.girActual > 0 ? `<div class="box-soft tint-warning text-xs">⚠️ ${isAr ? `معدل الجلوكوز GIR منخفض (${c.girActual.toFixed(2)} mg/kg/min < 4) — راقب سكر الدم (البدء المعتاد ~4–6 mg/kg/min).` : `Low GIR (${c.girActual.toFixed(2)} mg/kg/min < 4) — monitor blood glucose (usual start ~4–6).`}</div>`
        : '';

      const dexCentralAlert = c.dexBase > 12.5 ? `<div class="box-soft tint-error text-error fw-bold text-xs">⛔ ${isAr ? `تركيز جلوكوز ${c.dexBase}% أعلى من 12.5% — يتطلب خطاً وريدياً مركزياً (Central Line)!` : `Dextrose ${c.dexBase}% exceeds 12.5% — requires Central Line access!`}</div>` : '';

      const kAlert = c.kMeqL > 80 ? `<div class="box-soft tint-error text-error fw-bold text-xs">⛔ ${isAr ? `تركيز البوتاسيوم ${c.kMeqL.toFixed(1)} mEq/L خطير (>80 mEq/L) — لا تُحضّر بدون مراجعة فورية ومراقبة قلبية وخط مركزي!` : `Critical K⁺ conc (${c.kMeqL.toFixed(1)} mEq/L > 80) — extreme arrhythmia risk!`}</div>`
        : c.kMeqL > 40 ? `<div class="box-soft tint-warning fw-bold text-xs">⚠️ ${isAr ? `تركيز البوتاسيوم ${c.kMeqL.toFixed(1)} mEq/L أعلى من الحد الطرفي المعتاد (40 mEq/L) — يلزم خط مركزي ومراقبة قلبية.` : `K⁺ conc (${c.kMeqL.toFixed(1)} mEq/L > 40) exceeds usual peripheral limit — central line &amp; ECG monitoring required.`}</div>`
        : '';

      return `
        ${c.ivOverflow ? `<div class="box-soft tint-error text-error fw-bold text-xs">⛔ ${isAr ? `مجموع الرضعات والتسريبات (${(c.feedsMlDay + c.infMlDay + c.otherMlDay).toFixed(1)} mL/day) يتجاوز إجمالي السوائل المطلوب (${c.tdf.toFixed(1)} mL/day) بمقدار ${Math.abs(c.ivRemMlDay).toFixed(1)} mL!` : `Feeds + infusions + other (${(c.feedsMlDay + c.infMlDay + c.otherMlDay).toFixed(1)} mL/day) exceed total fluid goal (${c.tdf.toFixed(1)} mL/day) by ${Math.abs(c.ivRemMlDay).toFixed(1)} mL!`}</div>` : ''}
        ${dexCentralAlert}
        ${girAlert}
        ${kAlert}
        ${c.elecExceedsIv ? `<div class="box-soft tint-error text-error fw-bold text-xs">⛔ ${isAr ? `حجم محاليل الإلكتروليت (${c.totalElecMl24.toFixed(1)} mL) أكبر من باقي المحلول الوريدي (${c.ivRemMlDay.toFixed(1)} mL) — اختر أمبولات أكثر تركيزاً!` : `Electrolyte volume (${c.totalElecMl24.toFixed(1)} mL) exceeds remaining IV fluid (${c.ivRemMlDay.toFixed(1)} mL) — use more concentrated stocks!`}</div>` : ''}

        <!-- Main Daily Fluids Summary Card -->
        <div class="card stack-md">
          <div class="fl-grid-2">
            <div class="kpi-box tint-muted">
              <div class="text-xs font-semibold text-muted">${isAr ? 'إجمالي السوائل اليومي (TDF)' : 'Total Daily Fluid (TDF)'}</div>
              <div class="kpi-value num">${c.goalValid ? `${c.tdf.toFixed(1)} <span class="text-sm font-semibold">mL/d</span>` : '—'}</div>
              <div class="text-xs text-muted num mt-0.5">${c.goalValid ? `${(c.tdf / 24).toFixed(2)} mL/h total` : ''}</div>
            </div>
            <div class="kpi-box ${c.ivOverflow ? 'tint-error' : 'tint-primary'}">
              <div class="text-xs font-semibold text-muted">${isAr ? 'معدل المحلول الأساسي (IV)' : 'Maintenance IV Rate'}</div>
              <div class="kpi-value num ${c.ivOverflow ? 'text-error' : 'text-primary'}">${c.goalValid ? (c.ivPositive ? `${c.ivRateHr.toFixed(2)} <span class="text-sm font-semibold">mL/h</span>` : '0 <span class="text-sm font-semibold">mL/h</span>') : '—'}</div>
              <div class="text-xs text-muted num mt-0.5">${c.ivPositive ? `${c.ivRemMlDay.toFixed(1)} mL/day (${(c.ivRemMlDay / c.wt).toFixed(1)} mL/kg/d)` : ''}</div>
            </div>
          </div>

          ${renderFluidBudgetBar(c)}
          ${renderFeedScheduleHtml(c)}

          <!-- GIR & Bag Concentration Highlights -->
          <div class="fl-grid-4 divider-t">
            <div class="fact-box tint-muted">
              <div class="text-muted">${isAr ? 'GIR الفعلي' : 'Actual GIR'}</div>
              <div class="fw-extra text-primary num" style="font-size:1.15rem">${c.ivPositive && !c.elecExceedsIv ? c.girActual.toFixed(2) : '—'}</div>
              <div class="text-[0.7rem] text-muted ltr">mg/kg/min</div>
            </div>
            <div class="fact-box tint-muted">
              <div class="text-muted">${isAr ? 'تركيز الجلوكوز الفعلي' : 'Actual Dex %'}</div>
              <div class="fw-extra num ${dexDiluted ? 'text-warning' : ''}" style="font-size:1.15rem">${c.ivPositive && !c.elecExceedsIv ? `${c.dexActualPct.toFixed(1)}%` : '—'}</div>
              <div class="text-[0.7rem] text-muted num">${dexDiluted ? (isAr ? `كان ${c.dexBase}%` : `was ${c.dexBase}%`) : (isAr ? 'أساس' : 'base')}</div>
            </div>
            <div class="fact-box tint-muted">
              <div class="text-muted">${isAr ? 'تركيز Na⁺' : 'Na⁺ conc'}</div>
              <div class="fw-extra num" style="font-size:1.15rem">${c.ivPositive ? `${c.naMeqL.toFixed(0)}` : '—'}</div>
              <div class="text-[0.7rem] text-muted ltr">mEq/L</div>
            </div>
            <div class="fact-box tint-muted">
              <div class="text-muted">${isAr ? 'تركيز K⁺' : 'K⁺ conc'}</div>
              <div class="fw-extra num ${c.kMeqL > 40 ? 'text-warning' : ''}" style="font-size:1.15rem">${c.ivPositive ? `${c.kMeqL.toFixed(0)}` : '—'}</div>
              <div class="text-[0.7rem] text-muted ltr">mEq/L</div>
            </div>
          </div>

          ${dexDiluted ? `<div class="box-soft tint-warning text-xs">⚠️ ${isAr ? `ملاحظة تخفيف الجلوكوز: إضافة الإلكتروليت (${c.totalElecMl24.toFixed(1)} mL) خفّضت تركيز الجلوكوز من <strong class="num">${c.dexBase}%</strong> إلى <strong class="num">${c.dexActualPct.toFixed(1)}%</strong> — يمكنك استخدام أمبولة <strong>NaCl 10%/20%</strong> أو رفع الديكستروز الأساسي للحفاظ على GIR.` : `Dilution pearl: adding ${c.totalElecMl24.toFixed(1)} mL electrolytes lowers dextrose from <strong class="num">${c.dexBase}%</strong> to <strong class="num">${c.dexActualPct.toFixed(1)}%</strong> — consider more concentrated NaCl or higher base dextrose.`}</div>` : ''}

          ${Number.isFinite(c.requiredDexForTarget) && c.ivPositive ? `
            <div class="box-soft tint-muted text-xs">
              💡 ${isAr
                ? `للوصول إلى GIR مستهدف <strong class="num">${c.targetGir} mg/kg/min</strong> على معدل <strong class="num">${c.ivRateHr.toFixed(2)} mL/h</strong> تحتاج جلوكوز بتركيز: <strong class="text-primary num">${c.requiredDexForTarget.toFixed(1)}%</strong>`
                : `To reach target GIR <strong class="num">${c.targetGir} mg/kg/min</strong> at <strong class="num">${c.ivRateHr.toFixed(2)} mL/h</strong>, needed dextrose is: <strong class="text-primary num">${c.requiredDexForTarget.toFixed(1)}%</strong>`}
            </div>
          ` : ''}

          <!-- Preparation Bag Recipe -->
          <div class="box-soft tint-muted stack-sm">
            <div class="fl-row-between">
              <strong class="text-xs sm:text-sm">🧪 ${isAr ? 'وصفة تحضير المحلول (كمية كل مكون)' : 'IV Bag Preparation Recipe'}</strong>
              <div class="fl-row ltr">
                ${[['24h', isAr ? '24 س' : '24h'], ['500', '500 mL'], ['250', '250 mL'], ['100', '100 mL'], ['50', '50 mL']].map(([val, lbl]) => `
                  <button type="button" data-bag-mode="${val}" class="btn-chip ${state.fluids.bagMode === val ? 'active' : 'bg-[var(--card)] border-[var(--card-border)] hover:bg-[var(--secondary)]'}">${lbl}</button>
                `).join('')}
              </div>
            </div>
            ${c.recipe.valid ? `
              <div class="space-y-1.5 text-xs">
                <div class="fl-recipe-row">
                  <span class="font-semibold">${isAr ? `محلول الديكستروز الأساسي (D${c.dexBase}W)` : `Base Dextrose (D${c.dexBase}W)`}</span>
                  <strong class="num text-primary">${c.recipe.dexMl.toFixed(2)} mL</strong>
                </div>
                ${c.naDose > 0 ? `<div class="fl-recipe-row"><span>${c.naStock.label} <span class="text-muted num">(${(c.naMeq24 * (c.recipe.bagVol / c.ivRemMlDay)).toFixed(2)} mEq)</span></span><strong class="num">${c.recipe.naMl.toFixed(2)} mL</strong></div>` : ''}
                ${c.kDose > 0 ? `<div class="fl-recipe-row"><span>${c.kStock.label} <span class="text-muted num">(${(c.kMeq24 * (c.recipe.bagVol / c.ivRemMlDay)).toFixed(2)} mEq)</span></span><strong class="num">${c.recipe.kMl.toFixed(2)} mL</strong></div>` : ''}
                ${c.caRaw > 0 ? `<div class="fl-recipe-row"><span>Calcium Gluconate 10% <span class="text-muted num">(${(c.caElemMg24 * (c.recipe.bagVol / c.ivRemMlDay)).toFixed(1)} mg elem)</span></span><strong class="num">${c.recipe.caMl.toFixed(2)} mL</strong></div>` : ''}
                ${c.mgDose > 0 ? `<div class="fl-recipe-row"><span>${c.mgStock.label} <span class="text-muted num">(${(c.mgMeq24 * (c.recipe.bagVol / c.ivRemMlDay)).toFixed(2)} mEq)</span></span><strong class="num">${c.recipe.mgMl.toFixed(2)} mL</strong></div>` : ''}
                <div class="fl-row-between fw-extra">
                  <span>${isAr ? 'الإجمالي النهائي للتحضير' : 'Final Prepared Volume'}</span>
                  <span class="num">${c.recipe.bagVol.toFixed(1)} mL</span>
                </div>
              </div>
              ${c.caRaw > 0 ? `<div class="text-[0.72rem] text-warning font-semibold">⚠️ ${isAr ? 'الكالسيوم لا يُخلط أبداً مع البيكربونات أو الفوسفات في نفس الخط/السرنجة (خطر الترسيب).' : 'Never mix calcium with bicarbonate or phosphate in the same line/bag (precipitation risk).'}</div>` : ''}
              ${c.kDose > 0 ? `<div class="text-[0.72rem] text-warning font-semibold">⚠️ ${isAr ? 'البوتاسيوم: تأكد من إخراج البول ومستوى K⁺ بالدم قبل الإضافة — ممنوع البولص (Bolus) نهائياً!' : 'Potassium: confirm urine output &amp; serum K⁺ before adding — NEVER give as IV bolus!'}</div>` : ''}
            ` : `<div class="text-xs text-muted">${isAr ? 'أدخل وزناً وإجمالي سوائل صحيحاً لظهور وصفة التحضير.' : 'Enter valid weight &amp; IV fluid volume to display preparation recipe.'}</div>`}
          </div>

          <!-- Actions -->
          <div class="fl-row divider-t no-print">
            <button type="button" id="btn-copy-fluids" ${!c.goalValid ? 'disabled' : ''} class="btn" style="flex:1;min-width:140px">
              ${isAr ? 'نسخ طلب السوائل والإلكتروليت' : 'Copy Fluid &amp; Electrolyte Order'}
            </button>
            <button type="button" id="btn-print-fluids" class="btn">
              ${t('printBtn')}
            </button>
          </div>
        </div>
      `;
    }

    function copyFluidsOrder() {
      const c = computeFluids();
      if (!c.goalValid) return;
      const lines = [
        `=== NICU FLUIDS & ELECTROLYTES ORDER (DRAFT) ===`,
        `Weight: ${Math.round(c.wt * 1000)} g (${c.wt.toFixed(c.wt < 1 ? 3 : 2)} kg)`,
        `Total Fluid Goal: ${c.goal} mL/kg/day = ${c.tdf.toFixed(1)} mL/day (${(c.tdf / 24).toFixed(2)} mL/h)`,
        `Deductions: Feeds ${c.feedsMlDay.toFixed(1)} mL/d${c.feedSchedule && c.feedSchedule.hasInc ? ' [' + c.feedSchedule.groups.map(g => `${g.startH}-${g.endH}h: ${Number(g.vol.toFixed(2))}mL x${g.count}`).join(', ') + `; next day ${Number(c.feedSchedule.nextDayStart.toFixed(2))}mL]` : ''} | Infusions ${c.infMlDay.toFixed(1)} mL/d${c.infItems.length ? ' (' + c.infItems.map(i => `${i.name} ${i.vol.toFixed(1)}`).join(', ') + ')' : ''} | Other ${c.otherMlDay.toFixed(1)} mL/d`,
        `Maintenance IV: ${c.ivPositive ? `${c.ivRemMlDay.toFixed(1)} mL/day @ ${c.ivRateHr.toFixed(2)} mL/hour` : '0 mL/day'}`,
        `Dextrose Base: D${c.dexBase}W | Actual Dex: ${c.dexActualPct.toFixed(1)}% | Actual GIR: ${c.girActual.toFixed(2)} mg/kg/min`,
        `Electrolytes (24h): Na ${c.naDose} mEq/kg/d (${c.naMeqL.toFixed(0)} mEq/L) | K ${c.kDose} mEq/kg/d (${c.kMeqL.toFixed(0)} mEq/L) | CaGluc10% ${c.caMl24.toFixed(2)} mL/d | Mg ${c.mgDose} mEq/kg/d`,
        c.recipe.valid ? `Bag Recipe (${c.recipe.bagVol.toFixed(1)} mL): D${c.dexBase}W ${c.recipe.dexMl.toFixed(2)} mL` + (c.naDose > 0 ? ` + ${c.naStock.label} ${c.recipe.naMl.toFixed(2)} mL` : '') + (c.kDose > 0 ? ` + ${c.kStock.label} ${c.recipe.kMl.toFixed(2)} mL` : '') + (c.caRaw > 0 ? ` + CaGluc10% ${c.recipe.caMl.toFixed(2)} mL` : '') + (c.mgDose > 0 ? ` + ${c.mgStock.label} ${c.recipe.mgMl.toFixed(2)} mL` : '') : '',
        `NOTE: Verify stock concentrations, urine output, labs & line access before use (DRAFT).`
      ].filter(Boolean).join('\n');
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(lines).then(() => showToast(state.lang === 'ar' ? 'تم نسخ طلب السوائل للحافظة!' : 'Fluid order copied!'), () => showToast(t('copyFailMsg')));
      } else { showToast(t('copyFailMsg')); }
    }

    function renderFluidsTab() {
      const f = state.fluids;
      const isAr = state.lang === 'ar';
      return `
        <div class="stack-lg fade-in">
          ${renderPatientBar()}

          <div class="box-soft tint-warning text-xs">
            <strong>ℹ️ ${isAr ? 'ملاحظة مرجعية (DRAFT):' : 'Reference Note (DRAFT):'}</strong>
            ${isAr
              ? 'حاسبة السوائل والإلكتروليت تستخدم المعادلات القياسية لحديثي الولادة (ليست من ملف v7 الخاص بالتسريبات الثمانية). تأكد دائماً من تركيزات أمبولات وحدتك (NaCl / KCl / Ca / Mg)، نتائج المعمل، وإخراج البول قبل التنفيذ.'
              : 'Fluids &amp; Electrolytes uses standard textbook neonatal equations (separate from the v7 continuous-infusions sheet). Always confirm unit ampoule strengths, labs, and urine output before administration.'}
          </div>

          <section class="calc-grid">
            <!-- Inputs Column -->
            <div class="stack-lg">
              <!-- Total Fluid Goal -->
              <div class="card stack-sm">
                <h2 class="text-sm sm:text-base font-extrabold">💧 ${isAr ? '1) إجمالي السوائل اليومي' : '1) Total Daily Fluid Goal'}</h2>
                <div class="fl-row">
                  <input id="fl-goal" type="text" inputmode="decimal" autocomplete="off" dir="ltr" value="${escapeHtml(f.goalMlKgDay)}"
                    class="fl-inp fl-inp-lg num" />
                  <span class="text-xs font-bold text-primary ltr">mL/kg/day</span>
                </div>
                <div class="fl-row ltr">
                  ${[60, 80, 100, 120, 140, 150, 160].map(g => `
                    <button type="button" data-fl-goal="${g}" class="btn-chip num ${Math.abs(parseNum(f.goalMlKgDay) - g) < 0.01 ? 'active' : 'bg-[var(--background)] border-[var(--card-border)] hover:bg-[var(--secondary)]'}">${g}</button>
                  `).join('')}
                </div>
                <p class="text-[0.72rem] text-muted leading-relaxed">
                  ${isAr ? 'استرشادي فقط: غالباً D1 يبدأ 60–80 mL/kg/d، ويزيد تدريجياً نحو 120–150 mL/kg/d (تعدّل حسب الوزن/الحضانة/العلاج الضوئي/PDA/الكلى).' : 'Reference only: often D1 starts 60–80 mL/kg/d and advances toward 120–150 mL/kg/d (adjust for BW, phototherapy, PDA, renal status).'}
                </p>
              </div>

              <!-- Deductions: Feeds + Infusions + Other -->
              <div class="card stack-md">
                <h2 class="text-sm sm:text-base font-extrabold">🍼 ${isAr ? '2) الخصومات من إجمالي السوائل' : '2) Fluid Deductions'}</h2>

                <!-- Enteral Feeds -->
                <div class="space-y-2">
                  <div class="fl-row-between text-xs">
                    <span class="font-bold">${isAr ? 'التغذية المعوية (الرضعات)' : 'Enteral Feeds / Milk'}</span>
                    <div class="inline-flex p-0.5 rounded-lg border border-[var(--border)] bg-[var(--background)]">
                      ${[['per_feed', isAr ? 'بالرضعة' : 'Per feed'], ['ml_day', 'mL/d'], ['ml_kg_day', 'mL/kg/d']].map(([m, lbl]) => `
                        <button type="button" data-feed-mode="${m}" class="size-btn ${f.feedMode === m ? 'active' : 'text-muted'}">${lbl}</button>
                      `).join('')}
                    </div>
                  </div>
                  ${f.feedMode === 'per_feed' ? `
                    <div class="fl-row text-xs">
                      <input id="fl-feed-ml" type="text" inputmode="decimal" autocomplete="off" dir="ltr" value="${escapeHtml(f.feedMl)}"
                        class="fl-inp num" />
                      <span class="font-bold ltr">mL</span>
                      <select id="fl-feed-every" class="fl-sel">
                        <option value="2" ${Number(f.feedEveryH) === 2 ? 'selected' : ''}>${isAr ? 'كل ساعتين (12 رضعة)' : 'q2h (12/day)'}</option>
                        <option value="3" ${Number(f.feedEveryH) === 3 ? 'selected' : ''}>${isAr ? 'كل 3 ساعات (8 رضعات)' : 'q3h (8/day)'}</option>
                        <option value="4" ${Number(f.feedEveryH) === 4 ? 'selected' : ''}>${isAr ? 'كل 4 ساعات (6 رضعات)' : 'q4h (6/day)'}</option>
                      </select>
                    </div>
                    <div class="box-soft tint-muted stack-xs text-xs">
                      <div class="fl-row">
                        <label for="fl-feed-inc" class="fw-bold">${isAr ? '➕ زيادة أثناء اليوم:' : '➕ Advance during day:'}</label>
                        <input id="fl-feed-inc" type="text" inputmode="decimal" autocomplete="off" dir="ltr" value="${escapeHtml(f.feedIncMl)}" class="fl-inp num" style="width:68px;min-height:36px" />
                        <span class="fw-bold ltr">mL</span>
                        <select id="fl-feed-inc-every" class="fl-sel">
                          <option value="12" ${Number(f.feedIncEveryH) === 12 ? 'selected' : ''}>${isAr ? 'كل 12 ساعة' : 'every 12h'}</option>
                          <option value="8" ${Number(f.feedIncEveryH) === 8 ? 'selected' : ''}>${isAr ? 'كل 8 ساعات' : 'every 8h'}</option>
                          <option value="6" ${Number(f.feedIncEveryH) === 6 ? 'selected' : ''}>${isAr ? 'كل 6 ساعات' : 'every 6h'}</option>
                          <option value="0" ${Number(f.feedIncEveryH) === 0 ? 'selected' : ''}>${isAr ? 'مع كل رضعة' : 'every feed'}</option>
                        </select>
                      </div>
                      <div class="fl-row ltr">
                        ${[0, 1, 2, 3, 5].map(v => `<button type="button" data-fl-feed-inc="${v}" class="btn-chip num ${Math.abs(parseNum(f.feedIncMl) - v) < 0.001 ? 'active' : ''}">+${v}</button>`).join('')}
                      </div>
                    </div>
                  ` : f.feedMode === 'ml_day' ? `
                    <div class="flex items-center gap-2 text-xs">
                      <input id="fl-feeds-mlday" type="text" inputmode="decimal" autocomplete="off" dir="ltr" value="${escapeHtml(f.feedsMlDay)}"
                        class="fl-inp num" />
                      <span class="font-bold ltr">mL/day</span>
                    </div>
                  ` : `
                    <div class="flex items-center gap-2 text-xs">
                      <input id="fl-feeds-mlkgday" type="text" inputmode="decimal" autocomplete="off" dir="ltr" value="${escapeHtml(f.feedsMlKgDay)}"
                        class="fl-inp num" />
                      <span class="font-bold ltr">mL/kg/day</span>
                    </div>
                  `}
                </div>

                <!-- Continuous Infusions linked checkboxes -->
                <div class="space-y-2 pt-2 border-t border-[var(--card-border)]">
                  <div class="text-xs font-bold">${isAr ? 'التسريبات المستمرة النشطة (تُخصم تلقائياً)' : 'Active Continuous Infusions (auto-deducted)'}</div>
                  <div class="fl-inf-grid">
                    ${DRUGS.map(d => {
                      const on = !!f.activeInfusions[d.id];
                      const vol = getInfusionVolForFluids(d.id);
                      return `
                        <label class="fl-inf-item ${on ? 'active' : ''}">
                          <input type="checkbox" data-fl-inf="${d.id}" ${on ? 'checked' : ''} class="w-4 h-4 accent-[var(--primary)] shrink-0" />
                          <span class="min-w-0 flex-1 truncate ltr font-bold">${d.name}</span>
                          <span class="text-[0.7rem] text-muted num shrink-0">${vol.toFixed(vol % 1 === 0 ? 0 : 1)} mL</span>
                        </label>
                      `;
                    }).join('')}
                  </div>
                </div>

                <!-- Other IV Fluids -->
                <div class="flex flex-wrap items-center gap-2 pt-2 border-t border-[var(--card-border)] text-xs">
                  <label for="fl-other" class="font-bold">${isAr ? 'سوائل/مضادات/غسيل أخرى:' : 'Other IV / flushes / lipids:'}</label>
                  <input id="fl-other" type="text" inputmode="decimal" autocomplete="off" dir="ltr" value="${escapeHtml(f.otherIvMlDay)}"
                    class="fl-inp num" />
                  <span class="font-bold text-muted ltr">mL/day</span>
                </div>
              </div>

              <!-- Dextrose / GIR -->
              <div class="card stack-sm">
                <h2 class="text-sm sm:text-base font-extrabold">🍬 ${isAr ? '3) الجلوكوز ومعدل GIR' : '3) Dextrose &amp; GIR'}</h2>
                <div class="fl-row text-xs">
                  <label for="fl-dex" class="font-bold">${isAr ? 'تركيز الديكستروز الأساسي:' : 'Base Dextrose %:'}</label>
                  <input id="fl-dex" type="text" inputmode="decimal" autocomplete="off" dir="ltr" value="${escapeHtml(f.dexPct)}"
                    class="fl-inp num" />
                  <span class="font-bold text-primary ltr">%</span>
                  <div class="fl-row ltr">
                    ${[5, 7.5, 10, 12.5, 15].map(dx => `
                      <button type="button" data-fl-dex="${dx}" class="btn-chip num ${Math.abs(parseNum(f.dexPct) - dx) < 0.01 ? 'active' : 'bg-[var(--background)] border-[var(--card-border)] hover:bg-[var(--secondary)]'}">D${dx}</button>
                    `).join('')}
                  </div>
                </div>
                <div class="flex flex-wrap items-center gap-2 text-xs pt-2 border-t border-[var(--card-border)]">
                  <label for="fl-target-gir" class="text-muted font-semibold">${isAr ? 'حاسبة عكسية — GIR المستهدف:' : 'Reverse helper — target GIR:'}</label>
                  <input id="fl-target-gir" type="text" inputmode="decimal" autocomplete="off" dir="ltr" value="${escapeHtml(f.targetGir)}"
                    class="fl-inp num" />
                  <span class="text-muted ltr">mg/kg/min</span>
                </div>
              </div>

              <!-- Daily Electrolytes -->
              <div class="card stack-md">
                <h2 class="text-sm sm:text-base font-extrabold">⚡ ${isAr ? '4) الإلكتروليت اليومية' : '4) Daily Electrolytes'}</h2>

                <!-- Sodium -->
                <div class="space-y-1.5 pb-3 border-b border-[var(--card-border)] text-xs">
                  <div class="fl-row-between">
                    <strong class="ltr">Na⁺ (Sodium)</strong>
                    <select id="fl-na-stock" class="fl-sel ltr">
                      ${NA_STOCKS.map(st => `<option value="${st.id}" ${f.naStockId === st.id ? 'selected' : ''}>${st.label} (${st.sub})</option>`).join('')}
                    </select>
                  </div>
                  <div class="fl-row">
                    <input id="fl-na-dose" type="text" inputmode="decimal" autocomplete="off" dir="ltr" value="${escapeHtml(f.naDose)}"
                      class="fl-inp num" />
                    <span class="font-bold ltr">mEq/kg/day</span>
                    <div class="fl-row ltr">
                      ${[0, 2, 3, 4, 5].map(v => `<button type="button" data-fl-na="${v}" class="btn-chip num ${Math.abs(parseNum(f.naDose) - v) < 0.001 ? 'active' : 'bg-[var(--background)] border-[var(--card-border)]'}">${v}</button>`).join('')}
                    </div>
                  </div>
                </div>

                <!-- Potassium -->
                <div class="space-y-1.5 pb-3 border-b border-[var(--card-border)] text-xs">
                  <div class="fl-row-between">
                    <strong class="ltr">K⁺ (Potassium)</strong>
                    <select id="fl-k-stock" class="fl-sel ltr">
                      ${K_STOCKS.map(st => `<option value="${st.id}" ${f.kStockId === st.id ? 'selected' : ''}>${st.label} (${st.sub})</option>`).join('')}
                    </select>
                  </div>
                  <div class="fl-row">
                    <input id="fl-k-dose" type="text" inputmode="decimal" autocomplete="off" dir="ltr" value="${escapeHtml(f.kDose)}"
                      class="fl-inp num" />
                    <span class="font-bold ltr">mEq/kg/day</span>
                    <div class="fl-row ltr">
                      ${[0, 1, 2, 3].map(v => `<button type="button" data-fl-k="${v}" class="btn-chip num ${Math.abs(parseNum(f.kDose) - v) < 0.001 ? 'active' : 'bg-[var(--background)] border-[var(--card-border)]'}">${v}</button>`).join('')}
                    </div>
                  </div>
                </div>

                <!-- Calcium Gluconate 10% -->
                <div class="space-y-1.5 pb-3 border-b border-[var(--card-border)] text-xs">
                  <div class="fl-row-between">
                    <strong class="ltr">Ca²⁺ (Calcium Gluconate 10%)</strong>
                    <div class="inline-flex p-0.5 rounded-lg border border-[var(--border)] bg-[var(--background)] ltr">
                      <button type="button" data-ca-unit="ml" class="size-btn ${f.caUnit === 'ml' ? 'active' : 'text-muted'}">mL/kg/d</button>
                      <button type="button" data-ca-unit="mg_elem" class="size-btn ${f.caUnit === 'mg_elem' ? 'active' : 'text-muted'}">mg elem/kg/d</button>
                    </div>
                  </div>
                  <div class="fl-row">
                    <input id="fl-ca-dose" type="text" inputmode="decimal" autocomplete="off" dir="ltr" value="${escapeHtml(f.caDose)}"
                      class="fl-inp num" />
                    <span class="font-bold ltr">${f.caUnit === 'ml' ? 'mL/kg/day' : 'mg elem/kg/day'}</span>
                    <div class="fl-row ltr">
                      ${(f.caUnit === 'ml' ? [0, 2, 4, 6] : [0, 20, 40, 60]).map(v => `<button type="button" data-fl-ca="${v}" class="btn-chip num ${Math.abs(parseNum(f.caDose) - v) < 0.001 ? 'active' : 'bg-[var(--background)] border-[var(--card-border)]'}">${v}</button>`).join('')}
                    </div>
                  </div>
                </div>

                <!-- Magnesium (optional) -->
                <div class="space-y-1.5 text-xs">
                  <div class="fl-row-between">
                    <strong class="ltr">Mg²⁺ (Magnesium Sulfate)</strong>
                    <select id="fl-mg-stock" class="fl-sel ltr">
                      ${MG_STOCKS.map(st => `<option value="${st.id}" ${f.mgStockId === st.id ? 'selected' : ''}>${st.label} (${st.sub})</option>`).join('')}
                    </select>
                  </div>
                  <div class="fl-row">
                    <input id="fl-mg-dose" type="text" inputmode="decimal" autocomplete="off" dir="ltr" value="${escapeHtml(f.mgDose)}"
                      class="fl-inp num" />
                    <span class="font-bold ltr">mEq/kg/day</span>
                    <div class="fl-row ltr">
                      ${[0, 0.25, 0.5].map(v => `<button type="button" data-fl-mg="${v}" class="btn-chip num ${Math.abs(parseNum(f.mgDose) - v) < 0.001 ? 'active' : 'bg-[var(--background)] border-[var(--card-border)]'}">${v}</button>`).join('')}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <!-- Output Column (sticky on desktop) -->
            <div id="fluids-output" class="stack-lg sticky-col">
              ${renderFluidsOutputHtml()}
            </div>
          </section>
        </div>
      `;
    }

    function updateFluidsLive() {
      const wt = getWeightKg();
      const gramsEl = document.getElementById('weight-grams');
      if (gramsEl) gramsEl.textContent = `(${formatWeightEquiv(wt)})`;
      const wtAlertEl = document.getElementById('weight-alert');
      if (wtAlertEl) wtAlertEl.innerHTML = wtAlertHtml(wt);
      document.querySelectorAll('[data-wt]').forEach(btn => btn.classList.toggle('active', Math.abs(parseNum(state.weight) - Number(btn.dataset.wt)) < 0.001));
      const out = document.getElementById('fluids-output');
      if (out) {
        out.innerHTML = renderFluidsOutputHtml();
        bindFluidsOutputEvents();
      }
    }

    function bindFluidsOutputEvents() {
      document.querySelectorAll('[data-bag-mode]').forEach(btn => {
        btn.addEventListener('click', () => {
          state.fluids.bagMode = btn.dataset.bagMode;
          updateFluidsLive();
        });
      });
      const copyFl = document.getElementById('btn-copy-fluids');
      if (copyFl) copyFl.addEventListener('click', copyFluidsOrder);
      const prFl = document.getElementById('btn-print-fluids');
      if (prFl) prFl.addEventListener('click', () => window.print());
    }

    function bindFluidsEvents() {
      const mapInput = (id, key) => {
        const el = document.getElementById(id);
        if (el) el.addEventListener('input', (e) => {
          state.fluids[key] = e.target.value;
          updateFluidsLive();
        });
      };
      mapInput('fl-goal', 'goalMlKgDay');
      mapInput('fl-feed-ml', 'feedMl');
      mapInput('fl-feed-inc', 'feedIncMl');
      mapInput('fl-feeds-mlday', 'feedsMlDay');
      mapInput('fl-feeds-mlkgday', 'feedsMlKgDay');
      mapInput('fl-other', 'otherIvMlDay');
      mapInput('fl-dex', 'dexPct');
      mapInput('fl-target-gir', 'targetGir');
      mapInput('fl-na-dose', 'naDose');
      mapInput('fl-k-dose', 'kDose');
      mapInput('fl-ca-dose', 'caDose');
      mapInput('fl-mg-dose', 'mgDose');

      const feedIncEv = document.getElementById('fl-feed-inc-every');
      if (feedIncEv) feedIncEv.addEventListener('change', (e) => { state.fluids.feedIncEveryH = Number(e.target.value); updateFluidsLive(); });
      document.querySelectorAll('[data-fl-feed-inc]').forEach(b => b.addEventListener('click', () => { state.fluids.feedIncMl = b.dataset.flFeedInc; render(); }));
      const feedEv = document.getElementById('fl-feed-every');
      if (feedEv) feedEv.addEventListener('change', (e) => { state.fluids.feedEveryH = Number(e.target.value); updateFluidsLive(); });
      const naStk = document.getElementById('fl-na-stock');
      if (naStk) naStk.addEventListener('change', (e) => { state.fluids.naStockId = e.target.value; updateFluidsLive(); });
      const kStk = document.getElementById('fl-k-stock');
      if (kStk) kStk.addEventListener('change', (e) => { state.fluids.kStockId = e.target.value; updateFluidsLive(); });
      const mgStk = document.getElementById('fl-mg-stock');
      if (mgStk) mgStk.addEventListener('change', (e) => { state.fluids.mgStockId = e.target.value; updateFluidsLive(); });

      document.querySelectorAll('[data-fl-goal]').forEach(b => b.addEventListener('click', () => { state.fluids.goalMlKgDay = b.dataset.flGoal; render(); }));
      document.querySelectorAll('[data-feed-mode]').forEach(b => b.addEventListener('click', () => { state.fluids.feedMode = b.dataset.feedMode; render(); }));
      document.querySelectorAll('[data-fl-inf]').forEach(cb => cb.addEventListener('change', () => {
        state.fluids.activeInfusions[cb.dataset.flInf] = cb.checked;
        cb.closest('label').classList.toggle('active', cb.checked);
        updateFluidsLive();
      }));
      document.querySelectorAll('[data-fl-dex]').forEach(b => b.addEventListener('click', () => { state.fluids.dexPct = b.dataset.flDex; render(); }));
      document.querySelectorAll('[data-fl-na]').forEach(b => b.addEventListener('click', () => { state.fluids.naDose = b.dataset.flNa; render(); }));
      document.querySelectorAll('[data-fl-k]').forEach(b => b.addEventListener('click', () => { state.fluids.kDose = b.dataset.flK; render(); }));
      document.querySelectorAll('[data-fl-ca]').forEach(b => b.addEventListener('click', () => { state.fluids.caDose = b.dataset.flCa; render(); }));
      document.querySelectorAll('[data-fl-mg]').forEach(b => b.addEventListener('click', () => { state.fluids.mgDose = b.dataset.flMg; render(); }));
      document.querySelectorAll('[data-ca-unit]').forEach(b => b.addEventListener('click', () => {
        const next = b.dataset.caUnit;
        if (next === state.fluids.caUnit) return;
        const cur = parseNum(state.fluids.caDose);
        state.fluids.caUnit = next;
        if (Number.isFinite(cur) && cur > 0) {
          state.fluids.caDose = next === 'mg_elem' ? String(Math.round(cur * CA_GLUC_10_ELEM_MG_PER_ML)) : String(Number((cur / CA_GLUC_10_ELEM_MG_PER_ML).toFixed(2)));
        }
        render();
      }));
      bindFluidsOutputEvents();
    }


    // =========================================================================
    // EXTENSIONS: DEX MIXING, TPN/CALORIES, UOP, EMERGENCY CARD,
    //             5x3cm SYRINGE LABEL, Y-SITE GUIDE, SAVED BEDS, UNIT SETUP
    // =========================================================================
    const YSITE_INFO = [
      { id: 'adrenaline',    lineAr: 'خط مركزي مفضّل (ممكن طرفي مؤقت مخفف بمتابعة دقيقة)', lineEn: 'Central preferred (temp peripheral only if dilute & closely watched)', avoidAr: 'البيكربونات، المحاليل القلوية، NS وحده', avoidEn: 'Bicarbonate, alkaline solutions, NS alone' },
      { id: 'noradrenaline', lineAr: 'خط مركزي مفضّل (خطر نخر أنسجة Extravasation)', lineEn: 'Central preferred (extravasation necrosis risk)', avoidAr: 'البيكربونات، المحاليل القلوية، NS وحده', avoidEn: 'Bicarbonate, alkaline solutions, NS alone' },
      { id: 'dobutamine',    lineAr: 'وريد كبير أو خط مركزي (تجنّب البولص)', lineEn: 'Large vein or central line (avoid bolus)', avoidAr: 'البيكربونات، الأدوية شديدة القلوية، الهيبارين بتركيز عالٍ', avoidEn: 'Bicarbonate, alkaline drugs, incompatible antibiotics' },
      { id: 'dopamine',      lineAr: 'خط مركزي مفضّل (خصوصاً >10 mcg/kg/min)', lineEn: 'Central preferred (especially >10 mcg/kg/min)', avoidAr: 'البيكربونات، المحاليل القلوية', avoidEn: 'Bicarbonate, alkaline solutions' },
      { id: 'milrinone',     lineAr: 'خط مركزي/طرفي مخصص — تجنّب الخلط مع فوروسيميد', lineEn: 'Dedicated central/IV lumen — avoid furosemide', avoidAr: 'فوروسيميد (Furosemide — يترسب فوراً!)', avoidEn: 'Furosemide (precipitates!)' },
      { id: 'midazolam',     lineAr: 'طرفي أو مركزي (يفضّل خط مخصص للتهدئة)', lineEn: 'Peripheral or central (dedicated line preferred)', avoidAr: 'البيكربونات، بعض المضادات القلوية (ألبومين/سيفتازيديم)', avoidEn: 'Bicarbonate, albumin, alkaline drugs' },
      { id: 'fentanyl',      lineAr: 'طرفي أو مركزي (تجنّب البولص السريع: تصلّب الصدر)', lineEn: 'Peripheral or central (avoid rapid bolus: chest rigidity)', avoidAr: 'الفينيتوين، المحاليل شديدة القلوية', avoidEn: 'Phenytoin, strongly alkaline drugs' },
      { id: 'prostin',       lineAr: 'خط مخصص ومستمر دون انقطاع (تحذير: يُتلف لو عَكِر)', lineEn: 'Dedicated uninterrupted line (discard if hazy)', avoidAr: 'الخلط في نفس الكيس مع أدوية أخرى — استخدم لومن منفصل إن أمكن', avoidEn: 'Mixing in same bag with other drugs; use separate lumen if possible' }
    ];

    const EXT_DEFAULT = {
      fluidsSub: 'main', // 'main' | 'dexmix' | 'tpn' | 'uop'
      sheetSub: 'quick', // 'quick' | 'resus'
      refSub: 'cmp',     // 'cmp' | 'safety' | 'unit'
      dexMix: { lowPct: '5', highPct: '25', targetPct: '12.5', totalVol: '100' },
      tpn: { milkPreset: '0.80', milkCustom: '0.80', aaGkg: '0', aaPct: '10', lipGkg: '0', lipPct: '20' },
      uop: { urineMl: '0', hours: '8', stoolMl: '0', otherOutMl: '0' },
      labelModalOpen: false,
      bedLabelInput: ''
    };

    function initExtensionsState() {
      if (!state.ext) {
        state.ext = JSON.parse(JSON.stringify(EXT_DEFAULT));
      }
      // Load saved offline beds (NO patient names!)
      if (!state.beds) {
        try {
          const raw = localStorage.getItem('nicu_saved_beds_v1');
          state.beds = raw ? JSON.parse(raw) : [];
          if (!Array.isArray(state.beds)) state.beds = [];
        } catch { state.beds = []; }
      }
      // Load Unit Pharmacist Setup overrides
      if (!state.unitCfg) {
        try {
          const raw = localStorage.getItem('nicu_unit_cfg_v1');
          state.unitCfg = raw ? JSON.parse(raw) : { unitName: '', approvedBy: '', confirmedDrugs: {}, resolvedPending: {} };
        } catch {
          state.unitCfg = { unitName: '', approvedBy: '', confirmedDrugs: {}, resolvedPending: {} };
        }
        applyUnitConfigToDrugs();
      }
    }

    function applyUnitConfigToDrugs() {
      const cfg = state.unitCfg || { confirmedDrugs: {}, resolvedPending: {} };
      DRUGS.forEach(d => {
        if (!d._origStockStatus) d._origStockStatus = d.stockStatus;
        if (!d._origPending) d._origPending = d.pendingDecision;
        d.stockStatus = (cfg.confirmedDrugs && cfg.confirmedDrugs[d.id]) ? 'confirmed' : d._origStockStatus;
        d.pendingDecision = (cfg.resolvedPending && cfg.resolvedPending[d.id]) ? false : d._origPending;
      });
    }

    function saveUnitCfg() {
      try { localStorage.setItem('nicu_unit_cfg_v1', JSON.stringify(state.unitCfg)); } catch {}
      applyUnitConfigToDrugs();
    }

    function saveBedsStorage() {
      try { localStorage.setItem('nicu_saved_beds_v1', JSON.stringify(state.beds)); } catch {}
    }

    function renderSubBar(items, activeId, attrName) {
      return `<div class="sub-tabs-nav no-print">
        ${items.map(it => `<button type="button" data-${attrName}="${it.id}" class="sub-tab-btn ${activeId === it.id ? 'active' : ''}">${it.label}</button>`).join('')}
      </div>`;
    }

    // ---------- 1) DEXTROSE MIXING (ALLIGATION) ----------
    function computeDexMix() {
      const dm = state.ext.dexMix;
      const L = parseNum(dm.lowPct);
      const H = parseNum(dm.highPct);
      const T = parseNum(dm.targetPct);
      const V = parseNum(dm.totalVol);
      if (![L, H, T, V].every(Number.isFinite) || V <= 0 || L < 0 || H <= 0 || T < 0) return { valid: false, err: 'invalid' };
      if (H <= L) return { valid: false, err: 'order' };
      if (T < L - 1e-9 || T > H + 1e-9) return { valid: false, err: 'range', L, H, T };
      const vHigh = V * (T - L) / (H - L);
      const vLow = V - vHigh;
      const checkPct = (vHigh * H + vLow * L) / V;
      return { valid: true, L, H, T, V, vHigh, vLow, checkPct, needsCentral: T > 12.5 };
    }

    function renderDexMixOut() {
      const isAr = state.lang === 'ar';
      const r = computeDexMix();
      if (!r.valid) {
        const msg = r.err === 'order'
          ? (isAr ? 'يجب أن يكون تركيز الزجاجة الأعلى أكبر من الزجاجة الأقل.' : 'High bottle % must be greater than low bottle %.')
          : r.err === 'range'
            ? (isAr ? `التركيز المستهدف (${r.T}%) يجب أن يكون بين ${r.L}% و ${r.H}%.` : `Target % (${r.T}%) must be between ${r.L}% and ${r.H}%.`)
            : (isAr ? 'أدخل قيماً صحيحة.' : 'Enter valid positive numbers.');
        return `<div class="box-soft tint-error text-error fw-bold text-xs">⛔ ${msg}</div>`;
      }
      const lLbl = r.L === 0 ? (isAr ? 'ماء معقم (Sterile Water 0%)' : 'Sterile Water (0%)') : `D${r.L}W`;
      return `
        <div class="card stack-md">
          <div class="fl-row-between">
            <strong class="text-sm">🍬 ${isAr ? `وصفة تحضير ${r.V} mL من جلوكوز ${r.T}%` : `Recipe for ${r.V} mL of D${r.T}W`}</strong>
            <span class="badge tint-success text-success num">✓ ${r.checkPct.toFixed(2)}%</span>
          </div>
          <div class="fl-grid-2">
            <div class="fact-box tint-primary">
              <div class="text-xs text-muted font-semibold">${isAr ? `اسحب من D${r.H}W` : `Draw D${r.H}W`}</div>
              <div class="text-2xl font-extrabold text-primary num">${r.vHigh.toFixed(1)} <span class="text-sm">mL</span></div>
            </div>
            <div class="fact-box tint-muted">
              <div class="text-xs text-muted font-semibold">${isAr ? `اسحب من ${lLbl}` : `Draw ${lLbl}`}</div>
              <div class="text-2xl font-extrabold num">${r.vLow.toFixed(1)} <span class="text-sm">mL</span></div>
            </div>
          </div>
          <div class="box-soft tint-muted text-xs mono ltr">${r.vHigh.toFixed(1)} mL (D${r.H}W) + ${r.vLow.toFixed(1)} mL (${r.L === 0 ? 'Water' : 'D'+r.L+'W'}) = ${r.V.toFixed(1)} mL of D${r.T}W</div>
          ${r.needsCentral ? `<div class="box-soft tint-error text-error fw-bold text-xs">⛔ ${isAr ? `جلوكوز ${r.T}% أعلى من 12.5% — يتطلب خطاً وريدياً مركزياً (Central Line)!` : `Dextrose ${r.T}% > 12.5% — requires Central Line access!`}</div>` : ''}
          <div class="fl-row">
            <button type="button" id="btn-apply-dex-to-fluids" class="btn btn-primary btn-sm">${isAr ? 'استخدام التركيز ده في السوائل' : 'Use in Fluids tab'}</button>
            <button type="button" id="btn-copy-dex" class="btn btn-sm">${isAr ? 'نسخ الوصفة' : 'Copy Recipe'}</button>
          </div>
        </div>
      `;
    }

    function renderDexMixSub() {
      const dm = state.ext.dexMix;
      const isAr = state.lang === 'ar';
      return `
        <div class="calc-grid">
          <div class="card stack-sm">
            <h2 class="text-sm sm:text-base font-extrabold">🍬 ${isAr ? 'حاسبة خلط الجلوكوز (Alligation)' : 'Dextrose Mixing Calculator'}</h2>
            <p class="text-xs text-muted">${isAr ? 'احسب بدقة كم مليلتر تسحب من كل زجاجة متوفرة لتحضير أي تركيز مطلوب (تقبل الأرقام العربية).' : 'Calculate exact mL from two available dextrose bottles to prepare your target %.'}</p>
            <div class="space-y-2 text-xs">
              <div class="fl-row-between"><label for="dm-low" class="font-bold">${isAr ? 'الزجاجة الأقل (%):' : 'Lower bottle (%):'}</label>
                <div class="fl-row ltr"><input id="dm-low" type="text" inputmode="decimal" dir="ltr" value="${escapeHtml(dm.lowPct)}" class="fl-inp num" />
                  ${[0, 5, 10].map(v => `<button type="button" data-dm-low="${v}" class="btn-chip num ${Math.abs(parseNum(dm.lowPct)-v)<0.01 ? 'active' : ''}">${v===0?'H₂O':'D'+v}</button>`).join('')}</div></div>
              <div class="fl-row-between"><label for="dm-high" class="font-bold">${isAr ? 'الزجاجة الأعلى (%):' : 'Higher bottle (%):'}</label>
                <div class="fl-row ltr"><input id="dm-high" type="text" inputmode="decimal" dir="ltr" value="${escapeHtml(dm.highPct)}" class="fl-inp num" />
                  ${[10, 25, 50].map(v => `<button type="button" data-dm-high="${v}" class="btn-chip num ${Math.abs(parseNum(dm.highPct)-v)<0.01 ? 'active' : ''}">D${v}</button>`).join('')}</div></div>
              <div class="fl-row-between"><label for="dm-target" class="font-bold">${isAr ? 'التركيز المطلوب (%):' : 'Target (%):'}</label>
                <div class="fl-row ltr"><input id="dm-target" type="text" inputmode="decimal" dir="ltr" value="${escapeHtml(dm.targetPct)}" class="fl-inp num" />
                  ${[7.5, 12.5, 15, 20].map(v => `<button type="button" data-dm-target="${v}" class="btn-chip num ${Math.abs(parseNum(dm.targetPct)-v)<0.01 ? 'active' : ''}">D${v}</button>`).join('')}</div></div>
              <div class="fl-row-between"><label for="dm-vol" class="font-bold">${isAr ? 'الحجم النهائي (mL):' : 'Final volume (mL):'}</label>
                <div class="fl-row ltr"><input id="dm-vol" type="text" inputmode="decimal" dir="ltr" value="${escapeHtml(dm.totalVol)}" class="fl-inp num" />
                  ${[50, 100, 250, 500].map(v => `<button type="button" data-dm-vol="${v}" class="btn-chip num ${Math.abs(parseNum(dm.totalVol)-v)<0.01 ? 'active' : ''}">${v}</button>`).join('')}</div></div>
            </div>
          </div>
          <div id="dex-mix-out" class="stack-lg sticky-col">${renderDexMixOut()}</div>
        </div>
      `;
    }

    // ---------- 2) CALORIES, PROTEIN & LIPIDS (TPN / NUTRITION) ----------
    function renderTpnOut() {
      const isAr = state.lang === 'ar';
      const tp = state.ext.tpn;
      const c = computeFluids();
      const wt = c.wt;
      if (!c.wtValid) return `<div class="box-soft tint-muted text-xs">${isAr ? 'أدخل وزناً صحيحاً.' : 'Enter valid weight.'}</div>`;
      const milkKcalMl = parseNum(tp.milkCustom) || 0;
      const milkKcalKgD = (c.feedsMlDay * milkKcalMl) / wt;
      const dexKcalKgD = c.ivPositive && !c.elecExceedsIv ? (c.girActual * 1.44 * 3.4) : 0; // 3.4 kcal/g IV dextrose
      const aaGkg = Math.max(0, parseNum(tp.aaGkg) || 0);
      const aaPct = Math.max(0.1, parseNum(tp.aaPct) || 10);
      const aaMl24 = (aaGkg * wt) / (aaPct / 100);
      const aaKcalKgD = aaGkg * 4;
      const lipGkg = Math.max(0, parseNum(tp.lipGkg) || 0);
      const lipPct = Math.max(0.1, parseNum(tp.lipPct) || 20);
      const lipMl24 = (lipGkg * wt) / (lipPct / 100);
      const lipKcalKgD = lipGkg * 10; // 20% = 2 kcal/mL = 10 kcal/g
      const totalKcal = milkKcalKgD + dexKcalKgD + aaKcalKgD + lipKcalKgD;
      const pct = v => totalKcal > 0 ? (v / totalKcal) * 100 : 0;
      const totalTpnVol = aaMl24 + lipMl24;
      const statusCls = totalKcal >= 100 && totalKcal <= 135 ? 'tint-success ' + 'text-success' : totalKcal < 60 ? 'tint-warning ' + 'text-warning' : 'tint-primary ' + 'text-primary';

      return `
        <div class="card stack-md">
          <div class="fact-box tint-primary">
            <div class="text-xs text-muted font-semibold">${isAr ? 'إجمالي السعرات اليومي (من الرضعات + الوريدي)' : 'Total Calories (Enteral + IV)'}</div>
            <div class="text-3xl font-extrabold text-primary num">${totalKcal.toFixed(1)} <span class="text-sm font-semibold">kcal/kg/day</span></div>
            <div class="text-xs text-muted num mt-1">${(totalKcal * wt).toFixed(0)} kcal/day total • ${isAr ? 'الهدف المعتاد للنمو ~110–130 kcal/kg/d' : 'Typical growth goal ~110–130 kcal/kg/d'}</div>
          </div>
          <div class="w-full h-5 rounded-full overflow-hidden flex border border-[var(--border)] bg-[var(--background)]" style="display:flex;height:18px;border-radius:9999px;overflow:hidden">
            ${milkKcalKgD > 0 ? `<div style="width:${pct(milkKcalKgD)}%;background:#10b981"></div>` : ''}
            ${dexKcalKgD > 0 ? `<div style="width:${pct(dexKcalKgD)}%;background:var(--primary)"></div>` : ''}
            ${aaKcalKgD > 0 ? `<div style="width:${pct(aaKcalKgD)}%;background:#6366f1"></div>` : ''}
            ${lipKcalKgD > 0 ? `<div style="width:${pct(lipKcalKgD)}%;background:#f59e0b"></div>` : ''}
          </div>
          <div class="fl-grid-2">
            <div class="fact-box tint-muted"><div class="text-xs text-muted">🍼 ${isAr ? 'الرضعات' : 'Enteral Milk'}</div><div class="font-extrabold num">${milkKcalKgD.toFixed(1)} kcal/kg/d</div><div class="text-xs text-muted num">${c.feedsMlDay.toFixed(1)} mL/d</div></div>
            <div class="fact-box tint-muted"><div class="text-xs text-muted">🍬 ${isAr ? 'جلوكوز وريدي' : 'IV Dextrose'}</div><div class="font-extrabold num">${dexKcalKgD.toFixed(1)} kcal/kg/d</div><div class="text-xs text-muted num">GIR ${c.girActual.toFixed(2)}</div></div>
            <div class="fact-box tint-muted"><div class="text-xs text-muted">🧬 ${isAr ? `أحماض أمينية (${aaPct}%)` : `Amino Acids (${aaPct}%)`}</div><div class="font-extrabold num">${aaKcalKgD.toFixed(1)} kcal/kg/d</div><div class="text-xs text-primary fw-bold num">${aaMl24.toFixed(1)} mL/d (${(aaMl24/24).toFixed(2)}/h)</div></div>
            <div class="fact-box tint-muted"><div class="text-xs text-muted">🧈 ${isAr ? `دهون وريدية (${lipPct}%)` : `IV Lipids (${lipPct}%)`}</div><div class="font-extrabold num">${lipKcalKgD.toFixed(1)} kcal/kg/d</div><div class="text-xs text-primary fw-bold num">${lipMl24.toFixed(1)} mL/d (${(lipMl24/24).toFixed(2)}/h)</div></div>
          </div>
          ${totalTpnVol > 0 ? `<div class="box-soft tint-warning text-xs">ℹ️ ${isAr ? `إجمالي حجم الأحماض الأمينية والدهون = <strong class="num">${totalTpnVol.toFixed(1)} mL/day</strong> — تذكّر خصمه من خانة "سوائل أخرى" في تبويب السوائل والإلكتروليت لعدم تجاوز TDF.` : `Total AA + Lipids volume = <strong class="num">${totalTpnVol.toFixed(1)} mL/day</strong> — remember to enter it in "Other IV" in Fluids to stay within TDF.`}</div>` : ''}
        </div>
      `;
    }

    function renderTpnSub() {
      const tp = state.ext.tpn;
      const isAr = state.lang === 'ar';
      return `
        <div class="calc-grid">
          <div class="card stack-sm">
            <h2 class="text-sm sm:text-base font-extrabold">🥛 ${isAr ? 'حاسبة السعرات والبروتين والدهون (TPN)' : 'Calories, Protein & Lipids (TPN)'}</h2>
            <p class="text-xs text-muted">${isAr ? 'بتقرأ كمية الرضعات والجلوكوز الفعلي تلقائياً من تبويب السوائل والإلكتروليت.' : 'Automatically pulls Enteral Milk &amp; IV Dextrose from the Fluids &amp; Electrolytes tab.'}</p>
            <div class="space-y-3 text-xs">
              <div class="space-y-1.5">
                <strong class="block">${isAr ? 'سعرات الحليب (kcal/mL):' : 'Milk Energy Density (kcal/mL):'}</strong>
                <div class="fl-row">
                  ${[['0.67', '20 kcal/oz (0.67)'], ['0.80', '24 kcal/oz (0.80)'], ['0.90', '27 kcal/oz (0.90)']].map(([v, l]) => `<button type="button" data-tpn-milk="${v}" class="btn-chip num ${Math.abs(parseNum(tp.milkCustom)-Number(v))<0.01 ? 'active' : ''}">${l}</button>`).join('')}
                  <input id="tpn-milk" type="text" inputmode="decimal" dir="ltr" value="${escapeHtml(tp.milkCustom)}" class="fl-inp num" style="width:74px" />
                </div>
              </div>
              <div class="fl-row-between"><label for="tpn-aa" class="font-bold">${isAr ? 'الأحماض الأمينية (g/kg/day):' : 'Amino Acids (g/kg/day):'}</label>
                <div class="fl-row ltr"><input id="tpn-aa" type="text" inputmode="decimal" dir="ltr" value="${escapeHtml(tp.aaGkg)}" class="fl-inp num" style="width:74px" />
                  <select id="tpn-aa-pct" class="fl-sel"><option value="10" ${tp.aaPct==='10'?'selected':''}>10%</option><option value="6" ${tp.aaPct==='6'?'selected':''}>6%</option><option value="8.5" ${tp.aaPct==='8.5'?'selected':''}>8.5%</option></select></div></div>
              <div class="fl-row-between"><label for="tpn-lip" class="font-bold">${isAr ? 'الدهون الوريدية (g/kg/day):' : 'IV Lipids (g/kg/day):'}</label>
                <div class="fl-row ltr"><input id="tpn-lip" type="text" inputmode="decimal" dir="ltr" value="${escapeHtml(tp.lipGkg)}" class="fl-inp num" style="width:74px" />
                  <select id="tpn-lip-pct" class="fl-sel"><option value="20" ${tp.lipPct==='20'?'selected':''}>20% (SMOF/Intralipid)</option><option value="10" ${tp.lipPct==='10'?'selected':''}>10%</option></select></div></div>
              <div class="box-soft tint-muted text-xs">${isAr ? 'معاملات السعرات القياسية: جلوكوز وريدي = 3.4 kcal/g • أحماض أمينية = 4 kcal/g • دهون 20% = 2 kcal/mL (10 kcal/g). مرجع DRAFT — يحتاج اعتماد الصيدلية.' : 'Standard factors: IV dextrose = 3.4 kcal/g • AA = 4 kcal/g • 20% lipids = 2 kcal/mL (10 kcal/g). DRAFT reference.'}</div>
            </div>
          </div>
          <div id="tpn-out" class="stack-lg sticky-col">${renderTpnOut()}</div>
        </div>
      `;
    }

    // ---------- 3) URINE OUTPUT (UOP) & FLUID BALANCE ----------
    function renderUopOut() {
      const isAr = state.lang === 'ar';
      const u = state.ext.uop;
      const c = computeFluids();
      const wt = c.wt;
      const urine = Math.max(0, parseNum(u.urineMl) || 0);
      const hrs = Math.max(0.1, parseNum(u.hours) || 8);
      const uopRate = c.wtValid ? urine / (wt * hrs) : NaN;
      const urine24 = urine * (24 / hrs);
      const stool24 = Math.max(0, parseNum(u.stoolMl) || 0);
      const otherOut24 = Math.max(0, parseNum(u.otherOutMl) || 0);
      const totalOut24 = urine24 + stool24 + otherOut24;
      const totalIn24 = c.goalValid ? (c.feedsMlDay + c.infMlDay + c.otherMlDay + (c.ivPositive ? c.ivRemMlDay : 0)) : NaN;
      const balance = Number.isFinite(totalIn24) ? totalIn24 - totalOut24 : NaN;
      const status = !Number.isFinite(uopRate) ? '' : uopRate < 1 ? 'oligo' : uopRate > 4 ? 'poly' : 'ok';

      return `
        <div class="card stack-md">
          <div class="fl-grid-2">
            <div class="fact-box tint-primary">
              <div class="text-xs text-muted font-semibold">${isAr ? 'معدل إخراج البول (UOP)' : 'Urine Output Rate'}</div>
              <div class="text-3xl font-extrabold num ${status==='oligo'?'text-error':status==='poly'?'text-warning':'text-primary'}">${Number.isFinite(uopRate) ? uopRate.toFixed(2) : '—'} <span class="text-xs">mL/kg/h</span></div>
              <div class="text-xs font-bold mt-1 ${status==='oligo'?'text-error':status==='poly'?'text-warning':'text-success'}">
                ${status==='oligo' ? (isAr ? '⛔ قلة بول (<1 mL/kg/h) — راجع الكلى وتجنّب K⁺!' : '⛔ Oliguria (<1) — check renal status &amp; avoid K⁺!')
                  : status==='poly' ? (isAr ? '⚠️ زيادة بول (>4 mL/kg/h) — راقب الصوديوم والسوائل' : '⚠️ Polyuria (>4) — watch Na⁺ &amp; hydration')
                  : status==='ok' ? (isAr ? '✓ طبيعي (1–4 mL/kg/h)' : '✓ Normal (1–4 mL/kg/h)') : ''}
              </div>
            </div>
            <div class="fact-box tint-muted">
              <div class="text-xs text-muted font-semibold">${isAr ? 'توازن 24 ساعة (In − Out)' : '24h Net Balance (In − Out)'}</div>
              <div class="text-2xl font-extrabold num">${Number.isFinite(balance) ? (balance >= 0 ? '+' : '') + balance.toFixed(1) : '—'} <span class="text-xs">mL/d</span></div>
              <div class="text-xs text-muted num mt-1">In ${Number.isFinite(totalIn24)?totalIn24.toFixed(0):'—'} − Out ${totalOut24.toFixed(0)} mL</div>
            </div>
          </div>
          <div class="box-soft tint-muted text-xs">${isAr ? `البول المتوقع لـ 24 ساعة بنفس المعدل = <strong class="num">${urine24.toFixed(1)} mL/day</strong>. لا يشمل الفاقد غير المحسوس (insensible water loss).` : `Projected 24h urine = <strong class="num">${urine24.toFixed(1)} mL/day</strong>. Excludes insensible water loss.`}</div>
        </div>
      `;
    }

    function renderUopSub() {
      const u = state.ext.uop;
      const isAr = state.lang === 'ar';
      return `
        <div class="calc-grid">
          <div class="card stack-sm">
            <h2 class="text-sm sm:text-base font-extrabold">🧪 ${isAr ? 'إخراج البول وتوازن السوائل (UOP)' : 'Urine Output &amp; Fluid Balance'}</h2>
            <div class="space-y-2.5 text-xs">
              <div class="fl-row-between"><label for="uop-ml" class="font-bold">${isAr ? 'كمية البول (mL):' : 'Urine volume (mL):'}</label>
                <input id="uop-ml" type="text" inputmode="decimal" dir="ltr" value="${escapeHtml(u.urineMl)}" class="fl-inp num" /></div>
              <div class="fl-row-between"><label for="uop-hr" class="font-bold">${isAr ? 'خلال عدد ساعات:' : 'Over hours:'}</label>
                <div class="fl-row ltr"><input id="uop-hr" type="text" inputmode="decimal" dir="ltr" value="${escapeHtml(u.hours)}" class="fl-inp num" style="width:74px" />
                  ${[4, 6, 8, 12, 24].map(h => `<button type="button" data-uop-hr="${h}" class="btn-chip num ${Math.abs(parseNum(u.hours)-h)<0.01 ? 'active' : ''}">${h}h</button>`).join('')}</div></div>
              <div class="fl-row-between"><label for="uop-stool" class="font-bold">${isAr ? 'براز/مخرجات معدية (mL/d):' : 'Stool/NG output (mL/d):'}</label>
                <input id="uop-stool" type="text" inputmode="decimal" dir="ltr" value="${escapeHtml(u.stoolMl)}" class="fl-inp num" /></div>
              <div class="fl-row-between"><label for="uop-oth" class="font-bold">${isAr ? 'مخرجات أخرى/درنقة (mL/d):' : 'Other losses/drains (mL/d):'}</label>
                <input id="uop-oth" type="text" inputmode="decimal" dir="ltr" value="${escapeHtml(u.otherOutMl)}" class="fl-inp num" /></div>
            </div>
          </div>
          <div id="uop-out" class="stack-lg sticky-col">${renderUopOut()}</div>
        </div>
      `;
    }

    // ---------- 4) EMERGENCY / RESUSCITATION CARD ----------
    function renderResusSub() {
      const isAr = state.lang === 'ar';
      const wt = getWeightKg();
      const wtG = Number.isFinite(wt) && wt > 0 ? Math.round(wt * 1000) : NaN;
      const valid = Number.isFinite(wt) && wt > 0;
      const ettSize = !valid ? '—' : wtG < 1000 ? '2.5 mm' : wtG <= 2000 ? '3.0 mm' : '3.5 mm';
      const ettDepth = !valid ? '—' : `${(wt + 6).toFixed(1)} cm`;
      const epiIv = valid ? (wt * 0.2).toFixed(2) : '—'; // 0.02 mg/kg of 0.1 mg/mL (1:10,000)
      const epiIvRange = valid ? `${(wt * 0.1).toFixed(2)}–${(wt * 0.3).toFixed(2)} mL` : '—';
      const epiEtt = valid ? (wt * 1.0).toFixed(2) : '—'; // 0.1 mg/kg of 0.1 mg/mL
      const nsBolus = valid ? `${(wt * 10).toFixed(1)} mL` : '—';
      const d10Bolus = valid ? `${(wt * 2).toFixed(1)} mL` : '—';
      const caBolus = valid ? `${(wt * 1).toFixed(1)}–${(wt * 2).toFixed(1)} mL` : '—';
      const items = [
        { title: isAr ? 'مقاس الأنبوبة الحنجرية (ETT)' : 'ETT Size (ID)', val: ettSize, sub: isAr ? 'العمق التقديري (الشفة): ' + ettDepth + ' (Wt + 6 — تأكد بالسماعة وETCO₂)' : 'Lip-to-tip depth: ' + ettDepth + ' (Wt + 6 — confirm clinically)' },
        { title: 'Adrenaline 1:10,000 (0.1 mg/mL) — IV/UVC', val: `${epiIv} mL`, sub: `NRP 0.02 mg/kg (range ${epiIvRange}, 0.01–0.03 mg/kg) — ⚠️ NOT 1:1,000! Dilute 1 mL 1:1,000 + 9 mL NS first` },
        { title: 'Adrenaline 1:10,000 (0.1 mg/mL) — ETT', val: `${epiEtt} mL`, sub: isAr ? '0.1 mg/kg (1 mL/kg) عبر ETT (نطاق 0.5–1 mL/kg)' : '0.1 mg/kg (1 mL/kg) ETT (range 0.5–1 mL/kg)' },
        { title: isAr ? 'محلول ملحي (NS Bolus)' : 'NS Volume Bolus (0.9%)', val: nsBolus, sub: isAr ? '10 mL/kg خلال 5–10 دقائق (حتى 20 عند الصدمة)' : '10 mL/kg over 5–10 min (repeat if needed)' },
        { title: isAr ? 'جلوكوز 10% لهبوط السكر (D10W Bolus)' : 'D10W Hypoglycemia Bolus', val: d10Bolus, sub: isAr ? '2 mL/kg (200 mg/kg) وريدياً ببطء' : '2 mL/kg (200 mg/kg) IV slowly' },
        { title: 'Calcium Gluconate 10% (urgent)', val: caBolus, sub: isAr ? '1–2 mL/kg مخفف ببطء مع مراقبة ECG — لا يُخلط مع بيكربونات' : '1–2 mL/kg diluted slowly with ECG monitoring; avoid bicarbonate' }
      ];
      return `
        <div class="card stack-md">
          <div class="fl-row-between">
            <div>
              <h2 class="text-base font-extrabold">🚨 ${isAr ? 'كارت الإنعاش والطوارئ حسب الوزن' : 'Weight-Based Emergency / Resus Card'}</h2>
              <p class="text-xs text-muted">${isAr ? `محسوب لوزن: ${valid ? wtG.toLocaleString('en-US') + ' g (' + wt.toFixed(wt<1?3:2) + ' kg)' : '—'}` : `Calculated for: ${valid ? wtG.toLocaleString('en-US') + ' g (' + wt.toFixed(wt<1?3:2) + ' kg)' : '—'}`}</p>
            </div>
            <button type="button" id="btn-print-resus" class="btn btn-sm no-print">${t('printBtn')}</button>
          </div>
          <div class="box-soft tint-warning text-xs">⚠️ <strong>DRAFT — ${isAr ? 'مرجع NRP قياسي (ليس من ملف v7)' : 'NRP standard reference (separate from v7)'}:</strong> ${isAr ? 'تأكد من التركيز 1:10,000 قبل سحب أي أدرينالين للإنعاش، واعتمد القيم محلياً من وحدتك.' : 'Verify 1:10,000 dilution before any resus epinephrine dose and confirm against local unit protocol.'}</div>
          <div class="grid-3">
            ${items.map(it => `
              <div class="fact-box tint-muted space-y-1">
                <div class="text-xs font-bold text-muted">${it.title}</div>
                <div class="text-xl font-extrabold text-primary num">${it.val}</div>
                <div class="text-[0.72rem] text-muted leading-snug">${it.sub}</div>
              </div>
            `).join('')}
          </div>
        </div>
      `;
    }

    // ---------- 5) 5x3 cm PRINTABLE SYRINGE LABEL MODAL ----------
    function renderLabelModal() {
      if (!state.ext.labelModalOpen) return '';
      const drug = getDrug();
      const stock = getStock(drug);
      const wt = getWeightKg();
      const dose = parseNum(state.doses[drug.id]);
      const res = calculate(drug, stock, wt, dose);
      const av = state.altVolOpen ? getActiveAltVolume(drug, res, wt) : null;
      const useAlt = av && av.valid && !av.equals24 && !av.impossible;
      const finVol = useAlt ? formatRate(av.targetV) : '24';
      const finRate = useAlt ? formatRate(av.rate) : '1';
      const finDil = useAlt ? formatVol(av.dil) : (res.exceeds24 ? '—' : formatVol(res.diluentVol));
      const finConc = useAlt ? `${formatConcNum(av.conc)} ${av.concCheck.info.unit}` : `${formatConcNum(res.finalConc)} ${drug.stdConc.unit}`;
      const isAr = state.lang === 'ar';
      const unitStamp = state.unitCfg.unitName ? ` • ${escapeHtml(state.unitCfg.unitName)}` : '';
      return `
        <div id="label-modal-backdrop" class="no-print" style="position:fixed;inset:0;z-index:60;background:rgba(0,0,0,0.52);display:flex;align-items:center;justify-content:center;padding:16px">
          <div class="card stack-md" style="max-width:440px;width:100%;max-height:92vh;overflow-y:auto">
            <div class="fl-row-between">
              <h3 class="text-sm font-extrabold">🏷 ${isAr ? 'ملصق السرنجة (5×3 سم للطباعة/لقطة شاشة)' : 'Syringe Label (5×3 cm print / screenshot)'}</h3>
              <button type="button" id="btn-close-label" class="btn btn-sm">✕</button>
            </div>
            <div id="printable-label-card" style="background:#ffffff;color:#111827;border:2px solid #0e7c86;border-radius:10px;padding:12px 14px;font-family:system-ui,sans-serif;direction:ltr;text-align:left">
              <div style="display:flex;justify-content:space-between;align-items:baseline;border-bottom:1.5px solid #0e7c86;padding-bottom:4px;margin-bottom:6px">
                <strong style="font-size:15px;letter-spacing:0.02em">${drug.name}</strong>
                <span style="font-size:11px;font-weight:700;color:#0e7c86">Wt: ${Math.round(wt*1000)} g (${wt.toFixed(wt<1?3:2)} kg)</span>
              </div>
              <div style="font-size:12px;line-height:1.5">
                <div><strong>Dose:</strong> ${escapeHtml(state.doses[drug.id])} ${drug.unit} | <strong>Rate:</strong> <span style="font-size:13px;font-weight:800">${finRate} mL/h</span></div>
                <div><strong>Prep:</strong> Drug ${formatVol(res.drugVol)} mL + Dil to ${finVol} mL (${finDil} mL)</div>
                <div><strong>Conc:</strong> ${finConc} | <strong>Stock:</strong> ${stock.label}</div>
                <div style="display:flex;justify-content:space-between;margin-top:6px;padding-top:4px;border-top:1px dashed #94a3b8;font-size:10.5px;color:#475569">
                  <span>Prep/Date: ___________</span>
                  <span>Sign 1 / 2: ____ / ____</span>
                </div>
                <div style="font-size:9.5px;color:#b91c1c;margin-top:3px;font-weight:700">DRAFT — verify independently${unitStamp}</div>
              </div>
            </div>
            <div class="fl-row">
              <button type="button" id="btn-print-label" class="btn btn-primary btn-sm" style="flex:1">${isAr ? 'طباعة الملصق' : 'Print Label'}</button>
              <button type="button" id="btn-copy-from-modal" class="btn btn-sm">${t('copyBtn')}</button>
            </div>
          </div>
        </div>
      `;
    }

    // ---------- 6) Y-SITE & CENTRAL/PERIPHERAL QUICK TABLE ----------
    function renderYsiteBox() {
      const isAr = state.lang === 'ar';
      return `
        <div class="card stack-md">
          <div>
            <h2 class="text-base font-extrabold">🔗 ${isAr ? 'دليل سريع: الخط المركزي/الطرفي وتوافق Y-site' : 'Quick Guide: Central vs Peripheral &amp; Y-site'}</h2>
            <p class="text-xs text-muted">${isAr ? 'ملخص محافظ سريع (DRAFT) — راجع مرجع Trissel’s / Lexicomp أو الصيدلي الإكلينيكي لأي خليط غير مذكور.' : 'Conservative quick summary (DRAFT) — consult Trissel’s / Lexicomp or unit pharmacist for full pairs.'}</p>
          </div>
          <div style="overflow-x:auto">
            <table style="width:100%;border-collapse:collapse;min-width:520px;font-size:12.5px">
              <thead>
                <tr style="border-bottom:2px solid var(--border);color:var(--muted-foreground)">
                  <th style="text-align:start;padding:8px 6px">${isAr ? 'الدواء' : 'Drug'}</th>
                  <th style="text-align:start;padding:8px 6px">${isAr ? 'الخط المفضّل' : 'Preferred Line'}</th>
                  <th style="text-align:start;padding:8px 6px">${isAr ? 'تجنّب / عدم توافق' : 'Avoid / Incompatible'}</th>
                </tr>
              </thead>
              <tbody>
                ${YSITE_INFO.map(row => `
                  <tr style="border-bottom:1px solid var(--card-border)">
                    <td style="padding:8px 6px;font-weight:800" class="ltr">${row.id.toUpperCase()}</td>
                    <td style="padding:8px 6px">${isAr ? row.lineAr : row.lineEn}</td>
                    <td style="padding:8px 6px;color:var(--error);font-weight:600">${isAr ? row.avoidAr : row.avoidEn}</td>
                  </tr>
                `).join('')}
                <tr>
                  <td style="padding:8px 6px;font-weight:800">Ca²⁺ (Gluconate)</td>
                  <td style="padding:8px 6px">${isAr ? 'تمديد جيد ومراقبة ECG عند البولص' : 'Dilute well; ECG watch for bolus'}</td>
                  <td style="padding:8px 6px;color:var(--error);font-weight:600">${isAr ? 'البيكربونات والفوسفات (ترسيب فوري!)' : 'Bicarbonate &amp; Phosphate (precipitation!)'}</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      `;
    }

    // ---------- 7) SAVED LOCAL BEDS (OFFLINE, NO PATIENT NAMES) ----------
    function renderBedsTab() {
      const isAr = state.lang === 'ar';
      const wt = getWeightKg();
      return `
        <div class="space-y-4 fade-in">
          <div class="card stack-sm">
            <h2 class="text-base font-extrabold">🛏 ${isAr ? 'الحضانات المحفوظة محلياً (أوفلاين)' : 'Saved Local Beds (Offline)'}</h2>
            <p class="text-xs text-muted">${isAr ? 'تُحفظ على هذا الجهاز فقط بدون أسماء مرضى (مثل: Bed 1، حاضنة 3) لعدم إعادة إدخال الأوزان والسوائل كل مرور.' : 'Stored locally on this device ONLY — no patient names (use Bed 1, Incubator 3, etc.).'}</p>
            <div class="fl-row">
              <input id="bed-label-inp" type="text" maxlength="24" placeholder="${isAr ? 'رقم الحضانة (مثلاً: Bed 1)' : 'Bed label (e.g. Bed 1)'}" value="${escapeHtml(state.ext.bedLabelInput)}" class="input input-search" />
              <button type="button" id="btn-save-bed" class="btn btn-primary btn-sm">${isAr ? `حفظ الحالة الحالية (${Number.isFinite(wt)&&wt>0?Math.round(wt*1000)+' g':'—'})` : `Save Current (${Number.isFinite(wt)&&wt>0?Math.round(wt*1000)+' g':'—'})`}</button>
            </div>
          </div>

          <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3" style="display:grid;gap:12px">
            ${state.beds.length === 0 ? `<div class="box-soft tint-muted text-xs" style="grid-column:1/-1;text-align:center;padding:24px">${isAr ? 'لا توجد حضانات محفوظة بعد.' : 'No saved beds yet.'}</div>` : state.beds.map(b => `
              <div class="card stack-sm">
                <div class="fl-row-between">
                  <strong class="text-sm">🛏 ${escapeHtml(b.label)}</strong>
                  <span class="badge tint-primary text-primary num">${Math.round(b.wtKg*1000)} g</span>
                </div>
                <div class="text-xs text-muted">
                  ${isAr ? 'السوائل:' : 'Fluids:'} <strong class="num">${b.fluids.goalMlKgDay} mL/kg/d</strong> •
                  ${isAr ? 'تسريبات:' : 'Inf:'} <strong class="num">${Object.values(b.fluids.activeInfusions||{}).filter(Boolean).length}</strong> •
                  <span class="num">${b.savedAt}</span>
                </div>
                <div class="fl-row">
                  <button type="button" data-load-bed="${b.id}" class="btn btn-primary btn-sm" style="flex:1">${isAr ? 'فتح الحالة' : 'Load Bed'}</button>
                  <button type="button" data-del-bed="${b.id}" class="btn btn-sm" style="color:var(--error)">${isAr ? 'حذف' : 'Delete'}</button>
                </div>
              </div>
            `).join('')}
          </div>
        </div>
      `;
    }

    // ---------- 8) UNIT PHARMACIST SETUP (CONFIRM ASSUMED & PENDING) ----------
    function renderUnitSetupSub() {
      const isAr = state.lang === 'ar';
      const cfg = state.unitCfg;
      const assumedDrugs = DRUGS.filter(d => d._origStockStatus === 'assumed');
      const pendingDrugs = DRUGS.filter(d => d._origPending);
      return `
        <div class="card stack-md">
          <div>
            <h2 class="text-base font-extrabold">🏥 ${isAr ? 'إعدادات اعتماد تركيزات الوحدة' : 'Unit Stock &amp; Protocol Setup'}</h2>
            <p class="text-xs text-muted">${isAr ? 'أكّد التركيزات الفعلية في ثلاجة وحدتك فتتحوّل تلقائياً إلى "✓ مؤكد" في كل التطبيق وتظهر على ملصق السرنجة (تُحفظ محلياً).' : 'Confirm actual stock strengths in your unit to flip Assumed → Confirmed across the whole app (saved locally).'}</p>
          </div>
          <div class="fl-grid-2">
            <div class="space-y-1 text-xs">
              <label for="cfg-unit-name" class="font-bold">${isAr ? 'اسم الوحدة / المستشفى (يظهر على الملصق):' : 'Unit / Hospital name (on label):'}</label>
              <input id="cfg-unit-name" type="text" value="${escapeHtml(cfg.unitName || '')}" placeholder="${isAr ? 'مثال: NICU — مستشفى ...' : 'e.g. City Hospital NICU'}" class="input input-search" style="width:100%" />
            </div>
            <div class="space-y-1 text-xs">
              <label for="cfg-approved-by" class="font-bold">${isAr ? 'اعتماد الصيدلي / التاريخ:' : 'Approved by / Date:'}</label>
              <input id="cfg-approved-by" type="text" value="${escapeHtml(cfg.approvedBy || '')}" placeholder="${isAr ? 'مثال: ص. أحمد — 2026-12-30' : 'e.g. Pharm. A — 2026-12-30'}" class="input input-search" style="width:100%" />
            </div>
          </div>
          <div class="space-y-2">
            <strong class="text-xs block">${isAr ? 'تأكيد الأدوية الـ 5 الـ Assumed:' : 'Confirm the 5 Assumed drugs:'}</strong>
            <div class="fl-grid-2">
              ${assumedDrugs.map(d => `
                <label class="flex items-center gap-2 p-2.5 rounded-xl border border-[var(--card-border)] tint-muted cursor-pointer text-xs" style="display:flex;align-items:center;gap:8px;padding:10px;border-radius:12px;border:1px solid var(--card-border);cursor:pointer">
                  <input type="checkbox" data-cfg-confirm="${d.id}" ${cfg.confirmedDrugs[d.id] ? 'checked' : ''} style="width:18px;height:18px;accent-color:var(--success)" />
                  <span><strong class="ltr">${d.name}</strong> — <span class="text-muted ltr">${d.stocks[0].label}</span></span>
                </label>
              `).join('')}
            </div>
          </div>
          <div class="space-y-2">
            <strong class="text-xs block">${isAr ? 'حسم القرارات المعلقة (Pending):' : 'Resolve Pending Decisions:'}</strong>
            <div class="fl-grid-2">
              ${pendingDrugs.map(d => `
                <label class="flex items-center gap-2 p-2.5 rounded-xl border border-[var(--card-border)] tint-muted cursor-pointer text-xs" style="display:flex;align-items:center;gap:8px;padding:10px;border-radius:12px;border:1px solid var(--card-border);cursor:pointer">
                  <input type="checkbox" data-cfg-pending="${d.id}" ${cfg.resolvedPending[d.id] ? 'checked' : ''} style="width:18px;height:18px;accent-color:var(--primary)" />
                  <span><strong class="ltr">${d.name}</strong> — ${isAr ? 'تم اعتماد البروتوكول محلياً' : 'Locally resolved &amp; approved'}</span>
                </label>
              `).join('')}
            </div>
          </div>
          <div class="fl-row">
            <button type="button" id="btn-cfg-reset" class="btn btn-sm" style="color:var(--error)">${isAr ? 'إعادة ضبط الإعدادات للافتراضي' : 'Reset Unit Defaults'}</button>
          </div>
        </div>
      `;
    }

    function bindExtEvents() {
      // Sub-tab switchers
      document.querySelectorAll('[data-flsub]').forEach(b => b.addEventListener('click', () => { state.ext.fluidsSub = b.dataset.flsub; render(); }));
      document.querySelectorAll('[data-shsub]').forEach(b => b.addEventListener('click', () => { state.ext.sheetSub = b.dataset.shsub; render(); }));
      document.querySelectorAll('[data-rfsub]').forEach(b => b.addEventListener('click', () => { state.ext.refSub = b.dataset.rfsub; render(); }));

      // Label modal open/close/print
      const openLbl = document.getElementById('btn-open-label');
      if (openLbl) openLbl.addEventListener('click', () => { state.ext.labelModalOpen = true; render(); });
      const closeLbl = document.getElementById('btn-close-label');
      if (closeLbl) closeLbl.addEventListener('click', () => { state.ext.labelModalOpen = false; render(); });
      const bkd = document.getElementById('label-modal-backdrop');
      if (bkd) bkd.addEventListener('click', (e) => { if (e.target === bkd) { state.ext.labelModalOpen = false; render(); } });
      const prLbl = document.getElementById('btn-print-label');
      if (prLbl) prLbl.addEventListener('click', () => {
        const card = document.getElementById('printable-label-card');
        if (!card) return;
        const w = window.open('', '_blank', 'width=480,height=320');
        if (w) {
          w.document.write(`<html><head><title>Syringe Label 5x3 cm</title><style>@page{size:5cm 3cm;margin:0;}body{margin:4px;}</style></head><body>${card.outerHTML}</body></html>`);
          w.document.close(); w.focus(); w.print();
        } else { window.print(); }
      });
      const cpMod = document.getElementById('btn-copy-from-modal');
      if (cpMod) cpMod.addEventListener('click', copySyringeLabel);

      // Resus print
      const prRes = document.getElementById('btn-print-resus');
      if (prRes) prRes.addEventListener('click', () => window.print());

      // Dex Mix live inputs
      const wireDex = (id, key) => {
        const el = document.getElementById(id);
        if (el) el.addEventListener('input', (e) => {
          state.ext.dexMix[key] = e.target.value;
          const out = document.getElementById('dex-mix-out');
          if (out) { out.innerHTML = renderDexMixOut(); bindDexOutBtns(); }
        });
      };
      function bindDexOutBtns() {
        const appBtn = document.getElementById('btn-apply-dex-to-fluids');
        if (appBtn) appBtn.addEventListener('click', () => {
          state.fluids.dexPct = String(state.ext.dexMix.targetPct);
          state.ext.fluidsSub = 'main';
          render();
          showToast(state.lang === 'ar' ? 'تم تطبيق تركيز الجلوكوز في السوائل!' : 'Applied to Fluids tab!');
        });
        const cpBtn = document.getElementById('btn-copy-dex');
        if (cpBtn) cpBtn.addEventListener('click', () => {
          const r = computeDexMix();
          if (!r.valid) return;
          const txt = `Dextrose Mixing: ${r.vHigh.toFixed(1)} mL D${r.H}W + ${r.vLow.toFixed(1)} mL ${r.L===0?'Sterile Water':'D'+r.L+'W'} = ${r.V.toFixed(1)} mL of D${r.T}W`;
          if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(txt).then(() => showToast(state.lang==='ar'?'تم نسخ الوصفة!':'Recipe copied!'));
        });
      }
      wireDex('dm-low', 'lowPct'); wireDex('dm-high', 'highPct'); wireDex('dm-target', 'targetPct'); wireDex('dm-vol', 'totalVol');
      document.querySelectorAll('[data-dm-low]').forEach(b => b.addEventListener('click', () => { state.ext.dexMix.lowPct = b.dataset.dmLow; render(); }));
      document.querySelectorAll('[data-dm-high]').forEach(b => b.addEventListener('click', () => { state.ext.dexMix.highPct = b.dataset.dmHigh; render(); }));
      document.querySelectorAll('[data-dm-target]').forEach(b => b.addEventListener('click', () => { state.ext.dexMix.targetPct = b.dataset.dmTarget; render(); }));
      document.querySelectorAll('[data-dm-vol]').forEach(b => b.addEventListener('click', () => { state.ext.dexMix.totalVol = b.dataset.dmVol; render(); }));
      bindDexOutBtns();

      // TPN live inputs
      const wireTpn = (id, key) => {
        const el = document.getElementById(id);
        if (el) el.addEventListener('input', (e) => { state.ext.tpn[key] = e.target.value; const out = document.getElementById('tpn-out'); if (out) out.innerHTML = renderTpnOut(); });
      };
      wireTpn('tpn-milk', 'milkCustom'); wireTpn('tpn-aa', 'aaGkg'); wireTpn('tpn-lip', 'lipGkg');
      const aaSel = document.getElementById('tpn-aa-pct'); if (aaSel) aaSel.addEventListener('change', (e) => { state.ext.tpn.aaPct = e.target.value; const o = document.getElementById('tpn-out'); if (o) o.innerHTML = renderTpnOut(); });
      const liSel = document.getElementById('tpn-lip-pct'); if (liSel) liSel.addEventListener('change', (e) => { state.ext.tpn.lipPct = e.target.value; const o = document.getElementById('tpn-out'); if (o) o.innerHTML = renderTpnOut(); });
      document.querySelectorAll('[data-tpn-milk]').forEach(b => b.addEventListener('click', () => { state.ext.tpn.milkCustom = b.dataset.tpnMilk; render(); }));

      // UOP live inputs
      const wireUop = (id, key) => {
        const el = document.getElementById(id);
        if (el) el.addEventListener('input', (e) => { state.ext.uop[key] = e.target.value; const out = document.getElementById('uop-out'); if (out) out.innerHTML = renderUopOut(); });
      };
      wireUop('uop-ml', 'urineMl'); wireUop('uop-hr', 'hours'); wireUop('uop-stool', 'stoolMl'); wireUop('uop-oth', 'otherOutMl');
      document.querySelectorAll('[data-uop-hr]').forEach(b => b.addEventListener('click', () => { state.ext.uop.hours = b.dataset.uopHr; render(); }));

      // Saved Beds
      const bedInp = document.getElementById('bed-label-inp');
      if (bedInp) bedInp.addEventListener('input', (e) => { state.ext.bedLabelInput = e.target.value; });
      const saveBed = document.getElementById('btn-save-bed');
      if (saveBed) saveBed.addEventListener('click', () => {
        const wtKg = getWeightKg();
        if (!Number.isFinite(wtKg) || wtKg <= 0) { showToast(t('weightInvalid')); return; }
        const lbl = (state.ext.bedLabelInput || '').trim() || `Bed ${state.beds.length + 1}`;
        const entry = {
          id: 'b_' + Date.now(),
          label: lbl,
          wtKg,
          weightUnit: state.weightUnit,
          weight: state.weight,
          pma: state.pma,
          doses: JSON.parse(JSON.stringify(state.doses)),
          stockIds: JSON.parse(JSON.stringify(state.stockIds)),
          fluids: JSON.parse(JSON.stringify(state.fluids)),
          tpn: JSON.parse(JSON.stringify(state.ext.tpn)),
          uop: JSON.parse(JSON.stringify(state.ext.uop)),
          savedAt: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        };
        state.beds.unshift(entry);
        state.ext.bedLabelInput = '';
        saveBedsStorage();
        render();
        showToast(state.lang === 'ar' ? `تم حفظ ${lbl}!` : `Saved ${lbl}!`);
      });
      document.querySelectorAll('[data-load-bed]').forEach(b => b.addEventListener('click', () => {
        const found = state.beds.find(x => x.id === b.dataset.loadBed);
        if (!found) return;
        state.weightUnit = found.weightUnit || 'g';
        state.weight = found.weight;
        state.pma = found.pma || '';
        state.doses = JSON.parse(JSON.stringify(found.doses || state.doses));
        state.stockIds = JSON.parse(JSON.stringify(found.stockIds || state.stockIds));
        state.fluids = JSON.parse(JSON.stringify(found.fluids || state.fluids));
        if (found.tpn) state.ext.tpn = JSON.parse(JSON.stringify(found.tpn));
        if (found.uop) state.ext.uop = JSON.parse(JSON.stringify(found.uop));
        resetChecks();
        state.tab = 'fluids';
        state.ext.fluidsSub = 'main';
        render();
        showToast(state.lang === 'ar' ? `تم فتح ${found.label}!` : `Loaded ${found.label}!`);
      }));
      document.querySelectorAll('[data-del-bed]').forEach(b => b.addEventListener('click', () => {
        state.beds = state.beds.filter(x => x.id !== b.dataset.delBed);
        saveBedsStorage();
        render();
      }));

      // Unit setup
      const un = document.getElementById('cfg-unit-name'); if (un) un.addEventListener('input', (e) => { state.unitCfg.unitName = e.target.value; saveUnitCfg(); });
      const ab = document.getElementById('cfg-approved-by'); if (ab) ab.addEventListener('input', (e) => { state.unitCfg.approvedBy = e.target.value; saveUnitCfg(); });
      document.querySelectorAll('[data-cfg-confirm]').forEach(cb => cb.addEventListener('change', () => {
        state.unitCfg.confirmedDrugs[cb.dataset.cfgConfirm] = cb.checked;
        saveUnitCfg();
        render();
      }));
      document.querySelectorAll('[data-cfg-pending]').forEach(cb => cb.addEventListener('change', () => {
        state.unitCfg.resolvedPending[cb.dataset.cfgPending] = cb.checked;
        saveUnitCfg();
        render();
      }));
      const rst = document.getElementById('btn-cfg-reset');
      if (rst) rst.addEventListener('click', () => {
        state.unitCfg = { unitName: '', approvedBy: '', confirmedDrugs: {}, resolvedPending: {} };
        saveUnitCfg();
        render();
      });
    }

    function bindOutputEvents() {
      document.querySelectorAll('[data-check]').forEach(cb => {
        cb.addEventListener('change', () => {
          state.checks[Number(cb.dataset.check)] = cb.checked;
          updateCalcLive();
        });
      });
      const switchProstin = document.getElementById('btn-switch-prostin');
      if (switchProstin) switchProstin.addEventListener('click', () => {
        state.stockIds['prostin'] = 'pro_50';
        resetChecks();
        render();
      });
      const olb = document.getElementById('btn-open-label');
      if (olb) olb.addEventListener('click', () => { state.ext.labelModalOpen = true; render(); });
      const copyBtn = document.getElementById('btn-copy-label');
      if (copyBtn) copyBtn.addEventListener('click', copySyringeLabel);
      const toggleAltBtn = document.getElementById('btn-toggle-alt-vol');
      if (toggleAltBtn) toggleAltBtn.addEventListener('click', () => { state.altVolOpen = !state.altVolOpen; resetChecks(); updateCalcLive(); });
      document.querySelectorAll('[data-alt-mode]').forEach(btn => btn.addEventListener('click', () => { state.altMode = btn.dataset.altMode; resetChecks(); updateCalcLive(); }));
      const altInp = document.getElementById('input-alt-vol');
      if (altInp) altInp.addEventListener('input', (e) => {
        state.altMode = 'custom'; state.altVol = e.target.value; resetChecks();
        const drug = getDrug(), stock = getStock(drug), wt = getWeightKg();
        const r = calculate(drug, stock, wt, parseNum(state.doses[drug.id]));
        const box = document.getElementById('alt-vol-results');
        if (box) box.innerHTML = renderAltVolResultsHtml(drug, r, wt);
        document.querySelectorAll('[data-alt-mode]').forEach(btn => btn.classList.remove('active'));
      });
      const printBtn = document.getElementById('btn-print');
      if (printBtn) printBtn.addEventListener('click', () => window.print());
      document.querySelectorAll('#calc-output details[data-detail]').forEach(el => {
        el.addEventListener('toggle', () => {
          state.uiDetails = state.uiDetails || {};
          state.uiDetails[el.dataset.detail] = el.open;
        });
      });
    }

    function bindReverseOutputEvents() {
      const btn = document.getElementById('btn-rev-to-fwd');
      if (btn) btn.addEventListener('click', () => {
        const drug = getDrug();
        const wt = getWeightKg();
        const r = computeReverseDose(drug, wt);
        if (!r.valid || r.dose <= 0) return;
        state.doses[drug.id] = Number(formatRevDose(r.dose, drug.unitType));
        state.calcMode = 'forward';
        resetChecks();
        render();
        showToast(state.lang === 'ar'
          ? `تم تحويل الجرعة ${formatRevDose(r.dose, drug.unitType)} ${drug.unit} لتحضير 24 mL`
          : `Converted ${formatRevDose(r.dose, drug.unitType)} ${drug.unit} to 24 mL prep`);
      });
    }

    function updateReverseLive() {
      const drug = getDrug();
      const wt = getWeightKg();
      const gramsEl = document.getElementById('weight-grams');
      if (gramsEl) gramsEl.textContent = `(${formatWeightEquiv(wt)})`;
      const wtAlertEl = document.getElementById('weight-alert');
      if (wtAlertEl) wtAlertEl.innerHTML = wtAlertHtml(wt);
      const out = document.getElementById('reverse-output');
      if (out) {
        out.innerHTML = renderReverseOutputHtml(drug, wt);
        bindReverseOutputEvents();
      }
    }

    function updateCalcLive() {
      const drug = getDrug();
      const stock = getStock(drug);
      const wt = getWeightKg();
      const dose = parseNum(state.doses[drug.id]);

      const gramsEl = document.getElementById('weight-grams');
      if (gramsEl) gramsEl.textContent = `(${formatWeightEquiv(wt)})`;
      const wtAlertEl = document.getElementById('weight-alert');
      if (wtAlertEl) wtAlertEl.innerHTML = wtAlertHtml(wt);

      document.querySelectorAll('[data-wt]').forEach(btn => btn.classList.toggle('active', Math.abs(parseNum(state.weight) - Number(btn.dataset.wt)) < 0.001));
      document.querySelectorAll('[data-dose]').forEach(btn => btn.classList.toggle('active', Math.abs(dose - Number(btn.dataset.dose)) < 0.0001));

      const out = document.getElementById('calc-output');
      if (out) {
        out.innerHTML = renderCalcOutputHtml(drug, stock, wt, dose);
        bindOutputEvents();
      }
    }

    function updateSheetLive() {
      const wt = getWeightKg();
      const hdrWt = document.getElementById('sheet-header-wt');
      if (hdrWt) hdrWt.textContent = Number.isFinite(wt) && wt > 0 ? `${Math.round(wt * 1000).toLocaleString('en-US')} g (${wt.toFixed(wt < 1 ? 3 : 2)} kg)` : '—';
      const gramsEl = document.getElementById('weight-grams');
      if (gramsEl) gramsEl.textContent = `(${formatWeightEquiv(wt)})`;
      const wtAlertEl = document.getElementById('weight-alert');
      if (wtAlertEl) wtAlertEl.innerHTML = wtAlertHtml(wt);
      document.querySelectorAll('[data-wt]').forEach(btn => btn.classList.toggle('active', Math.abs(parseNum(state.weight) - Number(btn.dataset.wt)) < 0.001));
      DRUGS.forEach(d => {
        const st = getStock(d);
        const dose = parseNum(state.doses[d.id]);
        const r = calculate(d, st, wt, dose);
        document.querySelectorAll(`[data-sheet-draw="${d.id}"]`).forEach(el => {
          el.textContent = r.valid ? (r.exceeds24 ? `${formatVol(r.drugVol)} (${t('over24Short')})` : `${formatVol(r.drugVol)} mL`) : '—';
          el.classList.remove('text-error', 'text-warning', 'text-primary');
          el.classList.add(r.exceeds24 ? 'text-error' : r.tinyVol ? 'text-warning' : 'text-primary');
        });
        document.querySelectorAll(`[data-sheet-dil="${d.id}"]`).forEach(el => {
          el.textContent = r.valid && !r.exceeds24 ? `${formatVol(r.diluentVol)} mL` : '—';
        });
      });
    }

    function bindEvents() {
      document.querySelectorAll('[data-size-btn]').forEach(btn => btn.addEventListener('click', () => {
        state.size = btn.dataset.sizeBtn;
        try { localStorage.setItem('nicu_size', state.size); } catch {}
        render();
      }));
      const themeBtn = document.getElementById('btn-theme');
      if (themeBtn) themeBtn.addEventListener('click', () => {
        state.theme = state.theme === 'dark' ? 'light' : 'dark';
        document.documentElement.classList.toggle('dark', state.theme === 'dark');
        try { localStorage.setItem('nicu_theme', state.theme); } catch {}
        render();
      });
      const langBtn = document.getElementById('btn-lang');
      if (langBtn) langBtn.addEventListener('click', () => {
        state.lang = state.lang === 'ar' ? 'en' : 'ar';
        try { localStorage.setItem('nicu_lang', state.lang); } catch {}
        render();
      });
      document.querySelectorAll('[data-tab]').forEach(btn => btn.addEventListener('click', () => {
        state.tab = btn.dataset.tab;
        render();
      }));
      const wtInput = document.getElementById('input-weight');
      if (wtInput) wtInput.addEventListener('input', (e) => {
        state.weight = e.target.value;
        resetChecks();
        if (state.tab === 'calc') {
          if (state.calcMode === 'reverse') updateReverseLive();
          else updateCalcLive();
        } else if (state.tab === 'fluids') {
          if (state.ext.fluidsSub === 'main') updateFluidsLive();
          else if (state.ext.fluidsSub === 'tpn') { const o = document.getElementById('tpn-out'); if (o) o.innerHTML = renderTpnOut(); const ge = document.getElementById('weight-grams'); if (ge) ge.textContent = `(${formatWeightEquiv(getWeightKg())})`; const wa = document.getElementById('weight-alert'); if (wa) wa.innerHTML = wtAlertHtml(getWeightKg()); }
          else if (state.ext.fluidsSub === 'uop') { const o = document.getElementById('uop-out'); if (o) o.innerHTML = renderUopOut(); const ge = document.getElementById('weight-grams'); if (ge) ge.textContent = `(${formatWeightEquiv(getWeightKg())})`; const wa = document.getElementById('weight-alert'); if (wa) wa.innerHTML = wtAlertHtml(getWeightKg()); }
        } else if (state.tab === 'sheet') {
          if (state.ext.sheetSub === 'resus') { render('input-weight'); }
          else updateSheetLive();
        }
      });
      document.querySelectorAll('[data-wt-unit]').forEach(btn => btn.addEventListener('click', () => {
        const next = btn.dataset.wtUnit;
        if (next === state.weightUnit) return;
        const curKg = getWeightKg();
        state.weightUnit = next;
        if (Number.isFinite(curKg) && curKg > 0) {
          state.weight = next === 'g' ? Math.round(curKg * 1000) : Number(curKg.toFixed(3));
        }
        resetChecks();
        render();
      }));
      document.querySelectorAll('[data-wt]').forEach(btn => btn.addEventListener('click', () => {
        state.weight = Number(btn.dataset.wt);
        resetChecks();
        render();
      }));
      const pmaSel = document.getElementById('select-pma');
      if (pmaSel) pmaSel.addEventListener('change', (e) => {
        state.pma = e.target.value;
        resetChecks();
        if (state.tab === 'calc') {
          if (state.calcMode === 'reverse') updateReverseLive();
          else updateCalcLive();
        } else render();
      });
      document.querySelectorAll('[data-calc-mode]').forEach(btn => btn.addEventListener('click', () => {
        state.calcMode = btn.dataset.calcMode;
        if (state.calcMode === 'reverse') {
          state.reverse = state.reverse || { amount: '', amountUnit: getDefaultRevUnit(getDrug()), vol: '24', rate: '1' };
        }
        render();
      }));
      document.querySelectorAll('[data-drug]').forEach(btn => btn.addEventListener('click', () => {
        state.drugId = btn.dataset.drug;
        state.altMode = 'std';
        if (state.reverse) state.reverse.amountUnit = getDefaultRevUnit(getDrug());
        resetChecks();
        render();
      }));
      document.querySelectorAll('details[data-detail]').forEach(el => {
        if (el.closest('#calc-output')) return;
        el.addEventListener('toggle', () => {
          state.uiDetails = state.uiDetails || {};
          state.uiDetails[el.dataset.detail] = el.open;
        });
      });
      const revAmt = document.getElementById('rev-amount');
      if (revAmt) revAmt.addEventListener('input', (e) => {
        state.reverse.amount = e.target.value;
        updateReverseLive();
      });
      document.querySelectorAll('[data-rev-unit]').forEach(btn => btn.addEventListener('click', () => {
        state.reverse.amountUnit = btn.dataset.revUnit;
        document.querySelectorAll('[data-rev-unit]').forEach(b => b.classList.toggle('active', b.dataset.revUnit === state.reverse.amountUnit));
        const inp = document.getElementById('rev-amount');
        if (inp) inp.placeholder = state.reverse.amountUnit === 'mcg' ? (state.lang === 'ar' ? 'مثال: 600' : 'e.g. 600') : (state.lang === 'ar' ? 'مثال: 0.6' : 'e.g. 0.6');
        updateReverseLive();
      }));
      const revVol = document.getElementById('rev-vol');
      if (revVol) revVol.addEventListener('input', (e) => {
        state.reverse.vol = e.target.value;
        document.querySelectorAll('[data-rev-vol]').forEach(b => b.classList.toggle('active', Math.abs(parseNum(state.reverse.vol) - Number(b.dataset.revVol)) < 0.01));
        updateReverseLive();
      });
      document.querySelectorAll('[data-rev-vol]').forEach(btn => btn.addEventListener('click', () => {
        state.reverse.vol = btn.dataset.revVol;
        const inp = document.getElementById('rev-vol');
        if (inp) inp.value = btn.dataset.revVol;
        document.querySelectorAll('[data-rev-vol]').forEach(b => b.classList.toggle('active', b.dataset.revVol === btn.dataset.revVol));
        updateReverseLive();
      }));
      const revRate = document.getElementById('rev-rate');
      if (revRate) revRate.addEventListener('input', (e) => {
        state.reverse.rate = e.target.value;
        updateReverseLive();
      });
      bindReverseOutputEvents();
      document.querySelectorAll('[data-stock]').forEach(r => r.addEventListener('change', () => {
        state.stockIds[state.drugId] = r.dataset.stock;
        resetChecks();
        render();
      }));
      const doseInput = document.getElementById('input-dose');
      const doseSlider = document.getElementById('slider-dose');
      function paintSlider(el) {
        if (!el) return;
        const mn = Number(el.min), mx = Number(el.max), v = Number(el.value);
        const pct = mx > mn ? Math.round(((v - mn) / (mx - mn)) * 100) : 0;
        el.style.background = `linear-gradient(to right, var(--primary) ${pct}%, var(--secondary) ${pct}%)`;
      }
      if (doseSlider) paintSlider(doseSlider);
      if (doseInput) doseInput.addEventListener('input', (e) => {
        state.doses[state.drugId] = e.target.value;
        const drug = getDrug(), num = parseNum(e.target.value);
        if (doseSlider && Number.isFinite(num)) {
          doseSlider.value = Math.min(Math.max(num, drug.sliderMin), drug.sliderMax);
          paintSlider(doseSlider);
        }
        resetChecks();
        updateCalcLive();
      });
      if (doseSlider) doseSlider.addEventListener('input', (e) => {
        const val = Number(e.target.value);
        state.doses[state.drugId] = val;
        if (doseInput) doseInput.value = val;
        paintSlider(doseSlider);
        resetChecks();
        updateCalcLive();
      });
      document.querySelectorAll('[data-dose]').forEach(btn => btn.addEventListener('click', () => {
        state.doses[state.drugId] = Number(btn.dataset.dose);
        resetChecks();
        render();
      }));
      bindOutputEvents();
      if (state.tab === 'fluids' && state.ext.fluidsSub === 'main') bindFluidsEvents();
      bindExtEvents();
      const printSheetBtn = document.getElementById('btn-print-sheet');
      if (printSheetBtn) printSheetBtn.addEventListener('click', () => window.print());
      document.querySelectorAll('[data-cat]').forEach(btn => btn.addEventListener('click', () => {
        state.category = btn.dataset.cat;
        render();
      }));
      const searchInput = document.getElementById('input-search');
      if (searchInput) searchInput.addEventListener('input', (e) => {
        state.search = e.target.value;
        render('input-search');
      });
      const searchSrc = document.getElementById('input-search-src');
      if (searchSrc) searchSrc.addEventListener('input', (e) => {
        state.search = e.target.value;
        render('input-search-src');
      });
      document.querySelectorAll('[data-sheet-dose]').forEach(inp => inp.addEventListener('input', (e) => {
        const id = inp.dataset.sheetDose;
        const val = e.target.value;
        state.doses[id] = val;
        if (id === state.drugId) resetChecks();
        document.querySelectorAll(`[data-sheet-dose="${id}"]`).forEach(other => {
          if (other !== inp) other.value = val;
        });
        updateSheetLive();
      }));
      document.querySelectorAll('[data-open-drug]').forEach(btn => btn.addEventListener('click', () => {
        state.drugId = btn.dataset.openDrug;
        state.tab = 'calc';
        resetChecks();
        render();
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }));
    }

    function render(preserveFocusId = null) {
      initExtensionsState();
      document.documentElement.lang = state.lang;
      document.documentElement.dir = state.lang === 'ar' ? 'rtl' : 'ltr';
      document.documentElement.dataset.size = state.size;
      const app = document.getElementById('app');
      const body = state.tab === 'calc' ? renderCalcTab()
        : state.tab === 'fluids' ? (() => {
            const sub = state.ext.fluidsSub;
            const bar = renderSubBar([
              { id: 'main', label: state.lang === 'ar' ? 'السوائل والإلكتروليت' : 'Fluids & Electrolytes' },
              { id: 'dexmix', label: state.lang === 'ar' ? 'خلط الجلوكوز' : 'Dextrose Mixing' },
              { id: 'tpn', label: state.lang === 'ar' ? 'السعرات (TPN)' : 'Calories / TPN' },
              { id: 'uop', label: state.lang === 'ar' ? 'البول والتوازن' : 'UOP & Balance' }
            ], sub, 'flsub');
            const body = sub === 'main' ? renderFluidsTab() : `<div class="stack-lg fade-in">${renderPatientBar()}${sub === 'dexmix' ? renderDexMixSub() : sub === 'tpn' ? renderTpnSub() : renderUopSub()}</div>`;
            return `<div class="stack-lg">${bar}${body}</div>`;
          })()
        : state.tab === 'sheet' ? (() => {
            const sub = state.ext.sheetSub;
            const bar = renderSubBar([
              { id: 'quick', label: state.lang === 'ar' ? 'الجدول السريع' : 'Quick Sheet' },
              { id: 'resus', label: state.lang === 'ar' ? 'كارت الإنعاش والطوارئ' : 'Emergency / Resus Card' }
            ], sub, 'shsub');
            return `<div class="stack-lg">${bar}${sub === 'quick' ? renderSheetTab() : `<div class="stack-lg fade-in">${renderPatientBar()}${renderResusSub()}</div>`}</div>`;
          })()
        : state.tab === 'beds' ? renderBedsTab()
        : state.tab === 'sources' ? (() => {
            const sub = state.ext.refSub;
            const bar = renderSubBar([
              { id: 'cmp', label: state.lang === 'ar' ? 'مقارنة المراجع' : 'Sources' },
              { id: 'safety', label: state.lang === 'ar' ? 'التحذيرات و Y-site' : 'Safety & Y-site' },
              { id: 'unit', label: state.lang === 'ar' ? 'إعدادات الوحدة' : 'Unit Setup' }
            ], sub, 'rfsub');
            return `<div class="stack-lg fade-in">${bar}${sub === 'cmp' ? renderSourcesTab() : sub === 'safety' ? renderSafetyTab() + renderYsiteBox() : renderUnitSetupSub()}</div>`;
          })()
        : renderSafetyTab();
      app.innerHTML = `${renderHeader()}<main>${body}</main>${renderLabelModal()}`;
      bindEvents();
      if (preserveFocusId) {
        const el = document.getElementById(preserveFocusId);
        if (el) {
          el.focus();
          if (typeof el.setSelectionRange === 'function' && el.type !== 'number') {
            el.setSelectionRange(el.value.length, el.value.length);
          }
        }
      }
    }

    document.addEventListener('click', (e) => {
      const dm = document.getElementById('display-menu');
      if (dm && dm.open && !dm.contains(e.target)) dm.open = false;
    });

        if ('serviceWorker' in navigator && (location.protocol === 'https:' || location.hostname === 'localhost' || location.hostname === '127.0.0.1')) {
      window.addEventListener('load', () => navigator.serviceWorker.register('./sw.js').catch(() => {}));
    }

    render();

})();
