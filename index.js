const form = document.querySelector("form");
form.addEventListener("submit", function (e) {
  e.preventDefault();

  const height = parseInt(document.querySelector("#height").value);
  const weight = parseInt(document.querySelector("#weight").value);
  const results = document.querySelector("#results");
  const comp = document.querySelector("#comp");
  const bmi = weight / ((height * height) / 10000).toFixed(2);

  if (height === "" || height < 0 || isNaN(height)) {
    results.innerHTML = `Please give a valid ${height}`;
  } else if (weight === "" || weight < 0 || isNaN(weight)) {
    results.innerHTML = `Please give a valid ${weight}`;
  } else {
    //Show in the result
    results.innerHTML = `<span>${bmi}</span>`;
    comp.innerHTML = `<span>your BMI is ${bmi}`;
  }

//   Intoduce another if-else loop to print the mesage if the perdon is under weight, over weight, or normal weight. 
});

// Commit message : This project was to understand event listners on different events like submit and understanding the form working with Event listeners
