# SafetyLens: AI-Powered Content Moderation

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)

SafetyLens is a web application that leverages the power of Google's Gemini AI to provide real-time content moderation. It analyzes user-submitted text to identify and flag potentially harmful content, offering safer alternatives to promote healthier online interactions.

![SafetyLens Screenshot](https://i.imgur.com/YOUR_SCREENSHOT_URL.png) 
*Note: Replace with an actual screenshot of the application.*

## ✨ Features

-   **Real-Time Analysis**: Instantly analyzes text for harmful content upon submission.
-   **Harmful Content Detection**: Identifies various types of harmful content, including hate speech, harassment, and misinformation.
-   **Safe Response Generation**: Provides a "safe" version of the input text, rewriting it to be non-toxic.
-   **Comparative View**: Displays a clear, side-by-side comparison of the original ("raw") and the moderated ("safe") responses.
-   **User-Friendly Interface**: A clean and intuitive UI built with Next.js and Shadcn/UI.

## 🛠️ Tech Stack

-   **Framework**: [Next.js](https://nextjs.org/) (React)
-   **Language**: [TypeScript](https://www.typescriptlang.org/)
-   **Styling**: [Tailwind CSS](https://tailwindcss.com/)
-   **UI Components**: [Shadcn/UI](https://ui.shadcn.com/)
-   **AI**: [Google Gemini API](https://ai.google.dev/)
-   **Database**: [Supabase](https://supabase.io/) (for potential future features like user management or logging)
-   **Linting/Formatting**: ESLint

## 🏛️ Architecture & Data Flow

SafetyLens operates on a simple yet effective client-server architecture. The frontend captures user input, and the backend processes it via a serverless function that communicates with the Gemini API.

### System Components

```mermaid
graph TD;
    A[Frontend - Next.js/React] -->|HTTP Request| B(Backend - Next.js API Route);
    B -->|API Call| C(Google Gemini API);
    C -->|JSON Response| B;
    B -->|JSON Response| A;
    B -->|"Log Data (Optional)"| D(Supabase);
```

### Data Flow Sequence

This diagram illustrates the step-by-step flow of data when a user submits text for analysis.

```mermaid
sequenceDiagram
    participant User
    participant Frontend
    participant Backend API (/api/safetyCheck)
    participant Gemini API

    User->>Frontend: Enters text and clicks "Submit"
    Frontend->>Backend API: POST request with the text payload
    Backend API->>Gemini API: Sends prompt for content analysis and moderation
    Gemini API-->>Backend API: Returns analysis and safe version of the text
    Backend API-->>Frontend: Forwards the processed response
    Frontend->>User: Displays the raw vs. safe comparison
```

## 🚀 Getting Started

Follow these instructions to set up and run the project locally.

### Prerequisites

-   [Node.js](https://nodejs.org/en/) (v18.x or later)
-   [npm](https://www.npmjs.com/)

### 1. Clone the Repository

```bash
git clone https://github.com/your-username/safetylens.git
cd safetylens
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Set Up Environment Variables

Create a file named `.env.local` in the root of the project and add the following variables.

```env
# Google Gemini API Key
GOOGLE_API_KEY="YOUR_GEMINI_API_KEY"

# Supabase Credentials (optional, for future use)
NEXT_PUBLIC_SUPABASE_URL="YOUR_SUPABASE_URL"
NEXT_PUBLIC_SUPABASE_ANON_KEY="YOUR_SUPABASE_ANON_KEY"
```

### 4. Run the Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser to see the application.

## 🌐 API Endpoints

The application uses the following API routes:

-   `POST /api/safetyCheck`: The primary endpoint that receives text from the client, sends it to the Gemini API for analysis, and returns a moderated response.
-   `POST /api/chat`: A general-purpose endpoint for other chat-related functionalities.

## 🤝 Contributing

Contributions are welcome! If you have suggestions for improvements, please open an issue or submit a pull request.

1.  Fork the Project
2.  Create your Feature Branch (`git checkout -b feature/AmazingFeature`)
3.  Commit your Changes (`git commit -m 'Add some AmazingFeature'`)
4.  Push to the Branch (`git push origin feature/AmazingFeature`)
5.  Open a Pull Request

## 📄 License

This project is distributed under the MIT License. See `LICENSE` for more information.