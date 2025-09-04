const muscleSelect = document.getElementById('muscle');
const nameSelect = document.getElementById('name');
const calorieInput = document.getElementById('calories');
const calorieText = document.getElementById('caloriesText');
const apiKey = 'jZejzMMNlShdUcZBmspvFQ==uwO9CU5BGjN7id93';

async function fetchExercises(muscle) {
  const url = `https://api.api-ninjas.com/v1/exercises?muscle=${muscle}`
  const response = await fetch(url, {
    method: 'GET',
    mode: 'cors',
    headers: { 'X-API-Key': apiKey }
  });
  const data = await response.json();

  const names = data.map(exercise => exercise.name);
  console.log(names);

  return names;
}

async function updateExerciseName() {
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

}


muscleSelect.addEventListener('change', updateExerciseName);