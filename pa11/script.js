// script.js

// Add event listener for the load event
window.addEventListener('load', addListeners);

// Function to add event listeners
function addListeners() {
  // Event handler for weight input element
  const weightInput = document.getElementById('weight');
  weightInput.addEventListener('change', calculateKennelSize);

  // Event handler for days input element
  const daysInput = document.getElementById('days');
  daysInput.addEventListener('change', calculateBoardingCost);

  // Event handlers for checkboxes
  const singCheckbox = document.getElementById('sing');
  singCheckbox.addEventListener('change', toggleDisplayAndUpdateTotalCost);

  const cuteCheckbox = document.getElementById('cute');
  cuteCheckbox.addEventListener('change', toggleDisplayAndUpdateTotalCost);

  const trickCheckbox = document.getElementById('trick');
  trickCheckbox.addEventListener('change', toggleDisplayAndUpdateTotalCost);
}

// Function to calculate kennel size based on pet weight
function calculateKennelSize() {
  const weightInput = document.getElementById('weight');
  const sizeElement = document.getElementById('size');
  const weight = parseFloat(weightInput.value);

  let size = '';
  if (isNaN(weight)) {
    size = '';
  } else if (weight <= 4) {
    size = 'mini';
  } else if (weight <= 12) {
    size = 'small';
  } else if (weight <= 50) {
    size = 'medium';
  } else {
    size = 'large';
  }

  sizeElement.value = size;
  updateTotalCost(); // Update total cost when size is calculated
}

// Function to calculate boarding cost based on the number of days
function calculateBoardingCost() {
  const daysInput = document.getElementById('days');
  const boardingFeeElement = document.getElementById('boardingFee');
  const days = parseInt(daysInput.value);

  if (isNaN(days)) {
    daysInput.value = 0;
    boardingFeeElement.value = '0.00';
  } else {
    const boardingFee = (19.99 * days).toFixed(2);
    boardingFeeElement.value = boardingFee;
  }

  updateTotalCost(); // Update total cost when boarding cost is calculated
}

// Function to toggle display of additional fields and update total cost
function toggleDisplayAndUpdateTotalCost(event) {
  const checkbox = event.target;
  const divId = checkbox.id + 'Add';
  const additionalDiv = document.getElementById(divId);
  additionalDiv.style.display = checkbox.checked ? 'block' : 'none';

  updateTotalCost(); // Update total cost when checkbox is toggled
}

// Function to update total costs
function updateTotalCost() {
  let registrationCost = 0;
  let numberOfEvents = 0;
  let boardingCost = 0;

  const boardingFeeElement = document.getElementById('boardingFee');
  const boardingFee = boardingFeeElement.value !== '' ? parseFloat(boardingFeeElement.value) : 0;

  if (document.getElementById('sing').checked) numberOfEvents++;
  if (document.getElementById('cute').checked) numberOfEvents++;
  if (document.getElementById('trick').checked) numberOfEvents++;

  registrationCost = 120 * numberOfEvents;
  boardingCost = isNaN(boardingFee) ? 0 : boardingFee;

  const total = boardingCost + registrationCost;

  document.getElementById('boardingCost').value = boardingCost.toFixed(2);
  document.getElementById('registrationCost').value = registrationCost.toFixed(2);
  document.getElementById('totalCost').value = total.toFixed(2);
}
