const muscleSelect = document.getElementById('muscle');
const nameSelect = document.getElementById('name');
const repsSelect = document.getElementById('reps');
const submitSelect = document.getElementById('submit')
const calorieSelect = document.getElementById('caloriesText')
const apiKey = 'jZejzMMNlShdUcZBmspvFQ==uwO9CU5BGjN7id93';

//fetches available exercises as per muscle group
async function fetchExercises(muscle) {
  const url = `https://api.api-ninjas.com/v1/exercises?muscle=${muscle}`
  const response = await fetch(url, {
    method: 'GET',
    mode: 'cors',
    headers: { 'X-API-Key': apiKey }
  });
  console.log(response);
  const data = await response.json();
  console.log(data);

  const names = data.map(exercise => exercise.name);
  console.log(names);
  console.log("fetched")

  return names;
}

//Updates Available Exercises as per muscle name
async function updateExerciseName() {
  console.log("change detected");
  const muscleValue = muscleSelect.value;
  console.log(muscleValue);
  nameSelect.innerHTML = ''; // clear previous options
  const exerc = await fetchExercises(muscleValue)

  exerc.forEach(element => {
      const option = document.createElement('option');
      option.value = element;
      option.textContent = element;
      nameSelect.appendChild(option);
  });
  console.log("changed");

}


//Calculates Calories when submit is clicked
//TODO: Calculate calories depending on the muscle and the exercise(will use my api to do)
async function calculateCalories() {
  calorieSelect.innerHTML = `${repsSelect.value *10} kCal`;
}




muscleSelect.addEventListener('change', updateExerciseName);
submitSelect.addEventListener('click', function (event) {
  event.preventDefault();
  calculateCalories();
})

