import "./globals.css";

export const metadata = {
  title: "InterviewIQ | AI Mock Interview Platform",
  description:
    "Practice mock interviews with AI-generated questions and get instant feedback to improve your interview skills.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}