# Graph Report - PAF-IAST_liabary -- v3 done  (2026-12-18)

## Corpus Check
- 162 files · ~108,112 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 5 file(s) not represented in the graph (top: (none) 3, .prisma 1, .bat 1)

## Summary
- 1276 nodes · 1971 edges · 143 communities (97 shown, 46 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 25 edges (avg confidence: 0.86)
- Token cost: 190,865 input · 6,449 output

## Community Hubs (Navigation)
- app.ts
- Frontend App Routing
- AdminDashboard.tsx
- frontend_student_auth_removal.json
- Registration Steps Spec
- componentsToModify
- uiSpecification
- dependencies
- Backend TypeScript Config
- Frontend App TS Config
- Admin Dashboard & Tabs
- Frontend Dev Dependencies
- BookingModal.tsx
- Frontend Node TS Config
- frontend/package.json
- Simple Tasks Spec
- Booking Types & Time Slots
- Backend Dev Dependencies
- ESLint Configuration
- components.json
- Business Rules & Date Helpers
- Quick Reference - Remove Student Authentication
- Root npm Scripts
- Root Package Config
- Backend Dependencies
- App Structure Spec
- User Registration Flow
- Time Slot Formatting
- Design Tokens
- API Client Modules
- Calendar Logic
- API Test Runner
- MCP Configuration
- Frontend npm Scripts
- Student Registration Feature - Implementation Plan
- Implementation Summary: Student Authentication Removal
- Common Types
- Student Registration Structure
- API Endpoint Spec
- Architecture Overview
- Route Access Spec
- State Management Spec
- Data Tables & Tech Stack
- Account Settings Implementation Plan
- Register Page
- Feature Analysis Guides
- Redesign & Refactor Plans
- frontend/tsconfig.json
- Vercel Configuration
- UI Components Spec
- Booking Rules & Queue
- Nodemon Dependency
- Supertest Dependency
- TS-Jest Dependency
- Express Types
- Jest Types
- Node Types
- Supertest Types
- TypeScript Dependency
- Analysis Flow Paths
- UI Audit & Migration
- Booking Approve Endpoint
- Package Type Config
- Error Diagnosis Flow
- Functionality Analysis Flow
- Delete Week Feature
- Export Week Data Feature
- Weekly Data Management
- Backend Implementation Summary
- Frontend API Fixes
- Clickability & Data Fixes
- Final Implementation Report
- Frontend Fixes Summary
- Port Configuration
- Queue Modal Enhancement
- Read-Only Mode
- Room Management Fixes
- Student Side Improvements
- Design System SaaS
- Layouts Specification
- Login Endpoint
- Health Endpoint
- API Testing Results
- Weekend Skip Logic
- Step-by-Step Procedure: Uncomment Authentication Tokens
- Authentication Temporarily Disabled for Testing
- API Response Documentation - User Lifecycle Testing
- Basic Components (used across pages)
- Queue Modal - Final Fixes
- validationRules
- Deep Codebase Analysis
- Quick Summary
- Student Dashboard Tests
- [Feature Name] - Technical Planning
- 🧪 Testing Guide - Bypass Authentication
- UI Implementation Design
- [Feature-Specific Section Name]
- Testing Checklist
- UI States
- 🚨 Troubleshooting
- react
- registrationNo
- 📊 Testing Checklist
- 🧹 Clearing Authentication
- 🚀 Quick Start (3 Methods)
- 💡 Tips & Tricks
- React + TypeScript + Vite
- AGENTS.md
- Implementation Approach
- Integration Points
- dialog.tsx
- alert-dialog.tsx
- authController.ts
- bookings.ts
- sheet.tsx
- students.ts
- 📋 Testing Flow
- 🎭 Mock Data
- 🎓 Learning Resources
- 📱 Testing on Different Devices
- 📞 Support
- field.tsx
- class-variance-authority
- tailwindcss@^4.1.18
- admin.ts
- rooms.ts
- middleware/auth.ts
- AppError
- GuestContext
- guestData
- seed.ts
- alert.tsx
- GuestForm
- name
- testing
- @fontsource-variable/inter@^5.3.2
- react-dom

## God Nodes (most connected - your core abstractions)
1. `Button()` - 36 edges
2. `react` - 34 edges
3. `cn` - 29 edges
4. `AdminDashboard()` - 28 edges
5. `BookingModal()` - 24 edges
6. `compilerOptions` - 22 edges
7. `compilerOptions` - 21 edges
8. `LoginPage()` - 21 edges
9. `API Response Documentation - User Lifecycle Testing` - 20 edges
10. `express` - 19 edges

## Surprising Connections (you probably didn't know these)
- `6. `src/types/api.ts`` --references--> `Booking`  [INFERRED]
  document/IMPLEMENTATION_SUMMARY.md → frontend/src/types/api.ts
- `Refactoring Plan: Remove Student Auth` --conceptually_related_to--> `Gluestack UI Redesign Plan`  [INFERRED]
  document/REFACTORING_PLAN.md → .trae/documents/gluestack_ui_redesign_plan.md
- `AlertDialogAction()` --calls--> `Button()`  [EXTRACTED]
  frontend/src/components/ui/alert-dialog.tsx → frontend/src/components/ui/button.tsx
- `AlertDialogCancel()` --calls--> `Button()`  [EXTRACTED]
  frontend/src/components/ui/alert-dialog.tsx → frontend/src/components/ui/button.tsx
- `DialogFooter()` --calls--> `Button()`  [EXTRACTED]
  frontend/src/components/ui/dialog.tsx → frontend/src/components/ui/button.tsx

## Import Cycles
- None detected.

## Hyperedges (group relationships)
- **Booking Lifecycle Flow** — system_docs_architecture_bookings, system_docs_architecture_queue_logic, system_docs_api_testing_guide_admin_approve, system_docs_scenarios_auto_movement [EXTRACTED 0.90]
- **Feature Planning and Implementation Flow** — claude_feature_analysis_guide, claude_instructions, claude_docs_flow_summary_instruction [EXTRACTED 0.95]
- **System Business Rules** — system_docs_architecture_weekend_skip, system_docs_scenarios_one_booking_rule, system_docs_architecture_queue_logic [EXTRACTED 0.95]
- **UI Modernization & Redesign** — trae_documents_gluestack_ui_redesign_plan, frontend_audit, frontend_migration_rules, superdesign_init_theme [EXTRACTED 0.95]
- **Library Booking System Design & Architecture** — superdesign_design_system, superdesign_components, superdesign_layouts, superdesign_pages, superdesign_routes [EXTRACTED 1.00]

## Communities (143 total, 46 thin omitted)

### Community 0 - "app.ts"
Cohesion: 0.18
Nodes (11): allowedOrigins, app, getQueueStatus(), errorHandler(), router, router, router, router (+3 more)

### Community 1 - "Frontend App Routing"
Cohesion: 0.06
Nodes (62): @tanstack/react-query@^5.90.16, @testing-library/react@^16.3.3, App(), AppRoutes(), AdminRoute(), AdminRouteProps, CalendarProps, ErrorBoundary (+54 more)

### Community 2 - "AdminDashboard.tsx"
Cohesion: 0.18
Nodes (15): Badge(), badgeVariants, DialogDescription(), Empty(), EmptyDescription(), EmptyHeader(), EmptyMedia(), emptyMediaVariants (+7 more)

### Community 3 - "frontend_student_auth_removal.json"
Cohesion: 0.25
Nodes (7): accessibility, requirements, dependencies, components, packages, description, implementationName

### Community 4 - "Registration Steps Spec"
Cohesion: 0.08
Nodes (30): step1, step1, step2, step1, step2, step3, step4, description (+22 more)

### Community 5 - "componentsToModify"
Cohesion: 0.07
Nodes (28): changes, file, changes, file, changes, file, changes, file (+20 more)

### Community 6 - "uiSpecification"
Cohesion: 0.25
Nodes (8): enabled, storage, trigger, uiSpecification, autosave, buttons, fields, layout

### Community 7 - "dependencies"
Cohesion: 0.07
Nodes (30): dependencies, autoprefixer@^10.4.23, class-variance-authority@^0.7.1, cn@^0.4.0, date-fns@^4.1.0, @hookform/resolvers@^5.2.2, lucide-react@^0.562.0, postcss@^8.5.6 (+22 more)

### Community 8 - "Backend TypeScript Config"
Cohesion: 0.08
Nodes (23): compilerOptions, declaration, declarationMap, emitDecoratorMetadata, esModuleInterop, experimentalDecorators, forceConsistentCasingInFileNames, lib (+15 more)

### Community 9 - "Frontend App TS Config"
Cohesion: 0.08
Nodes (23): compilerOptions, allowImportingTsExtensions, baseUrl, erasableSyntaxOnly, jsx, lib, module, moduleDetection (+15 more)

### Community 10 - "Admin Dashboard & Tabs"
Cohesion: 0.35
Nodes (6): Tabs(), TabsContent(), TabsList(), tabsListVariants, TabsTrigger(), StudentDashboard()

### Community 11 - "Frontend Dev Dependencies"
Cohesion: 0.09
Nodes (21): devDependencies, happy-dom@^20.14.5, @tailwindcss/postcss@^4.1.18, @testing-library/jest-dom@^6.9.1, @testing-library/user-event@^14.6.7, @types/node@^24.10.1, @types/react@^19.2.5, @types/react-dom@^19.2.3 (+13 more)

### Community 12 - "BookingModal.tsx"
Cohesion: 0.13
Nodes (16): clsx@^2.1.1, BookingModal(), StudentFormData, studentFormSchema, InputProps, Label(), Select(), SelectContent() (+8 more)

### Community 13 - "Frontend Node TS Config"
Cohesion: 0.10
Nodes (19): compilerOptions, allowImportingTsExtensions, erasableSyntaxOnly, lib, module, moduleDetection, moduleResolution, noEmit (+11 more)

### Community 14 - "frontend/package.json"
Cohesion: 0.10
Nodes (20): @ark-ui/react@^5.39.2, axios@^1.13.2, framer-motion@^12.25.0, @radix-ui/react-dialog@^1.1.15, @radix-ui/react-dropdown-menu@^2.1.16, @radix-ui/react-popover@^1.1.15, @radix-ui/react-slot@^1.2.4, shadcn@^4.24.1 (+12 more)

### Community 15 - "Simple Tasks Spec"
Cohesion: 0.12
Nodes (15): components, dependencies, description, page, preservedFromExisting, replacedFromSource, sharedLogic, {{sharedModule1}} (+7 more)

### Community 16 - "Booking Types & Time Slots"
Cohesion: 0.15
Nodes (15): 6. `src/types/api.ts`, BookingModalProps, TimeSlotGridProps, ApiResponse, AuthResponse, Booking, BookingFormData, LoginCredentials (+7 more)

### Community 17 - "Backend Dev Dependencies"
Cohesion: 0.15
Nodes (13): devDependencies, jest@^29.7.0, prisma@^5.7.1, ts-node@^10.9.2, @types/bcryptjs@^2.4.6, @types/cors@^2.8.17, @types/jsonwebtoken@^9.0.5, jest (+5 more)

### Community 18 - "ESLint Configuration"
Cohesion: 0.15
Nodes (12): eslint@^9.39.1, @eslint/js@^9.39.1, eslint-plugin-react-hooks@^7.0.1, eslint-plugin-react-refresh@^0.4.24, globals@^16.5.0, typescript-eslint@^8.46.4, eslint, @eslint/js (+4 more)

### Community 19 - "components.json"
Cohesion: 0.09
Nodes (21): aliases, components, hooks, lib, ui, utils, iconLibrary, menuAccent (+13 more)

### Community 20 - "Business Rules & Date Helpers"
Cohesion: 0.30
Nodes (6): validateBookingDate(), getNext3WorkingDays(), isDateInNext3WorkingDays(), isDateInPast(), isWeekend(), isWorkingDay()

### Community 21 - "Quick Reference - Remove Student Authentication"
Cohesion: 0.04
Nodes (45): 1. Data Flow, 2. Validation, 3. Persistence, 4. Security, 📚 ADDITIONAL RESOURCES, Admin Flow, Booking Modal States, 🐛 COMMON ISSUES & FIXES (+37 more)

### Community 22 - "Root npm Scripts"
Cohesion: 0.18
Nodes (11): scripts, build, dev, prisma:generate, prisma:migrate, prisma:studio, seed, start (+3 more)

### Community 23 - "Root Package Config"
Cohesion: 0.20
Nodes (9): author, description, keywords, license, main, name, prisma, seed (+1 more)

### Community 24 - "Backend Dependencies"
Cohesion: 0.20
Nodes (10): dependencies, cors@^2.8.5, dotenv@^16.3.1, express@^4.18.2, jsonwebtoken@^9.0.2, zod@^3.22.4, zod, cors (+2 more)

### Community 25 - "App Structure Spec"
Cohesion: 0.20
Nodes (10): frontend/src/App.tsx, frontend/src/pages/LoginPage.tsx, file_structure, current_state, files_no_change, files_to_modify, changes_needed, status (+2 more)

### Community 26 - "User Registration Flow"
Cohesion: 0.20
Nodes (10): user_registration_flow, step_1, step_2, step_3, step_4, step_5, step_6, step_7 (+2 more)

### Community 27 - "Time Slot Formatting"
Cohesion: 0.24
Nodes (3): TimeSlotGrid(), convertSingleTime(), convertTo12Hour()

### Community 28 - "Design Tokens"
Cohesion: 0.14
Nodes (10): @vitejs/plugin-react@^5.1.1, vitest@^4.1.11, css, __dirname, __filename, RADIUS_TOKENS, SEMANTIC_TOKENS, STATUS_TOKENS (+2 more)

### Community 29 - "API Client Modules"
Cohesion: 0.22
Nodes (7): admin, apiClient, AuthError, bookings, queue, rooms, students

### Community 30 - "Calendar Logic"
Cohesion: 0.36
Nodes (5): Calendar(), getDateClassName(), isDateClickable(), isPastDate(), isWeekend()

### Community 31 - "API Test Runner"
Cohesion: 0.52
Nodes (3): main(), make_request(), save_response()

### Community 32 - "MCP Configuration"
Cohesion: 0.29
Nodes (6): playwright, shadcn, cmd, npx, mcp-remote, @playwright/mcp

### Community 33 - "Frontend npm Scripts"
Cohesion: 0.29
Nodes (7): scripts, build, dev, lint, preview, test, test:watch

### Community 34 - "Student Registration Feature - Implementation Plan"
Cohesion: 0.05
Nodes (42): 📚 Additional Resources, API Integration, Client-Side Validation, Color Scheme, Components Used, 🎯 Current Status, Dependencies (Already Installed), ✅ Error Handling (+34 more)

### Community 35 - "Implementation Summary: Student Authentication Removal"
Cohesion: 0.05
Nodes (41): 1. `src/contexts/AuthContext.tsx`, 1. `src/contexts/StudentContext.tsx`, 2. `src/App.tsx`, 2. `src/components/StudentForm.tsx`, 3. `src/pages/StudentDashboard.tsx`, 4. `src/components/BookingModal.tsx`, 5. `src/lib/api.ts`, 7. `src/pages/LoginPage.tsx` (+33 more)

### Community 36 - "Common Types"
Cohesion: 0.29
Nodes (6): ApiError, FormField, LoadingState, PaginatedResponse, PaginationParams, SelectOption

### Community 37 - "Student Registration Structure"
Cohesion: 0.33
Nodes (5): data_flow, dependencies, runtime, ui, routing

### Community 38 - "API Endpoint Spec"
Cohesion: 0.40
Nodes (5): endpoint, error_action, mutation, success_action, api_integration

### Community 39 - "Architecture Overview"
Cohesion: 0.40
Nodes (5): architecture, layer, overview, pattern, task

### Community 40 - "Route Access Spec"
Cohesion: 0.40
Nodes (5): access, component, path, redirects_to, new_route

### Community 41 - "State Management Spec"
Cohesion: 0.40
Nodes (5): state_management, form_state, mutation_state, routing_state, validation_state

### Community 42 - "Data Tables & Tech Stack"
Cohesion: 0.40
Nodes (5): Bookings Table, Members Table, Rooms Table, Students Table, Backend Tech Stack

### Community 44 - "Register Page"
Cohesion: 0.50
Nodes (4): frontend/src/pages/RegisterPage.tsx, description, ready, status

### Community 45 - "Feature Analysis Guides"
Cohesion: 0.67
Nodes (3): Feature Analysis Guide, Task Analysis & JSON Creation Instructions, Student Authentication Removal Task

### Community 46 - "Redesign & Refactor Plans"
Cohesion: 0.67
Nodes (3): Refactoring Plan: Remove Student Auth, Theme & Design Tokens, Gluestack UI Redesign Plan

### Community 47 - "frontend/tsconfig.json"
Cohesion: 0.33
Nodes (5): compilerOptions, baseUrl, paths, files, references

### Community 49 - "UI Components Spec"
Cohesion: 0.67
Nodes (3): UI Components Specification, Pages Dependency Tree, Routes Configuration

### Community 50 - "Booking Rules & Queue"
Cohesion: 0.67
Nodes (3): API Endpoints, FIFO Queue System, One Booking Per Day Rule

### Community 87 - "Step-by-Step Procedure: Uncomment Authentication Tokens"
Cohesion: 0.07
Nodes (28): After (Uncommented):, Before (Commented):, Done! ✅, File 1: `/backend/src/routes/rooms.ts`, File 2: `/backend/src/routes/bookings.ts`, File 3: `/backend/src/routes/queue.ts`, File 4: `/backend/src/routes/admin.ts`, File 5: `/backend/src/routes/students.ts` (+20 more)

### Community 88 - "Authentication Temporarily Disabled for Testing"
Cohesion: 0.09
Nodes (22): Authentication Temporarily Disabled for Testing, Benefits of This Setup, Current Security State, Current Status, Documentation Created, Example Test Flow (No Authentication), Example Testing Commands (No Token Required):, Files Modified (5 files): (+14 more)

### Community 89 - "API Response Documentation - User Lifecycle Testing"
Cohesion: 0.10
Nodes (20): API Response Documentation - User Lifecycle Testing, Test: 10. Approve booking, Test: 11. Get bookings after approval, Test: 12. Reject booking, Test: 13. Get bookings after rejection, Test: 14. Get all students, Test: 15. Get student by ID, Test: 16. Get student members (+12 more)

### Community 90 - "Basic Components (used across pages)"
Cohesion: 0.14
Nodes (13): AppShell, Basic Components (used across pages), Calendar, EmptyState, Extractable Components — PAF-IAST Library Booking, Layout Components (appear on most pages), MetricCard, Section / PageHeader / Card / Button / Input / Select / Label / Dialog / Tabs (+5 more)

### Community 91 - "Queue Modal - Final Fixes"
Cohesion: 0.15
Nodes (12): 1. ✅ Scrolling Not Working, 2. ✅ Email Overlapping with Buttons, 3. ✅ Registration Number Not Showing, Build Status, Flexbox Distribution, Issues Fixed, Layout Structure, Queue Modal - Final Fixes (+4 more)

### Community 92 - "validationRules"
Cohesion: 0.18
Nodes (11): message, pattern, example, message, pattern, message, pattern, validationRules (+3 more)

### Community 93 - "Deep Codebase Analysis"
Cohesion: 0.20
Nodes (10): [Another Data Type] Response, API Requirements, Backend Endpoint (backend/src/routes/[file].js), Complete Data Structure, Data Flow, [Data Type] Response, Database Schema (from backend/src/services/database.js), Deep Codebase Analysis (+2 more)

### Community 94 - "Quick Summary"
Cohesion: 0.25
Nodes (8): 5 Key Answers (for planning mode), Before & After Scenarios, Files Modified Summary, [Output/Feature] Structure, Quick Summary, Scenario 1: [Primary Use Case], Scenario 2: [Secondary Use Case], Scenario 3: [Edge Case or Power User]

### Community 95 - "Student Dashboard Tests"
Cohesion: 0.25
Nodes (8): Admin Dashboard Tests, Booking Tests, Calendar Tests, Queue Management Tests, Room Management Tests, Room & Time Slot Tests, Student Dashboard Tests, 🔧 Test Scenarios

### Community 96 - "[Feature Name] - Technical Planning"
Cohesion: 0.29
Nodes (6): Error Handling, [Feature Name] - Technical Planning, Scope, State Management, Summary, Validation & Business Rules

### Community 98 - "🧪 Testing Guide - Bypass Authentication"
Cohesion: 0.29
Nodes (6): 🔍 Console Logging, 🔄 Development Workflow, 🎯 Next Steps After Testing, Overview, 🧪 Testing Guide - Bypass Authentication, Typical Testing Session

### Community 99 - "UI Implementation Design"
Cohesion: 0.40
Nodes (5): Alternative UI Patterns, Complete Component Code ([Component Path]), Import Addition (at top of file), [Page] Integration ([Page Path]), UI Implementation Design

### Community 100 - "[Feature-Specific Section Name]"
Cohesion: 0.40
Nodes (5): Backend [Utility/Service] ([File Path]), [Feature-Specific Section Name], [Section Name], [Section Name], [Subsection Name]

### Community 101 - "Testing Checklist"
Cohesion: 0.40
Nodes (5): [Data/Integration/Performance] Tests, Error Tests, Functional Tests, Testing Checklist, UI Tests

### Community 102 - "UI States"
Cohesion: 0.40
Nodes (5): [State Name], [State Name], [State Name], [State Name], UI States

### Community 103 - "🚨 Troubleshooting"
Cohesion: 0.40
Nodes (5): Issue: API errors in console, Issue: Changes not reflecting, Issue: Still redirected to login, Issue: Token expired errors, 🚨 Troubleshooting

### Community 104 - "react"
Cohesion: 0.19
Nodes (5): ScrollArea(), ScrollBar(), cn, radix-ui, react

### Community 105 - "registrationNo"
Cohesion: 0.50
Nodes (4): example, message, pattern, registrationNo

### Community 106 - "📊 Testing Checklist"
Cohesion: 0.50
Nodes (4): Admin Features, Basic Functionality, Student Features, 📊 Testing Checklist

### Community 107 - "🧹 Clearing Authentication"
Cohesion: 0.50
Nodes (4): 🧹 Clearing Authentication, Method 1: Test Bypass Page, Method 2: Browser Console, Method 3: Manual

### Community 108 - "🚀 Quick Start (3 Methods)"
Cohesion: 0.50
Nodes (4): Method 1: Test Bypass Page (Recommended), Method 2: Direct URL Access, Method 3: Browser Console (Advanced), 🚀 Quick Start (3 Methods)

### Community 109 - "💡 Tips & Tricks"
Cohesion: 0.50
Nodes (4): Persistent Testing, Quick Switch Between Users, Testing Without Backend, 💡 Tips & Tricks

### Community 110 - "React + TypeScript + Vite"
Cohesion: 0.50
Nodes (3): Expanding the ESLint configuration, React Compiler, React + TypeScript + Vite

### Community 112 - "Implementation Approach"
Cohesion: 0.67
Nodes (3): Create (Only if necessary), Implementation Approach, Reuse (Preferred)

### Community 113 - "Integration Points"
Cohesion: 0.67
Nodes (3): Dependencies, Impact Assessment, Integration Points

### Community 114 - "dialog.tsx"
Cohesion: 0.28
Nodes (9): SuccessDialog(), SuccessDialogProps, Dialog(), DialogContent(), DialogFooter(), DialogHeader(), DialogOverlay(), DialogPortal() (+1 more)

### Community 115 - "alert-dialog.tsx"
Cohesion: 0.18
Nodes (5): AlertDialogAction(), AlertDialogCancel(), AlertDialogContent(), AlertDialogOverlay(), AlertDialogPortal()

### Community 116 - "authController.ts"
Cohesion: 0.33
Nodes (9): adminLogin(), login(), register(), router, adminLoginSchema, loginSchema, registerSchema, createError() (+1 more)

### Community 117 - "bookings.ts"
Cohesion: 0.30
Nodes (9): createBooking(), deleteBooking(), getBookings(), getMyBookings(), updateBooking(), createBookingSchema, deleteBookingSchema, getBookingsSchema (+1 more)

### Community 118 - "sheet.tsx"
Cohesion: 0.22
Nodes (3): SheetContent(), SheetOverlay(), SheetPortal()

### Community 119 - "students.ts"
Cohesion: 0.33
Nodes (6): getStudentById(), getStudentMembers(), getStudents(), getStudentMembersSchema, getStudentSchema, getStudentsSchema

### Community 120 - "📋 Testing Flow"
Cohesion: 0.67
Nodes (3): Admin Testing Flow, Student Testing Flow, 📋 Testing Flow

### Community 121 - "🎭 Mock Data"
Cohesion: 0.67
Nodes (3): Admin User, 🎭 Mock Data, Student User

### Community 122 - "🎓 Learning Resources"
Cohesion: 0.67
Nodes (3): Authentication Context, 🎓 Learning Resources, Understanding the Flow

### Community 123 - "📱 Testing on Different Devices"
Cohesion: 0.67
Nodes (3): Different Screen Sizes, Mobile Testing, 📱 Testing on Different Devices

### Community 124 - "📞 Support"
Cohesion: 0.67
Nodes (3): Files Modified for Testing, No Permanent Changes, 📞 Support

### Community 125 - "field.tsx"
Cohesion: 0.24
Nodes (3): FieldSeparator(), fieldVariants, Separator()

### Community 126 - "class-variance-authority"
Cohesion: 0.33
Nodes (5): ToggleGroupContext, ToggleGroupItem(), Toggle(), toggleVariants, class-variance-authority

### Community 129 - "admin.ts"
Cohesion: 0.39
Nodes (5): @prisma/client@^5.7.1, prisma, approveBooking(), rejectBooking(), @prisma/client

### Community 130 - "rooms.ts"
Cohesion: 0.43
Nodes (5): getRoomAvailability(), getRoomById(), getRooms(), getRoomAvailabilitySchema, getRoomsSchema

### Community 131 - "middleware/auth.ts"
Cohesion: 0.36
Nodes (5): authenticate(), Express, Request, JWTPayload, verifyToken()

### Community 132 - "AppError"
Cohesion: 0.46
Nodes (4): authorize(), validate(), AppError, errorCodes

### Community 133 - "GuestContext"
Cohesion: 0.25
Nodes (8): GuestContext, file, localStorage, methods, purpose, clearOn, key, persist

### Community 134 - "guestData"
Cohesion: 0.25
Nodes (8): stateStructure, email, name, phoneNumber, registrationNo, semester, guestData, isGuest

### Community 136 - "seed.ts"
Cohesion: 0.40
Nodes (5): bcryptjs@^2.4.3, getNext3WorkingDays(), main(), prisma, bcryptjs

### Community 138 - "GuestForm"
Cohesion: 0.50
Nodes (4): componentsToCreate, GuestForm, file, purpose

### Community 139 - "name"
Cohesion: 0.50
Nodes (4): message, minWords, pattern, name

### Community 140 - "testing"
Cohesion: 0.50
Nodes (4): testing, edgeCases, integrationTests, uiTests

## Knowledge Gaps
- **43 isolated node(s):** `npx`, `mcp-remote`, `cmd`, `@playwright/mcp`, `Members Table` (+38 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 700 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **46 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `express` connect `app.ts` to `admin.ts`, `rooms.ts`, `middleware/auth.ts`, `AppError`, `authController.ts`, `bookings.ts`, `students.ts`, `Root Package Config`, `Backend Dependencies`?**
  _High betweenness centrality (0.051) - this node is a cross-community bridge._
- **What connects `npx`, `mcp-remote`, `cmd` to the rest of the system?**
  _43 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `Frontend App Routing` be split into smaller, more focused modules?**
  _Cohesion score 0.058678611422172455 - nodes in this community are weakly interconnected._
- **Why does `react` connect `react` to `table.tsx`, `Frontend App Routing`, `dropdown-menu.tsx`, `AdminDashboard.tsx`, `dependencies`, `popover.tsx`, `alert.tsx`, `Admin Dashboard & Tabs`, `BookingModal.tsx`, `frontend/package.json`, `dialog.tsx`, `alert-dialog.tsx`, `sheet.tsx`, `field.tsx`, `class-variance-authority`?**
  _High betweenness centrality (0.036) - this node is a cross-community bridge._
- **Should `Registration Steps Spec` be split into smaller, more focused modules?**
  _Cohesion score 0.08045977011494253 - nodes in this community are weakly interconnected._
- **Why does `Booking` connect `Booking Types & Time Slots` to `AdminDashboard.tsx`?**
  _High betweenness centrality (0.028) - this node is a cross-community bridge._
- **Should `componentsToModify` be split into smaller, more focused modules?**
  _Cohesion score 0.07142857142857142 - nodes in this community are weakly interconnected._