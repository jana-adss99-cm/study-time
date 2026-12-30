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
        'nav.tasks': 'Tasks', 'nav.calendar': 'Calendar', 'nav.board': 'Board', 'nav.stats': 'Stats', 'nav.today': 'Today',
        'nav.mode': '⚙️ Mode', 'nav.modeTitle': 'Change Device Mode',
        'nav.darkMode': 'Dark Mode', 'nav.lightMode': 'Light Mode', 'nav.langTitle': 'Switch language',
        'sync.synced': 'Synced', 'sync.syncing': 'Syncing…', 'sync.offline': 'Offline',
        'sync.error': 'Setup needed', 'sync.boot': 'Sync',
        'device.title': 'Welcome to Workspace 🚀',
        'device.sub': 'How are you using this app today?',
        'device.mouse': 'Mouse (PC)', 'device.touch': 'Touch (Mobile/Tablet)',
        'form.newTitle': 'New Study Task', 'form.updateTitle': 'Update Study Task',
        'form.namePh': 'What do you need to study?',
        'form.save': 'Save Task', 'form.update': 'Update Task', 'form.subjectTitle': 'Subject',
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
        'board.stopwatch': 'Stopwatch', 'board.swReset': 'Reset & Save',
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
        'toast.todayReopened': 'Back to open: {name}'
    },
    ar: {
        'page.title': 'مساحة المذاكرة | تركيز كامل',
        'nav.tasks': 'المهام', 'nav.calendar': 'التقويم', 'nav.board': 'اللوحة', 'nav.stats': 'الإحصائيات', 'nav.today': 'النهاردة',
        'nav.mode': '⚙️ الوضع', 'nav.modeTitle': 'تغيير وضع الجهاز',
        'nav.darkMode': 'الوضع الليلي', 'nav.lightMode': 'الوضع النهاري', 'nav.langTitle': 'تغيير اللغة',
        'sync.synced': 'متزامن', 'sync.syncing': 'بيزامن…', 'sync.offline': 'أوفلاين',
        'sync.error': 'محتاج إعداد', 'sync.boot': 'مزامنة',
        'device.title': 'أهلاً بيكي في مساحتك 🚀',
        'device.sub': 'بتستخدمي التطبيق إزاي النهارده؟',
        'device.mouse': 'ماوس (كمبيوتر)', 'device.touch': 'لمس (موبايل/تابلت)',
        'form.newTitle': 'مهمة مذاكرة جديدة', 'form.updateTitle': 'تعديل مهمة المذاكرة',
        'form.namePh': 'عايزة تذاكري إيه؟',
        'form.save': 'حفظ المهمة', 'form.update': 'تعديل المهمة', 'form.subjectTitle': 'المادة',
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
        'board.stopwatch': 'ساعة الإيقاف', 'board.swReset': 'تصفير وحفظ',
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
        'toast.todayReopened': 'رجعت مفتوحة: {name}'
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

    if (!deviceMode) {
        document.getElementById('device-prompt').style.display = 'flex';
    } else {
        document.getElementById('device-prompt').style.display = 'none';
        runWorkspace();
    }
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

function importData(event) {
    const file = event.target.files[0]; if(!file) return;
    const reader = new FileReader();
    reader.onload = function(e) {
        try {
            const data = JSON.parse(e.target.result);
            if(data.tasks) localStorage.setItem('studyTasks', data.tasks);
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
            showToast(t('toast.restored'));
            try { localStorage.setItem('studySyncForcePush', '1'); } catch (e) {}
            setTimeout(() => location.reload(), 1500);
        } catch(err) { showToast(t('toast.importError')); }
    };
    reader.readAsText(file);
}

function saveTask() {
    const nameInput = document.getElementById('task-name');
    const priority = document.getElementById('task-priority').value;
    const subjectChoice = document.getElementById('task-subject') ? document.getElementById('task-subject').value : 'auto';
    if(!nameInput.value.trim()) return showToast(t('toast.taskName'));

    if (editingTaskId) {
        const task = tasks.find(t => t.id === editingTaskId);
        if(task) {
            task.name = nameInput.value.trim();
            task.priority = priority;
            task.subject = (subjectChoice === 'auto') ? guessSubject(task.name) : subjectChoice;
        }
        editingTaskId = null;
        refreshFormLabels();
        if (document.getElementById('task-subject')) document.getElementById('task-subject').value = 'auto';
        showToast(t('toast.taskUpdated'));
    } else {
        const newName = nameInput.value.trim();
        const newTask = {
            id: 'task-' + Date.now(),
            name: newName,
            priority: priority,
            location: 'saved-tasks',
            checked: false,
            subject: (subjectChoice === 'auto') ? guessSubject(newName) : subjectChoice,
            timeSec: 0,
            commitSec: 0,
            timerRunning: false,
            lastTick: null
        };
        tasks.unshift(newTask);
        showToast(t('toast.taskAdded'));
    }
    saveTasksToStorage(); renderTasks(); nameInput.value = ''; switchTab('view2');
}

function editTask(id) {
    const task = tasks.find(t => t.id === id); if(!task) return;
    editingTaskId = id;
    document.getElementById('task-name').value = task.name;
    document.getElementById('task-priority').value = task.priority;
    const subj = document.getElementById('task-subject');
    if (subj) subj.value = SUBJECTS.indexOf(task.subject) >= 0 ? task.subject : 'other';
    refreshFormLabels();
    switchTab('view1');
}

function saveTasksToStorage() {
    try { localStorage.setItem('studyTasks', JSON.stringify(tasks)); } catch (e) {}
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
    document.querySelectorAll('.day-card').forEach(col => {
        const title = col.querySelector('.day-title'); col.innerHTML = ''; col.appendChild(title);
    });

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

        div.innerHTML = `
            <div class="task-info">
                <label class="custom-checkbox-wrapper" ${showCheckbox}>
                    <input type="checkbox" onchange="toggleCheck('${task.id}')" ${isChecked}>
                    <span class="checkmark"></span>
                </label>
                <div class="task-body">
                    <span class="task-text">${escapeHtml(task.name)}</span>
                    <div class="task-meta">
                        <select class="subject-select" title="${escapeHtml(t('form.subjectTitle'))}" onchange="setTaskSubject('${task.id}', this.value)">${subjectOptions}</select>
                        <button type="button" class="task-timer-btn${task.timerRunning ? ' running' : ''}" onclick="toggleTaskTimer('${task.id}')" title="${escapeHtml(timerTitle)}">
                            <span class="tt-icon">${task.timerRunning ? '⏸' : '▶'}</span>
                            <span class="tt-time" id="timer-${task.id}">${fmtTaskTimer(task.timeSec)}</span>
                        </button>
                    </div>
                </div>
            </div>
            <div class="task-actions">
                <button class="btn-edit bouncy-hover" onclick="editTask('${task.id}')" title="${escapeHtml(t('task.edit'))}">✎</button>
                <button class="btn-delete bouncy-hover" onclick="deleteTask('${task.id}')" title="${escapeHtml(t('task.delete'))}">✕</button>
            </div>
        `;
        const container = document.getElementById(task.location) || savedTasksContainer;
        container.appendChild(div);
    });
    updateProgress();
    renderToday();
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

function handleTaskTouchStart(e) {
    const tag = e.target.tagName.toLowerCase();
    if(tag === 'button' || tag === 'input' || tag === 'select' || tag === 'option' || e.target.classList.contains('checkmark') || e.target.closest('.task-meta')) return;
    draggedTaskID = this.id;
    const touch = e.touches[0];
    touchGhost = this.cloneNode(true);
    touchGhost.style.position = 'fixed'; touchGhost.style.opacity = '0.8'; touchGhost.style.zIndex = '10000';
    touchGhost.style.pointerEvents = 'none'; touchGhost.style.width = this.offsetWidth + 'px';
    touchGhost.style.left = touch.clientX - (this.offsetWidth / 2) + 'px';
    touchGhost.style.top = touch.clientY - (this.offsetHeight / 2) + 'px';
    document.body.appendChild(touchGhost);
    this.style.opacity = '0.3';
    document.addEventListener('touchmove', handleTaskTouchMove, {passive: false});
    document.addEventListener('touchend', handleTaskTouchEnd);
}

function handleTaskTouchMove(e) {
    if(!touchGhost) return; e.preventDefault(); 
    const touch = e.touches[0];
    touchGhost.style.left = touch.clientX - (touchGhost.offsetWidth / 2) + 'px';
    touchGhost.style.top = touch.clientY - (touchGhost.offsetHeight / 2) + 'px';
}

function handleTaskTouchEnd(e) {
    document.removeEventListener('touchmove', handleTaskTouchMove); document.removeEventListener('touchend', handleTaskTouchEnd);
    if(!touchGhost) return;
    const touch = e.changedTouches[0];
    touchGhost.remove(); touchGhost = null;
    const originalEl = document.getElementById(draggedTaskID);
    if(originalEl) originalEl.style.opacity = '1';
    
    const target = document.elementFromPoint(touch.clientX, touch.clientY);
    if(target) {
        const dropZone = target.closest('.day-card, #saved-tasks');
        if(dropZone) {
            const task = tasks.find(t => t.id === draggedTaskID);
            if(task) { task.location = dropZone.id; if(dropZone.id === 'saved-tasks') task.checked = false; saveTasksToStorage(); renderTasks(); }
        }
    }
    draggedTaskID = null;
}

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
        saveTimeToDashboard(swSeconds); 
        swSeconds = 0; 
        localStorage.setItem('tempSwSeconds', 0);
        updateSwDisplay(); 
    } 
}

function getWeekStart(d) {
    let date = new Date(d);
    date.setHours(0,0,0,0);
    let day = date.getDay();
    let diff = date.getDate() - day; 
    return new Date(date.setDate(diff)).getTime();
}

function saveTimeToDashboard(seconds, subject, opts) {
    seconds = Math.round(Number(seconds) || 0);
    if (seconds <= 0) return;
    opts = opts || {};
    let now = new Date();
    let todayDate = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    let todayIdx = now.getDay();
    let currentWeek = getWeekStart(now);

    if (studyStats.currentWeekStart !== currentWeek) {
        studyStats.daily = [0,0,0,0,0,0,0];
        resetSubjectWeek();
        studyStats.currentWeekStart = currentWeek;
    }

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
    if (!studyStats.currentWeekStart) studyStats.currentWeekStart = currentWeek;
    studyStats.bestStreak = Math.max(studyStats.bestStreak || 0, studyStats.streak || 0);

    studyStats.lastStudyDate = todayDate.toISOString();
    studyStats.totalSec += seconds;
    studyStats.daily[todayIdx] += seconds;

    if (subject && SUBJECTS.indexOf(subject) >= 0) {
        studyStats.subjectTotal[subject] = (Number(studyStats.subjectTotal[subject]) || 0) + seconds;
        studyStats.subjectWeek[subject] = (Number(studyStats.subjectWeek[subject]) || 0) + seconds;
    }
    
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

    const todayIdx = new Date().getDay();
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
    syncDirty('gallery');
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
function saveStickiesToStorage() {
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
    const now = new Date();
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
    updateTimerDisplay('study');
    updateTimerDisplay('break');
    updateSwDisplay();
    renderTasks();
    renderStickies();
    renderGallery();
    renderDashboard();
    renderImageLibrary();
    renderToday();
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

function todayKey() { return DAY_KEYS[new Date().getDay()]; }

function todayDateLabel() {
    try {
        return new Date().toLocaleDateString(localeTag(), { weekday: 'long', day: 'numeric', month: 'long' });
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
    let total = Number(studyStats.daily && studyStats.daily[new Date().getDay()]) || 0;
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

function todayTaskRow(task) {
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
                <span class="today-name">${escapeHtml(task.name)}</span>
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

function renderToday() {
    const list = document.getElementById('today-list');
    if (!list) return;
    const dateEl = document.getElementById('today-date');
    if (dateEl) dateEl.innerText = todayDateLabel();

    const key = todayKey();
    const todays = tasks.filter(task => task && task.location === key);
    list.innerHTML = '';
    manualOpenFor = null; // the rows (and any inline entry under them) are rebuilt

    if (!todays.length) {
        const empty = document.createElement('div');
        empty.className = 'today-empty';
        empty.innerHTML = `
            <div class="today-empty-icon">🌤️</div>
            <h3>${escapeHtml(t('today.emptyTitle'))}</h3>
            <p>${escapeHtml(t('today.emptyBody'))}</p>`;
        list.appendChild(empty);
        updateTodayTotal();
        renderTodayPanel();
        return;
    }

    SUBJECTS.forEach(subject => {
        const group = todays.filter(task => (SUBJECTS.indexOf(task.subject) >= 0 ? task.subject : 'other') === subject);
        if (!group.length) return;
        group.sort((a, b) => (a.checked ? 1 : 0) - (b.checked ? 1 : 0));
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
   Cloud sync (Firebase Firestore) — mobile ⇄ laptop
   ------------------------------------------------------------
   Local-first: localStorage stays the truth the app runs on.
   Firestore mirrors it and pushes other devices' changes back.
   Documents (each one small enough to stay under the 1 MB limit):
     sync/main            { tasks, stats, stickies }  — each {v, ts}
     canvas/<1|2|3>       { v: dataUrl, ts }
     gallery/<boardId>    { v: board, ts }
     images/<imageId>     { v: image, ts }
   ============================================================ */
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
    const LOCAL_TS_KEY = 'studySyncTs';
    const FORCE_KEY = 'studySyncForcePush';
    const MAX_IMG_CHARS = 700000;   // ~700 KB of base64 in a single-field document
    const BOARD_RAW_CHARS = 620000; // a board carries two images, so it gets two budgets
    const BOARD_THUMB_CHARS = 150000;

    let db = null, uid = null;
    let started = false, firstSyncDone = false;
    let mode = 'boot';
    let localTs = readJSON(LOCAL_TS_KEY, {});
    let pushedTs = {};      // key -> ts we wrote (used to ignore our own echo)
    let appliedTs = {};     // key -> ts we applied from the cloud
    let dirtySet = {};
    let flushTimer = null, maxTimer = null, flushing = false, flushAgain = false;
    let pendingRemote = {}; // key -> {value, ts} held back while a local timer runs
    let knownGallery = {}, knownImages = {};
    let deletingGallery = {}, deletingImages = {};
    let listenersOn = false;
    let applyingRemote = false;

    /* ---------- tiny storage helpers ---------- */
    function readJSON(k, d) { try { const v = localStorage.getItem(k); return v ? JSON.parse(v) : d; } catch (e) { return d; } }
    function lsGet(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }
    function lsSet(k, v) { try { localStorage.setItem(k, v); return true; } catch (e) { return false; } }
    function nowTs() { return Date.now(); }

    function readStickies(i) {
        const raw = lsGet('studyStickies_' + i) || (i === 1 ? lsGet('studyStickies') : null);
        try { const a = raw ? JSON.parse(raw) : []; return Array.isArray(a) ? a : []; } catch (e) { return []; }
    }

    /* ---------- the sync pill ---------- */
    const PILL_KEYS = { boot: 'sync.boot', syncing: 'sync.syncing', synced: 'sync.synced', offline: 'sync.offline', error: 'sync.error' };
    function setMode(next) {
        mode = next;
        const pill = document.getElementById('sync-pill');
        const label = document.getElementById('sync-label');
        if (pill) pill.setAttribute('data-state', next);
        if (label) {
            const key = PILL_KEYS[next] || 'sync.boot';
            label.setAttribute('data-i18n', key);
            label.textContent = (typeof t === 'function') ? t(key) : next;
        }
    }

    /* ---------- what a key means ---------- */
    function valueOf(key) {
        if (key === 'tasks') return tasks;
        if (key === 'stats') return studyStats;
        if (key === 'stickies') return { '1': readStickies(1), '2': readStickies(2), '3': readStickies(3) };
        if (key === 'prefs') return { theme: lsGet('studyTheme') === 'dark' ? 'dark' : 'light', lang: lsGet('studyLang') === 'ar' ? 'ar' : 'en' };
        if (key.indexOf('canvas') === 0) return lsGet('studyCanvas_' + key.slice(6));
        if (key === 'gallery') return savedBoards;
        if (key === 'images') return savedImages;
        return null;
    }

    /* tasks never travel as "running" — a timer belongs to the device that started it */
    function tasksForCloud() {
        return (Array.isArray(tasks) ? tasks : []).map(function (t) {
            const copy = Object.assign({}, t);
            copy.timerRunning = false;
            copy.lastTick = null;
            copy.sessionStart = null;
            return copy;
        });
    }

    /* ---------- image size guard (keeps every document under 1 MB) ---------- */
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

    /* ---------- change detection from the app ---------- */
    function dirty(kind, key) {
        if (applyingRemote) return;
        const stamp = nowTs();
        const mark = function (k) { dirtySet[k] = true; localTs[k] = stamp; };
        if (kind === 'canvas') { mark('canvas' + (key || 1)); }
        else if (kind === 'gallery') { mark('gallery'); }
        else if (kind === 'images') { mark('images'); }
        else if (kind === 'tasks' || kind === 'stats' || kind === 'stickies' || kind === 'prefs') { mark(kind); }
        else return;
        persistLocalTs();
        scheduleFlush();
    }

    function persistLocalTs() { lsSet(LOCAL_TS_KEY, JSON.stringify(localTs)); }

    function scheduleFlush() {
        if (flushTimer) clearTimeout(flushTimer);
        flushTimer = setTimeout(function () { flushTimer = null; flush(); }, 2500);
        if (!maxTimer) maxTimer = setTimeout(function () { maxTimer = null; if (flushTimer) { clearTimeout(flushTimer); flushTimer = null; } flush(); }, 15000);
        if (mode === 'synced') setMode(navigator.onLine ? 'syncing' : 'offline');
    }

    /* ---------- pushing ---------- */
    function pushMainField(field, ts) {
        const patch = {};
        patch[field] = { v: field === 'tasks' ? tasksForCloud() : valueOf(field), ts: ts };
        return db.collection(MAIN_COL).doc(MAIN_DOC).set(patch, { merge: true }).then(function () { pushedTs[field] = ts; });
    }

    function pushCanvas(i, ts) {
        const data = valueOf('canvas' + i);
        if (typeof data !== 'string' || !data.length) return Promise.resolve();
        return fitPayload(data, MAX_IMG_CHARS).then(function (small) {
            if (!small) return null;
            return db.collection(CANVAS_COL).doc(String(i)).set({ v: small, ts: ts }, { merge: true })
                .then(function () { pushedTs['canvas' + i] = ts; });
        });
    }

    function pushGalleryItem(board, ts) {
        if (!board || board.id == null) return Promise.resolve();
        const copy = Object.assign({}, board);
        // raw (restores the board) and img (the gallery thumbnail) share one 1 MB document
        return fitPayload(copy.raw || copy.img, BOARD_RAW_CHARS).then(function (smallRaw) {
            if (smallRaw) { if (copy.raw) copy.raw = smallRaw; else copy.img = smallRaw; }
            return fitPayload(copy.img, BOARD_THUMB_CHARS).then(function (smallImg) {
                if (smallImg) copy.img = smallImg;
                if (JSON.stringify(copy).length > 900000) return null;
                return db.collection(GALLERY_COL).doc(String(board.id)).set({ v: copy, ts: ts }, { merge: true })
                    .then(function () { pushedTs['gallery:' + board.id] = ts; });
            });
        });
    }

    function pushImageItem(im, ts) {
        if (!im || !im.id) return Promise.resolve();
        return fitPayload(im.dataUrl, MAX_IMG_CHARS).then(function (small) {
            const copy = Object.assign({}, im);
            if (small) copy.dataUrl = small;
            return db.collection(IMAGES_COL).doc(String(im.id)).set({ v: copy, ts: ts }, { merge: true })
                .then(function () { pushedTs['image:' + im.id] = ts; });
        });
    }

    function pushCollection(kind, ts) {
        const isGallery = kind === 'gallery';
        const col = isGallery ? GALLERY_COL : IMAGES_COL;
        const list = isGallery ? (savedBoards || []) : (savedImages || []);
        const known = isGallery ? knownGallery : knownImages;
        const deleting = isGallery ? deletingGallery : deletingImages;
        const idOf = function (it) { return String(isGallery ? it.id : it.id); };
        const jobs = [];

        list.forEach(function (it) {
            if (!it || it.id == null) return;
            const id = idOf(it);
            const cloudTs = known[id] ? Number(known[id]) || 0 : 0;
            const localItemTs = Number(it.ts) || 0;
            // only write when this item is newer than what the cloud already holds
            if (cloudTs && localItemTs && localItemTs <= cloudTs) return;
            jobs.push(isGallery ? pushGalleryItem(it, ts) : pushImageItem(it, ts));
        });

        // drop documents for items deleted here
        const present = {};
        list.forEach(function (it) { if (it && it.id != null) present[idOf(it)] = true; });
        Object.keys(known).forEach(function (id) {
            if (!present[id]) {
                jobs.push(db.collection(col).doc(id).delete().then(function () { delete known[id]; }).catch(function () {}));
            }
        });
        Object.keys(deleting).forEach(function (id) { delete deleting[id]; });

        return Promise.all(jobs).then(function () { pushedTs[kind] = ts; });
    }

    function flush() {
        if (!db) return Promise.resolve();
        if (flushing) { flushAgain = true; return Promise.resolve(); }
        const keys = Object.keys(dirtySet);
        if (!keys.length) return Promise.resolve();
        if (!navigator.onLine) { setMode('offline'); return Promise.resolve(); }

        flushing = true;
        setMode('syncing');
        const ts = nowTs();
        const jobs = [];

        ['tasks', 'stats', 'stickies', 'prefs'].forEach(function (f) {
            if (dirtySet[f]) { delete dirtySet[f]; jobs.push(pushMainField(f, ts)); }
        });
        [1, 2, 3].forEach(function (i) {
            const k = 'canvas' + i;
            if (dirtySet[k]) { delete dirtySet[k]; jobs.push(pushCanvas(i, ts)); }
        });
        ['gallery', 'images'].forEach(function (k) {
            if (dirtySet[k]) { delete dirtySet[k]; jobs.push(pushCollection(k, ts)); }
        });

        return Promise.all(jobs.map(function (p) { return p.catch(function (e) { return { __err: e }; }); }))
            .then(function (results) {
                let failed = null, permission = false;
                results.forEach(function (r) { if (r && r.__err) { failed = r.__err; if (isPermErr(r.__err)) permission = true; } });
                flushing = false;
                if (failed) {
                    // keep the failed work queued for the next attempt
                    keys.forEach(function (k) { dirtySet[k] = true; });
                    setMode(permission ? 'error' : (navigator.onLine ? 'syncing' : 'offline'));
                    if (!permission) scheduleRetry();
                } else {
                    persistLocalTs();
                    setMode(Object.keys(dirtySet).length ? 'syncing' : 'synced');
                }
                if (flushAgain) { flushAgain = false; flush(); }
            });
    }

    let retryTimer = null;
    function scheduleRetry() {
        if (retryTimer) return;
        retryTimer = setTimeout(function () { retryTimer = null; if (Object.keys(dirtySet).length) flush(); }, 20000);
    }

    /* ---------- pulling ---------- */
    function isPermErr(e) {
        const c = (e && (e.code || e.message)) || '';
        return String(c).indexOf('permission-denied') >= 0 || String(c).indexOf('insufficient permissions') >= 0;
    }

    function timerRunning() { return (tasks || []).some(function (t) { return t && t.timerRunning; }); }

    function applyTasks(value, ts) {
        if (!Array.isArray(value)) return;
        if (timerRunning()) { pendingRemote.tasks = { value: value, ts: ts }; return; }
        // the newest cloud version this device has seen or written: anything it
        // created after that moment is work the incoming copy never had
        const cutoff = Math.max(Number(appliedTs.tasks) || 0, Number(pushedTs.tasks) || 0);
        const res = reconcile(tasks, value, cutoff);
        tasks = res.list;
        normalizeTasks();
        lsSet('studyTasks', JSON.stringify(tasks));
        appliedTs.tasks = ts;
        try { renderTasks(); updateProgress(); renderToday(); } catch (e) {}
        // work this device did that the incoming copy never had goes back up
        if (res.added > 0) { dirtySet.tasks = true; scheduleFlush(); }
    }

    function applyStats(value, ts) {
        if (!value || typeof value !== 'object') return;
        studyStats = value;
        normalizeStats();
        lsSet('studyStats', JSON.stringify(studyStats));
        appliedTs.stats = ts;
        try { renderDashboard(); } catch (e) {}
    }

    function applyStickies(value, ts) {
        if (!value || typeof value !== 'object') return;
        const cutoff = Math.max(Number(appliedTs.stickies) || 0, Number(pushedTs.stickies) || 0);
        let added = 0;
        [1, 2, 3].forEach(function (i) {
            const remoteArr = Array.isArray(value[String(i)]) ? value[String(i)] : [];
            const res = reconcile(readStickies(i), remoteArr, cutoff);
            added += res.added;
            lsSet('studyStickies_' + i, JSON.stringify(res.list));
            if (i === 1) lsSet('studyStickies', JSON.stringify(res.list));
            if (i === currentBoardIndex) { savedStickies = res.list; }
        });
        appliedTs.stickies = ts;
        try { renderStickies(); } catch (e) {}
        if (added > 0) { dirtySet.stickies = true; scheduleFlush(); }
    }

    function applyPrefs(value, ts) {
        if (!value || typeof value !== 'object') return;
        appliedTs.prefs = ts;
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

    function applyCanvas(i, dataUrl, ts) {
        if (typeof dataUrl !== 'string' || !dataUrl.length) return;
        lsSet('studyCanvas_' + i, dataUrl);
        appliedTs['canvas' + i] = ts;
        if (i === currentBoardIndex && canvas && ctx && !isDrawing) {
            const img = new Image();
            img.onload = function () {
                try {
                    ctx.clearRect(0, 0, canvas.width, canvas.height);
                    ctx.drawImage(img, 0, 0);
                    updateMainCanvasImage();
                } catch (e) {}
            };
            img.src = dataUrl;
        }
    }

    function applyGalleryItem(id, board, ts) {
        if (!board || board.id == null) return;
        const idx = (savedBoards || []).findIndex(function (b) { return String(b.id) === String(id); });
        if (idx >= 0) {
            const localItemTs = Number(savedBoards[idx].ts) || 0;
            if (localItemTs && Number(board.ts) && Number(board.ts) <= localItemTs) { appliedTs['gallery:' + id] = ts; return; }
            savedBoards[idx] = board;
        } else {
            savedBoards.push(board);
        }
        savedBoards.sort(function (a, b) { return (Number(b.ts) || 0) - (Number(a.ts) || 0); });
        lsSet('savedBoards', JSON.stringify(savedBoards));
        appliedTs['gallery:' + id] = ts;
        try { renderGallery(); } catch (e) {}
    }

    function applyImageItem(id, im, ts) {
        if (!im || !im.id) return;
        const idx = (savedImages || []).findIndex(function (x) { return String(x.id) === String(id); });
        if (idx >= 0) {
            const localItemTs = Number(savedImages[idx].ts) || 0;
            if (localItemTs && Number(im.ts) && Number(im.ts) <= localItemTs) { appliedTs['image:' + id] = ts; return; }
            savedImages[idx] = im;
        } else {
            savedImages.unshift(im);
        }
        while (savedImages.length > 20) savedImages.pop();
        lsSet('studyImages', JSON.stringify(savedImages));
        appliedTs['image:' + id] = ts;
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

    function attachListeners() {
        if (listenersOn) return;
        listenersOn = true;

        db.collection(MAIN_COL).doc(MAIN_DOC).onSnapshot(function (snap) {
            if (!snap || !snap.exists) { firstSyncDone = true; updateModeFromQueue(); return; }
            const data = snap.data() || {};
            ['tasks', 'stats', 'stickies', 'prefs'].forEach(function (f) {
                const cell = data[f];
                if (!cell || typeof cell !== 'object') return;
                const ts = Number(cell.ts) || 0;
                if (!ts) return;
                if (ts <= (pushedTs[f] || 0) || ts <= (appliedTs[f] || 0)) return;
                if (f === 'tasks') applyTasks(cell.v, ts);
                else if (f === 'stats') applyStats(cell.v, ts);
                else if (f === 'prefs') applyPrefs(cell.v, ts);
                else applyStickies(cell.v, ts);
            });
            firstSyncDone = true;
            updateModeFromQueue();
        }, onSnapshotError);

        [1, 2, 3].forEach(function (i) {
            db.collection(CANVAS_COL).doc(String(i)).onSnapshot(function (snap) {
                if (!snap || !snap.exists) return;
                const d = snap.data() || {};
                const ts = Number(d.ts) || 0;
                if (!ts || ts <= (pushedTs['canvas' + i] || 0) || ts <= (appliedTs['canvas' + i] || 0)) return;
                applyCanvas(i, d.v, ts);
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
                const ts = Number(d.ts) || 0;
                knownGallery[id] = ts;
                if (ts <= (pushedTs['gallery:' + id] || 0) || ts <= (appliedTs['gallery:' + id] || 0)) return;
                applyGalleryItem(id, d.v, ts);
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
                const ts = Number(d.ts) || 0;
                knownImages[id] = ts;
                if (ts <= (pushedTs['image:' + id] || 0) || ts <= (appliedTs['image:' + id] || 0)) return;
                applyImageItem(id, d.v, ts);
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

    /* ---------- first run: push, adopt, or merge ---------- */
    function hasLocalData() {
        return (Array.isArray(tasks) && tasks.length > 0)
            || (Array.isArray(savedBoards) && savedBoards.length > 0)
            || (Array.isArray(savedImages) && savedImages.length > 0)
            || (studyStats && (Number(studyStats.totalSec) > 0 || Number(studyStats.streak) > 0))
            || [1, 2, 3].some(function (i) { return readStickies(i).length > 0; })
            || [1, 2, 3].some(function (i) { return !!lsGet('studyCanvas_' + i); });
    }

    function mergeById(localArr, remoteArr, pick) {
        const byId = {}, order = [];
        (localArr || []).forEach(function (it) {
            if (!it || it.id == null) return;
            const k = String(it.id);
            if (byId[k] === undefined) order.push(k);
            byId[k] = it;
        });
        (remoteArr || []).forEach(function (it) {
            if (!it || it.id == null) return;
            const k = String(it.id);
            if (byId[k] === undefined) { order.push(k); byId[k] = it; }
            else byId[k] = pick(byId[k], it);
        });
        return order.map(function (k) { return byId[k]; });
    }

    function mergeStats(localS, remoteS, remoteNewer) {
        if (!localS) return remoteS;
        if (!remoteS) return localS;
        const out = Object.assign({}, remoteNewer ? remoteS : localS);
        const num = function (o, k) { return Number(o && o[k]) || 0; };
        out.totalSec = Math.max(num(localS, 'totalSec'), num(remoteS, 'totalSec'));
        out.streak = Math.max(num(localS, 'streak'), num(remoteS, 'streak'));
        out.bestStreak = Math.max(num(localS, 'bestStreak'), num(remoteS, 'bestStreak'), out.streak);
        const d1 = localS.lastStudyDate ? new Date(localS.lastStudyDate).getTime() : 0;
        const d2 = remoteS.lastStudyDate ? new Date(remoteS.lastStudyDate).getTime() : 0;
        out.lastStudyDate = d1 >= d2 ? localS.lastStudyDate : remoteS.lastStudyDate;
        out.subjectTotal = {};
        out.subjectWeek = {};
        SUBJECTS.forEach(function (s) {
            out.subjectTotal[s] = Math.max(num(localS.subjectTotal, s), num(remoteS.subjectTotal, s));
            out.subjectWeek[s] = Math.max(num(localS.subjectWeek, s), num(remoteS.subjectWeek, s));
        });
        out.daily = num(localS, 'totalSec') >= num(remoteS, 'totalSec') ? localS.daily : remoteS.daily;
        return out;
    }

    async function pushAll(ts) {
        ['tasks', 'stats', 'stickies', 'prefs', 'canvas1', 'canvas2', 'canvas3', 'gallery', 'images'].forEach(function (k) {
            dirtySet[k] = true; localTs[k] = ts;
        });
        persistLocalTs();
        await flush();
    }

    async function adoptRemote(remote) {
        const ts = nowTs();
        if (remote.tasks && remote.tasks.v) applyTasks(remote.tasks.v, Number(remote.tasks.ts) || ts);
        if (remote.stats && remote.stats.v) applyStats(remote.stats.v, Number(remote.stats.ts) || ts);
        if (remote.stickies && remote.stickies.v) applyStickies(remote.stickies.v, Number(remote.stickies.ts) || ts);
        if (remote.prefs && remote.prefs.v) applyPrefs(remote.prefs.v, Number(remote.prefs.ts) || ts);
    }

    /* an item's own age: tasks and stickies carry it inside the id, boards and images in .ts */
    function itemTs(it) {
        if (!it || it.id == null) return 0;
        const m = /(\d{10,})/.exec(String(it.id));
        if (m) return Number(m[1]) || 0;
        return Number(it.ts) || 0;
    }

    /* Which side is the newer picture of the same list?
       The newer side already reflects deletions, so it wins; anything the other
       side created after that moment is still kept, because the winner never saw it. */
    function mergeLists(localArr, remoteArr, locTs, cloudTs, mergeDuplicate) {
        const local = Array.isArray(localArr) ? localArr.filter(function (x) { return x && x.id != null; }) : [];
        const remote = Array.isArray(remoteArr) ? remoteArr.filter(function (x) { return x && x.id != null; }) : [];
        const seen = {};
        const out = [];
        const add = function (it) {
            const k = String(it.id);
            if (seen[k]) return false;
            seen[k] = true;
            out.push(it);
            return true;
        };
        const extrasAfter = function (list, cutoff) {
            list.forEach(function (it) { const t = itemTs(it); if (!t || t > cutoff) add(it); });
        };

        if (!locTs) {
            // first run of sync on this device: keep both sides, lose nothing
            local.forEach(function (it) { add(it); });
            remote.forEach(function (it) {
                const k = String(it.id);
                if (seen[k]) {
                    if (mergeDuplicate) {
                        const idx = out.findIndex(function (x) { return String(x.id) === k; });
                        if (idx >= 0) out[idx] = mergeDuplicate(out[idx], it);
                    }
                    return;
                }
                add(it);
            });
        } else if (locTs > cloudTs) {
            local.forEach(add);
            extrasAfter(remote, locTs);
        } else {
            remote.forEach(add);
            extrasAfter(local, cloudTs);
        }
        return out;
    }

    /* live updates: the incoming copy is the newer picture, so it wins.
       Anything this device created after it last saw the cloud is kept on top,
       because the other device could not have seen it yet. */
    const CONFLICT_WINDOW = 60000; // an item this fresh may simply not have reached the other device yet

    function keepLocal(it, lastCloud) {
        const t = itemTs(it);
        if (!t) return true;                       // cannot date it: never drop it
        if (t > lastCloud) return true;            // created after the newest cloud copy we know
        if (t > nowTs() - CONFLICT_WINDOW) return true; // created moments ago, maybe mid-flight
        return false;                              // older than both: the other copy really removed it
    }

    function reconcile(localArr, remoteArr, lastCloud) {
        const out = [];
        const seen = {};
        (Array.isArray(remoteArr) ? remoteArr : []).forEach(function (it) {
            if (!it || it.id == null) return;
            const k = String(it.id);
            if (seen[k]) return;
            seen[k] = true;
            out.push(it);
        });
        let added = 0;
        (Array.isArray(localArr) ? localArr : []).forEach(function (it) {
            if (!it || it.id == null) return;
            const k = String(it.id);
            if (seen[k]) return;
            if (keepLocal(it, lastCloud)) { seen[k] = true; out.push(it); added++; }
        });
        return { list: out, added: added };
    }

    async function mergeWithRemote(remote) {
        const ts = nowTs();
        const remoteTs = function (f) { return Number(remote[f] && remote[f].ts) || 0; };
        const taskMerge = function (l, r) {
            const base = Object.assign({}, (Number(r.timeSec) || 0) > (Number(l.timeSec) || 0) ? r : l);
            base.timeSec = Math.max(Number(l.timeSec) || 0, Number(r.timeSec) || 0);
            base.commitSec = Math.min(base.timeSec, Math.max(Number(l.commitSec) || 0, Number(r.commitSec) || 0));
            return base;
        };

        // tasks
        if (remote.tasks && Array.isArray(remote.tasks.v)) {
            const merged = mergeLists(tasks, remote.tasks.v, Number(localTs.tasks) || 0, remoteTs('tasks'), taskMerge);
            if (merged.length || (tasks || []).length) {
                tasks = merged;
                normalizeTasks();
                lsSet('studyTasks', JSON.stringify(tasks));
                try { renderTasks(); updateProgress(); renderToday(); } catch (e) {}
            }
        }

        // stats: keep the most advanced numbers from either side
        if (remote.stats && remote.stats.v) {
            studyStats = mergeStats(studyStats, remote.stats.v, remoteTs('stats') > (localTs.stats || 0));
            normalizeStats();
            lsSet('studyStats', JSON.stringify(studyStats));
            try { renderDashboard(); } catch (e) {}
        }

        // stickies: same rules, per board
        if (remote.stickies && remote.stickies.v) {
            [1, 2, 3].forEach(function (i) {
                const localArr = readStickies(i);
                const remoteArr = Array.isArray(remote.stickies.v[String(i)]) ? remote.stickies.v[String(i)] : [];
                if (!remoteArr.length && !localArr.length) return;
                const union = mergeLists(localArr, remoteArr, Number(localTs.stickies) || 0, remoteTs('stickies'), function (l, r) { return r; });
                lsSet('studyStickies_' + i, JSON.stringify(union));
                if (i === 1) lsSet('studyStickies', JSON.stringify(union));
                if (i === currentBoardIndex) savedStickies = union;
            });
            try { renderStickies(); } catch (e) {}
        }

        // interface settings: the cloud wins on a device that never chose for itself
        if (remote.prefs && remote.prefs.v) {
            const locP = Number(localTs.prefs) || 0;
            const remP = remoteTs('prefs');
            if (!locP || remP > locP) applyPrefs(remote.prefs.v, remP || ts);
        }

        // canvas: take the cloud copy only when this device has none,
        // or when we can prove the cloud one is newer
        for (let i = 1; i <= 3; i++) {
            const doc = await db.collection(CANVAS_COL).doc(String(i)).get({ source: 'server' }).catch(function () { return null; });
            if (!doc || !doc.exists) continue;
            const d = doc.data() || {};
            const rts = Number(d.ts) || 0;
            const lts = Number(localTs['canvas' + i]) || 0;
            const localCanvas = lsGet('studyCanvas_' + i);
            if (!localCanvas || (lts > 0 && rts > lts)) applyCanvas(i, d.v, rts);
        }

        // gallery + images: same deletion-aware rules as the lists above
        const gsnap = await db.collection(GALLERY_COL).get({ source: 'server' }).catch(function () { return null; });
        if (gsnap) {
            const cloudBoards = [];
            let newest = 0;
            gsnap.forEach(function (doc) {
                const d = doc.data() || {};
                const dt = Number(d.ts) || 0;
                newest = Math.max(newest, dt);
                knownGallery[String(doc.id)] = dt;
                appliedTs['gallery:' + doc.id] = dt;
                if (d.v) cloudBoards.push(d.v);
            });
            const merged = mergeLists(savedBoards, cloudBoards, Number(localTs.gallery) || 0, newest, function (l, r) {
                return (Number(r.ts) || 0) > (Number(l.ts) || 0) ? r : l;
            });
            merged.sort(function (a, b) { return (Number(b.ts) || 0) - (Number(a.ts) || 0); });
            while (merged.length > 12) merged.pop();
            if (JSON.stringify(merged) !== JSON.stringify(savedBoards)) {
                savedBoards = merged;
                lsSet('savedBoards', JSON.stringify(savedBoards));
                try { renderGallery(); } catch (e) {}
            }
        }
        const isnap = await db.collection(IMAGES_COL).get({ source: 'server' }).catch(function () { return null; });
        if (isnap) {
            const cloudImages = [];
            let newest = 0;
            isnap.forEach(function (doc) {
                const d = doc.data() || {};
                const dt = Number(d.ts) || 0;
                newest = Math.max(newest, dt);
                knownImages[String(doc.id)] = dt;
                appliedTs['image:' + doc.id] = dt;
                if (d.v) cloudImages.push(d.v);
            });
            const merged = mergeLists(savedImages, cloudImages, Number(localTs.images) || 0, newest, function (l, r) {
                return (Number(r.ts) || 0) > (Number(l.ts) || 0) ? r : l;
            });
            while (merged.length > 20) merged.pop();
            if (JSON.stringify(merged) !== JSON.stringify(savedImages)) {
                savedImages = merged;
                lsSet('studyImages', JSON.stringify(savedImages));
                try { renderImageLibrary(); } catch (e) {}
            }
        }

        // keep a copy of what the merge started from, in the cloud, before anything is overwritten
        savePreMergeBackup();

        // push the result back up
        await pushAll(ts);
    }

    function savePreMergeBackup() {
        try {
            const payload = {
                tasks: tasks, stats: studyStats, prefs: valueOf('prefs'),
                stickies: { '1': readStickies(1), '2': readStickies(2), '3': readStickies(3) },
                ts: nowTs(), device: deviceLabel()
            };
            if (JSON.stringify(payload).length > 700000) return;
            db.collection(MAIN_COL).doc(BACKUP_DOC).set(payload, { merge: true }).catch(function () {});
        } catch (e) {}
    }

    function deviceLabel() {
        try { return (navigator.userAgent || '').slice(0, 120); } catch (e) { return 'device'; }
    }

    /* ---------- boot ---------- */
    function initFirebase() {
        if (typeof firebase === 'undefined' || !firebase.initializeApp) return Promise.resolve(false);
        try {
            firebase.initializeApp(FIREBASE_CONFIG);
            db = firebase.firestore();
        } catch (e) { db = null; return Promise.resolve(false); }

        const persist = (db && db.enablePersistence)
            ? Promise.resolve().then(function () { return db.enablePersistence({ synchronizeTabs: true }); }).catch(function () {})
            : Promise.resolve();
        const signIn = (firebase.auth)
            ? Promise.resolve().then(function () { return firebase.auth().signInAnonymously(); })
                .then(function (cred) { uid = cred && cred.user ? cred.user.uid : null; })
                .catch(function () { /* anonymous sign-in not enabled: try the rules as they are */ })
            : Promise.resolve();
        return Promise.all([persist, signIn]).then(function () { return !!db; }).catch(function () { return !!db; });
    }

    async function boot() {
        if (started) return;
        started = true;
        setMode(navigator.onLine ? 'syncing' : 'offline');

        const ok = await initFirebase();
        if (!ok) { setMode('offline'); return; }

        let remote = null, reachable = false;
        try {
            const snap = await db.collection(MAIN_COL).doc(MAIN_DOC).get({ source: 'server' });
            reachable = true;
            remote = (snap && snap.exists) ? (snap.data() || {}) : null;
        } catch (e) {
            if (isPermErr(e)) { setMode('error'); }
            else setMode(navigator.onLine ? 'syncing' : 'offline');
        }

        const force = lsGet(FORCE_KEY) === '1';
        try {
            if (force) {
                lsSet(FORCE_KEY, '');
                await pushAll(nowTs());
            } else if (reachable && !remote) {
                if (hasLocalData()) await pushAll(nowTs());
            } else if (reachable && remote && !hasLocalData()) {
                await adoptRemote(remote);
            } else if (reachable && remote) {
                await mergeWithRemote(remote);
            }
        } catch (e) {
            if (isPermErr(e)) setMode('error');
        }

        attachListeners();
        firstSyncDone = true;
        updateModeFromQueue();
    }

    /* ---------- app lifecycle ---------- */
    function onVisible() {
        if (!document.hidden) { updateModeFromQueue(); if (Object.keys(dirtySet).length) flush(); }
        else { if (Object.keys(dirtySet).length) flush(); }
    }
    window.addEventListener('online', function () { setMode('syncing'); flush(); updateModeFromQueue(); });
    window.addEventListener('offline', function () { setMode('offline'); });
    document.addEventListener('visibilitychange', onVisible);
    window.addEventListener('pagehide', function () { if (Object.keys(dirtySet).length) flush(); });

    // a remote task list held back while a timer runs is applied as soon as it stops
    setInterval(function () {
        if (pendingRemote.tasks && !timerRunning()) {
            const held = pendingRemote.tasks;
            pendingRemote.tasks = null;
            applyTasks(held.value, held.ts);
        }
    }, 5000);

    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', function () { setTimeout(boot, 300); });
    else setTimeout(boot, 300);

    return {
        dirty: dirty,
        state: function () { return mode; },
        flush: flush,
        forcePush: function () { lsSet(FORCE_KEY, '1'); },
        pushAll: pushAll
    };
})();
