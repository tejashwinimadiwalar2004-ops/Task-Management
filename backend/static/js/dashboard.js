/* =========================================================
   TASKFLOW DASHBOARD JAVASCRIPT
   COMPLETE VERSION
========================================================= */


/* =========================================================
   GLOBAL STATE
========================================================= */

let currentFilter = "all";

let currentSearch = "";


/* =========================================================
   PAGE LOAD
========================================================= */

document.addEventListener("DOMContentLoaded", function () {

    initializeCounters();

    initializeProgressBar();

    initializeSearch();

    initializeFilters();

    initializeClearButtons();

    initializeAnimations();

});


/* =========================================================
   ANIMATED COUNTERS
========================================================= */

function initializeCounters() {

    const counters =
        document.querySelectorAll(".counter");


    counters.forEach(function (counter) {

        const target =
            parseInt(
                counter.getAttribute("data-value")
            ) || 0;


        let start = 0;

        const duration = 1000;

        const startTime =
            performance.now();


        function animate(currentTime) {

            const elapsed =
                currentTime - startTime;


            const progress =
                Math.min(
                    elapsed / duration,
                    1
                );


            const eased =
                1 -
                Math.pow(
                    1 - progress,
                    3
                );


            const value =
                Math.floor(
                    start +
                    (target - start) * eased
                );


            counter.textContent = value;


            if (progress < 1) {

                requestAnimationFrame(
                    animate
                );

            } else {

                counter.textContent =
                    target;

            }

        }


        requestAnimationFrame(
            animate
        );

    });

}


/* =========================================================
   PROGRESS BAR
========================================================= */

function initializeProgressBar() {

    const progressBar =
        document.querySelector(
            ".progress-fill"
        );


    if (!progressBar) {

        return;

    }


    const percentage =
        parseInt(
            progressBar.getAttribute(
                "data-progress"
            )
        ) || 0;


    setTimeout(function () {

        progressBar.style.width =
            percentage + "%";

    }, 300);

}


/* =========================================================
   SEARCH
========================================================= */

function initializeSearch() {

    const searchInput =
        document.getElementById(
            "searchInput"
        );


    if (!searchInput) {

        return;

    }


    searchInput.addEventListener(
        "input",
        function () {

            currentSearch =
                this.value
                    .toLowerCase()
                    .trim();


            updateClearButton();

            applyFilters();

        }
    );


    searchInput.addEventListener(
        "keydown",
        function (event) {

            if (
                event.key === "Escape"
            ) {

                clearSearch();

            }

        }
    );

}


/* =========================================================
   FILTER BUTTONS
========================================================= */

function initializeFilters() {

    const filterButtons =
        document.querySelectorAll(
            ".filter-btn"
        );


    filterButtons.forEach(
        function (button) {

            button.addEventListener(
                "click",
                function () {

                    currentFilter =
                        this.getAttribute(
                            "data-filter"
                        );


                    filterButtons.forEach(
                        function (btn) {

                            btn.classList.remove(
                                "active"
                            );

                        }
                    );


                    this.classList.add(
                        "active"
                    );


                    applyFilters();

                }
            );

        }
    );

}


/* =========================================================
   MAIN FILTER FUNCTION
========================================================= */

function applyFilters() {

    const taskCards =
        document.querySelectorAll(
            ".task-card"
        );


    let visibleCount = 0;


    taskCards.forEach(
        function (card) {

            const title =
                (
                    card.getAttribute(
                        "data-title"
                    ) || ""
                ).toLowerCase();


            const description =
                (
                    card.getAttribute(
                        "data-description"
                    ) || ""
                ).toLowerCase();


            const status =
                (
                    card.getAttribute(
                        "data-status"
                    ) || ""
                ).toLowerCase();


            const priority =
                (
                    card.getAttribute(
                        "data-priority"
                    ) || ""
                ).toLowerCase();


            /* -----------------------------------------
               SEARCH MATCH
            ----------------------------------------- */

            const searchMatches =

                currentSearch === "" ||

                title.includes(
                    currentSearch
                ) ||

                description.includes(
                    currentSearch
                ) ||

                status.includes(
                    currentSearch
                ) ||

                priority.includes(
                    currentSearch
                );


            /* -----------------------------------------
               FILTER MATCH
            ----------------------------------------- */

            const filterMatches =

                currentFilter === "all" ||

                status ===
                    currentFilter
                        .toLowerCase();


            /* -----------------------------------------
               FINAL MATCH
            ----------------------------------------- */

            const shouldShow =
                searchMatches &&
                filterMatches;


            if (shouldShow) {

                showCard(card);

                visibleCount++;

            } else {

                hideCard(card);

            }

        }
    );


    updateNoResults(
        visibleCount
    );

}


/* =========================================================
   SHOW CARD
========================================================= */

function showCard(card) {

    card.style.display = "block";


    /* Force browser reflow */

    void card.offsetWidth;


    card.style.opacity = "1";

    card.style.transform =
        "translateY(0) scale(1)";

}


/* =========================================================
   HIDE CARD
========================================================= */

function hideCard(card) {

    /*
       IMPORTANT:
       We are NOT using setTimeout here.

       This prevents the previous problem where
       cards disappeared and did not come back.
    */

    card.style.opacity = "0";

    card.style.transform =
        "translateY(10px) scale(0.98)";

    card.style.display = "none";

}


/* =========================================================
   NO RESULTS
========================================================= */

function updateNoResults(
    visibleCount
) {

    const noResults =
        document.getElementById(
            "noResults"
        );


    if (!noResults) {

        return;

    }


    if (visibleCount === 0) {

        noResults.style.display =
            "block";

    } else {

        noResults.style.display =
            "none";

    }

}


/* =========================================================
   CLEAR SEARCH
========================================================= */

function initializeClearButtons() {

    const clearSearchBtn =
        document.getElementById(
            "clearSearchBtn"
        );


    const clearResultsBtn =
        document.getElementById(
            "clearResultsBtn"
        );


    if (clearSearchBtn) {

        clearSearchBtn.addEventListener(
            "click",
            function () {

                clearSearch();

            }
        );

    }


    if (clearResultsBtn) {

        clearResultsBtn.addEventListener(
            "click",
            function () {

                clearSearch();

            }
        );

    }

}


/* =========================================================
   CLEAR SEARCH FUNCTION
========================================================= */

function clearSearch() {

    const searchInput =
        document.getElementById(
            "searchInput"
        );


    currentSearch = "";


    if (searchInput) {

        searchInput.value = "";

    }


    updateClearButton();


    applyFilters();


    if (searchInput) {

        searchInput.focus();

    }

}


/* =========================================================
   CLEAR BUTTON VISIBILITY
========================================================= */

function updateClearButton() {

    const clearButton =
        document.getElementById(
            "clearSearchBtn"
        );


    if (!clearButton) {

        return;

    }


    if (currentSearch.length > 0) {

        clearButton.style.display =
            "flex";

    } else {

        clearButton.style.display =
            "none";

    }

}


/* =========================================================
   ANIMATIONS
========================================================= */

function initializeAnimations() {

    const cards =
        document.querySelectorAll(
            ".task-card"
        );


    cards.forEach(
        function (card, index) {

            card.style.animationDelay =
                (index * 0.06) + "s";

        }
    );


    /* Button press animation */

    document.addEventListener(
        "click",
        function (event) {

            const button =
                event.target.closest(
                    "button, .add-task-btn, .task-action, .logout-btn"
                );


            if (!button) {

                return;

            }


            button.style.transform =
                "scale(0.96)";


            setTimeout(
                function () {

                    button.style.transform =
                        "";

                },
                120
            );

        }
    );

}


/* =========================================================
   OPTIONAL TOAST
========================================================= */

function showToast(message) {

    const toast =
        document.getElementById(
            "toast"
        );


    const toastMessage =
        document.getElementById(
            "toastMessage"
        );


    if (!toast) {

        return;

    }


    if (toastMessage) {

        toastMessage.textContent =
            message;

    }


    toast.classList.add(
        "show"
    );


    setTimeout(
        function () {

            toast.classList.remove(
                "show"
            );

        },
        2500
    );

}