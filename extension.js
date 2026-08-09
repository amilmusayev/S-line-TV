document.addEventListener(
    "DOMContentLoaded",
    () => {


        /* ============================
           ELEMENTS
        ============================ */

        const cursorGlow =
            document.getElementById(
                "cursorGlow"
            );


        const visualArea =
            document.getElementById(
                "visualArea"
            );


        const phone =
            document.getElementById(
                "phone"
            );


        const closeBtn =
            document.getElementById(
                "closeBtn"
            );


        const intro =
            document.getElementById(
                "appIntro"
            );


        const balance =
            document.getElementById(
                "balanceValue"
            );



        /* ============================
           CURSOR GLOW
        ============================ */

        document.addEventListener(
            "mousemove",
            e => {

                cursorGlow.style.left =
                    `${e.clientX}px`;

                cursorGlow.style.top =
                    `${e.clientY}px`;

            }
        );



        /* ============================
           PHONE 3D EFFECT
        ============================ */

        visualArea.addEventListener(
            "mousemove",
            e => {

                const rect =
                    visualArea
                        .getBoundingClientRect();


                const mouseX =
                    e.clientX -
                    rect.left;


                const mouseY =
                    e.clientY -
                    rect.top;


                const centerX =
                    rect.width / 2;


                const centerY =
                    rect.height / 2;


                const rotateY =
                    (
                        mouseX -
                        centerX
                    ) / 30;


                const rotateX =
                    (
                        centerY -
                        mouseY
                    ) / 35;


                phone.style.transform =
                    `
                    rotateX(${rotateX}deg)
                    rotateY(${rotateY}deg)
                    `;

            }
        );


        visualArea.addEventListener(
            "mouseleave",
            () => {

                phone.style.transform =
                    `
                    rotateX(0deg)
                    rotateY(0deg)
                    `;

            }
        );



        /* ============================
           BALANCE COUNTER
        ============================ */

        let currentBalance = 0;

        const finalBalance = 25;

        const balanceInterval =
            setInterval(
                () => {

                    currentBalance += 1;

                    balance.textContent =
                        currentBalance
                            .toFixed(2);


                    if (
                        currentBalance >=
                        finalBalance
                    ) {

                        clearInterval(
                            balanceInterval
                        );

                    }

                },
                40
            );



        /* ============================
           CLOSE INTRO
        ============================ */

        closeBtn.addEventListener(
            "click",
            () => {

                intro.style.transition =
                    `
                    opacity .65s ease,
                    transform .65s
                    cubic-bezier(.2,.8,.2,1)
                    `;


                intro.style.opacity = "0";


                intro.style.transform =
                    "scale(1.04)";


                setTimeout(
                    () => {

                        intro.style.display =
                            "none";

                    },
                    650
                );

            }
        );



        /* ============================
           STORE BUTTONS
        ============================ */

        document
            .getElementById(
                "appleBtn"
            )
            .addEventListener(
                "click",
                e => {

                    e.preventDefault();

                    /*
                    APP STORE LINK:

                    window.location.href =
                    "APP_STORE_LINK";
                    */

                }
            );


        document
            .getElementById(
                "playBtn"
            )
            .addEventListener(
                "click",
                e => {

                    e.preventDefault();

                    /*
                    GOOGLE PLAY LINK:

                    window.location.href =
                    "GOOGLE_PLAY_LINK";
                    */

                }
            );


    }
);