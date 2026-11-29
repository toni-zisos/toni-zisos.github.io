const buttons = document.querySelectorAll(".filter-btn");
const items = document.querySelectorAll(".news-item");

buttons.forEach(function (button) {
    button.addEventListener("click", function () {
        const filter = button.dataset.filter;

        buttons.forEach(function (b) {
            b.classList.remove("active");
        });
        button.classList.add("active");

        items.forEach(function (item) {
            if (filter === "all" || item.dataset.category === filter) {
                item.style.display = "";
            } else {
                item.style.display = "none";
            }
        });
    });
});