# Property Management System - Frontend Prototype

A fully interactive, responsive frontend prototype for a comprehensive Property Management System built with React, TypeScript, and Tailwind CSS.

## 🚀 Features

### ✅ Complete Authentication System
- **Login Page** with validation and demo credentials
- **Forgot Password Flow** (3-step process)
- **Reset Password** with strength requirements
- Protected routes with role-based access

### 👥 User Management (Super Admin Only)
- **Users List** with search, filters, and pagination
- **Add User Modal** with role-specific fields
- **Edit User Modal** with property assignments
- **View User Details** with complete information
- **Delete Confirmation** with safety checks
- **5 User Roles:**
  - Super Admin (Purple badge)
  - General Manager (Blue badge)
  - Reservation Manager (Teal badge)
  - Owner (Green badge)
  - Staff (Gray badge)

### 🎨 Design Features
- Modern, clean, minimal design system
- Fully responsive (mobile, tablet, desktop)
- Smooth animations and transitions
- Role-specific badge colors
- Dark sidebar with modern aesthetics
- Beautiful gradient backgrounds
- Toast notifications for all actions

### 📱 Responsive Design
- **Mobile (320px+):** Card layouts, hamburger menu, full-width forms
- **Tablet (768px+):** Hybrid layouts, collapsible sidebar
- **Desktop (1024px+):** Full tables, persistent sidebar

## 🔐 Demo Credentials

Use these credentials to test different role experiences:

```
Super Admin:
Email: superadmin@pms.com
Password: admin123

General Manager:
Email: manager@pms.com
Password: manager123

Reservation Manager:
Email: reservations@pms.com
Password: reservations123

Owner:
Email: owner@pms.com
Password: owner123

Staff:
Email: staff@pms.com
Password: staff123
```

## 🛠️ Tech Stack

- **Framework:** React 18 with TypeScript
- **Styling:** Tailwind CSS with custom design system
- **Icons:** Lucide React
- **Routing:** React Router v6
- **State Management:** React Context API
- **Build Tool:** Vite
- **UI Components:** Custom components + shadcn/ui

## 📁 Project Structure

```
src/
├── components/
│   ├── auth/              # Login, ForgotPassword, ResetPassword
│   ├── common/            # Reusable UI components
│   ├── layout/            # Navbar, Sidebar, ProtectedRoute
│   └── users/             # User management components
├── contexts/              # Auth and Toast contexts
├── data/                  # Dummy data and utilities
├── pages/                 # Main page components
└── App.tsx               # Routing configuration
```

## 🎯 Key Implementation Details

### Design System
All colors are defined using HSL in `src/index.css`:
- Primary: Modern Blue
- Success: Green
- Warning: Amber
- Danger: Red
- Role-specific colors for badges

### State Management
- **AuthContext:** Manages authentication state
- **ToastContext:** Handles notification system
- **LocalStorage:** Persists user session

### Dummy Data
- 25+ realistic user records
- 7 property locations
- Role-based property assignments
- Realistic phone numbers and dates

## 🚦 Getting Started

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Start development server:**
   ```bash
   npm run dev
   ```

3. **Access the app:**
   Open [http://localhost:8080](http://localhost:8080)

4. **Login:**
   Use any of the demo credentials above

## 📋 Available Routes

- `/login` - Login page
- `/forgot-password` - Password recovery
- `/reset-password` - Set new password
- `/dashboard` - Dashboard home (all roles)
- `/users` - User management (super admin only)
- `/properties` - Properties (coming soon)
- `/reservations` - Reservations (coming soon)
- `/reports` - Reports (coming soon)
- `/settings` - Settings (coming soon)

## ✨ Features Showcase

### User Management
- ✅ Real-time search across name, email, phone
- ✅ Filter by role and status
- ✅ Sort by clicking column headers
- ✅ Toggle user status (active/inactive)
- ✅ Pagination with items-per-page selector
- ✅ Role-based property assignment
- ✅ Password setup options (invitation vs manual)
- ✅ Form validation with error messages
- ✅ Confirmation dialogs for destructive actions

### UI/UX
- ✅ Loading states on all async actions
- ✅ Success/error toast notifications
- ✅ Smooth modal animations
- ✅ Hover effects and transitions
- ✅ Empty states for no data
- ✅ Mobile-optimized card layouts
- ✅ Keyboard navigation support

## 🎨 Customization

The design system is highly customizable through:
- `src/index.css` - Color tokens and animations
- `tailwind.config.ts` - Extended theme configuration
- Component variants in button.tsx and other UI components

## 📄 License

This is a prototype/demo project for evaluation purposes.

---

Built with ❤️ using React, TypeScript, and Tailwind CSS
