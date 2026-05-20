# TravelSync — Complete Project Walkthrough & College Viva Preparation Kit

Welcome to your ultimate guide for presenting **TravelSync**! This document has been crafted specifically for students who need to explain their React project to college faculty or external examiners during a project review/viva. 

We explain everything in a **super simple, teacher-student format** with step-by-step logic, easy-to-remember terms, and visual flowcharts where helpful. No complex jargon, just pure, syllabus-level concepts!

---

## 🗺️ Part 1: Project Overview

### 1. What is TravelSync?
**TravelSync** is a modern, single-page web application (SPA) designed to simplify travel planning. It acts as an **all-in-one vacation assistant** where users can explore beautiful tourist destinations, search and compare boutique hotels, browse tailored vacation activities, and use an intelligent budget planner to automatically split their vacation expenses.

### 2. Main Purpose of the Website
Planning a trip is usually frustrating because travelers have to jump between 4 different websites: one for destinations, one for hotel booking, one for planning activities, and a spreadsheet for tracking expenses.
The main purpose of **TravelSync** is **synergy and convenience**—bringing discovery, stay comparison, activity planning, and expense breakdown together under a single cohesive dashboard with data that syncs seamlessly.

### 3. Why is this Project Useful? (The "Real-World" Value)
- **Solves the "Multi-App Fatigue":** No need to open spreadsheets, booking engines, and travel blogs simultaneously.
- **Smart Expense Splitting:** Helps budget-conscious travelers (like students!) quickly calculate what proportion of their funds goes to accommodation, food, activities, and transport.
- **Persistent Saved Itineraries:** Users can lock in their favorite hotels, destinations, and custom-calculated budgets, and find them ready in their profile even if they close the browser and return days later.

### 4. Key Features Available
1. **User Authentication:** Login and Logout system utilizing frontend-only simulated JWT tokens.
2. **Protected Route Navigation:** Prevents unauthenticated guests from peaking into private details, redirecting them to login with a warning.
3. **Tourist Place Explorer:** Dynamic destination catalog with category and budget-level filters.
4. **Interactive Place Details:** In-depth views for destinations, displaying reviews, best travel times, costs, and highlighted activities.
5. **Hotel comparison & Booking Simulation:** Search for stays and save them to a checklist with dynamic pricing.
6. **Smart Budget Planner:** Inputs destination, total budget, and days, and spits out a proportional breakdown of expenses across category buckets (Hotel, Food, Activities, Transport).
7. **Saved Trips Profile:** A unified space aggregating all saved places, hotels, and budget plans.
8. **Modern Gradient & Glassmorphic UI:** Smooth hover animations and custom popups powered by `react-toastify`.

---

## 📁 Part 2: Folder Structure Explanation

Here is the exact breakdown of the files in your project so you can easily explain "what lives where" to your faculty:

```text
TravelSync/
├── public/                 # Static assets (images, icons)
├── src/                    # Source folder where all our React code lives
│   ├── components/         # Small, reusable visual elements (UI Cards, Navbar, etc.)
│   ├── context/            # Global state containers (Auth, Trips) using Context API
│   ├── pages/              # Full page views containing child components
│   ├── services/           # Network / API simulation logic
│   └── styles/             # CSS files for visual styling
│   ├── App.jsx             # Main application component with Router definitions
│   └── main.jsx            # Entry point of the React app that mounts it to HTML
├── index.html              # Single HTML template file rendered by browser
└── package.json            # Lists third-party libraries (React Router, Toastify, etc.)
```

### Details of Key Files:

#### 1. Entry & Core Files
- **[main.jsx](file:///c:/Users/RISHIK%20KANDURI/OneDrive/@RK/CODEX/TravelSync/src/main.jsx):** The starting point of our React application. It grabs the empty `<div id="root">` from `index.html` and injects our entire React application tree into it. It also wraps the `<App />` component in global contexts (`AuthProvider` and `TripProvider`) so the whole app has access to auth and trip data.
- **[App.jsx](file:///c:/Users/RISHIK%20KANDURI/OneDrive/@RK/CODEX/TravelSync/src/App.jsx):** The "Control Tower" of the application. It imports `BrowserRouter`, `Routes`, and `Route` from React Router to set up our website paths. It also displays the global `<Navbar />`, `<main>` content container, `<Footer />`, and the `<ToastContainer />` for notifications.

#### 2. Components Directory (`src/components/`)
*These are tiny, reusable Lego-bricks of UI that don't represent a whole page, but can be embedded inside them.*
- **[Navbar.jsx](file:///c:/Users/RISHIK%20KANDURI/OneDrive/@RK/CODEX/TravelSync/src/components/Navbar.jsx):** The header. Contains the logo, navigation links, and the dynamic Login/Logout button. It conditionally reads login state to decide which links to show.
- **[Footer.jsx](file:///c:/Users/RISHIK%20KANDURI/OneDrive/@RK/CODEX/TravelSync/src/components/Footer.jsx):** The standard copyright bar at the bottom.
- **[ProtectedRoute.jsx](file:///c:/Users/RISHIK%20KANDURI/OneDrive/@RK/CODEX/TravelSync/src/components/ProtectedRoute.jsx):** A guard wrapper. If a user is logged in, it lets them through to see the child page; otherwise, it stops them and redirects them to the login screen.
- **[PlaceCard.jsx](file:///c:/Users/RISHIK%20KANDURI/OneDrive/@RK/CODEX/TravelSync/src/components/PlaceCard.jsx):** Individual card for destinations shown on the Explore page. Houses a "View Details" and "Save" button.
- **[HotelCard.jsx](file:///c:/Users/RISHIK%20KANDURI/OneDrive/@RK/CODEX/TravelSync/src/components/HotelCard.jsx):** Reusable hotel display block displaying budget categories, pricing, facilities, and a "Save Hotel" button.
- **[ActivityCard.jsx](file:///c:/Users/RISHIK%20KANDURI/OneDrive/@RK/CODEX/TravelSync/src/components/ActivityCard.jsx):** Renders experience blocks detailing cost, timing, and descriptions.
- **[BudgetForm.jsx](file:///c:/Users/RISHIK%20KANDURI/OneDrive/@RK/CODEX/TravelSync/src/components/BudgetForm.jsx):** A form with input fields for Destination, Budget, and Days used in the Budget page.
- **[SearchBar.jsx](file:///c:/Users/RISHIK%20KANDURI/OneDrive/@RK/CODEX/TravelSync/src/components/SearchBar.jsx):** Reusable text input field that updates searching state instantly.

#### 3. Pages Directory (`src/pages/`)
*These are full views that map directly to specific URLs.*
- **[Home.jsx](file:///c:/Users/RISHIK%20KANDURI/OneDrive/@RK/CODEX/TravelSync/src/pages/Home.jsx):** The landing page (`/`). Displays the hero image, motivational quotes, and descriptions of features.
- **[Login.jsx](file:///c:/Users/RISHIK%20KANDURI/OneDrive/@RK/CODEX/TravelSync/src/pages/Login.jsx):** The login screen (`/login`). Displays our sleek input forms, validates inputs, and triggers error/success alerts.
- **[Explore.jsx](file:///c:/Users/RISHIK%20KANDURI/OneDrive/@RK/CODEX/TravelSync/src/pages/Explore.jsx):** The destination panel (`/explore`). Dynamically fetches tourist places from our API service, provides live search filtering, and handles saving places.
- **[PlaceDetails.jsx](file:///c:/Users/RISHIK%20KANDURI/OneDrive/@RK/CODEX/TravelSync/src/pages/PlaceDetails.jsx):** Detail view (`/places/:id`). Dynamically parses the destination ID from the URL, fetches that specific place's data, and lets users save the destination or plan a budget.
- **[Hotels.jsx](file:///c:/Users/RISHIK%20KANDURI/OneDrive/@RK/CODEX/TravelSync/src/pages/Hotels.jsx):** Hotel listing view (`/hotels`). Shows a list of hotels, with filters for budget level and city.
- **[Activities.jsx](file:///c:/Users/RISHIK%20KANDURI/OneDrive/@RK/CODEX/TravelSync/src/pages/Activities.jsx):** Activity list view (`/activities`). Displays water sports, historical tours, food walks, etc.
- **[BudgetPlanner.jsx](file:///c:/Users/RISHIK%20KANDURI/OneDrive/@RK/CODEX/TravelSync/src/pages/BudgetPlanner.jsx):** Interactive budget planner page (`/budget-planner`). Collects user inputs and displays categorized expense splits.
- **[SavedTrips.jsx](file:///c:/Users/RISHIK%20KANDURI/OneDrive/@RK/CODEX/TravelSync/src/pages/SavedTrips.jsx):** Profile view (`/saved-trips`). Displays everything saved by the traveler in chronological order with a "Clear Checklist" button.

#### 4. Context Directory (`src/context/`)
*These contain Context objects that act as a "Global Cloud" to store and share variables across all components.*
- **[AuthContext.jsx](file:///c:/Users/RISHIK%20KANDURI/OneDrive/@RK/CODEX/TravelSync/src/context/AuthContext.jsx):** Stores the simulated authentication state, username, login handlers, and token removal logic.
- **[TripContext.jsx](file:///c:/Users/RISHIK%20KANDURI/OneDrive/@RK/CODEX/TravelSync/src/context/TripContext.jsx):** Stores the array of saved checklist items, active budget breakdown computations, and handles saving to `localStorage`.

#### 5. Services (`src/services/api.js`)
- Simulates an asynchronous backend database using raw static JSON arrays. It returns items using JavaScript `Promise` structures and delayed standard timers to mimic real API network latency.

#### 6. Styles (`src/styles/global.css`)
- A single master stylesheet containing cohesive custom variables for color codes, margins, button states, gradient headers, responsive media breakpoints, and glassmorphism elements.

---

## 🚦 Part 3: Routing Flow

React Router is used to create **Client-Side Routing** (CSR). In traditional HTML websites, clicking a link forces the entire browser tab to reload a new file from the server. In React Router, the browser **never reloads**. Instead, Javascript intercepting the link swap out components inside `<main>` instantly. This makes transition feel like a desktop app!

### Route List and Access rules:

| Route Path | Associated Page | Protected? | What happens when clicked |
| :--- | :--- | :--- | :--- |
| `/` | `Home` | 🔓 Public | Renders landing page, introduction, features. |
| `/login` | `Login` | 🔓 Public | Shows username/password login screen. If already logged in, redirects to `/explore`. |
| `/explore` | `Explore` | 🔐 Yes | Displays tourist places database with live filters. |
| `/hotels` | `Hotels` | 🔐 Yes | Displays comparative hotels with facilities check list. |
| `/activities` | `Activities` | 🔐 Yes | Displays regional activities with costs and durations. |
| `/budget-planner`| `BudgetPlanner` | 🔐 Yes | Interactive slider forms for custom expense divisions. |
| `/saved-trips` | `SavedTrips` | 🔐 Yes | Chronological catalog of everything saved by user. |
| `/places/:id` | `PlaceDetails` | 🔐 Yes | Detailed showcase of destination (dynamically matching `:id`). |

---

## 🖱️ Part 4: Button Click Flow

This section outlines exactly what happens behind the scenes for key button clicks:

```mermaid
graph TD
    A[User clicks Action Button] --> B{What button was clicked?}
    
    B -- Login clicked --► C[Login Form submitted]
    C --> D{Credentials traveler / 12345?}
    D -- No --► E[Show toast.error & stay on login]
    D -- Yes --► F[Save fake token in localStorage -> Set state -> toast.success -> Redirect to /explore]
    
    B -- Logout clicked --► G[Clear token & user from localStorage -> Reset Context -> toast.success -> Redirect to Home /]
    
    B -- Save Hotel / Plan / Destination --► H[Call addTrip in TripContext]
    H --> I[Append to savedTrips state array]
    I --> J[Serialize & save to localStorage]
    J --> K[Trigger toast.success popup]
    
    B -- Calculate Budget --► L[Submit BudgetForm parameters]
    L --> M[Multiply inputs in TripContext -> Compute breakdown -> Update budgetPlan state -> Renders breakdowns instantly]
```

### Detailed Button Handlers:

| Button | Component Handling Click | Function Executing | State Updated | Navigation | localStorage Updated | Popup / Toast |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **Login (Form Submit)** | `Login.jsx` | `handleSubmit()` | `user` & `token` in `AuthContext` | Yes, navigates to `/explore` | Sets `travelsyncToken` & `travelsyncUser` | `toast.success("Login Successful")` or `toast.error("Invalid Credentials")` |
| **Logout** | `Navbar.jsx` | `handleLogout()` | `user` & `token` reset to `null` | Yes, navigates to `/` | Removes `travelsyncToken` & `travelsyncUser` | `toast.success("Logged out successfully")` |
| **Save Destination** | `PlaceCard.jsx` / `PlaceDetails.jsx` | `handleSave(place)` | `savedTrips` array in `TripContext` | No | Appends trip object in serialized JSON array | `toast.success("Trip added to saved trips!")` |
| **Save Hotel** | `HotelCard.jsx` | `handleSaveHotel()` | `savedTrips` array in `TripContext` | No | Appends hotel object in serialized JSON array | `toast.success("Your hotel has been saved successfully!")` |
| **Save This Plan** | `BudgetPlanner.jsx` | `handleSavePlan()` | `savedTrips` array in `TripContext` | No | Appends budget plan object in serialized JSON | `toast.success("Your budget plan has been saved!")` |
| **Calculate Budget** | `BudgetForm.jsx` | `handleSubmit()` | `budgetPlan` in `TripContext` | No | No | No (updates breakdown UI instantly) |
| **View Details** | `PlaceCard.jsx` | `<Link to=...>` | None | Yes, redirects to `/places/:id` | No | No |

---

## 🔑 Part 5: Login & Authentication Flow

Examiners love asking about security and login architecture. Explain the frontend simulated-JWT flow like this:

### 1. The Simulated Authentication Process
- When the user types credentials on the `/login` screen and clicks submit, `Login.jsx` triggers `handleSubmit()`.
- It calls the `login(username, password)` function defined inside our **`AuthContext.jsx`**.
- The function checks:
  ```javascript
  if (username === "traveler" && password === "12345") { ... }
  ```
- If correct, it generates a simulated JWT token using basic base64 conversion of JSON payload:
  ```javascript
  const header = btoa(JSON.stringify({ alg: "HS256", typ: "JWT" }));
  const payload = btoa(JSON.stringify({ username: username, loggedInAt: new Date().toISOString() }));
  const fakeToken = `${header}.${payload}.fake-signature`;
  ```
- It stores this token string in browser `localStorage` as `"travelsyncToken"`, and updates the `token` state variable inside `AuthContext`.
- Once `token` state updates, React automatically recalculates `isAuthenticated` which evaluates to `true`.
- The `Login.jsx` component registers this success, displays a success toast, and navigates the user to `/explore`.

### 2. How the `ProtectedRoute` component works (Simply Explained!)
- The `<ProtectedRoute>` component acts as a "bouncer" or "gatekeeper".
- It is a shell component that takes the destination screen as a child:
  ```jsx
  <ProtectedRoute>
     <Explore />
  </ProtectedRoute>
  ```
- Inside `ProtectedRoute.jsx`, it reads `isAuthenticated` from our `AuthContext` cloud.
- **If authenticated is true:** It returns `children` (e.g. `<Explore />` displays perfectly).
- **If authenticated is false:** It intercepts navigation, blocks rendering, and outputs:
  ```jsx
  <Navigate to="/login" replace state={{ from: location.pathname }} />
  ```
  This immediately kicks the user back to the `/login` screen.
- On landing, the `/login` component detects the redirected source path (`location.state.from`) and fires a warning notification toast: `"Please login first"`.

---

## ☁️ Part 6: Context API Flow

### 1. What is Prop Drilling? (The Problem)
In standard React, data can only be passed downwards from Parent to Child components using `props`. If a deeply nested component in your folder tree (like a button inside a card inside a grid inside a page) needs user login details, you have to pass the user details down through every intermediate component. This is called **Prop Drilling**, and it clutters your codebase with unused props.

### 2. Why Context API? (The Solution)
The **Context API** solves this by creating a **Global Cloud Storage** (Provider component). Any variable or function inside the Provider can be grabbed instantly by **any** child component, anywhere in the app, using the `useContext` hook.

### 3. How TravelSync uses Context:
Our application uses two separate contexts wrapped in `main.jsx`:
- **`AuthContext`:** Keeps track of the current logged-in `user` and active `token`. This is consumed by the `Navbar` (to toggle buttons), `ProtectedRoute` (to block pages), and the `Login` page.
- **`TripContext`:** Holds the array of `savedTrips` and active `budgetPlan`. It provides the `addTrip`, `clearTrips`, and `calculateBudget` functions. This is consumed by `Explore`, `Hotels`, `BudgetPlanner`, and `SavedTrips` pages.

---

## 📈 Part 7: State Management

React is a **State-Driven Library**. State represents the internal memory of a component. When state updates, React automatically updates the browser UI.

### Critical States in TravelSync:

| State Variable | Hook Used | Found In | Why is it needed? |
| :--- | :--- | :--- | :--- |
| `token` | `useState` | `AuthContext` | Keeps track of whether user is logged in. Controls page authorization. |
| `savedTrips` | `useState` | `TripContext` | Stores array of favorite destinations, stays, and planners. Controls `SavedTrips` UI list. |
| `budgetPlan` | `useState` | `TripContext` | Stores computed numerical subdivisions. Controls `BudgetPlanner` display cards. |
| `places` | `useState` | `Explore.jsx` | Holds destination objects loaded from our simulated API. |
| `searchText` | `useState` | `Explore.jsx` | Holds user's active keyboard filter text. Controls search results. |
| `loading` | `useState` | Pages | True/False toggle to show spinning loading wheels vs real data. |

---

## 🔄 Part 8: useEffect Explanation

The `useEffect` hook allows us to handle **Side Effects**—actions that occur outside the standard step-by-step UI render cycle, such as downloading data from an API or interacting with local storage.

### Where and Why it is used:
1. **Fetching Tourist Places & Activities:** In `Explore.jsx`, `Hotels.jsx`, and `Activities.jsx`, we use `useEffect` to trigger mock API fetches on page mount:
   ```javascript
   useEffect(function loadPlaces() {
     async function getPlaces() {
       const data = await fetchTouristPlaces();
       setPlaces(data);
       setLoading(false);
     }
     getPlaces();
   }, []); // Empty brackets means "run once when page loads"
   ```
2. **Local Storage Synchronization:** In `TripContext.jsx`, we use `useEffect` to automatically serialize and save the `savedTrips` array to browser memory whenever a user adds or removes a trip:
   ```javascript
   useEffect(() => {
     localStorage.setItem("travelsyncTrips", JSON.stringify(savedTrips));
   }, [savedTrips]); // Runs every time savedTrips changes
   ```

---

## 💾 Part 9: Local Storage Flow

### 1. How Saved Trips Persist After Refresh
Normally, if you refresh a React page, all state variables in memory reset to their default values (e.g. an empty array `[]`), and saved data is lost.
To prevent this, **TravelSync** uses browser **LocalStorage**:
- **Initialization:** When the app first boots up, `TripContext.jsx` initializes state from localStorage:
  ```javascript
  const [savedTrips, setSavedTrips] = useState(() => {
    const localData = localStorage.getItem("travelsyncTrips");
    return localData ? JSON.parse(localData) : [];
  });
  ```
- **Syncing:** Whenever a user saves an item, the `useEffect` hook immediately stringifies and updates `localStorage`.
- This ensures data is safely written onto the user's hard drive via the browser and remains completely secure.

### 2. How Auth Token Persists After Refresh
Similarly, `AuthContext` reads `localStorage.getItem("travelsyncToken")` during startup. If present, it sets `isAuthenticated` to true immediately, meaning the user stays logged in even if they close and reopen their browser tab.

---

## 🧮 Part 10: Budget Planner Logic

The budget planner calculates estimated spending categories using an **algorithmic budget splitting formula**.

### 1. The Inputs:
- `totalBudget` (e.g., INR 50,000)
- `days` (e.g., 5 Days)
- `destination` (e.g., Goa)

### 2. The Formula (Proportional Allocation):
The planner splits the total budget into standard vacation spending buckets:
- **Accommodation (Hotel):** `40%` of the total budget.
- **Food & Dining:** `25%` of the total budget.
- **Activities & Sightseeing:** `20%` of the total budget.
- **Transport & Local Transit:** `15%` of the total budget.

**Daily Expense Limit:** Calculated as `totalBudget / days`.

### 3. Implementation in `TripContext.jsx`:
```javascript
function calculateBudget({ destination, totalBudget, days }) {
  const parsedBudget = parseFloat(totalBudget);
  const parsedDays = parseInt(days);

  const breakdown = {
    hotel: parsedBudget * 0.40,
    food: parsedBudget * 0.25,
    activities: parsedBudget * 0.20,
    transport: parsedBudget * 0.15
  };

  setBudgetPlan({
    destination,
    totalBudget: parsedBudget,
    days: parsedDays,
    breakdown,
    dailyBudget: parsedBudget / parsedDays
  });
}
```
When `budgetPlan` updates, the UI dynamically maps over these computed categories and lists them on beautiful glassmorphic breakdown blocks.

---

## 🎓 Part 11: Viva / Faculty Review Prep (Q&A)

Prepare for your project review with these common questions examiners ask, accompanied by the perfect answers:

### Q1: Why did you choose React over traditional Vanilla Javascript/HTML?
> **Answer:** "React uses a **Component-Based Architecture**, allowing us to build reusable pieces of UI (like `PlaceCard` and `HotelCard`) which reduces code duplication. More importantly, React uses a **Virtual DOM** to make UI updates highly efficient. When state changes, only the modified DOM node updates instead of reloading the entire web page, providing a blazing-fast user experience."

### Q2: What is the difference between Props and State?
> **Answer:** "
> - **State** is local, internal memory owned and managed by the component itself (using `useState`). It can change over time within the component.
> - **Props** (Properties) are read-only variables passed from a parent component down to a child component. A child component cannot modify props directly."

### Q3: Why did you use the Context API instead of just passing props?
> **Answer:** "We used Context API to solve the problem of **Prop Drilling**. In an app like TravelSync, authentication status and saved itineraries need to be accessed by many distant parts of the app (like `Navbar`, `Login`, and `SavedTrips`). Context API creates a global data cloud provider, allowing nested components to consume data directly without passing props down intermediate components."

### Q4: Why is localStorage useful in this app?
> **Answer:** "LocalStorage allows us to persist data directly on the user's browser client. Since React's memory state is wiped out upon a page refresh, localStorage enables us to keep the user's custom itineraries and authentication token intact across browser sessions, resulting in a seamless and persistent experience."

### Q5: What is a Single Page Application (SPA)?
> **Answer:** "An SPA is a website that loads only a single HTML file initially. As the user navigates between routes, React Router dynamically replaces the main content components in the DOM on-the-fly without requesting new HTML documents from a backend server. This avoids page reloads and offers smooth, native transitions."

### Q6: How does the ProtectedRoute protect routes if there's no backend?
> **Answer:** "The `ProtectedRoute` works as an conditional rendering barrier on the frontend. It reads the simulated `token` state from the global `AuthContext`. If no token exists, instead of rendering the private component, it returns a React Router `<Navigate to="/login" replace />` redirect component, sending unauthorized visitors to the login screen."

### Q7: What does the dependency array `[]` in `useEffect` do?
> **Answer:** "The dependency array controls when the `useEffect` hook runs:
> - If it is **empty `[]`**, the effect runs **only once** when the component first mounts (loads) on the screen.
> - If it contains variables **`[savedTrips]`**, the effect runs on mount and then **re-triggers every single time** any variable in the array changes."

---

## 📝 Demo Presentation Quick Reference (Revision Notes)

Use this quick summary sheet right before showing the demo to your faculty:

1. **The Starting Point (Home page):** Explain that the home page provides an entry screen. Show that the navigation bar contains only **Home** and **Login** buttons.
2. **Access Block Demonstration:** Try to click "Discover Destinations" or manually type `/explore` in the browser bar. Show them that you are **automatically blocked and redirected back to `/login`** with a warning message saying *"Please login first"*. (This proves protected route logic is active!).
3. **The Login Demo:** Log in using `traveler` and `12345`. Point out the **"Login Successful"** notification toast. Show them that the navbar **instantly updates** to reveal five new protected links (**Explore**, **Hotels**, **Activities**, **Budget Planner**, **Saved Trips**) and replaces the "Login" button with a "Logout" button.
4. **The Explore & Details Demo:** Search for a destination like *"Taj Mahal"* or *"Varanasi"* using the live filtering search bar. Show how budget category chips change color dynamically. Click *"View Details"* to display custom images, highlighted itineraries, ratings, and best times to visit. Click *"Save Destination"* and show the toast alert.
5. **The Budget Planner Demo:** Click on the "Budget Planner" link. Input a budget of `INR 60,000` for `5` days. Click *"Calculate"*. Show them the custom percentage-split across Hotels, Food, Activities, and Transport. Click *"Save This Plan"* to lock it in.
6. **The Saved Trips Profile Demo:** Go to "Saved Trips" to show them a unified catalog of all your saved destinations, hotels, and budget splits. Point out that **if you refresh the browser, all saved data remains intact** because it is persisted dynamically using `localStorage`.
7. **The Logout Demo:** Click *"Logout"*. Show them that they are returned safely to the Home page, the private links vanish, and localStorage is wiped clean, returning the app to its secure, initial logged-out state.
