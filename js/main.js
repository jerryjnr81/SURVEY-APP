const questions = [
    {
        question: "What is your favorite color?",
        options: ["Red", "Blue", "Green", "Yellow"]
    },
    {
        question: "What is your favorite food?",
        options: ["Pizza", "Burger", "Rice", "Other"]
    },
    {
        question: "Which season do you like most?",
        options: ["Spring", "Summer", "Autumn", "Winter"]
    },
    {
        question: "What's your favourite car brand?",
        options: ["Toyota", "BMW", "Benz", "Other"]
    },
    {
        question: "What is your favorite cloth brand?",
        options: ["Fendi", "Prada", "Gucci", "Other"]
    },
    {
        question: "What is your favorite sport?",
        options: ["Football", "Basketball", "Tennis", "Other"]
    },
    {
        question: "What is your favorite movie genre?",
        options: ["Action", "Comedy", "Drama", "Other"]
    },
    {
        question: "What is your favorite music genre?",
        options: ["Pop", "Rock", "Jazz", "Other"]
    },
    {
        question: "What is your favorite hobby?",
        options: ["Reading", "Traveling", "Gaming", "Other"]
    },
    {
        question: "What is your favorite animal?",
        options: ["Dog", "Cat", "Bird", "Other"]
    },
    {
        question: "What is your favorite vacation destination?",
        options: ["Beach", "Mountains", "City", "Other"]
    },
    {
        question: "What is your favorite book genre?",
        options: ["Fiction", "Non-Fiction", "Mystery", "Other"]
    },
    {
        question: "What is your favorite type of cuisine?",
        options: ["Italian", "Chinese", "Mexican", "Other"]
    },
    {
        question: "What is your favorite type of weather?",
        options: ["Sunny", "Rainy", "Snowy", "Other"]
    },
    {
        question: "What is your favorite type of drink?",
        options: ["Coffee", "Tea", "Juice", "Other"]
    },
    {
        question: "What is your favorite type of dessert?",
        options: ["Cake", "Ice Cream", "Cookies", "Other"]
    },
    {
        question: "What is your favorite type of technology?",
        options: ["Smartphone", "Laptop", "Tablet", "Other"]
    },
    {
        question: "What is your favorite type of art?",
        options: ["Painting", "Sculpture", "Photography", "Other"]
    },
    {
        question: "What is your favorite type of dance?",
        options: ["Ballet", "Hip Hop", "Salsa", "Other"]
    },
    {
        question: "What is your favorite type of exercise?",
        options: ["Running", "Yoga", "Weightlifting", "Other"]
    }
];

let currentQuestion = 0;
const answers = [];

const surveyDiv = document.getElementById('survey');
const nextBtn = document.getElementById('nextBtn');

function showQuestion(index) {
    const q = questions[index];
    let html = `<h2>Question ${index + 1} of ${questions.length}</h2>`;
    html += `<p>${q.question}</p>`;
    html += '<form id="optionsForm">';
    q.options.forEach((opt, i) => {
        html += `<label><input type='radio' name='option' value='${opt}' ${answers[index] === opt ? 'checked' : ''}> ${opt}</label><br>`;
    });
    html += '</form>';
    surveyDiv.innerHTML = html;
    nextBtn.style.display = 'inline-block';
    nextBtn.textContent = (index === questions.length - 1) ? 'Done' : 'Next';
}

nextBtn.addEventListener('click', () => {
    const form = document.getElementById('optionsForm');
    const selected = form.option.value;
    if (!selected) {
        alert('Please select an option.');
        return;
    }
    answers[currentQuestion] = selected;
    currentQuestion++;
    if (currentQuestion < questions.length) {
        showQuestion(currentQuestion);
    } else {
        showResults();
    }
});

function showResults() {
    let html = '<h2>Survey Complete!</h2><ul>';
    questions.forEach((q, i) => {
        html += `<li><strong>${q.question}</strong><br>Answer: ${answers[i]}</li>`;
    });
    html += '</ul>';
    surveyDiv.innerHTML = html;
    nextBtn.style.display = 'none';
}

showQuestion(currentQuestion);