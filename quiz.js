document.addEventListener('DOMContentLoaded', () => {
    function checkAnswer() {
    // Function body
        let correctAnswer = "4"; // Example correct answer
        let userAnswer = document.querySelector('input[name="quiz"]:checked').value;
        if (userAnswer === correctAnswer) {
            const feedback = document.getElementById("feedback");
            feedback.textContent = "Correct! Well done.";
        } else {
            const feedback = document.getElementById("feedback");
            feedback.textContent = "That's incorrect. Try again!";
        }   
    }

    const submitButton = document.getElementById("submit-answer");
    submitButton.addEventListener("click", checkAnswer);
});