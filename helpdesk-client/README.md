# 🎫 Helpdesk Client - מערכת ניהול טיקטים# React + TypeScript + Vite



מערכת ניהול טיקטים מקצועית עם תמיכה בשלושה תפקידים: לקוח, נציג ומנהל.This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.



## 📋 תוכן ענייניםCurrently, two official plugins are available:



- [תיאור הפרויקט](#תיאור-הפרויקט)- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Babel](https://babeljs.io/) (or [oxc](https://oxc.rs) when used in [rolldown-vite](https://vite.dev/guide/rolldown)) for Fast Refresh

- [טכנולוגיות](#טכנולוגיות)- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

- [התקנה והרצה](#התקנה-והרצה)

- [משתמשי Demo](#משתמשי-demo)## React Compiler

- [יכולות המערכת](#יכולות-המערכת)

- [מבנה הפרויקט](#מבנה-הפרויקט)The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

- [API Endpoints](#api-endpoints)

## Expanding the ESLint configuration

---

If you are developing a production application, we recommend updating the configuration to enable type-aware lint rules:

## 🎯 תיאור הפרויקט

```js

מערכת Helpdesk מלאה המאפשרת ניהול טיקטים עם שלושה סוגי משתמשים:export default defineConfig([

- **לקוח (Customer)** - יוצר טיקטים ועוקב אחריהם  globalIgnores(['dist']),

- **נציג (Agent)** - מטפל בטיקטים ומעדכן סטטוסים  {

- **מנהל (Admin)** - מנהל את המערכת, מקצה נציגים ומגדיר סטטוסים ודחיפויות    files: ['**/*.{ts,tsx}'],

    extends: [

---      // Other configs...



## 🛠️ טכנולוגיות      // Remove tseslint.configs.recommended and replace with this

      tseslint.configs.recommendedTypeChecked,

### Frontend      // Alternatively, use this for stricter rules

- **React 18+** - ספריית UI      tseslint.configs.strictTypeChecked,

- **TypeScript** - Type Safety      // Optionally, add this for stylistic rules

- **Redux Toolkit** - ניהול State      tseslint.configs.stylisticTypeChecked,

- **React Router v6** - ניווט

- **Axios** - קריאות HTTP      // Other configs...

- **Vite** - Build Tool    ],

- **CSS3** - עיצוב עם תמיכה RTL    languageOptions: {

      parserOptions: {

### Backend        project: ['./tsconfig.node.json', './tsconfig.app.json'],

- **Node.js** - סביבת Runtime        tsconfigRootDir: import.meta.dirname,

- **Express** - שרת HTTP      },

- **SQLite3** - בסיס נתונים      // other options...

- **JWT** - אימות    },

- **TypeScript** - Type Safety  },

])

---```



## 🚀 התקנה והרצהYou can also install [eslint-plugin-react-x](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-x) and [eslint-plugin-react-dom](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-dom) for React-specific lint rules:



### דרישות מקדימות```js

- Node.js 18+ // eslint.config.js

- npm או yarnimport reactX from 'eslint-plugin-react-x'

import reactDom from 'eslint-plugin-react-dom'

### התקנת השרת (Backend)

export default defineConfig([

```bash  globalIgnores(['dist']),

cd helpdesk-api  {

npm install    files: ['**/*.{ts,tsx}'],

npm run build    extends: [

npm start      // Other configs...

```      // Enable lint rules for React

      reactX.configs['recommended-typescript'],

השרת ירוץ על: `http://localhost:4000`      // Enable lint rules for React DOM

      reactDom.configs.recommended,

### איפוס בסיס הנתונים (אופציונלי)    ],

    languageOptions: {

```bash      parserOptions: {

cd helpdesk-api        project: ['./tsconfig.node.json', './tsconfig.app.json'],

node scripts/reset_db.js        tsconfigRootDir: import.meta.dirname,

```      },

      // other options...

### התקנת הלקוח (Frontend)    },

  },

```bash])

cd helpdesk-client```

npm install
npm run dev
```

האפליקציה תרוץ על: `http://localhost:5173`

---

## 👥 משתמשי Demo

המערכת מגיעה עם 3 משתמשים מוכנים לשימוש:

| תפקיד | אימייל | סיסמה |
|-------|--------|-------|
| 👨‍💼 Admin | `admin@example.com` | `password` |
| 🎧 Agent | `agent@example.com` | `password` |
| 👤 Customer | `customer@example.com` | `password` |

---

## ✨ יכולות המערכת

### 🔐 מערכת אימות (Authentication)

- **התחברות מאובטחת** עם JWT
- **שמירת Session** עם localStorage
- **התנתקות** ומחיקת Token
- **הגנה על נתיבים** - גישה רק למשתמשים מחוברים
- **בקרת גישה מבוססת תפקידים** (RBAC)

---

### 👤 יכולות לקוח (Customer)

#### ✅ צפייה וניהול טיקטים
- **צפייה בטיקטים שלי** - רק הטיקטים שהלקוח יצר
- **סינון חכם** - הצגה אוטומטית של הטיקטים הרלוונטיים
- **פרטי טיקט מלאים** - נושא, תיאור, סטטוס, דחיפות, נציג מטפל

#### 📝 יצירת טיקטים חדשים
- **טופס יצירה קל לשימוש**
- שדות:
  - נושא (חובה)
  - תיאור מפורט (חובה)
  - רמת דחיפות (נמוכה/בינונית/גבוהה)
- **ולידציה** - בדיקת שדות חובה
- **הודעות משוב** - הצלחה או שגיאה

#### 💬 מערכת הערות
- **הוספת הערות** לטיקטים
- **צפייה בהערות** של נציגים
- **תצוגה ברורה** - שם המגיב, תפקיד, תאריך
- **עדכונים בזמן אמת** - התרעשות אוטומטית

#### 📊 Dashboard אישי
- **סיכום מצב טיקטים**
- **גישה מהירה** ליצירת טיקט חדש
- **סטטיסטיקות** (אופציונלי)

---

### 🎧 יכולות נציג (Agent)

#### 📋 ניהול טיקטים
- **צפייה בכל הטיקטים המוקצים אליו**
- **סינון וחיפוש** טיקטים
- **עדכון סטטוס טיקט**:
  - חדש (New)
  - בטיפול (In Progress)
  - ממתין למידע (Waiting for Info)
  - נסגר (Closed)
- **שינוי רמת דחיפות**

#### 💬 תקשורת עם לקוחות
- **הוספת הערות** לטיקטים
- **מענה לשאלות** ובירורים
- **עדכון סטטוס** התקדמות

#### 📊 Dashboard נציג
- **טיקטים שלי** - רק מה שמוקצה אליו
- **גישה מהירה** לטיקטים דחופים
- **סטטוס כללי** של העבודה

---

### 👨‍💼 יכולות מנהל (Admin)

#### 🔧 ניהול מערכת מלא

##### 1. ניהול טיקטים
- **צפייה בכל הטיקטים** במערכת
- **הקצאת נציגים** לטיקטים
- **שינוי סטטוס ודחיפות**
- **ביטול הקצאה** (Unassign)
- **צפייה בכל ההערות**

##### 2. ניהול סטטוסים (Statuses)
- **הוספת סטטוסים חדשים**
- **צפייה ברשימת סטטוסים קיימים**
- **ממשק ידידותי** עם טפסים
- **עדכון מיידי** - סטטוסים חדשים זמינים מיד

##### 3. ניהול דחיפויות (Priorities)
- **הוספת רמות דחיפות חדשות**
- **צפייה ברשימת דחיפויות קיימות**
- **ניהול גמיש** של סולם הדחיפות
- **אינטגרציה מלאה** עם מערכת הטיקטים

##### 4. הקצאת משאבים
- **הקצאת טיקטים לנציגים**
- **ניהול עומס עבודה**
- **שינוי הקצאות** בקלות

#### 📊 Dashboard מנהל
- **סקירה כללית** של כל המערכת
- **גישה מהירה** לניהול סטטוסים ודחיפויות
- **סטטיסטיקות** (כל הטיקטים)

---

## 🎨 תכונות UI/UX

### עיצוב מודרני
- **ממשק נקי ואינטואיטיבי**
- **תמיכה מלאה ב-RTL** (עברית)
- **Responsive Design** - מתאים לכל המסכים
- **צבעים עקביים** - Gradient סגול-כחול
- **אייקונים ברורים**

### חוויית משתמש
- **Breadcrumbs** - ניווט ברור
- **Loading States** - Spinners בטעינה
- **הודעות משוב** - Success/Error
- **טפסים מאוששים** - Validation
- **כפתורים אינטואיטיביים**

### נגישות
- **ניגודיות גבוהה**
- **כפתורים גדולים**
- **פונטים קריאים**
- **הודעות שגיאה ברורות**

---

## 📁 מבנה הפרויקט

```
helpdesk-client/
├── src/
│   ├── components/
│   │   └── layout/
│   │       ├── Header.tsx          # כותרת עם תפריט ניווט
│   │       └── Header.css
│   ├── pages/
│   │   ├── auth/
│   │   │   ├── Login.tsx           # דף התחברות
│   │   │   └── Login.css
│   │   ├── dashboard/
│   │   │   ├── Dashboard.tsx       # לוח בקרה מותאם לתפקיד
│   │   │   └── Dashboard.css
│   │   ├── tickets/
│   │   │   ├── TicketList.tsx      # רשימת טיקטים
│   │   │   ├── TicketList.css
│   │   │   ├── NewTicket.tsx       # יצירת טיקט חדש
│   │   │   ├── NewTicket.css
│   │   │   ├── TicketDetail.tsx    # פרטי טיקט + הערות
│   │   │   └── TicketDetail.css
│   │   ├── admin/
│   │   │   ├── ManageStatuses.tsx  # ניהול סטטוסים
│   │   │   ├── ManageStatuses.css
│   │   │   ├── ManagePriorities.tsx # ניהול דחיפויות
│   │   │   └── ManagePriorities.css
│   │   └── NotFound.tsx            # דף 404
│   ├── services/
│   │   ├── api.ts                  # Axios instance עם interceptors
│   │   └── ticketService.ts        # פונקציות API לטיקטים
│   ├── store/
│   │   ├── store.ts                # Redux Store
│   │   └── slices/
│   │       ├── authSlice.ts        # State אימות
│   │       └── ticketSlice.ts      # State טיקטים
│   ├── utils/
│   │   └── ProtectedRoute.tsx      # Route Guard
│   ├── App.tsx                     # מערכת הניווט
│   ├── main.tsx                    # Entry Point
│   └── index.css                   # Global Styles
├── package.json
├── tsconfig.json
├── vite.config.ts
└── README.md
```

---

## 🔌 API Endpoints

### Authentication
```
POST   /auth/login        # התחברות
```

### Tickets
```
GET    /tickets           # קבלת כל הטיקטים (מסונן לפי תפקיד)
GET    /tickets/:id       # פרטי טיקט ספציפי
POST   /tickets           # יצירת טיקט חדש (customer)
PATCH  /tickets/:id       # עדכון טיקט (status, priority, assigned_to)
DELETE /tickets/:id       # מחיקת טיקט
```

### Comments
```
GET    /tickets/:id/comments  # כל ההערות של טיקט
POST   /tickets/:id/comments  # הוספת הערה חדשה
```

### Statuses
```
GET    /statuses          # רשימת סטטוסים
POST   /statuses          # יצירת סטטוס חדש (admin)
```

### Priorities
```
GET    /priorities        # רשימת דחיפויות
POST   /priorities        # יצירת דחיפות חדשה (admin)
```

### Users
```
GET    /users             # רשימת משתמשים (לצורך הקצאה)
```

---

## 🔒 אבטחה

### JWT Authentication
- **Token מאובטח** עם חתימה דיגיטלית
- **תוקף מוגבל** - expiration time
- **שמירה ב-localStorage** - persistent session
- **הוספה אוטומטית** לכל בקשה דרך Axios Interceptor

### Authorization
- **בדיקת תפקיד** - Role-Based Access Control
- **Protected Routes** - ניתוב מוגן
- **Server-side validation** - כל בקשה מאומתת בשרת

### Best Practices
- **הצפנת סיסמאות** (bcrypt)
- **Prepared Statements** - מניעת SQL Injection
- **CORS מוגדר**
- **Error Handling** מקיף

---

## 🎓 מושגים טכניים

### Redux Toolkit
- **Store מרכזי** - מקור אמת אחד
- **Slices** - חלוקה לוגית של State
- **Async Thunks** - פעולות אסינכרוניות
- **Type Safety** - TypeScript מלא

### React Router
- **Declarative Routing** - הגדרת נתיבים ב-JSX
- **Dynamic Routes** - `:id` parameters
- **Protected Routes** - guards מותאמים אישית
- **Redirects** - ניווט אוטומטי

### Axios Interceptors
- **Request Interceptor** - הוספת Authorization header
- **Response Interceptor** - טיפול ב-401 errors
- **Clean Architecture** - הפרדה בין login ל-authenticated requests

---

## 🐛 Debug

### Redux DevTools
התקן את התוסף Redux DevTools בדפדפן לניטור State:
- צפייה ב-State בזמן אמת
- מעקב אחר Actions
- Time Travel Debugging

### React Developer Tools
התקן את React DevTools לניטור קומפוננטות:
- עץ קומפוננטות
- Props ו-State
- Performance profiling

---

## 📝 רישיון

פרויקט לימודי - ללא רישיון מסחרי

---

## 👨‍💻 פותח

פרויקט שלב אחר שלב לתרגול React, Redux, TypeScript ו-Backend Integration

---

## 🆘 תמיכה

אם נתקלת בבעיות:
1. בדוק שהשרת רץ על פורט 4000
2. בדוק שה-Client רץ על פורט 5173
3. ודא שבסיס הנתונים אותחל (reset_db.js)
4. בדוק את ה-Console לשגיאות
5. בדוק את ה-Network tab לבקשות שנכשלות

---

**תהנה מהפרויקט! 🎉**
