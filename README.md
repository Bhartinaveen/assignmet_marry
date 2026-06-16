# AI-Powered Matrimonial Matchmaking App

A full-stack web application designed to revolutionize matrimonial matchmaking by leveraging Artificial Intelligence. This project evaluates customer profiles, calculates compatibility scores, highlights matching strengths and risks, and generates personalized introduction emails using Google's Gemini AI.

## 🚀 How It Works

1. **Profile Management**: Users and administrators can manage detailed matrimonial profiles, including preferences like religion, education, location, willingness to relocate, and more.
2. **AI Smart Matching**: The backend uses Google's Gemini AI to analyze two profiles side-by-side.
3. **Compatibility Insights**: The AI returns a comprehensive JSON response containing:
   - A compatibility **score** (out of 100).
   - **Strengths**: Why the two profiles are a good match.
   - **Risks**: Potential areas of conflict or mismatch.
   - **Explanation**: A concise summary of the match.
   - **Personalized Intro**: A warm, tailored introductory email suggesting the match to the users.
4. **Secure Authentication**: User sessions and APIs are secured using JSON Web Tokens (JWT) and bcrypt for password hashing.

## 🛠️ Tech Stack

### Frontend
- **Next.js 16** (App Router)
- **React 19**
- **Tailwind CSS 4** for styling
- **Axios** for API requests
- **Lucide React** for beautiful icons

### Backend
- **Node.js & Express.js**
- **TypeScript** for type-safe code
- **MongoDB & Mongoose** for the database
- **Google Gen AI API** (`@google/genai`) for AI matchmaking
- **JWT & bcryptjs** for secure authentication

---

## 💻 Getting Started (Local Setup)

Follow these steps to clone and run the project locally.

### 1. Clone the Repository
```bash
git clone <your-repo-url>
cd assignmet_marry
```

### 2. Set Up Environment Variables
You will need to configure your environment variables for the backend. 

Create a `.env` file inside the `backend` directory:
```bash
cd backend
touch .env
```

Add the following variables to `backend/.env`:
```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret_key
GEMINI_API_KEY=your_google_gemini_api_key
```

### 3. Install Dependencies
You need to install dependencies for both the frontend and backend.

**For Backend:**
```bash
cd backend
npm install
```

**For Frontend:**
```bash
cd ../frontend
npm install
```

### 4. Run the Development Servers

**Start the Backend:**
```bash
cd backend
npm run dev
```
*The backend will start using `nodemon` and `ts-node` (usually on http://localhost:5000).*

**Start the Frontend:**
```bash
cd frontend
npm run dev
```
*The frontend will start on http://localhost:3000.*

### 5. Access the App
Open your browser and navigate to [http://localhost:3000](http://localhost:3000).

---

# image of website
# login page 
![alt text](image.png)
# main page 
![alt text](image-1.png)
# Ai Match Profile Page 
![alt text](image-2.png)
# full Analysis section 
![alt text](image-3.png)
