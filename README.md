# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.


## Folder Structure
WorkPro360/
│
├── client/
│   │
│   ├── public/
│   │   ├── favicon.svg
│   │   └── icons.svg
│   │
│   ├── src/
│   │   │
│   │   ├── assets/
│   │   │   ├── images/
│   │   │   ├── icons/
│   │   │   └── logos/
│   │   │
│   │   ├── components/
│   │   │   ├── common/
│   │   │   │   ├── Header.jsx
│   │   │   │   ├── Sidebar.jsx
│   │   │   │   ├── PageHeader.jsx
│   │   │   │   ├── SearchBar.jsx
│   │   │   │   ├── EmptyState.jsx
│   │   │   │   └── Loading.jsx
│   │   │   │
│   │   │   ├── ui/
│   │   │   │   ├── Button.jsx
│   │   │   │   ├── Input.jsx
│   │   │   │   ├── Select.jsx
│   │   │   │   ├── Modal.jsx
│   │   │   │   ├── Dropdown.jsx
│   │   │   │   ├── Badge.jsx
│   │   │   │   └── Table.jsx
│   │   │   │
│   │   │   ├── forms/
│   │   │   │   ├── FormInput.jsx
│   │   │   ├── FormSelect.jsx
│   │   │   └── FormDatePicker.jsx
│   │   │   │
│   │   │   ├── cards/
│   │   │   │   ├── StatCard.jsx
│   │   │   │   ├── EmployeeCard.jsx
│   │   │   │   └── SummaryCard.jsx
│   │   │   │
│   │   │   └── charts/
│   │   │       ├── AttendanceChart.jsx
│   │   │       ├── EmployeeChart.jsx
│   │   │       └── LeaveChart.jsx
│   │   │
│   │   ├── features/
│   │   │   │
│   │   │   ├── auth/
│   │   │   │   ├── components/
│   │   │   │   │   ├── LoginForm.jsx
│   │   │   │   │   └── ForgotPasswordForm.jsx
│   │   │   │   ├── hooks/
│   │   │   │   │   └── useAuth.js
│   │   │   │   ├── services/
│   │   │   │   │   └── authService.js
│   │   │   │   └── schemas/
│   │   │   │       └── authSchema.js
│   │   │   │
│   │   │   ├── dashboard/
│   │   │   │   ├── components/
│   │   │   │   │   ├── DashboardStats.jsx
│   │   │   │   │   ├── RecentActivity.jsx
│   │   │   │   │   └── AttendanceOverview.jsx
│   │   │   │   └── services/
│   │   │   │       └── dashboardService.js
│   │   │   │
│   │   │   ├── employees/
│   │   │   │   ├── components/
│   │   │   │   │   ├── EmployeeTable.jsx
│   │   │   │   │   ├── EmployeeForm.jsx
│   │   │   │   │   ├── EmployeeCard.jsx
│   │   │   │   │   └── EmployeeProfile.jsx
│   │   │   │   ├── hooks/
│   │   │   │   │   └── useEmployees.js
│   │   │   │   ├── services/
│   │   │   │   │   └── employeeService.js
│   │   │   │   └── schemas/
│   │   │   │       └── employeeSchema.js
│   │   │   │
│   │   │   ├── departments/
│   │   │   │   ├── components/
│   │   │   │   │   ├── DepartmentTable.jsx
│   │   │   │   │   └── DepartmentForm.jsx
│   │   │   │   ├── hooks/
│   │   │   │   │   └── useDepartments.js
│   │   │   │   ├── services/
│   │   │   │   │   └── departmentService.js
│   │   │   │   └── schemas/
│   │   │   │       └── departmentSchema.js
│   │   │   │
│   │   │   ├── designations/
│   │   │   │   ├── components/
│   │   │   │   │   ├── DesignationTable.jsx
│   │   │   │   │   └── DesignationForm.jsx
│   │   │   │   ├── hooks/
│   │   │   │   │   └── useDesignations.js
│   │   │   │   └── services/
│   │   │   │       └── designationService.js
│   │   │   │
│   │   │   ├── attendance/
│   │   │   │   ├── components/
│   │   │   │   │   ├── AttendanceTable.jsx
│   │   │   │   │   ├── AttendanceFilter.jsx
│   │   │   │   │   └── AttendanceSummary.jsx
│   │   │   │   ├── hooks/
│   │   │   │   │   └── useAttendance.js
│   │   │   │   ├── services/
│   │   │   │   │   └── attendanceService.js
│   │   │   │   └── schemas/
│   │   │   │       └── attendanceSchema.js
│   │   │   │
│   │   │   ├── leave/
│   │   │   │   ├── components/
│   │   │   │   │   ├── LeaveTable.jsx
│   │   │   │   │   ├── LeaveForm.jsx
│   │   │   │   │   ├── LeaveBalance.jsx
│   │   │   │   │   └── LeaveApproval.jsx
│   │   │   │   ├── hooks/
│   │   │   │   │   └── useLeave.js
│   │   │   │   ├── services/
│   │   │   │   │   └── leaveService.js
│   │   │   │   └── schemas/
│   │   │   │       └── leaveSchema.js
│   │   │   │
│   │   │   ├── payroll/
│   │   │   │   ├── components/
│   │   │   │   │   ├── PayrollTable.jsx
│   │   │   │   │   ├── PayrollForm.jsx
│   │   │   │   │   ├── SalaryBreakdown.jsx
│   │   │   │   │   └── Payslip.jsx
│   │   │   │   ├── hooks/
│   │   │   │   │   └── usePayroll.js
│   │   │   │   ├── services/
│   │   │   │   │   └── payrollService.js
│   │   │   │   └── schemas/
│   │   │   │       └── payrollSchema.js
│   │   │   │
│   │   │   ├── reports/
│   │   │   │   ├── components/
│   │   │   │   │   ├── ReportFilter.jsx
│   │   │   │   │   └── ReportTable.jsx
│   │   │   │   ├── hooks/
│   │   │   │   │   └── useReports.js
│   │   │   │   └── services/
│   │   │   │       └── reportService.js
│   │   │   │
│   │   │   └── settings/
│   │   │       ├── components/
│   │   │       │   ├── ProfileSettings.jsx
│   │   │       │   ├── OrganizationSettings.jsx
│   │   │       │   └── NotificationSettings.jsx
│   │   │       ├── hooks/
│   │   │       │   └── useSettings.js
│   │   │       └── services/
│   │   │           └── settingsService.js
│   │   │
│   │   ├── pages/
│   │   │   ├── LoginLanding.jsx
│   │   │   ├── Dashboard.jsx
│   │   │   │
│   │   │   ├── Employee.jsx
│   │   │   ├── EmployeeDetails.jsx
│   │   │   ├── AddEmployee.jsx
│   │   │   │
│   │   │   ├── Department.jsx
│   │   │   ├── Designation.jsx
│   │   │   │
│   │   │   ├── Attendance.jsx
│   │   │   ├── AttendanceDetails.jsx
│   │   │   │
│   │   │   ├── Leave.jsx
│   │   │   ├── LeaveRequest.jsx
│   │   │   │
│   │   │   ├── Payroll.jsx
│   │   │   ├── Payslips.jsx
│   │   │   ├── PrintPayslip.jsx
│   │   │   │
│   │   │   ├── Reports.jsx
│   │   │   ├── Settings.jsx
│   │   │   └── NotFound.jsx
│   │   │
│   │   ├── layouts/
│   │   │   ├── Layout.jsx
│   │   │   ├── AuthLayout.jsx
│   │   │   ├── Sidebar.jsx
│   │   │   └── Header.jsx
│   │   │
│   │   ├── hooks/
│   │   │   ├── useDebounce.js
│   │   │   ├── useModal.js
│   │   │   └── usePagination.js
│   │   │
│   │   ├── services/
│   │   │   ├── api.js
│   │   │   └── uploadService.js
│   │   │
│   │   ├── store/
│   │   │   ├── authStore.js
│   │   │   └── appStore.js
│   │   │
│   │   ├── schemas/
│   │   │   └── commonSchema.js
│   │   │
│   │   ├── utils/
│   │   │   ├── formatDate.js
│   │   │   ├── formatCurrency.js
│   │   │   ├── validation.js
│   │   │   └── permissions.js
│   │   │
│   │   ├── constants/
│   │   │   ├── routes.js
│   │   │   ├── roles.js
│   │   │   ├── status.js
│   │   │   └── leaveTypes.js
│   │   │
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── index.css
│   │
│   ├── .env
│   ├── .gitignore
│   ├── eslint.config.js
│   ├── index.html
│   ├── package.json
│   ├── package-lock.json
│   └── README.md
│
└── server/
    ├── controllers/
    ├── routes/
    ├── models/
    ├── services/
    ├── middleware/
    ├── validators/
    ├── utils/
    ├── config/
    ├── app.js
    └── server.js