/* StudySpark i18n — English (en), 简体中文 (zh), Español (es) */
(function () {
  'use strict';

  const LANG_META = {
    en: { code: 'en', label: 'English', short: 'EN', htmlLang: 'en' },
    zh: { code: 'zh', label: '简体中文', short: '中文', htmlLang: 'zh-Hans' },
    es: { code: 'es', label: 'Español', short: 'ES', htmlLang: 'es' }
  };

  const UI = {
    en: {
      pageTitle: 'StudySpark — Middle School Study Hub (Grades 6–8)',
      brandSub: 'Grades 6–8 Study Hub',
      navHome: 'Home',
      navLessons: 'Lessons',
      navFlashcards: 'Flashcards',
      navQuiz: 'Quiz',
      navPlanner: 'Timer & Tasks',
      allGrades: 'All Grades',
      gradeN: 'Grade {n}',
      gradeShort: 'Gr {n}',
      langAria: 'Select language',
      gradeAria: 'Filter by grade level',
      themeAria: 'Toggle light/dark theme',

      heroTitle: 'Your calm, clear workspace for middle school study.',
      heroSub: 'Review core topics in Math, Science, English, and Social Studies with visual guides, flip flashcards, practice quizzes, and a built-in focus timer.',
      heroSearchPlaceholder: 'Search lessons, like Pythagorean, cells, or thesis…',
      takeQuickQuiz: 'Take a Quick Quiz',
      statLessonsDone: 'Lessons Done',
      statCardsMastered: 'Cards Mastered',
      statQuizAccuracy: 'Quiz Accuracy',
      exploreSubjects: 'Explore Subjects',
      showingAllGrades: 'Showing all grades (6–8)',
      filteredToGrade: 'Filtered to Grade {n}',
      doneRatio: '{done}/{total} done',
      lessonsInFilter: '{n} lesson(s) in current filter',
      pickUpLesson: 'Pick Up a Lesson',
      viewAll: 'View all →',
      studyAction: 'Study →',
      completedCheck: 'Completed ✓',
      studyTipTitle: 'Study Tip of the Day',
      dailyGoal: 'Daily Goal: 100 XP',
      focusTimerBtn: 'Focus Timer',
      noSearchMatches: 'No matching lessons found.',

      lessonsTitle: 'Study Lessons',
      lessonsSub: 'Illustrated guides with worked examples, quick checks, and personal notes.',
      lessonSearchPlaceholder: 'Filter lessons…',
      allSubjects: 'All Subjects',
      noLessonsMatch: 'No lessons match your filters',
      noLessonsMatchSub: 'Try switching to All Grades or clearing the search box.',
      openLesson: 'Open Lesson →',
      allLessonsBack: 'All Lessons',
      practiceSubjectCards: 'Practice Subject Cards',
      markCompleteXp: 'Mark Complete (+20 XP)',
      keyIdeas: 'Key Ideas',
      visualGuide: 'Visual Guide',
      workedExample: 'Worked Example',
      showSteps: 'Show Step-by-Step',
      hideSteps: 'Hide Steps',
      quickCheck: 'Quick Check',
      niceWork: 'Nice work!',
      closeAnswer: 'Close!',
      myStudyNotes: 'My Study Notes',
      autoSavedLocally: 'Auto-saved locally',
      savedCheck: 'Saved ✓',
      notePlaceholder: 'Jot down your own examples, questions for your teacher, or memory tricks…',

      flashcardsTitle: 'Flashcards',
      flashcardsSub: 'Click a card or press Space to flip. Mark cards you know to build your mastery score.',
      needsReviewOnly: 'Needs Review Only',
      shuffle: 'Shuffle',
      resetProgress: 'Reset Progress',
      allDecks: 'All Decks',
      cardCounter: 'Card {i} of {total}',
      zeroCards: '0 cards',
      masteredCount: '{m} of {total} mastered',
      termQuestion: 'Term / Question',
      tapToFlip: 'Click card or press Space to reveal answer',
      answerBadge: 'Answer',
      howWell: 'How well did you know this?',
      masteredBadge: 'Mastered ✓',
      needsReviewBadge: 'Needs Review',
      allCaughtUp: 'All caught up!',
      noReviewCards: 'You have no cards marked for review in this subject.',
      showAllCards: 'Show All Cards',
      prevBtn: '← Prev',
      flipBtn: 'Flip Card',
      nextBtn: 'Next →',
      practiceAgainBtn: 'Practice Again (1)',
      gotItBtn: 'Got It! (2)',

      quizTitle: 'Practice Quiz',
      quizSub: 'Build a quick session with instant feedback and step-by-step explanations.',
      subjectLabel: 'Subject',
      mixed: 'Mixed',
      gradeLevelLabel: 'Grade Level',
      allGradesRange: 'All Grades (6–8)',
      quizLengthLabel: 'Quiz Length',
      len5: '5 Questions (Quick)',
      len8: '8 Questions (Standard)',
      len12: '12 Questions (Challenge)',
      availableQuestions: '{n} matching question(s) available',
      startQuiz: 'Start Quiz',
      endQuiz: '← End Quiz',
      questionCounter: 'Question {i} of {total}',
      correctLive: '{n} correct',
      nextQuestion: 'Next Question →',
      seeResults: 'See Results →',
      correctTitle: 'Correct!',
      wrongTitle: 'Not quite — the correct answer is "{ans}"',
      quizComplete: 'Quiz Complete',
      topScore: 'Top Score',
      wellDone: 'Well Done',
      goodProgress: 'Good Progress',
      headingTop: 'Outstanding mastery!',
      headingGood: 'Solid work — you are getting it!',
      headingTry: 'Nice effort! Keep practicing.',
      perfectSub: 'Perfect score! Includes a +15 XP bonus.',
      reviewSub: 'Review any missed questions below to lock in the concepts.',
      scoreLabel: 'Score',
      accuracyLabel: 'Accuracy',
      xpEarnedLabel: 'XP Earned',
      retryMissed: 'Retry Missed Questions',
      newQuiz: 'New Quiz',
      yourAnswer: 'Your answer:',
      correctAnswerLabel: 'Correct:',
      statusCorrect: 'Correct',
      statusMissed: 'Missed',

      plannerTitle: 'Focus Timer & Study Tasks',
      plannerSub: 'Stay on track with timed study sprints and a simple homework checklist saved in your browser.',
      preset15: '15m Sprint',
      preset25: '25m Focus',
      preset5: '5m Break',
      timerReady: 'Ready to focus',
      timerBreakReady: 'Break timer ready',
      timerPaused: 'Paused',
      timerBreather: 'Take a breather…',
      timerFocusing: 'Stay focused!',
      timerComplete: 'Session complete!',
      btnStart: 'Start',
      btnPause: 'Pause',
      btnResume: 'Resume',
      btnReset: 'Reset',
      chimeWhenDone: 'Chime when done',
      sprintsToday: '{n} sprint(s) today',
      checklistTitle: 'Homework & Study Checklist',
      tasksDoneLabel: '{done} of {total} done',
      taskPlaceholder: 'Add an assignment, e.g. Read Ch. 4 notes…',
      addBtn: 'Add',
      filterAll: 'All',
      filterActive: 'Active',
      filterDone: 'Done',
      noTasks: 'No tasks here yet. Add one above to organize your study session!',
      deleteTaskAria: 'Delete task',

      footerText: 'StudySpark — Built for curious Grades 6–8 learners. Your progress, notes, and tasks are saved privately on this device.',
      toastLessonDone: 'Lesson completed',
      toastCardMastered: 'Card mastered',
      toastReviewAdded: 'Added to review queue',
      toastShuffled: 'Deck shuffled',
      toastFcReset: 'Flashcard progress reset',
      toastQuizDone: 'Quiz complete',
      toastSprintDone: 'Focus sprint done',
      toastBreakDone: 'Break finished — ready to study!',
      toastTaskDone: 'Task completed',
      cheatSheetTitle: 'Quick Knowledge Cheat Sheet',
      cheatSheetShow: 'Show',
      cheatSheetHide: 'Hide'
    },

    zh: {
      pageTitle: 'StudySpark — 初中学习中心（6–8 年级）',
      brandSub: '6–8 年级学习中心',
      navHome: '首页',
      navLessons: '课程',
      navFlashcards: '闪卡',
      navQuiz: '测验',
      navPlanner: '计时与任务',
      allGrades: '全部年级',
      gradeN: '{n} 年级',
      gradeShort: '{n}年级',
      langAria: '选择语言',
      gradeAria: '按年级筛选',
      themeAria: '切换浅色/深色主题',

      heroTitle: '专注、清晰的初中生学习空间。',
      heroSub: '通过图解课程、翻转闪卡、随堂测验和内置专注计时器，高效复习数学、科学、英语和社会科学核心知识点。',
      heroSearchPlaceholder: '搜索课程，如 勾股定理、细胞、论点…',
      takeQuickQuiz: '快速测验',
      statLessonsDone: '已完成课程',
      statCardsMastered: '已掌握闪卡',
      statQuizAccuracy: '测验正确率',
      exploreSubjects: '探索学科',
      showingAllGrades: '显示全部年级（6–8）',
      filteredToGrade: '已筛选：{n} 年级',
      doneRatio: '已完成 {done}/{total}',
      lessonsInFilter: '当前筛选含 {n} 节课',
      pickUpLesson: '继续学习',
      viewAll: '查看全部 →',
      studyAction: '去学习 →',
      completedCheck: '已完成 ✓',
      studyTipTitle: '每日学习小贴士',
      dailyGoal: '每日目标：100 XP',
      focusTimerBtn: '专注计时器',
      noSearchMatches: '未找到匹配的课程。',

      lessonsTitle: '学习课程',
      lessonsSub: '图文讲解搭配例题步骤、随堂小测与个人学习笔记。',
      lessonSearchPlaceholder: '筛选课程…',
      allSubjects: '全部学科',
      noLessonsMatch: '没有符合筛选条件的课程',
      noLessonsMatchSub: '尝试切换到“全部年级”或清空搜索关键词。',
      openLesson: '开始学习 →',
      allLessonsBack: '返回课程列表',
      practiceSubjectCards: '练习本学科闪卡',
      markCompleteXp: '标记完成 (+20 XP)',
      keyIdeas: '核心要点',
      visualGuide: '图解说明',
      workedExample: '经典例题',
      showSteps: '显示解题步骤',
      hideSteps: '隐藏步骤',
      quickCheck: '随堂小测',
      niceWork: '答对了！',
      closeAnswer: '再想想！',
      myStudyNotes: '我的学习笔记',
      autoSavedLocally: '自动保存在本地',
      savedCheck: '已保存 ✓',
      notePlaceholder: '记下你的例子、想问老师的问题或记忆口诀…',

      flashcardsTitle: '记忆闪卡',
      flashcardsSub: '点击卡片或按空格键翻面，标记掌握情况以提升熟练度。',
      needsReviewOnly: '仅看需复习',
      shuffle: '随机打乱',
      resetProgress: '重置进度',
      allDecks: '全部卡组',
      cardCounter: '第 {i} / {total} 张',
      zeroCards: '0 张卡片',
      masteredCount: '已掌握 {m} / {total}',
      termQuestion: '术语 / 问题',
      tapToFlip: '点击卡片或按空格键查看答案',
      answerBadge: '答案',
      howWell: '这张卡片你掌握得怎么样？',
      masteredBadge: '已掌握 ✓',
      needsReviewBadge: '需复习',
      allCaughtUp: '全部复习完毕！',
      noReviewCards: '该学科下目前没有标记为“需复习”的卡片。',
      showAllCards: '显示全部卡片',
      prevBtn: '← 上一张',
      flipBtn: '翻转卡片',
      nextBtn: '下一张 →',
      practiceAgainBtn: '再练一次 (1)',
      gotItBtn: '掌握了！(2)',

      quizTitle: '练习测验',
      quizSub: '自定义题目数量，即时批改并附带清晰解析。',
      subjectLabel: '学科',
      mixed: '综合',
      gradeLevelLabel: '年级',
      allGradesRange: '全部年级（6–8）',
      quizLengthLabel: '题目数量',
      len5: '5 题（快速）',
      len8: '8 题（标准）',
      len12: '12 题（挑战）',
      availableQuestions: '共 {n} 道匹配题目',
      startQuiz: '开始测验',
      endQuiz: '← 结束测验',
      questionCounter: '第 {i} / {total} 题',
      correctLive: '答对 {n} 题',
      nextQuestion: '下一题 →',
      seeResults: '查看成绩 →',
      correctTitle: '回答正确！',
      wrongTitle: '答错了 — 正确答案是“{ans}”',
      quizComplete: '测验完成',
      topScore: '满分/优秀',
      wellDone: '表现不错',
      goodProgress: '继续加油',
      headingTop: '太棒了，掌握得非常扎实！',
      headingGood: '不错哦，你已经基本掌握了！',
      headingTry: '继续努力，多练几次就稳了。',
      perfectSub: '满分通关！额外奖励 +15 XP。',
      reviewSub: '看看下面做错的题目和解析，巩固薄弱点。',
      scoreLabel: '得分',
      accuracyLabel: '正确率',
      xpEarnedLabel: '获得 XP',
      retryMissed: '重做错题',
      newQuiz: '重新测验',
      yourAnswer: '你的答案：',
      correctAnswerLabel: '正确答案：',
      statusCorrect: '正确',
      statusMissed: '答错',

      plannerTitle: '专注计时器与学习清单',
      plannerSub: '用番茄钟专注学习，并把作业和复习任务保存在浏览器中。',
      preset15: '15分钟冲刺',
      preset25: '25分钟专注',
      preset5: '5分钟休息',
      timerReady: '准备开始专注',
      timerBreakReady: '准备休息一下',
      timerPaused: '已暂停',
      timerBreather: '放松呼吸…',
      timerFocusing: '保持专注！',
      timerComplete: '计时结束！',
      btnStart: '开始',
      btnPause: '暂停',
      btnResume: '继续',
      btnReset: '重置',
      chimeWhenDone: '结束时提示音',
      sprintsToday: '今日完成 {n} 轮',
      checklistTitle: '作业与复习清单',
      tasksDoneLabel: '已完成 {done} / {total}',
      taskPlaceholder: '添加任务，例如：复习第4章笔记…',
      addBtn: '添加',
      filterAll: '全部',
      filterActive: '待完成',
      filterDone: '已完成',
      noTasks: '这里还没有任务，在上方添加一项开始规划吧！',
      deleteTaskAria: '删除任务',

      footerText: 'StudySpark — 为充满好奇心的 6–8 年级学生打造。你的进度、笔记和任务仅保存在本地设备上。',
      toastLessonDone: '课程已完成',
      toastCardMastered: '卡片已掌握',
      toastReviewAdded: '已加入复习队列',
      toastShuffled: '已打乱顺序',
      toastFcReset: '闪卡进度已重置',
      toastQuizDone: '测验已完成',
      toastSprintDone: '专注计时完成',
      toastBreakDone: '休息结束，继续加油！',
      toastTaskDone: '任务已完成',
      cheatSheetTitle: '学科核心知识速查表',
      cheatSheetShow: '展开',
      cheatSheetHide: '收起'
    },

    es: {
      pageTitle: 'StudySpark — Centro de Estudio Escolar (Grados 6–8)',
      brandSub: 'Centro de Estudio 6–8',
      navHome: 'Inicio',
      navLessons: 'Lecciones',
      navFlashcards: 'Tarjetas',
      navQuiz: 'Cuestionario',
      navPlanner: 'Temporizador y Tareas',
      allGrades: 'Todos los grados',
      gradeN: 'Grado {n}',
      gradeShort: 'G{n}',
      langAria: 'Seleccionar idioma',
      gradeAria: 'Filtrar por grado',
      themeAria: 'Cambiar tema claro/oscuro',

      heroTitle: 'Tu espacio tranquilo y claro para estudiar en la secundaria.',
      heroSub: 'Repasa Matemáticas, Ciencias, Inglés y Estudios Sociales con guías visuales, tarjetas giratorias, cuestionarios y un temporizador de enfoque.',
      heroSearchPlaceholder: 'Busca lecciones: Pitágoras, células, tesis…',
      takeQuickQuiz: 'Hacer cuestionario rápido',
      statLessonsDone: 'Lecciones hechas',
      statCardsMastered: 'Tarjetas dominadas',
      statQuizAccuracy: 'Precisión en quiz',
      exploreSubjects: 'Explorar materias',
      showingAllGrades: 'Mostrando todos los grados (6–8)',
      filteredToGrade: 'Filtrado a Grado {n}',
      doneRatio: '{done}/{total} hechas',
      lessonsInFilter: '{n} lección(es) en el filtro actual',
      pickUpLesson: 'Continuar una lección',
      viewAll: 'Ver todas →',
      studyAction: 'Estudiar →',
      completedCheck: 'Completada ✓',
      studyTipTitle: 'Consejo de estudio del día',
      dailyGoal: 'Meta diaria: 100 XP',
      focusTimerBtn: 'Temporizador',
      noSearchMatches: 'No se encontraron lecciones.',

      lessonsTitle: 'Lecciones de estudio',
      lessonsSub: 'Guías ilustradas con ejemplos resueltos, preguntas rápidas y notas personales.',
      lessonSearchPlaceholder: 'Filtrar lecciones…',
      allSubjects: 'Todas las materias',
      noLessonsMatch: 'Ninguna lección coincide con los filtros',
      noLessonsMatchSub: 'Cambia a Todos los grados o limpia la búsqueda.',
      openLesson: 'Abrir lección →',
      allLessonsBack: 'Todas las lecciones',
      practiceSubjectCards: 'Practicar tarjetas',
      markCompleteXp: 'Marcar completada (+20 XP)',
      keyIdeas: 'Ideas clave',
      visualGuide: 'Guía visual',
      workedExample: 'Ejemplo resuelto',
      showSteps: 'Ver paso a paso',
      hideSteps: 'Ocultar pasos',
      quickCheck: 'Comprobación rápida',
      niceWork: '¡Buen trabajo!',
      closeAnswer: '¡Casi!',
      myStudyNotes: 'Mis notas de estudio',
      autoSavedLocally: 'Guardado automático local',
      savedCheck: 'Guardado ✓',
      notePlaceholder: 'Escribe tus ejemplos, dudas para el profesor o trucos de memoria…',

      flashcardsTitle: 'Tarjetas de repaso',
      flashcardsSub: 'Haz clic o pulsa Espacio para girar. Marca lo que ya sabes para medir tu dominio.',
      needsReviewOnly: 'Solo por repasar',
      shuffle: 'Mezclar',
      resetProgress: 'Reiniciar progreso',
      allDecks: 'Todos los mazos',
      cardCounter: 'Tarjeta {i} de {total}',
      zeroCards: '0 tarjetas',
      masteredCount: '{m} de {total} dominadas',
      termQuestion: 'Término / Pregunta',
      tapToFlip: 'Haz clic o pulsa Espacio para ver la respuesta',
      answerBadge: 'Respuesta',
      howWell: '¿Qué tan bien la sabías?',
      masteredBadge: 'Dominada ✓',
      needsReviewBadge: 'Por repasar',
      allCaughtUp: '¡Todo al día!',
      noReviewCards: 'No tienes tarjetas marcadas para repasar en esta materia.',
      showAllCards: 'Mostrar todas',
      prevBtn: '← Ant.',
      flipBtn: 'Girar tarjeta',
      nextBtn: 'Sig. →',
      practiceAgainBtn: 'Repasar (1)',
      gotItBtn: '¡La sé! (2)',

      quizTitle: 'Cuestionario de práctica',
      quizSub: 'Crea una sesión rápida con retroalimentación instantánea y explicaciones.',
      subjectLabel: 'Materia',
      mixed: 'Mixto',
      gradeLevelLabel: 'Grado',
      allGradesRange: 'Todos los grados (6–8)',
      quizLengthLabel: 'Cantidad',
      len5: '5 preguntas (Rápido)',
      len8: '8 preguntas (Estándar)',
      len12: '12 preguntas (Desafío)',
      availableQuestions: '{n} pregunta(s) disponible(s)',
      startQuiz: 'Iniciar quiz',
      endQuiz: '← Terminar quiz',
      questionCounter: 'Pregunta {i} de {total}',
      correctLive: '{n} correctas',
      nextQuestion: 'Siguiente →',
      seeResults: 'Ver resultados →',
      correctTitle: '¡Correcto!',
      wrongTitle: 'No exactamente — la respuesta correcta es "{ans}"',
      quizComplete: 'Quiz completado',
      topScore: 'Excelente',
      wellDone: 'Bien hecho',
      goodProgress: 'Buen progreso',
      headingTop: '¡Dominio sobresaliente!',
      headingGood: '¡Buen trabajo, vas muy bien!',
      headingTry: 'Buen esfuerzo, sigue practicando.',
      perfectSub: '¡Puntuación perfecta! Incluye un bono de +15 XP.',
      reviewSub: 'Revisa las preguntas falladas abajo para afianzar los conceptos.',
      scoreLabel: 'Puntaje',
      accuracyLabel: 'Precisión',
      xpEarnedLabel: 'XP ganados',
      retryMissed: 'Reintentar falladas',
      newQuiz: 'Nuevo quiz',
      yourAnswer: 'Tu respuesta:',
      correctAnswerLabel: 'Correcta:',
      statusCorrect: 'Correcta',
      statusMissed: 'Fallada',

      plannerTitle: 'Temporizador y tareas de estudio',
      plannerSub: 'Mantén el enfoque con bloques cronometrados y una lista guardada en tu navegador.',
      preset15: '15m Sprint',
      preset25: '25m Enfoque',
      preset5: '5m Descanso',
      timerReady: 'Listo para enfocarte',
      timerBreakReady: 'Descanso listo',
      timerPaused: 'En pausa',
      timerBreather: 'Toma un respiro…',
      timerFocusing: '¡Mantén el enfoque!',
      timerComplete: '¡Sesión terminada!',
      btnStart: 'Iniciar',
      btnPause: 'Pausar',
      btnResume: 'Reanudar',
      btnReset: 'Reiniciar',
      chimeWhenDone: 'Sonido al terminar',
      sprintsToday: '{n} sesión(es) hoy',
      checklistTitle: 'Lista de tareas y estudio',
      tasksDoneLabel: '{done} de {total} hechas',
      taskPlaceholder: 'Añadir tarea, p. ej. Leer notas cap. 4…',
      addBtn: 'Añadir',
      filterAll: 'Todas',
      filterActive: 'Pendientes',
      filterDone: 'Hechas',
      noTasks: 'Aún no hay tareas aquí. ¡Añade una arriba para organizarte!',
      deleteTaskAria: 'Eliminar tarea',

      footerText: 'StudySpark — Creado para estudiantes curiosos de 6.º a 8.º grado. Tu progreso, notas y tareas se guardan en este dispositivo.',
      toastLessonDone: 'Lección completada',
      toastCardMastered: 'Tarjeta dominada',
      toastReviewAdded: 'Añadida a repaso',
      toastShuffled: 'Mazo mezclado',
      toastFcReset: 'Progreso de tarjetas reiniciado',
      toastQuizDone: 'Quiz completado',
      toastSprintDone: 'Sesión de enfoque terminada',
      toastBreakDone: 'Fin del descanso — ¡a estudiar!',
      toastTaskDone: 'Tarea completada',
      cheatSheetTitle: 'Hoja rápida de conocimientos clave',
      cheatSheetShow: 'Mostrar',
      cheatSheetHide: 'Ocultar'
    }
  };

  const SUBJECT_I18N = {
    zh: {
      math: { name: '数学', short: '数学', desc: '比与比例、方程、几何与概率' },
      science: { name: '科学', short: '科学', desc: '细胞、力学运动、水循环与原子' },
      ela: { name: '英语 (ELA)', short: '英语', desc: '论点写作、修辞、情节结构与证据引用' },
      social: { name: '社会科学', short: '社科', desc: '古代文明、政府制度、地图与经济学' }
    },
    es: {
      math: { name: 'Matemáticas', short: 'Mate', desc: 'Razones, ecuaciones, geometría y probabilidad' },
      science: { name: 'Ciencias', short: 'Ciencias', desc: 'Células, movimiento, clima y átomos' },
      ela: { name: 'Inglés (ELA)', short: 'ELA', desc: 'Tesis, trama, lenguaje figurado y evidencia' },
      social: { name: 'Estudios Sociales', short: 'Sociales', desc: 'Civilizaciones antiguas, gobierno, mapas y economía' }
    }
  };

  const TIPS_I18N = {
    zh: [
      '试试“教给别人”的方法：用简单的话大声讲解一个概念。哪里卡住了，就是最需要复习的地方！',
      '用 25 分钟专注学习 + 5 分钟休息的节奏，比长时间死记硬背更能让大脑记牢新知识。',
      '先用闪卡自测，再回看笔记。主动回忆比被动重复阅读记忆效率高得多。',
      '做数学题时在步骤旁写下“为什么”。明白为什么要两边同除，考试时才不容易忘。',
      '把相关词汇归类记忆，比如把能量术语或修辞手法集中放在一起对比。'
    ],
    es: [
      'Prueba el truco de "enséñalo": explica una idea en voz alta con palabras simples. ¡Si te trabas, ahí está lo que debes repasar!',
      'Bloques de 25 minutos de enfoque con 5 minutos de descanso ayudan a tu cerebro a guardar mejor los datos que estudiar sin parar.',
      'Ponte a prueba con tarjetas antes de releer notas. El recuerdo activo fortalece la memoria mucho más rápido.',
      'Anota el "por qué" junto a cada paso de matemáticas para no olvidar la regla en el examen.',
      'Agrupa vocabulario relacionado, como todos los términos de energía o recursos literarios juntos.'
    ]
  };

  const SEED_TASKS_I18N = {
    zh: {
      't-seed-1': '复习《勾股定理》经典例题',
      't-seed-2': '晚饭前复习 6 张科学闪卡',
      't-seed-3': '为英语作文写出中心论点'
    },
    es: {
      't-seed-1': 'Repasar ejemplo del Teorema de Pitágoras',
      't-seed-2': 'Repasar 6 tarjetas de Ciencias antes de cenar',
      't-seed-3': 'Escribir la tesis para el ensayo de ELA'
    }
  };

  const LESSONS_I18N = {
    zh: {
      'math-ratios': {
        duration: '约 5 分钟',
        title: '比、比率与单价',
        summary: '学会比较两个数量，并用单位比率找出最划算的选择。',
        concepts: [
          '“比”用来比较两个数量，可写成 a:b、“a 比 b”或分数 a/b。',
          '将比的前项和后项同时乘或除以同一个非零数，可以得到等比。',
          '“单位比率”是将数量与恰好 1 个单位进行比较（如每小时多少英里、每盎司多少钱）。'
        ],
        diagramReplacements: [
          ['Ratio 2 : 3 (Blueberries to Strawberries)', '比例 2 : 3（蓝莓 : 草莓）'],
          ['Blue (2)', '蓝莓(2)'],
          ['Straw (3)', '草莓(3)']
        ],
        example: {
          prompt: 'A 包装有 4 本笔记本共 $6.00；B 包装有 6 本笔记本共 $8.40。哪一种更划算？',
          steps: [
            '计算 A 包装单价：$6.00 ÷ 4 = 每本 $1.50。',
            '计算 B 包装单价：$8.40 ÷ 6 = 每本 $1.40。',
            '比较单价：$1.40 < $1.50，因此 B 包装每本便宜 $0.10。'
          ]
        },
        quickCheck: {
          q: '一辆汽车 3 小时行驶 180 英里，它的单位速度是多少？',
          options: ['45 英里/小时', '60 英里/小时', '90 英里/小时'],
          note: '180 英里 ÷ 3 小时 = 每小时 60 英里。'
        }
      },
      'math-equations': {
        duration: '约 6 分钟',
        title: '解两步一元一次方程',
        summary: '运用逆运算保持等式平衡，一步步求出未知数。',
        concepts: [
          '把方程想象成平衡的天平：左边做了什么运算，右边也要做完全相同的运算。',
          '先消去加减项，再消去乘除系数。',
          '解完后一定要把答案代回原方程验算。'
        ],
        diagramReplacements: [
          ['Subtract 3 from both sides → 2x = 8 → x = 4', '两边同时减 3 → 2x = 8 → x = 4']
        ],
        example: {
          prompt: '求解 x：3x − 5 = 16',
          steps: [
            '两边同时加 5：3x − 5 + 5 = 16 + 5 → 3x = 21。',
            '两边同时除以 3：3x ÷ 3 = 21 ÷ 3 → x = 7。',
            '验算：3(7) − 5 = 21 − 5 = 16，正确！'
          ]
        },
        quickCheck: {
          q: '方程 2x + 4 = 14 中 x 的值是多少？',
          options: ['x = 5', 'x = 7', 'x = 9'],
          note: '两边先减 4 得 2x = 10，再除以 2 得 x = 5。'
        }
      },
      'math-pythagorean': {
        duration: '约 6 分钟',
        title: '勾股定理与直角三角形',
        summary: '使用公式 a² + b² = c² 求出直角三角形的任意缺失边长。',
        concepts: [
          '仅适用于直角三角形（含有一个 90° 角的三角形）。',
          '夹着直角的两条较短边叫做直角边（a 和 b）。',
          '直角所对的最长边叫做斜边（c）。'
        ],
        diagramReplacements: [
          ['c = 5 (hypotenuse)', 'c = 5（斜边）']
        ],
        example: {
          prompt: '一个直角三角形的两条直角边分别是 6 cm 和 8 cm，斜边 c 有多长？',
          steps: [
            '写出公式：a² + b² = c²。',
            '代入数据：6² + 8² = c² → 36 + 64 = c² → 100 = c²。',
            '两边开平方：c = √100 = 10 cm。'
          ]
        },
        quickCheck: {
          q: '在直角三角形中，如果 c = 13，a = 5，那么 b 等于多少？',
          options: ['8', '12', '14'],
          note: '25 + b² = 169 → b² = 144 → b = 12。'
        }
      },
      'math-probability': {
        duration: '约 5 分钟',
        title: '概率与复合事件',
        summary: '用 0（不可能）到 1（必然）之间的数字衡量事件发生的可能性。',
        concepts: [
          '理论概率 = 有利结果数 ÷ 等可能结果总数。',
          '概率可以用分数、小数或百分数表示。',
          '两个相互独立事件同时发生时，将概率相乘：P(A 且 B) = P(A) × P(B)。'
        ],
        diagramReplacements: [
          ['Impossible', '不可能'],
          ['Equally Likely', '等可能'],
          ['Certain', '必然']
        ],
        example: {
          prompt: '抛一枚均匀硬币并掷一个 6 面骰子，同时得到“正面”和“6 点”的概率是多少？',
          steps: [
            'P(正面) = 1/2。',
            'P(掷出 6 点) = 1/6。',
            '相乘：(1/2) × (1/6) = 1/12（约 8.3%）。'
          ]
        },
        quickCheck: {
          q: '袋子里有 3 个红球、2 个蓝球和 5 个绿球。抽到绿球的概率是多少？',
          options: ['1/5', '1/2', '3/10'],
          note: '总共 10 个球，绿球 5 个：5 ÷ 10 = 1/2（50%）。'
        }
      },
      'sci-cells': {
        duration: '约 5 分钟',
        title: '植物细胞与动物细胞',
        summary: '认识主要细胞器，找出植物细胞特有的三大结构。',
        concepts: [
          '细胞核是控制中心，储存遗传物质 DNA。',
          '线粒体将食物能量转化为动植物细胞均可利用的能量（ATP）。',
          '植物细胞特有：坚硬的细胞壁、叶绿体（光合作用）和中央大液泡。'
        ],
        diagramReplacements: [
          ['Plant Cell (Wall + Chloroplasts)', '植物细胞（含细胞壁与叶绿体）'],
          ['Animal Cell (Flexible Membrane)', '动物细胞（仅有细胞膜）']
        ],
        example: {
          prompt: '学生在显微镜下看到一个有着规则方框外缘和绿色椭圆结构的细胞，它是植物细胞还是动物细胞？',
          steps: [
            '规则方框状的厚外缘是细胞壁。',
            '绿色的椭圆结构是含有叶绿素的叶绿体。',
            '只有植物细胞（及部分藻类）同时拥有这两者，所以是植物细胞。'
          ]
        },
        quickCheck: {
          q: '植物细胞中利用阳光制造养分的细胞器是什么？',
          options: ['细胞核', '叶绿体', '细胞膜'],
          note: '叶绿体利用阳光、水和二氧化碳进行光合作用。'
        }
      },
      'sci-newton': {
        duration: '约 6 分钟',
        title: '牛顿三大运动定律',
        summary: '理解惯性、F = ma 以及大小相等方向相反的作用力与反作用力。',
        concepts: [
          '第一定律（惯性定律）：不受外力（或合外力为零）时，静止的物体保持静止，运动的物体保持匀速直线运动。',
          '第二定律（F = m × a）：力越大加速度越大；相同的力下，质量越大加速度越小。',
          '第三定律：每一个作用力都有一个大小相等、方向相反的反作用力。'
        ],
        diagramReplacements: [
          ['10 N push', '10 N 推力'],
          ['Acceleration = 5 m/s² →', '加速度 = 5 m/s² →']
        ],
        example: {
          prompt: '要让一个 4 kg 的足球包产生 3 m/s² 的加速度，需要多大的合外力？',
          steps: [
            '应用牛顿第二定律：F = m × a。',
            '代入数值：F = 4 kg × 3 m/s²。',
            '计算结果：F = 12 牛顿（12 N）。'
          ]
        },
        quickCheck: {
          q: '当你从滑板上跳向前方时，滑板会向后滑行。这主要体现了哪条定律？',
          options: ['牛顿第一定律', '牛顿第二定律', '牛顿第三定律'],
          note: '你的脚给滑板向后的作用力，滑板同时给你向前的反作用力。'
        }
      },
      'sci-water-cycle': {
        duration: '约 5 分钟',
        title: '水循环与天气现象',
        summary: '追踪水的旅程：蒸发、凝结成云、降水并汇流回大自然。',
        concepts: [
          '蒸发：太阳的热量让地表液态水变成看不见的水蒸气。',
          '凝结：上升的水蒸气遇冷变成微小液滴，形成云。',
          '降水：云中液滴汇聚变重后，在重力作用下形成雨、雪、雨夹雪或冰雹落下。'
        ],
        diagramReplacements: [
          ['Evaporation ↑', '蒸发 ↑'],
          ['Precipitation ↓', '降水 ↓'],
          ['Condensation', '凝结成云']
        ],
        example: {
          prompt: '为什么炎热的夏天，冰水瓶的外壁会出现很多小水珠？',
          steps: [
            '瓶子周围的暖空气中含有看不见的水蒸气。',
            '水蒸气接触到冰冷的瓶壁后失去热量、温度降低。',
            '水蒸气凝结成液态小水珠附着在瓶身外壁。'
          ]
        },
        quickCheck: {
          q: '驱动地球水循环中“蒸发”过程的主要能量来源是什么？',
          options: ['月球', '太阳', '海洋潮汐'],
          note: '太阳能加热地表水，使液态水分子蒸发成水蒸气。'
        }
      },
      'sci-atoms': {
        duration: '约 5 分钟',
        title: '原子与元素周期表',
        summary: '了解质子、中子和电子如何构成你身边的每一种元素。',
        concepts: [
          '质子（+）和中子（0）紧密聚集在中心的原子核内。',
          '电子（−）在原子核外的能级轨道上运动。',
          '原子序数等于质子数，它唯一决定了这是哪一种元素。'
        ],
        diagramReplacements: [
          ['Proton (+): sets identity', '质子（+）：决定元素种类'],
          ['Neutron (0): adds mass', '中子（0）：增加原子质量'],
          ['Electron (−): bonds atoms', '电子（−）：参与化学成键']
        ],
        example: {
          prompt: '碳的原子序数是 6，质量数是 12，它有多少个中子？',
          steps: [
            '原子序数 = 6，因此碳原子有 6 个质子。',
            '质量数 = 质子数 + 中子数 = 12。',
            '中子数 = 12 − 6 = 6 个中子。'
          ]
        },
        quickCheck: {
          q: '下列哪种亚原子粒子带负电荷？',
          options: ['质子', '中子', '电子'],
          note: '电子带负电（−），在原子核外运动。'
        }
      },
      'ela-thesis': {
        duration: '约 5 分钟',
        title: '写出有力的中心论点（Thesis）',
        summary: '把宽泛的话题变成明确、可争辩且带理由的核心观点。',
        concepts: [
          '中心论点通常是一句放在引言段结尾的话，清晰表达整篇文章的核心立场。',
          '强论点公式 = 明确观点 + 因为（because）+ 核心理由。',
          '避免只是宣告主题（“本文将介绍……”）或写出毫无争议的纯事实。'
        ],
        diagramReplacements: [
          ['Arguable Claim', '可争辩观点'],
          ['"because"', '“因为”'],
          ['Key Reasons', '核心理由']
        ],
        example: {
          prompt: '把这句较弱的论点升级：“学校应该延长午餐时间。”',
          steps: [
            '弱论点：“学校应该延长午餐时间。”（缺乏具体理由。）',
            '追问为什么：营养更均衡、减少狼吞虎咽的压力、下午上课精力更集中。',
            '强论点：“初中应该将午餐时间延长 15 分钟，因为这样能让学生吃得更健康、减轻心理压力，并在下午的课堂上更专注。”'
          ]
        },
        quickCheck: {
          q: '下列哪一句话是最有力的中心论点？',
          options: [
            '这篇文章是关于电子游戏的。',
            '电子游戏发明于 20 世纪 70 年代。',
            '解谜类游戏能通过鼓励不断试错，帮助学生提升解决问题的能力。'
          ],
          note: '它既有可以讨论的明确立场，又解释了背后的原因。'
        }
      },
      'ela-figurative': {
        duration: '约 5 分钟',
        title: '常见修辞手法工具箱',
        summary: '轻松识别并运用明喻、暗喻、拟人和夸张。',
        concepts: [
          '明喻（Simile）：用 “like” 或 “as” 比较两种不同事物（如“快得像闪电”）。',
          '暗喻（Metaphor）：直接说某物“就是”另一物（如“教室像个冰窖/教室就是冰窖”）。',
          '拟人（Personification）：赋予非人类事物人的动作或情感（如“风在低语”）。',
          '夸张（Hyperbole）：为了表达效果而故意放大事实（如“我有一百万份作业”）。'
        ],
        diagramReplacements: [
          ['Simile', '明喻'],
          ['"quiet <strong>as</strong> a mouse"', '“安静<strong>得像</strong>小老鼠”'],
          ['Metaphor', '暗喻'],
          ['"time <strong>is</strong> a thief"', '“时间<strong>是</strong>小偷”'],
          ['Personification', '拟人'],
          ['"trees <strong>danced</strong>"', '“大树在<strong>跳舞</strong>”'],
          ['Hyperbole', '夸张'],
          ['"walked <strong>forever</strong>"', '“走了<strong>一万年</strong>”']
        ],
        example: {
          prompt: '判断这句话用了什么修辞：“闹钟冲我大声尖叫，叫我起床。”',
          steps: [
            '检查有没有 “like” 或 “as”：没有，不是明喻。',
            '闹钟不会真的尖叫，“尖叫”是人类的动作。',
            '答案：拟人（Personification）。'
          ]
        },
        quickCheck: {
          q: '“去完图书馆后，她的书包重得有一吨。”这句运用了什么修辞？',
          options: ['明喻', '夸张', '押头韵'],
          note: '书包不可能真的重 2000 磅，这是夸张写法。'
        }
      },
      'ela-plot': {
        duration: '约 5 分钟',
        title: '记叙文情节结构图',
        summary: '理清好故事如何铺垫冲突、推向高潮并最终化解。',
        concepts: [
          '开端（Exposition）：介绍人物、背景和基本冲突。',
          '发展（Rising action）：层层障碍让紧张感不断升级。',
          '高潮（Climax）：冲突最激烈、命运转折的关键一刻；随后经回落走向结局。'
        ],
        diagramReplacements: [
          ['Exposition', '开端'],
          ['Rising', '发展'],
          ['Climax', '高潮'],
          ['Falling', '回落'],
          ['Resolution', '结局']
        ],
        example: {
          prompt: '一位紧张的跑步选手起跑摔倒，第三圈奋力追上，冲刺时反超对手，赛后喘气并与对手握手。',
          steps: [
            '发展：起跑摔倒后在第 3 圈奋力追赶。',
            '高潮：终点线前惊险反超对手。',
            '结局：喘口气并与对手握手致意。'
          ]
        },
        quickCheck: {
          q: '故事结构中哪一部分负责介绍主要人物和故事背景？',
          options: ['开端（Exposition）', '高潮（Climax）', '回落（Falling action）'],
          note: '开端交代“谁、在哪里、发生了什么冲突”。'
        }
      },
      'ela-race': {
        duration: '约 5 分钟',
        title: '引用文本证据（RACE 策略）',
        summary: '用原文引句作为铁证，写出更有说服力的阅读理解简答。',
        concepts: [
          'R — Restate：重述问题，将其改写为陈述句。',
          'A — Answer：完整清晰地回答问题各部分。',
          'C — Cite：用引号引用具体原文并加引导语（如“根据文本……”）。',
          'E — Explain：解释这句引用为什么能证明你的答案。'
        ],
        diagramReplacements: [
          ['Restate', '重述问题'],
          ['Answer', '回答问题'],
          ['Cite Quote', '引用证据'],
          ['Explain', '解释说明']
        ],
        example: {
          prompt: '问题：为什么玛雅打开信之前犹豫了？',
          steps: [
            'R+A：玛雅在拆信前犹豫，是因为她担心里面是坏消息。',
            'C：在第 3 段中，作者写道：“她盯着邮戳和寄信地址，双手微微颤抖。”',
            'E：双手颤抖表现出她的紧张，证明她害怕看到信里的内容。'
          ]
        },
        quickCheck: {
          q: '在 RACE 写作法中，引用原文（C）之后紧接着应该做什么？',
          options: ['直接结束段落', '解释引文如何支持你的答案', '逐字抄写题目'],
          note: '务必加上“解释（E）”，将证据与你的观点紧密连接。'
        }
      },
      'soc-rivers': {
        duration: '约 5 分钟',
        title: '古埃及与美索不达米亚文明',
        summary: '了解为什么早期人类文明都诞生在肥沃的大河流域。',
        concepts: [
          '河流带来淡水、季节性泛滥沉积的肥沃淤泥，以及便利的水上贸易通道。',
          '美索不达米亚（“两河之间的土地”）位于底格里斯河与幼发拉底河流域，使用楔形文字。',
          '古埃及诞生于尼罗河沿岸，使用象形文字，统治者称为法老。'
        ],
        diagramReplacements: [
          ['Feature', '对比项'],
          ['Mesopotamia', '美索不达米亚'],
          ['Ancient Egypt', '古埃及'],
          ['River(s)', '河流'],
          ['Tigris &amp; Euphrates', '底格里斯河与幼发拉底河'],
          ['Nile River', '尼罗河'],
          ['Writing', '文字'],
          ['Cuneiform (clay tablets)', '楔形文字（泥板）'],
          ['Hieroglyphics (papyrus)', '象形文字（莎草纸）'],
          ['Flooding', '洪水周期'],
          ['Unpredictable', '不可预测'],
          ['Predictable yearly cycle', '每年规律泛滥']
        ],
        example: {
          prompt: '尼罗河规律的泛滥如何帮助古埃及发展农业？',
          steps: [
            '每年尼罗河都会按可预测的周期定期泛滥。',
            '洪水退去后，河岸留下富含养分的深色淤泥。',
            '农民在肥沃土壤中耕种，粮食盈余养活了繁荣的城市。'
          ]
        },
        quickCheck: {
          q: '哪一种文字是用芦苇笔刻压在美索不达米亚湿泥板上的？',
          options: ['象形文字', '楔形文字', '拉丁文'],
          note: '楔形文字在泥板上压出尖锐的楔形笔画。'
        }
      },
      'soc-branches': {
        duration: '约 6 分钟',
        title: '美国政府的三权分立',
        summary: '理解立法、行政、司法三大分支如何相互制衡、防止专权。',
        concepts: [
          '立法权（国会：参议院 + 众议院）负责制定法律。',
          '行政权（总统 + 内阁）负责执行和落实法律。',
          '司法权（最高法院 + 联邦法院）负责解释法律并审查是否符合宪法。'
        ],
        diagramReplacements: [
          ['Legislative', '立法分支'],
          ['Makes laws', '制定法律'],
          ['Executive', '行政分支'],
          ['Enforces laws', '执行法律'],
          ['Judicial', '司法分支'],
          ['Interprets laws', '解释法律'],
          ['← Checks &amp; Balances keep power shared →', '← 相互制衡，权力共享 →']
        ],
        example: {
          prompt: '如果国会通过了一项总统不同意的法案，总统可以使用什么制衡手段？',
          steps: [
            '总统可以否决（veto）该法案。',
            '国会也可以反制：在参众两院同时以三分之二以上票数推翻否决。',
            '这种双向制约就是“三权制衡”机制。'
          ]
        },
        quickCheck: {
          q: '哪一个政府分支负责解释法律并判定其是否违宪？',
          options: ['行政分支', '立法分支', '司法分支'],
          note: '以最高法院为首的司法分支拥有法律解释权和违宪审查权。'
        }
      },
      'soc-climate': {
        duration: '约 4 分钟',
        title: '纬度与地球气候带',
        summary: '了解距离赤道的远近如何塑造全球截然不同的气候。',
        concepts: [
          '纬线呈东西方向延伸，用来度量距赤道（0°）向北或向南的距离。',
          '赤道附近全年阳光直射，形成炎热的热带气候。',
          '两极附近阳光斜射严重，形成寒冷的寒带气候；两者之间是温带。'
        ],
        diagramReplacements: [
          ['Polar (Cold, 66°–90°)', '寒带（66°–90° 寒冷）'],
          ['Temperate (4 seasons)', '温带（四季分明）'],
          ['Tropical (Equator 0°)', '热带（赤道 0°）'],
          ['Same bands repeat South', '南半球同样对称分布']
        ],
        example: {
          prompt: '为什么厄瓜多尔首都基多就在赤道附近，气候却很凉爽？',
          steps: [
            '纬度是影响气候的首要因素，但海拔高度同样重要。',
            '基多位于高耸的安第斯山脉上（海拔约 9,350 英尺）。',
            '海拔越高空气越稀薄，气温就越低。'
          ]
        },
        quickCheck: {
          q: '哪一条假想线位于北纬/南纬 0°？',
          options: ['本初子午线', '赤道', '北回归线'],
          note: '赤道是 0° 纬线；本初子午线是 0° 经线。'
        }
      },
      'soc-econ': {
        duration: '约 5 分钟',
        title: '供给、需求与机会成本',
        summary: '看看当买家想要更多或更少商品时，价格如何随之波动。',
        concepts: [
          '供给（Supply）：卖方在某一价格下愿意提供的商品数量。',
          '需求（Demand）：买方在某一价格下愿意且有能力购买的数量。',
          '机会成本（Opportunity Cost）：做出选择时，你所放弃的次优选项的价值。'
        ],
        diagramReplacements: [
          ['Supply', '供给'],
          ['Demand', '需求'],
          ['Equilibrium', '均衡价格'],
          ['Price', '价格'],
          ['Quantity', '数量']
        ],
        example: {
          prompt: '你有 $15，在买电影票和买新书之间选了电影票。机会成本是什么？',
          steps: [
            '看你放弃了什么：你没有选择的那个最佳替代方案。',
            '因此机会成本是那本新书（而不仅仅是花掉的 $15 本身）。'
          ]
        },
        quickCheck: {
          q: '如果一款热门球鞋突然全网断货但需求依然旺盛，它的二手价格通常会？',
          options: ['跌到零', '上涨', '永远不变'],
          note: '供不应求（低供给 + 高需求）会推高价格。'
        }
      },
      'math-integers': {
        duration: '约 5 分钟',
        title: '整数、绝对值与数轴',
        summary: '比较正数和负数、衡量距零点的距离，并熟练进行整数加减。',
        concepts: [
          '整数包含所有自然数、它们的相反数（负数）和 0：{..., −3, −2, −1, 0, 1, 2, 3, ...}。',
          '在水平数轴上，越靠右的数永远越大（因此 −2 > −7）。',
          '绝对值 |n| 表示到 0 的距离，结果永远大于或等于 0：|−5| = 5 且 |5| = 5。',
          '减去一个负数等于加上它的相反数（正数）：a − (−b) = a + b。'
        ],
        diagramReplacements: [
          ['|−3| = 3 units', '|−3| = 3 个单位'],
          ['|3| = 3 units', '|3| = 3 个单位']
        ],
        example: {
          prompt: '黎明时气温是 −4°C，到中午上升了 9°C。中午气温是多少？',
          steps: [
            '在数轴上从 −4 出发。',
            '温度上升就是加上正数 9：−4 + 9。',
            '向右移动 4 格到达 0，再向右移动 5 格到达 5°C。'
          ]
        },
        quickCheck: {
          q: '下列哪一个说法是正确的？',
          options: ['−8 > −3', '|−6| = −6', '−2 > −9'],
          note: '在数轴上 −2 比 −9 更靠右，所以 −2 更大。'
        }
      },
      'math-geometry': {
        duration: '约 6 分钟',
        title: '立体图形体积与公式',
        summary: '用清晰的底面积 × 高思路计算棱柱、圆柱和圆锥的体积。',
        concepts: [
          '体积衡量立体图形内部占据的三维空间（单位为立方，如 cm³ 或 ft³）。',
          '对于棱柱和圆柱：体积 = 底面积 × 高（V = B × h）。',
          '圆柱体积公式：V = πr²h（取 π ≈ 3.14）。',
          '等底等高的圆锥体积恰好是圆柱的三分之一：V = (1/3)πr²h。'
        ],
        diagramReplacements: [
          ['Cylinder: V = πr²h', '圆柱：V = πr²h'],
          ['Cone: V = (1/3)πr²h', '圆锥：V = (1/3)πr²h'],
          ['Prism: V = l × w × h', '长方体：V = 长×宽×高']
        ],
        example: {
          prompt: '求一个半径 r = 3 cm、高 h = 10 cm 的圆柱形罐头近似体积（π ≈ 3.14）。',
          steps: [
            '写出公式：V = πr²h。',
            '先计算半径平方：r² = 3² = 9。',
            '相乘得：V ≈ 3.14 × 9 × 10 = 282.6 cm³。'
          ]
        },
        quickCheck: {
          q: '一个圆柱体积是 90 cm³，与它等底等高的圆锥体积是多少？',
          options: ['30 cm³', '45 cm³', '270 cm³'],
          note: '圆锥体积是等底等高圆柱的 1/3：90 ÷ 3 = 30 cm³。'
        }
      },
      'sci-energy': {
        duration: '约 5 分钟',
        title: '势能与动能',
        summary: '看懂储存的能量如何转化为运动能量，并且总能量守恒。',
        concepts: [
          '势能（PE）是因位置或形变而储存的能量（如山顶的雪橇）。',
          '动能（KE）是物体运动具有的能量：KE = ½ × 质量 × 速度²。',
          '因为速度是平方项，速度加倍会让动能变成原来的 4 倍！',
          '能量守恒定律：能量既不能凭空产生，也不会凭空消失，只会从一种形式转化为另一种形式。'
        ],
        diagramReplacements: [
          ['Max PE', '最大势能 PE'],
          ['Max KE (Fastest)', '最大动能 KE（最快）'],
          ['PE + KE Mix', '势能+动能转化中']
        ],
        example: {
          prompt: '一块 2 kg 的滑板以 4 m/s 的速度滑行，它的动能是多少？',
          steps: [
            '使用公式 KE = ½ × m × v²。',
            '先算速度平方：4² = 16。',
            '代入计算：KE = 0.5 × 2 × 16 = 16 焦耳（16 J）。'
          ]
        },
        quickCheck: {
          q: '忽略摩擦时，过山车冲到坡道最底部的一瞬间拥有：',
          options: ['最大势能', '最大动能', '总能量为零'],
          note: '在最低点，高度带来的势能已全部转化为速度带来的动能。'
        }
      },
      'sci-dna': {
        duration: '约 6 分钟',
        title: 'DNA、基因与旁氏表（遗传）',
        summary: '通过显性与隐性等位基因理解性状如何从父母遗传给后代。',
        concepts: [
          'DNA 携带生命的遗传指令；其中决定特定性状的片段叫做基因。',
          '同一基因的不同形式叫等位基因：显性（大写，如 B）会掩盖隐性（小写，如 b）。',
          '基因型是字母组合（BB、Bb、bb）；表现型是肉眼能看到的实际性状。',
          '旁氏表（Punnett Square）可以预测双亲后代各种基因型的概率。'
        ],
        diagramReplacements: [
          ['Cross: Bb × Bb (B = Brown, b = Blue)', '杂交组合：Bb × Bb（B=棕眼，b=蓝眼）']
        ],
        example: {
          prompt: '在上面的 Bb × Bb 杂交中，后代表现出隐性性状（bb）的概率是多少？',
          steps: [
            '数出旁氏表总格子数：共 4 种等可能结果。',
            '数出全为小写字母（bb）的格子数：1 格。',
            '换算成百分比：1 ÷ 4 = 25%。'
          ]
        },
        quickCheck: {
          q: '如果 T（高茎）对 t（矮茎）为显性，基因型为 Tt 的植物会表现为：',
          options: ['矮茎', '高茎', '一半高一半矮'],
          note: '只要存在一个显性基因（T），就会掩盖隐性基因（t），表现为高茎。'
        }
      },
      'ela-grammar': {
        duration: '约 5 分钟',
        title: '从句、逗号与句子类型',
        summary: '灵活运用简单句、并列句和复合句，让英文写作更流畅。',
        concepts: [
          '独立分句（Independent clause）有主语和谓语，能单独构成完整句子。',
          '从属分句（Dependent clause）常以 because、although、when 开头，不能单独成句。',
          '并列句 = 两个独立分句用“逗号 + FANBOYS（For, And, Nor, But, Or, Yet, So）”连接。',
          '复合句 = 一个独立分句 + 至少一个从属分句。'
        ],
        diagramReplacements: [
          ['Sentence Type', '句子类型'],
          ['Pattern', '结构模式'],
          ['Example', '例句'],
          ['Simple', '简单句'],
          ['1 Independent', '1 个独立分句'],
          ['Compound', '并列句'],
          ['Ind., + FANBOYS + Ind.', '独立句, + FANBOYS + 独立句'],
          ['Complex', '复合句'],
          ['Dependent, + Ind.', '从句, + 独立句']
        ],
        example: {
          prompt: '修改这个连写病句：“The bell rang we hurried to our next class.”',
          steps: [
            '找出两个完整想法（独立分句）：“The bell rang” 和 “we hurried to our next class”。',
            '加上逗号和并列连词（如 so），或用句号拆分成两句。',
            '修改后：“The bell rang, so we hurried to our next class.”'
          ]
        },
        quickCheck: {
          q: '以下哪一项是从属分句（Dependent clause）？',
          options: ['The bus arrived early.', 'Although the sky looked dark', 'Leo grabbed his jacket.'],
          note: '它以 Although 开头，意思不完整，需要搭配主句。'
        }
      },
      'ela-author-purpose': {
        duration: '约 5 分钟',
        title: '作者意图（PIE）与叙事视角',
        summary: '快速判断文章写作目的，并区分第一、二、三人称视角。',
        concepts: [
          '说服（Persuade）：劝说读者同意某观点或采取行动（广告、议论文、演讲）。',
          '告知（Inform）：客观清晰地传递事实与知识（课本、科普文章、新闻）。',
          '娱乐（Entertain）：讲述生动有趣或感人的故事（小说、漫画、短篇故事）。',
          '叙事视角（POV）：第一人称（I/we）、第二人称（you）、第三人称（he/she/they）。'
        ],
        diagramReplacements: [
          ['P — Persuade', 'P — 说服 (Persuade)'],
          ['Change minds or actions', '影响观点或行动'],
          ['I — Inform', 'I — 告知 (Inform)'],
          ['Share facts &amp; explain', '讲解事实与知识'],
          ['E — Entertain', 'E — 娱乐 (Entertain)'],
          ['Tell a story for enjoyment', '讲故事带来乐趣']
        ],
        example: {
          prompt: '判断意图与视角：“我们应该在公园种植本土花卉，因为蜜蜂需要栖息地。”',
          steps: [
            '代词线索：“我们”表明使用第一人称视角。',
            '目的线索：“应该……因为……”呼吁读者认同并行动。',
            '答案：意图 = 说服（Persuade）；视角 = 第一人称。'
          ]
        },
        quickCheck: {
          q: '一篇解释火山如何喷发的科普文章，主要写作目的是：',
          options: ['说服（Persuade）', '告知（Inform）', '娱乐（Entertain）'],
          note: '客观解释事实的文章主要用于告知读者。'
        }
      },
      'soc-greece-rome': {
        duration: '约 5 分钟',
        title: '古希腊与古罗马',
        summary: '对比雅典直接民主与罗马共和制——现代政府制度的两大源头。',
        concepts: [
          '古雅典实行直接民主：公民在公民大会上亲自为每项法律投票。',
          '罗马共和国实行代议制共和：公民选举元老和官员代表自己投票立法。',
          '罗马留下了成文法（十二铜表法）、高架引水渠、道路网与混凝土建筑等遗产。',
          '古希腊孕育了哲学、戏剧、奥林匹克运动会与早期几何学。'
        ],
        diagramReplacements: [
          ['Feature', '对比项'],
          ['Ancient Athens (Greece)', '古雅典（希腊）'],
          ['Roman Republic', '罗马共和国'],
          ['Voting Style', '投票方式'],
          ['Direct democracy (vote on laws)', '直接民主（亲自表决）'],
          ['Republic (elect representatives)', '共和制（选举代表）'],
          ['Key Legacy', '主要遗产'],
          ['Philosophy, Olympics, theater', '哲学、奥运、戏剧'],
          ['Written laws, roads, aqueducts', '成文法、道路、引水渠'],
          ['Shared Limit', '共同局限'],
          ['Not all residents could vote', '并非所有居民都有投票权']
        ],
        example: {
          prompt: '哪一种古代制度更接近今天拥有数百万选民的现代国家？',
          steps: [
            '数百万人不可能聚集在一个广场对每部法律逐一表决。',
            '由选举出的代表替社区辩论和立法更现实高效。',
            '因此罗马共和国模式更接近现代代议制民主。'
          ]
        },
        quickCheck: {
          q: '在下列哪种制度中，公民亲自对每一项法律投票？',
          options: ['直接民主（雅典）', '代议制共和（罗马）', '绝对君主制'],
          note: '雅典公民在公民大会上亲自投票决定公共事务。'
        }
      },
      'soc-industrial': {
        duration: '约 6 分钟',
        title: '工业革命',
        summary: '探索蒸汽机、工厂与铁路如何彻底改变工作、城市与日常生活。',
        concepts: [
          '18 世纪末始于英国，得益于丰富的煤炭、河流、贸易网络与新发明。',
          '蒸汽机驱动纺织厂、铁路与轮船，极大提升了生产与运输速度。',
          '城市化（Urbanization）：数百万人离开农村涌入城市寻找工厂工作。',
          '商品变得更便宜，但也带来了工时长、条件差的问题，进而催生工会与劳动法改革。'
        ],
        diagramReplacements: [
          ['Steam &amp; Coal', '蒸汽与煤炭'],
          ['Factories', '工厂化'],
          ['Mass goods', '大规模生产'],
          ['Urbanization', '城市化'],
          ['Cities grow', '城市扩张'],
          ['Reforms', '社会改革'],
          ['Labor laws', '劳动法规']
        ],
        example: {
          prompt: '铁路在工业革命期间如何改变了经济？',
          steps: [
            '火车将煤炭、棉花等原料更快运送到工厂。',
            '成品能以更低成本运往远方城市，扩大了市场。',
            '更多人能跨地区找工作，加速了城市扩张。'
          ]
        },
        quickCheck: {
          q: '“城市化（Urbanization）”是什么意思？',
          options: ['重新回到农村务农', '人口为工作迁入城市导致的城市快速扩张', '建造蒸汽船'],
          note: '城市化指人口从乡村向不断扩张的城市集中。'
        }
      }
    },

    es: {
      'math-ratios': {
        duration: '5 min',
        title: 'Razones, tasas y precio unitario',
        summary: 'Compara dos cantidades con claridad y encuentra la mejor oferta usando tasas unitarias.',
        concepts: [
          'Una razón compara dos cantidades: a:b, "a a b" o a/b.',
          'Las razones equivalentes se mantienen iguales si multiplicas o divides ambos números por el mismo valor.',
          'Una tasa unitaria compara una cantidad con exactamente 1 unidad (por ejemplo, millas por 1 hora).'
        ],
        diagramReplacements: [
          ['Ratio 2 : 3 (Blueberries to Strawberries)', 'Razón 2 : 3 (Arándanos a Fresas)'],
          ['Blue (2)', 'Aránd. (2)'],
          ['Straw (3)', 'Fresas (3)']
        ],
        example: {
          prompt: 'El paquete A tiene 4 cuadernos por $6.00. El B tiene 6 cuadernos por $8.40. ¿Cuál conviene más?',
          steps: [
            'Precio unitario del paquete A: $6.00 ÷ 4 = $1.50 por cuaderno.',
            'Precio unitario del paquete B: $8.40 ÷ 6 = $1.40 por cuaderno.',
            'Compara: $1.40 < $1.50, así que el paquete B ahorra $0.10 por cuaderno.'
          ]
        },
        quickCheck: {
          q: 'Un auto recorre 180 millas en 3 horas. ¿Cuál es la tasa unitaria?',
          options: ['45 millas por hora', '60 millas por hora', '90 millas por hora'],
          note: '180 millas ÷ 3 horas = 60 millas por 1 hora.'
        }
      },
      'math-equations': {
        duration: '6 min',
        title: 'Ecuaciones de dos pasos',
        summary: 'Usa operaciones inversas para mantener el equilibrio y despejar la variable.',
        concepts: [
          'Piensa en la ecuación como una balanza: lo que haces en un lado debes hacerlo en el otro.',
          'Primero deshaz la suma o resta; luego deshaz la multiplicación o división.',
          'Comprueba siempre sustituyendo tu resultado en la ecuación original.'
        ],
        diagramReplacements: [
          ['Subtract 3 from both sides → 2x = 8 → x = 4', 'Resta 3 en ambos lados → 2x = 8 → x = 4']
        ],
        example: {
          prompt: 'Resuelve para x: 3x − 5 = 16',
          steps: [
            'Suma 5 en ambos lados: 3x = 21.',
            'Divide ambos lados entre 3: x = 7.',
            'Comprueba: 3(7) − 5 = 21 − 5 = 16. ¡Correcto!'
          ]
        },
        quickCheck: {
          q: '¿Cuál es el valor de x en 2x + 4 = 14?',
          options: ['x = 5', 'x = 7', 'x = 9'],
          note: 'Resta 4 para obtener 2x = 10, luego divide entre 2: x = 5.'
        }
      },
      'math-pythagorean': {
        duration: '6 min',
        title: 'Teorema de Pitágoras',
        summary: 'Encuentra cualquier lado faltante de un triángulo rectángulo con a² + b² = c².',
        concepts: [
          'Solo funciona en triángulos rectángulos (tienen un ángulo de 90°).',
          'Los dos lados más cortos que forman el ángulo recto son los catetos (a y b).',
          'El lado más largo, opuesto al ángulo de 90°, es la hipotenusa (c).'
        ],
        diagramReplacements: [['c = 5 (hypotenuse)', 'c = 5 (hipotenusa)']],
        example: {
          prompt: 'Un triángulo rectángulo tiene catetos de 6 cm y 8 cm. ¿Cuánto mide la hipotenusa c?',
          steps: [
            'Escribe la fórmula: a² + b² = c².',
            'Sustituye: 6² + 8² = c² → 36 + 64 = 100 = c².',
            'Raíz cuadrada en ambos lados: c = √100 = 10 cm.'
          ]
        },
        quickCheck: {
          q: 'Si c = 13 y a = 5 en un triángulo rectángulo, ¿cuánto vale b?',
          options: ['8', '12', '14'],
          note: '25 + b² = 169 → b² = 144 → b = 12.'
        }
      },
      'math-probability': {
        duration: '5 min',
        title: 'Probabilidad y eventos compuestos',
        summary: 'Mide qué tan probable es un suceso desde 0 (imposible) hasta 1 (seguro).',
        concepts: [
          'Probabilidad teórica = casos favorables ÷ total de casos igualmente posibles.',
          'Puede expresarse como fracción, decimal o porcentaje.',
          'Para dos eventos independientes: P(A y B) = P(A) × P(B).'
        ],
        diagramReplacements: [
          ['Impossible', 'Imposible'],
          ['Equally Likely', 'Igual prob.'],
          ['Certain', 'Seguro']
        ],
        example: {
          prompt: 'Lanzas una moneda justa y un dado de 6 caras. ¿Probabilidad de Cara Y un 6?',
          steps: ['P(Cara) = 1/2.', 'P(sacar 6) = 1/6.', 'Multiplica: (1/2) × (1/6) = 1/12 (aprox. 8.3%).']
        },
        quickCheck: {
          q: 'Una bolsa tiene 3 canicas rojas, 2 azules y 5 verdes. ¿Cuál es P(verde)?',
          options: ['1/5', '1/2', '3/10'],
          note: 'Total = 10 canicas. 5 verdes ÷ 10 = 1/2 (50%).'
        }
      },
      'sci-cells': {
        duration: '5 min',
        title: 'Células vegetales vs. animales',
        summary: 'Identifica los orgánulos principales y las tres estructuras propias de las plantas.',
        concepts: [
          'El núcleo es el centro de control que guarda el ADN.',
          'Las mitocondrias convierten alimento en energía útil (ATP).',
          'Las células vegetales tienen pared celular rígida, cloroplastos y una gran vacuola central.'
        ],
        diagramReplacements: [
          ['Plant Cell (Wall + Chloroplasts)', 'Célula vegetal (Pared + Cloroplastos)'],
          ['Animal Cell (Flexible Membrane)', 'Célula animal (Membrana flexible)']
        ],
        example: {
          prompt: 'Bajo el microscopio ves una célula cuadrada con estructuras verdes ovaladas. ¿Es vegetal o animal?',
          steps: ['El borde grueso y cuadrado es la pared celular.', 'Los óvalos verdes son cloroplastos.', 'Solo las células vegetales tienen ambos.']
        },
        quickCheck: {
          q: '¿Qué orgánulo fabrica alimento con luz solar en la célula vegetal?',
          options: ['Núcleo', 'Cloroplasto', 'Membrana celular'],
          note: 'Los cloroplastos realizan la fotosíntesis usando sol, agua y CO₂.'
        }
      },
      'sci-newton': {
        duration: '6 min',
        title: 'Leyes del movimiento de Newton',
        summary: 'Comprende la inercia, F = ma y las fuerzas de acción y reacción.',
        concepts: [
          '1.ª Ley (Inercia): Un objeto mantiene su estado de reposo o movimiento si no actúa una fuerza neta.',
          '2.ª Ley (F = m × a): Más fuerza da más aceleración; más masa da menos aceleración.',
          '3.ª Ley: A cada acción corresponde una reacción igual y opuesta.'
        ],
        diagramReplacements: [
          ['10 N push', 'Empuje 10 N'],
          ['Acceleration = 5 m/s² →', 'Aceleración = 5 m/s² →']
        ],
        example: {
          prompt: '¿Qué fuerza neta acelera una bolsa de 4 kg a 3 m/s²?',
          steps: ['Usa F = m × a.', 'Sustituye: F = 4 kg × 3 m/s².', 'Resultado: F = 12 Newtons (12 N).']
        },
        quickCheck: {
          q: 'Al saltar de una patineta, esta rueda hacia atrás. ¿Qué ley lo explica?',
          options: ['1.ª Ley de Newton', '2.ª Ley de Newton', '3.ª Ley de Newton'],
          note: 'Tu pie empuja la tabla atrás (acción) y ella te empuja adelante (reacción).'
        }
      },
      'sci-water-cycle': {
        duration: '5 min',
        title: 'El ciclo del agua y el clima',
        summary: 'Sigue el recorrido del agua: evaporación, condensación, precipitación y retorno.',
        concepts: [
          'Evaporación: El Sol convierte el agua líquida superficial en vapor.',
          'Condensación: El vapor sube, se enfría y forma gotitas que crean las nubes.',
          'Precipitación: Las gotas pesadas caen por gravedad como lluvia, nieve o granizo.'
        ],
        diagramReplacements: [
          ['Evaporation ↑', 'Evaporación ↑'],
          ['Precipitation ↓', 'Precipitación ↓'],
          ['Condensation', 'Condensación']
        ],
        example: {
          prompt: '¿Por qué aparecen gotitas fuera de una botella helada en un día caluroso?',
          steps: ['El aire tibio tiene vapor de agua invisible.', 'Al tocar la botella fría, el vapor pierde calor.', 'Se condensa en gotitas líquidas sobre la botella.']
        },
        quickCheck: {
          q: '¿Qué fuente de energía impulsa la evaporación en la Tierra?',
          options: ['La Luna', 'El Sol', 'Las mareas'],
          note: 'La energía solar calienta el agua para convertirla en vapor.'
        }
      },
      'sci-atoms': {
        duration: '5 min',
        title: 'Átomos y tabla periódica',
        summary: 'Aprende cómo protones, neutrones y electrones forman cada elemento.',
        concepts: [
          'Protones (+) y neutrones (0) están en el núcleo central.',
          'Los electrones (−) giran alrededor del núcleo en niveles de energía.',
          'El número atómico es la cantidad de protones y define qué elemento es.'
        ],
        diagramReplacements: [
          ['Proton (+): sets identity', 'Protón (+): define el elemento'],
          ['Neutron (0): adds mass', 'Neutrón (0): aporta masa'],
          ['Electron (−): bonds atoms', 'Electrón (−): forma enlaces']
        ],
        example: {
          prompt: 'El carbono tiene número atómico 6 y masa 12. ¿Cuántos neutrones tiene?',
          steps: ['Número atómico = 6 protones.', 'Masa = protones + neutrones = 12.', 'Neutrones = 12 − 6 = 6.']
        },
        quickCheck: {
          q: '¿Qué partícula subatómica tiene carga eléctrica negativa?',
          options: ['Protón', 'Neutrón', 'Electrón'],
          note: 'Los electrones tienen carga negativa (−) y rodean el núcleo.'
        }
      },
      'ela-thesis': {
        duration: '5 min',
        title: 'Cómo escribir una tesis sólida',
        summary: 'Convierte un tema vago en una afirmación debatible con razones claras.',
        concepts: [
          'La tesis es una oración clara que presenta tu argumento principal al final de la introducción.',
          'Fórmula: Afirmación debatible + porque + razones clave.',
          'Evita anunciar tu ensayo ("En este ensayo hablaré de...") o dar solo datos obvios.'
        ],
        diagramReplacements: [
          ['Arguable Claim', 'Afirmación'],
          ['"because"', '"porque"'],
          ['Key Reasons', 'Razones clave']
        ],
        example: {
          prompt: 'Mejora esta tesis débil: "Las escuelas deben dar más recreo/almuerzo."',
          steps: ['Débil: no dice por qué.', 'Pregunta ¿por qué importa?: mejor alimentación, menos estrés y mejor enfoque.', 'Fuerte: "Las escuelas deben añadir 15 minutos al almuerzo porque mejora la nutrición, reduce el estrés y ayuda a concentrarse en la tarde."']
        },
        quickCheck: {
          q: '¿Cuál de estas oraciones es la tesis más sólida?',
          options: ['Este ensayo trata sobre videojuegos.', 'Los videojuegos nacieron en los años 70.', 'Los juegos de lógica desarrollan la resolución de problemas al fomentar la prueba y error.'],
          note: 'Presenta una postura debatible y explica el porqué.'
        }
      },
      'ela-figurative': {
        duration: '5 min',
        title: 'Lenguaje figurado',
        summary: 'Reconoce y usa símiles, metáforas, personificación e hipérboles.',
        concepts: [
          'Símil: compara usando "como" o "cual" ("rápido como un rayo").',
          'Metáfora: dice directamente que algo ES otra cosa ("el tiempo es un ladrón").',
          'Personificación: da rasgos humanos a objetos ("el viento susurró").',
          'Hipérbole: exageración intencional ("tengo un millón de tareas").'
        ],
        diagramReplacements: [
          ['Simile', 'Símil'],
          ['Metaphor', 'Metáfora'],
          ['Personification', 'Personificación'],
          ['Hyperbole', 'Hipérbole']
        ],
        example: {
          prompt: 'Identifica el recurso: "El despertador me gritó para que me levantara."',
          steps: ['No usa "como" ni "cual", así que no es símil.', 'Un despertador no puede gritar literalmente.', 'Respuesta: Personificación.']
        },
        quickCheck: {
          q: '"Su mochila pesaba una tonelada después de la biblioteca." Es un ejemplo de:',
          options: ['Símil', 'Hipérbole', 'Aliteración'],
          note: 'Es una exageración clara (hipérbole).'
        }
      },
      'ela-plot': {
        duration: '5 min',
        title: 'Estructura narrativa (trama)',
        summary: 'Visualiza cómo una historia construye tensión hasta el clímax y la resolución.',
        concepts: [
          'Inicio/Exposición: presenta personajes, escenario y conflicto.',
          'Desarrollo: acumula obstáculos y tensión.',
          'Clímax: punto de giro máximo; luego acción descendente y desenlace.'
        ],
        diagramReplacements: [
          ['Exposition', 'Inicio'],
          ['Rising', 'Desarrollo'],
          ['Climax', 'Clímax'],
          ['Falling', 'Descenso'],
          ['Resolution', 'Desenlace']
        ],
        example: {
          prompt: 'Una corredora cae al inicio, remonta en la vuelta 3, supera a su rival en la meta y le estrecha la mano.',
          steps: ['Desarrollo: caer y remontar.', 'Clímax: el cierre en la meta.', 'Desenlace: respirar y dar la mano.']
        },
        quickCheck: {
          q: '¿Qué parte de la trama presenta los personajes y el escenario?',
          options: ['Inicio (Exposición)', 'Clímax', 'Acción descendente'],
          note: 'La exposición sitúa quién, dónde y qué conflicto comienza.'
        }
      },
      'ela-race': {
        duration: '5 min',
        title: 'Citar evidencia (Estrategia RACE)',
        summary: 'Escribe respuestas más sólidas respaldadas con citas directas del texto.',
        concepts: [
          'R — Restate: reformula la pregunta como afirmación.',
          'A — Answer: responde completamente lo que se pide.',
          'C — Cite: cita evidencia entre comillas.',
          'E — Explain: explica cómo tu cita prueba tu respuesta.'
        ],
        diagramReplacements: [
          ['Restate', 'Reformular'],
          ['Answer', 'Responder'],
          ['Cite Quote', 'Citar'],
          ['Explain', 'Explicar']
        ],
        example: {
          prompt: 'Pregunta: ¿Por qué dudó Maya antes de abrir la carta?',
          steps: ['R+A: Dudó porque temía malas noticias.', 'C: El texto dice: "Sus manos temblaban al mirar el remitente."', 'E: Temblar muestra nerviosismo y confirma su miedo.']
        },
        quickCheck: {
          q: 'En RACE, ¿qué debe ir justo después de citar una frase?',
          options: ['Terminar el párrafo', 'Explicar cómo apoya tu respuesta', 'Copiar la pregunta otra vez'],
          note: 'Siempre explica (E) la conexión entre evidencia y argumento.'
        }
      },
      'soc-rivers': {
        duration: '5 min',
        title: 'Antiguo Egipto y Mesopotamia',
        summary: 'Descubre por qué las primeras civilizaciones nacieron junto a grandes ríos.',
        concepts: [
          'Los ríos aportaron agua dulce, limo fértil y rutas comerciales.',
          'Mesopotamia creció entre el Tigris y el Éufrates; usaban escritura cuneiforme.',
          'Egipto creció junto al Nilo; usaban jeroglíficos y gobernaban faraones.'
        ],
        diagramReplacements: [
          ['Feature', 'Característica'],
          ['Ancient Egypt', 'Antiguo Egipto'],
          ['River(s)', 'Río(s)'],
          ['Nile River', 'Río Nilo'],
          ['Writing', 'Escritura'],
          ['Cuneiform (clay tablets)', 'Cuneiforme (arcilla)'],
          ['Hieroglyphics (papyrus)', 'Jeroglíficos (papiro)'],
          ['Flooding', 'Inundaciones'],
          ['Unpredictable', 'Impredecibles'],
          ['Predictable yearly cycle', 'Ciclo anual predecible']
        ],
        example: {
          prompt: '¿Cómo ayudaron las inundaciones del Nilo a Egipto?',
          steps: ['Ocurrían con un ciclo anual predecible.', 'Al retirarse dejaban limo muy fértil.', 'Permitían cosechas abundantes para sostener ciudades.']
        },
        quickCheck: {
          q: '¿Qué escritura se grababa en tablillas de arcilla en Mesopotamia?',
          options: ['Jeroglíficos', 'Cuneiforme', 'Latín'],
          note: 'La escritura cuneiforme usa marcas en forma de cuña sobre arcilla.'
        }
      },
      'soc-branches': {
        duration: '6 min',
        title: 'Tres poderes del gobierno de EE. UU.',
        summary: 'Observa cómo la separación de poderes evita que una rama domine a las demás.',
        concepts: [
          'Legislativo (Congreso): crea las leyes.',
          'Ejecutivo (Presidente y gabinete): aplica y hace cumplir las leyes.',
          'Judicial (Corte Suprema y tribunales): interpreta las leyes y la Constitución.'
        ],
        diagramReplacements: [
          ['Legislative', 'Legislativo'],
          ['Makes laws', 'Crea leyes'],
          ['Executive', 'Ejecutivo'],
          ['Enforces laws', 'Aplica leyes'],
          ['Judicial', 'Judicial'],
          ['Interprets laws', 'Interpreta leyes'],
          ['← Checks &amp; Balances keep power shared →', '← Frenos y contrapesos equilibran el poder →']
        ],
        example: {
          prompt: 'Si el Congreso aprueba una ley con la que el Presidente no concuerda, ¿qué puede hacer?',
          steps: ['El Presidente puede vetar (rechazar) el proyecto.', 'El Congreso puede anular el veto con 2/3 de votos en ambas cámaras.', 'Así funcionan los frenos y contrapesos.']
        },
        quickCheck: {
          q: '¿Qué poder interpreta las leyes y decide si son constitucionales?',
          options: ['Ejecutivo', 'Legislativo', 'Judicial'],
          note: 'El poder Judicial (encabezado por la Corte Suprema) interpreta las leyes.'
        }
      },
      'soc-climate': {
        duration: '4 min',
        title: 'Latitud y zonas climáticas',
        summary: 'Aprende cómo la distancia al Ecuador determina el clima del planeta.',
        concepts: [
          'Las líneas de latitud miden la distancia norte o sur respecto al Ecuador (0°).',
          'Cerca del Ecuador llega luz solar directa: clima tropical cálido.',
          'Cerca de los polos llega luz inclinada: clima polar frío; entre ambos, clima templado.'
        ],
        diagramReplacements: [
          ['Polar (Cold, 66°–90°)', 'Polar (Frío, 66°–90°)'],
          ['Temperate (4 seasons)', 'Templado (4 estaciones)'],
          ['Tropical (Equator 0°)', 'Tropical (Ecuador 0°)'],
          ['Same bands repeat South', 'Mismas zonas hacia el Sur']
        ],
        example: {
          prompt: '¿Por qué Quito tiene clima fresco estando en pleno Ecuador?',
          steps: ['La latitud importa, pero la altitud también.', 'Quito está en los Andes a gran altura.', 'A mayor altitud, aire más frío.']
        },
        quickCheck: {
          q: '¿Qué línea imaginaria se encuentra en 0° de latitud?',
          options: ['Meridiano de Greenwich', 'Ecuador', 'Trópico de Cáncer'],
          note: 'El Ecuador está en 0° de latitud; el meridiano principal es 0° de longitud.'
        }
      },
      'soc-econ': {
        duration: '5 min',
        title: 'Oferta, demanda y costo de oportunidad',
        summary: 'Descubre cómo cambian los precios según lo que ofrecen los vendedores y buscan los compradores.',
        concepts: [
          'Oferta: cantidad que los vendedores desean ofrecer a cierto precio.',
          'Demanda: cantidad que los compradores desean y pueden pagar.',
          'Costo de oportunidad: el valor de la mejor alternativa que dejas pasar al elegir.'
        ],
        diagramReplacements: [
          ['Supply', 'Oferta'],
          ['Demand', 'Demanda'],
          ['Equilibrium', 'Equilibrio'],
          ['Price', 'Precio'],
          ['Quantity', 'Cantidad']
        ],
        example: {
          prompt: 'Tienes $15 y compras una entrada de cine en vez de un libro. ¿Cuál es tu costo de oportunidad?',
          steps: ['Piensa en la mejor opción que NO elegiste.', 'El costo de oportunidad es el libro nuevo.']
        },
        quickCheck: {
          q: 'Si un tenis popular se agota mientras la demanda sigue alta, el precio de reventa suele:',
          options: ['Bajar a cero', 'Subir', 'Quedarse igual'],
          note: 'Poca oferta con mucha demanda hace subir los precios.'
        }
      },
      'math-integers': {
        duration: '5 min',
        title: 'Enteros, valor absoluto y recta numérica',
        summary: 'Compara números positivos y negativos, mide distancia al cero y suma/resta enteros.',
        concepts: [
          'Los enteros incluyen los números naturales, sus negativos y el cero: {..., −3, −2, −1, 0, 1, 2, 3, ...}.',
          'En una recta horizontal, el número más a la derecha SIEMPRE es mayor (−2 > −7).',
          'El valor absoluto |n| mide la distancia al 0 y nunca es negativo: |−5| = 5.',
          'Restar un negativo equivale a sumar su opuesto: a − (−b) = a + b.'
        ],
        diagramReplacements: [
          ['|−3| = 3 units', '|−3| = 3 unid.'],
          ['|3| = 3 units', '|3| = 3 unid.']
        ],
        example: {
          prompt: 'La temperatura era −4°C al amanecer y subió 9°C al mediodía. ¿Cuánto marca ahora?',
          steps: ['Empieza en −4.', 'Subir significa sumar 9: −4 + 9.', 'Avanza 4 hasta 0 y 5 más hasta 5°C.']
        },
        quickCheck: {
          q: '¿Qué afirmación es VERDADERA?',
          options: ['−8 > −3', '|−6| = −6', '−2 > −9'],
          note: '−2 está más a la derecha que −9 en la recta numérica.'
        }
      },
      'math-geometry': {
        duration: '6 min',
        title: 'Volumen de figuras 3D',
        summary: 'Calcula el espacio dentro de prismas, cilindros y conos con fórmulas de base y altura.',
        concepts: [
          'El volumen mide espacio 3D en unidades cúbicas (cm³, ft³).',
          'Prismas y cilindros: Volumen = Área de la base × altura (V = B × h).',
          'Cilindro: V = πr²h (usa π ≈ 3.14).',
          'Cono: exactamente un tercio de un cilindro igual: V = (1/3)πr²h.'
        ],
        diagramReplacements: [
          ['Cylinder: V = πr²h', 'Cilindro: V = πr²h'],
          ['Cone: V = (1/3)πr²h', 'Cono: V = (1/3)πr²h'],
          ['Prism: V = l × w × h', 'Prisma: V = l × a × h']
        ],
        example: {
          prompt: 'Calcula el volumen de un cilindro con r = 3 cm y h = 10 cm (π ≈ 3.14).',
          steps: ['Fórmula: V = πr²h.', 'Eleva r al cuadrado: 3² = 9.', 'Multiplica: 3.14 × 9 × 10 = 282.6 cm³.']
        },
        quickCheck: {
          q: 'Un cilindro mide 90 cm³. ¿Cuál es el volumen de un cono con igual radio y altura?',
          options: ['30 cm³', '45 cm³', '270 cm³'],
          note: '90 ÷ 3 = 30 cm³.'
        }
      },
      'sci-energy': {
        duration: '5 min',
        title: 'Energía potencial y cinética',
        summary: 'Sigue cómo la energía almacenada se transforma en movimiento conservando el total.',
        concepts: [
          'Energía potencial (EP): energía almacenada por posición o forma.',
          'Energía cinética (EC): energía del movimiento, EC = ½ × m × v².',
          'Si duplicas la velocidad, la energía cinética se cuadruplica.',
          'Conservación: la energía no se crea ni se destruye, solo cambia de forma.'
        ],
        diagramReplacements: [
          ['Max PE', 'Máx. EP'],
          ['Max KE (Fastest)', 'Máx. EC (Más rápido)'],
          ['PE + KE Mix', 'Mezcla EP + EC']
        ],
        example: {
          prompt: 'Una patineta de 2 kg avanza a 4 m/s. ¿Cuál es su energía cinética?',
          steps: ['Usa EC = ½ × m × v².', 'Primero: 4² = 16.', 'Multiplica: 0.5 × 2 × 16 = 16 Joules (16 J).']
        },
        quickCheck: {
          q: 'Al fondo de una montaña rusa (sin fricción), el carrito tiene:',
          options: ['Máxima energía potencial', 'Máxima energía cinética', 'Energía cero'],
          note: 'La energía potencial de la altura se volvió energía cinética.'
        }
      },
      'sci-dna': {
        duration: '6 min',
        title: 'ADN, genes y cuadro de Punnett',
        summary: 'Aprende cómo se heredan los rasgos con alelos dominantes y recesivos.',
        concepts: [
          'El ADN contiene las instrucciones genéticas; los genes codifican rasgos.',
          'Un alelo dominante (B) enmascara a uno recesivo (b).',
          'Genotipo es la pareja de letras (BB, Bb, bb); fenotipo es el rasgo visible.',
          'El cuadro de Punnett predice la probabilidad de cada genotipo.'
        ],
        diagramReplacements: [
          ['Cross: Bb × Bb (B = Brown, b = Blue)', 'Cruce: Bb × Bb (B = Café, b = Azul)']
        ],
        example: {
          prompt: 'En el cruce Bb × Bb, ¿qué porcentaje tendrá genotipo recesivo (bb)?',
          steps: ['Total de casillas: 4.', 'Casillas bb: 1.', '1 ÷ 4 = 25%.']
        },
        quickCheck: {
          q: 'Si T (alto) domina sobre t (bajo), ¿qué fenotipo tendrá Tt?',
          options: ['Bajo', 'Alto', 'Mitad y mitad'],
          note: 'Un alelo dominante (T) oculta al recesivo (t).'
        }
      },
      'ela-grammar': {
        duration: '5 min',
        title: 'Cláusulas, comas y tipos de oración',
        summary: 'Combina oraciones simples, compuestas y complejas para escribir con fluidez.',
        concepts: [
          'Una cláusula independiente tiene sujeto y verbo y funciona sola.',
          'Una cláusula dependiente empieza con "porque", "aunque", "cuando" y no funciona sola.',
          'Oración compuesta: dos independientes unidas por coma + conjunción (FANBOYS).',
          'Oración compleja: una independiente + al menos una dependiente.'
        ],
        diagramReplacements: [
          ['Sentence Type', 'Tipo'],
          ['Pattern', 'Estructura'],
          ['Example', 'Ejemplo'],
          ['Simple', 'Simple'],
          ['1 Independent', '1 Independiente'],
          ['Compound', 'Compuesta'],
          ['Complex', 'Compleja'],
          ['Dependent, + Ind.', 'Dependiente, + Ind.']
        ],
        example: {
          prompt: 'Corrige: "The bell rang we hurried to our next class."',
          steps: ['Separa las dos cláusulas independientes.', 'Añade coma + "so" (o un punto).', 'Resultado: "The bell rang, so we hurried to our next class."']
        },
        quickCheck: {
          q: '¿Cuál de estas es una cláusula dependiente?',
          options: ['The bus arrived early.', 'Although the sky looked dark', 'Leo grabbed his jacket.'],
          note: 'Inicia con "Although" y necesita otra cláusula para tener sentido completo.'
        }
      },
      'ela-author-purpose': {
        duration: '5 min',
        title: 'Propósito del autor (PIE) y punto de vista',
        summary: 'Identifica por qué escribe un autor y reconoce 1.ª, 2.ª y 3.ª persona.',
        concepts: [
          'Persuadir: convencer al lector de algo.',
          'Informar: compartir hechos de forma objetiva.',
          'Entretener: contar una historia para disfrutar.',
          'Punto de vista: 1.ª persona ("yo/nosotros"), 2.ª ("tú"), 3.ª ("él/ella/ellos").'
        ],
        diagramReplacements: [
          ['P — Persuade', 'P — Persuadir'],
          ['Change minds or actions', 'Cambiar opiniones o acciones'],
          ['I — Inform', 'I — Informar'],
          ['Share facts &amp; explain', 'Dar datos y explicar'],
          ['E — Entertain', 'E — Entretener'],
          ['Tell a story for enjoyment', 'Contar una historia']
        ],
        example: {
          prompt: 'Identifica propósito y POV: "Debemos plantar flores nativas porque las abejas las necesitan."',
          steps: ['"Debemos" usa 1.ª persona.', 'Intenta convencer al lector.', 'Propósito: Persuadir; POV: 1.ª persona.']
        },
        quickCheck: {
          q: 'Un artículo científico sobre volcanes se escribe principalmente para:',
          options: ['Persuadir', 'Informar', 'Entretener'],
          note: 'Los textos factuales buscan informar.'
        }
      },
      'soc-greece-rome': {
        duration: '5 min',
        title: 'Antigua Grecia y Roma',
        summary: 'Compara la democracia directa ateniense y la república romana.',
        concepts: [
          'Atenas practicaba democracia directa: los ciudadanos votaban leyes en persona.',
          'La República romana elegía representantes y senadores.',
          'Roma legó leyes escritas, carreteras, acueductos y arquitectura con concreto.',
          'Grecia legó filosofía, teatro y los Juegos Olímpicos.'
        ],
        diagramReplacements: [
          ['Feature', 'Característica'],
          ['Ancient Athens (Greece)', 'Atenas (Grecia)'],
          ['Roman Republic', 'República Romana'],
          ['Voting Style', 'Tipo de voto'],
          ['Direct democracy (vote on laws)', 'Democracia directa'],
          ['Republic (elect representatives)', 'República (representantes)'],
          ['Key Legacy', 'Legado clave'],
          ['Philosophy, Olympics, theater', 'Filosofía, Olimpia, teatro'],
          ['Written laws, roads, aqueducts', 'Leyes, vías, acueductos'],
          ['Shared Limit', 'Límite común'],
          ['Not all residents could vote', 'No todos podían votar']
        ],
        example: {
          prompt: '¿Qué sistema se parece más a un país moderno de millones de habitantes?',
          steps: ['Millones no pueden reunirse a votar cada ley.', 'Elegir representantes es más práctico.', 'La República romana es más parecida.']
        },
        quickCheck: {
          q: '¿En qué sistema votan los ciudadanos DIRECTAMENTE cada ley?',
          options: ['Democracia directa (Atenas)', 'República representativa (Roma)', 'Monarquía absoluta'],
          note: 'Los ciudadanos atenienses votaban directamente en la Asamblea.'
        }
      },
      'soc-industrial': {
        duration: '6 min',
        title: 'La Revolución Industrial',
        summary: 'Descubre cómo el vapor, las fábricas y el tren transformaron el trabajo y las ciudades.',
        concepts: [
          'Inició en Gran Bretaña a fines del siglo XVIII gracias al carbón, ríos y comercio.',
          'La máquina de vapor impulsó fábricas, ferrocarriles y barcos.',
          'Urbanización: millones se mudaron del campo a las ciudades buscando empleo.',
          'Las difíciles condiciones laborales dieron origen a sindicatos y leyes de protección.'
        ],
        diagramReplacements: [
          ['Steam &amp; Coal', 'Vapor y carbón'],
          ['Factories', 'Fábricas'],
          ['Mass goods', 'Prod. masiva'],
          ['Urbanization', 'Urbanización'],
          ['Cities grow', 'Crecen ciudades'],
          ['Reforms', 'Reformas'],
          ['Labor laws', 'Leyes laborales']
        ],
        example: {
          prompt: '¿Cómo cambiaron los ferrocarriles la economía?',
          steps: ['Llevaban materias primas rápido a las fábricas.', 'Distribuían productos más baratos.', 'Impulsaron el crecimiento urbano.']
        },
        quickCheck: {
          q: '¿Qué significa "urbanización"?',
          options: ['Volver al campo', 'Crecimiento rápido de las ciudades por migración laboral', 'Construir barcos de vapor'],
          note: 'Es el paso de población rural hacia ciudades en crecimiento.'
        }
      }
    }
  };

  const FLASHCARDS_I18N = {
    zh: {
      'fc-m1': { front: '单位比率（Unit Rate）', back: '将一个数量与恰好 1 个单位的另一数量作比较的比。', example: '例：2 小时行驶 120 英里 = 每小时 60 英里。' },
      'fc-m2': { front: '逆运算（Inverse Operations）', back: '能够相互抵消的一对相反运算（加与减、乘与除）。', example: '解 x + 7 = 15 时，两边同时减 7。' },
      'fc-m3': { front: '斜边（Hypotenuse）', back: '直角三角形中最长的一条边，位于 90° 角的正对面。', example: '在 a² + b² = c² 中用字母 c 表示。' },
      'fc-m4': { front: '质数（Prime Number）', back: '大于 1 且只有 1 和它本身两个因数的整数。', example: '例如：2, 3, 5, 7, 11, 13。' },
      'fc-m5': { front: '平均数 vs. 中位数', back: '平均数是总和除以个数；中位数是排序后居中的数。', example: '数组 [2, 3, 10]：平均数 = 5，中位数 = 3。' },
      'fc-m6': { front: '斜率（Slope, m）', back: '直线的陡峭程度，等于垂直变化量除以水平变化量（Δy ÷ Δx）。', example: '在 y = 3x + 2 中，斜率是 3。' },

      'fc-s1': { front: '叶绿体（Chloroplast）', back: '植物细胞中利用阳光、水和二氧化碳制造葡萄糖（光合作用）的细胞器。', example: '内含叶绿素，使叶片呈现绿色。' },
      'fc-s2': { front: '凝结（Condensation）', back: '水蒸气遇冷重新变成液态小水珠的物态变化。', example: '高空成云、清晨草叶上的露珠。' },
      'fc-s3': { front: '原子序数（Atomic Number）', back: '原子核内的质子数量，唯一决定元素种类。', example: '氧元素的原子序数永远是 8（8 个质子）。' },
      'fc-s4': { front: '惯性（Inertia）', back: '物体抵抗自身运动状态改变的性质（牛顿第一定律）。', example: '冰球在冰面上继续滑行直到摩擦力使其停下。' },
      'fc-s5': { front: '生产者（Producer）', back: '能够自己制造食物的生物，处于食物网的最底层。', example: '青草、橡树、海洋藻类。' },
      'fc-s6': { front: '自变量（Independent Variable）', back: '科学家在实验中主动改变、用来测试影响效果的唯一因素。', example: '测试不同光照时长对植物高度的影响。' },

      'fc-e1': { front: '中心论点（Thesis Statement）', back: '一句话清晰提出文章可争辩的主张及核心支撑理由。', example: '通常放在引言段的最后一句。' },
      'fc-e2': { front: '暗喻（Metaphor）', back: '不用 “like” 或 “as”，直接说一个事物“就是”另一个事物。', example: '例：“食堂简直是一个动物园。”' },
      'fc-e3': { front: '拟人（Personification）', back: '赋予非人类事物或概念以人的情感、思想或动作。', example: '例：“星星在夜空中眨着眼睛。”' },
      'fc-e4': { front: '高潮（Climax）', back: '故事情节中冲突最激烈、最关键的转折点。', example: '通常是主角直面最大挑战的时刻。' },
      'fc-e5': { front: '主题（Theme）', back: '作者在故事中探讨的核心人生道理或启示（不仅是话题）。', example: '话题：友谊；主题：真正的朋友在困境中伸出援手。' },
      'fc-e6': { front: '推断（Inference）', back: '结合文本线索与已有知识做出的合理猜测。', example: '沾满泥的靴子 + 雨伞 → 外面可能下雨了。' },

      'fc-h1': { front: '楔形文字（Cuneiform）', back: '世界上最早的文字之一，在美索不达米亚刻压于泥板上。', example: '使用芦苇笔压出楔形笔画。' },
      'fc-h2': { front: '纬度（Latitude）', back: '东西走向的假想线，用来衡量距离赤道（0°）的南北位置。', example: '决定了一个地区的气候带。' },
      'fc-h3': { front: '三权制衡（Checks & Balances）', back: '让美国政府三个分支相互限制权力的制度。', example: '总统可以否决国会通过的法案。' },
      'fc-h4': { front: '一手史料（Primary Source）', back: '在所研究的历史事件发生当时创作的第一手记录。', example: '日记、老照片、信件或演讲稿。' },
      'fc-h5': { front: '机会成本（Opportunity Cost）', back: '做出选择时所放弃的次优替代选项的价值。', example: '选择参加足球训练而不是去看电影。' },
      'fc-h6': { front: '供给与需求（Supply & Demand）', back: '供给是卖方愿意提供的量，需求是买方想要的量，二者共同决定价格。', example: '高需求 + 低供给通常会推高价格。' },
      'fc-m7': { front: '绝对值 |n|', back: '一个数在数轴上距离零点的距离——结果永远大于或等于 0。', example: '|−9| = 9 且 |9| = 9。' },
      'fc-m8': { front: '圆柱体积', back: '圆形底面积乘以高：V = πr²h。', example: '等底等高的圆锥体积是圆柱的 1/3。' },
      'fc-m9': { front: '分配律（Distributive Property）', back: '把括号外的数分别乘以括号内的每一项：a(b + c) = ab + ac。', example: '3(x + 4) = 3x + 12。' },
      'fc-s7': { front: '动能 vs. 势能', back: '势能是由位置储存的能量；动能是运动能量（KE = ½mv²）。', example: '山顶静止的自行车（势能）滑下山（动能）。' },
      'fc-s8': { front: '显性 vs. 隐性等位基因', back: '同时存在时，显性（B）掩盖隐性（b）。', example: 'Bb 表现显性性状；只有 bb 表现隐性性状。' },
      'fc-s9': { front: '能量守恒定律', back: '能量既不能被创造也不能被消灭，只能从一种形式转化为另一种。', example: '手电筒：电池化学能 → 光能和热能。' },
      'fc-e7': { front: '独立分句 vs. 从属分句', back: '独立分句可单独成句；从属分句必须依附主句。', example: '从句：“Because it rained”（意思不完整）。' },
      'fc-e8': { front: '并列句（FANBOYS）', back: '两个独立分句用逗号 + For/And/Nor/But/Or/Yet/So 连接。', example: '"I studied hard, so I felt confident."' },
      'fc-e9': { front: '作者意图（PIE）', back: 'Persuade（说服）、Inform（告知）或 Entertain（娱乐）。', example: '课本 = 告知；评论文章 = 说服。' },
      'fc-h7': { front: '直接民主 vs. 共和制', back: '直接民主：公民亲自投票立法；共和制：公民选举代表立法。', example: '雅典 = 直接民主；罗马 = 共和制。' },
      'fc-h8': { front: '城市化（Urbanization）', back: '人们从农村涌向城市寻找工厂工作，导致城市迅速扩张。', example: '工业革命期间急剧加速。' },
      'fc-h9': { front: '工业革命', back: '18 世纪末从手工农耕转向蒸汽动力机器与工厂的变革。', example: '始于英国的纺织业、煤炭与铁路。' }
    },
    es: {
      'fc-m1': { front: 'Tasa unitaria', back: 'Razón que compara una cantidad con exactamente 1 unidad de otra.', example: 'Ej.: 120 millas en 2 horas = 60 millas por hora.' },
      'fc-m2': { front: 'Operaciones inversas', back: 'Operaciones opuestas que se deshacen entre sí (suma/resta, mult./div.).', example: 'Para deshacer x + 7 = 15, resta 7 en ambos lados.' },
      'fc-m3': { front: 'Hipotenusa', back: 'El lado más largo de un triángulo rectángulo, opuesto al ángulo de 90°.', example: 'Es "c" en a² + b² = c².' },
      'fc-m4': { front: 'Número primo', back: 'Entero mayor que 1 con solo dos divisores: 1 y él mismo.', example: 'Ejemplos: 2, 3, 5, 7, 11, 13.' },
      'fc-m5': { front: 'Media vs. Mediana', back: 'La media es el promedio; la mediana es el número central al ordenar los datos.', example: 'Para [2, 3, 10]: Media = 5, Mediana = 3.' },
      'fc-m6': { front: 'Pendiente (m)', back: 'Inclinación de una recta: subida ÷ avance (cambio en y ÷ cambio en x).', example: 'En y = 3x + 2, la pendiente es 3.' },

      'fc-s1': { front: 'Cloroplasto', back: 'Orgánulo vegetal que usa sol, agua y CO₂ para producir alimento (fotosíntesis).', example: 'Da el color verde a las hojas mediante la clorofila.' },
      'fc-s2': { front: 'Condensación', back: 'Cambio de estado cuando el vapor se enfría y forma gotas líquidas.', example: 'Forma nubes en el cielo o rocío en la mañana.' },
      'fc-s3': { front: 'Número atómico', back: 'Cantidad de protones en el núcleo; identifica a cada elemento.', example: 'El oxígeno siempre tiene número atómico 8.' },
      'fc-s4': { front: 'Inercia', back: 'Tendencia de un objeto a resistir cambios en su movimiento (1.ª Ley).', example: 'Un disco sigue deslizando hasta que la fricción lo frena.' },
      'fc-s5': { front: 'Productor', back: 'Organismo que fabrica su propio alimento en la base de la red trófica.', example: 'Pasto, robles y algas marinas.' },
      'fc-s6': { front: 'Variable independiente', back: 'El factor que el científico cambia intencionalmente en un experimento.', example: 'Cambiar cuánta luz recibe una planta.' },

      'fc-e1': { front: 'Tesis', back: 'Oración debatible que presenta la postura principal del ensayo y sus razones.', example: 'Suelen ir al final de la introducción.' },
      'fc-e2': { front: 'Metáfora', back: 'Comparación directa diciendo que algo ES otra cosa, sin usar "como".', example: 'Ej.: "La cafetería era un zoológico."' },
      'fc-e3': { front: 'Personificación', back: 'Dar acciones o sentimientos humanos a objetos no humanos.', example: 'Ej.: "Las estrellas guiñaron en la noche."' },
      'fc-e4': { front: 'Clímax', back: 'Punto de giro y mayor tensión en la trama de una historia.', example: 'Cuando el protagonista enfrenta el reto principal.' },
      'fc-e5': { front: 'Tema', back: 'Mensaje o lección de vida central que explora el autor.', example: 'Tema: la verdadera amistad aparece en los momentos difíciles.' },
      'fc-e6': { front: 'Inferencia', back: 'Deducción lógica combinando pistas del texto con lo que ya sabes.', example: 'Botas con lodo + paraguas = probablemente llovió.' },

      'fc-h1': { front: 'Cuneiforme', back: 'Una de las primeras escrituras, grabada en tablillas de arcilla en Mesopotamia.', example: 'Hecha con marcas en forma de cuña.' },
      'fc-h2': { front: 'Latitud', back: 'Líneas este–oeste que miden la distancia norte o sur desde el Ecuador (0°).', example: 'Ayuda a determinar la zona climática.' },
      'fc-h3': { front: 'Frenos y contrapesos', back: 'Sistema que permite a cada poder de EE. UU. limitar a los otros dos.', example: 'El Presidente puede vetar una ley del Congreso.' },
      'fc-h4': { front: 'Fuente primaria', back: 'Relato de primera mano creado en la misma época estudiada.', example: 'Diarios, fotografías, cartas o discursos.' },
      'fc-h5': { front: 'Costo de oportunidad', back: 'Valor de la mejor alternativa que dejas pasar al tomar una decisión.', example: 'Ir a entrenar fútbol en vez de ver una película.' },
      'fc-h6': { front: 'Oferta y demanda', back: 'La oferta es lo disponible y la demanda lo que quieren los compradores; fijan el precio.', example: 'Alta demanda + poca oferta suele subir precios.' },
      'fc-m7': { front: 'Valor absoluto |n|', back: 'Distancia de un número al cero en la recta; nunca es negativo.', example: '|−9| = 9 y |9| = 9.' },
      'fc-m8': { front: 'Volumen de un cilindro', back: 'Área de la base circular por altura: V = πr²h.', example: 'Un cono igual mide 1/3 del cilindro.' },
      'fc-m9': { front: 'Propiedad distributiva', back: 'Multiplica el número externo por cada término dentro: a(b + c) = ab + ac.', example: '3(x + 4) = 3x + 12.' },
      'fc-s7': { front: 'Energía cinética vs. potencial', back: 'Potencial es almacenada; cinética es movimiento (EC = ½mv²).', example: 'Bici quieta arriba (EP) bajando la colina (EC).' },
      'fc-s8': { front: 'Alelo dominante vs. recesivo', back: 'El dominante (B) oculta al recesivo (b) si ambos están presentes.', example: 'Bb muestra el rasgo dominante; bb el recesivo.' },
      'fc-s9': { front: 'Conservación de la energía', back: 'La energía no se crea ni se destruye; solo cambia de forma.', example: 'Pila química → luz y calor en una linterna.' },
      'fc-e7': { front: 'Cláusula ind. vs. dependiente', back: 'La independiente funciona sola; la dependiente necesita cláusula principal.', example: 'Dependiente: "Porque llovió".' },
      'fc-e8': { front: 'Oración compuesta (FANBOYS)', back: 'Dos independientes unidas por coma + For, And, Nor, But, Or, Yet o So.', example: '"Estudié mucho, así que me sentí seguro."' },
      'fc-e9': { front: 'Propósito del autor (PIE)', back: 'Persuadir (convencer), Informar (dar datos) o Entretener (historia).', example: 'Libro = Informar; editorial = Persuadir.' },
      'fc-h7': { front: 'Democracia directa vs. República', back: 'Directa: todos votan cada ley. República: eligen representantes.', example: 'Atenas = directa; Roma = república.' },
      'fc-h8': { front: 'Urbanización', back: 'Crecimiento rápido de las ciudades por migración desde el campo.', example: 'Aumentó en la Revolución Industrial.' },
      'fc-h9': { front: 'Revolución Industrial', back: 'Paso de herramientas manuales a máquinas de vapor y fábricas (siglo XVIII).', example: 'Comenzó en Gran Bretaña.' }
    }
  };

  const QUIZ_I18N = {
    zh: {
      'q-m1': { q: '一台打印机 4 分钟打印 48 页，它的单位速度是多少？', options: ['10 页/分钟', '12 页/分钟', '16 页/分钟', '24 页/分钟'], exp: '48 ÷ 4 = 每分钟 12 页。' },
      'q-m2': { q: '下列哪个比与 3 : 5 相等？', options: ['6 : 9', '9 : 15', '12 : 15', '15 : 20'], exp: '把 3 : 5 的两项同时乘 3，得到 9 : 15。' },
      'q-m3': { q: '解方程：4x − 6 = 18', options: ['x = 3', 'x = 4', 'x = 6', 'x = 8'], exp: '两边加 6 得 4x = 24，再除以 4 得 x = 6。' },
      'q-m4': { q: '转盘有标着 1 到 8 的 8 个等大区域，转到偶数的概率是多少？', options: ['1/8', '3/8', '1/2', '3/4'], exp: '偶数有 2、4、6、8 共 4 个，4/8 = 1/2。' },
      'q-m5': { q: '直角三角形两直角边为 9 cm 和 12 cm，斜边长多少？', options: ['13 cm', '15 cm', '18 cm', '21 cm'], exp: '9² + 12² = 81 + 144 = 225，√225 = 15 cm。' },
      'q-m6': { q: '直线 y = −2x + 7 的斜率是多少？', options: ['−2', '2', '7', '−7'], exp: '在斜截式 y = mx + b 中，斜率 m 是 x 的系数：−2。' },

      'q-s1': { q: '哪两种结构存在于植物细胞中，但动物细胞没有？', options: ['细胞核与线粒体', '细胞壁与叶绿体', '细胞膜与细胞质', '核糖体与细胞核'], exp: '植物细胞具有起支撑作用的细胞壁和进行光合作用的叶绿体。' },
      'q-s2': { q: '水蒸气在高空冷却形成云，这一步叫做：', options: ['蒸发', '径流', '凝结', '蒸腾'], exp: '水蒸气遇冷变成微小液滴的过程是凝结。' },
      'q-s3': { q: '如果一个原子有 8 个质子、8 个中子和 8 个电子，它的原子序数是：', options: ['8', '16', '24', '0'], exp: '原子序数永远等于质子数（8，即氧元素）。' },
      'q-s4': { q: '在森林食物网中，哪种生物属于生产者？', options: ['老鹰', '兔子', '橡树', '蘑菇'], exp: '橡树等绿色植物通过光合作用自己制造食物。' },
      'q-s5': { q: '根据 F = m × a，让 5 kg 小车产生 2 m/s² 加速度需要多大的力？', options: ['2.5 N', '7 N', '10 N', '20 N'], exp: 'F = 5 kg × 2 m/s² = 10 牛顿。' },
      'q-s6': { q: '测试“盐是否会加快冰块融化”时，什么是自变量？', options: ['冰融化的快慢', '加入盐的量', '杯子的大小', '室温'], exp: '自变量是你在实验中主动改变的因素（加盐量）。' },

      'q-e1': { q: '下列哪句话使用了明喻（Simile）？', options: ['浓雾吞没了小镇。', '他像猎豹一样飞奔过操场。', '她的微笑是阳光。', '我等了一千年。'], exp: '明喻使用 “like / 像” 或 “as” 进行比较。' },
      'q-e2': { q: '故事情节中冲突最激烈、最关键的转折点是：', options: ['开端', '背景', '高潮', '结局'], exp: '高潮位于情节山的最高点。' },
      'q-e3': { q: '什么让中心论点（Thesis）变得有力？', options: ['提出一个问题', '写上“我将写关于……”', '提出明确、可争辩的主张和理由', '只列一个词典定义'], exp: '好论点表明清晰立场并给出支撑方向。' },
      'q-e4': { q: '选择使用了拟人（Personification）的句子：', options: ['老旧的木门在风中呻吟。', '汽车红得像樱桃。', '她带了十吨零食。', '这次考试小菜一碟。'], exp: '“呻吟”是人的动作，用来描写木门就是拟人。' },
      'q-e5': { q: '在 RACE 写作策略中，“C”代表什么？', options: ['比较两个故事', '引用文本证据', '总结全文', '抄写题目'], exp: 'RACE = 重述、回答、引用证据、解释。' },
      'q-e6': { q: '以下哪项最能体现故事的“主题（Theme）”？', options: ['露营', '两兄弟在森林迷路', '即使说出真相很可怕，诚实依然能建立信任', '树林里的小木屋'], exp: '主题是故事想传达的普遍人生启示，而非简单话题。' },

      'q-h1': { q: '为什么古埃及和美索不达米亚等文明都发源于大河附近？', options: ['山里气候更凉爽', '有肥沃农田、水源与贸易航道', '为了远离海洋', '因为沙漠里没有沙子'], exp: '河流提供饮水、灌溉、泛滥淤泥和交通便利。' },
      'q-h2': { q: '纬线呈东西方向延伸，用来度量距离哪条线的南北位置？', options: ['本初子午线', '仅北极点', '赤道', '国际日期变更线'], exp: '赤道是 0° 纬线。' },
      'q-h3': { q: '你选择复习考试而不是去打篮球。打篮球是你的：', options: ['供给', '机会成本', '关税', '均衡'], exp: '机会成本就是你做出选择时放弃的次优选项。' },
      'q-h4': { q: '当一场演唱会门票需求极高但座位有限时，票价通常会：', options: ['下降', '上涨', '保持 $0', '消失'], exp: '稀缺（低供给）+ 高需求会推高价格。' },
      'q-h5': { q: '美国政府的哪一个分支负责制定联邦法律？', options: ['行政分支', '立法分支', '司法分支', '国务院'], exp: '国会（立法分支）负责起草和通过联邦法律。' },
      'q-h6': { q: '下列哪一项是美国独立战争的“一手史料”？', options: ['2024 年历史教科书章节', '百科全书词条', '1776 年一名士兵写的家书', '去年拍摄的纪录片'], exp: '事件发生当时写下的信件属于一手史料。' },
      'q-m7': { q: '|−12| + |5| 的值是多少？', options: ['−7', '7', '17', '−17'], exp: '绝对值把每个数变为非负数：12 + 5 = 17。' },
      'q-m8': { q: '用分配律化简：4(2x + 3)', options: ['8x + 3', '8x + 12', '6x + 7', '8x − 12'], exp: '把 4 分别乘以括号内的两项：8x + 12。' },
      'q-m9': { q: '圆柱体积是 120 cm³，等底等高的圆锥体积是多少？', options: ['30 cm³', '40 cm³', '60 cm³', '360 cm³'], exp: '圆锥体积是等底等高圆柱的 1/3：120 ÷ 3 = 40 cm³。' },
      'q-s7': { q: '一个球静止在高处时，主要拥有什么能量？', options: ['动能', '势能', '声能', '热能'], exp: '高度使静止的球储存重力势能。' },
      'q-s8': { q: '根据能量守恒定律，能量：', options: ['使用后会消失', '可在电池中凭空产生', '会转化形式但总量不变', '只存在于生物中'], exp: '能量既不能产生也不会消失，只会转化。' },
      'q-s9': { q: '在 Bb × Bb 的旁氏表中，后代基因型为 bb 的百分比是多少？', options: ['0%', '25%', '50%', '75%'], exp: '4 种结果是 BB、Bb、Bb、bb，其中 1/4（25%）为 bb。' },
      'q-e7': { q: '哪一句是并列句（Compound sentence）？', options: ['After lunch, we went to gym.', 'The rain stopped, so we walked home.', 'Maya laughed loudly.', 'Because she practiced daily'], exp: '两个独立分句由逗号 + so（FANBOYS）连接。' },
      'q-e8': { q: '以下哪一项是独立分句？', options: ['When the movie started', 'Although it was cold', 'The team celebrated its win.', 'Since he forgot his umbrella'], exp: '有主语和谓语，能独立表达完整意思。' },
      'q-e9': { q: '一篇论证青少年需要更多睡眠的评论文章，写作目的是：', options: ['娱乐', '说服', '仅告知', '令人困惑'], exp: '提出观点并试图说服读者属于说服（Persuade）。' },
      'q-h7': { q: '罗马共和国与雅典直接民主的主要区别是？', options: ['罗马没有法律', '公民选举代表而不是亲自对每项法律投票', '只有国王能发言', '雅典有参议院和总统'], exp: '共和制通过选举代表制定法律。' },
      'q-h8': { q: '工业革命期间为什么城市化迅速加剧？', options: ['农田全部消失', '工人迁往城市寻找工厂工作', '铁路被禁止', '城市关闭工厂'], exp: '工厂集中在城市，吸引了大量农村劳动力。' },
      'q-h9': { q: '哪项发明驱动了工业革命中的工厂、火车和轮船？', options: ['指南针', '蒸汽机', '印刷术', '星盘'], exp: '燃煤蒸汽机推动了大规模生产和高速运输。' }
    },
    es: {
      'q-m1': { q: 'Una impresora imprime 48 páginas en 4 minutos. ¿Cuál es su tasa unitaria?', options: ['10 pág/min', '12 pág/min', '16 pág/min', '24 pág/min'], exp: '48 ÷ 4 = 12 páginas por minuto.' },
      'q-m2': { q: '¿Cuál razón es equivalente a 3 : 5?', options: ['6 : 9', '9 : 15', '12 : 15', '15 : 20'], exp: 'Multiplica ambos números por 3: 9 : 15.' },
      'q-m3': { q: 'Resuelve para x: 4x − 6 = 18', options: ['x = 3', 'x = 4', 'x = 6', 'x = 8'], exp: 'Suma 6 (4x = 24) y divide entre 4 (x = 6).' },
      'q-m4': { q: 'Una ruleta tiene 8 partes iguales del 1 al 8. ¿Probabilidad de número par?', options: ['1/8', '3/8', '1/2', '3/4'], exp: 'Pares: 2, 4, 6, 8 (4 de 8) = 1/2.' },
      'q-m5': { q: 'Un triángulo rectángulo tiene catetos de 9 y 12 cm. ¿Hipotenusa?', options: ['13 cm', '15 cm', '18 cm', '21 cm'], exp: '9² + 12² = 225 → √225 = 15 cm.' },
      'q-m6': { q: '¿Cuál es la pendiente de la recta y = −2x + 7?', options: ['−2', '2', '7', '−7'], exp: 'En y = mx + b, la pendiente m es −2.' },

      'q-s1': { q: '¿Qué dos estructuras tienen las células vegetales y NO las animales?', options: ['Núcleo y mitocondria', 'Pared celular y cloroplastos', 'Membrana y citoplasma', 'Ribosomas y núcleo'], exp: 'Las plantas tienen pared celular rígida y cloroplastos.' },
      'q-s2': { q: 'Cuando el vapor se enfría y forma nubes, ese paso se llama:', options: ['Evaporación', 'Escorrentía', 'Condensación', 'Transpiración'], exp: 'El enfriamiento del vapor produce condensación.' },
      'q-s3': { q: 'Un átomo con 8 protones, 8 neutrones y 8 electrones tiene número atómico:', options: ['8', '16', '24', '0'], exp: 'El número atómico siempre es igual a los protones (8).' },
      'q-s4': { q: 'En una red alimentaria del bosque, ¿qué organismo es productor?', options: ['Halcón', 'Conejo', 'Roble', 'Hongo'], exp: 'Las plantas como el roble fabrican su propio alimento.' },
      'q-s5': { q: 'Usando F = m × a, ¿qué fuerza acelera un carrito de 5 kg a 2 m/s²?', options: ['2.5 N', '7 N', '10 N', '20 N'], exp: 'F = 5 × 2 = 10 Newtons.' },
      'q-s6': { q: 'Al probar si la sal derrite el hielo más rápido, ¿cuál es la variable independiente?', options: ['Rapidez de derretimiento', 'Cantidad de sal agregada', 'Tamaño del vaso', 'Temperatura ambiente'], exp: 'Es el factor que tú cambias intencionalmente.' },

      'q-e1': { q: '¿Qué oración es un símil?', options: ['La niebla tragó el pueblo.', 'Corrió como un guepardo por el campo.', 'Su sonrisa es sol.', 'Esperé mil años.'], exp: 'Los símiles comparan usando "como" o "cual".' },
      'q-e2': { q: 'El momento de mayor tensión y giro de una historia es el:', options: ['Inicio', 'Escenario', 'Clímax', 'Desenlace'], exp: 'El clímax está en la cima de la trama.' },
      'q-e3': { q: '¿Qué hace fuerte a una tesis?', options: ['Hace una pregunta', 'Dice "Escribiré sobre..."', 'Hace una afirmación debatible con razones', 'Solo da una definición'], exp: 'Una buena tesis toma postura y da razones.' },
      'q-e4': { q: 'Elige la oración con personificación:', options: ['La puerta vieja gimió con el viento.', 'El auto era rojo como cereza.', 'Llevó diez toneladas de comida.', 'El examen fue pan comido.'], exp: 'Gemir es una acción humana dada a una puerta.' },
      'q-e5': { q: 'En la estrategia RACE, ¿qué significa la "C"?', options: ['Comparar historias', 'Citar evidencia del texto', 'Concluir', 'Copiar la pregunta'], exp: 'RACE = Reformular, Responder, Citar, Explicar.' },
      'q-e6': { q: '¿Cuál es el mejor ejemplo de TEMA de una historia?', options: ['Acampar', 'Dos hermanos se pierden', 'La honestidad genera confianza incluso cuando da miedo', 'Una cabaña'], exp: 'El tema es el mensaje universal, no solo el tópico.' },

      'q-h1': { q: '¿Por qué Egipto y Mesopotamia crecieron cerca de ríos?', options: ['Aire frío de montaña', 'Tierra fértil, agua y rutas comerciales', 'Esconderse del mar', 'Porque el desierto no tiene arena'], exp: 'Los ríos daban agua, riego, limo fértil y transporte.' },
      'q-h2': { q: 'Las líneas de latitud miden la distancia desde el:', options: ['Meridiano de Greenwich', 'Polo Norte', 'Ecuador', 'Línea de cambio de fecha'], exp: 'El Ecuador es 0° de latitud.' },
      'q-h3': { q: 'Eliges estudiar en vez de jugar básquetbol. Jugar básquetbol es tu:', options: ['Oferta', 'Costo de oportunidad', 'Arancel', 'Equilibrio'], exp: 'Es la mejor alternativa a la que renuncias.' },
      'q-h4': { q: 'Si la demanda de boletos es muy alta y hay pocos asientos, el precio suele:', options: ['Bajar', 'Subir', 'Quedarse en $0', 'Desaparecer'], exp: 'Poca oferta y alta demanda suben el precio.' },
      'q-h5': { q: '¿Qué poder del gobierno de EE. UU. crea las leyes federales?', options: ['Ejecutivo', 'Legislativo', 'Judicial', 'Departamento de Estado'], exp: 'El Congreso (poder Legislativo) crea las leyes.' },
      'q-h6': { q: '¿Cuál es una fuente PRIMARIA de la Revolución Americana?', options: ['Libro de texto de 2024', 'Artículo de enciclopedia', 'Carta escrita por un soldado en 1776', 'Documental del año pasado'], exp: 'Una carta escrita durante el evento es de primera mano.' },
      'q-m7': { q: '¿Cuál es el valor de |−12| + |5|?', options: ['−7', '7', '17', '−17'], exp: 'El valor absoluto vuelve positivos ambos: 12 + 5 = 17.' },
      'q-m8': { q: 'Aplica la propiedad distributiva: 4(2x + 3)', options: ['8x + 3', '8x + 12', '6x + 7', '8x − 12'], exp: 'Multiplica 4 por ambos términos: 8x + 12.' },
      'q-m9': { q: 'Un cilindro mide 120 cm³. ¿Volumen de un cono igual?', options: ['30 cm³', '40 cm³', '60 cm³', '360 cm³'], exp: '120 ÷ 3 = 40 cm³.' },
      'q-s7': { q: 'Una pelota quieta en lo alto tiene principalmente energía:', options: ['Cinética', 'Potencial', 'Sonora', 'Térmica'], exp: 'La altura almacena energía potencial gravitacional.' },
      'q-s8': { q: 'Según la conservación de la energía, la energía:', options: ['Desaparece', 'Se crea en pilas', 'Cambia de forma pero el total es igual', 'Solo vive en plantas'], exp: 'Solo se transforma.' },
      'q-s9': { q: 'En el cruce Bb × Bb, ¿qué % tiene genotipo bb?', options: ['0%', '25%', '50%', '75%'], exp: '1 de 4 resultados (25%) es bb.' },
      'q-e7': { q: '¿Cuál es una oración COMPUESTA?', options: ['After lunch, we went to gym.', 'The rain stopped, so we walked home.', 'Maya laughed loudly.', 'Because she practiced daily'], exp: 'Dos cláusulas independientes unidas por ", so".' },
      'q-e8': { q: '¿Cuál es una cláusula independiente?', options: ['When the movie started', 'Although it was cold', 'The team celebrated its win.', 'Since he forgot his umbrella'], exp: 'Tiene sujeto + verbo y sentido completo.' },
      'q-e9': { q: 'Un editorial que defiende dormir más busca principalmente:', options: ['Entretener', 'Persuadir', 'Solo informar', 'Confundir'], exp: 'Argumentar una postura es persuadir.' },
      'q-h7': { q: '¿En qué se diferenciaba Roma de la democracia directa ateniense?', options: ['Roma no tenía leyes', 'Los ciudadanos elegían representantes', 'Solo reyes hablaban', 'Atenas tenía presidente'], exp: 'La república usa representantes electos.' },
      'q-h8': { q: '¿Por qué creció la urbanización en la Revolución Industrial?', options: ['No había suelo', 'La gente se mudó a ciudades por empleos en fábricas', 'Se prohibieron trenes', 'Cerraron fábricas'], exp: 'Las fábricas atrajeron millones de trabajadores.' },
      'q-h9': { q: '¿Qué invento impulsó fábricas, trenes y barcos de vapor?', options: ['Brújula', 'Máquina de vapor', 'Imprenta', 'Astrolabio'], exp: 'El motor de vapor de carbón transformó industria y transporte.' }
    }
  };

  let currentLang = 'en';
  try {
    const saved = localStorage.getItem('studyspark_lang');
    if (saved && LANG_META[saved]) {
      currentLang = saved;
    } else if (navigator.language) {
      const lower = navigator.language.toLowerCase();
      if (lower.startsWith('zh')) currentLang = 'zh';
      else if (lower.startsWith('es')) currentLang = 'es';
    }
  } catch (e) {}

  function t(key, vars) {
    const dict = UI[currentLang] || UI.en;
    let str = dict[key] !== undefined ? dict[key] : (UI.en[key] !== undefined ? UI.en[key] : key);
    if (vars) {
      Object.keys(vars).forEach(k => {
        str = str.replace(new RegExp('\\{' + k + '\\}', 'g'), String(vars[k]));
      });
    }
    return str;
  }

  function applyStaticTranslations() {
    const meta = LANG_META[currentLang] || LANG_META.en;
    document.documentElement.lang = meta.htmlLang;
    document.title = t('pageTitle');

    document.querySelectorAll('[data-i18n]').forEach(el => {
      const key = el.dataset.i18n;
      el.textContent = t(key);
    });
    document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
      el.setAttribute('placeholder', t(el.dataset.i18nPlaceholder));
    });
    document.querySelectorAll('[data-i18n-aria]').forEach(el => {
      el.setAttribute('aria-label', t(el.dataset.i18nAria));
    });

    // Update grade selects cleanly
    ['global-grade-select', 'quiz-grade-select'].forEach(id => {
      const sel = document.getElementById(id);
      if (!sel) return;
      const isQuiz = id === 'quiz-grade-select';
      Array.from(sel.options).forEach(opt => {
        if (opt.value === 'all') opt.textContent = isQuiz ? t('allGradesRange') : t('allGrades');
        else opt.textContent = t('gradeN', { n: opt.value });
      });
    });

    // Update quiz length select
    const lenSel = document.getElementById('quiz-length-select');
    if (lenSel) {
      Array.from(lenSel.options).forEach(opt => {
        if (opt.value === '5') opt.textContent = t('len5');
        if (opt.value === '8') opt.textContent = t('len8');
        if (opt.value === '12') opt.textContent = t('len12');
      });
    }

    // Update task subject select
    const taskSubSel = document.getElementById('task-subject-select');
    if (taskSubSel) {
      Array.from(taskSubSel.options).forEach(opt => {
        opt.textContent = getSubjectLabel(opt.value, false);
      });
    }

    // Keep lang switcher synced
    const langSel = document.getElementById('global-lang-select');
    if (langSel && langSel.value !== currentLang) langSel.value = currentLang;
  }

  function getSubjectLabel(id, useShort) {
    const loc = SUBJECT_I18N[currentLang] && SUBJECT_I18N[currentLang][id];
    if (loc) return useShort ? loc.short : loc.name;
    return null;
  }

  function getSubjectMeta(baseSub) {
    const loc = SUBJECT_I18N[currentLang] && SUBJECT_I18N[currentLang][baseSub.id];
    if (!loc) return baseSub;
    return { ...baseSub, name: loc.name, short: loc.short, desc: loc.desc };
  }

  function getStudyTip(baseTips, idx) {
    const arr = TIPS_I18N[currentLang] || baseTips;
    return arr[idx % arr.length];
  }

  function getTaskTitle(task) {
    const map = SEED_TASKS_I18N[currentLang];
    if (map && map[task.id]) return map[task.id];
    return task.title;
  }

  function getLesson(base) {
    const loc = LESSONS_I18N[currentLang] && LESSONS_I18N[currentLang][base.id];
    if (!loc) return base;
    let diagram = base.diagram;
    if (loc.diagramReplacements && Array.isArray(loc.diagramReplacements)) {
      loc.diagramReplacements.forEach(([from, to]) => {
        diagram = diagram.split(from).join(to);
      });
    }
    return {
      ...base,
      duration: loc.duration || base.duration,
      title: loc.title || base.title,
      summary: loc.summary || base.summary,
      concepts: loc.concepts || base.concepts,
      diagram,
      example: loc.example || base.example,
      quickCheck: {
        ...base.quickCheck,
        q: loc.quickCheck ? loc.quickCheck.q : base.quickCheck.q,
        options: loc.quickCheck ? loc.quickCheck.options : base.quickCheck.options,
        note: loc.quickCheck ? loc.quickCheck.note : base.quickCheck.note
      }
    };
  }

  function getFlashcard(base) {
    const loc = FLASHCARDS_I18N[currentLang] && FLASHCARDS_I18N[currentLang][base.id];
    if (!loc) return base;
    return { ...base, front: loc.front, back: loc.back, example: loc.example };
  }

  function getQuizQuestion(base) {
    const loc = QUIZ_I18N[currentLang] && QUIZ_I18N[currentLang][base.id];
    if (!loc) return base;
    return { ...base, q: loc.q, options: loc.options, exp: loc.exp };
  }

  const KEY_KNOWLEDGE = {
    en: {
      math: [
        'Unit Rate: quantity ÷ 1 unit',
        'Pythagorean Theorem: a² + b² = c²',
        'Slope-Intercept: y = mx + b',
        'Cylinder Vol.: V = πr²h  ·  Cone: ⅓πr²h',
        'Distributive: a(b + c) = ab + ac',
        'Absolute Value: |−n| = n  ·  a − (−b) = a + b'
      ],
      science: [
        'Plant cell only: Cell Wall, Chloroplasts, Large Vacuole',
        'Newton’s 2nd Law: F = m × a (Newtons)',
        'Kinetic Energy: KE = ½mv²  ·  Energy is conserved',
        'Atomic # = Protons  ·  Mass # = Protons + Neutrons',
        'Water cycle: Evaporation → Condensation → Precipitation',
        'Genetics: Dominant (B) masks Recessive (b)'
      ],
      ela: [
        'Thesis = Arguable Claim + Because + Reasons',
        'RACE: Restate · Answer · Cite Quote · Explain',
        'Plot: Exposition → Rising → Climax → Falling → Resolution',
        'PIE Purpose: Persuade · Inform · Entertain',
        'Compound sentence: Ind., + FANBOYS + Ind.',
        'Simile uses "like/as"; Metaphor says A IS B'
      ],
      social: [
        '3 Branches: Legislative (makes) · Executive (enforces) · Judicial (interprets)',
        'River Valleys: Mesopotamia (Tigris/Euphrates) · Egypt (Nile)',
        'Athens: Direct democracy  ·  Rome: Representative republic',
        'Latitude 0° = Equator (Tropical → Temperate → Polar)',
        'Economics: High demand + low supply → prices rise',
        'Opportunity Cost: Next best option you give up'
      ]
    },
    zh: {
      math: [
        '单位比率：数量 ÷ 1 单位',
        '勾股定理：a² + b² = c²',
        '斜截式直线方程：y = mx + b',
        '圆柱体积：V = πr²h  ·  圆锥：⅓πr²h',
        '分配律：a(b + c) = ab + ac',
        '绝对值：|−n| = n  ·  a − (−b) = a + b'
      ],
      science: [
        '植物细胞特有：细胞壁、叶绿体、中央大液泡',
        '牛顿第二定律：F = m × a（单位：牛顿 N）',
        '动能：KE = ½mv²  ·  总能量守恒',
        '原子序数 = 质子数  ·  质量数 = 质子数 + 中子数',
        '水循环：蒸发 → 凝结 → 降水',
        '遗传：显性（B）掩盖隐性（b）'
      ],
      ela: [
        '中心论点 = 可争辩观点 + 因为 + 核心理由',
        'RACE 策略：重述 · 回答 · 引用 · 解释',
        '情节：开端 → 发展 → 高潮 → 回落 → 结局',
        'PIE 意图：说服 · 告知 · 娱乐',
        '并列句：独立句, + FANBOYS + 独立句',
        '明喻用 like/as；暗喻直接说 A 是 B'
      ],
      social: [
        '三权分立：立法（制定）· 行政（执行）· 司法（解释）',
        '大河文明：美索不达米亚（两河）· 古埃及（尼罗河）',
        '雅典：直接民主  ·  罗马：代议制共和',
        '0° 纬线 = 赤道（热带 → 温带 → 寒带）',
        '供需关系：供不应求时价格通常上涨',
        '机会成本：做选择时放弃的次优选项'
      ]
    },
    es: {
      math: [
        'Tasa unitaria: cantidad ÷ 1 unidad',
        'Pitágoras: a² + b² = c²',
        'Pendiente-ordenada: y = mx + b',
        'Cilindro: V = πr²h  ·  Cono: ⅓πr²h',
        'Distributiva: a(b + c) = ab + ac',
        'Valor absoluto: |−n| = n  ·  a − (−b) = a + b'
      ],
      science: [
        'Solo célula vegetal: pared celular, cloroplastos, vacuola central',
        '2.ª Ley de Newton: F = m × a (Newtons)',
        'Energía cinética: EC = ½mv²  ·  Conservación total',
        'N.º atómico = protones  ·  Masa = protones + neutrones',
        'Ciclo del agua: evaporación → condensación → precipitación',
        'Genética: dominante (B) oculta a recesivo (b)'
      ],
      ela: [
        'Tesis = afirmación debatible + porque + razones',
        'RACE: reformular · responder · citar · explicar',
        'Trama: inicio → desarrollo → clímax → descenso → desenlace',
        'PIE: persuadir · informar · entretener',
        'Compuesta: ind., + FANBOYS + ind.',
        'Símil usa "como"; metáfora dice A ES B'
      ],
      social: [
        '3 Poderes: Legislativo (crea) · Ejecutivo (aplica) · Judicial (interpreta)',
        'Valles fluviales: Mesopotamia (Tigris/Éufrates) · Egipto (Nilo)',
        'Atenas: democracia directa  ·  Roma: república representativa',
        'Latitud 0° = Ecuador (tropical → templado → polar)',
        'Economía: alta demanda + poca oferta → suben precios',
        'Costo de oportunidad: mejor opción que dejas pasar'
      ]
    }
  };

  window.StudySparkI18n = {
    LANG_META,
    t,
    getLang: () => currentLang,
    setLang: (code) => {
      if (!LANG_META[code]) return;
      currentLang = code;
      try { localStorage.setItem('studyspark_lang', code); } catch (e) {}
      applyStaticTranslations();
    },
    applyStaticTranslations,
    getSubjectMeta,
    getStudyTip,
    getTaskTitle,
    getLesson,
    getFlashcard,
    getQuizQuestion,
    getKeyKnowledge: (subId) => {
      const byLang = KEY_KNOWLEDGE[currentLang] || KEY_KNOWLEDGE.en;
      if (subId && subId !== 'all') return byLang[subId] || [];
      return [...byLang.math.slice(0, 2), ...byLang.science.slice(0, 2), ...byLang.ela.slice(0, 2), ...byLang.social.slice(0, 2)];
    }
  };
})();
