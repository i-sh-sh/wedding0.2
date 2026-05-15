# מערכת הזמנה לחתונה - ישראל ונעה 💍
## מדריך הקמה מאפס

---

### מה יש פה

אתר הזמנה לחתונה עם:
- דף הזמנה לאורחים (Hero, פרטים, מפה, Waze, RSVP)
- לוח ניהול (סטטיסטיקות, ייבוא/ייצוא אקסל, דדליין)
- בסיס נתונים Neon Postgres (מובנה ב-Vercel, חינם)

### מבנה הפרויקט

```
wedding-vercel/
├── api/
│   ├── _db.js          ← חיבור Postgres
│   ├── init.js         ← יצירת טבלאות (אוטומטי)
│   ├── guests.js       ← API אורחים
│   └── settings.js     ← API הגדרות
├── public/
│   ├── index.html      ← האפליקציה
│   └── images/         ← תמונות
├── package.json
├── vercel.json
└── .gitignore
```

---

## שלב 1: חשבון GitHub (דקה אחת)

אם אין לך חשבון GitHub:
1. לך ל-[github.com](https://github.com) ולחץ **Sign up**
2. בחר שם משתמש, אימייל, סיסמה
3. אשר את האימייל

## שלב 2: צור Repository חדש (דקה אחת)

1. ב-GitHub לחץ על **+** למעלה → **New repository**
2. שם: `wedding` (או כל שם שתרצה)
3. סמן **Private** (פרטי - רק אתה רואה את הקוד)
4. לחץ **Create repository**

## שלב 3: העלה את הקבצים (3 דקות)

### אפשרות א' - דרך הממשק של GitHub (הכי פשוט):

1. ב-Repository החדש לחץ **uploading an existing file**
2. גרור את **כל הקבצים והתיקיות** מתוך תיקיית `wedding-vercel` לתוך החלון
   - ודא שאתה רואה: `api/`, `public/`, `package.json`, `vercel.json`, `.gitignore`
3. למטה כתוב "Initial commit" ולחץ **Commit changes**

### אפשרות ב' - דרך Git CLI (למי שמכיר):

```bash
cd wedding-vercel
git init
git add .
git commit -m "Initial commit"
git remote add origin https://github.com/YOUR_USERNAME/wedding.git
git branch -M main
git push -u origin main
```

## שלב 4: חשבון Vercel + חיבור הפרויקט (3 דקות)

1. לך ל-[vercel.com](https://vercel.com) ולחץ **Sign Up**
2. בחר **Continue with GitHub** (זה הכי פשוט)
3. אשר גישה ל-GitHub
4. ב-Dashboard לחץ **Add New** → **Project**
5. תראה את ה-Repository `wedding` - לחץ **Import**
6. **אל תשנה שום הגדרה** - Vercel יזהה אוטומטית את המבנה
7. לחץ **Deploy**

⏳ חכה דקה - Vercel יבנה ויעלה את האתר. תקבל כתובת כמו `wedding-xyz.vercel.app`

## שלב 5: הוסף בסיס נתונים Neon (3 דקות)

זה השלב הכי חשוב - בלי זה האתר לא ישמור נתונים.

1. ב-Vercel Dashboard, לחץ על הפרויקט שלך
2. לך ל-**Storage** (בתפריט העליון)
3. לחץ **Create Database**
4. בחר **Neon** → **Neon Serverless Postgres**
5. לחץ **Continue** → בחר **Free tier**
6. בחר Region: **Frankfurt (eu-central-1)** (הכי קרוב לישראל)
7. לחץ **Create**
8. Neon ישאל לאיזה פרויקט לחבר → בחר את `wedding`
9. לחץ **Connect**

✅ Vercel יכניס אוטומטית את `DATABASE_URL` ל-Environment Variables

## שלב 6: Redeploy (חצי דקה)

אחרי שחיברת את Neon, חייבים לעשות deploy מחדש כדי שה-API יראה את ה-DATABASE_URL:

1. ב-Vercel Dashboard → הפרויקט → **Deployments**
2. ליד ה-deployment האחרון, לחץ על **⋮** (שלוש נקודות) → **Redeploy**
3. לחץ **Redeploy** בחלון שנפתח

## שלב 7: בדיקה! (דקה אחת)

1. **פתח את האתר**: לחץ על **Visit** ב-Vercel Dashboard
   - אמור לראות את דף ההזמנה עם תמונת השקיעה, שמות, ספירה לאחור
2. **בדוק את לוח הניהול**: הוסף `/?admin=true` לסוף הכתובת
   - אמור לראות סטטיסטיקות, הגדרות, טבלת אורחים

### אם רואים "חסר חיבור לבסיס נתונים":
- ודא שעשית את שלב 5 (Neon) ושלב 6 (Redeploy)
- בדוק ב-Vercel → Settings → Environment Variables שיש `DATABASE_URL`

---

## שימוש יומיומי

### לאורחים - שלח להם את הקישור הרגיל:
```
https://wedding-xyz.vercel.app
```

### לך (ניהול) - הוסף ?admin=true:
```
https://wedding-xyz.vercel.app/?admin=true
```

### ייבוא רשימת מוזמנים:
1. בלוח ניהול לחץ **📄 הורד תבנית**
2. פתח את הקובץ ב-Excel, מלא שם + טלפון לכל מוזמן
3. שמור, חזור ללוח ניהול, לחץ **📥 ייבוא מאקסל**

### לפני החתונה:
כשהדדליין מתקרב → לחץ **📞 מי שלא ענו** → מקבל קובץ Excel להתקשרות

---

## דומיין מותאם (אופציונלי)

אם קניתם דומיין (כמו `israel-noa.co.il`):
1. Vercel → הפרויקט → **Settings** → **Domains**
2. הוסף את הדומיין
3. עדכן DNS אצל הספק לפי ההוראות של Vercel

---

## עלויות

| שירות | עלות |
|--------|-------|
| Vercel (Hobby) | חינם |
| Neon Postgres (Free tier) | חינם |
| GitHub (Private repo) | חינם |
| **סה"כ** | **₪0** |
