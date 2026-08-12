import { useState } from "react";

import Card from "../components/ui/Card";
import Button from "../components/ui/Button";
import Loading from "../components/shared/Loading";
import Error from "../components/shared/Error";

export default function InterviewPrep() {
  const [role, setRole] = useState("");

  const [questions, setQuestions] = useState([]);

  const [loading, setLoading] = useState(false);

  const [error, setError] = useState("");

  const generateQuestions = async () => {
    if (!role.trim()) return;

    try {
      setLoading(true);
      setError("");

      // ---------- Demo ----------
      setTimeout(() => {
        setQuestions([
          "Tell me about yourself.",
          `Why do you want to become a ${role}?`,
          "Explain one challenging project you worked on.",
          "Difference between REST API and GraphQL.",
          "Explain JavaScript Promises.",
          "What are React Hooks?",
          "Difference between SQL and NoSQL.",
          "How do you optimize website performance?",
          "Describe a difficult bug you solved.",
          "Do you have any questions for us?",
        ]);

        setLoading(false);
      }, 1500);

      /*
      // FastAPI

      const res = await axios.post(
        "http://localhost:8000/api/interview",
        {
          role,
        }
      );

      setQuestions(res.data.questions);
      */

    } catch {
      setLoading(false);
      setError("Failed to generate interview questions.");
    }
  };

  if (loading) {
    return (
      <Loading
        title="Preparing Interview"
        message="AI is generating interview questions..."
      />
    );
  }

  if (error) {
    return (
      <Error
        title="Something went wrong"
        message={error}
      />
    );
  }

  return (
    <div className="space-y-8">

      <Card
        title="AI Interview Preparation"
        subtitle="Generate role-specific interview questions"
      >
        <div className="flex gap-4 flex-col md:flex-row">

          <input
            value={role}
            onChange={(e) =>
              setRole(e.target.value)
            }
            placeholder="Example: Frontend Developer"
            className="input flex-1"
          />

          <Button
            onClick={generateQuestions}
          >
            Generate Questions
          </Button>

        </div>
      </Card>

      {questions.length > 0 && (

        <Card
          title="Interview Questions"
        >
          <div className="space-y-4">

            {questions.map((question, index) => (

              <div
                key={index}
                className="
                  rounded-xl
                  border
                  border-slate-200
                  dark:border-slate-700
                  p-4
                  bg-white
                  dark:bg-slate-900
                "
              >
                <h3 className="font-semibold mb-2">
                  Question {index + 1}
                </h3>

                <p>{question}</p>

              </div>

            ))}

          </div>
        </Card>

      )}

    </div>
  );
}