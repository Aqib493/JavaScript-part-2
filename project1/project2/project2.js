        const form = document.querySelector('form')    
        

        form.addEventListener('submit', function(e) {
            e.preventDefault();

            const height = parseInt(document.querySelector('#height').value);
            const weight = parseInt(document.querySelector('#weight').value);
            const result = document.querySelector('#result')
            if (height === '' || height < 0 || isNaN(height)) {
                result.textContent = `Please Enter valid height. ${height}`
            }
            else if (weight === '' || weight < 0 || isNaN(weight)) {
                result.textContent = `Please Enter valid weight. ${weight}`
            }
            else{
             const bmi =  (weight/((height*height)/10000)).toFixed(2);
            
// Show the Result
let message = `Your BMI is <span>${bmi}</span><br> `;

        // BMI category check
        if (bmi < 18.6) {
            message += "Under Weight! Try to gain weight.";
        }
        else if (bmi >= 18.6 && bmi <= 24.9) {
            message += "Normal Weight! Keep it up.";
        }
        else {
            message += "Over Weight! Try to control diet & exercise.";
        }

        result.innerHTML = message;

    }
        });
   
                