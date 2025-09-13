// exercises.js - Exercise generation functionality

document.getElementById('generate-exercise-btn').addEventListener('click', function() {
    const difficulty = document.getElementById('difficulty-select').value;
    const resultDiv = document.getElementById('exercise-result');

    // Mock exercise generation based on difficulty (replace with actual AI integration later)
    let exercise = 'Generated Exercise (' + difficulty + ' level):\n\n';
    if (difficulty === 'easy') {
        exercise += 'Task: Write a function that adds two numbers.\n';
        exercise += 'Example: add(2, 3) should return 5.\n';
    } else if (difficulty === 'medium') {
        exercise += 'Task: Write a function that reverses a string.\n';
        exercise += 'Example: reverse("hello") should return "olleh".\n';
    } else {
        exercise += 'Task: Implement a binary search algorithm.\n';
        exercise += 'Example: Search for 5 in [1,3,5,7,9] should return index 2.\n';
    }
    exercise += '\nHints:\n';
    exercise += '- Think about the algorithm step by step.\n';
    exercise += '- Test with edge cases.\n';

    resultDiv.style.display = 'block';
    resultDiv.textContent = exercise;
});
