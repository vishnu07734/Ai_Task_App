
function generateTaskSteps(title) {
  return [
    `Understand the requirements for: ${title}`,
    "Break the task into smaller activities",
    "Identify the tools and resources needed",
    "Complete the first activity",
    "Review your progress and fix any issues",
    "Test the completed work",
    "Mark the task as completed"
  ];
}

module.exports = { generateTaskSteps };
