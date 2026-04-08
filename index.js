const searchToggleBtn = document.querySelector(".toggle-search");
const uploadToggleBtn = document.querySelector(".toggle-upload");
const searchWrapper = document.querySelector(".search-wrapper");
const uploadWrapper = document.querySelector(".upload-wrapper");





searchToggleBtn.addEventListener("click", () => {
    searchToggleBtn.classList.add("active");
    searchWrapper.classList.remove("hidden");

    uploadToggleBtn.classList.remove("active");
    uploadWrapper.classList.add("hidden");
});

uploadToggleBtn.addEventListener("click", () => {
    uploadToggleBtn.classList.add("active");
    uploadWrapper.classList.remove("hidden");

    searchToggleBtn.classList.remove("active");
    searchWrapper.classList.add("hidden");
});

