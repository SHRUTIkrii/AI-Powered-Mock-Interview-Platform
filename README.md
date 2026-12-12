# InterviewIQ – AI Mock Interview Platform

InterviewIQ is an AI-powered mock interview platform that helps students and job seekers practice interview questions and improve their interview skills through AI-based evaluation and feedback.

## Features

- AI-generated interview questions
- Multiple interview categories
- Different difficulty levels
- User answer submission
- AI-powered answer evaluation
- Individual question scores
- Overall interview performance score
- Detailed feedback and improvement suggestions
- Sample improved answers
- Interview history
- Interview reports

## Tech Stack

- Next.js
- React.js
- JavaScript
- Tailwind CSS
- MongoDB
- Mongoose
- Google Gemini AI API
- Node.js

## Installation

1. Clone the repository:

   ```bash
   git clone https://github.com/SHRUTIkrii/AI-Powered-Mock-Interview-Platform.git
   ```

2. Open the project folder:

   ```bash
   cd InterviewIQ
   ```

3. Install dependencies:

   ```bash
   npm install
   ```

4. Create a `.env.local` file in the root folder and add:

   ```env
   MONGODB_URI=your_mongodb_connection_string
   GEMINI_API_KEY=your_gemini_api_key
   JWT_SECRET=your_secret_key
   ```

5. Start the development server:

   ```bash
   npm run dev
   ```

6. Open in your browser:

   http://localhost:3000

## Project Structure

```text
InterviewIQ/
├── app/
│   ├── api/
│   │   ├── auth/
│   │   ├── interviews/
│   │   ├── evaluate/
│   │   └── generate-questions/
│   ├── dashboard/
│   ├── history/
│   ├── practice/
│   ├── login/
│   ├── register/
│   ├── globals.css
│   ├── layout.js
│   └── page.js
├── lib/
├── models/
├── public/
├── .gitignore
├── package.json
└── README.md
```

## AI Evaluation

InterviewIQ uses Google Gemini AI to evaluate submitted answers and provide:

- Individual answer scores
- Strengths
- Areas for improvement
- Sample improved answers
- Communication tips
- Overall performance feedback

## Future Improvements

- User authentication
- Personal interview progress tracking
- More interview categories
- Enhanced performance analytics

## Author

Developed as an AI-powered interview practice project.

## License

This project is created for educational purposes.
