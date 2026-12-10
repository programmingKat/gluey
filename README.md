# Gluey

A child-friendly food and mood tracker for kids with Type 1 Diabetes.

**Live demo:** 
[View Gluey Live Here](https://gluey-su70.onrender.com/)

> **Work in progress.** Gluey is my demo day capstone for the Resilient Coders Engineering Fellowship (Demo Day: December 10, 2026). Some features below are still in progress. See [Project Status](#project-status).

> Gluey is a demo project. It does not give medical advice. Always follow your care team's plan.

---

## Goal

Gluey helps children with Type 1 Diabetes (grades K-4) log their meals and moods and build healthy glucose-monitoring habits. Most diabetes tools are built for adults and caregivers. Gluey turns that same health data into something fun, visual, and child-friendly, so kids get some agency back over their own care.

The name is a mix of **glucose** and **Bluey**.

### Who it's for

| Persona | What they need from Gluey |
| --- | --- |
| **Child** | A fun, simple way to log meals and how they feel: snap a photo of their food, tap a face for their mood |
| **Parent** | One account that manages their child profiles and shows meal, mood, and growth history |
| **Physician** | A clear view of a patient's logged history to support care conversations |

### Features

**Kids**
- **Photo meal logging:** take a photo of a meal with the device camera. AI identifies the food and estimates portion size and carbs.
- **Mood logging:** tap a face (Happy, Sad, Tired, Angry, Hungry, Annoyed, Sick).
- **Confirmation page** after each log showing recent entries.

**Parents**
- Sign up and log in (Passport local strategy).
- Register and edit child profiles: nickname, birth date, diagnosis date, insulin therapy, glucose units, height, and weight.
- Height and weight are stored as dated history, so growth can be tracked over time.
- **Meal library:** review AI-identified meals in a "Needs to be approved" list, approve or delete them, and add meals manually. Approved items are sorted into meals and snacks.
- **Dashboard** (Chart.js), switchable per child:
  - Weight and height over time (line charts)
  - Mood breakdown (doughnut chart)
  - Carbs by meals vs. snacks (bar chart, in progress)
  - Empty states when a child has no data yet
- Switch between the child view and the parent view.

---

## How It Works

1. **Parent signs up**
2. **Adds a child** profile
3. **Switches** between child and adult views
4. **Child logs** meals (photo) and moods (faces)
5. **Parent reviews** the dashboard and approves AI-identified meals

### Photo to nutrition pipeline

1. The browser captures a still photo with the [Media Capture and Streams API](https://developer.mozilla.org/en-US/docs/Web/API/Media_Capture_and_Streams_API/Taking_still_photos).
2. The image is uploaded to **Cloudinary**.
3. The Cloudinary URL is sent to a multimodal model through **[OpenRouter](https://openrouter.ai/)** (`openrouter/free`), which returns JSON with `foodType` (meal or snack), `foodName`, `portionSize`, and `carbsPerPortion`.
4. The result is saved as an **unapproved** meal plus a meal log for the child. A parent approves it before it counts as a trusted entry.

AI carb estimates can be wrong, which is why parent approval is part of the flow.

---

## Tech Stack

- **Backend:** Node.js, Express
- **Database:** MongoDB with Mongoose, sessions stored with connect-mongo
- **Auth:** Passport (local strategy), bcrypt password hashing
- **Views:** EJS templates, Bootstrap 5, Font Awesome
- **Charts:** Chart.js
- **AI:** OpenRouter SDK (multimodal food recognition)
- **Images:** Media Capture API, Cloudinary
- **Hosting:** Render
- **Architecture:** MVC (models, views, controllers, routes)

### Data models

| Model | Key fields |
| --- | --- |
| `User` | firstName, lastName, email, password (hashed), role |
| `Child` | nickname, birthDate, diagnosisDate, insulinTherapy, glucoseUnits, height[], weight[], parent |
| `Meal` | foodType, foodName, portionSize, carbsPerPortion, approved, parent |
| `MealLog` | meal, image, cloudinaryId, childId, createdAt |
| `MoodLog` | moodName, childId, createdAt |

```mermaid
---
config:
  theme: default
  fontFamily: '''Source Code Pro Variable'', monospace'
  themeVariables:
    fontFamily: '''Source Code Pro Variable'', monospace'
  layout: elk
---
erDiagram
    USERS ||--o{ CHILDREN : "parent of"
    USERS ||--o{ MEALS : creates
    MEALS ||--o{ MEAL_LOGS : "logged as"
    CHILDREN ||--o{ MEAL_LOGS : logs
    CHILDREN ||--o{ MOOD_LOGS : logs
    CHILDREN ||--o{ HEIGHTS : embeds
    CHILDREN ||--o{ WEIGHTS : embeds
    USERS ||--o{ FAMILY_ROLES : holds
    FAMILY ||--o{ FAMILY_ROLES : has

    USERS {
        ObjectId _id PK
        string firstName
        string lastName
        string email UK
        string role
        string password "hashed"
        string pin "hashed"
    }
    CHILDREN {
        ObjectId _id PK
        string nickname
        date birthDate
        Height[] height
        Weight[] weight
        date diagnosisDate
        string insulinTherapy
        string glucoseUnits
        ObjectId parent FK
    }
    HEIGHTS {
        number height
        string heightUnit "meters | feet"
        date date
    }
    WEIGHTS {
        number weight
        string weightUnit "kg | lbs"
        date date
    }
    MEALS {
        ObjectId _id PK
        string foodType
        string foodName
        string carbsPerPortion
        string portionSize
        boolean approved
        ObjectId parent FK
    }
    MEAL_LOGS {
        ObjectId _id PK
        ObjectId meal FK
        string image
        string cloudinaryId
        date createdAt
        ObjectId childId FK
    }
    MOOD_LOGS {
        ObjectId _id PK
        string moodName
        ObjectId childId FK
        date createdAt
    }
    FAMILY {
        ObjectId _id PK
        string familyName
        string createdBy
        date createdAt
    }
    FAMILY_ROLES {
        ObjectId _id PK
        string familyId FK
        string userId FK
        date role
    }
```
---

## How to Use

### Run it locally

**Prerequisites:** Node.js, npm, a MongoDB connection string (e.g., MongoDB Atlas), a Cloudinary account, and an OpenRouter API key.

1. Clone the repo

   ```bash
   git clone https://github.com/programmingKat/gluey.git
   cd gluey
   ```

2. Install dependencies

   ```bash
   npm install
   ```

3. Create a `.env` file inside the `config` folder (`config/.env`) with:

   ```
   PORT=2121
   DB_STRING=<your MongoDB connection string>
   CLOUD_NAME=<your Cloudinary cloud name>
   API_KEY=<your Cloudinary API key>
   API_SECRET=<your Cloudinary API secret>
   OPENROUTER_API_KEY=<your OpenRouter API key>
   ```

4. Start the server

   ```bash
   npm start
   ```

5. Open `http://localhost:2121` (or whichever port you set) in your browser.

### Using the app

1. **Sign up** as a parent.
2. **Register a child** with their profile details.
3. **Switch to the child view** to log a meal (photo) or a mood (tap a face).
4. **Go to Meals** to approve, delete, or manually add meals.
5. **Open the dashboard** to see growth, mood, and carb charts for each child.

---

## Project Status

| Area | Status |
| --- | --- |
| Landing page | Done |
| Sign up / log in (Passport) | Done |
| Register and edit child profile | Done |
| Height and weight history | Done |
| Photo-based meal logging (OpenRouter) | Done |
| Mood logging | Done |
| Meal approval and delete | Done |
| Manual meal entry | Done |
| Dashboard: weight, height, mood charts | Done |
| Dashboard: carb chart | In progress |
| Edit meals | In progress |
| Edit / delete mood logs | Planned |
| Physician / providers view | Planned |
| Meal plans and parent PIN | Planned |
| Gamified UI (streaks, rewards, mascot) | In progress |

---

## Future Improvements

- CGM integration to pull blood sugar readings automatically
- Gamification: rewards, streaks, and a Gluey mascot that reacts to logging
- Physician dashboard and a shareable summary for doctor visits
- Parent PIN to lock the adult view from the child view
- Barcode scanning with [Open Food Facts](https://world.openfoodfacts.org/data) as a fallback for packaged foods
- Mobile-first layout for kids on tablets


<img width="944" height="412" alt="image" src="https://github.com/user-attachments/assets/0304be32-0874-4475-b988-0f31bc44ed87" />
<img width="941" height="344" alt="image" src="https://github.com/user-attachments/assets/7882cf3d-ecf8-42e2-9baf-e096fc08fd45" />

## License

MIT
