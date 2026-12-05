  //Submit Taken from https://www.youtube.com/shorts/ho_30dN-GMM
  const form = document.getElementById('contactForm');
  
  //const submit = document.getElementById('submit');

  let uniqueId = (form.length-2)/2
  //console.log((form.length-2)/2)

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const data = new FormData(e.target);
    const entries = Object.fromEntries(data.entries());
    console.log(entries)
  });

  document.getElementById("addInput").addEventListener("click", () => {
    uniqueId++;

    const input = document.createElement("input");
    input.id = 'input';
    input.type = 'text';
    input.placeholder = 'No need to fill out'

    const question = document.createElement("input");
    question.id = 'question' + uniqueId;
    question.name = 'question' + uniqueId;
    question.type = 'text';
    question.placeholder = 'Put Question Here'

    const lineBreak = document.createElement('br');

    const contactForm = document.getElementById('contactForm');
    contactForm.appendChild(input);
    contactForm.appendChild(question);
    contactForm.insertBefore(question, submit);
    contactForm.insertBefore(input, submit);
    contactForm.insertBefore(lineBreak, submit);
  });

  document.getElementById("addCheckbox").addEventListener("click", () => {
    uniqueId++;

    const checkbox = document.createElement("input");
    checkbox.id = 'checkbox';
    checkbox.name = 'checkbox' + uniqueId;
    checkbox.type = "checkbox";
    

    const input = document.createElement("input");
    input.id = 'checkbox' + uniqueId;
    input.type = 'text';
    input.name = 'checkbox' + uniqueId

    const lineBreak = document.createElement('br');

    const contactForm = document.getElementById('contactForm');
    contactForm.appendChild(checkbox);
    contactForm.appendChild(input);
    contactForm.insertBefore(checkbox, submit);
    contactForm.insertBefore(input, submit);
    contactForm.insertBefore(lineBreak, submit);
  });