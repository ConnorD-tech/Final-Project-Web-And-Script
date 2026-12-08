const form = document.getElementById('contactForm');

if (form) {
  const questionsContainer = document.getElementById('questions');
  const errorMessage = document.getElementById('saveError');
  let questionNumber = 0;

  //Creates a question card for short answer questions
  function createQuestionCard(type, label, promptValue) {
    questionNumber += 1;

    const card = document.createElement('fieldset');
    card.className = 'question-card mb-3';
    card.dataset.type = type;

    const legend = document.createElement('legend');
    legend.textContent = `${label} ${questionNumber}`;
    card.appendChild(legend);

    const promptLabel = document.createElement('label');
    promptLabel.textContent = 'Question';
    promptLabel.className = 'form-label';

    const prompt = document.createElement('input');
    prompt.type = 'text';
    prompt.className = 'form-control question-prompt mb-2';
    prompt.placeholder = 'Enter the question';
    prompt.value = promptValue || '';
    prompt.required = true;

    card.append(promptLabel, prompt);
    return card;
  }

  //Adds an option input for multiple choice questions
  function addOption(optionsContainer, value) {
    const option = document.createElement('input');
    option.type = 'text';
    option.className = 'form-control question-option mb-2';
    option.placeholder = 'Enter an answer option';
    option.value = value || '';
    option.required = true;
    optionsContainer.appendChild(option);
  }

  //Creates a question card for multiple choice questions
  function createMultipleChoiceCard(question) {
    const card = createQuestionCard(
      'multipleChoice',
      'Multiple-choice question',
      question ? question.prompt : ''
    );
    const optionsContainer = document.createElement('div');
    optionsContainer.className = 'question-options';
    const options = question && Array.isArray(question.options)
      ? question.options
      : ['', ''];
    options.forEach((option) => addOption(optionsContainer, option));

    const addOptionButton = document.createElement('button');
    addOptionButton.type = 'button';
    addOptionButton.className = 'btn btn-secondary btn-sm mb-3';
    addOptionButton.textContent = 'Add option';
    addOptionButton.addEventListener('click', () => addOption(optionsContainer));

    card.append(optionsContainer, addOptionButton);
    questionsContainer.appendChild(card);
  }

  //Adds a saved question to the form when editing
  function addSavedQuestion(question) {
    if (question.type === 'multipleChoice') {
      createMultipleChoiceCard(question);
      return;
    }

    questionsContainer.appendChild(
      createQuestionCard('shortAnswer', 'Short-answer question', question.prompt)
    );
  }

  document.getElementById('addInput').addEventListener('click', () => {
    questionsContainer.appendChild(
      createQuestionCard('shortAnswer', 'Short-answer question')
    );
  });

  document.getElementById('addCheckbox').addEventListener('click', () => {
    createMultipleChoiceCard();
  });

  const initialQuestions = form.dataset.initialQuestions;
  if (initialQuestions) {
    JSON.parse(initialQuestions).forEach(addSavedQuestion);
  }

  //Handles form submission and sends data to the server
  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    errorMessage.hidden = true;

    const questions = Array.from(
      questionsContainer.querySelectorAll('.question-card')
    ).map((card) => ({
      type: card.dataset.type,
      prompt: card.querySelector('.question-prompt').value.trim(),
      options: Array.from(card.querySelectorAll('.question-option'))
        .map((option) => option.value.trim())
    }));

    try {
      const response = await fetch(form.action, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          nameOfQuiz: document.getElementById('nameOfQuiz').value.trim(),
          questions
        })
      });
      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.error || 'Unable to save the quiz.');
      }

      window.location.assign(result.redirect);
    } catch (error) {
      errorMessage.textContent = error.message;
      errorMessage.hidden = false;
    }
  });
}
