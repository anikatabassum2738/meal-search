var allMeals = [];

function searchMeal() {

    var mealName = document.getElementById("mealName").value;
    var resultNumber = document.getElementById("resultNumber").value;

    var displayArea = document.getElementById("displayArea");
    var message = document.getElementById("message");
    var showAllBtn = document.getElementById("showAllBtn");

    displayArea.innerHTML = "";
    message.innerHTML = "";
    showAllBtn.style.display = "none";
    allMeals = [];

    var url = `https://www.themealdb.com/api/json/v1/1/search.php?s=${mealName}`;

    fetch(url)
        .then(res => res.json())
        .then(data => {

            message.innerHTML = "";

            if (data.meals == null) {
                message.innerHTML = "<h5 class='text-danger'>No meals found!</h5>";
                return;
            }

            allMeals = data.meals;

            display(allMeals.slice(0, Number(resultNumber)));

            if (allMeals.length > Number(resultNumber)) {
                showAllBtn.style.display = "inline-block";
            }
        })
}


function display(data) {

    var oldContent = document.getElementById("displayArea");

    oldContent.innerHTML = "";

    for (var i = 1; i <= data.length; i++) {

        var newDiv = document.createElement("div");

        newDiv.classList.add("col-lg-4", "col-md-6", "col-12");

        newDiv.innerHTML = `
            <div class="card meal-card">

                <img src="${data[i-1].strMealThumb}"
                    class="card-img-top"
                    alt="${data[i-1].strMeal}">

                <div class="card-body">

                    <h5 class="card-title fw-bold">
                        ${data[i-1].strMeal}
                    </h5>

                    <p class="text-muted">
                        Meal ID: ${data[i-1].idMeal}
                    </p>

                    <h6 class="fw-bold">Meal Title:</h6>
                    <p>${data[i-1].strMeal}</p>

                    <h6 class="fw-bold">Cooking Instructions:</h6>

                    <p class="meal-instruction">
                        ${data[i-1].strInstructions}
                    </p>

                </div>

            </div>
        `;

        oldContent.appendChild(newDiv);
    }
}


function showAllMeals() {

    display(allMeals);

    document.getElementById("showAllBtn").style.display = "none";

    document.getElementById("message").innerHTML =
        `<p class='text-success'>Showing all ${allMeals.length} meals!</p>`;

}
