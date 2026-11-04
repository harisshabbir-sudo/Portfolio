const button = document.querySelector("button");


button.addEventListener("click", function() {
    alert("Thank you for contacting me!");

});

const icon = document.querySelector(".icon-1");
const navList = document.querySelector("#navList");

icon.addEventListener("click", function() {
    navList.classList.toggle("show");
});