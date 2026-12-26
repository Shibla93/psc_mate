
import { useState } from "react";
import { ldcSyllabus, type SyllabusTopic } from "./data/syllabus";


function Syllabus() {
  const [completed, setCompleted] = useState<Set<string>>(new Set());
  const [expandedSubjects, setExpandedSubjects] = useState<Set<string>>(new Set());
  const [expandedTopics, setExpandedTopics] = useState<Set<string>>(new Set());

  // Count leaf topics
  const countTopics = (topics: SyllabusTopic[]): number => {
    return topics.reduce((total, topic) => {
      if (topic.children && topic.children.length > 0) {
        return total + countTopics(topic.children);
      }
      return total + 1;
    }, 0);
  };

  // Count completed topics
  const countCompleted = (topics: SyllabusTopic[]): number => {
    return topics.reduce((total, topic) => {
      if (topic.children && topic.children.length > 0) {
        return total + countCompleted(topic.children);
      }
      return total + (completed.has(topic.id) ? 1 : 0);
    }, 0);
  };

  const totalTopics = ldcSyllabus.reduce(
    (total, subject) => total + countTopics(subject.topics),
    0
  );

  const totalCompleted = completed.size;
  const overallProgress =
    totalTopics > 0
      ? Math.round((totalCompleted / totalTopics) * 100)
      : 0;

  // Toggle subject
  const toggleSubject = (id: string) => {
    setExpandedSubjects((previous) => {
      const updated = new Set(previous);

      if (updated.has(id)) {
        updated.delete(id);
      } else {
        updated.add(id);
      }

      return updated;
    });
  };

  // Toggle topic
  const toggleTopic = (id: string) => {
    setExpandedTopics((previous) => {
      const updated = new Set(previous);

      if (updated.has(id)) {
        updated.delete(id);
      } else {
        updated.add(id);
      }

      return updated;
    });
  };

  // Mark topic completed
  const toggleCompleted = (id: string) => {
    setCompleted((previous) => {
      const updated = new Set(previous);

      if (updated.has(id)) {
        updated.delete(id);
      } else {
        updated.add(id);
      }

      return updated;
    });
  };

  // Display topics recursively
  const renderTopic = (topic: SyllabusTopic, level = 0) => {
    const hasChildren =
      topic.children && topic.children.length > 0;

    const isExpanded = expandedTopics.has(topic.id);
    const isCompleted = completed.has(topic.id);

    return (
      <div key={topic.id} className="mt-3">
        <div
          className="flex items-center gap-3 rounded-lg p-3 hover:bg-slate-50"
          style={{ marginLeft: `${level * 16}px` }}
        >
          {hasChildren ? (
            <button
              onClick={() => toggleTopic(topic.id)}
              className="flex flex-1 items-center justify-between text-left"
            >
              <span className="font-medium text-slate-700">
                {topic.title}
              </span>

              <span className="text-slate-400">
                {isExpanded ? "−" : "+"}
              </span>
            </button>
          ) : (
            <>
              <input
                type="checkbox"
                checked={isCompleted}
                onChange={() => toggleCompleted(topic.id)}
                className="h-4 w-4 cursor-pointer accent-indigo-600"
              />

              <span
                className={`flex-1 text-sm ${
                  isCompleted
                    ? "text-slate-400 line-through"
                    : "text-slate-700"
                }`}
              >
                {topic.title}
              </span>
            </>
          )}
        </div>

        {hasChildren && isExpanded && (
          <div className="border-l border-slate-200 ml-4">
            {topic.children!.map((child) =>
              renderTopic(child, level + 1)
            )}
          </div>
        )}
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-slate-50 p-4 md:p-6">

      {/* Header */}
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-slate-800">
          Kerala PSC LDC Syllabus
        </h1>

        <p className="mt-2 text-sm text-slate-500">
          Track your subject-wise syllabus completion.
        </p>
      </div>

      {/* Overall Progress */}
      <div className="mb-6 rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="font-semibold text-slate-800">
              Overall Progress
            </h2>

            <p className="mt-1 text-sm text-slate-500">
              {totalCompleted} of {totalTopics} topics completed
            </p>
          </div>

          <span className="text-2xl font-bold text-indigo-600">
            {overallProgress}%
          </span>
        </div>

        <div className="mt-4 h-3 overflow-hidden rounded-full bg-slate-100">
          <div
            className="h-full rounded-full bg-indigo-600 transition-all duration-300"
            style={{ width: `${overallProgress}%` }}
          />
        </div>
      </div>

      {/* Subject Cards */}
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">

        {ldcSyllabus.map((subject) => {
          const isExpanded = expandedSubjects.has(subject.id);

          const subjectTotal = countTopics(subject.topics);
          const subjectCompleted = countCompleted(subject.topics);

          const subjectProgress =
            subjectTotal > 0
              ? Math.round(
                  (subjectCompleted / subjectTotal) * 100
                )
              : 0;

          return (
            <div
              key={subject.id}
              className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm"
            >

              {/* Subject Header */}
              <button
                onClick={() => toggleSubject(subject.id)}
                className="w-full p-5 text-left hover:bg-slate-50"
              >
                <div className="flex items-center justify-between gap-3">

                  <div>
                    <h3 className="font-semibold text-slate-800">
                      {subject.title}
                    </h3>

                    <p className="mt-1 text-sm text-slate-500">
                      {subjectCompleted} / {subjectTotal} topics completed
                    </p>
                  </div>

                  <div className="text-right">
                    <p className="font-bold text-indigo-600">
                      {subject.marks} Marks
                    </p>

                    <p className="mt-1 text-xs text-slate-500">
                      {subjectProgress}%
                    </p>
                  </div>

                </div>

                <div className="mt-4 h-2 overflow-hidden rounded-full bg-slate-100">
                  <div
                    className="h-full rounded-full bg-indigo-600 transition-all duration-300"
                    style={{ width: `${subjectProgress}%` }}
                  />
                </div>

                <div className="mt-3 text-right text-sm text-slate-400">
                  {isExpanded ? "▲ Hide Topics" : "▼ View Topics"}
                </div>
              </button>

              {/* Topic List */}
              {isExpanded && (
                <div className="border-t border-slate-200 p-4">
                  {subject.topics.map((topic) =>
                    renderTopic(topic)
                  )}
                </div>
              )}

            </div>
          );
        })}

      </div>
    </div>
  );
}

export default Syllabus;
