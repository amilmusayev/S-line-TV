(() => {

    /* =========================================
       TƏRCÜMƏLƏR
    ========================================= */

    const translations = {

        az: {

            languageLabel: "Dil seçimi",

            loginButton: "Daxil ol",

            registerButton: "Qeydiyyat",

            guestButton: "Qonaq kimi davam et",

            loginTitle: "DAXİL OL",

            userPlaceholder:
                "Abonent kodu / Telefon",

            passwordPlaceholder:
                "Şifrə",

            userInfoMessage:
                "Abonent kodunuzu və ya telefon nömrənizi daxil edin.",

            userInfoAria:
                "Abonent kodu haqqında məlumat",

            passwordInfoMessage:
                "Hesabınız üçün təyin edilmiş şifrəni daxil edin.",

            passwordInfoAria:
                "Şifrə haqqında məlumat",

            showPasswordAria:
                "Şifrəni göstər",

            submitButton:
                "Daxil ol",

            welcomeFooter:
                "SLine TV-yə xoş gəlmisiniz!",

            forgotPassword:
                "Şifrəni unutmusunuz?",

            backButton:
                "Geri qayıt"

        },


        en: {

            languageLabel:
                "Language selection",

            loginButton:
                "Sign in",

            registerButton:
                "Register",

            guestButton:
                "Continue as guest",

            loginTitle:
                "SIGN IN",

            userPlaceholder:
                "Subscriber code / Phone",

            passwordPlaceholder:
                "Password",

            userInfoMessage:
                "Enter your subscriber code or phone number.",

            userInfoAria:
                "Subscriber code information",

            passwordInfoMessage:
                "Enter the password assigned to your account.",

            passwordInfoAria:
                "Password information",

            showPasswordAria:
                "Show password",

            submitButton:
                "Sign in",

            welcomeFooter:
                "Welcome to SLine TV!",

            forgotPassword:
                "Forgot your password?",

            backButton:
                "Go back"

        },


        ru: {

            languageLabel:
                "Выбор языка",

            loginButton:
                "Войти",

            registerButton:
                "Регистрация",

            guestButton:
                "Продолжить как гость",

            loginTitle:
                "ВОЙТИ",

            userPlaceholder:
                "Код абонента / Телефон",

            passwordPlaceholder:
                "Пароль",

            userInfoMessage:
                "Введите код абонента или номер телефона.",

            userInfoAria:
                "Информация о коде абонента",

            passwordInfoMessage:
                "Введите пароль, назначенный вашей учетной записи.",

            passwordInfoAria:
                "Информация о пароле",

            showPasswordAria:
                "Показать пароль",

            submitButton:
                "Войти",

            welcomeFooter:
                "Добро пожаловать в SLine TV!",

            forgotPassword:
                "Забыли пароль?",

            backButton:
                "Назад"

        }

    };



    /* =========================================
       DİL KODLARI
    ========================================= */

    const languageCodes = {

        az: "AZ",

        en: "EN",

        ru: "RU"

    };



    /* =========================================
       ELEMENTLƏR
    ========================================= */

    const switcher =
        document.querySelector(
            ".welcome-language-switcher"
        );


    const welcomeButton =
        document.getElementById(
            "welcomeLanguageButton"
        );


    const welcomeMenu =
        document.getElementById(
            "welcomeLanguageMenu"
        );


    const welcomeCode =
        document.getElementById(
            "welcomeLanguageCode"
        );


    const welcomeOptions =
        document.querySelectorAll(
            ".welcome-language-option"
        );


    const loginSelect =
        document.getElementById(
            "languageSelect"
        );



    /* =========================================
       DİLİ TƏTBİQ ET
    ========================================= */

    function applyLanguage(lang) {

        /*
            Səhv dil gəlsə Azərbaycan dilinə keç
        */

        if (!translations[lang]) {

            lang = "az";

        }


        const dictionary =
            translations[lang];


        /*
            HTML lang atributu
        */

        document.documentElement.lang =
            lang;



        /* =====================================
           NORMAL MƏTNLƏR
        ===================================== */

        document
            .querySelectorAll(
                "[data-i18n]"
            )
            .forEach(element => {

                const key =
                    element.dataset.i18n;


                if (
                    dictionary[key] !==
                    undefined
                ) {

                    element.textContent =
                        dictionary[key];

                }

            });



        /* =====================================
           INPUT PLACEHOLDER
        ===================================== */

        document
            .querySelectorAll(
                "[data-i18n-placeholder]"
            )
            .forEach(element => {

                const key =
                    element.dataset
                        .i18nPlaceholder;


                if (
                    dictionary[key] !==
                    undefined
                ) {

                    element.placeholder =
                        dictionary[key];

                }

            });



        /* =====================================
           ARIA LABEL
        ===================================== */

        document
            .querySelectorAll(
                "[data-i18n-aria]"
            )
            .forEach(element => {

                const key =
                    element.dataset
                        .i18nAria;


                if (
                    dictionary[key] !==
                    undefined
                ) {

                    element.setAttribute(
                        "aria-label",
                        dictionary[key]
                    );

                }

            });



        /* =====================================
           DATA MESSAGE
        ===================================== */

        document
            .querySelectorAll(
                "[data-i18n-message]"
            )
            .forEach(element => {

                const key =
                    element.dataset
                        .i18nMessage;


                if (
                    dictionary[key] !==
                    undefined
                ) {

                    element.dataset.message =
                        dictionary[key];

                }

            });



        /* =====================================
           YUXARIDAKI AZ / EN / RU
        ===================================== */

        if (welcomeCode) {

            welcomeCode.textContent =
                languageCodes[lang];

        }



        /* =====================================
           AKTİV DİLİ GÖSTƏR
        ===================================== */

        welcomeOptions.forEach(
            option => {

                const isActive =
                    option.dataset.lang ===
                    lang;


                option.classList.toggle(
                    "active",
                    isActive
                );


                if (isActive) {

                    option.setAttribute(
                        "aria-current",
                        "true"
                    );

                } else {

                    option.removeAttribute(
                        "aria-current"
                    );

                }

            }
        );



        /* =====================================
           LOGIN SELECT İLƏ SİNXRONLAŞDIR
        ===================================== */

        if (loginSelect) {

            loginSelect.value =
                lang;

        }



        /* =====================================
           DİLİ YADDA SAXLA
        ===================================== */

        localStorage.setItem(
            "slineLanguage",
            lang
        );



        /* =====================================
           CUSTOM EVENT
        ===================================== */

        document.dispatchEvent(

            new CustomEvent(
                "sline:languagechange",
                {

                    detail: {

                        lang,

                        translations:
                            dictionary

                    }

                }
            )

        );

    }



    /* =========================================
       MENYUNU BAĞLA
    ========================================= */

    function closeWelcomeMenu() {

        if (
            !switcher ||
            !welcomeButton ||
            !welcomeMenu
        ) {

            return;

        }


        switcher.classList.remove(
            "open"
        );


        welcomeButton.setAttribute(
            "aria-expanded",
            "false"
        );


        welcomeMenu.setAttribute(
            "aria-hidden",
            "true"
        );

    }



    /* =========================================
       MENYUNU AÇ / BAĞLA
    ========================================= */

    function toggleWelcomeMenu() {

        if (
            !switcher ||
            !welcomeButton ||
            !welcomeMenu
        ) {

            return;

        }


        const shouldOpen =
            !switcher.classList
                .contains("open");


        switcher.classList.toggle(
            "open",
            shouldOpen
        );


        welcomeButton.setAttribute(
            "aria-expanded",
            String(shouldOpen)
        );


        welcomeMenu.setAttribute(
            "aria-hidden",
            String(!shouldOpen)
        );

    }



    /* =========================================
       YUXARIDAKI DİL DÜYMƏSİ
    ========================================= */

    if (welcomeButton) {

        welcomeButton.addEventListener(
            "click",
            event => {

                event.stopPropagation();

                toggleWelcomeMenu();

            }
        );

    }



    /* =========================================
       AZ / EN / RU SEÇİMİ
    ========================================= */

    welcomeOptions.forEach(
        option => {

            option.addEventListener(
                "click",
                () => {

                    const selectedLanguage =
                        option.dataset.lang;


                    applyLanguage(
                        selectedLanguage
                    );


                    closeWelcomeMenu();

                }
            );

        }
    );



    /* =========================================
       LOGIN SƏHİFƏSİNDƏKİ SELECT
    ========================================= */

    if (loginSelect) {

        loginSelect.addEventListener(
            "change",
            () => {

                applyLanguage(
                    loginSelect.value
                );

            }
        );

    }



    /* =========================================
       MENYUDAN KƏNARA BASANDA BAĞLA
    ========================================= */

    document.addEventListener(
        "click",
        event => {

            if (
                switcher &&
                !switcher.contains(
                    event.target
                )
            ) {

                closeWelcomeMenu();

            }

        }
    );



    /* =========================================
       ESC BASANDA MENYUNU BAĞLA
    ========================================= */

    document.addEventListener(
        "keydown",
        event => {

            if (
                event.key ===
                "Escape"
            ) {

                closeWelcomeMenu();

            }

        }
    );



    /* =========================================
       SƏHİFƏ AÇILANDA SON SEÇİLƏN DİL
    ========================================= */

    const savedLanguage =
        localStorage.getItem(
            "slineLanguage"
        );


    if (
        savedLanguage &&
        translations[savedLanguage]
    ) {

        applyLanguage(
            savedLanguage
        );

    } else {

        applyLanguage("az");

    }



    /* =========================================
       GLOBAL İSTİFADƏ ÜÇÜN
    ========================================= */

    window.SLineLanguage = {

        set(lang) {

            applyLanguage(lang);

        },


        get() {

            return (
                localStorage.getItem(
                    "slineLanguage"
                ) || "az"
            );

        },


        translate(key) {

            const lang =
                this.get();


            return (
                translations[lang]?.[key] ??
                translations.az[key] ??
                key
            );

        }

    };

})();