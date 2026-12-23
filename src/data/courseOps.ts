// Course operations content — the single editable source for instructor,
// policies, and grading. Schema-driven: pages render these values, nothing
// is hardcoded per page.

export interface CourseOps {
  instructor: {
    name: string;
    contactNote: string;
  };
  grading: {
    headline: string;
    points: string[];
  };
  policies: {
    title: string;
    body: string;
  }[];
}

export const courseOps: CourseOps = {
  instructor: {
    name: 'Course staff',
    contactNote:
      'Contact details are distributed through your institution\u2019s course channel. Account and data requests can also be made from your profile page at any time.',
  },
  grading: {
    headline: 'How completion is measured',
    points: [
      'Exercises, quizzes, and challenges are graded server-side. Your browser never receives answer keys — submissions are scored by the server and only the verdict returns.',
      'Only server-verified results count as completion evidence. Local progress in your browser is a convenience mirror, not a record — it syncs across devices but cannot certify anything.',
      'Consensus trees are working documents, not exams. They capture your reasoning process and are never graded for correctness against the canonical tree; the advisory LLM signals (when enabled) are formative feedback, not marks.',
      'Test checkpoints (Test 1–3) combine consensus reasoning tasks with an auto-graded quiz. There is no negative marking — incorrect attempts cost nothing but a retry.',
      'Late policy: the course is self-paced; lesson content unlocks by completion, not by calendar. Institutional deadlines, where they exist, are set by your instructor and do not change what the platform records.',
    ],
  },
  policies: [
    {
      title: 'Academic integrity',
      body: 'The assistant and all platform feedback exist to help you reason, not to reason for you — the assistant is deliberately instructed to refuse direct answers. Submitting work that is not your own reasoning violates the course integrity policy; the consensus tree is itself a record of how you got there.',
    },
    {
      title: 'Data & privacy',
      body: 'Progress, synced trees, and graded attempts are stored to enable cross-device continuity and instructor feedback. Instructors can view enrolled students\u2019 progress and reasoning trees. You can export or delete everything from your profile page at any time — deletion is immediate and total.',
    },
  ],
};
