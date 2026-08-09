"use strict";

/* =================================
   Səhifələr
================================= */

const welcomeScreen = document.getElementById("welcomeScreen");
const loginScreen = document.getElementById("loginScreen");


/* =================================
   Qarşılama səhifəsinin düymələri
================================= */

const loginButton = document.getElementById("loginButton");
const registerButton = document.getElementById("registerButton");
const guestButton = document.getElementById("guestButton");
const backButton = document.getElementById("backButton");


/* =================================
   Login formu
================================= */

const loginForm = document.getElementById("loginForm");

const userInput = document.getElementById("userInput");
const passwordInput = document.getElementById("passwordInput");

const passwordToggle = document.getElementById("passwordToggle");
const submitButton = document.getElementById("submitButton");

const formMessage = document.getElementById("formMessage");

const infoButtons = document.querySelectorAll(".info-button");


/* =================================
   Ekran dəyişdirmə funksiyası
================================= */

function showScreen(screenToShow) {
    const screens = document.querySelectorAll(".screen");

    screens.forEach((screen) => {
        const isSelectedScreen = screen === screenToShow;

        screen.classList.toggle(
            "active",
            isSelectedScreen
        );

        screen.setAttribute(
            "aria-hidden",
            String(!isSelectedScreen)
        );
    });

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
}


/* =================================
   Daxil ol ekranını aç
================================= */

loginButton.addEventListener("click", () => {
    showScreen(loginScreen);

    setTimeout(() => {
        userInput.focus();
    }, 300);
});


/* =================================
   Geri qayıt
================================= */

backButton.addEventListener("click", () => {
    showScreen(welcomeScreen);
});


/* =================================
   Qeydiyyat
================================= */

registerButton.addEventListener("click", () => {
    alert(
        "Qeydiyyat səhifəsi növbəti mərhələdə hazırlanacaq."
    );
});


/* =================================
   Qonaq kimi davam et
================================= */

guestButton.addEventListener("click", () => {
    alert("Qonaq kimi davam edilir.");

    /*
    Əsas səhifə hazır olduqda:

    window.location.href = "home.html";
    */
});


/* =================================
   Inputları yoxla
================================= */

function checkInputs() {
    const userValue = userInput.value.trim();
    const passwordValue = passwordInput.value.trim();

    const inputsAreFilled =
        userValue !== "" &&
        passwordValue !== "";

    submitButton.disabled = !inputsAreFilled;

    if (inputsAreFilled) {
        formMessage.textContent = "";
    }
}

userInput.addEventListener("input", checkInputs);
passwordInput.addEventListener("input", checkInputs);


/* =================================
   Şifrəni göstər və gizlət
================================= */

passwordToggle.addEventListener("click", () => {
    const passwordIsHidden =
        passwordInput.type === "password";

    if (passwordIsHidden) {
        passwordInput.type = "text";

        passwordToggle.classList.add("active");

        passwordToggle.setAttribute(
            "aria-label",
            "Şifrəni gizlət"
        );
    } else {
        passwordInput.type = "password";

        passwordToggle.classList.remove("active");

        passwordToggle.setAttribute(
            "aria-label",
            "Şifrəni göstər"
        );
    }

    passwordInput.focus();
});


/* =================================
   Məlumat düymələri
================================= */

infoButtons.forEach((button) => {
    button.addEventListener("click", () => {
        const message = button.dataset.message;

        alert(message);
    });
});


/* =================================
   Formun göndərilməsi
================================= */

loginForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const userValue = userInput.value.trim();
    const passwordValue = passwordInput.value.trim();

    if (!userValue || !passwordValue) {
        formMessage.textContent =
            "Abonent kodunu və şifrəni daxil edin.";

        return;
    }

    formMessage.textContent = "";

    alert("Giriş məlumatları qəbul edildi.");

    /*
    Backend hazır olduqdan sonra giriş məlumatları
    API-yə göndəriləcək.

    Uğurlu giriş zamanı:

    window.location.href = "home.html";
    */
});


/* Səhifə açılanda düymənin vəziyyətini yoxla */

checkInputs();