function isValidDate(d, m, y) {
  const date = new Date(y, m - 1, d);
  return date.getFullYear() === y &&
         date.getMonth() === m - 1 &&
         date.getDate() === d;
}

document.getElementById('ageForm').addEventListener('submit', function(e) {
  e.preventDefault();

  const day = parseInt(document.getElementById('day').value, 10);
  const month = parseInt(document.getElementById('month').value, 10);
  const year = parseInt(document.getElementById('year').value, 10);
  const errorDiv = document.getElementById('error');
  const resultDiv = document.getElementById('result');
  errorDiv.textContent = '';
  resultDiv.textContent = '';

  const today = new Date();
  const birthDate = new Date(year, month - 1, day);

  // Input validation
  if (!isValidDate(day, month, year)) {
    errorDiv.textContent = 'Please enter a valid date of birth.';
    return;
  }
  if (birthDate > today) {
    errorDiv.textContent = 'Date of birth cannot be in the future.';
    return;
  }

  // Calculate age
  let years = today.getFullYear() - year;
  let months = today.getMonth() - (month - 1);
  let days = today.getDate() - day;

  if (days < 0) {
    // Borrow days from previous month
    months -= 1;
    const prevMonth = new Date(today.getFullYear(), today.getMonth(), 0);
    days += prevMonth.getDate();
  }
  if (months < 0) {
    years -= 1;
    months += 12;
  }

  resultDiv.textContent = `Your age is ${years} years, ${months} months, and ${days} days.`;
});


