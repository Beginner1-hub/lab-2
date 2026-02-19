// Part 2.1 — console levels
console.log('This is a log message ✅');
console.info('This is an info message ℹ️');
console.warn('This is a warning message ⚠️');
console.error('This is an error message ❌');

// Part 2.2 — console.table()
const demo = [
  { name: 'Asha', country: 'Nepal', age: 20 },
  { name: 'Rafi', country: 'Bangladesh', age: 22 }
];

console.table(demo);

// Part 2.3 — console.assert()
const ageValue = Number('not-a-number');
console.assert(Number.isFinite(ageValue), 'Age must be a number');

// Part 2.4 — console.time()
console.time('loop1');
let total = 0;
for (let i = 0; i < 1000000; i++) total += i;
console.timeEnd('loop1');
console.log('total =', total);

console.time('loop2');
total = 0;
for (let i = 0; i < 2000000; i++) total += i;
console.timeEnd('loop2');
console.log('total =', total);


// Part 3.1 — const by default
const moduleCode = 'CTEC3705';
const lesson = 'Week 2: JavaScript Foundations';
const isLab = true;
const room = 101;

console.log(moduleCode, typeof moduleCode); 
console.log(lesson, typeof lesson);         
console.log(isLab, typeof isLab);           
console.log(room, typeof room);             

// Part 3.2 — let for reassignment
let counter = 0;
console.log('Counter =', counter);

counter += 1;
console.log('Counter =', counter);

counter += 1;
console.log('Counter =', counter);

counter += 1;
console.log('Counter =', counter);

// Part 3.3 — template literal + DOM update
const pageTitle = document.querySelector('#pageTitle');
pageTitle.textContent = `${moduleCode} — ${lesson}`;

// Part 4.1 — students array
const students = [];

// Part 4.2 — add student objects
// Select form elements
const nameInput = document.querySelector('#nameInput');
const countryInput = document.querySelector('#countryInput');
const ageInput = document.querySelector('#ageInput');
const skillsInput = document.querySelector('#skillsInput');
const formMsg = document.querySelector('#formMsg');
const addBtn = document.querySelector('#addBtn');

// Event listener for Add student
addBtn.addEventListener('click', () => {
  // Read and clean inputs
  const name = nameInput.value.trim();
  const country = countryInput.value;
  const age = Number(ageInput.value);
  const skillsArr = skillsInput
    .split(',')
    .map(s => s.trim())
    .filter(s => s.length > 0);

  // Validation
  if (name === '') {
    formMsg.textContent = 'Name cannot be empty!';
    return;
  }
  if (country === '') {
    formMsg.textContent = 'Please select a country!';
    return;
  }
  if (!Number.isFinite(age) || age < 0) {
    formMsg.textContent = 'Please enter a valid age!';
    return;
  }
  if (skillsArr.length === 0) {
    formMsg.textContent = 'Please add at least one skill!';
    return;
  }

  // Add student object to array
  const student = { name, country, age, skills: skillsArr };
  students.push(student);

  // Feedback
  formMsg.textContent = `Student ${name} added!`;

  // Optional: clear inputs
  nameInput.value = '';
  countryInput.value = '';
  ageInput.value = '';
  skillsInput.value = '';

  // Render updated list
  renderStudentList(students);
});


// Part 4.3 — render student list
const studentList = document.querySelector('#studentList');

//Part 4.4 — renderStudentList function
function renderStudentList(list) {
  const ul = document.querySelector('#studentList');
  ul.innerHTML = ''; // Clear existing list

  for (const student of list) {
    const li = document.createElement('li');
    li.textContent = `${student.name} (${student.country}) — age ${student.age} — skills: ${student.skills.join(', ')}`;
    ul.appendChild(li);
  }

  // Update summary
  const summary = document.querySelector('#summary');
  summary.textContent = list.length ? `${list.length} student(s) in the list.` : 'No students yet.';
}

//part 4.5 — initial render
// Clear form button
const clearBtn = document.querySelector('#clearBtn');
clearBtn.addEventListener('click', () => {
  nameInput.value = '';
  countryInput.value = '';
  ageInput.value = '';
  skillsInput.value = '';
  formMsg.textContent = 'Form cleared.';
});

// Reset list button
const resetBtn = document.querySelector('#resetBtn');
resetBtn.addEventListener('click', () => {
  if (confirm('Are you sure you want to reset the student list?')) {
    students.length = 0; // Clear array
    renderStudentList(students);
  }
});


//Task 5.1

// Inside the addBtn click event, after adding the student:
formMsg.textContent = skillsArr.length >= 3 
  ? `Student ${name} added! Good progress with ${skillsArr.length} skills.` 
  : `Student ${name} added! Keep going, add more skills.`;


  //Task 5.2
  function greetStudent(student) {
  let greeting;
  switch (student.country) {
    case 'Nepal':
      greeting = `Namaste, ${student.name}!`;
      break;
    case 'Bangladesh':
      greeting = `Assalamu Alaikum, ${student.name}!`;
      break;
    case 'Denmark':
      greeting = `Hej, ${student.name}!`;
      break;
    default:
      greeting = `Hello, ${student.name}!`;
  }
  return greeting;
}

//Task 5.3
// Pick a random student and greet
const randomIndex = Math.floor(Math.random() * students.length);
if (students.length > 0) {
  const randomStudent = students[randomIndex];
  console.log(greetStudent(randomStudent));
}

//Task 6.1
const avgBtn = document.querySelector('#avgBtn');
const summary = document.querySelector('#summary');

avgBtn.addEventListener('click', () => {
  if (students.length === 0) {
    summary.textContent = 'No students to calculate average age.';
    return;
  }

  // Compute sum of ages
  let totalAge = 0;
  for (const student of students) {
    totalAge += student.age;
  }

  // Compute average and round to 1 decimal
  const avgAge = (totalAge / students.length).toFixed(1);

  summary.textContent = `Average age of students: ${avgAge}`;
});


//Task 6.2
const randomBtn = document.querySelector('#randomBtn');

randomBtn.addEventListener('click', () => {
  if (students.length === 0) {
    summary.textContent = 'No students to pick from.';
    return;
  }

  // Pick a random index
  const randomIndex = Math.floor(Math.random() * students.length);
  const randomStudent = students[randomIndex];

  // Use the switch greeting from Part 5
  const greeting = greetStudent(randomStudent);

  summary.textContent = `${greeting} They are ${randomStudent.age} years old.`;
});


//Task 7.1
// Inside addBtn click event (already added in Part 4)
const skillsArr = skillsInput.value
  .split(',')             // Split by comma
  .map(s => s.trim())     // Remove spaces around each skill
  .filter(s => s.length > 0); // Remove empty strings

// Example for console debugging
console.log('Cleaned skills:', skillsArr);


//Task 7.2
const demoEmail = '  sujanadhikari053@gmail.com  ';
const cleanedEmail = demoEmail.trim();
console.log('Valid email?', cleanedEmail.includes('@')); // true

//Task 7.3
let message = 'Welcome to the student helper app!';
let newMessage = message.replace('student', 'profile');
console.log(newMessage); // "Welcome to the profile helper app!"


//Task 8.2
const navLink = document.querySelector('.navLink');
const icon = navLink.querySelector('.icon');

navLink.addEventListener('mouseenter', () => {
  icon.style.background = '#bbb';
  navLink.style.transform = 'scale(1.02)';
});

navLink.addEventListener('mouseleave', () => {
  icon.style.background = '#ddd';
  navLink.style.transform = 'scale(1)';
});


//Task 9.1
const filterBtn = document.querySelector('#filterBtn');

filterBtn.addEventListener('click', () => {
  const filteredStudents = students.filter(student => 
    student.country === 'Nepal' || student.country === 'Bangladesh'
  );

  renderStudentList(filteredStudents);

  summary.textContent = filteredStudents.length 
    ? `Filtered list: ${filteredStudents.length} student(s)` 
    : 'No students from Nepal or Bangladesh.';
});


//Task 9.2
const upperNames = students.map(student => student.name.toUpperCase());
console.table(upperNames);


//Task 9.3
students.forEach(student => {
  console.log(`${student.name} from ${student.country}`);
});


//Task 10.1
// Example student object
const student = { name: 'Sujan', country: 'Nepal', age: 25 };

// Add a property using bracket notation
student['full name'] = student.name;  // key has a space
console.log(student);


//Task 10.2
const demoObj = {
  name: 'Bibek',
  country: 'Nepal',
  age: 20
};

for (const key in demoObj) {
  console.log(`${key}: ${demoObj[key]}`);
}










