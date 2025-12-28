# 📚 מדריך מפורט לבניית פרויקט Helpdesk

## 🎯 מטרת הפרויקט
בניית אפליקציית React לניהול פניות (Helpdesk) עם 3 סוגי משתמשים:
- **Customer** - פותח טיקטים ורואה רק את הטיקטים שלו
- **Agent** - רואה טיקטים שהוקצו אליו ויכול לעדכן סטטוס
- **Admin** - רואה הכל, מקצה טיקטים, מנהל סטטוסים ודחיפויות

---

## 📋 שלב 1: הורדת והפעלת השרת

### 1.1 הורדת השרת מ-GitHub
```powershell
# פתחי PowerShell והריצי:
cd "c:\Users\user1\Desktop\אליששש\תכנות\ריאקט\פרויקט שלב אחר שלב"
git clone https://github.com/sarataber/helpdesk-api.git
```

### 1.2 התקנת תלויות והפעלת השרת
```powershell
cd helpdesk-api
npm install
npm run build
npm run dev
```

✅ **בדיקה:** השרת אמור לרוץ על `http://localhost:4000`

### 1.3 בדיקת Swagger
1. פתחי דפדפן
2. גלשי ל: `http://localhost:4000/docs`
3. אמורה להיפתח עמוד Swagger עם רשימת כל ה-endpoints

### 1.4 משתמשי ברירת מחדל (כבר קיימים בשרת!)
| אימייל | סיסמה | תפקיד |
|--------|-------|-------|
| admin@example.com | password | admin |
| agent@example.com | password | agent |
| customer@example.com | password | customer |

---

## 📋 שלב 2: יצירת פרויקט React

### 2.1 יצירת פרויקט חדש עם Vite
```powershell
# חזרי לתיקייה הראשית
cd "c:\Users\user1\Desktop\אליששש\תכנות\ריאקט\פרויקט שלב אחר שלב"

# צרי פרויקט React חדש
npm create vite@latest helpdesk-client -- --template react

# עברי לתיקיית הפרויקט
cd helpdesk-client

# התקיני תלויות
npm install
```

### 2.2 התקנת ספריות נדרשות
```powershell
# React Router לניתוב
npm install react-router-dom

# Redux Toolkit לניהול State
npm install @reduxjs/toolkit react-redux

# Axios לקריאות API
npm install axios

# ספריות נוספות שימושיות
npm install jwt-decode
```

### 2.3 הרצת הפרויקט (לבדיקה)
```powershell
npm run dev
```
✅ **בדיקה:** אפליקציית React אמורה לעלות על `http://localhost:5173`

---

## 📋 שלב 3: מבנה תיקיות

צרי את המבנה הבא בתיקיית `src`:

```
src/
├── assets/              # תמונות ואייקונים
├── components/          # קומפוננטות משותפות
│   ├── common/         # כפתורים, טפסים, לודר
│   ├── layout/         # Header, Sidebar, Footer
│   └── ticket/         # קומפוננטות של טיקטים
├── pages/              # דפים
│   ├── auth/          # Login, Register
│   ├── dashboard/     # Dashboard
│   ├── tickets/       # TicketList, TicketDetail, NewTicket
│   └── NotFound.jsx   # דף 404
├── services/           # קריאות API
│   ├── api.js         # Axios instance
│   └── ticketService.js
├── store/              # Redux
│   ├── slices/        # authSlice, ticketSlice
│   └── store.js       # Redux store
├── utils/              # פונקציות עזר
│   ├── ProtectedRoute.jsx  # Route Guard
│   └── constants.js        # קבועים
├── App.jsx             # קומפוננטת ראשית
└── main.jsx            # נקודת כניסה
```

---

## 📋 שלב 4: בניית המערכת - סדר ביצוע

### 4.1 הגדרת Axios ו-API Service
**קובץ:** `src/services/api.js`

```javascript
import axios from 'axios';

const api = axios.create({
  baseURL: 'http://localhost:4000',
  headers: {
    'Content-Type': 'application/json'
  }
});

// Interceptor להוספת Token לכל בקשה
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

export default api;
```

### 4.2 הגדרת Redux Store
**קובץ:** `src/store/store.js`

```javascript
import { configureStore } from '@reduxjs/toolkit';
import authReducer from './slices/authSlice';
import ticketReducer from './slices/ticketSlice';

export const store = configureStore({
  reducer: {
    auth: authReducer,
    tickets: ticketReducer,
  },
});
```

### 4.3 יצירת Auth Slice
**קובץ:** `src/store/slices/authSlice.js`

```javascript
import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import api from '../../services/api';
import { jwtDecode } from 'jwt-decode';

// Login async action
export const login = createAsyncThunk(
  'auth/login',
  async ({ email, password }, { rejectWithValue }) => {
    try {
      const response = await api.post('/auth/login', { email, password });
      const { token } = response.data;
      
      // שמירת Token ב-localStorage
      localStorage.setItem('token', token);
      
      // פענוח Token לקבלת פרטי משתמש
      const decoded = jwtDecode(token);
      return { token, user: decoded };
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Login failed');
    }
  }
);

const authSlice = createSlice({
  name: 'auth',
  initialState: {
    token: localStorage.getItem('token') || null,
    user: null,
    isLoading: false,
    error: null,
  },
  reducers: {
    logout: (state) => {
      state.token = null;
      state.user = null;
      localStorage.removeItem('token');
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(login.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(login.fulfilled, (state, action) => {
        state.isLoading = false;
        state.token = action.payload.token;
        state.user = action.payload.user;
      })
      .addCase(login.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload;
      });
  },
});

export const { logout } = authSlice.actions;
export default authSlice.reducer;
```

### 4.4 יצירת Protected Route
**קובץ:** `src/utils/ProtectedRoute.jsx`

```javascript
import { Navigate } from 'react-router-dom';
import { useSelector } from 'react-redux';

const ProtectedRoute = ({ children, allowedRoles }) => {
  const { token, user } = useSelector((state) => state.auth);

  // אם אין token - הפנה ל-login
  if (!token) {
    return <Navigate to="/login" replace />;
  }

  // אם יש דרישה לתפקיד מסוים ולמשתמש אין אותו
  if (allowedRoles && !allowedRoles.includes(user?.role)) {
    return <Navigate to="/dashboard" replace />;
  }

  return children;
};

export default ProtectedRoute;
```

### 4.5 הגדרת Routes ב-App.jsx
**קובץ:** `src/App.jsx`

```javascript
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { useSelector } from 'react-redux';

// Pages
import Login from './pages/auth/Login';
import Dashboard from './pages/dashboard/Dashboard';
import TicketList from './pages/tickets/TicketList';
import TicketDetail from './pages/tickets/TicketDetail';
import NewTicket from './pages/tickets/NewTicket';
import NotFound from './pages/NotFound';

// Components
import ProtectedRoute from './utils/ProtectedRoute';

function App() {
  const { token } = useSelector((state) => state.auth);

  return (
    <BrowserRouter>
      <Routes>
        {/* Public routes */}
        <Route path="/login" element={token ? <Navigate to="/dashboard" /> : <Login />} />
        
        {/* Protected routes */}
        <Route
          path="/dashboard"
          element={
            <ProtectedRoute>
              <Dashboard />
            </ProtectedRoute>
          }
        />
        
        <Route
          path="/tickets"
          element={
            <ProtectedRoute>
              <TicketList />
            </ProtectedRoute>
          }
        />
        
        <Route
          path="/tickets/:id"
          element={
            <ProtectedRoute>
              <TicketDetail />
            </ProtectedRoute>
          }
        />
        
        <Route
          path="/tickets/new"
          element={
            <ProtectedRoute allowedRoles={['customer']}>
              <NewTicket />
            </ProtectedRoute>
          }
        />
        
        {/* Default & 404 */}
        <Route path="/" element={<Navigate to="/dashboard" />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
```

### 4.6 עטיפת App ב-Redux Provider
**קובץ:** `src/main.jsx`

```javascript
import React from 'react';
import ReactDOM from 'react-dom/client';
import { Provider } from 'react-redux';
import { store } from './store/store';
import App from './App';
import './index.css';

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <Provider store={store}>
      <App />
    </Provider>
  </React.StrictMode>
);
```

---

## 📋 שלב 5: בניית דפי המערכת

### 5.1 דף Login
**קובץ:** `src/pages/auth/Login.jsx`

```javascript
import { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { login } from '../../store/slices/authSlice';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { isLoading, error } = useSelector((state) => state.auth);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const result = await dispatch(login({ email, password }));
    if (login.fulfilled.match(result)) {
      navigate('/dashboard');
    }
  };

  return (
    <div className="login-container">
      <h2>Helpdesk - התחברות</h2>
      <form onSubmit={handleSubmit}>
        <input
          type="email"
          placeholder="אימייל"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />
        <input
          type="password"
          placeholder="סיסמה"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />
        <button type="submit" disabled={isLoading}>
          {isLoading ? 'מתחבר...' : 'התחבר'}
        </button>
        {error && <p className="error">{error}</p>}
      </form>
      
      <div className="demo-users">
        <h4>משתמשי דמו:</h4>
        <p>Admin: admin@example.com / password</p>
        <p>Agent: agent@example.com / password</p>
        <p>Customer: customer@example.com / password</p>
      </div>
    </div>
  );
};

export default Login;
```

### 5.2 דף Dashboard
**קובץ:** `src/pages/dashboard/Dashboard.jsx`

```javascript
import { useSelector } from 'react-redux';
import { Link } from 'react-router-dom';

const Dashboard = () => {
  const { user } = useSelector((state) => state.auth);

  const getRoleMessage = () => {
    switch (user?.role) {
      case 'admin':
        return 'ברוך הבא, מנהל! יש לך גישה מלאה למערכת.';
      case 'agent':
        return 'ברוך הבא, נציג! תוכל לראות ולטפל בטיקטים שהוקצו לך.';
      case 'customer':
        return 'ברוך הבא! תוכל לפתוח ולעקוב אחר הטיקטים שלך.';
      default:
        return 'ברוך הבא למערכת Helpdesk!';
    }
  };

  return (
    <div className="dashboard">
      <h1>לוח בקרה</h1>
      <p>{getRoleMessage()}</p>
      
      <div className="dashboard-actions">
        <Link to="/tickets" className="btn">
          הצג טיקטים
        </Link>
        
        {user?.role === 'customer' && (
          <Link to="/tickets/new" className="btn btn-primary">
            פתח טיקט חדש
          </Link>
        )}
      </div>
    </div>
  );
};

export default Dashboard;
```

---

## 📋 שלב 6: עבודה עם טיקטים

### 6.1 יצירת Ticket Service
**קובץ:** `src/services/ticketService.js`

```javascript
import api from './api';

export const ticketService = {
  // קבלת כל הטיקטים
  getAllTickets: async () => {
    const response = await api.get('/tickets');
    return response.data;
  },

  // קבלת טיקט ספציפי
  getTicketById: async (id) => {
    const response = await api.get(`/tickets/${id}`);
    return response.data;
  },

  // יצירת טיקט חדש
  createTicket: async (ticketData) => {
    const response = await api.post('/tickets', ticketData);
    return response.data;
  },

  // עדכון טיקט
  updateTicket: async (id, updates) => {
    const response = await api.patch(`/tickets/${id}`, updates);
    return response.data;
  },

  // קבלת תגובות לטיקט
  getComments: async (ticketId) => {
    const response = await api.get(`/tickets/${ticketId}/comments`);
    return response.data;
  },

  // הוספת תגובה
  addComment: async (ticketId, content) => {
    const response = await api.post(`/tickets/${ticketId}/comments`, { content });
    return response.data;
  },

  // קבלת סטטוסים
  getStatuses: async () => {
    const response = await api.get('/statuses');
    return response.data;
  },

  // קבלת דחיפויות
  getPriorities: async () => {
    const response = await api.get('/priorities');
    return response.data;
  },
};
```

### 6.2 יצירת Ticket Slice
**קובץ:** `src/store/slices/ticketSlice.js`

```javascript
import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { ticketService } from '../../services/ticketService';

// Fetch tickets
export const fetchTickets = createAsyncThunk(
  'tickets/fetchTickets',
  async (_, { rejectWithValue }) => {
    try {
      return await ticketService.getAllTickets();
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Failed to fetch tickets');
    }
  }
);

const ticketSlice = createSlice({
  name: 'tickets',
  initialState: {
    tickets: [],
    currentTicket: null,
    isLoading: false,
    error: null,
  },
  reducers: {
    clearCurrentTicket: (state) => {
      state.currentTicket = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchTickets.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(fetchTickets.fulfilled, (state, action) => {
        state.isLoading = false;
        state.tickets = action.payload;
      })
      .addCase(fetchTickets.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload;
      });
  },
});

export const { clearCurrentTicket } = ticketSlice.actions;
export default ticketSlice.reducer;
```

---

## 📋 שלב 7: עיצוב בסיסי

**קובץ:** `src/index.css`

```css
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

body {
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Roboto', sans-serif;
  direction: rtl;
  background: #f5f5f5;
}

.btn {
  padding: 10px 20px;
  background: #007bff;
  color: white;
  border: none;
  border-radius: 5px;
  cursor: pointer;
  text-decoration: none;
  display: inline-block;
}

.btn:hover {
  background: #0056b3;
}

.btn-primary {
  background: #28a745;
}

.btn-primary:hover {
  background: #218838;
}

.error {
  color: red;
  margin-top: 10px;
}

.loading {
  text-align: center;
  padding: 20px;
  font-size: 18px;
  color: #666;
}
```

---

## 🎯 סדר ביצוע מומלץ

1. ✅ **הורד והרץ את השרת** - ודא שהוא עובד ב-Swagger
2. ✅ **צור פרויקט React** - התקן תלויות
3. ✅ **הגדר Redux** - store, authSlice
4. ✅ **הגדר API service** - axios instance
5. ✅ **בנה דף Login** - התחברות עם JWT
6. ✅ **בנה Protected Routes** - Route Guards
7. ✅ **בנה Dashboard** - מסך פתיחה
8. ✅ **בנה רשימת טיקטים** - עם סינון לפי role
9. ✅ **בנה פרטי טיקט** - תגובות ועדכונים
10. ✅ **בנה יצירת טיקט** - ל-customer
11. ✅ **עיצוב ו-UX** - לודרים, שגיאות
12. ✅ **בדיקות** - כל התפקידים
13. ✅ **README** - תיעוד הפרויקט

---

## 📞 קישורים חשובים

- **שרת (backend):** http://localhost:4000
- **Swagger API Docs:** http://localhost:4000/docs
- **React App (frontend):** http://localhost:5173

---

## 💡 טיפים

1. **תמיד וודאי שהשרת רץ** לפני שמריצים את React
2. **השתמשי בכלי הפיתוח** של הדפדפן (F12) לבדיקת שגיאות
3. **בדקי את ה-Network tab** כדי לראות את הבקשות ל-API
4. **שמרי את ה-token** ב-localStorage לשמירת התחברות
5. **השתמשי ב-Redux DevTools** לניפוי באגים

בהצלחה! 🚀
