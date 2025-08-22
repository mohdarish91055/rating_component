const starContainer = document.getElementById("rating");

let selectigRating = 0;

for (let i = 0; i < 5; i++) {
  const star = document.createElement("span");
  star.classList.add("star");
  star.innerHTML = "★";
  starContainer.appendChild(star);

  star.addEventListener("click", function () {
    console.log(i);
    let newRating = i + 1;
    console.log(newRating);
    if (newRating === selectigRating) {
      selectigRating = 0;
    } else {
      selectigRating = newRating;
    }
    console.log(selectigRating);
    highLight(selectigRating);
  });
}

function highLight(rating) {
  const stars = document.querySelectorAll(".star");
  stars.forEach(function (star, index) {
    if (rating > index) {
      star.classList.add("selected");
    } else {
      star.classList.remove("selected");
    }
  });
}
