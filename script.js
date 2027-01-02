function safeParse(key, defaultVal) {
    try { const item = localStorage.getItem(key); return item ? JSON.parse(item) : defaultVal; } 
    catch (e) { return defaultVal; }
}

// ----------------------------------------------------------------
// Language (EN / AR). Every user-facing string lives in I18N.
// ----------------------------------------------------------------
const LANG_KEY = 'studyLang';
const SUBJECTS = ['arabic', 'english', 'programming', 'history', 'other'];
const SUBJECT_COLORS = { arabic: '#B5A1D9', english: '#9FB4D4', programming: '#55E6C1', history: '#FDCB6E', other: '#E29595' };
const AR_DIGITS = '٠١٢٣٤٥٦٧٨٩';

const I18N = {
    en: {
        'page.title': 'Study Workspace | Flow State',
        'nav.tasks': 'Tasks', 'nav.calendar': 'Calendar', 'nav.board': 'Board', 'nav.stats': 'Stats', 'nav.today': 'Today', 'nav.travel': 'Travel',
        'nav.mode': '⚙️ Mode', 'nav.modeTitle': 'Change Device Mode',
        'nav.darkMode': 'Dark Mode', 'nav.lightMode': 'Light Mode', 'nav.langTitle': 'Switch language',
        'sync.synced': 'Synced', 'sync.syncing': 'Syncing…', 'sync.offline': 'Offline',
        'sync.error': 'Setup needed', 'sync.boot': 'Sync',
        'auth.title': 'Study Workspace', 'auth.sub': 'Sign in to open your workspace',
        'auth.createSub': 'First time here? Choose a password',
        'auth.user': 'Username', 'auth.pass': 'Password', 'auth.pass2': 'Password again',
        'auth.login': 'Sign in', 'auth.create': 'Create account', 'auth.loading': 'Checking…',
        'auth.errUser': 'Wrong username', 'auth.errWrong': 'Wrong password',
        'auth.errShort': 'Password must be at least 6 characters',
        'auth.errMismatch': 'The two passwords are not the same',
        'auth.errExists': 'This account already exists — sign in instead',
        'auth.errMany': 'Too many tries — wait a minute',
        'auth.errNetwork': 'No connection — try again',
        'auth.errNotEnabled': 'Email sign-in is not enabled in Firebase yet',
        'auth.errGeneric': 'Something went wrong — try again',
        'auth.tabLogin': 'Sign in', 'auth.tabCreate': 'Create account', 'auth.logout': 'Log out',
        'auth.errNoUser': 'No account with this username yet — tap “Create account”',
        'sync.now': 'Sync now', 'sync.nowDone': 'Synced ✅', 'sync.nowFail': 'Sync failed — try again',
        'sync.nowOffline': 'No connection — will sync when it is back', 'sync.nowSetup': 'Firebase setup is incomplete',
        'device.title': 'Welcome to Workspace 🚀',
        'device.sub': 'How are you using this app today?',
        'device.mouse': 'Mouse (PC)', 'device.touch': 'Touch (Mobile/Tablet)',
        'form.newTitle': 'New Study Task', 'form.updateTitle': 'Update Study Task',
        'form.namePh': 'Task name (optional)',
        'form.save': 'Save Task', 'form.update': 'Update Task', 'form.subjectTitle': 'Subject',
        'form.subjectLabel': 'Subject', 'form.autoChip': 'Auto', 'form.lectureLabel': 'Lecture no.',
        'form.unitLabel': 'Unit', 'form.quickLabel': 'Repeated tasks',
        'form.quickHint': 'One tap adds it. Press and hold to delete.',
        'form.savePreset': '＋ Save as repeated', 'form.previewLabel': 'Will be saved as',
        'form.previewEmpty': 'Pick a subject or type a task name',
        'form.noPresets': 'No repeated tasks yet — pick a subject and what is needed, then save it below',
        'form.lectureWord': 'Lecture', 'form.presetTitle': 'Press and hold to delete',
        'req.explain': 'Explain', 'req.review': 'Review', 'req.homework': 'Homework',
        'req.practice': 'Practice', 'req.exam': 'Exam',
        'toast.taskAddedName': 'Added: {name}', 'toast.presetSaved': 'Saved as a repeated task ✅',
        'toast.presetDeleted': 'Removed from repeated tasks', 'toast.presetExists': 'That one is already there',
        'toast.presetNeedReq': 'Pick what is needed first (homework, review…)',
        'toast.swReset': 'Stopwatch reset — not added to today\'s time',
        'prio.urgent': 'Urgent', 'prio.medium': 'Medium', 'prio.normal': 'Normal',
        'subject.auto': 'Auto (from task name)', 'subject.arabic': 'Arabic', 'subject.english': 'English',
        'subject.programming': 'Programming', 'subject.history': 'History', 'subject.other': 'Other',
        'cal.studyTimer': 'Study Timer', 'cal.breakTimer': 'Break Timer', 'cal.minPh': 'Min', 'cal.secPh': 'Sec',
        'cal.start': 'Start', 'cal.stop': 'Stop', 'cal.reset': 'Reset',
        'cal.progress': 'Weekly Progress', 'cal.unassigned': 'Unassigned Tasks', 'cal.title': 'Study Calendar',
        'day.sun': 'Sunday', 'day.mon': 'Monday', 'day.tue': 'Tuesday', 'day.wed': 'Wednesday',
        'day.thu': 'Thursday', 'day.fri': 'Friday', 'day.sat': 'Saturday',
        'day.sunShort': 'Sun', 'day.monShort': 'Mon', 'day.tueShort': 'Tue', 'day.wedShort': 'Wed',
        'day.thuShort': 'Thu', 'day.friShort': 'Fri', 'day.satShort': 'Sat',
        'board.board': 'Board', 'board.colorTitle': 'Choose Color',
        'board.select': 'Select', 'board.pen': 'Pen', 'board.gouache': 'Gouache',
        'board.highlighter': 'Highlight', 'board.eraser': 'Eraser',
        'board.line': 'Line', 'board.arrow': 'Arrow', 'board.rect': 'Rect', 'board.circle': 'Circle',
        'board.triangle': 'Triangle', 'board.diamond': 'Diamond',
        'board.images': 'Images', 'board.addNote': 'Add Note', 'board.save': 'Save', 'board.clear': 'Clear',
        'board.stopwatch': 'Stopwatch', 'board.swReset': 'Reset',
        'board.smaller': 'Smaller', 'board.bigger': 'Bigger', 'board.done': 'Done',
        'board.savedBoards': 'Saved Boards', 'board.searchPh': 'Search by date/time (e.g., 9/17)...',
        'board.unknownDate': 'Unknown Date', 'board.notePlaceholder': 'Type here...',
        'stats.title': 'Your Study Dashboard',
        'stats.sub': 'Track your productivity, consistency, and keep going!',
        'stats.share': 'Share Progress', 'stats.backup': 'Backup', 'stats.restore': 'Restore',
        'stats.totalTime': 'Total Study Time', 'stats.completed': 'Completed Tasks',
        'stats.today': 'Today', 'stats.week': 'This Week',
        'stats.streak': 'Current Streak 🔥', 'stats.streakBtn': '+1 Day', 'stats.best': 'Best Streak',
        'stats.lastStudied': 'Last studied:', 'stats.chart': 'Weekly Focus Chart (Time Studied)',
        'stats.subjectTitle': 'Hours by Subject',
        'stats.focusSection': 'Focus time',
        'stats.consistencySection': 'Consistency',
        'stats.thisWeek': 'This week', 'stats.allTime': 'All time',
        'stats.leastWeek': 'Least studied this week: {subject} ({time}). Give it a slot?',
        'stats.leastAll': 'Least studied so far: {subject} ({time}). Give it a slot?',
        'stats.leastNone': 'No subject time yet — start a task timer and it will show up here.',
        'share.title': 'Your Shareable Card', 'share.sub': 'Designed specifically for Instagram Stories.',
        'share.download': '📥 Download Image', 'share.send': '🚀 Share Directly',
        'share.cardTitle': 'STUDY SESSION COMPLETE', 'share.cardHero': 'Flow State 🚀',
        'share.totalFocus': 'Total Focus Time', 'share.tasksDone': 'Tasks Completed',
        'share.streakCard': 'Current Streak', 'share.footer': 'Made with My Workspace 💻',
        'share.shareTitle': 'My Study Progress 🔥', 'share.shareText': 'Flow State Achieved! 🚀',
        'confirm.title': 'Are you sure?', 'confirm.cancel': 'Cancel', 'confirm.delete': 'Delete',
        'confirm.deleteTask': 'Delete this task?',
        'img.title': 'Your Images', 'img.close': 'Close', 'img.fromDevice': 'From device',
        'img.empty': 'No saved images yet — add one from your device.',
        'task.edit': 'Edit', 'task.delete': 'Delete',
        'timer.startTitle': 'Start this task timer', 'timer.stopTitle': 'Stop this task timer',
        'unit.h': 'h', 'unit.m': 'm', 'unit.day1': 'Day', 'unit.days': 'Days',
        'unit.task1': 'Task', 'unit.tasks': 'Tasks',
        'date.today': 'Today', 'date.yesterday': 'Yesterday',
        'toast.taskName': 'Please enter a task name! ⚠️',
        'toast.taskAdded': 'Task added! 🎉',
        'toast.taskUpdated': 'Task updated! ✨',
        'toast.taskDeleted': 'Task deleted 🗑️',
        'toast.taskRestored': 'Task restored ✅',
        'toast.undo': 'Undo', 'toast.undone': 'Undone',
        'toast.backupDone': 'Backup downloaded! 📥',
        'toast.restored': 'Data restored! 🚀 Reloading...',
        'toast.replaced': 'Tasks replaced — {n} tasks ✅',
        'toast.replacedLocal': 'Saved on this device. The cloud syncs when the internet is back.',
        'toast.importError': 'Error loading file! ❌',
        'toast.savedToDash': 'Saved {time} to Dashboard! 🔥',
        'toast.timeUpStudy': "Time's up for Study! ⏰",
        'toast.timeUpBreak': "Time's up for Break! ⏰",
        'toast.streakBumped': 'Streak +1 🔥',
        'toast.streakAlready': 'Streak already bumped today 👍',
        'toast.boardSaved': 'Board saved to gallery! 🎨',
        'toast.storageFull': 'Storage full! Delete old boards first.',
        'toast.boardCleared': 'Board & Notes cleared! 🧹',
        'toast.boardSwitched': 'Switched to Board {n} 🎨',
        'toast.imageAdded': 'Image added! Drag it or resize it 🖼️',
        'toast.imageAddedNoStore': 'Storage is full — image added to the board only 📦',
        'toast.imageAddedDropped': 'Image added — storage was full, removed {n} old images 📦',
        'toast.imageBad': 'That image could not be opened ❌',
        'toast.imageSaved': 'Image Saved! 🚀',
        'toast.shareUnsupported': 'Direct sharing not supported here. Use Save to Device!',
        'toast.timerStarted': 'Timer running: {name} ⏱️',
        'toast.timerStopped': 'Saved {time} on: {name} ⏱️',
        'today.title': 'Today',
        'today.pickToday': 'Today', 'today.pickDayTitle': 'Pick the day you are looking at',
        'today.overdue': 'Left over from earlier days',
        'today.emptyTitleDay': 'Nothing on this day',
        'today.emptyBodyDay': 'Drag a task onto this day in the Calendar, or add one on the Tasks page, and it shows up here.',
        'today.studied': 'Studied today',
        'today.focus': 'Focus timer',
        'today.start': 'Start', 'today.startTitle': 'Start the focus timer on this task',
        'today.inTimer': 'In timer', 'today.inTimerTitle': 'This task is running in the focus timer',
        'today.pause': 'Pause', 'today.pauseTitle': 'Pause and save the time',
        'today.resume': 'Resume', 'today.resumeTitle': 'Resume this task timer',
        'today.finish': 'Finish', 'today.finishTitle': 'Mark done and save the time',
        'today.hide': 'Hide timer',
        'today.addTime': 'Add time', 'today.addTimeTitle': 'Log time you spent without the timer',
        'today.manualPlaceholder': '1:30', 'today.manualHint': 'h:mm or minutes',
        'today.manualSave': 'Save', 'today.manualCancel': 'Cancel',
        'today.errEmpty': 'Type the time first ✍️',
        'today.errZero': 'That is zero — nothing to save',
        'today.errFormat': 'Use 1:30 for an hour and a half, or 45 for minutes',
        'today.errMinutes': 'Minutes must be under 60',
        'today.errMax': '12 hours at most in one go',
        'toast.manualSaved': 'Added {time} to: {name} ✅',
        'today.addSubjectTitle': 'Log time for this subject',
        'toast.manualSavedSubject': 'Added {time} to {subject} ✅',
        'today.totalTime': 'Total time on this task',
        'today.save': 'Save',
        'today.done': 'Done',
        'today.saveTitle': 'Mark this task done and save its time',
        'today.undoTitle': 'Mark as not done',
        'today.emptyTitle': 'Nothing on today',
        'today.emptyBody': 'Drag a task onto today in the Calendar, or add one on the Tasks page, and it shows up here.',
        'toast.todaySaved': 'Saved {time} on: {name} ✅',
        'toast.todayDone': 'Done: {name} ✅',
        'toast.todayReopened': 'Back to open: {name}',
        'nav.travel': 'Travel',
        'travel.title': 'Travel', 'travel.sub': 'Every study hour flies you closer',
        'travel.from': 'From Cairo', 'travel.cairo': 'Cairo', 'travel.noDest': 'No destination yet',
        'travel.hint': 'Spin the globe and pick a country from the list',
        'travel.spin': 'Drag to spin the globe', 'travel.globeTitle': 'Spin the globe',
        'travel.pickTitle': 'Pick your destination', 'travel.searchPh': 'Search a country…',
        'travel.flight': '{h} flight from Cairo', 'travel.change': 'Change',
        'travel.newDest': 'Pick a new destination', 'travel.studiedOf': '{a} of {b}',
        'travel.toGo': '{x} to go', 'travel.ratio': '{a} study hour = {b} flight hour',
        'travel.doneNote': 'You made it, pick a new destination',
        'travel.arrivedMsg': 'Welcome to {country}!', 'travel.picked': 'Flying to {country} ✈️',
        'travel.switchTitle': 'Change destination?',
        'travel.switchBody': 'Your progress to {country} starts again from zero.',
        'travel.cancel': 'Cancel', 'travel.confirmGo': 'Change destination',
        'travel.empty': 'No country with that name',
        'travel.modeTitle': 'Theme for this page only', 'travel.light': 'Light', 'travel.dark': 'Dark',
        'travel.buddyStart': 'Time to fly! Pick a destination ✈️',
        'travel.buddyMid': 'Nice start, keep studying 💜',
        'travel.buddyNear': 'So close! A little more 💪',
        'travel.buddyDone': 'You arrived! Congrats 🎉',
        'travel.buddyTitle': 'Talk to me',
        'travel.book': 'Book now', 'travel.bookTo': 'Book now to {country}', 'travel.bookNone': 'Pick a country first',
        'travel.tkBrand': 'Study flight', 'travel.tkConfirmed': 'Confirmed', 'travel.tkFrom': 'Cairo',
        'travel.tkFlight': 'Flight time', 'travel.tkStudy': 'Study hours', 'travel.tkProgress': 'Progress',
        'travel.tkClose': 'Back', 'travel.tkGo': "Let's fly",
    },
    ar: {
        'page.title': 'مساحة المذاكرة | تركيز كامل',
        'nav.tasks': 'المهام', 'nav.calendar': 'التقويم', 'nav.board': 'اللوحة', 'nav.stats': 'الإحصائيات', 'nav.today': 'النهاردة', 'nav.travel': 'السفر',
        'nav.mode': '⚙️ الوضع', 'nav.modeTitle': 'تغيير وضع الجهاز',
        'nav.darkMode': 'الوضع الليلي', 'nav.lightMode': 'الوضع النهاري', 'nav.langTitle': 'تغيير اللغة',
        'sync.synced': 'متزامن', 'sync.syncing': 'بيزامن…', 'sync.offline': 'أوفلاين',
        'sync.error': 'محتاج إعداد', 'sync.boot': 'مزامنة',
        'auth.title': 'مساحة المذاكرة', 'auth.sub': 'ادخلي عشان تفتحي مساحتك',
        'auth.createSub': 'أول مرة؟ اختاري باسورد',
        'auth.user': 'اليوزر', 'auth.pass': 'الباسورد', 'auth.pass2': 'الباسورد تاني',
        'auth.login': 'دخول', 'auth.create': 'إنشاء الحساب', 'auth.loading': 'بنتأكد…',
        'auth.errUser': 'اليوزر غلط', 'auth.errWrong': 'الباسورد غلط',
        'auth.errShort': 'الباسورد لازم 6 حروف على الأقل',
        'auth.errMismatch': 'الباسوردين مش زي بعض',
        'auth.errExists': 'الحساب موجود بالفعل — سجّلي دخول',
        'auth.errMany': 'محاولات كتير — استني دقيقة',
        'auth.errNetwork': 'مفيش نت — حاولي تاني',
        'auth.errNotEnabled': 'تسجيل الدخول بالإيميل مش مفعّل في Firebase لسه',
        'auth.errGeneric': 'حصلت مشكلة — حاولي تاني',
        'auth.tabLogin': 'تسجيل الدخول', 'auth.tabCreate': 'إنشاء حساب', 'auth.logout': 'تسجيل الخروج',
        'auth.errNoUser': 'مفيش حساب باليوزر ده لسه — اضغطي «إنشاء حساب»',
        'sync.now': 'مزامنة الآن', 'sync.nowDone': 'اتزامن ✅', 'sync.nowFail': 'المزامنة فشلت — حاولي تاني',
        'sync.nowOffline': 'مفيش نت — هنزامن أول ما يرجع', 'sync.nowSetup': 'إعداد Firebase لسه ناقص',
        'device.title': 'أهلاً بيكي في مساحتك 🚀',
        'device.sub': 'بتستخدمي التطبيق إزاي النهارده؟',
        'device.mouse': 'ماوس (كمبيوتر)', 'device.touch': 'لمس (موبايل/تابلت)',
        'form.newTitle': 'مهمة مذاكرة جديدة', 'form.updateTitle': 'تعديل مهمة المذاكرة',
        'form.namePh': 'اسم المهمة (اختياري)',
        'form.save': 'حفظ المهمة', 'form.update': 'تعديل المهمة', 'form.subjectTitle': 'المادة',
        'form.subjectLabel': 'المادة', 'form.autoChip': 'تلقائي', 'form.lectureLabel': 'محاضرة رقم',
        'form.unitLabel': 'Unit', 'form.quickLabel': 'حاجات متكررة',
        'form.quickHint': 'دوسة واحدة تضيفها. دوسي مطول على الزرار عشان تمسحيها.',
        'form.savePreset': '＋ احفظيها في المتكررة', 'form.previewLabel': 'هتتحفظ باسم',
        'form.previewEmpty': 'اختاري المادة أو اكتبي اسم المهمة',
        'form.noPresets': 'مفيش حاجات متكررة لسه — اختاري المادة والمطلوب واحفظيها من تحت',
        'form.lectureWord': 'محاضرة', 'form.presetTitle': 'دوسي مطول عشان تمسحيها',
        'req.explain': 'شرح', 'req.review': 'مراجعة', 'req.homework': 'واجب',
        'req.practice': 'حل تدريبات', 'req.exam': 'امتحان',
        'toast.taskAddedName': 'اتضافت: {name}', 'toast.presetSaved': 'اتحفظت في المتكررة ✅',
        'toast.presetDeleted': 'اتشالت من المتكررة', 'toast.presetExists': 'موجودة عندك خلاص',
        'toast.presetNeedReq': 'اختاري المطلوب الأول (واجب، مراجعة…)',
        'toast.swReset': 'اتصفرت — مش هتتحسب في وقت اليوم',
        'prio.urgent': 'مستعجل', 'prio.medium': 'متوسط', 'prio.normal': 'عادي',
        'subject.auto': 'تلقائي (من اسم المهمة)', 'subject.arabic': 'عربي', 'subject.english': 'إنجليزي',
        'subject.programming': 'برمجة', 'subject.history': 'تاريخ', 'subject.other': 'تاني',
        'cal.studyTimer': 'مؤقت المذاكرة', 'cal.breakTimer': 'مؤقت البريك', 'cal.minPh': 'دقايق', 'cal.secPh': 'ثواني',
        'cal.start': 'ابدأ', 'cal.stop': 'إيقاف', 'cal.reset': 'تصفير',
        'cal.progress': 'تقدم الأسبوع', 'cal.unassigned': 'مهام مش متحددة', 'cal.title': 'تقويم المذاكرة',
        'day.sun': 'الأحد', 'day.mon': 'الاتنين', 'day.tue': 'الثلاثاء', 'day.wed': 'الأربعاء',
        'day.thu': 'الخميس', 'day.fri': 'الجمعة', 'day.sat': 'السبت',
        'day.sunShort': 'حد', 'day.monShort': 'اتنين', 'day.tueShort': 'تلات', 'day.wedShort': 'أربع',
        'day.thuShort': 'خميس', 'day.friShort': 'جمعة', 'day.satShort': 'سبت',
        'board.board': 'لوحة', 'board.colorTitle': 'اختاري اللون',
        'board.select': 'تحديد', 'board.pen': 'قلم', 'board.gouache': 'جواش',
        'board.highlighter': 'تظليل', 'board.eraser': 'ممحاة',
        'board.line': 'خط', 'board.arrow': 'سهم', 'board.rect': 'مستطيل', 'board.circle': 'دايرة',
        'board.triangle': 'مثلث', 'board.diamond': 'معين',
        'board.images': 'صور', 'board.addNote': 'إضافة ملاحظة', 'board.save': 'حفظ', 'board.clear': 'مسح',
        'board.stopwatch': 'ساعة الإيقاف', 'board.swReset': 'تصفير',
        'board.smaller': 'أصغر', 'board.bigger': 'أكبر', 'board.done': 'خلصت',
        'board.savedBoards': 'اللوحات المحفوظة', 'board.searchPh': 'دوّري بالتاريخ أو الوقت (مثلاً ٩/١٧)...',
        'board.unknownDate': 'تاريخ غير معروف', 'board.notePlaceholder': 'اكتبي هنا...',
        'stats.title': 'لوحة إحصائياتك',
        'stats.sub': 'تابعي إنتاجيتك واستمرارك وكملي!',
        'stats.share': 'شاركي تقدمك', 'stats.backup': 'نسخة احتياطية', 'stats.restore': 'استرجاع',
        'stats.totalTime': 'إجمالي وقت المذاكرة', 'stats.completed': 'المهام المكتملة',
        'stats.today': 'النهارده', 'stats.week': 'الأسبوع ده',
        'stats.streak': 'أيام متتالية 🔥', 'stats.streakBtn': '+١ يوم', 'stats.best': 'أطول سلسلة',
        'stats.lastStudied': 'آخر مذاكرة:', 'stats.chart': 'توزيع وقت المذاكرة الأسبوعي',
        'stats.subjectTitle': 'ساعات كل مادة',
        'stats.focusSection': 'وقت التركيز',
        'stats.consistencySection': 'الاستمرارية',
        'stats.thisWeek': 'الأسبوع ده', 'stats.allTime': 'من الأول',
        'stats.leastWeek': 'أقل مادة ذاكرتيها الأسبوع ده: {subject} ({time}). تحطي ليها وقت؟',
        'stats.leastAll': 'أقل مادة ذاكرتيها لحد دلوقتي: {subject} ({time}). تحطي ليها وقت؟',
        'stats.leastNone': 'لسه مفيش وقت متسجل على أي مادة — شغلي مؤقت على مهمة وهتلاقيه هنا.',
        'share.title': 'كارت تقدمك', 'share.sub': 'معمول مخصوص لستوري إنستجرام.',
        'share.download': '📥 نزّلي الصورة', 'share.send': '🚀 شاركي على طول',
        'share.cardTitle': 'جلسة مذاكرة مكتملة', 'share.cardHero': 'تركيز كامل 🚀',
        'share.totalFocus': 'إجمالي وقت التركيز', 'share.tasksDone': 'مهام مكتملة',
        'share.streakCard': 'الأيام المتتالية', 'share.footer': 'اتعمل في مساحتك 💻',
        'share.shareTitle': 'تقدمي في المذاكرة 🔥', 'share.shareText': 'تركيز كامل 🚀',
        'confirm.title': 'متأكدة؟', 'confirm.cancel': 'إلغاء', 'confirm.delete': 'حذف',
        'confirm.deleteTask': 'نمسح المهمة دي؟',
        'img.title': 'صورك', 'img.close': 'قفل', 'img.fromDevice': 'من الجهاز',
        'img.empty': 'لسه مفيش صور محفوظة — ضيفي واحدة من جهازك.',
        'task.edit': 'تعديل', 'task.delete': 'حذف',
        'timer.startTitle': 'شغّلي مؤقت المهمة', 'timer.stopTitle': 'وقفي مؤقت المهمة',
        'unit.h': ' س', 'unit.m': ' د', 'unit.day1': 'يوم', 'unit.days': 'أيام',
        'unit.task1': 'مهمة', 'unit.tasks': 'مهام',
        'date.today': 'النهارده', 'date.yesterday': 'امبارح',
        'toast.taskName': 'اكتبي اسم المهمة الأول ⚠️',
        'toast.taskAdded': 'المهمة اتضافت 🎉',
        'toast.taskUpdated': 'المهمة اتعدلت ✨',
        'toast.taskDeleted': 'المهمة اتمسحت 🗑️',
        'toast.taskRestored': 'المهمة رجعت ✅',
        'toast.undo': 'رجوع', 'toast.undone': 'اتّرجع',
        'toast.backupDone': 'النسخة الاحتياطية اتنزلت 📥',
        'toast.restored': 'البيانات رجعت 🚀 بيعيد التحميل...',
        'toast.replaced': 'تم استبدال المهام — {n} مهمة ✅',
        'toast.replacedLocal': 'اتحفظ محليًا، والسحابة هتتزامن لما النت يرجع.',
        'toast.importError': 'فيه مشكلة في الملف ❌',
        'toast.savedToDash': 'اتسجل {time} في الإحصائيات 🔥',
        'toast.timeUpStudy': 'وقت المذاكرة خلص ⏰',
        'toast.timeUpBreak': 'وقت البريك خلص ⏰',
        'toast.streakBumped': 'يوم زيادة 🔥',
        'toast.streakAlready': 'اليوم متحسب خلاص 👍',
        'toast.boardSaved': 'اللوحة اتحفظت في المعرض 🎨',
        'toast.storageFull': 'المساحة اتملت! امسحي لوحات قديمة الأول.',
        'toast.boardCleared': 'اللوحة والملاحظات اتمسحوا 🧹',
        'toast.boardSwitched': 'رحتي للوحة {n} 🎨',
        'toast.imageAdded': 'الصورة اتضافت! اسحبيها أو كبريها 🖼️',
        'toast.imageAddedNoStore': 'المساحة اتملت — الصورة على اللوحة بس 📦',
        'toast.imageAddedDropped': 'الصورة اتضافت — المساحة كانت مليانة ومسحنا {n} صورة قديمة 📦',
        'toast.imageBad': 'الصورة دي مش بتفتح ❌',
        'toast.imageSaved': 'الصورة اتحفظت 🚀',
        'toast.shareUnsupported': 'المشاركة المباشرة مش متاحة هنا. نزّليها على الجهاز!',
        'toast.timerStarted': 'المؤقت شغال على: {name} ⏱️',
        'toast.timerStopped': 'اتسجل {time} على: {name} ⏱️',
        'today.title': 'النهاردة',
        'today.pickToday': 'النهاردة', 'today.pickDayTitle': 'اختاري اليوم اللي بتشوفيه',
        'today.overdue': 'متأخرة من أيام فاتت',
        'today.emptyTitleDay': 'مفيش حاجة على اليوم ده',
        'today.emptyBodyDay': 'اسحبي مهمة على اليوم ده في التقويم، أو ضيفي واحدة من صفحة المهام، وهتلاقيها هنا.',
        'today.studied': 'ذاكرتي النهاردة',
        'today.focus': 'مؤقت التركيز',
        'today.start': 'ابدأ', 'today.startTitle': 'شغّلي المؤقت على المهمة دي',
        'today.inTimer': 'في المؤقت', 'today.inTimerTitle': 'المهمة دي شغالة في المؤقت',
        'today.pause': 'وقفي', 'today.pauseTitle': 'وقفي واحفظي الوقت',
        'today.resume': 'كمّلي', 'today.resumeTitle': 'كمّلي مؤقت المهمة دي',
        'today.finish': 'خلصت', 'today.finishTitle': 'خلّصيها واحفظي الوقت',
        'today.hide': 'إخفاء المؤقت',
        'today.addTime': 'ضيفي وقت', 'today.addTimeTitle': 'سجّلي وقت من غير المؤقت',
        'today.manualPlaceholder': '١:٣٠', 'today.manualHint': 'س:د أو دقايق',
        'today.manualSave': 'احفظي', 'today.manualCancel': 'إلغاء',
        'today.errEmpty': 'اكتبي الوقت الأول ✍️',
        'today.errZero': 'ده صفر — مفيش حاجة تتسجل',
        'today.errFormat': 'اكتبي ١:٣٠ لساعة ونص، أو ٤٥ للدقايق',
        'today.errMinutes': 'الدقايق لازم تكون أقل من ٦٠',
        'today.errMax': '١٢ ساعة كتير في مرة واحدة',
        'toast.manualSaved': 'اتضاف {time} على: {name} ✅',
        'today.addSubjectTitle': 'سجّلي وقت للمادة دي',
        'toast.manualSavedSubject': 'اتضاف {time} على {subject} ✅',
        'today.totalTime': 'إجمالي الوقت على المهمة',
        'today.save': 'احفظي',
        'today.done': 'تمت',
        'today.saveTitle': 'خلّصي المهمة دي واحفظي وقتها',
        'today.undoTitle': 'رجّعيها مش مكتملة',
        'today.emptyTitle': 'مفيش حاجة على النهاردة',
        'today.emptyBody': 'اسحبي مهمة على النهاردة في التقويم، أو ضيفي واحدة من صفحة المهام، وهتلاقيها هنا.',
        'toast.todaySaved': 'اتسجل {time} على: {name} ✅',
        'toast.todayDone': 'خلصت: {name} ✅',
        'toast.todayReopened': 'رجعت مفتوحة: {name}',
        'nav.travel': 'السفر',
        'travel.title': 'السفر', 'travel.sub': 'كل ساعة مذاكرة بتقرّبك خطوة',
        'travel.from': 'من القاهرة', 'travel.cairo': 'القاهرة', 'travel.noDest': 'لسه مفيش وجهة',
        'travel.hint': 'لفّي الكرة بإيدك واختاري دولة من القائمة',
        'travel.spin': 'اسحبي عشان تلفّي الكرة', 'travel.globeTitle': 'لفّي الكرة',
        'travel.pickTitle': 'اختاري وجهتك', 'travel.searchPh': 'دوّري على دولة…',
        'travel.flight': '{h} طيران من القاهرة', 'travel.change': 'تغيير',
        'travel.newDest': 'اختاري وجهة جديدة', 'travel.studiedOf': '{a} من {b}',
        'travel.toGo': 'فاضل {x}', 'travel.ratio': '{a} ساعة مذاكرة = {b} ساعة طيران',
        'travel.doneNote': 'وصلتي! اختاري وجهة جديدة',
        'travel.arrivedMsg': 'أهلاً بيكي في {country}!', 'travel.picked': 'طيران على {country} ✈️',
        'travel.switchTitle': 'تغيير الوجهة؟',
        'travel.switchBody': 'تقدمك في رحلة {country} هيرجع من الأول.',
        'travel.cancel': 'إلغاء', 'travel.confirmGo': 'تغيير الوجهة',
        'travel.empty': 'مفيش دولة بالاسم ده',
        'travel.modeTitle': 'ثيم الصفحة دي بس', 'travel.light': 'نهاري', 'travel.dark': 'ليلي',
        'travel.buddyStart': 'يلا نطير! اختاري وجهتك ✈️',
        'travel.buddyMid': 'بداية حلوة، كمّلي مذاكرة 💜',
        'travel.buddyNear': 'قربتي أوي! فاضل شوية 💪',
        'travel.buddyDone': 'وصلتي! مبروك 🎉',
        'travel.buddyTitle': 'كلميني',
        'travel.book': 'احجزي الآن', 'travel.bookTo': 'احجزي الآن إلى {country}', 'travel.bookNone': 'اختاري دولة الأول',
        'travel.tkBrand': 'رحلة مذاكرة', 'travel.tkConfirmed': 'مؤكدة', 'travel.tkFrom': 'القاهرة',
        'travel.tkFlight': 'مدة الرحلة', 'travel.tkStudy': 'ساعات المذاكرة', 'travel.tkProgress': 'التقدم',
        'travel.tkClose': 'رجوع', 'travel.tkGo': 'يلا نطير',
    }
};

let currentLang = (function () {
    try { return localStorage.getItem(LANG_KEY) === 'ar' ? 'ar' : 'en'; } catch (e) { return 'en'; }
})();

function t(key, vars) {
    const table = I18N[currentLang] || I18N.en;
    let s = table[key] !== undefined ? table[key] : (I18N.en[key] !== undefined ? I18N.en[key] : key);
    if (vars) {
        Object.keys(vars).forEach(k => { s = s.split('{' + k + '}').join(vars[k]); });
    }
    return s;
}

function L(value) {
    const s = String(value);
    if (currentLang !== 'ar') return s;
    return s.replace(/[0-9]/g, d => AR_DIGITS[+d]);
}

function localeTag() { return currentLang === 'ar' ? 'ar-EG' : 'en-US'; }

function escapeHtml(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
}

let tasks = safeParse('studyTasks', []);
let savedBoards = safeParse('savedBoards', []);
let studyStats = safeParse('studyStats', { totalSec: 0, daily: [0,0,0,0,0,0,0], streak: 0, lastStudyDate: null, currentWeekStart: null });
let editingTaskId = null; 

let deviceMode = localStorage.getItem('deviceMode');

let currentDisplayPercent = 0;
let targetPercent = 0;
let progressAnimFrame = null;

let intervals = { study: null, break: null };
let timeRemaining = { study: 0, break: 0 };

let swSeconds = parseInt(localStorage.getItem('tempSwSeconds')) || 0;
let swInterval = null;

let canvas = null;
let ctx = null;
let container = null;
let colorPicker = null;
let thicknessSlider = null;

let isDrawing = false;
let currentTool = 'pen';
let activeThickness = 4;
let startX = 0, startY = 0, lastX = 0, lastY = 0;

let mainCanvasBackup = document.createElement('canvas');
let selCanvas = document.createElement('canvas'); 
let sel = { active: false, x: 0, y: 0, w: 0, h: 0, imgData: null, isMoving: false, startX: 0, startY: 0, srcImage: null, scale: 1 };

const stickyPastels = ['#FFB3BA', '#FFDFBA', '#FFFFBA', '#BAFFC9', '#BAE1FF', '#EBE4F4', '#B5A1D9', '#9FB4D4'];

let currentBoardIndex = 1;
let savedStickies = safeParse('studyStickies_1', null);
if (!savedStickies) {
    savedStickies = safeParse('studyStickies', []);
}

let savedImages = safeParse('studyImages', []);
normalizeStats();
normalizeTasks();

function initApp() {
    canvas = document.getElementById('whiteboard');
    if (canvas) ctx = canvas.getContext('2d');
    container = document.getElementById('canvas-container');
    colorPicker = document.getElementById('color-picker');
    thicknessSlider = document.getElementById('line-width');

    if (thicknessSlider) { 
        thicknessSlider.addEventListener('input', (e) => { activeThickness = e.target.value; }); 
    }
    
    applyLanguage();
    updateSwDisplay(); 

    const startApp = function () {
        if (!deviceMode) {
            document.getElementById('device-prompt').style.display = 'flex';
        } else {
            document.getElementById('device-prompt').style.display = 'none';
            runWorkspace();
        }
        if (window.StudySync && window.StudySync.start) window.StudySync.start();
    };

    if (window.VisitLog) window.VisitLog.start();
    if (window.AppAuth) window.AppAuth.init(startApp);
    else startApp();
}

function selectDevice(mode) {
    deviceMode = mode;
    localStorage.setItem('deviceMode', mode);
    document.getElementById('device-prompt').style.display = 'none';
    runWorkspace();
}

function resetDeviceChoice() {
    document.getElementById('device-prompt').style.display = 'flex';
}

function runWorkspace() {
    if (localStorage.getItem('studyTheme') === 'dark') {
        document.body.classList.add('dark-mode');
        const themeBtn = document.getElementById('theme-toggle');
        if (themeBtn) themeBtn.innerText = t('nav.lightMode');
    }
    
    if (deviceMode === 'mouse') {
        setupMouseDragZones();
    }

    renderTasks();
    renderStickies();
    renderGallery();
    ensureTaskTimerTick();
    
    setTimeout(() => { 
        resizeCanvas(); 
        fillCanvasWhite(); 
        loadCanvas(); 
    }, 150);
}

if (document.readyState === 'loading') { document.addEventListener('DOMContentLoaded', initApp); } 
else { setTimeout(initApp, 0); }

function toggleTheme() {
    document.body.classList.toggle('dark-mode');
    const isDark = document.body.classList.contains('dark-mode');
    localStorage.setItem('studyTheme', isDark ? 'dark' : 'light');
    syncDirty('prefs');
    document.getElementById('theme-toggle').innerText = isDark ? t('nav.lightMode') : t('nav.darkMode');
    updateProgress(); 
}

let toastTimer = null;
function showToast(message) {
    const toast = document.getElementById('toast');
    if (!toast) return;
    clearTimeout(toastTimer);
    toast.innerHTML = '';
    toast.innerText = message;
    toast.classList.add('show');
    toastTimer = setTimeout(() => { toast.classList.remove('show'); }, 3000);
}

function showUndoToast(message, onUndo, ms) {
    const toast = document.getElementById('toast');
    if (!toast) { if (onUndo) onUndo(); return; }
    clearTimeout(toastTimer);
    toast.innerHTML = '';
    const span = document.createElement('span');
    span.innerText = message;
    const btn = document.createElement('button');
    btn.className = 'toast-undo-btn';
    btn.innerText = t('toast.undo');
    btn.onclick = () => {
        clearTimeout(toastTimer);
        toast.classList.remove('show');
        toast.innerHTML = '';
        onUndo();
    };
    toast.appendChild(span);
    toast.appendChild(btn);
    toast.classList.add('show');
    toastTimer = setTimeout(() => { toast.classList.remove('show'); toast.innerHTML = ''; }, ms || 6000);
}

function switchTab(viewId) {
    if (viewId !== 'view3' && sel.active) stampSelection();
    document.querySelectorAll('.view').forEach(el => el.classList.remove('active'));
    document.querySelectorAll('.nav-buttons button').forEach(el => el.classList.remove('active'));
    document.getElementById(viewId).classList.add('active');
    document.getElementById('btn-' + viewId).classList.add('active');
    
    if(viewId === 'view3') setTimeout(() => { resizeCanvas(); loadCanvas(); }, 50); 
    if(viewId === 'view4') renderDashboard(); 
    if(viewId === 'view5') renderToday(); 
    if(viewId === 'view6') renderTravel(); 
    if (typeof travelBuddyToggle === 'function') travelBuddyToggle(viewId === 'view6');
}

function exportData() {
    const data = {
        tasks: localStorage.getItem('studyTasks') || "[]",
        stickies: localStorage.getItem('studyStickies_1') || localStorage.getItem('studyStickies') || "[]", 
        boards: localStorage.getItem('savedBoards') || "[]",
        images: localStorage.getItem('studyImages') || "[]",
        stats: localStorage.getItem('studyStats') || "{}", 
        theme: localStorage.getItem('studyTheme') || "light",
        device: localStorage.getItem('deviceMode') || "mouse",
        lang: localStorage.getItem(LANG_KEY) || "en"
    };
    const blob = new Blob([JSON.stringify(data)], {type: "application/json"});
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a'); a.href = url;
    a.download = `StudyWorkspace_Backup_${new Date().toISOString().split('T')[0]}.json`;
    a.click(); showToast(t('toast.backupDone'));
}

function readImportedTasks(raw) {
    if (raw == null) return null;
    if (Array.isArray(raw)) return raw.slice();
    try {
        const parsed = JSON.parse(raw);
        return Array.isArray(parsed) ? parsed : null;
    } catch (e) { return null; }
}

function importData(event) {
    const file = event.target.files[0]; if(!file) return;
    const reader = new FileReader();
    reader.onload = function(e) {
        try {
            const data = JSON.parse(e.target.result);
            if(data.stickies) {
                localStorage.setItem('studyStickies_1', data.stickies);
                localStorage.setItem('studyStickies', data.stickies);
            }
            if(data.boards) localStorage.setItem('savedBoards', data.boards);
            if(data.images) {
                try {
                    const incoming = JSON.parse(data.images);
                    if (Array.isArray(incoming) && incoming.length) {
                        const known = {};
                        (savedImages || []).forEach(im => { known[im.id] = true; });
                        incoming.forEach(im => { if (im && im.id && !known[im.id]) savedImages.push(im); });
                        while (savedImages.length > 20) savedImages.shift();
                        localStorage.setItem('studyImages', JSON.stringify(savedImages));
                    }
                } catch(e) {}
            }
            if(data.stats) localStorage.setItem('studyStats', data.stats);
            if(data.theme) localStorage.setItem('studyTheme', data.theme);
            if(data.device) localStorage.setItem('deviceMode', data.device);
            if(data.lang) localStorage.setItem(LANG_KEY, data.lang === 'ar' ? 'ar' : 'en');
            // the tasks in the file replace the cloud list; they do not merge with it
            const list = readImportedTasks(data.tasks);
            if (list) {
                const stamp = Date.now();
                list.forEach(function (tk, i) {
                    if (!tk || typeof tk !== 'object') return;
                    if (tk.id == null) tk.id = 'task-' + (stamp + i);
                    tk.updatedAt = stamp;            // the import is the newest edit there is
                });
                localStorage.setItem('studyTasks', JSON.stringify(list));
            }
            const finish = function (message, delay) {
                showToast(message);
                setTimeout(function () { location.reload(); }, delay || 1600);
            };
            const sync = window.StudySync;
            if (!list || !sync || typeof sync.replaceTasks !== 'function') return finish(t('toast.restored'));
            const keep = {};
            list.forEach(function (tk) { if (tk && tk.id != null) keep[String(tk.id)] = true; });
            const known = (typeof sync.knownTaskIds === 'function') ? sync.knownTaskIds() : [];
            const gone = known.filter(function (id) { return !keep[String(id)]; });
            sync.replaceTasks(list).then(function (res) {
                if (res && res.ok) return finish(t('toast.replaced').replace('{n}', list.length));
                sync.queueTaskReplace(gone);
                finish(t('toast.replacedLocal'), 2200);
            }).catch(function () {
                sync.queueTaskReplace(gone);
                finish(t('toast.replacedLocal'), 2200);
            });
        } catch(err) { showToast(t('toast.importError')); }
    };
    reader.readAsText(file);
}

/* ============================================================
   2027-01-02: add-task form rebuilt around subject chips,
   lecture number / unit / what-is-needed, and repeated tasks
   ============================================================ */
const REQS = ['explain', 'review', 'homework', 'practice', 'exam'];
const PRESET_KEY = 'studyQuickPresets';
let formSubject = 'auto';
let formReq = '';
let lectureAutoFilled = false;

function pickSubject(subject, noSuggest) {
    formSubject = SUBJECTS.indexOf(subject) >= 0 ? subject : 'auto';
    const hidden = document.getElementById('task-subject');
    if (hidden) hidden.value = formSubject;
    document.querySelectorAll('#subject-chips .chip').forEach(b => {
        b.classList.toggle('active', b.getAttribute('data-subject') === formSubject);
    });
    const lec = document.getElementById('task-lecture');
    if (lec && !noSuggest && formSubject !== 'auto' && (!lec.value || lectureAutoFilled)) {
        const next = suggestNextLecture(formSubject);
        lec.value = next ? String(next) : '';
        lectureAutoFilled = !!next;
    }
    updateFormPreview();
}

function pickReq(req) {
    formReq = (formReq === req) ? '' : req;
    document.querySelectorAll('#req-chips .chip').forEach(b => {
        b.classList.toggle('active', b.getAttribute('data-req') === formReq);
    });
    updateFormPreview();
}

function onLectureInput() {
    lectureAutoFilled = false;
    const lec = document.getElementById('task-lecture');
    if (lec) lec.value = String(lec.value).replace(/[^0-9]/g, '').slice(0, 4);
    updateFormPreview();
}

/* "محاضرة ١٣" / "Lecture 13" / "L13" inside an old task name */
function parseLecture(name) {
    const s = String(name || '');
    const m = s.match(/(?:محاضرة|محاضره|lecture|lec)\s*[#:٫]?\s*([0-9٠-٩]+)/i) || s.match(/(?:^|\s)L\s*([0-9٠-٩]+)/i);
    if (!m) return 0;
    const digits = String(m[1]).replace(/[٠-٩]/g, d => String(AR_DIGITS.indexOf(d)));
    const n = parseInt(digits, 10);
    return isFinite(n) && n > 0 ? n : 0;
}

/* Display-only order for a task name: «محاضرة ١٢ · Workshop part 2 · Unit 3 — مراجعة»
   The stored name is never touched — this only decides how it is read on the card:
   the lecture number first, then the rest of the name, then the unit and what is
   needed for it. A name with no lecture part is shown exactly as it is stored. */
const TASK_NAME_SEP = /\s+[—–|·]\s+|\s+-\s+/;
const TASK_LECTURE_PART = /^(?:محاضرة|محاضره|lecture|lec\.?)\s*[#:٫]?\s*[0-9٠-٩]+$/i;
const TASK_LECTURE_SHORT = /^L\s*[0-9٠-٩]+$/i;
const TASK_UNIT_PART = /^(?:unit|وحدة|الوحدة)\b/i;

function taskDisplayName(task) {
    const name = String((task && task.name) || '');
    const parts = name.split(TASK_NAME_SEP).map(p => p.trim()).filter(Boolean);
    if (parts.length < 2) return name;
    const lectureIndex = parts.findIndex(p => TASK_LECTURE_PART.test(p) || TASK_LECTURE_SHORT.test(p));
    if (lectureIndex < 0) return name;
    let unitIndex = -1;
    for (let i = 0; i < parts.length; i++) {
        if (i !== lectureIndex && TASK_UNIT_PART.test(parts[i])) { unitIndex = i; break; }
    }
    const lecture = parts[lectureIndex];
    const middle = parts.filter((p, i) => i !== lectureIndex && (unitIndex < 0 || i < unitIndex)).join(' — ');
    const tail = unitIndex >= 0 ? parts.slice(unitIndex).join(' — ') : '';
    return [lecture, middle, tail].filter(Boolean).join(' · ');
}

function suggestNextLecture(subject) {
    let max = 0;
    (tasks || []).forEach(task => {
        if (!task) return;
        if (subject !== 'auto' && task.subject !== subject) return;
        let n = Number(task.lecture) || 0;
        if (!n) n = parseLecture(task.name);
        if (n > max) max = n;
    });
    return max ? max + 1 : 0;
}

function formParts() {
    const nameEl = document.getElementById('task-name');
    const lecEl = document.getElementById('task-lecture');
    const unitEl = document.getElementById('task-unit');
    return {
        typed: nameEl ? nameEl.value.trim() : '',
        lecture: lecEl ? String(lecEl.value).replace(/[^0-9]/g, '') : '',
        unit: unitEl ? unitEl.value.trim() : '',
        subject: formSubject,
        req: formReq
    };
}

function composeTaskName(p) {
    const parts = [];
    const base = p.typed || (p.subject !== 'auto' ? t('subject.' + p.subject) : '');
    if (base) parts.push(base);
    if (p.lecture) parts.push(t('form.lectureWord') + ' ' + L(p.lecture));
    if (p.unit) parts.push(/^[0-9]+$/.test(p.unit) ? 'Unit ' + L(p.unit) : p.unit);
    if (p.req) parts.push(t('req.' + p.req));
    return parts.join(' — ');
}

function updateFormPreview() {
    const box = document.getElementById('form-preview');
    if (!box) return;
    const name = composeTaskName(formParts());
    box.innerHTML = '';
    const label = document.createElement('span');
    label.className = 'preview-label';
    label.textContent = t('form.previewLabel');
    const value = document.createElement('span');
    value.className = 'preview-value';
    value.textContent = name || t('form.previewEmpty');
    box.appendChild(label);
    box.appendChild(value);
}

function resetTaskForm() {
    ['task-name', 'task-lecture', 'task-unit'].forEach(id => {
        const el = document.getElementById(id);
        if (el) el.value = '';
    });
    formReq = '';
    lectureAutoFilled = false;
    document.querySelectorAll('#req-chips .chip').forEach(b => b.classList.remove('active'));
    pickSubject('auto');
}

function newTaskId() {
    let id = 'task-' + Date.now();
    while ((tasks || []).some(t => t && t.id === id)) id = 'task-' + (Date.now() + Math.floor(Math.random() * 997) + 1);
    return id;
}

/* ---------- repeated tasks: one tap adds, press and hold deletes ---------- */

function loadQuickPresets() {
    let list = safeParse(PRESET_KEY, null);
    if (!Array.isArray(list)) {
        list = [
            { id: 'preset-ar-hw', subject: 'arabic', req: 'homework' },
            { id: 'preset-en-hw', subject: 'english', req: 'homework' },
            { id: 'preset-pr-hw', subject: 'programming', req: 'homework' }
        ];
        try { localStorage.setItem(PRESET_KEY, JSON.stringify(list)); } catch (e) {}
    }
    return list.filter(p => p && p.id && SUBJECTS.indexOf(p.subject) >= 0 && REQS.indexOf(p.req) >= 0);
}
let quickPresets = loadQuickPresets();

function saveQuickPresets() {
    try { localStorage.setItem(PRESET_KEY, JSON.stringify(quickPresets)); } catch (e) {}
}

function presetLabel(preset) {
    return t('req.' + preset.req) + ' ' + t('subject.' + preset.subject);
}

function renderQuickPresets() {
    const box = document.getElementById('quick-chips');
    if (!box) return;
    box.innerHTML = '';
    if (!quickPresets.length) {
        const empty = document.createElement('span');
        empty.className = 'chip-empty';
        empty.textContent = t('form.noPresets');
        box.appendChild(empty);
        return;
    }
    quickPresets.forEach(preset => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'chip chip-quick';
        btn.style.setProperty('--chip-color', SUBJECT_COLORS[preset.subject] || 'var(--lavender-dark)');
        btn.textContent = presetLabel(preset);
        btn.title = t('form.presetTitle');
        let holdTimer = null;
        let held = false;
        const clearHold = () => { if (holdTimer) { clearTimeout(holdTimer); holdTimer = null; } };
        btn.addEventListener('pointerdown', () => {
            held = false;
            clearHold();
            holdTimer = setTimeout(() => {
                holdTimer = null;
                held = true;
                btn.classList.add('press-hold');
                deleteQuickPreset(preset);
            }, 650);
        });
        ['pointerup', 'pointerleave', 'pointercancel'].forEach(ev => btn.addEventListener(ev, clearHold));
        btn.addEventListener('contextmenu', e => e.preventDefault());
        btn.addEventListener('click', e => {
            if (held) { held = false; e.preventDefault(); return; }
            addPresetTask(preset);
        });
        box.appendChild(btn);
    });
}

function removeTaskById(id) {
    const i = tasks.findIndex(t => t.id === id);
    if (i < 0) return;
    if (tasks[i].timerRunning) { tasks[i].timerRunning = false; tasks[i].lastTick = null; }
    tasks.splice(i, 1);
    saveTasksToStorage(); renderTasks(); updateProgress();
}

function addPresetTask(preset) {
    const lecture = suggestNextLecture(preset.subject);
    const name = composeTaskName({ typed: '', lecture: lecture ? String(lecture) : '', unit: '', subject: preset.subject, req: preset.req });
    const task = {
        id: newTaskId(),
        name: name,
        priority: 'normal',
        location: 'saved-tasks',
        checked: false,
        subject: preset.subject,
        lecture: lecture || 0,
        req: preset.req,
        unit: '',
        timeSec: 0,
        commitSec: 0,
        timerRunning: false,
        lastTick: null
    };
    tasks.unshift(task);
    saveTasksToStorage(); renderTasks();
    showUndoToast(t('toast.taskAddedName', { name: name }), () => removeTaskById(task.id));
}

function deleteQuickPreset(preset) {
    const i = quickPresets.findIndex(p => p.id === preset.id);
    if (i < 0) return;
    const removed = quickPresets.splice(i, 1)[0];
    saveQuickPresets(); renderQuickPresets();
    showUndoToast(t('toast.presetDeleted'), () => {
        quickPresets.splice(i, 0, removed);
        saveQuickPresets(); renderQuickPresets();
    });
}

function saveCurrentAsPreset() {
    const p = formParts();
    const subject = (p.subject === 'auto') ? guessSubject(composeTaskName(p)) : p.subject;
    if (!p.req) return showToast(t('toast.presetNeedReq'));
    if (quickPresets.some(q => q.subject === subject && q.req === p.req)) return showToast(t('toast.presetExists'));
    quickPresets.push({ id: 'preset-' + Date.now(), subject: subject, req: p.req });
    saveQuickPresets(); renderQuickPresets();
    showToast(t('toast.presetSaved'));
}

function saveTask() {
    const p = formParts();
    const name = composeTaskName(p);
    const priorityEl = document.getElementById('task-priority');
    const priority = priorityEl ? priorityEl.value : 'normal';
    if (!name) return showToast(t('toast.taskName'));
    const subject = (p.subject === 'auto') ? guessSubject(name) : p.subject;
    const lecture = p.lecture ? Number(p.lecture) : 0;

    if (editingTaskId) {
        const task = tasks.find(t => t.id === editingTaskId);
        if (task) {
            task.name = name;
            task.priority = priority;
            task.subject = subject;
            if (lecture) task.lecture = lecture;
            if (p.req) task.req = p.req;
            if (p.unit) task.unit = p.unit;
        }
        editingTaskId = null;
        resetTaskForm();
        refreshFormLabels();
        showToast(t('toast.taskUpdated'));
    } else {
        tasks.unshift({
            id: newTaskId(),
            name: name,
            priority: priority,
            location: 'saved-tasks',
            checked: false,
            subject: subject,
            lecture: lecture,
            req: p.req || '',
            unit: p.unit || '',
            timeSec: 0,
            commitSec: 0,
            timerRunning: false,
            lastTick: null
        });
        showToast(t('toast.taskAdded'));
        resetTaskForm();
    }
    saveTasksToStorage(); renderTasks(); switchTab('view2');
}

/* "عربي — محاضرة ١٣ — واجب" read back into its pieces, so editing an old
   task fills the same fields and never stacks the same pieces twice */
const REQ_WORDS = {
    explain: ['شرح', 'explain'],
    review: ['مراجعة', 'review'],
    homework: ['واجب', 'homework'],
    practice: ['حل تدريبات', 'practice'],
    exam: ['امتحان', 'exam']
};

function reqFromSegment(seg) {
    const s = String(seg || '').trim().toLowerCase();
    let found = '';
    Object.keys(REQ_WORDS).forEach(key => {
        if (!found && REQ_WORDS[key].indexOf(s) >= 0) found = key;
    });
    return found;
}

function parseTaskName(name) {
    const parts = String(name || '').split(' — ');
    const out = { base: (parts[0] || '').trim(), lecture: 0, unit: '', req: '' };
    parts.slice(1).forEach(rawSeg => {
        const seg = rawSeg.trim();
        if (!seg) return;
        if (/^(?:محاضرة|محاضره|lecture|lec)\s*[#:]?\s*[0-9٠-٩]+$/i.test(seg)) {
            out.lecture = parseLecture('محاضرة ' + seg.replace(/[^0-9٠-٩]/g, ''));
            return;
        }
        const unit = seg.match(/^(?:unit|الوحدة)\s*(\S+)$/i);
        if (unit) { out.unit = unit[1]; return; }
        const req = reqFromSegment(seg);
        if (req) { out.req = req; return; }
        out.base = out.base ? out.base + ' — ' + seg : seg;   // anything else stays in the name
    });
    return out;
}

function editTask(id) {
    const task = tasks.find(t => t.id === id); if(!task) return;
    editingTaskId = id;
    const parsed = parseTaskName(task.name);
    const lecNo = Number(task.lecture) || parsed.lecture;
    const unitVal = task.unit || parsed.unit;
    document.getElementById('task-name').value = parsed.base;
    document.getElementById('task-priority').value = task.priority;
    const lec = document.getElementById('task-lecture');
    if (lec) lec.value = lecNo ? String(lecNo) : '';
    const unit = document.getElementById('task-unit');
    if (unit) unit.value = unitVal;
    formReq = REQS.indexOf(task.req) >= 0 ? task.req : parsed.req;
    lectureAutoFilled = false;
    document.querySelectorAll('#req-chips .chip').forEach(b => b.classList.toggle('active', b.getAttribute('data-req') === formReq));
    pickSubject(SUBJECTS.indexOf(task.subject) >= 0 ? task.subject : 'other', true);
    refreshFormLabels();
    switchTab('view1');
}

let __taskStampCache = null;
let __taskIdSet = null;
function taskSig(t) { const c = Object.assign({}, t); delete c.updatedAt; return JSON.stringify(c); }
function stampTaskUpdates() {
    const now = Date.now();
    const ids = {};
    (tasks || []).forEach(t => { if (t && t.id != null) ids[String(t.id)] = true; });
    if (!__taskStampCache) {
        __taskStampCache = {};
        __taskIdSet = ids;
        (tasks || []).forEach(t => { if (t && t.id != null) __taskStampCache[t.id] = taskSig(t); });
        return;
    }
    (tasks || []).forEach(t => {
        if (!t || t.id == null) return;
        const sig = taskSig(t);
        if (__taskStampCache[t.id] !== sig) { t.updatedAt = now; __taskStampCache[t.id] = sig; }
    });
    if (__taskIdSet && window.StudySync) {
        Object.keys(__taskIdSet).forEach(id => { if (!ids[id]) { window.StudySync.noteDelete('tasks', id); delete __taskStampCache[id]; } });
        Object.keys(ids).forEach(id => { if (!__taskIdSet[id]) window.StudySync.clearDelete('tasks', id); });
    }
    __taskIdSet = ids;
}

/* after the cloud rewrites the list, everything in it is by definition in sync */
function reseedTaskStamps() {
    __taskStampCache = {};
    __taskIdSet = {};
    (tasks || []).forEach(t => {
        if (!t || t.id == null) return;
        __taskStampCache[t.id] = taskSig(t);
        __taskIdSet[String(t.id)] = true;
    });
}

function saveTasksToStorage() {
    try { stampTaskUpdates(); localStorage.setItem('studyTasks', JSON.stringify(tasks)); } catch (e) {}
    syncDirty('tasks');
}
function deleteTask(id) {
    const task = tasks.find(t => t.id === id);
    if (!task) return;
    openConfirm(t('confirm.deleteTask'), task.name, () => removeTaskWithUndo(id));
}

function removeTaskWithUndo(id) {
    const index = tasks.findIndex(t => t.id === id);
    if (index < 0) return;
    const removed = tasks[index];
    if (removed.timerRunning) { removed.timerRunning = false; removed.lastTick = null; }
    tasks.splice(index, 1);
    saveTasksToStorage(); renderTasks(); updateProgress();
    showUndoToast(t('toast.taskDeleted'), () => {
        tasks.splice(index, 0, removed);
        saveTasksToStorage(); renderTasks(); updateProgress();
        showToast(t('toast.taskRestored'));
    });
}
function toggleCheck(id) {
    const task = tasks.find(t => t.id === id);
    if(task) { task.checked = !task.checked; saveTasksToStorage(); renderTasks(); updateProgress(); }
}

function renderTasks() {
    const savedTasksContainer = document.getElementById('saved-tasks');
    if (!savedTasksContainer) return;
    savedTasksContainer.innerHTML = '';
    document.querySelectorAll('.day-card').forEach(col => { col.innerHTML = ''; });

    tasks.forEach(task => {
        const div = document.createElement('div');
        div.className = `task-item ${task.priority} ${task.checked ? 'checked' : ''}`;
        if(task.id.startsWith('task-') && Date.now() - parseInt(task.id.split('-')[1]) < 5000) { div.classList.add('new-task'); }
        div.id = task.id; 
        
        if (deviceMode === 'mouse') { div.draggable = true; div.ondragstart = drag; } 
        else if (deviceMode === 'touch') { div.addEventListener('touchstart', handleTaskTouchStart, {passive: false}); }

        const showCheckbox = task.location !== 'saved-tasks' ? 'style="display:flex;"' : '';
        const isChecked = task.checked ? 'checked' : '';
        const subjectOptions = SUBJECTS.map(s => `<option value="${s}"${task.subject === s ? ' selected' : ''}>${escapeHtml(t('subject.' + s))}</option>`).join('');
        const timerTitle = task.timerRunning ? t('timer.stopTitle') : t('timer.startTitle');
        const shownName = taskDisplayName(task);
        div.style.setProperty('--stripe-subject', SUBJECT_COLORS[task.subject] || 'var(--lavender-dark)');

        div.innerHTML = `
            <span class="task-rings" aria-hidden="true"><i></i><i></i></span>
            <div class="task-top">
                <span class="task-prio" aria-hidden="true"></span>
                <span class="task-dot" aria-hidden="true"></span>
                <span class="task-text" dir="auto" title="${escapeHtml(task.name)}">${escapeHtml(shownName)}</span>
                <div class="task-actions">
                    <button class="btn-edit bouncy-hover" onclick="editTask('${task.id}')" title="${escapeHtml(t('task.edit'))}">✎</button>
                    <button class="btn-delete bouncy-hover" onclick="deleteTask('${task.id}')" title="${escapeHtml(t('task.delete'))}">✕</button>
                </div>
            </div>
            <div class="task-controls">
                <label class="custom-checkbox-wrapper" ${showCheckbox}>
                    <input type="checkbox" onchange="toggleCheck('${task.id}')" ${isChecked}>
                    <span class="checkmark"></span>
                </label>
                <select class="subject-select" title="${escapeHtml(t('form.subjectTitle'))}" onchange="setTaskSubject('${task.id}', this.value)">${subjectOptions}</select>
                <button type="button" class="task-timer-btn${task.timerRunning ? ' running' : ''}" onclick="toggleTaskTimer('${task.id}')" title="${escapeHtml(timerTitle)}">
                    <span class="tt-icon">${task.timerRunning ? '⏸' : '▶'}</span>
                    <span class="tt-time" id="timer-${task.id}">${fmtTaskTimer(task.timeSec)}</span>
                </button>
            </div>
        `;
        const container = document.getElementById(task.location) || savedTasksContainer;
        container.appendChild(div);
    });
    markTodayColumn();
    updateProgress();
    renderToday();
}

/* the day column that counts as today (after 5am) gets the marked name */
function markTodayColumn() {
    const todayId = realTodayKey();
    document.querySelectorAll('.day-col').forEach(col => {
        const card = col.querySelector('.day-card');
        col.classList.toggle('is-today', !!card && card.id === todayId);
    });
}

function setupMouseDragZones() {
    document.querySelectorAll('.day-card, #saved-tasks').forEach(zone => {
        zone.ondragover = (e) => { e.preventDefault(); zone.classList.add('hover'); };
        zone.ondragleave = (e) => { zone.classList.remove('hover'); };
        zone.ondrop = (e) => {
            e.preventDefault(); zone.classList.remove('hover');
            const taskId = e.dataTransfer.getData("text/plain");
            if (taskId) {
                const task = tasks.find(t => t.id === taskId);
                if (task) { task.location = zone.id; if(zone.id === 'saved-tasks') task.checked = false; saveTasksToStorage(); renderTasks(); }
            }
        };
    });
}
function drag(ev) { ev.dataTransfer.setData("text/plain", ev.target.id); setTimeout(() => ev.target.style.opacity = '0.5', 0); }

let draggedTaskID = null;
let touchGhost = null;
let dragHoldTimer = null;
let dragArmed = false;
let dragStartX = 0;
let dragStartY = 0;

const DRAG_HOLD_MS = 480;      /* hold this long before a task can be moved */
const DRAG_MOVE_TOLERANCE = 10; /* px of movement that means "this is a scroll, not a hold" */

function clearDragHold() {
    if (dragHoldTimer) { clearTimeout(dragHoldTimer); dragHoldTimer = null; }
}

function handleTaskTouchStart(e) {
    const tag = e.target.tagName.toLowerCase();
    if (tag === 'button' || tag === 'input' || tag === 'select' || tag === 'option' || e.target.classList.contains('checkmark') || e.target.closest('.task-controls')) return;
    const el = this;
    const touch = e.touches[0];
    clearDragHold();
    draggedTaskID = el.id;
    dragArmed = false;
    dragStartX = touch.clientX;
    dragStartY = touch.clientY;
    el.classList.add('drag-ready');
    dragHoldTimer = setTimeout(() => { dragHoldTimer = null; beginTaskDrag(el); }, DRAG_HOLD_MS);
    document.addEventListener('touchmove', handleTaskTouchMove, { passive: false });
    document.addEventListener('touchend', handleTaskTouchEnd);
    document.addEventListener('touchcancel', handleTaskTouchCancel);
}

function beginTaskDrag(el) {
    if (!draggedTaskID || !el) return;
    dragArmed = true;
    el.classList.remove('drag-ready');
    el.classList.add('dragging');
    touchGhost = el.cloneNode(true);
    touchGhost.style.position = 'fixed';
    touchGhost.style.opacity = '0.85';
    touchGhost.style.zIndex = '10000';
    touchGhost.style.pointerEvents = 'none';
    touchGhost.style.margin = '0';
    touchGhost.style.width = el.offsetWidth + 'px';
    touchGhost.style.left = dragStartX - (el.offsetWidth / 2) + 'px';
    touchGhost.style.top = dragStartY - (el.offsetHeight / 2) + 'px';
    document.body.appendChild(touchGhost);
    if (navigator.vibrate) { try { navigator.vibrate(12); } catch (err) {} }
}

function handleTaskTouchMove(e) {
    if (!draggedTaskID) return;
    const touch = e.touches[0];
    if (!dragArmed) {
        /* moved before the hold finished: this is a scroll, so let the page scroll */
        if (Math.abs(touch.clientX - dragStartX) > DRAG_MOVE_TOLERANCE || Math.abs(touch.clientY - dragStartY) > DRAG_MOVE_TOLERANCE) {
            clearDragState();
        }
        return;
    }
    e.preventDefault();
    if (touchGhost) {
        touchGhost.style.left = touch.clientX - (touchGhost.offsetWidth / 2) + 'px';
        touchGhost.style.top = touch.clientY - (touchGhost.offsetHeight / 2) + 'px';
    }
}

function dropDraggedTask(id, x, y) {
    const target = document.elementFromPoint(x, y);
    if (!target) return;
    const dropZone = target.closest('.day-card, #saved-tasks');
    if (!dropZone) return;
    const task = tasks.find(t => t.id === id);
    if (!task) return;
    if (task.location === dropZone.id) return;
    task.location = dropZone.id;
    if (dropZone.id === 'saved-tasks') task.checked = false;
    saveTasksToStorage(); renderTasks();
}

function clearDragState() {
    clearDragHold();
    document.removeEventListener('touchmove', handleTaskTouchMove);
    document.removeEventListener('touchend', handleTaskTouchEnd);
    document.removeEventListener('touchcancel', handleTaskTouchCancel);
    if (touchGhost) { touchGhost.remove(); touchGhost = null; }
    document.querySelectorAll('.task-item.dragging, .task-item.drag-ready').forEach(n => n.classList.remove('dragging', 'drag-ready'));
    draggedTaskID = null;
    dragArmed = false;
}

function handleTaskTouchEnd(e) {
    const id = draggedTaskID;
    const armed = dragArmed;
    const touch = e.changedTouches && e.changedTouches[0];
    const x = touch ? touch.clientX : 0;
    const y = touch ? touch.clientY : 0;
    clearDragState();
    if (armed && id) dropDraggedTask(id, x, y);
}

function handleTaskTouchCancel() { clearDragState(); }

function animateProgress() {
    let diff = targetPercent - currentDisplayPercent;
    if (Math.abs(diff) < 0.5) { currentDisplayPercent = targetPercent; progressAnimFrame = null; } 
    else { currentDisplayPercent += diff * 0.15; progressAnimFrame = requestAnimationFrame(animateProgress); }
    
    let p = Math.max(0, Math.min(100, Math.round(currentDisplayPercent)));
    const progressCircle = document.getElementById('progress-circle');
    const progressText = document.getElementById('progress-text');
    if(progressCircle) progressCircle.style.background = `conic-gradient(var(--baby-blue-dark) ${p}%, transparent ${p}%)`;
    if(progressText) progressText.innerText = L(p) + '%';
}
function updateProgress() {
    const calendarTasks = tasks.filter(t => t.location !== 'saved-tasks');
    const checkedTasks = calendarTasks.filter(t => t.checked);
    targetPercent = calendarTasks.length > 0 ? Math.round((checkedTasks.length / calendarTasks.length) * 100) : 0;
    if(!progressAnimFrame) animateProgress();
}
function startTimer(type) {
    if(intervals[type]) return;
    const minInput = document.getElementById(`${type}-m`).value || 0, secInput = document.getElementById(`${type}-s`).value || 0;
    if(timeRemaining[type] === 0) timeRemaining[type] = (parseInt(minInput) * 60) + parseInt(secInput);
    if(timeRemaining[type] <= 0) return;
    intervals[type] = setInterval(() => {
        timeRemaining[type]--; updateTimerDisplay(type);
        if(timeRemaining[type] <= 0) { stopTimer(type); showToast(type === 'study' ? t('toast.timeUpStudy') : t('toast.timeUpBreak')); }
    }, 1000);
}
function stopTimer(type) { clearInterval(intervals[type]); intervals[type] = null; }
function resetTimer(type) { stopTimer(type); timeRemaining[type] = 0; document.getElementById(`${type}-m`).value = ''; document.getElementById(`${type}-s`).value = ''; updateTimerDisplay(type); }
function updateTimerDisplay(type) {
    const m = Math.floor(timeRemaining[type] / 60).toString().padStart(2, '0'), s = (timeRemaining[type] % 60).toString().padStart(2, '0');
    document.getElementById(`${type}-display`).innerText = `${L(m)}:${L(s)}`;
}

function updateSwDisplay() {
    let h = Math.floor(swSeconds / 3600).toString().padStart(2, '0');
    let m = Math.floor((swSeconds % 3600) / 60).toString().padStart(2, '0');
    let s = (swSeconds % 60).toString().padStart(2, '0');
    const display = document.getElementById('stopwatch-display'); 
    if (display) display.innerText = `${L(h)}:${L(m)}:${L(s)}`;
}

function startStopwatch() { 
    if(!swInterval) {
        swInterval = setInterval(() => { 
            swSeconds++; 
            updateSwDisplay(); 
            localStorage.setItem('tempSwSeconds', swSeconds);
        }, 1000); 
    }
}

function stopStopwatch() { clearInterval(swInterval); swInterval = null; }

function resetStopwatchMain() {
    stopStopwatch();
    if (swSeconds > 0) {
        /* 2027-01-02: the board stopwatch no longer adds to today's study time */
        swSeconds = 0;
        localStorage.setItem('tempSwSeconds', 0);
        updateSwDisplay();
        showToast(t('toast.swReset'));
    }
}

function getWeekStart(d) {
    let date = new Date(d);
    date.setHours(0,0,0,0);
    let day = date.getDay();
    let diff = date.getDate() - day; 
    return new Date(date.setDate(diff)).getTime();
}

/* a day only counts for the streak once 5 minutes are saved in it */
const STREAK_MIN_SEC = 300;

function saveTimeToDashboard(seconds, subject, opts) {
    seconds = Math.round(Number(seconds) || 0);
    if (seconds <= 0) return;
    opts = opts || {};
    let now = siteDayStart();   /* the site's day starts at 5am */
    let todayDate = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    let todayIdx = now.getDay();
    let currentWeek = getWeekStart(now);

    if (studyStats.currentWeekStart !== currentWeek) {
        studyStats.daily = [0,0,0,0,0,0,0];
        resetSubjectWeek();
        studyStats.currentWeekStart = currentWeek;
    }
    if (!studyStats.currentWeekStart) studyStats.currentWeekStart = currentWeek;

    /* the time always lands in the day, whatever its size */
    studyStats.totalSec = (Number(studyStats.totalSec) || 0) + seconds;
    studyStats.daily[todayIdx] = (Number(studyStats.daily[todayIdx]) || 0) + seconds;
    if (subject && SUBJECTS.indexOf(subject) >= 0) {
        studyStats.subjectTotal[subject] = (Number(studyStats.subjectTotal[subject]) || 0) + seconds;
        studyStats.subjectWeek[subject] = (Number(studyStats.subjectWeek[subject]) || 0) + seconds;
    }

    /* the streak counts the day only after STREAK_MIN_SEC of saved study */
    const dayTotal = Number(studyStats.daily[todayIdx]) || 0;
    const alreadyCounted = studyStats.lastStudyDate && daysBetween(studyStats.lastStudyDate, todayDate) === 0;
    if (dayTotal >= STREAK_MIN_SEC && !alreadyCounted) {
        if (studyStats.lastStudyDate) {
            const diffDays = daysBetween(studyStats.lastStudyDate, todayDate);
            if (diffDays === 1) {
                studyStats.streak = (studyStats.streak || 0) + 1;
            } else if (diffDays > 1) {
                studyStats.streak = 1;
            } else if (!studyStats.streak) {
                studyStats.streak = 1;
            }
        } else {
            studyStats.streak = 1;
        }
        studyStats.lastStudyDate = todayDate.toISOString();
    }
    studyStats.bestStreak = Math.max(studyStats.bestStreak || 0, studyStats.streak || 0);

    try { localStorage.setItem('studyStats', JSON.stringify(studyStats)); } catch(e) {}
    syncDirty('stats');
    if(document.getElementById('view4').classList.contains('active')) renderDashboard();
    if (!opts.silent) showToast(t('toast.savedToDash', { time: fmtDur(seconds) }));
}

function renderDashboard() {
    normalizeStats();
    const set = (id, text) => { const el = document.getElementById(id); if (el) el.innerText = text; };
    set('stat-time', fmtDur(studyStats.totalSec));
    set('stat-tasks', L(tasks.filter(t => t.checked).length));
    const streakWord = (n) => (n === 1 ? t('unit.day1') : t('unit.days'));
    set('stat-streak', `${L(studyStats.streak)} ${streakWord(studyStats.streak)}`);
    set('stat-best', `${L(studyStats.bestStreak || 0)} ${streakWord(studyStats.bestStreak || 0)}`);

    const todayIdx = siteDayStart().getDay();
    set('stat-today', fmtDur(studyStats.daily[todayIdx] || 0));
    const weekTotal = studyStats.daily.reduce((a, b) => a + (Number(b) || 0), 0);
    set('stat-week', fmtDur(weekTotal));
    set('stat-last', studyStats.lastStudyDate ? friendlyDate(studyStats.lastStudyDate) : '—');

    const maxSec = Math.max(...studyStats.daily, 1);
    for (let i = 0; i < 7; i++) {
        const val = Number(studyStats.daily[i]) || 0;
        const bar = document.getElementById(`bar-${i}`);
        if (bar) bar.style.height = val ? `${Math.max(3, (val / maxSec) * 100)}%` : '0%';
        const label = document.getElementById(`barval-${i}`);
        if (label) label.innerText = fmtDur(val);
        const wrap = bar ? bar.parentElement : null;
        if (wrap) wrap.classList.toggle('today', i === todayIdx);
    }
    renderSubjectStats();
}

function openShareModal() { 
    document.getElementById('share-modal').style.display = 'flex'; 
    drawShareCanvas(); 
}
function closeShareModal() { document.getElementById('share-modal').style.display = 'none'; }

function drawShareCanvas() {
    const sc = document.getElementById('share-canvas'); 
    sc.width = 1080; sc.height = 1920;
    const sCtx = sc.getContext('2d');
    
    const emojiFont = "'Segoe UI Emoji', 'Apple Color Emoji', 'Noto Color Emoji', sans-serif";
    
    let gradient = sCtx.createLinearGradient(0, 0, 1080, 1920);
    gradient.addColorStop(0, "#F9F6FC"); 
    gradient.addColorStop(1, "#EBE4F4"); 
    sCtx.fillStyle = gradient; 
    sCtx.fillRect(0, 0, 1080, 1920);

    sCtx.filter = 'blur(120px)';
    sCtx.fillStyle = "rgba(181, 161, 217, 0.45)";
    sCtx.beginPath(); sCtx.arc(150, 200, 350, 0, Math.PI*2); sCtx.fill();
    sCtx.fillStyle = "rgba(159, 180, 212, 0.45)";
    sCtx.beginPath(); sCtx.arc(950, 1650, 400, 0, Math.PI*2); sCtx.fill();
    sCtx.filter = 'none';

    sCtx.fillStyle = "rgba(74, 74, 104, 0.04)";
    for(let x = 0; x < 1080; x += 60) { 
        for(let y = 0; y < 1920; y += 60) { 
            sCtx.beginPath(); sCtx.arc(x, y, 2.5, 0, Math.PI*2); sCtx.fill(); 
        } 
    }

    sCtx.fillStyle = "#8E8E9F"; 
    sCtx.font = `800 45px 'Nunito', sans-serif`; 
    sCtx.textAlign = "center";
    sCtx.direction = currentLang === 'ar' ? 'rtl' : 'ltr';
    sCtx.fillText(t('share.cardTitle'), 540, 260);
    
    sCtx.fillStyle = "#4A4A68"; 
    sCtx.font = `900 135px 'Nunito', ${emojiFont}`; 
    sCtx.shadowColor = "rgba(181, 161, 217, 0.5)";
    sCtx.shadowBlur = 30;
    sCtx.shadowOffsetY = 15;
    sCtx.fillText(t('share.cardHero'), 540, 410);
    sCtx.shadowBlur = 0;
    sCtx.shadowOffsetY = 0;

    function drawStatCard(yOffset, title, value, emoji) {
        const x = 100, w = 880, h = 330, r = 40;
        
        sCtx.fillStyle = "rgba(255, 255, 255, 0.7)"; 
        sCtx.strokeStyle = "rgba(255, 255, 255, 0.9)"; 
        sCtx.lineWidth = 4;
        
        sCtx.shadowColor = "rgba(159, 180, 212, 0.25)";
        sCtx.shadowBlur = 35;
        sCtx.shadowOffsetY = 20;
        
        sCtx.beginPath(); 
        if(sCtx.roundRect) { sCtx.roundRect(x, yOffset, w, h, r); } 
        else { sCtx.rect(x, yOffset, w, h); }
        sCtx.fill(); sCtx.stroke();
        
        sCtx.shadowBlur = 0; sCtx.shadowOffsetY = 0;
        
        sCtx.fillStyle = "#FFFFFF";
        sCtx.beginPath(); sCtx.arc(x + 170, yOffset + 165, 95, 0, Math.PI*2); sCtx.fill();
        
        sCtx.textAlign = "center";
        sCtx.textBaseline = "middle";
        sCtx.font = `85px ${emojiFont}`; 
        sCtx.fillText(emoji, x + 170, yOffset + 172);

        sCtx.textAlign = "left";
        sCtx.textBaseline = "alphabetic";
        sCtx.fillStyle = "#8E8E9F"; 
        sCtx.font = `800 45px 'Nunito', sans-serif`; 
        sCtx.fillText(title, x + 320, yOffset + 140);
        
        sCtx.fillStyle = "#4A4A68"; 
        sCtx.font = `900 100px 'Nunito', sans-serif`; 
        sCtx.fillText(value, x + 320, yOffset + 250);
        sCtx.textAlign = "center";
    }

    let h = Math.floor(studyStats.totalSec / 3600);
    let m = Math.floor((studyStats.totalSec % 3600) / 60);

    drawStatCard(580, t('share.totalFocus'), `${L(h)}${t('unit.h')} ${L(m)}${t('unit.m')}`, "⏳");
    const doneCount = tasks.filter(t => t.checked).length;
    drawStatCard(950, t('share.tasksDone'), `${L(doneCount)} ${doneCount === 1 ? t('unit.task1') : t('unit.tasks')}`, "🎯");
    drawStatCard(1320, t('share.streakCard'), `${L(studyStats.streak)} ${studyStats.streak === 1 ? t('unit.day1') : t('unit.days')}`, "🔥");

    sCtx.font = `700 40px 'Nunito', ${emojiFont}`; 
    sCtx.fillStyle = "#9FB4D4";
    sCtx.fillText(t('share.footer'), 540, 1820);
}

function downloadShareImage() {
    const sc = document.getElementById('share-canvas');
    const a = document.createElement('a'); a.href = sc.toDataURL("image/png");
    a.download = `Study_Progress_${new Date().toISOString().split('T')[0]}.png`;
    a.click(); showToast(t('toast.imageSaved'));
}

async function nativeShareImage() {
    const sc = document.getElementById('share-canvas');
    sc.toBlob(async (blob) => {
        try {
            const file = new File([blob], "Study_Progress.png", { type: "image/png" });
            if (navigator.canShare && navigator.canShare({ files: [file] })) {
                await navigator.share({ title: t('share.shareTitle'), text: t('share.shareText'), files: [file] });
            } else { showToast(t('toast.shareUnsupported')); }
        } catch (error) { console.log("Sharing failed", error); }
    });
}

function fillCanvasWhite() {}

function resizeCanvas() {
    if(!canvas || !container || !ctx) return;
    sel.active = false; sel.isMoving = false; sel.srcImage = null; showResizeBar(false);
    const dataURL = canvas.width > 0 && canvas.height > 0 ? canvas.toDataURL() : null; 
    canvas.width = container.offsetWidth || window.innerWidth; 
    canvas.height = container.offsetHeight || 750;
    
    if (dataURL) {
        const img = new Image(); img.src = dataURL; 
        img.onload = () => { ctx.drawImage(img, 0, 0); updateMainCanvasImage(); };
    } else { updateMainCanvasImage(); }
    ctx.lineCap = 'round'; ctx.lineJoin = 'round';
}
window.addEventListener('resize', resizeCanvas);

function updateMainCanvasImage() {
    if(!canvas) return;
    mainCanvasBackup.width = canvas.width;
    mainCanvasBackup.height = canvas.height;
    const bCtx = mainCanvasBackup.getContext('2d');
    bCtx.drawImage(canvas, 0, 0);
}

const saveCanvas = () => { 
    syncDirty('canvas', currentBoardIndex);
    if(!canvas || !ctx) return; 
    try { localStorage.setItem('studyCanvas_' + currentBoardIndex, canvas.toDataURL('image/png')); } catch(e) {}
};

function loadCanvas() {
    let savedImage = localStorage.getItem('studyCanvas_' + currentBoardIndex);
    if (!savedImage && currentBoardIndex === 1) { savedImage = localStorage.getItem('studyCanvas'); }
    
    if (savedImage && canvas && ctx) {
        const img = new Image();
        img.src = savedImage;
        img.onload = () => { 
            ctx.drawImage(img, 0, 0); 
            updateMainCanvasImage(); 
        };
    }
}

function switchBoard(index) {
    if (sel.active) stampSelection(); 
    
    saveCanvas();
    saveStickiesToStorage();
    
    currentBoardIndex = index;
    
    document.querySelectorAll('.board-tab').forEach(b => b.classList.remove('active'));
    const activeTab = document.getElementById('tab-board-' + index);
    if(activeTab) activeTab.classList.add('active');
    
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    loadCanvas();
    
    let loadedStickies = localStorage.getItem('studyStickies_' + index);
    if (!loadedStickies && index === 1) { loadedStickies = localStorage.getItem('studyStickies'); }
    savedStickies = loadedStickies ? JSON.parse(loadedStickies) : [];
    renderStickies();
    
    showToast(t('toast.boardSwitched', { n: L(index) }));
}

function stampSelection() {
    if (sel.active && selCanvas.width > 0 && ctx) {
        if (mainCanvasBackup.width > 0) {
            ctx.clearRect(0, 0, canvas.width, canvas.height);
            ctx.globalAlpha = 1.0; ctx.globalCompositeOperation = 'source-over'; ctx.shadowBlur = 0;
            ctx.drawImage(mainCanvasBackup, 0, 0);
        }
        ctx.globalAlpha = 1.0;
        ctx.drawImage(selCanvas, sel.x, sel.y); 
        sel.active = false;
        updateMainCanvasImage();
        saveCanvas(); 
    }
    sel.active = false;
    sel.isMoving = false;
    sel.srcImage = null;
    showResizeBar(false);
}

function setTool(tool) {
    if (sel.active) stampSelection();
    
    if (ctx && mainCanvasBackup.width > 0) {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        ctx.globalAlpha = 1.0; ctx.globalCompositeOperation = 'source-over'; ctx.shadowBlur = 0;
        ctx.drawImage(mainCanvasBackup, 0, 0);
    }
    
    currentTool = tool;
    document.querySelectorAll('.toolbar button').forEach(b => b.classList.remove('active'));
    const btn = document.getElementById('tool-' + tool);
    if(btn) btn.classList.add('active');
    
    updateMainCanvasImage();
}

function getMouseCoordinates(e) { 
    const rect = canvas.getBoundingClientRect(); 
    const scaleX = canvas.width / rect.width;
    const scaleY = canvas.height / rect.height;
    return { x: (e.clientX - rect.left) * scaleX, y: (e.clientY - rect.top) * scaleY }; 
}
function getTouchCoordinates(e) { 
    const rect = canvas.getBoundingClientRect(); 
    const scaleX = canvas.width / rect.width;
    const scaleY = canvas.height / rect.height;
    return { x: (e.touches[0].clientX - rect.left) * scaleX, y: (e.touches[0].clientY - rect.top) * scaleY }; 
}

function handleStart(pos) {
    if(!ctx || !canvas) return;
    lastX = pos.x; lastY = pos.y;
    if (currentTool === 'select') {
        if (sel.active) {
            if (pos.x >= sel.x && pos.x <= sel.x + sel.w && pos.y >= sel.y && pos.y <= sel.y + sel.h) {
                sel.isMoving = true; sel.startX = pos.x - sel.x; sel.startY = pos.y - sel.y; return;
            } else stampSelection();
        }
        isDrawing = true; startX = pos.x; startY = pos.y; return;
    }
    stampSelection();
    isDrawing = true; startX = pos.x; startY = pos.y;
    ctx.beginPath(); ctx.moveTo(startX, startY);
}

function handleMove(pos) {
    if(!ctx || !canvas) return;
    if (currentTool === 'select') {
        if (sel.isMoving && sel.active) {
            ctx.globalAlpha = 1.0; ctx.globalCompositeOperation = 'source-over'; ctx.shadowBlur = 0;
            ctx.clearRect(0, 0, canvas.width, canvas.height);
            if(mainCanvasBackup.width > 0) ctx.drawImage(mainCanvasBackup, 0, 0);
            sel.x = pos.x - sel.startX; sel.y = pos.y - sel.startY;
            ctx.globalAlpha = 1.0; ctx.drawImage(selCanvas, sel.x, sel.y); 
            ctx.setLineDash([5, 5]); ctx.strokeStyle = '#9FB4D4'; ctx.lineWidth = 2;
            ctx.strokeRect(sel.x, sel.y, sel.w, sel.h); ctx.setLineDash([]);
        } else if (isDrawing) {
            ctx.globalAlpha = 1.0; ctx.globalCompositeOperation = 'source-over'; ctx.shadowBlur = 0;
            ctx.clearRect(0, 0, canvas.width, canvas.height);
            if(mainCanvasBackup.width > 0) ctx.drawImage(mainCanvasBackup, 0, 0);
            ctx.setLineDash([5, 5]); ctx.strokeStyle = '#9FB4D4'; ctx.lineWidth = 2;
            ctx.strokeRect(startX, startY, pos.x - startX, pos.y - startY); ctx.setLineDash([]);
        }
        lastX = pos.x; lastY = pos.y; return;
    }

    if (!isDrawing) { lastX = pos.x; lastY = pos.y; return; }
    
    const hex = colorPicker ? colorPicker.value : '#B5A1D9'; 
    ctx.lineWidth = activeThickness; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
    
    if (currentTool === 'pen' || currentTool === 'eraser') {
        ctx.shadowBlur = 0;
        ctx.globalCompositeOperation = currentTool === 'eraser' ? 'destination-out' : 'source-over'; 
        ctx.strokeStyle = currentTool === 'eraser' ? 'rgba(0,0,0,1)' : hex; 
        ctx.globalAlpha = 1.0;
        ctx.beginPath(); ctx.moveTo(lastX, lastY); ctx.lineTo(pos.x, pos.y); ctx.stroke();
    } else {
        ctx.globalAlpha = 1.0; ctx.globalCompositeOperation = 'source-over'; ctx.shadowBlur = 0;
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        if(mainCanvasBackup.width > 0) ctx.drawImage(mainCanvasBackup, 0, 0);
        
        if (['highlighter', 'gouache'].includes(currentTool)) {
            if (currentTool === 'highlighter') {
                let r = parseInt(hex.slice(1, 3), 16), g = parseInt(hex.slice(3, 5), 16), b = parseInt(hex.slice(5, 7), 16);
                ctx.strokeStyle = `rgba(${r}, ${g}, ${b}, 0.08)`; ctx.globalAlpha = 1.0; 
            } else {
                ctx.globalAlpha = 0.2; ctx.shadowBlur = activeThickness * 1.5; ctx.shadowColor = hex; ctx.strokeStyle = hex;
            }
            ctx.lineTo(pos.x, pos.y); ctx.stroke();
        } else {
            ctx.globalAlpha = 1.0; ctx.strokeStyle = hex; ctx.beginPath();
            if (currentTool === 'rect') ctx.strokeRect(startX, startY, pos.x - startX, pos.y - startY); 
            else if (currentTool === 'circle') { let radius = Math.sqrt(Math.pow(pos.x - startX, 2) + Math.pow(pos.y - startY, 2)); ctx.arc(startX, startY, radius, 0, 2 * Math.PI); ctx.stroke(); } 
            else if (currentTool === 'line') { ctx.moveTo(startX, startY); ctx.lineTo(pos.x, pos.y); ctx.stroke(); } 
            else if (currentTool === 'arrow') {
                ctx.moveTo(startX, startY); ctx.lineTo(pos.x, pos.y); ctx.stroke();
                let angle = Math.atan2(pos.y - startY, pos.x - startX);
                ctx.beginPath(); ctx.moveTo(pos.x, pos.y);
                ctx.lineTo(pos.x - 15 * Math.cos(angle - Math.PI / 6), pos.y - 15 * Math.sin(angle - Math.PI / 6));
                ctx.moveTo(pos.x, pos.y);
                ctx.lineTo(pos.x - 15 * Math.cos(angle + Math.PI / 6), pos.y - 15 * Math.sin(angle + Math.PI / 6)); ctx.stroke();
            } 
            else if (currentTool === 'triangle') { ctx.moveTo(startX + (pos.x - startX) / 2, startY); ctx.lineTo(startX, pos.y); ctx.lineTo(pos.x, pos.y); ctx.closePath(); ctx.stroke(); } 
            else if (currentTool === 'diamond') { ctx.moveTo(startX + (pos.x - startX) / 2, startY); ctx.lineTo(pos.x, startY + (pos.y - startY) / 2); ctx.lineTo(startX + (pos.x - startX) / 2, pos.y); ctx.lineTo(startX, startY + (pos.y - startY) / 2); ctx.closePath(); ctx.stroke(); }
        }
    }
    lastX = pos.x; lastY = pos.y;
}

function handleEnd() {
    if(!ctx || !canvas) return;
    ctx.globalAlpha = 1.0; ctx.shadowBlur = 0;
    
    if (currentTool === 'select') {
        if (sel.isMoving) { 
            sel.isMoving = false; ctx.globalAlpha = 1.0; ctx.globalCompositeOperation = 'source-over'; ctx.shadowBlur = 0;
            ctx.clearRect(0, 0, canvas.width, canvas.height);
            if(mainCanvasBackup.width > 0) ctx.drawImage(mainCanvasBackup, 0, 0);
            ctx.drawImage(selCanvas, sel.x, sel.y);
            ctx.setLineDash([5, 5]); ctx.strokeStyle = '#9FB4D4'; ctx.lineWidth = 2;
            ctx.strokeRect(sel.x, sel.y, sel.w, sel.h); ctx.setLineDash([]);
        } else if (isDrawing) { 
            isDrawing = false; 
            let rw = lastX - startX, rh = lastY - startY;
            sel.x = rw > 0 ? startX : lastX; sel.y = rh > 0 ? startY : lastY;
            sel.w = Math.abs(rw); sel.h = Math.abs(rh);
            
            if (sel.w > 5 && sel.h > 5) {
                ctx.globalAlpha = 1.0; ctx.globalCompositeOperation = 'source-over'; ctx.shadowBlur = 0;
                ctx.clearRect(0, 0, canvas.width, canvas.height);
                if(mainCanvasBackup.width > 0) ctx.drawImage(mainCanvasBackup, 0, 0);
                
                sel.imgData = ctx.getImageData(sel.x, sel.y, sel.w, sel.h); 
                sel.active = true;
                selCanvas.width = sel.w; selCanvas.height = sel.h;
                selCanvas.getContext('2d').putImageData(sel.imgData, 0, 0);

                const srcCopy = document.createElement('canvas');
                srcCopy.width = sel.w; srcCopy.height = sel.h;
                srcCopy.getContext('2d').putImageData(sel.imgData, 0, 0);
                sel.srcImage = srcCopy; sel.scale = 1;
                showResizeBar(true);
                
                if (mainCanvasBackup.width > 0) {
                    const bCtx = mainCanvasBackup.getContext('2d');
                    bCtx.clearRect(sel.x, sel.y, sel.w, sel.h);
                }

                ctx.clearRect(sel.x, sel.y, sel.w, sel.h); updateMainCanvasImage();
                ctx.drawImage(selCanvas, sel.x, sel.y);
                ctx.setLineDash([5, 5]); ctx.strokeStyle = '#9FB4D4'; ctx.lineWidth = 2;
                ctx.strokeRect(sel.x, sel.y, sel.w, sel.h); ctx.setLineDash([]);
            } else sel.active = false;
        }
        return;
    }
    
    if (isDrawing) { isDrawing = false; updateMainCanvasImage(); saveCanvas(); }
}

document.addEventListener('DOMContentLoaded', () => {
    canvas = document.getElementById('whiteboard');
    if (canvas) {
        canvas.addEventListener('mousedown', (e) => { if (deviceMode === 'mouse') handleStart(getMouseCoordinates(e)); });
        canvas.addEventListener('mousemove', (e) => { if (deviceMode === 'mouse') handleMove(getMouseCoordinates(e)); });
        canvas.addEventListener('mouseup', () => { if (deviceMode === 'mouse') handleEnd(); });
        canvas.addEventListener('mouseout', () => { if (deviceMode === 'mouse' && isDrawing) handleEnd(); });

        canvas.addEventListener('touchstart', (e) => { if (deviceMode === 'touch') { e.preventDefault(); handleStart(getTouchCoordinates(e)); } }, {passive: false});
        canvas.addEventListener('touchmove', (e) => { if (deviceMode === 'touch') { e.preventDefault(); handleMove(getTouchCoordinates(e)); } }, {passive: false});
        canvas.addEventListener('touchend', (e) => { if (deviceMode === 'touch') { e.preventDefault(); handleEnd(); } });
    }
});

function clearCanvas() {
    if(!ctx || !canvas) return;
    ctx.clearRect(0, 0, canvas.width, canvas.height); 
    sel.active = false; sel.imgData = null; sel.srcImage = null;
    showResizeBar(false);
    updateMainCanvasImage();
    saveCanvas(); 
    
    savedStickies = [];
    saveStickiesToStorage();
    renderStickies();
    showToast(t('toast.boardCleared'));
}

function saveBoardToGallery() {
    if(!canvas || !ctx) return; 
    if (sel.active) stampSelection();
    
    const rawCanvasURL = canvas.toDataURL('image/png'); 
    const tempCanvas = document.createElement('canvas');
    tempCanvas.width = canvas.width; tempCanvas.height = canvas.height;
    const tempCtx = tempCanvas.getContext('2d');
    tempCtx.drawImage(canvas, 0, 0);
    
    const isDark = document.body.classList.contains('dark-mode');
    
    savedStickies.forEach(note => {
        const x = parseInt(note.left, 10) || 0; const y = parseInt(note.top, 10) || 0;
        tempCtx.shadowColor = "rgba(0,0,0,0.15)"; tempCtx.shadowBlur = 15; tempCtx.shadowOffsetY = 5;
        tempCtx.fillStyle = isDark ? '#2A2A35' : '#FFFFFF';
        tempCtx.beginPath(); tempCtx.roundRect(x, y, 220, 220, 16); tempCtx.fill();
        tempCtx.fillStyle = note.color || '#9FB4D4';
        tempCtx.beginPath(); tempCtx.roundRect(x, y, 220, 14, [16, 16, 0, 0]); tempCtx.fill();
        tempCtx.shadowBlur = 0; tempCtx.shadowOffsetY = 0;
        
        const rtlNote = currentLang === 'ar';
        tempCtx.direction = rtlNote ? 'rtl' : 'ltr';
        tempCtx.textAlign = rtlNote ? 'right' : 'left';
        const noteTextX = rtlNote ? x + 200 : x + 20;
        tempCtx.fillStyle = isDark ? '#EAEAEA' : '#4A4A68'; tempCtx.font = "600 15px 'Nunito', sans-serif";
        const words = note.text.split(' '); let line = ''; let textY = y + 45;
        for(let n = 0; n < words.length; n++) {
            let testLine = line + words[n] + ' '; let metrics = tempCtx.measureText(testLine);
            if (metrics.width > 180 && n > 0) { tempCtx.fillText(line, noteTextX, textY); line = words[n] + ' '; textY += 24; } 
            else line = testLine;
            if (textY > y + 200) break; 
        }
        tempCtx.fillText(line, noteTextX, textY);
        tempCtx.textAlign = 'left';
        tempCtx.direction = 'ltr';
    });

    const thumbnailURL = tempCanvas.toDataURL('image/png');
    const now = new Date(); const dateStr = now.toLocaleDateString(localeTag()) + ' ' + now.toLocaleTimeString(localeTag(), {hour: '2-digit', minute:'2-digit'});
    const stickiesCopy = JSON.parse(JSON.stringify(savedStickies)); 
    
    savedBoards.unshift({ id: Date.now(), ts: now.getTime(), img: thumbnailURL, raw: rawCanvasURL, date: dateStr, stickies: stickiesCopy }); 
    if(savedBoards.length > 12) savedBoards.pop(); 
    try { localStorage.setItem('savedBoards', JSON.stringify(savedBoards)); renderGallery(); showToast(t('toast.boardSaved')); }
    catch(e) { showToast(t('toast.storageFull')); }
    syncDirty('gallery');
}

function deleteBoard(id) {
    savedBoards = savedBoards.filter(b => b.id != id);
    localStorage.setItem('savedBoards', JSON.stringify(savedBoards));
    renderGallery();
    if (window.StudySync) window.StudySync.noteDelete('gallery', id);
}

function loadBoardFromGallery(id) {
    const board = savedBoards.find(b => b.id == id);
    if(board && ctx && canvas) { 
        const img = new Image(); img.src = board.raw || board.img; 
        img.onload = () => { 
            ctx.clearRect(0, 0, canvas.width, canvas.height); ctx.drawImage(img, 0, 0); 
            updateMainCanvasImage(); saveCanvas(); 
        }; 
        savedStickies = board.stickies ? JSON.parse(JSON.stringify(board.stickies)) : [];
        saveStickiesToStorage(); renderStickies();
    }
}
function filterGallery(text) { renderGallery(text.toLowerCase()); }

function formatBoardDate(board) {
    let d = null;
    if (board.ts) d = new Date(Number(board.ts));
    else if (board.date) { const p = new Date(board.date); if (!isNaN(p.getTime())) d = p; }
    if (!d || isNaN(d.getTime())) return board.date || t('board.unknownDate');
    return d.toLocaleDateString(localeTag()) + ' ' + d.toLocaleTimeString(localeTag(), { hour: '2-digit', minute: '2-digit' });
}

function renderGallery(filterText = '') {
    const gal = document.getElementById('board-gallery'); if(!gal) return; gal.innerHTML = '';
    let filteredBoards = savedBoards;
    if (filterText) filteredBoards = savedBoards.filter(b => formatBoardDate(b).toLowerCase().includes(filterText) || (b.date && b.date.toLowerCase().includes(filterText)));
    filteredBoards.forEach(board => {
        const div = document.createElement('div'); div.className = 'board-thumb-wrapper fade-in-up';
        div.innerHTML = `<img src="${board.img}" class="board-thumb bouncy-hover" onclick="loadBoardFromGallery('${board.id}')"><div class="board-date">${escapeHtml(formatBoardDate(board))}</div><button class="board-delete-btn bouncy-hover" onclick="deleteBoard('${board.id}')">✕</button>`;
        gal.appendChild(div);
    });
}

function insertImage(event) {
    const file = event.target.files[0];
    if (!file) return;
    event.target.value = '';
    const reader = new FileReader();
    reader.onload = function(e) {
        const dataUrl = e.target.result;
        saveImageToLibrary(dataUrl, file.name, (result) => insertImageData(dataUrl, result));
    };
    reader.readAsDataURL(file);
}

function insertImageData(dataUrl, libraryResult) {
    const img = new Image();
    img.onload = function() {
        closeImageLibrary();
        const fit = Math.min(1, (canvas.width * 0.85) / img.width, (canvas.height * 0.85) / img.height);
        startFloatingImage(img, fit);
        if (libraryResult && libraryResult.ok === false) showToast(t('toast.imageAddedNoStore'));
        else if (libraryResult && libraryResult.dropped > 0) showToast(t('toast.imageAddedDropped', { n: L(libraryResult.dropped) }));
        else showToast(t('toast.imageAdded'));
    };
    img.onerror = function() { showToast(t('toast.imageBad')); };
    img.src = dataUrl;
}

function addStickyNote() { 
    const randomColor = stickyPastels[Math.floor(Math.random() * stickyPastels.length)];
    savedStickies.push({ id: 'sticky-' + Date.now(), text: t('board.notePlaceholder'), top: '40px', left: '40px', color: randomColor }); 
    saveStickiesToStorage(); renderStickies(); 
}
let __stickyStampCache = {};
let __stickyIdSet = null;
function reseedStickyStamps() {
    __stickyStampCache = {};
    __stickyIdSet = {};
    (savedStickies || []).forEach(n => {
        if (!n || n.id == null) return;
        const c = Object.assign({}, n); delete c.updatedAt;
        __stickyStampCache[n.id] = JSON.stringify(c);
        __stickyIdSet[String(n.id)] = true;
    });
}
function saveStickiesToStorage() {
    const now = Date.now();
    const ids = {};
    (savedStickies || []).forEach(n => { if (n && n.id != null) ids[String(n.id)] = true; });
    (savedStickies || []).forEach(n => {
        if (!n || n.id == null) return;
        const c = Object.assign({}, n); delete c.updatedAt;
        const sig = JSON.stringify(c);
        if (__stickyStampCache[n.id] !== sig) { n.updatedAt = now; __stickyStampCache[n.id] = sig; }
    });
    if (__stickyIdSet && window.StudySync) {
        Object.keys(__stickyIdSet).forEach(id => { if (!ids[id]) window.StudySync.noteDelete('stickies', id); });
        Object.keys(ids).forEach(id => { if (!__stickyIdSet[id]) window.StudySync.clearDelete('stickies', id); });
    }
    __stickyIdSet = ids;
    try { localStorage.setItem('studyStickies_' + currentBoardIndex, JSON.stringify(savedStickies)); } catch (e) {}
    syncDirty('stickies');
}
function updateStickyText(id, text) { const note = savedStickies.find(s => s.id === id); if(note) { note.text = text; saveStickiesToStorage(); } }
function deleteSticky(id) { savedStickies = savedStickies.filter(s => s.id !== id); saveStickiesToStorage(); renderStickies(); }

function renderStickies() {
    const container = document.getElementById('sticky-notes-container'); if(!container) return; container.innerHTML = '';
    savedStickies.forEach(note => {
        const div = document.createElement('div'); div.className = 'sticky-note fade-in-up bouncy-hover'; 
        div.style.top = note.top; div.style.left = note.left;
        const noteColor = note.color || '#9FB4D4'; div.style.borderColor = noteColor; div.style.borderTopColor = noteColor;

        const handle = document.createElement('div'); handle.className = 'sticky-drag-handle';
        handle.innerHTML = `<span class="sticky-note-delete" onclick="deleteSticky('${note.id}')">✕` + '</span>';
        
        if(deviceMode === 'mouse') { handle.addEventListener('mousedown', (e) => dragStickyMouse(e, div, note.id)); } 
        else if (deviceMode === 'touch') { handle.addEventListener('touchstart', (e) => dragStickyTouch(e, div, note.id), {passive: false}); }

        const content = document.createElement('div'); content.className = 'sticky-content'; content.contentEditable = true; content.dir = currentLang === 'ar' ? 'rtl' : 'ltr'; content.innerText = note.text;
        content.oninput = (e) => updateStickyText(note.id, e.target.innerText);
        div.appendChild(handle); div.appendChild(content); container.appendChild(div);
    });
}

function dragStickyMouse(e, elmnt, id) {
    if(e.target.classList.contains('sticky-note-delete')) return; e.preventDefault();
    let pos1 = 0, pos2 = 0, pos3 = e.clientX, pos4 = e.clientY;
    function moveMove(ev) { ev.preventDefault(); pos1 = pos3 - ev.clientX; pos2 = pos4 - ev.clientY; pos3 = ev.clientX; pos4 = ev.clientY; elmnt.style.top = (elmnt.offsetTop - pos2) + "px"; elmnt.style.left = (elmnt.offsetLeft - pos1) + "px"; }
    function moveEnd() { document.removeEventListener('mousemove', moveMove); document.removeEventListener('mouseup', moveEnd); const note = savedStickies.find(s => s.id === id); if(note) { note.top = elmnt.style.top; note.left = elmnt.style.left; saveStickiesToStorage(); } }
    document.addEventListener('mousemove', moveMove); document.addEventListener('mouseup', moveEnd);
}

function dragStickyTouch(e, elmnt, id) {
    if(e.target.classList.contains('sticky-note-delete')) return; e.preventDefault();
    let pos1 = 0, pos2 = 0, pos3 = e.touches[0].clientX, pos4 = e.touches[0].clientY;
    function moveMove(ev) { ev.preventDefault(); pos1 = pos3 - e.touches[0].clientX; pos2 = pos4 - e.touches[0].clientY; pos3 = e.touches[0].clientX; pos4 = e.touches[0].clientY; elmnt.style.top = (elmnt.offsetTop - pos2) + "px"; elmnt.style.left = (elmnt.offsetLeft - pos1) + "px"; }
    function moveEnd() { document.removeEventListener('touchmove', moveMove); document.removeEventListener('touchend', moveEnd); const note = savedStickies.find(s => s.id === id); if(note) { note.top = elmnt.style.top; note.left = elmnt.style.left; saveStickiesToStorage(); } }
    document.addEventListener('touchmove', moveMove, {passive: false}); document.addEventListener('touchend', moveEnd);
}
// ----------------------------------------------------
// Dashboard helpers, floating objects, image library, confirm dialog
// ----------------------------------------------------

function normalizeStats() {
    if (!studyStats || typeof studyStats !== 'object') studyStats = {};
    if (typeof studyStats.totalSec !== 'number' || isNaN(studyStats.totalSec)) studyStats.totalSec = 0;
    if (!Array.isArray(studyStats.daily) || studyStats.daily.length !== 7) {
        const d = [0, 0, 0, 0, 0, 0, 0];
        if (Array.isArray(studyStats.daily)) {
            for (let i = 0; i < 7; i++) d[i] = Number(studyStats.daily[i]) || 0;
        }
        studyStats.daily = d;
    } else {
        studyStats.daily = studyStats.daily.map(v => Number(v) || 0);
    }
    if (typeof studyStats.streak !== 'number' || isNaN(studyStats.streak)) studyStats.streak = 0;
    if (typeof studyStats.bestStreak !== 'number' || isNaN(studyStats.bestStreak)) studyStats.bestStreak = studyStats.streak;
    if (studyStats.bestStreak < studyStats.streak) studyStats.bestStreak = studyStats.streak;
    if (studyStats.lastStudyDate === undefined) studyStats.lastStudyDate = null;
    if (studyStats.lastManualStreakDate === undefined) studyStats.lastManualStreakDate = null;
    if (studyStats.currentWeekStart === undefined) studyStats.currentWeekStart = null;
    if (!studyStats.subjectTotal || typeof studyStats.subjectTotal !== 'object' || Array.isArray(studyStats.subjectTotal)) studyStats.subjectTotal = {};
    if (!studyStats.subjectWeek || typeof studyStats.subjectWeek !== 'object' || Array.isArray(studyStats.subjectWeek)) studyStats.subjectWeek = {};
    SUBJECTS.forEach(s => {
        studyStats.subjectTotal[s] = Number(studyStats.subjectTotal[s]) || 0;
        studyStats.subjectWeek[s] = Number(studyStats.subjectWeek[s]) || 0;
    });
}

function resetSubjectWeek() {
    studyStats.subjectWeek = {};
    SUBJECTS.forEach(s => { studyStats.subjectWeek[s] = 0; });
}

function localDateStr(d) {
    const x = new Date(d);
    return x.getFullYear() + '-' + String(x.getMonth() + 1).padStart(2, '0') + '-' + String(x.getDate()).padStart(2, '0');
}

function daysBetween(a, b) {
    const A = new Date(a); A.setHours(0, 0, 0, 0);
    const B = new Date(b); B.setHours(0, 0, 0, 0);
    return Math.round((B.getTime() - A.getTime()) / 86400000);
}

function fmtDur(sec) {
    sec = Math.max(0, Math.round(Number(sec) || 0));
    const h = Math.floor(sec / 3600);
    const m = Math.floor((sec % 3600) / 60);
    const hu = t('unit.h'), mu = t('unit.m');
    if (h && m) return L(h) + hu + ' ' + L(m) + mu;
    if (h) return L(h) + hu;
    return L(m) + mu;
}

function friendlyDate(value) {
    const d = new Date(value);
    if (isNaN(d.getTime())) return '—';
    const today = new Date(); today.setHours(0, 0, 0, 0);
    const that = new Date(d); that.setHours(0, 0, 0, 0);
    const diff = Math.round((today.getTime() - that.getTime()) / 86400000);
    if (diff === 0) return t('date.today');
    if (diff === 1) return t('date.yesterday');
    return d.toLocaleDateString(localeTag(), { month: 'short', day: 'numeric' });
}

function addStreakDay() {
    normalizeStats();
    const now = siteDayStart();
    const today = localDateStr(now);
    if (studyStats.lastManualStreakDate === today) { showToast(t('toast.streakAlready')); return; }
    const before = {
        streak: studyStats.streak,
        bestStreak: studyStats.bestStreak,
        lastStudyDate: studyStats.lastStudyDate,
        lastManualStreakDate: studyStats.lastManualStreakDate
    };
    const todayDate = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    studyStats.streak = Math.max(1, (studyStats.streak || 0) + 1);
    studyStats.bestStreak = Math.max(studyStats.bestStreak || 0, studyStats.streak);
    studyStats.lastStudyDate = todayDate.toISOString();
    studyStats.lastManualStreakDate = today;
    try { localStorage.setItem('studyStats', JSON.stringify(studyStats)); } catch (e) {}
    syncDirty('stats');
    renderDashboard();
    showUndoToast(t('toast.streakBumped'), () => {
        studyStats.streak = before.streak;
        studyStats.bestStreak = before.bestStreak;
        studyStats.lastStudyDate = before.lastStudyDate;
        studyStats.lastManualStreakDate = before.lastManualStreakDate;
        try { localStorage.setItem('studyStats', JSON.stringify(studyStats)); } catch (e) {}
        syncDirty('stats');
        renderDashboard();
        showToast(t('toast.undone'));
    });
}

function drawSelectionPreview() {
    if (!ctx || !canvas) return;
    ctx.globalAlpha = 1.0; ctx.globalCompositeOperation = 'source-over'; ctx.shadowBlur = 0;
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    if (mainCanvasBackup.width > 0) ctx.drawImage(mainCanvasBackup, 0, 0);
    if (selCanvas.width > 0) ctx.drawImage(selCanvas, sel.x, sel.y);
    ctx.setLineDash([5, 5]); ctx.strokeStyle = '#9FB4D4'; ctx.lineWidth = 2;
    ctx.strokeRect(sel.x, sel.y, sel.w, sel.h); ctx.setLineDash([]);
}

function startFloatingImage(img, scale) {
    if (!canvas || !ctx) return;
    if (sel.active) stampSelection();
    setTool('select');
    sel.active = true;
    sel.isMoving = false;
    sel.srcImage = img;
    sel.scale = scale || 1;
    sel.w = Math.max(1, Math.round(img.width * sel.scale));
    sel.h = Math.max(1, Math.round(img.height * sel.scale));
    sel.x = Math.max(0, Math.round((canvas.width - sel.w) / 2));
    sel.y = Math.max(0, Math.round((canvas.height - sel.h) / 2));
    renderFloatingImage();
    showResizeBar(true);
}

function renderFloatingImage() {
    if (!sel.srcImage) return;
    const w = Math.max(1, Math.round(sel.w));
    const h = Math.max(1, Math.round(sel.h));
    selCanvas.width = w; selCanvas.height = h;
    const sCtx = selCanvas.getContext('2d');
    sCtx.clearRect(0, 0, w, h);
    sCtx.drawImage(sel.srcImage, 0, 0, w, h);
    drawSelectionPreview();
    syncResizeControls();
}

function setFloatingScale(scale) {
    if (!sel.active || !sel.srcImage) return;
    const s = Math.min(4, Math.max(0.05, Number(scale) || 1));
    sel.scale = s;
    sel.w = Math.max(1, Math.round(sel.srcImage.width * s));
    sel.h = Math.max(1, Math.round(sel.srcImage.height * s));
    renderFloatingImage();
}

function nudgeFloatingScale(factor) {
    if (!sel.active || !sel.srcImage) return;
    setFloatingScale(sel.scale * factor);
}

function syncResizeControls() {
    const slider = document.getElementById('resize-slider');
    if (slider) slider.value = Math.round(sel.scale * 100);
}

function showResizeBar(show) {
    const bar = document.getElementById('resize-bar');
    if (!bar) return;
    bar.style.display = show ? 'flex' : 'none';
    if (show) syncResizeControls();
}

function saveImageToLibrary(dataUrl, name, done) {
    const img = new Image();
    img.onload = function () {
        let result = { ok: true, dropped: 0 };
        try {
            const maxSide = 800;
            const k = Math.min(1, maxSide / Math.max(img.width, img.height));
            const c = document.createElement('canvas');
            c.width = Math.max(1, Math.round(img.width * k));
            c.height = Math.max(1, Math.round(img.height * k));
            c.getContext('2d').drawImage(img, 0, 0, c.width, c.height);
            let stored = dataUrl;
            try { stored = c.toDataURL('image/jpeg', 0.78); } catch (e) {}
            savedImages.unshift({
                id: 'img-' + Date.now() + '-' + Math.floor(Math.random() * 1000),
                name: name || 'image',
                ts: Date.now(),
                dataUrl: stored
            });
            while (savedImages.length > 20) savedImages.pop();
            result = persistImages();
        } catch (e) { result = { ok: false, dropped: 0 }; }
        if (done) done(result);
    };
    img.onerror = function () { if (done) done({ ok: false, dropped: 0 }); };
    img.src = dataUrl;
}

function persistImages() {
    let dropped = 0;
    for (let attempt = 0; attempt < 4; attempt++) {
        try {
            localStorage.setItem('studyImages', JSON.stringify(savedImages));
            syncDirty('images');
            return { ok: true, dropped: dropped };
        } catch (e) {
            if (savedImages.length > 1) { savedImages.pop(); dropped++; }
            else return { ok: false, dropped: dropped };
        }
    }
    return { ok: false, dropped: dropped };
}

function deleteLibraryImage(id) {
    savedImages = savedImages.filter(im => im.id !== id);
    persistImages();
    renderImageLibrary();
    if (window.StudySync) window.StudySync.noteDelete('images', id);
}

function renderImageLibrary() {
    const grid = document.getElementById('image-library-grid');
    if (!grid) return;
    grid.innerHTML = '';
    if (!savedImages.length) {
        const empty = document.createElement('p');
        empty.className = 'library-empty';
        empty.innerText = t('img.empty');
        grid.appendChild(empty);
        return;
    }
    savedImages.forEach(im => {
        const wrap = document.createElement('div');
        wrap.className = 'library-item';
        const el = document.createElement('img');
        el.src = im.dataUrl;
        el.className = 'library-thumb';
        el.onclick = () => insertImageData(im.dataUrl);
        const del = document.createElement('button');
        del.className = 'library-del';
        del.innerText = '✕';
        del.onclick = (ev) => { ev.stopPropagation(); deleteLibraryImage(im.id); };
        wrap.appendChild(el);
        wrap.appendChild(del);
        grid.appendChild(wrap);
    });
}

function openImageLibrary() {
    if (sel.active) stampSelection();
    renderImageLibrary();
    const modal = document.getElementById('image-modal');
    if (modal) modal.style.display = 'flex';
}

function closeImageLibrary() {
    const modal = document.getElementById('image-modal');
    if (modal) modal.style.display = 'none';
}

let confirmCallback = null;
function openConfirm(title, body, onYes) {
    const t = document.getElementById('confirm-title');
    const b = document.getElementById('confirm-body');
    if (t) t.innerText = title;
    if (b) b.innerText = body || '';
    confirmCallback = onYes;
    const modal = document.getElementById('confirm-modal');
    if (modal) modal.style.display = 'flex';
}

function closeConfirm() {
    confirmCallback = null;
    const modal = document.getElementById('confirm-modal');
    if (modal) modal.style.display = 'none';
}

function confirmYes() {
    const cb = confirmCallback;
    closeConfirm();
    if (cb) cb();
}

window.addEventListener('pagehide', () => { if (sel.active) stampSelection(); });
document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'hidden' && sel.active) stampSelection();
});

// ==================================================================
// Added: language switching, per-task timers, subject tagging & stats
// ==================================================================

/* ---------- task normalisation (old data & old backups stay valid) ---------- */

function guessSubject(name) {
    const s = String(name || '').toLowerCase();
    const has = (list) => list.some(w => s.indexOf(w) >= 0);
    if (has(['programming', 'program', 'coding', 'code', 'python', 'برمج'])) return 'programming';
    if (has(['history', 'تاريخ'])) return 'history';
    if (has(['english', 'انجليزي', 'إنجليزي', 'انجلش', 'انجليزية'])) return 'english';
    if (has(['arabic', 'عربي', 'عربى', 'عربية', 'لغة عربية', 'نحو', 'بلاغة', 'نصوص', 'قصة', 'تعبير', 'إملاء', 'ادب', 'أدب'])) return 'arabic';
    return 'other';
}

function normalizeTasks() {
    if (!Array.isArray(tasks)) tasks = [];
    const before = JSON.stringify(tasks);
    const seen = {};
    tasks = tasks.filter(t => t && typeof t === 'object').map(task => {
        if (!task.id || typeof task.id !== 'string') task.id = 'task-' + Date.now() + Math.floor(Math.random() * 1000);
        if (seen[task.id]) task.id = task.id + '-' + Math.floor(Math.random() * 1000);
        seen[task.id] = true;
        task.name = typeof task.name === 'string' ? task.name : String(task.name == null ? '' : task.name);
        if (['urgent', 'medium', 'normal'].indexOf(task.priority) < 0) task.priority = 'normal';
        if (typeof task.location !== 'string' || !task.location) task.location = 'saved-tasks';
        task.checked = !!task.checked;
        if (SUBJECTS.indexOf(task.subject) < 0) task.subject = guessSubject(task.name);
        task.timeSec = Number(task.timeSec) > 0 ? Number(task.timeSec) : 0;
        task.commitSec = Number(task.commitSec) > 0 ? Math.min(Number(task.commitSec), task.timeSec) : 0;
        task.timerRunning = !!task.timerRunning;
        task.lastTick = task.timerRunning ? (Number(task.lastTick) || Date.now()) : null;
        task.sessionStart = task.timerRunning ? (Number(task.sessionStart) || task.lastTick || Date.now()) : null;
        return task;
    });
    const running = tasks.filter(t => t.timerRunning);
    if (running.length > 1) {
        running.sort((a, b) => (Number(b.lastTick) || 0) - (Number(a.lastTick) || 0));
        running.slice(1).forEach(t => { t.timerRunning = false; t.lastTick = null; t.sessionStart = null; });
    }
    // write the upgraded shape back so backups taken later carry the new fields
    if (JSON.stringify(tasks) !== before) {
        try { localStorage.setItem('studyTasks', JSON.stringify(tasks)); } catch (e) {}
    }
}

/* ---------- per-task timer ---------- */

let taskTimerInterval = null;

function fmtTaskTimer(sec) {
    const total = Math.max(0, Math.floor(Number(sec) || 0));
    const h = Math.floor(total / 3600);
    const m = Math.floor((total % 3600) / 60);
    const s = total % 60;
    const p = n => String(n).padStart(2, '0');
    return L(h > 0 ? `${h}:${p(m)}:${p(s)}` : `${m}:${p(s)}`);
}

function commitTaskTime(task, opts) {
    const total = Number(task.timeSec) || 0;
    const done = Number(task.commitSec) || 0;
    const delta = Math.floor(total - done);
    if (delta <= 0) return 0;
    task.commitSec = done + delta;
    saveTimeToDashboard(delta, task.subject, { silent: true });
    return delta;
}

function maybeCommitTaskTime(task) {
    const total = Number(task.timeSec) || 0;
    const done = Number(task.commitSec) || 0;
    if (total - done >= 60) commitTaskTime(task);
}

function taskTimerTick() {
    const now = Date.now();
    let running = null;
    tasks.forEach(task => {
        if (!task.timerRunning) return;
        running = task;
        const last = Number(task.lastTick) || now;
        let delta = (now - last) / 1000;
        if (!(delta > 0)) delta = 0;
        if (delta > 300) delta = 1; // tab slept or was suspended: count one tick, not the gap
        task.timeSec = (Number(task.timeSec) || 0) + delta;
        task.lastTick = now;
        maybeCommitTaskTime(task);
    });
    if (running) {
        saveTasksToStorage();
        updateTaskTimerUI(running.id, true);
        if (document.getElementById('view4').classList.contains('active')) renderDashboard();
    } else {
        clearInterval(taskTimerInterval);
        taskTimerInterval = null;
        stopTimerUiTick();
    }
}

function ensureTaskTimerTick() {
    if (taskTimerInterval) return;
    taskTimerInterval = setInterval(taskTimerTick, 1000);
}

/* the stored seconds move once a second; the numbers on screen move four
   times a second so they never look stuck (display only, nothing is saved) */
let timerUiInterval = null;
function ensureTimerUiTick() {
    if (timerUiInterval) return;
    timerUiInterval = setInterval(() => {
        const running = tasks.find(t => t.timerRunning);
        if (running) updateTaskTimerUI(running.id, false);
        if (panelTaskId && (!running || panelTaskId !== running.id)) updateTaskTimerUI(panelTaskId, false);
    }, 250);
}
function stopTimerUiTick() { clearInterval(timerUiInterval); timerUiInterval = null; }

function updateTaskTimerUI(id, animate) {
    const task = tasks.find(t => t.id === id);
    if (!task) return;
    const el = document.getElementById('timer-' + id);
    if (el) el.innerText = fmtTaskTimer(task.timeSec);
    const liveSec = liveTaskSec(task);
    const todayEl = document.getElementById('today-timer-' + id);
    if (todayEl) {
        todayEl.innerText = '⏱ ' + fmtTaskTimer(liveSec);
        todayEl.hidden = !(liveSec >= 1);
    }
    if (panelTaskId === id) {
        const panelTime = document.getElementById('tp-time');
        if (panelTime) {
            panelTime.innerText = fmtTaskTimer(liveSec);
            if (task.timerRunning && animate) {
                panelTime.classList.remove('tick');
                void panelTime.offsetWidth; // restart the gentle tick
                panelTime.classList.add('tick');
            }
        }
    }
    updateTodayTotal();
}

function startTaskTimer(id) {
    const task = tasks.find(t => t.id === id);
    if (!task) return;
    tasks.forEach(t => {
        if (t.id !== id && t.timerRunning) stopTaskTimer(t.id, { silent: true, noRender: true });
    });
    if (task.timerRunning) return;
    task.timerRunning = true;
    task.lastTick = Date.now();
    task.sessionStart = task.lastTick;
    saveTasksToStorage();
    renderTasks();
    ensureTaskTimerTick();
    ensureTimerUiTick();
    showToast(t('toast.timerStarted', { name: task.name }));
}

function stopTaskTimer(id, opts) {
    opts = opts || {};
    const task = tasks.find(t => t.id === id);
    if (!task || !task.timerRunning) return;
    const now = Date.now();
    const delta = (now - (Number(task.lastTick) || now)) / 1000;
    if (delta > 0 && delta <= 300) task.timeSec = (Number(task.timeSec) || 0) + delta;
    task.timerRunning = false;
    task.lastTick = null;
    task.sessionStart = null;
    commitTaskTime(task);
    saveTasksToStorage();
    if (!opts.noRender) renderTasks();
    if (document.getElementById('view4').classList.contains('active')) renderDashboard();
    if (!opts.silent) showToast(t('toast.timerStopped', { name: task.name, time: fmtTaskTimer(task.timeSec) }));
}

function toggleTaskTimer(id) {
    const task = tasks.find(t => t.id === id);
    if (!task) return;
    if (task.timerRunning) stopTaskTimer(id);
    else startTaskTimer(id);
}

function setTaskSubject(id, value) {
    const task = tasks.find(t => t.id === id);
    if (!task) return;
    if (SUBJECTS.indexOf(value) < 0) return;
    task.subject = value;
    saveTasksToStorage();
    renderTasks();
    if (document.getElementById('view4').classList.contains('active')) renderDashboard();
}

/* ---------- subject breakdown ---------- */

function renderSubjectStats() {
    const list = document.getElementById('subject-breakdown');
    const callout = document.getElementById('subject-callout');
    if (!list) return;
    normalizeStats();
    const week = studyStats.subjectWeek || {};
    const total = studyStats.subjectTotal || {};
    const maxWeek = Math.max(1, ...SUBJECTS.map(s => Number(week[s]) || 0));
    list.innerHTML = '';
    SUBJECTS.forEach(s => {
        const w = Number(week[s]) || 0;
        const a = Number(total[s]) || 0;
        const row = document.createElement('div');
        row.className = 'subject-row';
        row.dataset.subject = s;
        row.innerHTML = `
            <div class="subject-name"><span class="subject-dot" style="background:${SUBJECT_COLORS[s]}"></span>${escapeHtml(t('subject.' + s))}</div>
            <div class="subject-track"><div class="subject-fill" style="width:${Math.round((w / maxWeek) * 100)}%;background:${SUBJECT_COLORS[s]}"></div></div>
            <div class="subject-metrics">
                <span class="subject-metric"><b>${fmtDur(w)}</b><i>${escapeHtml(t('stats.thisWeek'))}</i></span>
                <span class="subject-metric"><b>${fmtDur(a)}</b><i>${escapeHtml(t('stats.allTime'))}</i></span>
            </div>`;
        list.appendChild(row);
    });
    if (!callout) return;
    const school = ['arabic', 'english', 'programming', 'history'];
    const anyTotal = school.some(s => (Number(total[s]) || 0) > 0);
    if (!anyTotal) {
        callout.innerText = t('stats.leastNone');
        callout.dataset.least = '';
        return;
    }
    const anyWeek = school.some(s => (Number(week[s]) || 0) > 0);
    const scope = anyWeek ? week : total;
    let least = school[0];
    school.forEach(s => { if ((Number(scope[s]) || 0) < (Number(scope[least]) || 0)) least = s; });
    callout.innerText = t(anyWeek ? 'stats.leastWeek' : 'stats.leastAll', {
        subject: t('subject.' + least),
        time: fmtDur(Number(scope[least]) || 0)
    });
    callout.dataset.least = least;
    const leastRow = list.querySelector('.subject-row[data-subject="' + least + '"]');
    if (leastRow) leastRow.classList.add('least');
}

/* ---------- language ---------- */

function refreshFormLabels() {
    const title = document.getElementById('form-title');
    const btn = document.getElementById('save-btn');
    if (editingTaskId) {
        if (title) title.textContent = t('form.updateTitle');
        if (btn) btn.textContent = t('form.update');
    } else {
        if (title) title.textContent = t('form.newTitle');
        if (btn) btn.textContent = t('form.save');
    }
}

function applyLanguage() {
    document.documentElement.lang = currentLang;
    document.documentElement.dir = currentLang === 'ar' ? 'rtl' : 'ltr';
    document.body.classList.toggle('lang-ar', currentLang === 'ar');
    document.title = t('page.title');

    document.querySelectorAll('[data-i18n]').forEach(el => {
        el.textContent = t(el.getAttribute('data-i18n'));
    });
    document.querySelectorAll('[data-i18n-ph]').forEach(el => {
        el.setAttribute('placeholder', t(el.getAttribute('data-i18n-ph')));
    });
    document.querySelectorAll('[data-i18n-title]').forEach(el => {
        el.setAttribute('title', t(el.getAttribute('data-i18n-title')));
    });

    const enBtn = document.getElementById('lang-en');
    const arBtn = document.getElementById('lang-ar');
    if (enBtn) enBtn.classList.toggle('active', currentLang === 'en');
    if (arBtn) arBtn.classList.toggle('active', currentLang === 'ar');

    [1, 2, 3].forEach(i => {
        const el = document.getElementById('tab-board-' + i);
        if (el) el.textContent = t('board.board') + ' ' + L(i);
    });

    const themeBtn = document.getElementById('theme-toggle');
    if (themeBtn) themeBtn.textContent = document.body.classList.contains('dark-mode') ? t('nav.lightMode') : t('nav.darkMode');

    refreshFormLabels();
    renderQuickPresets();
    updateFormPreview();
    updateTimerDisplay('study');
    updateTimerDisplay('break');
    updateSwDisplay();
    renderTasks();
    renderStickies();
    renderGallery();
    renderDashboard();
    renderImageLibrary();
    renderToday();
    renderTravel();
    syncNavHeight();
}

function setLanguage(lang) {
    const next = lang === 'ar' ? 'ar' : 'en';
    if (next === currentLang) { applyLanguage(); return; }
    currentLang = next;
    try { localStorage.setItem(LANG_KEY, next); } catch (e) {}
    syncDirty('prefs');
    applyLanguage();
}

/* keep drag-and-drop from swallowing clicks on the in-row controls */
document.addEventListener('mouseup', () => {
    document.querySelectorAll('.task-item').forEach(d => { d.draggable = deviceMode === 'mouse'; });
});
document.addEventListener('mousedown', (e) => {
    const control = e.target.closest('.subject-select, .task-timer-btn, .task-actions button, .custom-checkbox-wrapper');
    if (control) {
        const item = control.closest('.task-item');
        if (item) item.draggable = false;
    }
}, true);

/* checkpoint task timers when the page goes away or the tab is hidden.
   Only writes when a running timer actually has uncommitted seconds, so a
   second tab that closes can never overwrite newer data in storage. */
function checkpointTaskTimers() {
    let changed = false;
    tasks.forEach(t => {
        if (t.timerRunning && commitTaskTime(t) > 0) changed = true;
    });
    if (changed) saveTasksToStorage();
}
window.addEventListener('pagehide', checkpointTaskTimers);
document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'hidden') checkpointTaskTimers();
});

// ==================================================================
// Added: "Today" page (fifth tab)
// Today's column of the calendar, grouped by subject. Each row has a
// Start button that opens ONE sticky focus timer at the top of the page;
// the timer and the done state are the same per-task timer and the same
// `tasks` array the Calendar/Tasks pages use, so everything stays in sync.
// ==================================================================

const DAY_KEYS = ['sunday', 'monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday'];

const TODAY_VIEW_KEY = 'todayViewDay';   // a weekday key pins the page; nothing = follow the clock
const DAY_I18N = { sunday: 'day.sun', monday: 'day.mon', tuesday: 'day.tue', wednesday: 'day.wed', thursday: 'day.thu', friday: 'day.fri', saturday: 'day.sat' };

/* Which weekday the Today page shows. She can pin any day from the picker at
   the top of the page; the pin lives in localStorage, so midnight never
   moves the page to another day on its own. */
function todayViewSelected() {
    try {
        const stored = localStorage.getItem(TODAY_VIEW_KEY);
        return DAY_KEYS.indexOf(stored) >= 0 ? stored : 'auto';
    } catch (e) { return 'auto'; }
}

/* The site's day starts at 5am: anything before 5 in the morning still
   belongs to the day before, so the plan does not flip at midnight. */
const DAY_START_HOUR = 5;

function siteDayStart() {
    const d = new Date();
    if (d.getHours() < DAY_START_HOUR) d.setDate(d.getDate() - 1);
    return d;
}

function realTodayKey() { return DAY_KEYS[siteDayStart().getDay()]; }

function todayKey() {
    const picked = todayViewSelected();
    return picked === 'auto' ? realTodayKey() : picked;
}

/* the date of the day on screen: today when following the clock, otherwise
   that weekday inside the current Sunday-started week */
function todayViewDate() {
    const now = siteDayStart();
    const base = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    const picked = todayViewSelected();
    if (picked === 'auto') return base;
    base.setDate(base.getDate() + (DAY_KEYS.indexOf(picked) - now.getDay()));
    return base;
}

function setTodayViewDay(day) {
    const next = DAY_KEYS.indexOf(day) >= 0 ? day : 'auto';
    try {
        if (next === 'auto') localStorage.removeItem(TODAY_VIEW_KEY);
        else localStorage.setItem(TODAY_VIEW_KEY, next);
    } catch (e) {}
    renderToday();
}

/* highlight the chip she is on and dot the real today, so the difference
   between "the day I am looking at" and "the actual today" stays visible */
function syncTodayDayPicker() {
    const bar = document.getElementById('today-daybar');
    if (!bar) return;
    const picked = todayViewSelected();
    const real = realTodayKey();
    bar.querySelectorAll('.today-day-chip').forEach(chip => {
        const day = chip.getAttribute('data-day');
        const active = day === 'auto' ? picked === 'auto' : day === picked;
        chip.classList.toggle('active', active);
        chip.setAttribute('aria-pressed', active ? 'true' : 'false');
        chip.classList.toggle('is-today', day !== 'auto' && day === real);
    });
}

function todayDateLabel() {
    try {
        return todayViewDate().toLocaleDateString(localeTag(), { weekday: 'long', day: 'numeric', month: 'long' });
    } catch (e) { return ''; }
}

/* the sticky panel sits just under the sticky nav, whatever its height is */
function syncNavHeight() {
    const nav = document.querySelector('nav.glass-nav');
    if (!nav) return;
    document.documentElement.style.setProperty('--nav-h', nav.offsetHeight + 'px');
}
window.addEventListener('resize', syncNavHeight);

/* Seconds studied today: what is already committed to the dashboard plus the
   part of a running timer that has not been committed yet, so the line moves
   while a timer runs without the dashboard ever counting it twice. */
function todayStudiedSec() {
    let total = Number(studyStats.daily && studyStats.daily[siteDayStart().getDay()]) || 0;
    tasks.forEach(t => {
        if (!t.timerRunning) return;
        const uncommitted = (Number(t.timeSec) || 0) - (Number(t.commitSec) || 0);
        if (uncommitted > 0) total += uncommitted;
    });
    return total;
}

/* what the timer shows right now: the stored seconds plus the part of the
   current second that the next tick has not added yet, so the number starts
   moving the moment Start is pressed instead of sitting on 0:00 */
function liveTaskSec(task) {
    let sec = Number(task.timeSec) || 0;
    if (task && task.timerRunning) {
        const delta = (Date.now() - (Number(task.lastTick) || Date.now())) / 1000;
        if (delta > 0 && delta <= 5) sec += delta;
    }
    return sec;
}

function updateTodayTotal() {
    const el = document.getElementById('today-total');
    if (!el) return;
    const text = fmtDur(todayStudiedSec());
    if (text === el.innerText) return;
    el.innerText = text;
    const pill = el.closest('.today-total-pill');
    if (pill) {
        pill.classList.remove('bump');
        void pill.offsetWidth; // restart the little pop
        pill.classList.add('bump');
        setTimeout(() => pill.classList.remove('bump'), 380);
    }
}

/* ---------- the single focus timer panel ---------- */

let panelTaskId = null;

function panelTask() {
    if (!panelTaskId) return null;
    return tasks.find(t => t.id === panelTaskId) || null;
}

function renderTodayPanel() {
    const panel = document.getElementById('today-timer-panel');
    if (!panel) return;
    // a running timer always owns the panel, even after a reload
    const running = tasks.find(t => t.timerRunning);
    if (running) panelTaskId = running.id;
    const task = panelTask();
    if (!task) {
        panelTaskId = null;
        panel.hidden = true;
        return;
    }
    const subject = SUBJECTS.indexOf(task.subject) >= 0 ? task.subject : 'other';
    const isRunning = !!task.timerRunning;
    panel.hidden = false;
    panel.dataset.subject = subject;
    panel.classList.toggle('running', isRunning);
    const dot = document.getElementById('tp-dot');
    if (dot) dot.style.background = SUBJECT_COLORS[subject];
    const name = document.getElementById('tp-name');
    if (name) name.innerText = task.name;
    const time = document.getElementById('tp-time');
    if (time) time.innerText = fmtTaskTimer(liveTaskSec(task));
    const toggle = document.getElementById('tp-toggle');
    if (toggle) {
        toggle.innerText = isRunning ? t('today.pause') : t('today.resume');
        toggle.classList.toggle('running', isRunning);
        toggle.title = isRunning ? t('today.pauseTitle') : t('today.resumeTitle');
    }
    const finish = document.getElementById('tp-finish');
    if (finish) {
        finish.disabled = !!task.checked;
        finish.title = t('today.finishTitle');
    }
    const hide = document.getElementById('tp-hide');
    if (hide) hide.hidden = isRunning; // never hide a running timer
}

/* ▶ on a row: pin the panel to that task and run its timer */
function startPanelTask(id) {
    const task = tasks.find(t => t.id === id);
    if (!task) return;
    panelTaskId = id;
    if (!task.timerRunning) startTaskTimer(id); // also stops any other running task
    else renderTasks();
    renderTodayPanel();
}

function togglePanelTimer() {
    const task = panelTask();
    if (!task) return;
    if (task.timerRunning) stopTaskTimer(task.id); // pause = stop + save
    else startTaskTimer(task.id);
    renderTodayPanel();
}

function finishPanelTimer() {
    const task = panelTask();
    if (!task) return;
    finishTodayTask(task.id); // marks done and commits the rest once
    panelTaskId = null;
    renderTodayPanel();
}

function hidePanel() {
    const task = panelTask();
    if (task && task.timerRunning) return; // a running timer keeps the panel
    panelTaskId = null;
    renderTodayPanel();
}

/* ---------- the list ---------- */

function todayTaskRow(task, dayLabel) {
    const done = !!task.checked;
    const isPanelTask = panelTaskId === task.id;
    const inTimer = isPanelTask && task.timerRunning;
    const id = escapeHtml(task.id);
    const startLabel = inTimer ? t('today.inTimer') : t('today.start');
    const startTitle = inTimer ? t('today.inTimerTitle') : t('today.startTitle');
    const doneTitle = done ? t('today.undoTitle') : t('today.saveTitle');
    const liveSec = liveTaskSec(task);
    const hasTime = liveSec >= 1;
    return `
        <div class="today-row${inTimer ? ' running' : ''}${done ? ' done' : ''}" data-task-id="${id}">
            <div class="today-main">
                <span class="today-name">${escapeHtml(task.name)}${dayLabel ? `<span class="today-day-badge">${escapeHtml(dayLabel)}</span>` : ''}</span>
                <span class="today-accum" id="today-timer-${id}"${hasTime ? '' : ' hidden'}>⏱ ${fmtTaskTimer(liveSec)}</span>
            </div>
            <div class="today-actions">
                <button type="button" class="today-add-btn" onclick="openManualEntry('${id}', 'row')" title="${escapeHtml(t('today.addTimeTitle'))}" aria-label="${escapeHtml(t('today.addTimeTitle'))}">＋</button>
                <button type="button" class="today-done-btn${done ? ' done' : ''}" onclick="finishTodayTask('${id}')" title="${escapeHtml(doneTitle)}" aria-label="${escapeHtml(doneTitle)}">
                    <span class="td-icon">✓</span>
                </button>
                ${inTimer
                    ? `<span class="today-start-btn active" role="status" title="${escapeHtml(startTitle)}"><span class="ts-icon">▶</span><span class="ts-label">${escapeHtml(startLabel)}</span></span>`
                    : `<button type="button" class="today-start-btn" onclick="startPanelTask('${id}')" title="${escapeHtml(startTitle)}"><span class="ts-icon">▶</span><span class="ts-label">${escapeHtml(startLabel)}</span></button>`}
            </div>
        </div>`;
}

/* plan order: urgent first, then medium, then normal */
const PRIORITY_RANK = { urgent: 0, medium: 1, normal: 2 };
function prioRank(p) { return PRIORITY_RANK[p] === undefined ? 3 : PRIORITY_RANK[p]; }

/* tasks whose day already passed this week and are still open */
function overdueTasks() {
    const todayIdx = DAY_KEYS.indexOf(realTodayKey());
    return tasks.filter(task => {
        if (!task || task.checked) return false;
        const idx = DAY_KEYS.indexOf(task.location);
        return idx >= 0 && idx < todayIdx;
    }).sort((a, b) => {
        const da = DAY_KEYS.indexOf(a.location), db = DAY_KEYS.indexOf(b.location);
        if (da !== db) return da - db;
        return prioRank(a.priority) - prioRank(b.priority);
    });
}

function overdueCard(items) {
    const card = document.createElement('div');
    card.className = 'today-group today-overdue';
    card.innerHTML = `
        <div class="today-group-head">
            <span class="today-group-name"><span class="today-late-dot">⏰</span><span class="today-group-label">${escapeHtml(t('today.overdue'))}</span></span>
            <span class="today-group-meta"><span class="today-ratio" dir="ltr">${L(items.length)}</span></span>
        </div>
        <div class="today-group-rows">${items.map(task => todayTaskRow(task, DAY_I18N[task.location] ? t(DAY_I18N[task.location]) : '')).join('')}</div>`;
    return card;
}

function renderToday() {
    const list = document.getElementById('today-list');
    if (!list) return;
    syncTodayDayPicker();
    const dateEl = document.getElementById('today-date');
    if (dateEl) dateEl.innerText = todayDateLabel();
    const picked = todayViewSelected();
    const titleEl = document.getElementById('today-title');
    if (titleEl) {
        titleEl.textContent = picked === 'auto' ? t('today.title') : t(DAY_I18N[picked] || 'today.title');
    }

    const key = todayKey();
    const todays = tasks.filter(task => task && task.location === key);
    /* the plan builds itself: what carried over, then what is on today */
    const overdue = picked === 'auto' ? overdueTasks() : [];
    list.innerHTML = '';
    manualOpenFor = null; // the rows (and any inline entry under them) are rebuilt

    if (!todays.length && !overdue.length) {
        const empty = document.createElement('div');
        empty.className = 'today-empty';
        const pinned = todayViewSelected() !== 'auto';
        empty.innerHTML = `
            <div class="today-empty-icon">🌤️</div>
            <h3>${escapeHtml(t(pinned ? 'today.emptyTitleDay' : 'today.emptyTitle'))}</h3>
            <p>${escapeHtml(t(pinned ? 'today.emptyBodyDay' : 'today.emptyBody'))}</p>`;
        list.appendChild(empty);
        updateTodayTotal();
        renderTodayPanel();
        return;
    }

    if (overdue.length) list.appendChild(overdueCard(overdue));

    SUBJECTS.forEach(subject => {
        const group = todays.filter(task => (SUBJECTS.indexOf(task.subject) >= 0 ? task.subject : 'other') === subject);
        if (!group.length) return;
        group.sort((a, b) => (a.checked ? 1 : 0) - (b.checked ? 1 : 0) || prioRank(a.priority) - prioRank(b.priority));
        const doneCount = group.filter(task => task.checked).length;
        const groupSec = group.reduce((sum, task) => sum + (Number(task.timeSec) || 0), 0);

        const card = document.createElement('div');
        card.className = 'today-group';
        card.dataset.subject = subject;
        card.innerHTML = `
            <div class="today-group-head">
                <span class="today-group-name"><span class="subject-dot" style="background:${SUBJECT_COLORS[subject]}"></span><span class="today-group-label">${escapeHtml(t('subject.' + subject))}</span><button type="button" class="today-group-add" onclick="openSubjectManual('${subject}')" title="${escapeHtml(t('today.addSubjectTitle'))}" aria-label="${escapeHtml(t('today.addSubjectTitle'))}">＋</button></span>
                <span class="today-group-meta"><span class="today-ratio" dir="ltr">${L(doneCount)}/${L(group.length)}</span> · <bdi>${fmtDur(groupSec)}</bdi></span>
            </div>
            <div class="today-group-rows">${group.map(todayTaskRow).join('')}</div>`;
        list.appendChild(card);
    });
    updateTodayTotal();
    renderTodayPanel();
}

/* ✓ on the Today page: marks the task done exactly like the checkbox on the
   Tasks page, and commits whatever time is still uncommitted once. */
function finishTodayTask(id) {
    const task = tasks.find(t => t.id === id);
    if (!task) return;
    if (task.checked) {
        task.checked = false;
        saveTasksToStorage();
        renderTasks();
        showToast(t('toast.todayReopened', { name: task.name }));
        return;
    }
    const before = Number(task.commitSec) || 0;
    if (task.timerRunning) stopTaskTimer(id, { silent: true });
    commitTaskTime(task); // no-op when the running timer already committed everything
    const saved = (Number(task.commitSec) || 0) - before;
    task.checked = true;
    task.sessionStart = null;
    saveTasksToStorage();
    renderTasks();
    showToast(saved > 0
        ? t('toast.todaySaved', { name: task.name, time: fmtDur(saved) })
        : t('toast.todayDone', { name: task.name }));
}


/* ==================================================================
   Manual time entry — log time she spent away from the timer.
   Same accounting as the timer: the seconds are added to the task and
   commitTaskTime() pushes only what is still uncommitted to stats.
   ================================================================== */

let manualOpenFor = null;

/* "1:30", "45", or Arabic-Indic digits. Returns {seconds} or {error}. */
function parseManualInput(raw) {
    const s = String(raw == null ? '' : raw)
        .replace(/[\u0660-\u0669]/g, d => String(d.charCodeAt(0) - 0x0660))   // ٠-٩
        .replace(/[\u06F0-\u06F9]/g, d => String(d.charCodeAt(0) - 0x06F0))   // ۰-۹
        .replace(/[\s\u200f\u200e]/g, '')
        .trim();
    if (!s) return { error: 'today.errEmpty' };
    let h = 0, m = 0;
    if (s.indexOf(':') >= 0) {
        const parts = s.split(':');
        if (parts.length !== 2 || !/^\d*$/.test(parts[0]) || !/^\d*$/.test(parts[1])) return { error: 'today.errFormat' };
        h = parseInt(parts[0] || '0', 10);
        m = parseInt(parts[1] || '0', 10);
        if (isNaN(h) || isNaN(m)) return { error: 'today.errFormat' };
        if (m >= 60) return { error: 'today.errMinutes' };
    } else if (/^\d+$/.test(s)) {
        m = parseInt(s, 10);
    } else {
        return { error: 'today.errFormat' };
    }
    const seconds = h * 3600 + m * 60;
    if (seconds <= 0) return { error: 'today.errZero' };
    if (seconds > 12 * 3600) return { error: 'today.errMax' };
    return { seconds: seconds };
}

/* kind 'task' -> {kind, id}   |   kind 'subject' -> {kind, subject} */
function manualEntryHtml(opts) {
    const isSubject = opts.kind === 'subject';
    const attrs = isSubject
        ? `data-kind="subject" data-subject="${escapeHtml(opts.subject)}"`
        : `data-kind="task" data-task-id="${escapeHtml(opts.id)}"`;
    return `
        <div class="today-manual${isSubject ? ' subject-manual' : ''}" id="today-manual" ${attrs}>
            ${isSubject ? '' : `<span class="tm-title">${escapeHtml(t('today.addTime'))}</span>`}
            <input type="text" class="tm-input" id="tm-input" inputmode="numeric" autocomplete="off" enterkeyhint="done"
                   placeholder="${escapeHtml(t('today.manualPlaceholder'))}"
                   aria-label="${escapeHtml(isSubject ? t('today.addSubjectTitle') : t('today.addTimeTitle'))}"
                   onkeydown="if(event.key==='Enter'){event.preventDefault();saveManualEntry();}else if(event.key==='Escape'){closeManualEntry();}">
            ${isSubject ? '' : `<span class="tm-hint">${escapeHtml(t('today.manualHint'))}</span>`}
            <button type="button" class="tm-btn tm-save" onclick="saveManualEntry()" aria-label="${escapeHtml(t('today.manualSave'))}">${isSubject ? '✓' : escapeHtml(t('today.manualSave'))}</button>
            <button type="button" class="tm-btn tm-cancel" onclick="closeManualEntry()" aria-label="${escapeHtml(t('today.manualCancel'))}">✕</button>
            <span class="tm-error" id="tm-error" role="alert"></span>
        </div>`;
}

/* where: 'row' (under the task) or 'panel' (inside the focus timer) */
function openManualEntry(id, where) {
    closeManualEntry();
    const task = tasks.find(t => t.id === id);
    if (!task) return;
    const host = where === 'panel'
        ? document.getElementById('today-timer-panel')
        : document.querySelector('.today-row[data-task-id="' + id + '"]');
    if (!host) return;
    manualOpenFor = id;
    host.classList.add('manual-open');
    const holder = document.createElement('div');
    holder.innerHTML = manualEntryHtml({ kind: 'task', id: id });
    const block = holder.firstElementChild;
    host.appendChild(block);
    const input = block.querySelector('.tm-input');
    if (input) { try { input.focus(); } catch (e) {} }
}

/* ＋ next to a subject name: log time straight against that subject */
function openSubjectManual(subject) {
    closeManualEntry();
    if (SUBJECTS.indexOf(subject) < 0) return;
    const card = document.querySelector('.today-group[data-subject="' + subject + '"]');
    if (!card) return;
    const head = card.querySelector('.today-group-head');
    if (!head) return;
    manualOpenFor = 'subject:' + subject;
    const holder = document.createElement('div');
    holder.innerHTML = manualEntryHtml({ kind: 'subject', subject: subject });
    const block = holder.firstElementChild;
    // the pill lives inside the header, tinted with the subject's own colour
    const hex = SUBJECT_COLORS[subject] || '#B5A1D9';
    const rgb = [1, 3, 5].map(i => parseInt(hex.slice(i, i + 2), 16)).join(',');
    head.style.setProperty('--subj', hex);
    head.style.setProperty('--subj-tint', 'rgba(' + rgb + ', 0.16)');
    head.classList.add('manual-open');
    head.appendChild(block);
    const input = block.querySelector('.tm-input');
    if (input) { try { input.focus(); } catch (e) {} }
}

function openPanelManual() {
    if (!panelTaskId) return;
    openManualEntry(panelTaskId, 'panel');
}

function closeManualEntry() {
    const block = document.getElementById('today-manual');
    if (block) {
        if (block.parentElement) block.parentElement.classList.remove('manual-open');
        block.remove();
    }
    manualOpenFor = null;
}

function saveManualEntry() {
    const block = document.getElementById('today-manual');
    const input = document.getElementById('tm-input');
    const err = document.getElementById('tm-error');
    const result = parseManualInput(input ? input.value : '');
    if (result.error) {
        if (err) { err.innerText = t(result.error); err.classList.add('show'); }
        if (input) {
            input.classList.remove('shake');
            void input.offsetWidth;
            input.classList.add('shake');
            input.focus();
        }
        return;
    }
    if (!block) return;

    if (block.dataset.kind === 'subject') {
        const subject = block.dataset.subject;
        // straight into the subject breakdown + total, once, with no task invented
        saveTimeToDashboard(result.seconds, subject, { silent: true });
        closeManualEntry();
        renderTasks();
        showToast(t('toast.manualSavedSubject', { time: fmtDur(result.seconds), subject: t('subject.' + subject) }));
        return;
    }

    const task = tasks.find(t => t.id === block.dataset.taskId);
    if (!task) return;
    task.timeSec = (Number(task.timeSec) || 0) + result.seconds;
    commitTaskTime(task); // stats move exactly once, through the same accounting as the timer
    saveTasksToStorage();
    closeManualEntry();
    renderTasks();
    showToast(t('toast.manualSaved', { time: fmtDur(result.seconds), name: task.name }));
}

/* kept for the older callers */
function saveManualTime() { saveManualEntry(); }
/* ============================================================
   Visit log — one record per open, heartbeat while the tab lives.
   Works before sign-in too, so the login screen itself is counted.
   ============================================================ */
window.VisitLog = (function () {
    const COL = 'visits';
    const HEARTBEAT_MS = 30000;
    const WANT_IP = false;          // set true to also store the public IP (needs an outside service)

    let db = null, docId = null, timer = null, signedIn = false, uid = null, started = false;

    function rid() {
        return 'v-' + Date.now() + '-' + Math.random().toString(36).slice(2, 8);
    }

    function browserName() {
        const ua = navigator.userAgent || '';
        if (/Edg\//.test(ua)) return 'Edge';
        if (/OPR\//.test(ua)) return 'Opera';
        if (/Chrome\//.test(ua) && !/Chromium/.test(ua)) return 'Chrome';
        if (/Firefox\//.test(ua)) return 'Firefox';
        if (/Safari\//.test(ua)) return 'Safari';
        return 'Other';
    }

    function deviceName() {
        const ua = navigator.userAgent || '';
        const touch = ('ontouchstart' in window) || navigator.maxTouchPoints > 0;
        if (/iPad|Tablet/i.test(ua)) return 'Tablet';
        if (/iPhone/.test(ua)) return 'iPhone';
        if (/Android/.test(ua)) return touch ? 'Android phone' : 'Android';
        if (/Macintosh/.test(ua)) return 'Mac';
        if (/Windows/.test(ua)) return 'Windows PC';
        if (/Linux/.test(ua)) return 'Linux';
        return touch ? 'Mobile' : 'Computer';
    }

    function payload() {
        return {
            openedAt: Date.now(),
            lastSeen: Date.now(),
            device: deviceName(),
            browser: browserName(),
            lang: (document.documentElement.lang || 'en'),
            signedIn: signedIn,
            uid: uid || null,
            screen: (window.screen && window.screen.width ? window.screen.width + 'x' + window.screen.height : ''),
            ua: (navigator.userAgent || '').slice(0, 300),
            ip: null
        };
    }

    function beat() {
        if (!db || !docId) return;
        const patch = { lastSeen: Date.now() };
        db.collection(COL).doc(docId).set(patch, { merge: true }).catch(function () {});
    }

    function start() {
        if (started) return;
        started = true;
        if (typeof firebase === 'undefined' || !firebase.firestore) return;
        try {
            if (!firebase.apps || !firebase.apps.length) firebase.initializeApp(FIREBASE_CONFIG);
            db = firebase.firestore();
        } catch (e) { return; }

        docId = rid();
        const data = payload();
        const write = function () {
            db.collection(COL).doc(docId).set(data, { merge: true }).catch(function () {});
        };
        write();

        if (WANT_IP) {
            fetch('https://api.ipify.org?format=json').then(function (r) { return r.json(); })
                .then(function (j) { if (j && j.ip) db.collection(COL).doc(docId).set({ ip: j.ip }, { merge: true }).catch(function () {}); })
                .catch(function () {});
        }

        timer = setInterval(function () { if (!document.hidden) beat(); }, HEARTBEAT_MS);
        document.addEventListener('visibilitychange', function () { if (!document.hidden) beat(); });
    }

    function setUser(user) {
        signedIn = !!(user && !user.isAnonymous);
        uid = signedIn ? user.uid : null;
        if (!db || !docId) return;
        db.collection(COL).doc(docId).set({ signedIn: signedIn, uid: uid, lastSeen: Date.now() }, { merge: true }).catch(function () {});
    }

    return { start: start, setUser: setUser };
})();

/* ============================================================
   Sign-in gate (Firebase Auth, email + password)
   ------------------------------------------------------------
   The whole app stays hidden until the account is signed in.
   The username she types is mapped to a fixed internal email;
   she never sees it.
   ============================================================ */
window.AppAuth = (function () {
    const EMAIL_DOMAIN = '@study-time.app';
    const ALLOWED = { jana: 'jana' + EMAIL_DOMAIN };   // usernames allowed to open the workspace

    let auth = null;
    let creating = false;
    let unlocked = false;
    let onReady = null;
    let started = false;

    function emailFor(name) {
        const key = String(name || '').trim().toLowerCase();
        return ALLOWED[key] || null;
    }

    function el(id) { return document.getElementById(id); }

    function setMsg(text, isError) {
        const m = el('auth-msg');
        if (!m) return;
        m.textContent = text || '';
        m.classList.toggle('error', !!isError);
    }

    let accountExists = true;      // does the Firebase account exist yet?

    function paintMode() {
        const creatingNow = creating === true;
        const wrap = el('auth-pass2-wrap');
        const btn = el('auth-submit');
        const sub = el('auth-sub');
        const tabLogin = el('auth-tab-login');
        const tabCreate = el('auth-tab-create');
        if (wrap) wrap.style.display = creatingNow ? 'block' : 'none';
        if (btn) {
            btn.setAttribute('data-i18n', creatingNow ? 'auth.create' : 'auth.login');
            btn.textContent = t(creatingNow ? 'auth.create' : 'auth.login');
        }
        if (sub) {
            sub.setAttribute('data-i18n', creatingNow ? 'auth.createSub' : 'auth.sub');
            sub.textContent = t(creatingNow ? 'auth.createSub' : 'auth.sub');
        }
        if (tabLogin) {
            tabLogin.textContent = t('auth.tabLogin');
            tabLogin.classList.toggle('active', !creatingNow);
            tabLogin.setAttribute('aria-selected', creatingNow ? 'false' : 'true');
        }
        if (tabCreate) {
            tabCreate.textContent = t('auth.tabCreate');
            tabCreate.classList.toggle('active', creatingNow);
            tabCreate.setAttribute('aria-selected', creatingNow ? 'true' : 'false');
            tabCreate.hidden = accountExists && !creatingNow;   // offered only while there is no account
        }
        const p2 = el('auth-pass2');
        if (p2 && !creatingNow) p2.value = '';
    }

    function setCreating(next) {
        creating = next === true;
        paintMode();
    }

    function setMode(mode) {
        setMsg('');
        setCreating(mode === 'create');
    }

    function showGate() {
        const screen = el('auth-screen');
        if (screen) screen.style.display = 'flex';
        document.body.classList.add('app-locked');
    }

    function hideGate() {
        const screen = el('auth-screen');
        if (screen) screen.style.display = 'none';
        document.body.classList.remove('app-locked');
    }

    function unlock() {
        hideGate();
        setMsg('');
        if (!unlocked) {
            unlocked = true;
            if (onReady) onReady();
        }
    }

    function errKey(e) {
        const code = (e && e.code) || '';
        if (code.indexOf('user-not-found') >= 0 || code.indexOf('wrong-password') >= 0 || code.indexOf('invalid-credential') >= 0 || code.indexOf('invalid-login') >= 0) return 'auth.errWrong';
        if (code.indexOf('weak-password') >= 0) return 'auth.errShort';
        if (code.indexOf('email-already-in-use') >= 0) return 'auth.errExists';
        if (code.indexOf('too-many-requests') >= 0) return 'auth.errMany';
        if (code.indexOf('network-request-failed') >= 0) return 'auth.errNetwork';
        if (code.indexOf('operation-not-allowed') >= 0) return 'auth.errNotEnabled';
        return 'auth.errGeneric';
    }

    /* first visit on a device: is the account already there? */
    function checkAccount() {
        if (!auth) return;
        const email = ALLOWED.jana;
        return auth.fetchSignInMethodsForEmail(email).then(function (methods) {
            accountExists = !!(methods && methods.length);
            if (!accountExists && !creating) setMsg(t('auth.errNoUser'), false);
            else setMsg('');
            paintMode();
        }).catch(function () {
            setMsg('');
            paintMode();
        });
    }

    function submit() {
        const userInput = el('auth-user');
        const passInput = el('auth-pass');
        const pass2Input = el('auth-pass2');
        if (!auth) { setMsg(t('auth.errNotEnabled'), true); return; }

        const email = emailFor(userInput ? userInput.value : '');
        if (!email) { setMsg(t('auth.errUser'), true); return; }
        const pass = passInput ? passInput.value : '';
        if (!pass || pass.length < 6) { setMsg(t('auth.errShort'), true); return; }

        const btn = el('auth-submit');
        if (btn) btn.disabled = true;
        setMsg(t('auth.loading'));

        const done = function () { if (btn) btn.disabled = false; };
        const codeOf = function (e) { return String((e && e.code) || ''); };
        const fail = function (e) {
            done();
            const code = codeOf(e);
            if (code.indexOf('email-already-in-use') >= 0) {   // signed up twice: sign in instead
                accountExists = true;
                setCreating(false);
                setMsg(t('auth.errExists'), true);
                return;
            }
            if (code.indexOf('user-not-found') >= 0) {          // no account yet: offer to create it
                accountExists = false;
                setCreating(true);
                setMsg(t('auth.errNoUser'), true);
                return;
            }
            setMsg(t(errKey(e)), true);
        };

        if (creating) {
            if ((pass2Input ? pass2Input.value : '') !== pass) { done(); setMsg(t('auth.errMismatch'), true); return; }
            auth.createUserWithEmailAndPassword(email, pass).then(function () { done(); }).catch(fail);
        } else {
            auth.signInWithEmailAndPassword(email, pass).then(function () { done(); }).catch(fail);
        }
    }

    function init(readyCb) {
        onReady = readyCb;
        if (started) return;
        started = true;

        if (typeof firebase === 'undefined' || !firebase.auth) {
            showGate();
            setCreating(false);
            setMsg(t('auth.errNetwork'), true);
            return;
        }

        auth = firebase.auth();
        showGate();
        paintMode();

        try {
            auth.onAuthStateChanged(function (user) {
                if (window.VisitLog) window.VisitLog.setUser(user);
                if (user && !user.isAnonymous) { unlock(); return; }
                showGate();
                if (user && user.isAnonymous) auth.signOut();   // drop the old anonymous session
                if (!creating) checkAccount();
            });
        } catch (e) {
            setMsg(t('auth.errGeneric'), true);
        }

        const form = el('auth-form');
        if (form) {
            form.addEventListener('submit', function (ev) { ev.preventDefault(); submit(); });
            ['auth-user', 'auth-pass', 'auth-pass2'].forEach(function (id) {
                const input = el(id);
                if (input) input.addEventListener('keydown', function (ev) { if (ev.key === 'Enter') { ev.preventDefault(); submit(); } });
            });
        }
    }

    /* log out: drop the session, then reload so the workspace closes on a clean
       login screen (a reload also stops any running task timer from counting
       while the gate is up, and re-reads the cloud on the next sign-in) */
    function signOut() {
        unlocked = false;
        showGate();
        setCreating(false);
        setMsg(t('auth.loading'));
        const back = function () { try { location.reload(); } catch (e) {} };
        if (auth) Promise.resolve(auth.signOut()).then(back).catch(back);
        else back();
    }

    return { init: init, submit: submit, signOut: signOut, emailFor: emailFor, setMode: setMode, paintMode: paintMode };
})();

/* ============================================================
   Cloud sync (Firebase Firestore) — mobile ⇄ laptop
   ------------------------------------------------------------
   Local-first: localStorage is what the app runs on.
   Firestore mirrors it, one item at a time:
     sync/main      tasks{ <id>: {v,u} }  stickies{ <board>: { <id>: {v,u} } }
                    stats{v,u}  prefs{v,u}  order[id...]
     canvas/<1-3>   { v: dataUrl, ts }
     gallery/<id>   { v: board, ts }
     images/<id>    { v: image, ts }
   Every write merges a single field path, so two devices editing
   different things can never overwrite each other, and a device that
   comes back after a while pulls before it pushes.
   ============================================================ */
const APP_VERSION = '2026-12-30m';   // bump together with the ?v= in index.html

const FIREBASE_CONFIG = {
    apiKey: "AIzaSyBAVrbIyWA_omS79DNWjEpHwrj3ktTsPLg",
    authDomain: "study-time-bcd4d.firebaseapp.com",
    projectId: "study-time-bcd4d",
    storageBucket: "study-time-bcd4d.firebasestorage.app",
    messagingSenderId: "1032015063784",
    appId: "1:1032015063784:web:9a0afa3f1daf6dda91375d",
    measurementId: "G-6R4KS92WKD"
};

function syncDirty(kind, key) { if (window.StudySync) window.StudySync.dirty(kind, key); }

window.StudySync = (function () {
    const MAIN_COL = 'sync', MAIN_DOC = 'main', BACKUP_DOC = 'backup_local';
    const CANVAS_COL = 'canvas', GALLERY_COL = 'gallery', IMAGES_COL = 'images';
    const SENT_KEY = 'studySyncSent';      // what this device has already written to the cloud
    const DEL_KEY = 'studySyncDel';        // things deleted here that the cloud has not heard about yet
    const FORCE_KEY = 'studySyncForcePush';
    const MAX_IMG_CHARS = 700000;
    const BOARD_RAW_CHARS = 620000;
    const BOARD_THUMB_CHARS = 150000;

    let db = null, uid = null;
    let started = false, firstSyncDone = false;
    let mode = 'boot';
    let applyingRemote = false;
    let dirtySet = {};
    let flushTimer = null, maxTimer = null, retryTimer = null;
    let flushing = false, flushAgain = false;
    let pendingRemote = {};                 // tasks held back while a local timer runs
    let knownGallery = {}, knownImages = {};
    let deletingGallery = {}, deletingImages = {};
    let listenersOn = false;
    let lastPrefsU = 0;

    /* ---------- storage helpers ---------- */
    function readJSON(k, d) { try { const v = localStorage.getItem(k); return v ? JSON.parse(v) : d; } catch (e) { return d; } }
    function lsGet(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }
    function lsSet(k, v) { try { localStorage.setItem(k, v); return true; } catch (e) { return false; } }
    function nowTs() { return Date.now(); }

    /* stable stringify: same content always hashes the same, whatever the key order */
    function hashOf(v) {
        try {
            return JSON.stringify(v, function (k, val) {
                if (val && typeof val === 'object' && !Array.isArray(val)) {
                    const out = {};
                    Object.keys(val).sort().forEach(function (kk) { out[kk] = val[kk]; });
                    return out;
                }
                return val;
            });
        } catch (e) { return ''; }
    }

    function loadSent() {
        const s = readJSON(SENT_KEY, null) || {};
        return {
            tasks: s.tasks || {},
            stickies: { '1': (s.stickies && s.stickies['1']) || {}, '2': (s.stickies && s.stickies['2']) || {}, '3': (s.stickies && s.stickies['3']) || {} },
            stats: s.stats || '',
            prefs: s.prefs || '',
            order: s.order || '',
            canvas: s.canvas || {},
            gallery: s.gallery || {},
            images: s.images || {},
            legacy: s.legacy === true
        };
    }
    let SENT_MEM = null, DEL_MEM = null;
    let CLOUD_U = { tasks: {}, stickies: {} };   // the edit time the cloud already holds per item
    let CLOUD_STATE = { hasItems: false, hasLegacy: false };  // old whole-list field vs item map
    let legacyCleanupNeeded = false;
    const JUST_PUSHED = {};                       // ids this device wrote a moment ago
    function getSent() { if (!SENT_MEM) SENT_MEM = loadSent(); return SENT_MEM; }
    function saveSent(s) { if (s) SENT_MEM = s; if (!SENT_MEM) SENT_MEM = loadSent(); lsSet(SENT_KEY, JSON.stringify(SENT_MEM)); }
    function clearSent() {
        SENT_MEM = { tasks: {}, stickies: { '1': {}, '2': {}, '3': {} }, stats: '', prefs: '', order: '', canvas: {}, gallery: {}, images: {}, legacy: false };
        lsSet(SENT_KEY, JSON.stringify(SENT_MEM));
    }
    function getDel() {
        if (!DEL_MEM) DEL_MEM = readJSON(DEL_KEY, null) || { tasks: {}, stickies: {} };
        DEL_MEM.tasks = DEL_MEM.tasks || {};
        DEL_MEM.stickies = DEL_MEM.stickies || {};
        return DEL_MEM;
    }
    function saveDel(d) { if (d) DEL_MEM = d; lsSet(DEL_KEY, JSON.stringify(DEL_MEM || { tasks: {}, stickies: {} })); }

    function deleteField() {
        try { return firebase.firestore.FieldValue.delete(); } catch (e) { return null; }
    }

    function readStickies(i) {
        const raw = lsGet('studyStickies_' + i) || (i === 1 ? lsGet('studyStickies') : null);
        try { const a = raw ? JSON.parse(raw) : []; return Array.isArray(a) ? a : []; } catch (e) { return []; }
    }

    function canvasOf(i) { return lsGet('studyCanvas_' + i) || (i === 1 ? lsGet('studyCanvas') : null); }

    /* ---------- the sync pill ---------- */
    const PILL_KEYS = { boot: 'sync.boot', syncing: 'sync.syncing', synced: 'sync.synced', offline: 'sync.offline', error: 'sync.error' };
    function setMode(next) {
        mode = next;
        const pill = document.getElementById('sync-pill');
        const label = document.getElementById('sync-label');
        if (pill) { pill.hidden = false; pill.setAttribute('data-state', next); }
        if (label) {
            const key = PILL_KEYS[next] || 'sync.boot';
            label.setAttribute('data-i18n', key);
            label.textContent = (typeof t === 'function') ? t(key) : next;
        }
    }

    /* ---------- what the app tells us ---------- */
    function dirty(kind, key) {
        if (applyingRemote) return;
        if (kind === 'canvas') dirtySet['canvas' + (key || 1)] = true;
        else if (kind === 'gallery' || kind === 'images' || kind === 'tasks' || kind === 'stats' || kind === 'stickies' || kind === 'prefs') dirtySet[kind] = true;
        else return;
        scheduleFlush();
    }

    function noteDelete(kind, id) {
        if (id == null) return;
        if (kind === 'gallery') deletingGallery[String(id)] = true;
        else if (kind === 'images') deletingImages[String(id)] = true;
        else if (kind === 'tasks' || kind === 'stickies') {
            const del = getDel();
            del[kind][String(id)] = nowTs();
            saveDel(del);
        } else return;
        dirtySet[kind] = true;
        scheduleFlush();
    }

    function clearDelete(kind, id) {
        if (id == null) return;
        if (kind !== 'tasks' && kind !== 'stickies') return;
        const del = getDel();
        if (del[kind][String(id)] !== undefined) { delete del[kind][String(id)]; saveDel(del); }
    }

    /* ---------- replace: an import wipes the cloud list instead of merging into it ---------- */
    function knownTaskIds() { return Object.keys(getSent().tasks || {}); }

    /* one transaction: every task in `list` is written with u = now, every task the cloud
       holds that is not in `list` gets an explicit tombstone with the same u. Devices that
       still hold the old list then drop it, because a tombstone always wins. */
    async function replaceTasks(list) {
        if (!db) return { ok: false, reason: 'setup', removed: [] };
        if (!navigator.onLine) return { ok: false, reason: 'offline', removed: [] };
        const now = nowTs();
        const keep = {}, order = [];
        (list || []).forEach(function (tk) {
            if (!tk || tk.id == null) return;
            const id = String(tk.id);
            if (keep[id]) return;
            keep[id] = tk;
            order.push(id);
        });
        const docRef = db.collection(MAIN_COL).doc(MAIN_DOC);
        const removed = [];
        const work = function (tx) {
            removed.length = 0;
            return tx.get(docRef).then(function (snap) {
                const cur = (snap && snap.exists) ? (snap.data() || {}) : {};
                const ct = cur.tasks || {};
                const tomb = Object.assign({}, cur.deleted || {});
                const patchTasks = {};
                Object.keys(keep).forEach(function (id) { patchTasks[id] = { v: keep[id], u: now }; });
                Object.keys(ct).forEach(function (id) {
                    if (id === 'v' || id === 'ts') return;
                    const cell = ct[id];
                    if (!cell || !cell.v || cell.v.id == null) return;
                    if (keep[id]) return;
                    patchTasks[id] = deleteField();
                    tomb[id] = now;
                    removed.push(id);
                });
                return tx.set(docRef, { tasks: patchTasks, deleted: tomb, order: order }, { merge: true });
            });
        };
        try {
            if (typeof db.runTransaction === 'function') await db.runTransaction(work);
            else await work({ get: function (r) { return r.get({ source: 'server' }); }, set: function (r, d, o) { return r.set(d, o); } });
        } catch (e) {
            return { ok: false, reason: isPermErr(e) ? 'permission' : 'failed', removed: removed };
        }
        const sent = getSent();
        const del = getDel();
        Object.keys(keep).forEach(function (id) {
            sent.tasks[id] = hashOf(keep[id]);
            CLOUD_U.tasks[id] = now;
            if (del.tasks[id] !== undefined) delete del.tasks[id];
        });
        removed.forEach(function (id) { delete sent.tasks[id]; CLOUD_U.tasks[id] = now; delete del.tasks[id]; });
        sent.order = order.join('|');
        saveSent(sent);
        saveDel(del);
        return { ok: true, removed: removed };
    }

    /* no network: remember the same replace locally so the next flush sends it */
    function queueTaskReplace(removedIds) {
        const now = nowTs();
        const sent = getSent();
        const del = getDel();
        (removedIds || []).forEach(function (id) {
            del.tasks[String(id)] = now;
            delete sent.tasks[String(id)];
        });
        saveSent(sent);
        saveDel(del);
        dirtySet.tasks = true;
        scheduleFlush();
    }

    function scheduleFlush() {
        if (flushTimer) clearTimeout(flushTimer);
        flushTimer = setTimeout(function () { flushTimer = null; flush(); }, 2000);
        if (!maxTimer) maxTimer = setTimeout(function () { maxTimer = null; if (flushTimer) { clearTimeout(flushTimer); flushTimer = null; } flush(); }, 15000);
        if (mode === 'synced') setMode(navigator.onLine ? 'syncing' : 'offline');
    }

    /* ---------- image size guard ---------- */
    function fitPayload(dataUrl, maxChars) {
        return new Promise(function (resolve) {
            if (typeof dataUrl !== 'string' || dataUrl.length <= maxChars) return resolve(dataUrl);
            const img = new Image();
            img.onload = function () {
                const c = document.createElement('canvas');
                const cx = c.getContext('2d');
                let w = img.width, h = img.height, q = 0.72, tries = 0, out = '';
                const encode = function () {
                    c.width = w; c.height = h;
                    cx.fillStyle = '#ffffff'; cx.fillRect(0, 0, w, h);
                    cx.drawImage(img, 0, 0, w, h);
                    try { return c.toDataURL('image/jpeg', q); } catch (e) { return ''; }
                };
                out = encode();
                while (out.length > maxChars && tries < 14) {
                    tries++;
                    if (q > 0.45) q = q - 0.12;
                    else { w = Math.max(200, Math.round(w * 0.75)); h = Math.max(200, Math.round(h * 0.75)); }
                    out = encode();
                }
                resolve(out && out.length ? out : null);
            };
            img.onerror = function () { resolve(null); };
            img.src = dataUrl;
        });
    }

    /* ============================================================
       PUSH — only what changed on this device, one field path each
       ============================================================ */
    function buildMainPatch(sent, now, pendingDelDone) {
        const next = JSON.parse(JSON.stringify(sent));
        const patch = {};
        const holdTasks = !!pendingRemote.tasks;   // a pull is waiting on the local timer: do not write tasks
        const wasLegacy = next.legacy !== true;
        const dropLegacyFields = CLOUD_STATE.hasLegacy && CLOUD_STATE.hasItems;
        if (CLOUD_STATE.hasLegacy && !CLOUD_STATE.hasItems) legacyCleanupNeeded = true;
        let wrote = false;

        // tasks, item by item
        const tMap = {}, seen = {}, order = [];
        (tasks || []).forEach(function (tk) {
            if (!tk || tk.id == null) return;
            const id = String(tk.id);
            seen[id] = true;
            order.push(id);
            const h = hashOf(tk);
            if (next.tasks[id] !== h) { tMap[id] = { v: tk, u: Number(tk.updatedAt) || CLOUD_U.tasks[id] || now }; next.tasks[id] = h; JUST_PUSHED[id] = nowTs(); wrote = true; }
        });
        // deletions are explicit (a tombstone), never inferred from what this device happens to hold
        const del = getDel();
        const tomb = {};
        Object.keys(del.tasks).forEach(function (id) {
            if (seen[id]) { delete del.tasks[id]; return; }        // it came back: not a deletion any more
            tMap[id] = deleteField();
            delete next.tasks[id];
            tomb[id] = del.tasks[id];
            wrote = true;
            pendingDelDone.tasks.push(id);
        });
        if (Object.keys(tomb).length) patch.deleted = tomb;
        saveDel(del);
        if (dropLegacyFields || (wasLegacy && !CLOUD_STATE.hasLegacy)) {
            // the old whole-list field is gone (or never existed): make sure it stays gone
            tMap.v = deleteField(); tMap.ts = deleteField();
            wrote = true;
        }
        if (holdTasks) { patch.tasks = undefined; delete patch.tasks; wrote = false; }
        else if (wrote) patch.tasks = tMap;
        const orderKey = order.join('|');
        if (next.order !== orderKey) { patch.order = order; next.order = orderKey; }

        // stickies, item by item, board by board
        const sMap = {};
        const tombSticky = {};
        let sWrote = false;
        [1, 2, 3].forEach(function (b) {
            const arr = readStickies(b);
            const board = {}, ids = {};
            arr.forEach(function (n) {
                if (!n || n.id == null) return;
                const id = String(n.id);
                ids[id] = true;
                const h = hashOf(n);
                if ((next.stickies[b] || {})[id] !== h) { board[id] = { v: n, u: Number(n.updatedAt) || CLOUD_U.stickies[id] || now }; next.stickies[b][id] = h; sWrote = true; }
            });
            Object.keys(del.stickies).forEach(function (id) {
                if (ids[id]) { delete del.stickies[id]; return; }
                board[id] = deleteField();
                delete next.stickies[b][id];
                tombSticky[id] = del.stickies[id];
                sWrote = true;
                if (pendingDelDone.stickies.indexOf(id) < 0) pendingDelDone.stickies.push(id);
            });
            if (Object.keys(board).length) sMap[b] = board;
        });
        if (Object.keys(tombSticky).length) patch.deletedStickies = tombSticky;
        if (dropLegacyFields || (wasLegacy && !CLOUD_STATE.hasLegacy)) { sMap.v = deleteField(); sMap.ts = deleteField(); sWrote = true; }
        if (sWrote) patch.stickies = sMap;

        // stats and interface settings travel as one value each
        const sHash = hashOf(studyStats);
        if (next.stats !== sHash) { patch.stats = { v: studyStats, u: now }; next.stats = sHash; wrote = true; }
        const prefs = { theme: lsGet('studyTheme') === 'dark' ? 'dark' : 'light', lang: lsGet('studyLang') === 'ar' ? 'ar' : 'en', app: APP_VERSION };
        const pHash = hashOf(prefs);
        if (next.prefs !== pHash) { patch.prefs = { v: prefs, u: now }; next.prefs = pHash; wrote = true; }

        if (wasLegacy) next.legacy = true;

        return { patch: patch, next: next, hasWork: wrote || sWrote || !!patch.order };
    }

    function pushCanvas(i, sent, now) {
        const data = canvasOf(i);
        if (typeof data !== 'string' || !data.length) return Promise.resolve(null);
        const h = data.length + ':' + data.slice(-64);
        if (sent.canvas[i] === h) return Promise.resolve(null);
        return fitPayload(data, MAX_IMG_CHARS).then(function (small) {
            if (!small) return null;
            return db.collection(CANVAS_COL).doc(String(i)).set({ v: small, ts: now }, { merge: true }).then(function () {
                sent.canvas[i] = h;
                return true;
            });
        });
    }

    function pushGalleryItem(board, now) {
        if (!board || board.id == null) return Promise.resolve(false);
        const copy = Object.assign({}, board);
        return fitPayload(copy.raw || copy.img, BOARD_RAW_CHARS).then(function (smallRaw) {
            if (smallRaw) { if (copy.raw) copy.raw = smallRaw; else copy.img = smallRaw; }
            return fitPayload(copy.img, BOARD_THUMB_CHARS).then(function (smallImg) {
                if (smallImg) copy.img = smallImg;
                if (JSON.stringify(copy).length > 900000) return false;
                return db.collection(GALLERY_COL).doc(String(board.id)).set({ v: copy, ts: now }, { merge: true }).then(function () { return true; });
            });
        });
    }

    function pushImageItem(im, now) {
        if (!im || !im.id) return Promise.resolve(false);
        return fitPayload(im.dataUrl, MAX_IMG_CHARS).then(function (small) {
            const copy = Object.assign({}, im);
            if (small) copy.dataUrl = small;
            return db.collection(IMAGES_COL).doc(String(im.id)).set({ v: copy, ts: now }, { merge: true }).then(function () { return true; });
        });
    }

    function buildCollectionJobs(kind, sent, now) {
        const isGallery = kind === 'gallery';
        const col = isGallery ? GALLERY_COL : IMAGES_COL;
        const list = isGallery ? (savedBoards || []) : (savedImages || []);
        const known = isGallery ? knownGallery : knownImages;
        const deleting = isGallery ? deletingGallery : deletingImages;
        const sentMap = isGallery ? sent.gallery : sent.images;
        const jobs = [];

        list.forEach(function (it) {
            if (!it || it.id == null) return;
            const id = String(it.id);
            const h = hashOf(it);
            const cloudTs = Number(known[id]) || 0;
            const localTs = Number(it.ts) || 0;
            if (sentMap[id] === h) return;                       // already up there
            if (cloudTs && localTs && localTs <= cloudTs) { sentMap[id] = h; return; } // cloud copy is newer
            jobs.push((isGallery ? pushGalleryItem(it, now) : pushImageItem(it, now)).then(function (ok) {
                if (ok) sentMap[id] = h;
            }));
        });

        Object.keys(deleting).forEach(function (id) {
            jobs.push(db.collection(col).doc(id).delete().then(function () { delete deleting[id]; delete sentMap[id]; delete known[id]; }).catch(function () {}));
        });
        return jobs;
    }

    /* bring the "already synced" map up to date with what the cloud really holds,
       so a push can never be based on stale bookkeeping */
    async function refreshSentFromCloud() {
        const snap = await db.collection(MAIN_COL).doc(MAIN_DOC).get({ source: 'server' }).catch(function () { return null; });
        if (!snap || !snap.exists) return;
        const d = snap.data() || {};
        const sent = getSent();
        const ct = d.tasks || {};
        CLOUD_STATE.hasLegacy = Array.isArray(ct.v);
        CLOUD_STATE.hasItems = Object.keys(ct).some(function (k) {
            return k !== 'v' && k !== 'ts' && ct[k] && ct[k].v && ct[k].v.id != null;
        });
        CLOUD_U.tasks = {};
        Object.keys(ct).forEach(function (id) {
            if (!ct[id] || !ct[id].v || ct[id].v.id == null) return;
            sent.tasks[id] = hashOf(ct[id].v);
            CLOUD_U.tasks[id] = Number(ct[id].u) || 0;
        });
        const cs = d.stickies || {};
        CLOUD_U.stickies = {};
        ['1', '2', '3'].forEach(function (b) {
            const board = cs[b] || {};
            Object.keys(board).forEach(function (id) {
                if (!board[id] || !board[id].v) return;
                sent.stickies[b][id] = hashOf(board[id].v);
                CLOUD_U.stickies[id] = Number(board[id].u) || 0;
            });
        });
        if (d.stats && d.stats.v) sent.stats = hashOf(d.stats.v);
        if (d.prefs && d.prefs.v) {
            sent.prefs = hashOf({ theme: d.prefs.v.theme, lang: d.prefs.v.lang, app: APP_VERSION });
        }
        if (Array.isArray(d.order)) sent.order = d.order.map(String).join('|');
        saveSent(sent);
    }

    async function flush() {
        if (!db) return Promise.resolve(false);
        if (flushing) { flushAgain = true; return Promise.resolve(false); }
        if (navigator.onLine) await refreshSentFromCloud();
        const sent = getSent();
        const now = nowTs();
        const pendingDelDone = { tasks: [], stickies: [] };
        const built = buildMainPatch(sent, now, pendingDelDone);
        const canvasJobs = [1, 2, 3].map(function (i) { return pushCanvas(i, built.next, now); });
        const collectionJobs = buildCollectionJobs('gallery', built.next, now).concat(buildCollectionJobs('images', built.next, now));

        if (!built.hasWork && !canvasJobs.length && !collectionJobs.length) {
            dirtySet = {};
            updateModeFromQueue();
            return Promise.resolve(true);
        }
        if (!navigator.onLine) { setMode('offline'); return Promise.resolve(false); }

        flushing = true;
        setMode('syncing');

        const mainJob = built.hasWork
            ? db.collection(MAIN_COL).doc(MAIN_DOC).set(built.patch, { merge: true })
            : Promise.resolve(true);

        return Promise.all([mainJob].concat(canvasJobs, collectionJobs).map(function (p) {
            return p.then(function (r) { return r === false ? { __skip: true } : r; }).catch(function (e) { return { __err: e }; });
        })).then(function (results) {
            let failed = null, permission = false;
            results.forEach(function (r) { if (r && r.__err) { failed = r.__err; if (isPermErr(r.__err)) permission = true; } });
            flushing = false;
            if (failed) {
                setMode(permission ? 'error' : (navigator.onLine ? 'syncing' : 'offline'));
                if (!permission) scheduleRetry();
            } else {
                saveSent(built.next);
                if (legacyCleanupNeeded) {
                    legacyCleanupNeeded = false;
                    dirtySet.tasks = true; dirtySet.stickies = true;
                    setTimeout(function () { flush(); }, 1500);
                }
                if (pendingDelDone.tasks.length || pendingDelDone.stickies.length) {
                    const del = getDel();
                    pendingDelDone.tasks.forEach(function (id) { delete del.tasks[id]; });
                    pendingDelDone.stickies.forEach(function (id) { delete del.stickies[id]; });
                    saveDel(del);
                }
                dirtySet = {};
                setMode('synced');
            }
            if (flushAgain) { flushAgain = false; flush(); }
            return !failed;
        });
    }

    function scheduleRetry() {
        if (retryTimer) return;
        retryTimer = setTimeout(function () { retryTimer = null; if (Object.keys(dirtySet).length) flush(); }, 15000);
    }

    /* ============================================================
       PULL — the cloud's items win unless this device changed them
       ============================================================ */
    function isPermErr(e) {
        const c = (e && (e.code || e.message)) || '';
        return String(c).indexOf('permission-denied') >= 0 || String(c).indexOf('insufficient permissions') >= 0;
    }

    function timerRunning() { return (tasks || []).some(function (tk) { return tk && tk.timerRunning; }); }

    function pullTasks(data, sent) {
        let cloud = data.tasks || {};
        const hasItems = Object.keys(cloud).some(function (k) {
            return k !== 'v' && k !== 'ts' && cloud[k] && cloud[k].v && cloud[k].v.id != null;
        });
        // the first build of this sync kept the whole list in one field. Read it when the
        // item map is still empty, and let those items upload as items (so nothing is lost
        // when the old field is dropped later).
        let legacyConverted = false;
        if (!hasItems && Array.isArray(cloud.v)) {
            const legacy = {};
            cloud.v.forEach(function (tk) { if (tk && tk.id != null) legacy[String(tk.id)] = { v: tk, u: Number(cloud.ts) || 0 }; });
            cloud = legacy;
            legacyConverted = true;
        }
        const localById = {};
        (tasks || []).forEach(function (tk) { if (tk && tk.id != null) localById[String(tk.id)] = tk; });

        const out = {};
        const fromCloud = {};
        const del = getDel();
        const tomb = data.deleted || {};
        let changed = false;
        Object.keys(cloud).forEach(function (id) {
            const cell = cloud[id];
            if (!cell || !cell.v) return;
            if (del.tasks[id] !== undefined) return;      // deleted on this device, not uploaded yet
            if (tomb[id] !== undefined) return;           // deleted on some device: stays deleted
            const local = localById[id];
            if (local) {
                const localDirty = sent.tasks[id] !== hashOf(local);
                const localNewer = (Number(local.updatedAt) || 0) >= (Number(cell.u) || 0);
                const takeLocal = localDirty && localNewer;   // edited here, and more recently
                out[id] = takeLocal ? local : cell.v;
                if (!takeLocal) {
                    fromCloud[id] = true;
                    sent.tasks[id] = hashOf(cell.v);          // the cloud copy is the one we keep
                    if (hashOf(cell.v) !== hashOf(local)) changed = true;
                }
            } else {
                out[id] = cell.v;
                fromCloud[id] = true;
                if (!legacyConverted) sent.tasks[id] = hashOf(cell.v);  // legacy items still have to be uploaded as items
                changed = true;
            }
        });
        Object.keys(localById).forEach(function (id) {
            if (out[id]) return;
            if (tomb[id] !== undefined || del.tasks[id] !== undefined) { changed = true; return; }  // deleted for good
            // the cloud simply has not heard about it yet (new here, or our own write still landing)
            out[id] = localById[id];
            if (sent.tasks[id] !== undefined) dirtySet.tasks = true;
        });

        const order = Array.isArray(data.order) ? data.order.map(String) : [];
        const ordered = [];
        order.forEach(function (id) { if (out[id]) { ordered.push(out[id]); delete out[id]; } });
        Object.keys(out).forEach(function (id) { ordered.unshift(out[id]); });

        if (!changed) return;
        tasks = ordered;
        normalizeTasks();
        lsSet('studyTasks', JSON.stringify(tasks));
        // whatever normalisation touched is still "in sync": remember it as such,
        // otherwise it would look like a fresh local edit and win conflicts
        if (!legacyConverted) {
            tasks.forEach(function (tk) {
                if (!tk || tk.id == null) return;
                const id = String(tk.id);
                if (fromCloud[id]) sent.tasks[id] = hashOf(tk);
            });
        }
        try { if (typeof reseedTaskStamps === 'function') reseedTaskStamps(); } catch (e) {}
        try { renderTasks(); updateProgress(); renderToday(); } catch (e) {}
    }

    function pullStickies(data, sent) {
        let cloud = data.stickies || {};
        if (cloud.v && !Array.isArray(cloud.v)) {
            const legacy = {};
            ['1', '2', '3'].forEach(function (b) {
                const board = cloud.v[b];
                if (!Array.isArray(board)) return;
                legacy[b] = {};
                board.forEach(function (n) { if (n && n.id != null) legacy[b][String(n.id)] = { v: n, u: Number(cloud.ts) || 0 }; });
            });
            cloud = legacy;
        }
        let changed = false;
        [1, 2, 3].forEach(function (b) {
            const cloudBoard = cloud[String(b)] || {};
            const localArr = readStickies(b);
            const localById = {};
            localArr.forEach(function (n) { if (n && n.id != null) localById[String(n.id)] = n; });
            const out = [];
            const seen = {};
            const delS = getDel();
            const tombS = data.deletedStickies || {};
            Object.keys(cloudBoard).forEach(function (id) {
                const cell = cloudBoard[id];
                if (!cell || !cell.v) return;
                if (delS.stickies[id] !== undefined || tombS[id] !== undefined) return;
                seen[id] = true;
                const local = localById[id];
                const localDirty = local && (sent.stickies[b] || {})[id] !== hashOf(local);
                const localNewer = local && (Number(local.updatedAt) || 0) >= (Number(cell.u) || 0);
                const takeLocal = localDirty && localNewer;
                out.push(takeLocal ? local : cell.v);
                if (!takeLocal) {
                    sent.stickies[b][id] = hashOf(cell.v);
                    if (!local || hashOf(cell.v) !== hashOf(local)) changed = true;
                }
            });
            localArr.forEach(function (n) {
                if (!n || n.id == null) return;
                const id = String(n.id);
                if (seen[id]) return;
                if (tombS[id] !== undefined || delS.stickies[id] !== undefined) { changed = true; return; }
                out.push(n);
                if ((sent.stickies[b] || {})[id] !== undefined) dirtySet.stickies = true;
            });
            const before = hashOf(localArr);
            lsSet('studyStickies_' + b, JSON.stringify(out));
            if (b === 1) lsSet('studyStickies', JSON.stringify(out));
            if (b === currentBoardIndex) savedStickies = out;
            if (hashOf(out) !== before) changed = true;
        });
        if (changed) { try { if (typeof reseedStickyStamps === 'function') reseedStickyStamps(); renderStickies(); } catch (e) {} }
    }

    function mergeStats(localS, remoteS) {
        if (!localS) return remoteS;
        if (!remoteS) return localS;
        const out = Object.assign({}, localS);
        const num = function (o, k) { return Number(o && o[k]) || 0; };
        out.totalSec = Math.max(num(localS, 'totalSec'), num(remoteS, 'totalSec'));
        out.streak = Math.max(num(localS, 'streak'), num(remoteS, 'streak'));
        out.bestStreak = Math.max(num(localS, 'bestStreak'), num(remoteS, 'bestStreak'), out.streak);
        const d1 = localS.lastStudyDate ? new Date(localS.lastStudyDate).getTime() : 0;
        const d2 = remoteS.lastStudyDate ? new Date(remoteS.lastStudyDate).getTime() : 0;
        out.lastStudyDate = d1 >= d2 ? localS.lastStudyDate : remoteS.lastStudyDate;
        const m1 = localS.lastManualStreakDate || '', m2 = remoteS.lastManualStreakDate || '';
        out.lastManualStreakDate = m1 >= m2 ? localS.lastManualStreakDate : remoteS.lastManualStreakDate;
        out.currentWeekStart = localS.currentWeekStart || remoteS.currentWeekStart;
        out.subjectTotal = {};
        out.subjectWeek = {};
        SUBJECTS.forEach(function (s) {
            out.subjectTotal[s] = Math.max(num(localS.subjectTotal, s), num(remoteS.subjectTotal, s));
            out.subjectWeek[s] = Math.max(num(localS.subjectWeek, s), num(remoteS.subjectWeek, s));
        });
        const lTot = num(localS, 'totalSec'), rTot = num(remoteS, 'totalSec');
        out.daily = lTot >= rTot ? localS.daily : remoteS.daily;
        return out;
    }

    function pullStats(cell, sent) {
        if (!cell || !cell.v) return;
        const before = hashOf(studyStats);
        const merged = mergeStats(studyStats, cell.v);
        if (hashOf(merged) === before) return;
        studyStats = merged;
        normalizeStats();
        lsSet('studyStats', JSON.stringify(studyStats));
        try { renderDashboard(); } catch (e) {}
        // our numbers were bigger: they still need to go up
        if (hashOf(studyStats) !== hashOf(cell.v)) dirtySet.stats = true;
    }

    function pullPrefs(cell, sent) {
        if (!cell || !cell.v) return;
        const u = Number(cell.u) || Number(cell.ts) || 0;   // older docs stored the time as `ts`
        const current = { theme: lsGet('studyTheme') === 'dark' ? 'dark' : 'light', lang: lsGet('studyLang') === 'ar' ? 'ar' : 'en' };
        const localDirty = !!sent.prefs && sent.prefs !== hashOf({ theme: current.theme, lang: current.lang, app: APP_VERSION });
        if (localDirty) return;                    // this device changed them and has not uploaded yet
        if (u <= lastPrefsU) return;
        lastPrefsU = u;
        applyPrefs(cell.v, u);
        sent.prefs = hashOf({ theme: cell.v.theme, lang: cell.v.lang, app: APP_VERSION });
        saveSent(sent);
    }

    function applyPrefs(value, ts) {
        if (!value || typeof value !== 'object') return;
        applyingRemote = true;
        try {
            const theme = value.theme === 'dark' ? 'dark' : 'light';
            const isDark = document.body.classList.contains('dark-mode');
            if ((theme === 'dark') !== isDark) {
                document.body.classList.toggle('dark-mode');
                lsSet('studyTheme', theme);
                const btn = document.getElementById('theme-toggle');
                if (btn) btn.innerText = document.body.classList.contains('dark-mode') ? t('nav.lightMode') : t('nav.darkMode');
                try { updateProgress(); } catch (e) {}
            }
            const lang = value.lang === 'ar' ? 'ar' : 'en';
            if (lang !== currentLang) setLanguage(lang);
        } catch (e) {} finally { applyingRemote = false; }
    }

    function pullCanvas(i, dataUrl, ts) {
        if (typeof dataUrl !== 'string' || !dataUrl.length) return;
        const sent = getSent();
        lsSet('studyCanvas_' + i, dataUrl);
        sent.canvas[i] = dataUrl.length + ':' + dataUrl.slice(-64);
        saveSent(sent);
        if (i === currentBoardIndex && canvas && ctx && !isDrawing) {
            const img = new Image();
            img.onload = function () {
                try { ctx.clearRect(0, 0, canvas.width, canvas.height); ctx.drawImage(img, 0, 0); updateMainCanvasImage(); } catch (e) {}
            };
            img.src = dataUrl;
        }
    }

    function pullGalleryItem(id, board, ts) {
        if (!board || board.id == null) return;
        const idx = (savedBoards || []).findIndex(function (b) { return String(b.id) === String(id); });
        const sent = getSent();
        if (idx >= 0) {
            const localTs = Number(savedBoards[idx].ts) || 0;
            if (localTs && Number(board.ts) && Number(board.ts) <= localTs) return;
            savedBoards[idx] = board;
        } else {
            savedBoards.push(board);
        }
        savedBoards.sort(function (a, b) { return (Number(b.ts) || 0) - (Number(a.ts) || 0); });
        lsSet('savedBoards', JSON.stringify(savedBoards));
        sent.gallery[id] = hashOf(board);
        saveSent(sent);
        try { renderGallery(); } catch (e) {}
    }

    function pullImageItem(id, im, ts) {
        if (!im || !im.id) return;
        const idx = (savedImages || []).findIndex(function (x) { return String(x.id) === String(id); });
        const sent = getSent();
        if (idx >= 0) {
            const localTs = Number(savedImages[idx].ts) || 0;
            if (localTs && Number(im.ts) && Number(im.ts) <= localTs) return;
            savedImages[idx] = im;
        } else {
            savedImages.unshift(im);
        }
        while (savedImages.length > 20) savedImages.pop();
        lsSet('studyImages', JSON.stringify(savedImages));
        sent.images[id] = hashOf(im);
        saveSent(sent);
        try { renderImageLibrary(); } catch (e) {}
    }

    function removeGalleryItem(id) {
        const before = savedBoards.length;
        savedBoards = savedBoards.filter(function (b) { return String(b.id) !== String(id); });
        if (savedBoards.length !== before) {
            lsSet('savedBoards', JSON.stringify(savedBoards));
            try { renderGallery(); } catch (e) {}
        }
    }
    function removeImageItem(id) {
        const before = savedImages.length;
        savedImages = savedImages.filter(function (x) { return String(x.id) !== String(id); });
        if (savedImages.length !== before) {
            lsSet('studyImages', JSON.stringify(savedImages));
            try { renderImageLibrary(); } catch (e) {}
        }
    }

    function pullMain(data) {
        if (!data) return;
        const sent = getSent();
        if (timerRunning()) {
            // a running timer owns the task list until it stops
            pendingRemote.tasks = { data: data };
        } else {
            pullTasks(data, sent);
        }
        pullStickies(data, sent);
        pullStats(data.stats, sent);
        pullPrefs(data.prefs, sent);
        saveSent(sent);
    }

    async function pullCollections() {
        const gsnap = await db.collection(GALLERY_COL).get({ source: 'server' }).catch(function () { return null; });
        if (gsnap) {
            gsnap.forEach(function (doc) {
                const d = doc.data() || {};
                const ts = Number(d.ts) || 0;
                knownGallery[String(doc.id)] = ts;
                if (d.v) pullGalleryItem(String(doc.id), d.v, ts);
            });
        }
        const isnap = await db.collection(IMAGES_COL).get({ source: 'server' }).catch(function () { return null; });
        if (isnap) {
            isnap.forEach(function (doc) {
                const d = doc.data() || {};
                const ts = Number(d.ts) || 0;
                knownImages[String(doc.id)] = ts;
                if (d.v) pullImageItem(String(doc.id), d.v, ts);
            });
        }
        for (let i = 1; i <= 3; i++) {
            const doc = await db.collection(CANVAS_COL).doc(String(i)).get({ source: 'server' }).catch(function () { return null; });
            if (!doc || !doc.exists) continue;
            const d = doc.data() || {};
            const local = canvasOf(i);
            const sent = getSent();
            if (!local || !sent.canvas[i]) pullCanvas(i, d.v, Number(d.ts) || 0);
        }
    }

    /* ---------- listeners ---------- */
    function attachListeners() {
        if (listenersOn) return;
        listenersOn = true;

        db.collection(MAIN_COL).doc(MAIN_DOC).onSnapshot(function (snap) {
            if (!snap || !snap.exists) { firstSyncDone = true; return; }
            pullMain(snap.data() || {});
            firstSyncDone = true;
            updateModeFromQueue();
        }, onSnapshotError);

        [1, 2, 3].forEach(function (i) {
            db.collection(CANVAS_COL).doc(String(i)).onSnapshot(function (snap) {
                if (!snap || !snap.exists) return;
                const d = snap.data() || {};
                const sent = getSent();
                if (sent.canvas[i] === (String(d.v || '').length + ':' + String(d.v || '').slice(-64))) return;
                pullCanvas(i, d.v, Number(d.ts) || 0);
            }, onSnapshotError);
        });

        db.collection(GALLERY_COL).onSnapshot(function (snap) {
            if (!snap) return;
            snap.docChanges().forEach(function (ch) {
                const id = String(ch.doc.id);
                if (ch.type === 'removed') {
                    const wasKnown = knownGallery[id] !== undefined;
                    delete knownGallery[id];
                    if (deletingGallery[id]) { delete deletingGallery[id]; return; }
                    if (wasKnown && firstSyncDone) removeGalleryItem(id);
                    return;
                }
                const d = ch.doc.data() || {};
                knownGallery[id] = Number(d.ts) || 0;
                const sent = getSent();
                if (d.v && sent.gallery[id] !== hashOf(d.v)) pullGalleryItem(id, d.v, Number(d.ts) || 0);
            });
        }, onSnapshotError);

        db.collection(IMAGES_COL).onSnapshot(function (snap) {
            if (!snap) return;
            snap.docChanges().forEach(function (ch) {
                const id = String(ch.doc.id);
                if (ch.type === 'removed') {
                    const wasKnown = knownImages[id] !== undefined;
                    delete knownImages[id];
                    if (deletingImages[id]) { delete deletingImages[id]; return; }
                    if (wasKnown && firstSyncDone) removeImageItem(id);
                    return;
                }
                const d = ch.doc.data() || {};
                knownImages[id] = Number(d.ts) || 0;
                const sent = getSent();
                if (d.v && sent.images[id] !== hashOf(d.v)) pullImageItem(id, d.v, Number(d.ts) || 0);
            });
        }, onSnapshotError);
    }

    function onSnapshotError(e) {
        if (isPermErr(e)) setMode('error');
        else setMode(navigator.onLine ? 'syncing' : 'offline');
    }

    function updateModeFromQueue() {
        if (!navigator.onLine) return setMode('offline');
        if (Object.keys(dirtySet).length) return setMode('syncing');
        setMode(firstSyncDone ? 'synced' : 'syncing');
    }

    /* ---------- boot ---------- */
    function initFirebase() {
        if (typeof firebase === 'undefined' || !firebase.initializeApp) return Promise.resolve(false);
        try {
            if (!firebase.apps || !firebase.apps.length) firebase.initializeApp(FIREBASE_CONFIG);
            db = firebase.firestore();
        } catch (e) { db = null; return Promise.resolve(false); }

        const persist = (db && db.enablePersistence)
            ? Promise.resolve().then(function () { return db.enablePersistence({ synchronizeTabs: true }); }).catch(function () {})
            : Promise.resolve();
        // the account signs in first (AppAuth); sync only ever runs for that signed-in user
        const who = (firebase.auth)
            ? Promise.resolve().then(function () { return firebase.auth().currentUser; })
                .then(function (u) { uid = (u && !u.isAnonymous) ? u.uid : null; })
                .catch(function () { uid = null; })
            : Promise.resolve();
        return Promise.all([persist, who]).then(function () { return !!db && !!uid; }).catch(function () { return !!db && !!uid; });
    }

    async function boot() {
        if (started) return;
        started = true;
        try { if (typeof stampTaskUpdates === 'function') stampTaskUpdates(); } catch (e) {}
        setMode(navigator.onLine ? 'syncing' : 'offline');

        const ok = await initFirebase();
        if (!ok) { setMode('offline'); return; }   // no signed-in account: stay local, sync nothing

        let snap = null, reachable = false;
        try {
            snap = await db.collection(MAIN_COL).doc(MAIN_DOC).get({ source: 'server' });
            reachable = true;
        } catch (e) {
            if (isPermErr(e)) setMode('error');
            else setMode(navigator.onLine ? 'syncing' : 'offline');
        }

        const force = lsGet(FORCE_KEY) === '1';
        if (force) { lsSet(FORCE_KEY, ''); clearSent(); }

        if (reachable) {
            if (snap && snap.exists) {
                // the cloud already has data: read it before writing anything
                pullMain(snap.data() || {});
                await pullCollections();
            } else {
                // empty cloud: this device is the source of truth for the first upload
                clearSent();
            }
            await flush();
        }

        attachListeners();
        firstSyncDone = true;
        updateModeFromQueue();
    }

    /* ---------- manual "sync now" ---------- */
    async function pullNow() {
        if (!db) { setMode('offline'); return 'setup'; }
        if (!navigator.onLine) { setMode('offline'); return 'offline'; }
        setMode('syncing');
        try {
            // read the cloud first, merge it into this device, then send only what is new here
            const snap = await db.collection(MAIN_COL).doc(MAIN_DOC).get({ source: 'server' });
            if (snap && snap.exists) {
                pullMain(snap.data() || {});
                await pullCollections();
                await flush();
            } else {
                clearSent();
                await flush();
            }
            attachListeners();
            firstSyncDone = true;
            setMode('synced');
            return 'ok';
        } catch (e) {
            const setup = isPermErr(e);
            setMode(setup ? 'error' : 'offline');
            return setup ? 'setup' : 'failed';
        }
    }

    const NOW_MSG = { ok: 'sync.nowDone', offline: 'sync.nowOffline', setup: 'sync.nowSetup', failed: 'sync.nowFail' };

    window.syncNow = function (btn) {
        if (btn) btn.disabled = true;
        pullNow().then(function (result) {
            if (btn) btn.disabled = false;
            if (typeof showToast === 'function') showToast(t(NOW_MSG[result] || 'sync.nowFail'));
        });
    };

    /* ---------- app lifecycle ---------- */
    // coming back after being offline (or after the tab was asleep): read the cloud
    // first, merge it in, and only then send what this device changed
    window.addEventListener('online', function () { setMode('syncing'); pullNow(); });
    window.addEventListener('offline', function () { setMode('offline'); });
    document.addEventListener('visibilitychange', function () {
        if (document.hidden) { if (Object.keys(dirtySet).length) flush(); }
        else if (Object.keys(dirtySet).length) pullNow();
    });
    window.addEventListener('pagehide', function () { if (Object.keys(dirtySet).length) flush(); });

    setInterval(function () {
        if (pendingRemote.tasks && !timerRunning()) {
            const held = pendingRemote.tasks;
            pendingRemote.tasks = null;
            pullMain(held.data);
        }
    }, 5000);

    function start() {
        if (started) return;
        setTimeout(boot, 50);
    }
    window.addEventListener('beforeunload', function () {});
    if (window.AppAuth) { /* AppAuth calls start() once the account is signed in */ }
    else setTimeout(boot, 300);

    return {
        dirty: dirty,
        noteDelete: noteDelete,
        clearDelete: clearDelete,
        state: function () { return mode; },
        flush: flush,
        start: start,
        forcePush: function () { lsSet(FORCE_KEY, '1'); },
        replaceTasks: replaceTasks,
        queueTaskReplace: queueTaskReplace,
        knownTaskIds: knownTaskIds,
        pullNow: pullNow,
        version: function () { return APP_VERSION; }
    };
})();


/* ============================================================
   TRAVEL PAGE — «السفر»
   ------------------------------------------------------------
   Study hours fly you from Cairo to a destination you pick.
   Everything here is self-contained: its own palette, its own
   light/dark switch, its own storage key (studyTravel). It never
   touches tasks, stats, streak or Backup/Restore.
   ============================================================ */

/* Simplified country outlines: Natural Earth 1:110m, projected onto a
   1000 x 394 box. Key = ISO A3, value = [svg path, label x, label y]. */
const TRAVEL_GEO={"TZA":[[[33.9,-0.9],[39.2,-4.7],[39.5,-10.9],[34.6,-11.5],[29.6,-6.5],[30.4,-1.1],[33.9,-0.9]]],"SAH":[[[-8.7,27.7],[-8.7,25.9],[-12.0,25.9],[-12.9,21.3],[-17.1,21.0],[-14.8,21.5],[-11.4,26.9],[-8.7,27.7]]],"CAN":[[[-122.8,49],[-127.4,50.8],[-130.5,54.3],[-130.0,55.9],[-135.5,59.8],[-137.5,58.9],[-141.0,60.3],[-141.0,69.7],[-136.5,68.9],[-128.1,70.5],[-108.9,67.4],[-106.2,68.8],[-101.5,67.6],[-97.7,68.6],[-96.1,67.3],[-94.2,69.1],[-96.5,70.1],[-95.2,71.9],[-87.4,67.2],[-85.5,69.9],[-82.6,69.7],[-81.3,69.2],[-81.4,67.1],[-85.8,66.6],[-94.2,60.9],[-94.7,58.9],[-92.3,57.1],[-82.3,55.1],[-79.9,51.2],[-78.6,52.6],[-79.8,54.7],[-76.5,56.5],[-78.5,58.8],[-77.3,59.9],[-78.1,62.3],[-73.8,62.4],[-69.6,61.1],[-69.3,59.0],[-67.6,58.2],[-64.6,60.3],[-61.8,56.3],[-57.3,54.6],[-55.7,52.1],[-60.0,50.2],[-66.4,50.2],[-71.1,46.8],[-65.1,49.2],[-64.5,46.2],[-61.5,45.9],[-60.5,47.0],[-59.8,45.9],[-65.4,43.5],[-66.2,44.5],[-64.4,45.3],[-67.1,45.1],[-69.2,47.4],[-71.5,45.0],[-74.9,45.0],[-82.4,41.7],[-82.6,45.3],[-88.4,48.3],[-94.8,49.4],[-122.8,49]],[[-88.2,74.4],[-97.1,76.8],[-81.1,75.7],[-80.5,74.7],[-88.2,74.4]],[[-55.6,51.3],[-56.8,49.8],[-53.5,49.2],[-53.1,46.7],[-54.2,47.8],[-59.3,47.6],[-55.6,51.3]],[[-83.9,65.1],[-80.1,63.7],[-87.2,63.5],[-85.9,65.7],[-83.9,65.1]],[[-78.8,72.4],[-68.8,70.5],[-67.0,69.2],[-68.8,68.7],[-61.9,66.9],[-63.9,65.0],[-68.0,66.3],[-64.7,63.4],[-68.8,63.7],[-66.2,61.9],[-74.8,64.7],[-77.7,64.2],[-77.9,65.3],[-74.0,65.5],[-73.3,68.1],[-79.0,70.2],[-88.7,70.4],[-90.2,72.2],[-85.8,73.8],[-85.8,72.5],[-82.3,73.8],[-80.7,72.1],[-78.8,72.4]],[[-94.5,74.1],[-90.5,73.9],[-95.4,72.1],[-96.0,73.4],[-94.5,74.1]],[[-121.5,74.4],[-115.5,73.5],[-123.1,70.9],[-125.9,71.9],[-123.9,73.7],[-124.9,74.3],[-121.5,74.4]],[[-107.8,75.8],[-105.9,76.0],[-106.3,75.0],[-112.2,74.4],[-117.7,75.2],[-115.4,76.5],[-107.8,75.8]],[[-106.5,73.1],[-101.0,70.0],[-102.4,68.8],[-113.3,68.5],[-117.3,70.0],[-112.4,70.4],[-119.4,71.6],[-115.2,73.3],[-108.2,71.7],[-108.4,73.1],[-106.5,73.1]],[[-100.4,72.7],[-101.5,73.4],[-100.4,73.8],[-97.4,73.8],[-98.1,73.0],[-96.5,72.6],[-98.4,71.3],[-102.5,72.5],[-100.4,72.7]],[[-96.0,80.6],[-92.4,81.3],[-85.8,79.3],[-92.9,78.3],[-96.0,80.6]],[[-91.6,81.9],[-79.3,83.1],[-61.9,82.6],[-76.9,79.3],[-75.4,78.5],[-80.6,76.2],[-89.5,76.5],[-88.3,77.9],[-85.0,77.5],[-88.0,78.4],[-85.1,79.3],[-86.9,80.3],[-81.8,80.5],[-91.6,81.9]]],"USA":[[[-122.8,49],[-94.8,49.4],[-88.4,48.3],[-82.6,45.3],[-82.7,41.7],[-74.9,45.0],[-71.5,45.0],[-69.2,47.4],[-67.0,44.8],[-70.1,43.7],[-70.0,41.6],[-75.5,39.5],[-75.9,37.2],[-76.3,39.1],[-77.0,38.2],[-75.7,35.6],[-81.3,31.4],[-80.4,25.2],[-83.7,29.9],[-86.4,30.4],[-89.6,30.2],[-89.4,29.2],[-94.7,29.5],[-97.1,27.8],[-97.5,25.8],[-101.0,29.4],[-103.9,29.3],[-106.5,31.8],[-117.1,32.5],[-120.6,34.6],[-124.4,40.3],[-124.7,48.2],[-122.6,47.1],[-122.8,49]],[[-141.0,69.7],[-141.0,60.3],[-137.5,58.9],[-135.5,59.8],[-130.0,55.9],[-130.5,54.8],[-134.1,58.1],[-139.9,59.5],[-147.1,60.9],[-151.7,59.2],[-150.6,61.3],[-158.4,56.0],[-164.9,54.6],[-157.0,58.9],[-162.0,58.7],[-165.3,60.5],[-165.7,62.1],[-160.8,64.8],[-168.1,65.7],[-161.7,66.1],[-166.2,68.9],[-156.6,71.4],[-141.0,69.7]]],"KAZ":[[[87.4,49.2],[80.0,44.9],[80.3,42.3],[74.2,43.3],[68.6,40.7],[64.9,43.7],[62.0,43.5],[58.5,45.6],[55.9,45.0],[56.0,41.3],[52.5,41.8],[50.3,44.6],[53.0,45.3],[53.0,46.9],[49.1,46.4],[46.5,48.4],[47.5,50.5],[48.6,49.9],[50.8,51.7],[61.3,50.8],[60.0,52.0],[61.4,54.0],[69.1,55.4],[73.4,53.5],[76.9,54.5],[80.0,50.9],[83.4,51.1],[87.4,49.2]]],"UZB":[[[56.0,41.3],[55.9,45.0],[58.5,45.6],[62.0,43.5],[64.9,43.7],[68.3,40.7],[71.0,42.3],[70.4,41.5],[73.1,40.9],[67.7,39.6],[67.8,37.1],[58.6,42.8],[56.0,41.3]]],"PNG":[[[141.0,-2.6],[147.6,-6.1],[147.2,-7.4],[150.7,-10.6],[144.7,-7.6],[141.0,-9.1],[141.0,-2.6]]],"IDN":[[[141.0,-2.6],[141.0,-9.1],[137.6,-8.4],[138.7,-7.3],[137.9,-5.4],[133.0,-4.1],[132.0,-2.8],[133.7,-2.2],[130.5,-0.9],[134.0,-0.8],[135.5,-3.4],[137.4,-1.7],[141.0,-2.6]],[[117.9,4.1],[119.0,0.9],[117.8,0.8],[116.1,-4.0],[110.2,-2.9],[109.7,2.0],[110.5,0.8],[113.8,1.2],[115.9,4.3],[117.9,4.1]],[[122.9,0.9],[125.1,1.6],[124.4,0.4],[120.0,-0.5],[123.3,-0.6],[121.5,-1.9],[123.2,-5.3],[121.0,-2.6],[119.8,-5.7],[118.8,-2.8],[119.8,0.2],[122.9,0.9]],[[108.5,-6.4],[115.7,-8.4],[106.5,-7.4],[105.4,-6.9],[106.1,-5.9],[108.5,-6.4]],[[104.4,-1.1],[106.1,-3.1],[105.8,-5.9],[104.7,-5.9],[95.3,5.5],[97.5,5.2],[104.4,-1.1]]],"ARG":[[[-68.6,-52.6],[-65.0,-54.7],[-68.6,-54.9],[-68.6,-52.6]],[[-57.6,-30.2],[-58.5,-34.4],[-56.8,-36.9],[-59.2,-38.7],[-62.3,-38.8],[-62.7,-41.0],[-65.1,-41.1],[-63.5,-42.6],[-67.3,-45.6],[-65.6,-47.2],[-69.1,-50.7],[-68.1,-52.3],[-71.9,-52.0],[-73.4,-49.3],[-71.2,-44.8],[-72.1,-42.3],[-68.4,-24.5],[-66.3,-21.8],[-62.8,-22.0],[-57.8,-25.2],[-58.6,-27.1],[-55.7,-27.4],[-54.1,-25.5],[-53.6,-26.9],[-57.6,-30.2]]],"CHL":[[[-68.6,-52.6],[-68.6,-54.9],[-67.0,-54.9],[-68.1,-55.6],[-74.7,-52.8],[-71.1,-54.1],[-68.6,-52.6]],[[-69.6,-17.6],[-67.0,-23.0],[-70.5,-31.4],[-69.8,-34.2],[-72.1,-42.3],[-71.2,-44.8],[-73.4,-49.3],[-71.9,-52.0],[-68.6,-52.3],[-71.4,-53.9],[-74.9,-52.3],[-75.6,-48.7],[-74.1,-46.9],[-75.6,-46.6],[-72.7,-42.4],[-74.3,-43.2],[-73.6,-37.2],[-71.4,-32.4],[-69.6,-17.6]]],"COD":[[[29.3,-4.5],[30.7,-8.3],[28.7,-8.5],[28.4,-11.8],[29.7,-13.3],[22.2,-11.1],[21.7,-7.3],[17.5,-8.1],[16.3,-5.9],[12.2,-5.8],[16.0,-3.5],[19.5,5.0],[29.7,4.6],[31.2,2.2],[29.3,-4.5]]],"SOM":[[[41.6,-1.7],[41.0,2.8],[45.0,5.0],[48.9,9.5],[48.9,11.4],[51.1,12.0],[48.6,5.3],[41.6,-1.7]]],"KEN":[[[39.2,-4.7],[33.9,-0.9],[35.0,1.9],[34.0,4.2],[35.3,5.5],[38.1,3.6],[41.9,3.9],[41.6,-1.7],[39.2,-4.7]]],"SDN":[[[24.6,8.2],[21.9,12.6],[23.9,15.6],[25,22],[36.9,22],[38.4,18.0],[36.9,17.0],[34.0,8.7],[32.7,12.2],[31.4,9.8],[25.1,10.3],[24.6,8.2]]],"TCD":[[[23.8,19.6],[23.9,15.6],[21.9,12.6],[22.9,11.1],[15.3,7.4],[13.5,14.4],[15.9,20.4],[14.9,22.9],[23.8,19.6]]],"RUS":[[[49.1,46.4],[46.7,44.6],[48.6,41.8],[47.8,41.2],[40.0,43.4],[36.7,45.2],[40.1,49.6],[31.8,52.1],[31.3,53.1],[32.7,53.4],[30.9,55.6],[28.2,56.2],[27.4,58.7],[29.1,60.0],[28.1,60.5],[31.5,62.9],[30.0,63.6],[29.1,66.9],[30.0,67.7],[28.6,69.1],[32.1,69.9],[41.1,67.5],[38.4,66.0],[33.2,66.6],[37.0,63.8],[37.2,65.1],[39.6,64.5],[42.1,66.5],[43.9,66.1],[43.5,68.6],[46.2,68.2],[46.3,66.7],[53.7,68.9],[59.9,68.3],[60.5,69.8],[68.5,68.1],[66.7,71.0],[69.9,73.0],[72.8,72.2],[71.8,71.4],[73.7,68.4],[71.3,66.3],[72.4,66.2],[75.1,67.8],[73.1,71.4],[74.7,72.8],[76.4,71.2],[77.6,72.3],[81.5,71.8],[80.5,73.6],[104.4,77.7],[114.1,75.8],[109.4,74.2],[127.0,73.6],[131.3,70.8],[132.3,71.8],[139.9,71.5],[139.1,72.4],[140.5,72.8],[159.0,70.9],[160.9,69.4],[180,69.0],[180,65.0],[177.4,64.6],[179.2,62.3],[170.3,59.9],[163.5,59.9],[162.0,58.2],[163.2,57.6],[162.1,54.9],[156.8,51.0],[155.9,56.8],[164.5,62.6],[160.1,60.5],[159.3,61.8],[156.7,61.4],[154.2,59.8],[155.0,59.1],[142.2,59.0],[135.1,54.7],[141.3,53.1],[140.1,48.4],[134.9,43.4],[130.8,42.2],[131.0,45.0],[133.1,45.1],[135.0,48.5],[131.0,47.8],[127.7,49.8],[125.9,52.8],[123.6,53.5],[120.2,52.8],[120.7,52.0],[117.9,49.5],[108.5,49.3],[98.9,52.0],[97.3,49.7],[92.2,50.8],[87.4,49.2],[83.4,51.1],[80.0,50.9],[76.9,54.5],[73.4,53.5],[69.1,55.4],[61.4,54.0],[60.0,52.0],[61.3,50.8],[50.8,51.7],[48.6,49.9],[47.5,50.5],[46.5,48.4],[49.1,46.4]],[[93.8,81.0],[100.2,79.8],[95.0,79.0],[91.2,80.3],[93.8,81.0]],[[138.8,76.1],[145.1,75.6],[139.0,74.6],[137.0,75.3],[138.8,76.1]],[[53.5,73.7],[61.2,76.3],[68.9,76.5],[58.5,74.3],[55.4,72.4],[57.5,70.7],[51.6,71.5],[53.5,73.7]],[[142.9,53.7],[144.7,49.0],[143.2,49.3],[143.5,46.1],[142.1,46.0],[141.7,53.3],[142.9,53.7]],[[-174.9,67.2],[-169.9,66.0],[-173.0,64.3],[-178.7,66.1],[-180,65.0],[-180,69.0],[-174.9,67.2]]],"NOR":[[[15.1,79.7],[21.5,79.0],[15.9,76.8],[10.4,79.7],[15.1,79.7]],[[31.1,69.6],[18.0,68.6],[12.6,64.1],[11.0,58.9],[5.7,58.6],[5.0,62.0],[19.2,69.8],[28.2,71.2],[31.1,69.6]]],"GRL":[[[-46.8,82.6],[-27.1,83.5],[-20.8,82.7],[-31.4,82.0],[-12.2,81.3],[-20.0,80.2],[-17.7,80.1],[-19.7,78.8],[-18.5,77.0],[-21.7,76.6],[-19.8,76.1],[-20.7,75.2],[-19.4,74.3],[-23.6,73.3],[-22.3,72.2],[-24.8,72.3],[-21.8,70.7],[-25.5,71.4],[-26.4,70.2],[-22.3,70.1],[-39.8,65.5],[-42.8,62.7],[-43.4,60.1],[-44.8,60.0],[-51.6,63.6],[-54.0,67.2],[-50.9,69.9],[-54.7,69.6],[-54.4,70.8],[-51.4,70.6],[-55.8,71.7],[-54.7,72.6],[-58.6,75.5],[-68.5,76.1],[-71.4,77.0],[-66.8,77.4],[-73.3,78.0],[-65.7,79.4],[-68.0,80.1],[-62.7,81.8],[-44.5,81.7],[-46.8,82.6]]],"ZAF":[[[16.3,-28.6],[19.9,-28.5],[19.9,-24.8],[21.6,-26.7],[25.7,-25.5],[29.4,-22.1],[31.2,-22.3],[31.9,-24.4],[30.7,-26.7],[32.8,-26.7],[28.2,-32.8],[20.1,-34.8],[18.4,-34.1],[16.3,-28.6]]],"MEX":[[[-117.1,32.5],[-106.5,31.8],[-103.9,29.3],[-101.7,29.8],[-97.1,25.9],[-97.9,22.4],[-95.9,18.8],[-91.4,18.9],[-90.3,21.0],[-87.1,21.5],[-87.8,18.3],[-91.0,17.8],[-90.5,16.1],[-92.2,14.5],[-103.5,18.3],[-113.1,31.2],[-114.8,31.8],[-114.7,30.2],[-110.0,22.8],[-115.1,27.7],[-114.2,28.6],[-117.1,32.5]]],"URY":[[[-57.6,-30.2],[-53.8,-32.0],[-53.8,-34.4],[-58.4,-33.9],[-57.6,-30.2]]],"BRA":[[[-53.4,-33.8],[-53.8,-32.0],[-57.6,-30.2],[-53.6,-26.1],[-55.8,-22.4],[-57.9,-22.1],[-58.2,-16.3],[-60.2,-16.3],[-60.5,-13.8],[-65.4,-11.6],[-65.3,-9.8],[-70.5,-11.0],[-70.5,-9.5],[-72.2,-10.1],[-74.0,-7.5],[-72.9,-5.3],[-69.9,-4.3],[-69.8,1.7],[-65.5,0.8],[-63.4,2.2],[-64.8,4.1],[-60.7,5.2],[-59.0,1.3],[-52.9,2.1],[-51.3,4.2],[-50.4,-0.1],[-44.9,-1.6],[-44.6,-2.7],[-40.0,-2.9],[-35.6,-5.1],[-34.7,-7.3],[-38.7,-13.1],[-40.9,-21.9],[-47.6,-24.9],[-48.9,-28.7],[-53.4,-33.8]]],"BOL":[[[-69.5,-11.0],[-65.3,-9.8],[-65.4,-11.6],[-60.5,-13.8],[-60.2,-16.3],[-58.2,-16.3],[-57.9,-20.0],[-61.8,-19.6],[-62.7,-22.2],[-67.8,-22.9],[-69.6,-17.6],[-69.5,-11.0]]],"PER":[[[-69.9,-4.3],[-72.9,-5.3],[-74.0,-7.5],[-72.2,-10.1],[-70.5,-9.5],[-68.7,-12.6],[-70.4,-18.3],[-76.0,-14.6],[-81.4,-4.7],[-80.3,-3.4],[-80.4,-4.4],[-78.6,-4.5],[-75.1,-0.1],[-73.1,-2.3],[-70.0,-2.7],[-69.9,-4.3]]],"COL":[[[-66.9,1.3],[-69.8,1.7],[-69.9,-4.3],[-70.0,-2.7],[-77.4,0.4],[-79.0,1.7],[-77.1,3.8],[-77.5,8.5],[-71.4,12.4],[-73.3,9.2],[-72.0,7.0],[-67.3,6.1],[-66.9,1.3]]],"PAN":[[[-77.4,8.7],[-77.9,7.2],[-79.1,9.0],[-80.9,7.2],[-82.9,9.5],[-77.4,8.7]]],"NIC":[[[-83.7,10.9],[-87.7,12.9],[-83.1,15.0],[-83.7,10.9]]],"HND":[[[-83.1,15.0],[-87.3,13.0],[-89.4,14.4],[-87.9,15.9],[-83.1,15.0]]],"GTM":[[[-92.2,14.5],[-90.5,16.1],[-91.0,17.8],[-89.1,17.8],[-88.2,15.7],[-89.4,14.4],[-92.2,14.5]]],"VEN":[[[-60.7,5.2],[-64.8,4.1],[-63.4,2.2],[-66.3,0.7],[-67.8,2.8],[-67.3,6.1],[-72.0,7.0],[-72.9,10.5],[-71.3,11.8],[-71.3,9.1],[-69.9,12.2],[-68.2,10.6],[-61.9,10.7],[-59.8,8.4],[-60.7,5.2]]],"GUY":[[[-56.5,1.9],[-59.6,1.8],[-60.0,5.0],[-61.4,6.0],[-59.8,8.4],[-57.1,6.0],[-58.0,4.1],[-56.5,1.9]]],"SUR":[[[-54.5,2.3],[-56.5,1.9],[-57.6,3.3],[-57.1,6.0],[-54.0,5.8],[-54.5,2.3]]],"FRA":[[[-51.7,4.2],[-52.9,2.1],[-54.5,2.3],[-54.0,5.8],[-51.7,4.2]],[[6.2,49.5],[8.1,49.0],[6.0,46.7],[7.4,43.7],[1.8,42.3],[-1.9,43.4],[-1.2,46.0],[-4.6,48.7],[-1.6,48.6],[-1.9,49.8],[2.5,51.1],[6.2,49.5]]],"ECU":[[[-75.4,-0.2],[-78.6,-4.5],[-80.4,-4.4],[-80.1,0.8],[-75.4,-0.2]]],"CUB":[[[-82.3,23.2],[-74.2,20.3],[-77.8,19.9],[-81.8,22.6],[-85.0,21.9],[-82.3,23.2]]],"ZWE":[[[31.2,-22.3],[28.0,-21.5],[25.3,-17.7],[27.0,-17.9],[30.3,-15.5],[32.8,-16.7],[31.2,-22.3]]],"BWA":[[[29.4,-22.1],[25.7,-25.5],[21.6,-26.7],[19.9,-24.8],[20.9,-18.3],[25.3,-17.7],[29.4,-22.1]]],"NAM":[[[19.9,-24.8],[19.9,-28.5],[16.3,-28.6],[11.7,-17.3],[25.1,-17.6],[20.9,-18.3],[19.9,-24.8]]],"SEN":[[[-16.7,13.6],[-17.6,14.7],[-14.6,16.6],[-11.5,12.4],[-16.7,12.4],[-13.8,13.5],[-16.7,13.6]]],"MLI":[[[-11.5,12.4],[-11.7,15.4],[-5.5,15.5],[-6.5,25.0],[4.3,19.2],[3.6,15.6],[-4.0,13.5],[-5.4,10.4],[-8.0,10.2],[-9.1,12.3],[-11.5,12.4]]],"MRT":[[[-17.1,21.0],[-12.9,21.3],[-12.0,25.9],[-8.7,25.9],[-8.7,27.4],[-4.9,25.0],[-6.5,25.0],[-5.5,15.5],[-12.2,14.6],[-14.6,16.6],[-16.5,16.1],[-17.1,21.0]]],"BEN":[[[2.7,6.3],[0.8,10.5],[2.8,12.2],[3.8,10.7],[2.7,6.3]]],"NER":[[[14.9,22.9],[15.9,20.4],[13.5,14.4],[14.2,12.5],[13.1,13.6],[9.0,12.8],[5.4,13.9],[3.6,11.7],[1.0,12.9],[0.4,14.9],[3.6,15.6],[4.3,19.2],[12.0,23.5],[14.9,22.9]]],"NGA":[[[2.7,6.3],[4.4,13.7],[13.1,13.6],[14.6,12.1],[11.7,7.0],[9.2,6.4],[8.5,4.8],[5.9,4.3],[2.7,6.3]]],"CMR":[[[14.5,12.9],[15.5,10.0],[14.0,9.5],[15.4,7.7],[14.5,4.7],[15.9,1.7],[9.6,2.3],[8.8,5.5],[11.7,7.0],[14.5,12.9]]],"GHA":[[[0.0,11.0],[1.1,5.9],[-2.9,5.0],[-2.9,11.0],[0.0,11.0]]],"CIV":[[[-8.0,10.2],[-2.8,9.6],[-2.9,5.0],[-7.7,4.4],[-8.0,10.2]]],"GIN":[[[-13.7,12.6],[-9.1,12.3],[-8.3,7.7],[-10.5,8.3],[-11.1,10.0],[-13.2,8.9],[-15.1,11.0],[-13.7,12.6]]],"LBR":[[[-8.4,7.7],[-7.7,4.4],[-11.4,6.8],[-10.2,8.4],[-8.4,7.7]]],"SLE":[[[-13.2,8.9],[-11.1,10.0],[-10.2,8.4],[-11.4,6.8],[-13.2,8.9]]],"BFA":[[[-5.4,10.4],[-4.3,13.2],[-1.1,15.0],[2.2,12.6],[0.9,11.0],[-2.9,11.0],[-2.8,9.6],[-5.4,10.4]]],"CAF":[[[27.4,5.2],[22.4,4.0],[19.5,5.0],[16.0,2.3],[14.5,5.5],[15.3,7.4],[22.9,11.1],[27.4,5.2]]],"COG":[[[18.5,3.5],[16.0,-3.5],[11.9,-5.0],[11.5,-2.8],[14.4,-1.3],[13.1,2.3],[15.9,1.7],[17.1,3.7],[18.5,3.5]]],"GAB":[[[11.3,2.3],[14.3,1.2],[14.4,-1.3],[11.1,-4.0],[8.8,-1.1],[11.3,2.3]]],"ZMB":[[[30.7,-8.3],[33.2,-9.7],[33.2,-14.0],[30.2,-14.8],[27.0,-17.9],[23.2,-17.5],[21.9,-12.9],[24.0,-12.9],[23.9,-10.9],[29.7,-13.3],[28.4,-9.2],[30.7,-8.3]]],"MWI":[[[32.8,-9.2],[35.7,-14.6],[35.0,-16.8],[32.7,-13.7],[32.8,-9.2]]],"MOZ":[[[34.6,-11.5],[40.3,-10.3],[40.8,-14.7],[34.8,-19.8],[35.5,-24.1],[32.1,-26.7],[31.2,-22.3],[32.8,-16.7],[30.2,-14.8],[33.2,-14.0],[35.0,-16.8],[34.6,-11.5]]],"AGO":[[[12.3,-6.1],[16.3,-5.9],[17.5,-8.1],[21.7,-7.3],[22.2,-11.1],[24.0,-11.2],[24.0,-12.9],[21.9,-12.9],[23.2,-17.5],[11.7,-17.3],[13.7,-11.3],[12.3,-6.1]]],"MDG":[[[49.5,-12.5],[50.4,-15.7],[47.1,-24.9],[45.4,-25.6],[43.3,-22.8],[44.0,-17.4],[49.5,-12.5]]],"TUN":[[[9.5,30.3],[7.5,34.1],[9.5,37.3],[11.0,37.1],[10.1,34.3],[11.5,33.1],[9.5,30.3]]],"DZA":[[[-8.7,27.4],[-8.7,28.8],[-1.3,32.3],[-2.2,35.2],[-1.2,35.7],[8.4,36.9],[7.5,34.1],[9.8,29.4],[9.3,26.1],[12.0,23.5],[3.2,19.1],[-8.7,27.4]]],"JOR":[[[35.5,32.4],[38.8,33.4],[39.2,32.2],[37.0,31.5],[38.0,30.5],[36.1,29.2],[34.9,29.5],[35.5,32.4]]],"ARE":[[[51.6,24.2],[56.3,25.7],[55.0,22.5],[52.0,23.0],[51.6,24.2]]],"IRQ":[[[39.2,32.2],[38.8,33.4],[41.0,34.4],[41.3,36.4],[44.8,37.2],[46.1,35.7],[45.4,34.0],[48.6,29.9],[44.7,29.2],[39.2,32.2]]],"OMN":[[[55.2,22.7],[56.4,24.9],[59.8,22.3],[57.7,18.9],[53.1,16.7],[52.0,19.0],[55.0,20.0],[55.2,22.7]]],"KHM":[[[102.6,12.2],[103.0,14.2],[107.6,13.5],[106.2,11.0],[103.5,10.6],[102.6,12.2]]],"THA":[[[105.2,14.3],[103.0,14.2],[102.6,12.2],[100.1,13.4],[99.2,9.2],[102.1,6.2],[101.2,5.7],[98.2,8.4],[99.6,11.9],[97.4,18.4],[100.1,20.4],[101.1,17.5],[104.7,17.4],[105.2,14.3]]],"LAO":[[[107.4,14.2],[105.2,14.3],[104.0,18.2],[101.1,17.5],[100.1,20.4],[101.7,22.3],[104.4,20.8],[103.9,19.3],[107.3,15.9],[107.4,14.2]]],"MMR":[[[100.1,20.4],[97.4,18.4],[99.6,11.9],[98.6,9.9],[97.2,16.9],[94.2,16.0],[92.3,21.5],[95.1,26.6],[97.9,28.3],[98.7,25.9],[97.6,23.9],[101.2,21.8],[100.1,20.4]]],"VNM":[[[104.3,10.5],[107.5,12.3],[107.6,15.2],[102.2,22.5],[105.3,23.4],[108.1,21.6],[105.7,19.1],[108.9,15.3],[109.2,11.7],[105.2,8.6],[104.3,10.5]]],"PRK":[[[130.6,42.4],[127.5,39.8],[128.2,38.4],[124.7,38.1],[125.1,40.6],[130.6,42.4]]],"KOR":[[[126.2,37.7],[128.3,38.6],[129.1,35.1],[126.5,34.4],[126.2,37.7]]],"MNG":[[[87.8,49.3],[92.2,50.8],[97.3,49.7],[98.9,52.0],[108.5,49.3],[116.7,49.9],[115.7,47.7],[119.8,47.0],[111.9,45.1],[110.4,42.9],[105.0,41.6],[96.3,42.7],[95.3,44.2],[90.9,45.3],[91.0,46.9],[87.8,49.3]]],"IND":[[[97.3,28.3],[92.7,22.0],[91.2,23.5],[92.4,25.0],[88.6,26.4],[88.9,21.7],[87.0,21.5],[80.3,15.9],[79.9,10.4],[77.5,8.0],[73.5,16.0],[72.6,21.4],[70.5,20.9],[68.2,23.7],[71.0,24.4],[69.5,26.9],[75.3,32.3],[73.7,34.3],[77.8,35.5],[78.7,31.5],[81.1,30.2],[80.1,28.8],[83.3,27.4],[88.1,26.4],[88.7,28.1],[89.7,26.7],[92.0,26.8],[91.7,27.8],[96.1,29.5],[97.3,28.3]]],"BGD":[[[92.7,22.0],[92.4,20.7],[91.4,22.8],[89.0,22.1],[88.6,26.4],[92.4,25.0],[91.2,23.5],[92.7,22.0]]],"NPL":[[[88.1,27.9],[87.2,26.4],[80.1,28.8],[81.5,30.4],[88.1,27.9]]],"PAK":[[[77.8,35.5],[73.7,34.3],[75.3,32.3],[69.5,26.9],[71.0,24.4],[61.5,25.1],[63.3,26.8],[60.9,29.8],[66.3,29.9],[69.3,31.9],[71.8,36.5],[75.2,37.1],[77.8,35.5]]],"AFG":[[[66.5,37.4],[70.8,38.5],[71.8,36.7],[75.2,37.1],[71.3,36.1],[69.3,31.9],[66.3,29.9],[60.9,29.8],[61.2,35.7],[66.5,37.4]]],"TJK":[[[67.8,37.1],[67.7,39.6],[70.7,41.0],[69.5,39.5],[73.7,39.4],[75.0,37.4],[71.8,36.7],[70.8,38.5],[67.8,37.1]]],"KGZ":[[[71.0,42.3],[74.2,43.3],[80.3,42.3],[71.8,39.3],[69.5,39.5],[73.1,40.9],[70.4,41.5],[71.0,42.3]]],"TKM":[[[52.5,41.8],[57.1,41.3],[58.6,42.8],[66.5,37.4],[62.2,35.3],[57.3,38.0],[53.9,37.2],[52.7,40.0],[54.7,41.0],[52.5,41.8]]],"IRN":[[[48.6,29.9],[45.4,34.0],[46.1,35.7],[44.1,39.4],[48.1,39.6],[49.2,37.6],[52.3,36.7],[57.3,38.0],[61.1,36.5],[60.9,29.8],[63.3,26.8],[61.5,25.1],[57.4,25.7],[57.0,27.0],[53.5,26.8],[50.1,30.1],[48.6,29.9]]],"SYR":[[[35.7,32.7],[36.7,36.8],[42.3,37.2],[41.0,34.4],[35.7,32.7]]],"SWE":[[[11.0,58.9],[12.6,61.3],[11.9,63.1],[16.8,68.0],[20.6,69.1],[23.5,67.9],[23.9,66.0],[17.8,62.7],[17.1,61.3],[18.8,60.1],[15.9,56.1],[12.9,55.4],[11.0,58.9]]],"BLR":[[[28.2,56.2],[30.9,55.6],[32.7,53.4],[31.3,53.1],[31.8,52.1],[23.5,51.6],[23.5,53.9],[28.2,56.2]]],"UKR":[[[31.8,52.1],[40.1,49.6],[39.7,47.9],[35.0,45.7],[31.7,46.7],[28.7,45.3],[30.0,46.4],[28.7,48.1],[22.1,48.4],[23.5,51.6],[31.8,52.1]]],"POL":[[[23.5,53.9],[24.0,50.7],[22.8,49.0],[16.2,50.4],[14.1,53.0],[17.6,54.9],[23.5,53.9]]],"AUT":[[[17.0,48.1],[14.6,46.4],[9.5,47.1],[12.9,47.5],[13.6,48.9],[17.0,48.1]]],"HUN":[[[22.1,48.4],[21.0,46.3],[16.2,46.9],[17.0,48.1],[22.1,48.4]]],"ROU":[[[28.2,45.5],[29.6,45.3],[28.6,43.7],[22.9,43.8],[20.2,46.1],[23.1,48.1],[26.6,48.2],[28.2,45.5]]],"LTU":[[[26.5,55.6],[23.5,53.9],[21.1,56.0],[26.5,55.6]]],"LVA":[[[27.3,57.5],[28.2,56.2],[26.5,55.6],[21.1,56.0],[22.5,57.8],[27.3,57.5]]],"EST":[[[28.0,59.5],[27.3,57.5],[23.3,59.2],[28.0,59.5]]],"DEU":[[[14.1,53.8],[15.0,51.1],[12.2,50.3],[13.6,48.9],[12.9,47.5],[7.5,47.6],[8.1,49.0],[6.0,50.1],[7.1,53.7],[9.9,55.0],[14.1,53.8]]],"BGR":[[[22.7,44.2],[28.6,43.7],[28.0,42.0],[23.0,41.3],[22.7,44.2]]],"GRC":[[[23.0,41.3],[26.6,41.6],[22.6,40.3],[24.0,37.7],[22.5,36.4],[20.2,39.6],[23.0,41.3]]],"TUR":[[[44.8,37.2],[29.7,36.1],[27.6,36.7],[26.2,39.5],[33.5,42.0],[42.6,41.6],[44.8,39.7],[44.8,37.2]]],"HRV":[[[16.6,46.5],[19.4,45.2],[15.8,44.8],[18.5,42.5],[13.7,45.1],[16.6,46.5]]],"CHE":[[[9.6,47.5],[9.9,46.3],[6.0,46.3],[6.7,47.5],[9.6,47.5]]],"NLD":[[[6.9,53.5],[6.2,50.8],[3.3,51.3],[6.9,53.5]]],"PRT":[[[-9.0,41.9],[-6.4,41.4],[-7.9,36.8],[-9.5,38.7],[-9.0,41.9]]],"ESP":[[[-7.5,37.1],[-6.4,41.4],[-9.4,43.0],[3.0,42.5],[-2.1,36.7],[-5.4,35.9],[-7.5,37.1]]],"IRL":[[[-6.2,53.9],[-6.8,52.3],[-10.0,51.8],[-9.7,53.9],[-7.6,55.1],[-6.2,53.9]]],"NZL":[[[176.9,-40.1],[174.7,-41.3],[174.7,-37.4],[172.6,-34.5],[176.0,-37.6],[178.5,-37.7],[176.9,-40.1]],[[169.7,-43.6],[172.8,-40.5],[174.2,-41.3],[169.3,-46.6],[166.5,-45.9],[169.7,-43.6]]],"AUS":[[[147.7,-40.8],[147.9,-43.2],[146.0,-43.5],[144.7,-40.7],[147.7,-40.8]],[[126.1,-32.2],[118.0,-35.1],[115.0,-34.2],[115.8,-32.2],[113.3,-26.1],[114.2,-26.3],[113.7,-22.5],[120.9,-19.7],[125.7,-14.2],[129.6,-15.0],[132.4,-11.1],[136.5,-11.9],[135.5,-15.0],[140.2,-17.7],[142.5,-10.7],[146.4,-19.0],[150.7,-22.4],[153.6,-28.1],[150.0,-37.4],[146.3,-39.0],[140.6,-38.0],[138.2,-34.4],[136.8,-35.3],[137.8,-32.9],[136.0,-34.9],[131.3,-31.5],[126.1,-32.2]]],"CHN":[[[80.3,42.3],[80.0,44.9],[87.8,49.3],[91.0,46.9],[90.9,45.3],[95.3,44.2],[96.3,42.7],[105.0,41.6],[109.2,42.5],[111.8,43.7],[111.9,45.1],[119.7,46.7],[115.5,48.1],[122.2,53.4],[125.9,52.8],[127.7,49.8],[131.0,47.8],[135.0,48.5],[133.1,45.1],[131.0,45.0],[130.6,42.4],[121.1,38.9],[121.6,40.9],[117.5,38.7],[119.7,37.2],[122.4,37.5],[119.2,34.9],[121.9,31.7],[121.7,28.2],[118.7,24.5],[110.4,20.3],[105.3,23.4],[101.7,22.3],[101.8,21.2],[99.2,22.1],[97.6,23.9],[98.7,27.5],[96.1,29.5],[88.8,27.3],[78.7,31.5],[78.9,34.3],[73.7,39.4],[80.3,42.3]]],"ITA":[[[10.4,46.9],[13.8,46.5],[12.6,44.1],[18.3,39.8],[16.9,40.4],[15.7,37.9],[15.4,40.0],[10.2,43.9],[7.4,43.7],[6.8,46.0],[10.4,46.9]]],"DNK":[[[9.9,55.0],[8.5,55.0],[8.1,56.5],[10.6,57.7],[9.9,55.0]]],"GBR":[[[-3.1,53.4],[-6.1,56.8],[-5.0,58.6],[-3.0,58.6],[-4.1,57.6],[-2.0,57.7],[-3.1,56.0],[1.7,52.7],[0.6,50.8],[-5.2,50.0],[-3.4,51.4],[-5.3,52.0],[-4.6,53.5],[-3.1,53.4]]],"ISL":[[[-14.5,66.5],[-13.6,65.1],[-18.7,63.5],[-22.8,64.0],[-21.8,64.4],[-24.0,64.9],[-22.2,65.4],[-24.3,65.6],[-14.5,66.5]]],"AZE":[[[46.4,41.9],[50.4,40.3],[48.9,38.3],[45.6,39.9],[45.0,41.2],[46.4,41.9]]],"GEO":[[[40.0,43.4],[46.6,41.2],[41.6,41.5],[40.0,43.4]]],"PHL":[[[126.4,8.4],[125.4,5.6],[123.6,7.8],[121.9,7.2],[125.4,9.8],[126.4,8.4]],[[122.3,18.2],[121.7,14.3],[124.0,13.8],[124.1,12.5],[119.9,15.4],[120.7,18.5],[122.3,18.2]]],"MYS":[[[100.1,6.5],[103.0,5.5],[104.2,1.3],[101.4,2.8],[100.1,6.5]],[[117.9,4.1],[115.9,4.3],[114.6,1.4],[109.8,1.3],[115.3,4.3],[116.7,6.9],[119.2,5.4],[117.9,4.1]]],"FIN":[[[28.6,69.1],[31.1,62.4],[28.1,60.5],[21.3,60.7],[21.5,63.2],[25.4,65.1],[23.5,67.9],[20.6,69.1],[24.7,68.6],[27.7,70.2],[28.6,69.1]]],"CZE":[[[15.0,51.1],[18.9,49.5],[14.3,48.6],[12.2,50.3],[15.0,51.1]]],"ERI":[[[36.4,14.4],[38.4,18.0],[43.1,12.7],[40.0,14.5],[36.4,14.4]]],"JPN":[[[141.9,39.2],[140.3,35.1],[135.8,33.5],[135.1,34.6],[131.0,33.9],[132.0,33.1],[130.2,31.4],[129.4,33.3],[139.4,38.2],[140.3,41.2],[141.4,41.4],[141.9,39.2]],[[144.6,44.0],[145.5,43.3],[143.2,42.0],[140.0,41.6],[142.0,45.6],[144.6,44.0]]],"PRY":[[[-58.2,-20.2],[-57.9,-22.1],[-54.3,-24.0],[-55.7,-27.4],[-58.6,-27.1],[-57.8,-25.2],[-62.7,-22.2],[-61.8,-19.6],[-58.2,-20.2]]],"YEM":[[[52.0,19.0],[53.1,16.7],[52.2,15.6],[43.5,12.6],[43.4,17.6],[47.0,16.9],[52.0,19.0]]],"SAU":[[[35.0,29.4],[39.2,32.2],[47.5,29.0],[52.0,23.0],[55.2,22.7],[55.0,20.0],[47.0,16.9],[43.4,17.6],[42.8,16.3],[34.6,28.1],[35.0,29.4]]],"MAR":[[[-2.2,35.2],[-1.3,32.3],[-8.7,28.8],[-8.8,27.1],[-11.4,26.9],[-14.8,21.5],[-17.0,21.4],[-14.4,26.3],[-9.6,29.9],[-8.7,33.2],[-5.9,35.8],[-2.2,35.2]]],"EGY":[[[36.9,22],[25,22],[25.2,31.6],[34.3,31.2],[34.2,27.8],[32.3,29.8],[36.9,22]]],"LBY":[[[25,22],[23.8,19.6],[15.9,23.4],[14.1,22.5],[10.3,24.4],[10.0,31.4],[11.5,33.1],[19.1,30.3],[20.9,32.7],[24.9,31.9],[25,22]]],"ETH":[[[47.8,8.0],[45.0,5.0],[39.6,3.4],[36.2,4.4],[33.0,7.8],[36.4,14.4],[37.9,15.0],[41.6,13.5],[41.8,11.1],[43.7,9.2],[47.8,8.0]]],"SOL":[[[48.9,11.4],[47.8,8.0],[42.6,10.6],[48.9,11.4]]],"UGA":[[[33.9,-0.9],[29.6,-1.3],[31.2,3.8],[34.5,3.6],[33.9,-0.9]]],"BIH":[[[18.6,42.6],[16.0,45.2],[19.4,44.9],[18.6,42.6]]],"SRB":[[[18.8,45.9],[22.7,44.6],[22.5,42.5],[19.2,43.5],[18.8,45.9]]],"SDS":[[[30.8,3.5],[28.0,4.4],[23.9,8.6],[25.8,10.4],[31.4,9.8],[33.2,12.2],[34.0,8.7],[33.0,7.8],[35.3,5.5],[30.8,3.5]]],"LBN":[[[37.7,33.9],[37.2,35.2],[35.9,35.7],[34.6,35.2],[34.1,33.9],[34.6,32.6],[35.9,32.1],[37.2,32.6],[37.7,33.9]]],"CYP":[[[35.0,35.1],[34.5,36.4],[33.2,36.9],[31.9,36.4],[31.4,35.1],[31.9,33.8],[33.2,33.3],[34.5,33.8],[35.0,35.1]]],"KWT":[[[49.7,29.3],[49.2,30.6],[47.9,31.1],[46.6,30.6],[46.1,29.3],[46.6,28.0],[47.9,27.5],[49.2,28.0],[49.7,29.3]]],"BHR":[[[52.3,26.1],[51.8,27.3],[50.5,27.9],[49.3,27.3],[48.8,26.1],[49.3,24.8],[50.5,24.2],[51.8,24.8],[52.3,26.1]]],"QAT":[[[53.0,25.3],[52.5,26.6],[51.2,27.1],[49.9,26.6],[49.4,25.3],[49.9,24.0],[51.2,23.5],[52.5,24.0],[53.0,25.3]]],"SGP":[[[105.6,1.4],[105.1,2.6],[103.8,3.2],[102.5,2.6],[102.0,1.4],[102.5,0.1],[103.8,-0.4],[105.1,0.1],[105.6,1.4]]]};

/* Flight time from Cairo (CAI) to each destination, in hours — real scheduled
   times, rounded to the nearest quarter hour. r = region (drives the colour). */
const TRAVEL_DESTS = [
    { c: 'JOR', en: 'Jordan', ar: 'الأردن', h: 1.5, r: 'as', lon: 36.5, lat: 31.2 },
    { c: 'LBN', en: 'Lebanon', ar: 'لبنان', h: 1.5, r: 'as', lon: 35.9, lat: 33.9 },
    { c: 'CYP', en: 'Cyprus', ar: 'قبرص', h: 1.25, r: 'eu', lon: 33.2, lat: 35.1 },
    { c: 'SAU', en: 'Saudi Arabia', ar: 'السعودية', h: 2, r: 'as', lon: 45.0, lat: 23.9 },
    { c: 'SDN', en: 'Sudan', ar: 'السودان', h: 2, r: 'af', lon: 30.2, lat: 15.6 },
    { c: 'IRQ', en: 'Iraq', ar: 'العراق', h: 2, r: 'as', lon: 43.7, lat: 33.2 },
    { c: 'KWT', en: 'Kuwait', ar: 'الكويت', h: 2.5, r: 'as', lon: 47.9, lat: 29.3 },
    { c: 'TUN', en: 'Tunisia', ar: 'تونس', h: 2.5, r: 'af', lon: 9.5, lat: 34.0 },
    { c: 'TUR', en: 'Turkey', ar: 'تركيا', h: 2.5, r: 'eu', lon: 35.2, lat: 39.0 },
    { c: 'GRC', en: 'Greece', ar: 'اليونان', h: 2.5, r: 'eu', lon: 22.0, lat: 39.0 },
    { c: 'BHR', en: 'Bahrain', ar: 'البحرين', h: 2.75, r: 'as', lon: 50.55, lat: 26.05 },
    { c: 'QAT', en: 'Qatar', ar: 'قطر', h: 3, r: 'as', lon: 51.2, lat: 25.3 },
    { c: 'IRN', en: 'Iran', ar: 'إيران', h: 3, r: 'as', lon: 53.7, lat: 32.4 },
    { c: 'DZA', en: 'Algeria', ar: 'الجزائر', h: 3.5, r: 'af', lon: 2.6, lat: 28.0 },
    { c: 'ARE', en: 'United Arab Emirates', ar: 'الإمارات', h: 3.5, r: 'as', lon: 54.3, lat: 23.9 },
    { c: 'ITA', en: 'Italy', ar: 'إيطاليا', h: 3.5, r: 'eu', lon: 12.5, lat: 42.8 },
    { c: 'ETH', en: 'Ethiopia', ar: 'إثيوبيا', h: 3.5, r: 'af', lon: 39.6, lat: 8.6 },
    { c: 'UKR', en: 'Ukraine', ar: 'أوكرانيا', h: 3.5, r: 'eu', lon: 31.0, lat: 49.0 },
    { c: 'AUT', en: 'Austria', ar: 'النمسا', h: 4, r: 'eu', lon: 14.6, lat: 47.6 },
    { c: 'RUS', en: 'Russia', ar: 'روسيا', h: 4, r: 'eu', lon: 40.0, lat: 57.0 },
    { c: 'KEN', en: 'Kenya', ar: 'كينيا', h: 4.25, r: 'af', lon: 37.9, lat: 0.2 },
    { c: 'CHE', en: 'Switzerland', ar: 'سويسرا', h: 4.25, r: 'eu', lon: 8.2, lat: 46.8 },
    { c: 'FRA', en: 'France', ar: 'فرنسا', h: 4.5, r: 'eu', lon: 2.3, lat: 46.6 },
    { c: 'DEU', en: 'Germany', ar: 'ألمانيا', h: 4.5, r: 'eu', lon: 10.4, lat: 51.1 },
    { c: 'PAK', en: 'Pakistan', ar: 'باكستان', h: 4.5, r: 'as', lon: 69.3, lat: 30.0 },
    { c: 'ESP', en: 'Spain', ar: 'إسبانيا', h: 4.75, r: 'eu', lon: -3.7, lat: 40.4 },
    { c: 'NLD', en: 'Netherlands', ar: 'هولندا', h: 4.75, r: 'eu', lon: 5.3, lat: 52.1 },
    { c: 'GBR', en: 'United Kingdom', ar: 'بريطانيا', h: 5, r: 'eu', lon: -1.5, lat: 52.9 },
    { c: 'SWE', en: 'Sweden', ar: 'السويد', h: 5, r: 'eu', lon: 15.0, lat: 62.0 },
    { c: 'MAR', en: 'Morocco', ar: 'المغرب', h: 5, r: 'af', lon: -6.0, lat: 32.0 },
    { c: 'PRT', en: 'Portugal', ar: 'البرتغال', h: 5.25, r: 'eu', lon: -8.2, lat: 39.5 },
    { c: 'NOR', en: 'Norway', ar: 'النرويج', h: 5.25, r: 'eu', lon: 9.0, lat: 61.0 },
    { c: 'NGA', en: 'Nigeria', ar: 'نيجيريا', h: 5.5, r: 'af', lon: 8.0, lat: 9.0 },
    { c: 'KAZ', en: 'Kazakhstan', ar: 'كازاخستان', h: 5.5, r: 'as', lon: 68.0, lat: 48.0 },
    { c: 'IND', en: 'India', ar: 'الهند', h: 5.75, r: 'as', lon: 79.0, lat: 22.0 },
    { c: 'ZAF', en: 'South Africa', ar: 'جنوب أفريقيا', h: 8, r: 'af', lon: 24.0, lat: -29.0 },
    { c: 'THA', en: 'Thailand', ar: 'تايلاند', h: 8.5, r: 'as', lon: 101.0, lat: 15.0 },
    { c: 'CHN', en: 'China', ar: 'الصين', h: 9.5, r: 'as', lon: 104.2, lat: 35.9 },
    { c: 'MYS', en: 'Malaysia', ar: 'ماليزيا', h: 9.5, r: 'as', lon: 102.0, lat: 4.2 },
    { c: 'VNM', en: 'Vietnam', ar: 'فيتنام', h: 9.5, r: 'as', lon: 106.3, lat: 16.0 },
    { c: 'SGP', en: 'Singapore', ar: 'سنغافورة', h: 9.75, r: 'as', lon: 103.82, lat: 1.35 },
    { c: 'KOR', en: 'South Korea', ar: 'كوريا الجنوبية', h: 10.5, r: 'as', lon: 127.8, lat: 36.5 },
    { c: 'IDN', en: 'Indonesia', ar: 'إندونيسيا', h: 10.5, r: 'as', lon: 113.0, lat: -2.5 },
    { c: 'USA', en: 'United States', ar: 'أمريكا', h: 11.5, r: 'am', lon: -98.0, lat: 39.0 },
    { c: 'JPN', en: 'Japan', ar: 'اليابان', h: 12, r: 'as', lon: 138.0, lat: 36.2 },
    { c: 'CAN', en: 'Canada', ar: 'كندا', h: 12, r: 'am', lon: -106.0, lat: 56.0 },
    { c: 'BRA', en: 'Brazil', ar: 'البرازيل', h: 13.5, r: 'am', lon: -51.0, lat: -10.0 },
    { c: 'MEX', en: 'Mexico', ar: 'المكسيك', h: 15, r: 'am', lon: -102.0, lat: 23.0 },
    { c: 'AUS', en: 'Australia', ar: 'أستراليا', h: 16, r: 'oc', lon: 134.0, lat: -25.0 },
    { c: 'NZL', en: 'New Zealand', ar: 'نيوزيلندا', h: 18, r: 'oc', lon: 172.0, lat: -41.0 }
];

const TRAVEL_KEY = 'studyTravel';

/* ---- the one number to change: study hours needed per one flight hour ---- */
const TRAVEL_STUDY_PER_FLIGHT_HOUR = 1;

/* Cairo, the starting point */
const TRAVEL_ORIGIN_LON = 31.24, TRAVEL_ORIGIN_LAT = 30.04;

const TRAVEL_BY_CODE = {};
TRAVEL_DESTS.forEach(function (d) { TRAVEL_BY_CODE[d.c] = d; });

let travelState = (function () {
    try {
        const raw = localStorage.getItem(TRAVEL_KEY);
        const o = raw ? JSON.parse(raw) : {};
        return {
            dest: o && o.dest && TRAVEL_BY_CODE[o.dest] ? o.dest : null,
            startSec: Number(o && o.startSec) || 0,
            mode: o && o.mode === 'light' ? 'light' : 'dark'
        };
    } catch (e) {
        return { dest: null, startSec: 0, mode: 'dark' };
    }
})();

function travelSave() {
    try { localStorage.setItem(TRAVEL_KEY, JSON.stringify(travelState)); } catch (e) {}
}

function travelName(d) { return currentLang === 'ar' ? d.ar : d.en; }

function travelHoursTxt(h) {
    const n = Math.round(h * 100) / 100;
    return L(String(n)) + t('unit.h');
}

function travelTotalSec() {
    return Math.max(0, Number(studyStats && studyStats.totalSec) || 0);
}

function travelProgress() {
    const d = TRAVEL_BY_CODE[travelState.dest];
    if (!d) return null;
    const need = d.h / TRAVEL_STUDY_PER_FLIGHT_HOUR;
    const got = Math.max(0, (travelTotalSec() - travelState.startSec) / 3600);
    const pct = need > 0 ? Math.min(100, (got / need) * 100) : 100;
    return { d: d, need: need, got: got, pct: pct, arrived: pct >= 99.9 };
}

function travelRatioText() {
    return t('travel.ratio', { a: L(String(TRAVEL_STUDY_PER_FLIGHT_HOUR)), b: L('1') });
}

/* ---------------- globe ---------------- */
const TV_G = { rot: 0, tilt: 0, R: 140, cx: 150, cy: 150, drag: null, raf: 0, ready: false, tween: null };
const TV_REGION_COLOR = { af: '#FDCB6E', eu: '#9FB4D4', as: '#55E6C1', am: '#E29595', oc: '#B5A1D9' };
const TV_COLORS = {
    dark: { o1: '#2B4570', o2: '#16233E', o3: '#080E1C', land: '#31486F', other: '#22314E', edge: 'rgba(143,227,255,0.45)', grid: 'rgba(143,227,255,0.10)', limb: 'rgba(143,227,255,0.40)', route: 'rgba(143,227,255,0.95)', plane: '#FFFFFF' },
    light: { o1: '#E8F2FD', o2: '#CFE0F5', o3: '#B3CAE8', land: '#FFFFFF', other: '#F2EEFA', edge: 'rgba(159,180,212,0.85)', grid: 'rgba(159,180,212,0.28)', limb: 'rgba(159,180,212,0.55)', route: 'rgba(124,106,168,0.85)', plane: '#5D4E8C' }
};

/* major airports: the little lights that switch on around the globe */
const TV_AIRPORTS = [
    { c: 'CAI', lat: 30.112, lon: 31.397 }, { c: 'CMN', lat: 33.367, lon: -7.59 }, { c: 'ALG', lat: 36.694, lon: 3.215 },
    { c: 'LOS', lat: 6.577, lon: 3.321 }, { c: 'ADD', lat: 8.978, lon: 38.799 }, { c: 'NBO', lat: -1.319, lon: 36.928 },
    { c: 'JNB', lat: -26.14, lon: 28.247 }, { c: 'CPT', lat: -33.974, lon: 18.604 }, { c: 'DXB', lat: 25.25, lon: 55.371 },
    { c: 'DOH', lat: 25.273, lon: 51.608 }, { c: 'IST', lat: 41.275, lon: 28.732 }, { c: 'TLV', lat: 32.011, lon: 34.887 },
    { c: 'LHR', lat: 51.471, lon: -0.46 }, { c: 'CDG', lat: 49.009, lon: 2.554 }, { c: 'FRA', lat: 50.027, lon: 8.558 },
    { c: 'AMS', lat: 52.309, lon: 4.764 }, { c: 'MAD', lat: 40.493, lon: -3.572 }, { c: 'FCO', lat: 41.805, lon: 12.252 },
    { c: 'ATH', lat: 37.936, lon: 23.945 }, { c: 'SVO', lat: 55.977, lon: 37.387 }, { c: 'DEL', lat: 28.556, lon: 77.095 },
    { c: 'BOM', lat: 19.089, lon: 72.868 }, { c: 'PEK', lat: 40.077, lon: 116.597 }, { c: 'PVG', lat: 31.143, lon: 121.805 },
    { c: 'HKG', lat: 22.312, lon: 113.915 }, { c: 'TPE', lat: 25.078, lon: 121.233 }, { c: 'ICN', lat: 37.469, lon: 126.451 },
    { c: 'HND', lat: 35.55, lon: 139.787 }, { c: 'SIN', lat: 1.35, lon: 103.994 }, { c: 'BKK', lat: 13.681, lon: 100.747 },
    { c: 'KUL', lat: 2.746, lon: 101.71 }, { c: 'CGK', lat: -6.126, lon: 106.656 }, { c: 'MNL', lat: 14.509, lon: 121.02 },
    { c: 'JFK', lat: 40.639, lon: -73.779 }, { c: 'ORD', lat: 41.979, lon: -87.905 }, { c: 'LAX', lat: 33.943, lon: -118.408 },
    { c: 'MIA', lat: 25.796, lon: -80.29 }, { c: 'YYZ', lat: 43.676, lon: -79.629 }, { c: 'MEX', lat: 19.436, lon: -99.07 },
    { c: 'BOG', lat: 4.702, lon: -74.147 }, { c: 'LIM', lat: -12.022, lon: -77.114 }, { c: 'GRU', lat: -23.431, lon: -46.47 },
    { c: 'EZE', lat: -34.822, lon: -58.536 }, { c: 'SYD', lat: -33.946, lon: 151.177 }, { c: 'PER', lat: -31.94, lon: 115.967 },
    { c: 'MEL', lat: -37.671, lon: 144.838 }, { c: 'AKL', lat: -37.012, lon: 174.786 }
];
const TV_AIR = { head: 0, timer: 0, step: 115, life: 5 };

function tvDeg(d) { return d * Math.PI / 180; }

function tvVec(lonDeg, latDeg) {
    const lo = tvDeg(lonDeg), la = tvDeg(latDeg);
    return [Math.cos(la) * Math.cos(lo), Math.sin(la), Math.cos(la) * Math.sin(lo)];
}

/* rotate the world under the camera: yaw first, then tilt */
function tvRot(v) {
    const cy = Math.cos(TV_G.rot), sy = Math.sin(TV_G.rot);
    const x1 = v[0] * cy + v[2] * sy;
    const z1 = -v[0] * sy + v[2] * cy;
    const ct = Math.cos(TV_G.tilt), st = Math.sin(TV_G.tilt);
    return [x1, v[1] * ct - z1 * st, v[1] * st + z1 * ct];
}

function tvScreen(v) {
    return { x: TV_G.cx - v[0] * TV_G.R, y: TV_G.cy - v[1] * TV_G.R, z: v[2] };
}

function tvPoint(lon, lat) { return tvScreen(tvRot(tvVec(lon, lat))); }

function tvSlerp(a, b, t) {
    let dot = a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
    dot = Math.max(-1, Math.min(1, dot));
    const th = Math.acos(dot);
    if (th < 1e-6) return a.slice();
    const s = Math.sin(th);
    const k1 = Math.sin((1 - t) * th) / s, k2 = Math.sin(t * th) / s;
    return [a[0] * k1 + b[0] * k2, a[1] * k1 + b[1] * k2, a[2] * k1 + b[2] * k2];
}

function tvPalette() { return travelState.mode === 'light' ? TV_COLORS.light : TV_COLORS.dark; }

function tvResize() {
    const cv = document.getElementById('tv-globe');
    if (!cv) return;
    const wrap = cv.parentElement;
    const maxByScreen = Math.max(180, (window.innerWidth || 390) - 64);
    const size = Math.max(180, Math.min(wrap ? wrap.clientWidth : 320, maxByScreen, 420));
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    cv.style.width = size + 'px';
    cv.style.height = size + 'px';
    cv.width = Math.round(size * dpr);
    cv.height = Math.round(size * dpr);
    const ctx = cv.getContext('2d');
    if (ctx) ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    TV_G.R = size * 0.44;
    TV_G.cx = size / 2;
    TV_G.cy = size / 2;
    TV_G.size = size;
}

function tvPlanePath(ctx, x, y, ang, sc, color) {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(ang);
    ctx.scale(sc, sc);
    ctx.beginPath();
    ctx.moveTo(13, 0);
    ctx.lineTo(2.5, -2.4);
    ctx.lineTo(-4, -9.5);
    ctx.lineTo(-7, -9.5);
    ctx.lineTo(-3.2, -2.4);
    ctx.lineTo(-9.5, -2.4);
    ctx.lineTo(-11.5, -5.4);
    ctx.lineTo(-13, -5.4);
    ctx.lineTo(-11, 0);
    ctx.lineTo(-13, 5.4);
    ctx.lineTo(-11.5, 5.4);
    ctx.lineTo(-9.5, 2.4);
    ctx.lineTo(-3.2, 2.4);
    ctx.lineTo(-7, 9.5);
    ctx.lineTo(-4, 9.5);
    ctx.lineTo(2.5, 2.4);
    ctx.closePath();
    ctx.fillStyle = color;
    ctx.fill();
    ctx.restore();
}

/* the airport lights: each one switches on, glows, then fades as the next lights up */
function tvDrawAirports(ctx) {
    const light = travelState.mode === 'light';
    const n = TV_AIRPORTS.length;
    const head = (typeof window.tvAirPhase === 'number') ? window.tvAirPhase : TV_AIR.head;
    for (let i = 0; i < n; i++) {
        const a = TV_AIRPORTS[i];
        const p = tvPoint(a.lon, a.lat);
        if (p.z <= 0.12) continue;
        const fade = Math.min(1, (p.z - 0.12) / 0.3);
        if (light) {
            ctx.globalAlpha = fade * 0.55;
            ctx.beginPath();
            ctx.arc(p.x, p.y, 1.6, 0, Math.PI * 2);
            ctx.fillStyle = '#7C8AA8';
            ctx.fill();
            ctx.globalAlpha = 1;
            continue;
        }
        let d = (head - i + n) % n;
        const lit = d < TV_AIR.life ? 1 - d / TV_AIR.life : 0;
        const halo = 3.8 + lit * 15;
        ctx.globalAlpha = fade;
        const g = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, halo);
        g.addColorStop(0, 'rgba(238, 250, 255, ' + (0.36 + lit * 0.6).toFixed(3) + ')');
        g.addColorStop(0.38, 'rgba(150, 212, 255, ' + (0.13 + lit * 0.3).toFixed(3) + ')');
        g.addColorStop(1, 'rgba(120, 190, 255, 0)');
        ctx.beginPath();
        ctx.arc(p.x, p.y, halo, 0, Math.PI * 2);
        ctx.fillStyle = g;
        ctx.fill();
        ctx.beginPath();
        ctx.arc(p.x, p.y, 1.5 + lit * 2.1, 0, Math.PI * 2);
        ctx.fillStyle = lit > 0.12 ? '#FFFFFF' : 'rgba(214, 236, 255, 0.88)';
        ctx.fill();
        if (lit > 0.45) {
            const fl = 4.5 + lit * 8;
            ctx.strokeStyle = 'rgba(255, 255, 255, ' + (0.75 * lit).toFixed(3) + ')';
            ctx.lineWidth = 1.3;
            ctx.beginPath();
            ctx.moveTo(p.x - fl, p.y); ctx.lineTo(p.x + fl, p.y);
            ctx.moveTo(p.x, p.y - fl); ctx.lineTo(p.x, p.y + fl);
            ctx.stroke();
            ctx.strokeStyle = 'rgba(255, 255, 255, ' + (0.34 * lit).toFixed(3) + ')';
            ctx.lineWidth = 1;
            const dg = fl * 0.55;
            ctx.beginPath();
            ctx.moveTo(p.x - dg, p.y - dg); ctx.lineTo(p.x + dg, p.y + dg);
            ctx.moveTo(p.x + dg, p.y - dg); ctx.lineTo(p.x - dg, p.y + dg);
            ctx.stroke();
        }
        ctx.globalAlpha = 1;
    }
}

/* a desk pin pushed into the country she has finished */
function tvDrawPin(ctx, x, y) {
    const light = travelState.mode === 'light';
    ctx.save();
    ctx.beginPath();
    ctx.ellipse(x, y + 1.5, 6.5, 2.6, 0, 0, Math.PI * 2);
    ctx.fillStyle = light ? 'rgba(60, 50, 90, 0.22)' : 'rgba(0, 0, 0, 0.45)';
    ctx.fill();
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(x, y - 14);
    ctx.strokeStyle = light ? '#8C88A0' : '#DCE6F7';
    ctx.lineWidth = 1.8;
    ctx.lineCap = 'round';
    ctx.stroke();
    const hy = y - 20;
    const g = ctx.createRadialGradient(x - 2.4, hy - 3, 0.6, x, hy, 8.4);
    g.addColorStop(0, '#FFFFFF');
    g.addColorStop(0.3, light ? '#F08A8A' : '#FF9E9E');
    g.addColorStop(1, light ? '#C9484F' : '#D8434F');
    ctx.beginPath();
    ctx.arc(x, hy, 7.2, 0, Math.PI * 2);
    ctx.fillStyle = g;
    ctx.shadowColor = light ? 'rgba(201, 72, 79, 0.35)' : 'rgba(255, 140, 150, 0.6)';
    ctx.shadowBlur = 11;
    ctx.fill();
    ctx.shadowBlur = 0;
    ctx.beginPath();
    ctx.arc(x, hy, 7.2, 0, Math.PI * 2);
    ctx.strokeStyle = light ? 'rgba(120, 40, 50, 0.35)' : 'rgba(255, 255, 255, 0.55)';
    ctx.lineWidth = 0.9;
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(x - 2.3, hy - 2.6, 1.9, 0, Math.PI * 2);
    ctx.fillStyle = 'rgba(255, 255, 255, 0.9)';
    ctx.fill();
    ctx.restore();
}

function tvAirStart() {
    if (TV_AIR.timer || typeof window.tvAirPhase === 'number') return;
    TV_AIR.timer = setInterval(function () {
        TV_AIR.head = (TV_AIR.head + 1) % TV_AIRPORTS.length;
        const pg = document.getElementById('view6');
        if (travelState.mode === 'dark' && pg && pg.classList.contains('active')) tvSchedule();
    }, TV_AIR.step);
}

function tvDraw() {
    const cv = document.getElementById('tv-globe');
    if (!cv || !cv.getContext) return;
    if (cv.clientWidth && Math.abs(cv.clientWidth - TV_G.size) > 1) tvResize();
    const ctx = cv.getContext('2d');
    const P = tvPalette();
    const R = TV_G.R, cx = TV_G.cx, cy = TV_G.cy;
    ctx.clearRect(0, 0, TV_G.size, TV_G.size);

    /* the sphere itself */
    const g = ctx.createRadialGradient(cx - R * 0.38, cy - R * 0.42, R * 0.08, cx, cy, R * 1.02);
    g.addColorStop(0, P.o1);
    g.addColorStop(0.62, P.o2);
    g.addColorStop(1, P.o3);
    ctx.beginPath();
    ctx.arc(cx, cy, R, 0, Math.PI * 2);
    ctx.fillStyle = g;
    ctx.fill();
    ctx.lineWidth = 1.4;
    ctx.strokeStyle = P.limb;
    ctx.stroke();

    ctx.save();
    ctx.beginPath();
    ctx.arc(cx, cy, R, 0, Math.PI * 2);
    ctx.clip();

    /* graticule */
    ctx.strokeStyle = P.grid;
    ctx.lineWidth = 0.7;
    let lon, lat, i, p;
    for (lon = -180; lon < 180; lon += 30) {
        ctx.beginPath();
        for (lat = -80; lat <= 80; lat += 8) {
            p = tvPoint(lon, lat);
            if (p.z <= 0) continue;
            if (lat === -80 || p.z <= 0) ctx.moveTo(p.x, p.y); else ctx.lineTo(p.x, p.y);
        }
        ctx.stroke();
    }
    for (lat = -60; lat <= 60; lat += 30) {
        ctx.beginPath();
        let started = false;
        for (lon = -180; lon <= 180; lon += 6) {
            p = tvPoint(lon, lat);
            if (p.z <= 0) { started = false; continue; }
            if (!started) { ctx.moveTo(p.x, p.y); started = true; } else ctx.lineTo(p.x, p.y);
        }
        ctx.stroke();
    }

    /* countries. The destination is drawn last, solid with a white edge,
       so the land under the pin is visibly the country named on the pin. */
    function tvDrawCountry(code, hot) {
        const d = TRAVEL_BY_CODE[code];
        const rings = TRAVEL_GEO[code];
        const col = d ? TV_REGION_COLOR[d.r] : P.land;
        let anyVisible = false;
        ctx.beginPath();
        for (let ri = 0; ri < rings.length; ri++) {
            const ring = rings[ri];
            let started = false;
            for (let k = 0; k < ring.length; k++) {
                const q = tvPoint(ring[k][0], ring[k][1]);
                if (q.z > 0.04) {
                    if (!started) { ctx.moveTo(q.x, q.y); started = true; } else ctx.lineTo(q.x, q.y);
                    anyVisible = true;
                } else {
                    started = false;
                }
            }
        }
        if (!anyVisible) return;
        const lightMode = travelState.mode === 'light';
        if (hot) {
            ctx.save();
            ctx.shadowColor = lightMode ? 'rgba(60,50,90,0.45)' : 'rgba(255,255,255,0.75)';
            ctx.shadowBlur = 8;
        }
        /* the destination is the one country that does not share its
           neighbours' colour, so the land under the pin is unmistakable */
        ctx.fillStyle = hot ? (lightMode ? col : '#FFFFFF') : col;
        ctx.globalAlpha = hot ? (lightMode ? 1 : 0.95) : (d ? 0.72 : 0.85);
        ctx.fill();
        ctx.globalAlpha = 1;
        ctx.strokeStyle = hot ? (lightMode ? '#4B3F72' : col) : P.edge;
        ctx.lineWidth = hot ? 2.2 : 0.6;
        ctx.stroke();
        if (hot) ctx.restore();
    }
    Object.keys(TRAVEL_GEO).forEach(function (code) {
        if (code === travelState.dest) return;
        tvDrawCountry(code, false);
    });
    if (travelState.dest && TRAVEL_GEO[travelState.dest]) tvDrawCountry(travelState.dest, true);

    /* airport lights */
    tvDrawAirports(ctx);

    /* flight path */
    const pr = travelProgress();
    if (pr) {
        const a = tvVec(TRAVEL_ORIGIN_LON, TRAVEL_ORIGIN_LAT);
        const b = tvVec(pr.d.lon, pr.d.lat);
        ctx.strokeStyle = P.route;
        ctx.lineWidth = 2;
        ctx.setLineDash([5, 5]);
        ctx.beginPath();
        let started = false;
        for (i = 0; i <= 64; i++) {
            const v = tvSlerp(a, b, i / 64);
            const s = tvScreen(tvRot(v));
            if (s.z > 0.02) {
                if (!started) { ctx.moveTo(s.x, s.y); started = true; } else ctx.lineTo(s.x, s.y);
            } else started = false;
        }
        ctx.stroke();
        ctx.setLineDash([]);

        /* the plane sits at the progress point */
        const t = Math.max(0.001, Math.min(0.999, pr.pct / 100));
        const v1 = tvSlerp(a, b, t);
        const v2 = tvSlerp(a, b, Math.min(1, t + 0.02));
        const s1 = tvScreen(tvRot(v1)), s2 = tvScreen(tvRot(v2));
        if (s1.z > 0.05 && !pr.arrived) {
            const ang = Math.atan2(s2.y - s1.y, s2.x - s1.x);
            ctx.beginPath();
            ctx.arc(s1.x, s1.y, 11, 0, Math.PI * 2);
            ctx.fillStyle = travelState.mode === 'light' ? 'rgba(159,180,212,0.22)' : 'rgba(143,227,255,0.16)';
            ctx.fill();
            tvPlanePath(ctx, s1.x, s1.y, ang, 0.78, P.plane);
        }

        /* destination marker: ring + name, so it reads as THE destination */
        const dm = tvScreen(tvRot(b));
        if (dm.z > 0.02) {
            const rc = TV_REGION_COLOR[pr.d.r];
            if (pr.arrived) {
                tvDrawPin(ctx, dm.x, dm.y);
            } else {
                ctx.beginPath();
                ctx.arc(dm.x, dm.y, 6.4, 0, Math.PI * 2);
                ctx.strokeStyle = '#FFFFFF';
                ctx.lineWidth = 1.5;
                ctx.stroke();
                ctx.beginPath();
                ctx.arc(dm.x, dm.y, 3.6, 0, Math.PI * 2);
                ctx.fillStyle = rc;
                ctx.fill();
                ctx.beginPath();
                ctx.arc(dm.x, dm.y, 1.3, 0, Math.PI * 2);
                ctx.fillStyle = '#FFFFFF';
                ctx.fill();
            }

            /* name pill above the marker */
            const label = travelName(pr.d);
            ctx.font = '700 12px system-ui, -apple-system, "Segoe UI", "Noto Sans Arabic", sans-serif';
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';
            const tw = ctx.measureText(label).width;
            const lw = tw + 18, lh = 21, rr = 10;
            const lx = Math.max(6 + lw / 2, Math.min(TV_G.size - 6 - lw / 2, dm.x));
            const ly = Math.max(16, dm.y - (pr.arrived ? 46 : 30));
            ctx.beginPath();
            ctx.moveTo(lx - lw / 2 + rr, ly - lh / 2);
            ctx.lineTo(lx + lw / 2 - rr, ly - lh / 2);
            ctx.quadraticCurveTo(lx + lw / 2, ly - lh / 2, lx + lw / 2, ly - lh / 2 + rr);
            ctx.lineTo(lx + lw / 2, ly + lh / 2 - rr);
            ctx.quadraticCurveTo(lx + lw / 2, ly + lh / 2, lx + lw / 2 - rr, ly + lh / 2);
            ctx.lineTo(lx - lw / 2 + rr, ly + lh / 2);
            ctx.quadraticCurveTo(lx - lw / 2, ly + lh / 2, lx - lw / 2, ly + lh / 2 - rr);
            ctx.lineTo(lx - lw / 2, ly - lh / 2 + rr);
            ctx.quadraticCurveTo(lx - lw / 2, ly - lh / 2, lx - lw / 2 + rr, ly - lh / 2);
            ctx.closePath();
            ctx.fillStyle = travelState.mode === 'light' ? 'rgba(255,255,255,0.94)' : 'rgba(8,14,28,0.86)';
            ctx.fill();
            ctx.strokeStyle = rc;
            ctx.lineWidth = 1.3;
            ctx.stroke();
            ctx.fillStyle = travelState.mode === 'light' ? '#3B3355' : '#F2F6FF';
            ctx.fillText(label, lx, ly + 0.5);
        }
    }

    /* Cairo, the starting point: small, so it never reads as the destination */
    const o = tvPoint(TRAVEL_ORIGIN_LON, TRAVEL_ORIGIN_LAT);
    if (o.z > 0.02) {
        ctx.beginPath();
        ctx.arc(o.x, o.y, 6, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(85,230,193,0.22)';
        ctx.fill();
        ctx.beginPath();
        ctx.arc(o.x, o.y, 3, 0, Math.PI * 2);
        ctx.fillStyle = '#55E6C1';
        ctx.fill();
        ctx.lineWidth = 1.1;
        ctx.strokeStyle = '#FFFFFF';
        ctx.stroke();
        /* name it when it sits well inside the disc, so the start point is
           never mistaken for the destination */
        if (o.z > 0.45) {
            const cl = t('travel.cairo');
            ctx.font = '700 10px system-ui, -apple-system, "Segoe UI", "Noto Sans Arabic", sans-serif';
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';
            const cw = ctx.measureText(cl).width + 14;
            const cx0 = Math.max(8 + cw / 2, Math.min(TV_G.size - 8 - cw / 2, o.x));
            const cy0 = Math.min(TV_G.size - 14, o.y + 17);
            const r2 = 8;
            ctx.beginPath();
            ctx.moveTo(cx0 - cw / 2 + r2, cy0 - 8);
            ctx.lineTo(cx0 + cw / 2 - r2, cy0 - 8);
            ctx.quadraticCurveTo(cx0 + cw / 2, cy0 - 8, cx0 + cw / 2, cy0 - 8 + r2);
            ctx.lineTo(cx0 + cw / 2, cy0 + 8 - r2);
            ctx.quadraticCurveTo(cx0 + cw / 2, cy0 + 8, cx0 + cw / 2 - r2, cy0 + 8);
            ctx.lineTo(cx0 - cw / 2 + r2, cy0 + 8);
            ctx.quadraticCurveTo(cx0 - cw / 2, cy0 + 8, cx0 - cw / 2, cy0 + 8 - r2);
            ctx.lineTo(cx0 - cw / 2, cy0 - 8 + r2);
            ctx.quadraticCurveTo(cx0 - cw / 2, cy0 - 8, cx0 - cw / 2 + r2, cy0 - 8);
            ctx.closePath();
            ctx.fillStyle = travelState.mode === 'light' ? 'rgba(255,255,255,0.92)' : 'rgba(8,14,28,0.82)';
            ctx.fill();
            ctx.strokeStyle = 'rgba(85,230,193,0.75)';
            ctx.lineWidth = 1;
            ctx.stroke();
            ctx.fillStyle = '#55E6C1';
            ctx.fillText(cl, cx0, cy0 + 0.5);
        }
    }

    ctx.restore();
}

function tvSchedule() {
    if (TV_G.raf) return;
    TV_G.raf = requestAnimationFrame(function () { TV_G.raf = 0; tvDraw(); });
}

/* spin the globe so a destination faces the camera */
function tvFaceTo(lon, lat, animate) {
    const targetRot = tvDeg(lon) - Math.PI / 2;
    const targetTilt = Math.max(-1.05, Math.min(1.05, tvDeg(lat)));
    if (!animate) { TV_G.rot = targetRot; TV_G.tilt = targetTilt; tvDraw(); return; }
    const fromRot = TV_G.rot, fromTilt = TV_G.tilt;
    let d = targetRot - fromRot;
    while (d > Math.PI) d -= Math.PI * 2;
    while (d < -Math.PI) d += Math.PI * 2;
    const t0 = performance.now();
    function step(now) {
        const k = Math.min(1, (now - t0) / 650);
        const e = 1 - Math.pow(1 - k, 3);
        TV_G.rot = fromRot + d * e;
        TV_G.tilt = fromTilt + (targetTilt - fromTilt) * e;
        tvDraw();
        if (k < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
}

function tvInit() {
    const cv = document.getElementById('tv-globe');
    if (!cv || TV_G.ready) return;
    TV_G.ready = true;
    tvResize();
    tvAirStart();
    if (!TV_G.rot && !TV_G.tilt) {
        const pd = travelProgress();
        if (pd) {
            TV_G.rot = tvDeg(pd.d.lon) - Math.PI / 2;
            TV_G.tilt = Math.max(-1.05, Math.min(1.05, tvDeg(pd.d.lat)));
        } else {
            TV_G.rot = tvDeg(TRAVEL_ORIGIN_LON) - Math.PI / 2;
            TV_G.tilt = tvDeg(TRAVEL_ORIGIN_LAT) * 0.6;
        }
    }
    tvDraw();

    let moved = false;
    cv.addEventListener('pointerdown', function (e) {
        TV_G.drag = { x: e.clientX, y: e.clientY };
        moved = false;
        try { cv.setPointerCapture(e.pointerId); } catch (err) {}
    });
    cv.addEventListener('pointermove', function (e) {
        if (!TV_G.drag) return;
        const dx = e.clientX - TV_G.drag.x, dy = e.clientY - TV_G.drag.y;
        if (Math.abs(dx) + Math.abs(dy) > 2) moved = true;
        TV_G.drag = { x: e.clientX, y: e.clientY };
        TV_G.rot -= dx * 0.0085;
        TV_G.tilt = Math.max(-1.15, Math.min(1.15, TV_G.tilt + dy * 0.0065));
        tvSchedule();
        if (moved) e.preventDefault();
    });
    function endDrag(e) {
        TV_G.drag = null;
        try { cv.releasePointerCapture(e.pointerId); } catch (err) {}
    }
    cv.addEventListener('pointerup', endDrag);
    cv.addEventListener('pointercancel', endDrag);
    cv.addEventListener('pointerleave', function () { TV_G.drag = null; });
    cv.addEventListener('touchmove', function (e) { if (TV_G.drag) e.preventDefault(); }, { passive: false });

    window.addEventListener('resize', function () { tvResize(); tvDraw(); });
}

function travelRenderMapState() {
    tvInit();
    tvResize();
    const p = travelProgress();
    if (p) tvFaceTo(p.d.lon, p.d.lat, false);
    tvDraw();
}

/* ---------------- panels ---------------- */
function renderTravel() {
    tvInit();
    const page = document.getElementById('view6');
    if (!page) return;

    const dark = travelState.mode !== 'light';
    page.classList.toggle('tv-dark', dark);
    const buddy = document.getElementById('tv-buddy');
    if (buddy) buddy.classList.toggle('night', dark);
    const bl = document.getElementById('tv-mode-light');
    const bd = document.getElementById('tv-mode-dark');
    if (bl) { bl.classList.toggle('on', !dark); bl.setAttribute('aria-pressed', String(!dark)); }
    if (bd) { bd.classList.toggle('on', dark); bd.setAttribute('aria-pressed', String(dark)); }

    travelRenderMapState();
    travelRenderJourney();
    travelRenderList();
    travelRenderBook();
}

function travelRenderJourney() {
    const p = travelProgress();
    const journey = document.getElementById('tv-journey');
    const picker = document.getElementById('tv-picker');
    const pill = document.getElementById('tv-dest-pill');
    const hint = document.getElementById('tv-hint');
    const arrive = document.getElementById('tv-arrive');
    const arriveTxt = document.getElementById('tv-arrive-txt');
    const newBtn = document.getElementById('tv-new-dest');
    if (!journey) return;

    if (!p) {
        journey.hidden = true;
        if (picker) picker.hidden = false;
        if (pill) pill.textContent = t('travel.noDest');
        if (hint) hint.textContent = t('travel.hint');
        if (arrive) arrive.hidden = true;
        return;
    }

    const d = p.d;
    journey.hidden = false;
    if (picker) picker.hidden = false;
    if (pill) pill.textContent = travelName(d);
    if (hint) hint.textContent = travelRatioText();

    const code = document.getElementById('tv-j-code');
    const name = document.getElementById('tv-j-name');
    const flight = document.getElementById('tv-j-flight');
    const fill = document.getElementById('tv-bar-fill');
    const pctEl = document.getElementById('tv-j-pct');
    const hoursEl = document.getElementById('tv-j-hours');
    const note = document.getElementById('tv-j-note');

    if (code) {
        code.textContent = d.c;
        code.className = 'tv-code tv-r-' + d.r;
    }
    if (name) name.textContent = travelName(d);
    if (flight) flight.textContent = t('travel.flight', { h: travelHoursTxt(d.h) });
    if (fill) fill.style.width = p.pct.toFixed(1) + '%';
    if (pctEl) pctEl.textContent = L(String(Math.round(p.pct))) + '%';
    if (hoursEl) hoursEl.textContent = t('travel.studiedOf', { a: travelHoursTxt(p.got), b: travelHoursTxt(p.need) });
    if (note) {
        note.textContent = p.arrived
            ? t('travel.doneNote')
            : t('travel.toGo', { x: travelHoursTxt(Math.max(0, p.need - p.got)) });
    }
    if (arrive) {
        arrive.hidden = !p.arrived;
        if (arriveTxt) arriveTxt.textContent = t('travel.arrivedMsg', { country: travelName(d) });
    }
    if (newBtn) newBtn.hidden = !p.arrived;
}

/* ---------------- the ticket ---------------- */
function travelTicketDest() {
    const p = travelProgress();
    return p ? p.d : null;
}

function travelRenderBook() {
    const btn = document.getElementById('tv-book');
    if (!btn) return;
    const d = travelTicketDest();
    const txt = document.getElementById('tv-book-txt');
    btn.disabled = !d;
    if (txt) txt.textContent = d ? t('travel.bookTo', { country: travelName(d) }) : t('travel.bookNone');
}

function travelOpenTicket() {
    const d = travelTicketDest();
    if (!d) { travelOpenPicker(); return; }
    const box = document.getElementById('tv-ticket');
    if (!box) return;
    const p = travelProgress();
    const set = function (id, v) { const el = document.getElementById(id); if (el) el.textContent = v; };
    set('tv-tk-code', d.c);
    set('tv-tk-city', travelName(d));
    set('tv-tk-flight', travelHoursTxt(d.h));
    set('tv-tk-study', travelHoursTxt(d.h * TRAVEL_STUDY_PER_FLIGHT_HOUR));
    set('tv-tk-pct', L(String(Math.round(p ? p.pct : 0))) + '%');
    set('tv-tk-no', 'TV-2027-' + d.c);
    box.classList.toggle('night', travelState.mode === 'dark');
    box.classList.add('on');
}

function travelCloseTicket() {
    const box = document.getElementById('tv-ticket');
    if (box) box.classList.remove('on');
}

function travelRenderList() {
    const box = document.getElementById('tv-list');
    if (!box) return;
    const input = document.getElementById('tv-search');
    const q = input ? String(input.value || '').trim().toLowerCase() : '';

    const rows = TRAVEL_DESTS.filter(function (d) {
        if (!q) return true;
        return d.en.toLowerCase().indexOf(q) >= 0 || d.ar.indexOf(q) >= 0 || d.c.toLowerCase().indexOf(q) >= 0;
    });

    if (!rows.length) {
        box.innerHTML = '<p class="tv-empty">' + escapeHtml(t('travel.empty')) + '</p>';
        return;
    }
    box.innerHTML = rows.map(function (d) {
        const sel = d.c === travelState.dest ? ' sel' : '';
        return '<button type="button" class="tv-row tv-r-' + d.r + sel + '" data-c="' + d.c + '">' +
            '<span class="tv-row-code">' + d.c + '</span>' +
            '<span class="tv-row-name">' + escapeHtml(travelName(d)) + '</span>' +
            '<span class="tv-row-h">' + travelHoursTxt(d.h) + '</span>' +
            '</button>';
    }).join('');
}

/* ---------------- actions ---------------- */
let travelConfirmCb = null;

function travelConfirmClose() {
    const box = document.getElementById('tv-confirm');
    if (box) box.classList.remove('on');
    travelConfirmCb = null;
}

function travelConfirmYes() {
    const cb = travelConfirmCb;
    travelConfirmClose();
    if (cb) cb();
}

function travelAskSwitch(d, onYes) {
    const box = document.getElementById('tv-confirm');
    const ttl = document.getElementById('tv-confirm-title');
    const bdy = document.getElementById('tv-confirm-body');
    if (!box) { onYes(); return; }
    if (ttl) ttl.textContent = t('travel.switchTitle');
    if (bdy) bdy.textContent = t('travel.switchBody', { country: travelName(d) });
    travelConfirmCb = onYes;
    box.classList.add('on');
}

function travelPick(code) {
    const d = TRAVEL_BY_CODE[code];
    if (!d) return;
    if (travelState.dest === code) { travelOpenPicker(); return; }

    const start = function () {
        travelState.dest = code;
        travelState.startSec = travelTotalSec();
        travelSave();
        const plane = document.getElementById('tv-plane');
        if (plane) plane.setAttribute('data-pct', '0');
        renderTravel();
        const map = document.getElementById('tv-map');
        if (map && map.scrollIntoView) setTimeout(function () { map.scrollIntoView({ behavior: 'smooth', block: 'center' }); }, 120);
        travelBubbleSay(true);
        if (typeof showToast === 'function') showToast(t('travel.picked', { country: travelName(d) }));
    };

    const p = travelProgress();
    if (p && p.pct > 1) travelAskSwitch(p.d, start);
    else start();
}

function travelOpenPicker() {
    const picker = document.getElementById('tv-picker');
    if (!picker) return;
    picker.hidden = false;
    if (picker.scrollIntoView) picker.scrollIntoView({ behavior: 'smooth', block: 'center' });
    const input = document.getElementById('tv-search');
    if (input) setTimeout(function () { try { input.focus({ preventScroll: true }); } catch (e) {} }, 320);
}

function setTravelMode(mode) {
    travelState.mode = mode === 'light' ? 'light' : 'dark';
    travelSave();
    renderTravel();
}

/* ---------------- the little buddy ---------------- */
let travelBubbleTimer = null;

function travelBubbleText() {
    const p = travelProgress();
    if (!p) return t('travel.buddyStart');
    if (p.arrived) return t('travel.buddyDone');
    if (p.pct >= 50) return t('travel.buddyNear');
    return t('travel.buddyMid');
}

function travelBubbleHide() {
    const b = document.getElementById('tv-bubble');
    if (b) b.classList.remove('show');
}

function travelBubbleSay(autoHide) {
    const b = document.getElementById('tv-bubble');
    const txt = document.getElementById('tv-bubble-txt');
    if (!b || !txt) return;
    txt.textContent = travelBubbleText();
    b.classList.add('show');
    clearTimeout(travelBubbleTimer);
    if (autoHide !== false) travelBubbleTimer = setTimeout(travelBubbleHide, 7500);
}

function travelBuddyToggle(on) {
    const b = document.getElementById('tv-buddy');
    if (!b) return;
    b.classList.toggle('on', !!on);
    if (on) {
        b.classList.remove('pop');
        void b.offsetWidth;
        b.classList.add('pop');
        travelBubbleSay(true);
    } else {
        travelBubbleHide();
        clearTimeout(travelBubbleTimer);
    }
}

(function travelBoot() {
    function go() {
        tvInit();
        renderTravel();
        const buddy = document.getElementById('tv-buddy-svg');
        if (buddy) {
            buddy.addEventListener('click', function () { travelBubbleSay(true); });
            buddy.addEventListener('keydown', function (e) {
                if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); travelBubbleSay(true); }
            });
        }
    }
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', go);
    else setTimeout(go, 0);
})();
