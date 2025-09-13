// tutorials.js - Interactive tutorials functionality

let currentStep = 0;
let tutorialSteps = [];

document.getElementById('start-tutorial-btn').addEventListener('click', function() {
    const topic = document.getElementById('tutorial-select').value;
    const contentDiv = document.getElementById('tutorial-content');
    const nextBtn = document.getElementById('next-step-btn');

    // Mock tutorial steps based on topic (replace with actual AI-generated content later)
    if (topic === 'variables') {
        tutorialSteps = [
            'Step 1: Variables are containers for storing data values.\nExample: let x = 5;',
            'Step 2: Data types include numbers, strings, booleans.\nExample: let name = "John";',
            'Step 3: You can change variable values.\nExample: x = 10;',
            'Step 4: Practice: Declare a variable and assign it a value.'
        ];
    } else if (topic === 'loops') {
        tutorialSteps = [
            'Step 1: Loops repeat code execution.\nExample: for loop.',
            'Step 2: For loop syntax: for (let i = 0; i < 5; i++) { ... }',
            'Step 3: While loop: while (condition) { ... }',
            'Step 4: Practice: Write a loop to print numbers 1 to 5.'
        ];
    } else if (topic === 'functions') {
        tutorialSteps = [
            'Step 1: Functions are blocks of reusable code.\nExample: function greet() { ... }',
            'Step 2: Parameters: function add(a, b) { return a + b; }',
            'Step 3: Calling functions: greet();',
            'Step 4: Practice: Write a function to calculate area of a circle.'
        ];
    } else {
        tutorialSteps = [
            'Step 1: Objects group related data and functions.\nExample: let person = { name: "John" };',
            'Step 2: Accessing properties: person.name',
            'Step 3: Classes: class Car { ... }',
            'Step 4: Practice: Create an object representing a book.'
        ];
    }

    currentStep = 0;
    contentDiv.style.display = 'block';
    contentDiv.textContent = tutorialSteps[currentStep];
    nextBtn.style.display = 'inline-block';
});

document.getElementById('next-step-btn').addEventListener('click', function() {
    currentStep++;
    const contentDiv = document.getElementById('tutorial-content');
    const nextBtn = document.getElementById('next-step-btn');

    if (currentStep < tutorialSteps.length) {
        contentDiv.textContent = tutorialSteps[currentStep];
    } else {
        contentDiv.textContent += '\n\nTutorial completed! Try the exercises to practice.';
        nextBtn.style.display = 'none';
    }
});
