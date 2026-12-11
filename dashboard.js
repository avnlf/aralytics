
/* =========================================================
   ARALYTICS — DASHBOARD EDITORIAL SIDEBAR
========================================================= */

:root {
    --burgundy: #51151B;
    --burgundy-dark: #3D0D13;
    --wine: #70232D;
    --gold: #C5A46D;
    --gold-light: #EBCBA9;
    --ivory: #FFF9F5;
    --cream: #F8EFE8;
    --blush: #F5E2E5;
    --rose: #DFA2B2;
}

/* =========================================================
   PAGE BACKGROUND
========================================================= */

html,
body {
    min-height: 100vh;
    background-color: var(--ivory);
    background-image: none;
    background-attachment: scroll !important;
}

/* =========================================================
   MAIN SIDEBAR LAYOUT
========================================================= */

.dashboard-shell {
    min-height: 100vh;
    display: grid;
    grid-template-columns: 250px minmax(0, 1fr);
    align-items: stretch;
}

/* =========================================================
   SIDEBAR
========================================================= */

.dashboard-sidebar {
    position: sticky;
    top: 0;
    width: 250px;
    height: 100vh;
    min-height: 600px;
    display: flex;
    flex-direction: column;
    padding: 35px 22px 25px;
    background: var(--burgundy-dark);
    border-right: 2px solid var(--gold);
    box-shadow: 5px 0 25px rgba(35, 7, 12, 0.16);
    z-index: 100;
}

.sidebar-brand {
    display: block;
    margin: 0 0 55px 8px;
    color: var(--ivory);
    font-family: 'Pinyon Script', cursive;
    font-size: 43px;
    line-height: 1.2;
}

.sidebar-brand:hover {
    color: var(--gold-light);
}

.sidebar-label {
    margin: 0 0 15px 12px;
    color: var(--gold-light);
    font-family: 'Montserrat', sans-serif;
    font-size: 9px;
    font-weight: 700;
    letter-spacing: 2px;
}

.sidebar-nav {
    display: flex;
    flex-direction: column;
    align-items: stretch;
    gap: 10px;
}

.sidebar-nav a {
    display: flex;
    align-items: center;
    gap: 13px;
    width: 100%;
    padding: 14px 15px;
    color: var(--ivory);
    background: transparent;
    border: 1px solid transparent;
    border-radius: 5px;
    font-family: 'Montserrat', sans-serif;
    font-size: 11px;
    font-weight: 600;
    letter-spacing: 0.7px;
    text-transform: uppercase;
    transition: all 0.2s ease;
}

.sidebar-nav a::after {
    display: none;
}

.sidebar-nav a:hover {
    color: var(--gold-light);
    background: rgba(255, 249, 245, 0.08);
    border-color: rgba(197, 164, 109, 0.3);
    transform: translateX(3px);
}

.sidebar-nav a.active {
    color: var(--burgundy);
    background: var(--ivory);
    border-color: var(--gold);
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.12);
}

.sidebar-nav a.active:hover {
    color: var(--burgundy);
    background: var(--cream);
}

.sidebar-icon {
    display: inline-flex;
    justify-content: center;
    align-items: center;
    width: 23px;
    height: 23px;
    font-size: 19px;
    line-height: 1;
}

.sidebar-bottom {
    margin-top: auto;
    padding: 22px 12px 8px;
    border-top: 1px solid rgba(197, 164, 109, 0.4);
}

.sidebar-decoration {
    display: block;
    margin-bottom: 10px;
    color: var(--gold);
    font-size: 23px;
}

.sidebar-bottom p {
    color: #E8D2D0;
    font-family: 'Cormorant Garamond', serif;
    font-size: 19px;
    font-style: italic;
    line-height: 1.35;
}

/* =========================================================
   DASHBOARD CONTENT AREA
========================================================= */

.dashboard-shell > .dashboard {
    width: 100%;
    max-width: none;
    min-width: 0;
    margin: 0;
    padding: 0;
    background: var(--ivory);
}

/* =========================================================
   SHARED PANEL SPACING
========================================================= */

.dashboard-intro-band,
.dashboard-calendar-band,
.dashboard-performance-band,
.dashboard-lower-band {
    width: 100%;
    padding: 45px clamp(24px, 4vw, 65px);
}

/* =========================================================
   1. ACADEMIC OVERVIEW + STATISTICS
========================================================= */

.dashboard-intro-band {
    background: var(--burgundy);
    position: relative;
}

.dashboard-intro-band .welcome {
    margin: 0 0 28px;
    padding: 10px 0 20px;
    background: transparent;
    border: 0;
    box-shadow: none;
}

.dashboard-intro-band .welcome::after {
    color: rgba(235, 203, 169, 0.15);
}

.dashboard-intro-band .welcome h1 {
    color: var(--ivory);
    font-size: clamp(2.5rem, 4vw, 3.5rem);
    line-height: 1.15;
}

.dashboard-intro-band .welcome p:not(.tagline) {
    color: #F0DADD;
}

.dashboard-intro-band .welcome .tagline {
    color: var(--gold-light);
}

.dashboard-intro-band .stats {
    margin-bottom: 0;
}

.dashboard-intro-band .stat-card {
    color: var(--burgundy);
    background: var(--ivory);
    border: 1px solid var(--gold);
    border-top: 4px solid var(--gold);
    box-shadow: 0 5px 18px rgba(35, 7, 12, 0.15);
}

.dashboard-intro-band .stat-card p,
.dashboard-intro-band .stat-card span {
    color: var(--muted);
}

.dashboard-intro-band .stat-card h2 {
    color: var(--burgundy);
}

/* =========================================================
   2. ACADEMIC CALENDAR
   Soft faded butter-yellow and ivory stripes
========================================================= */

.dashboard-calendar-band {
    background-color: var(--ivory);

    background-image: repeating-linear-gradient(
        90deg,
        #D8C28E 0px,
        #D8C28E 7px,
        #FFF9F5 7px,
        #FFF9F5 14px
    );

    padding-top: 45px;
    padding-bottom: 45px;
}

.dashboard-calendar-band .calendar-section {
    margin: 0;
    padding: 30px;
    background: var(--burgundy);
    border: 1px solid var(--gold);
    border-radius: 7px;
    box-shadow: 0 8px 25px rgba(35, 7, 12, 0.2);
}

.dashboard-calendar-band .calendar-heading h2,
.dashboard-calendar-band .calendar-heading p:not(.tagline) {
    color: var(--ivory);
}

.dashboard-calendar-band .calendar-heading .tagline {
    color: var(--gold-light);
}

.dashboard-calendar-band .calendar-card {
    color: var(--burgundy);
    background: var(--ivory);
    border: 1px solid var(--gold);
}

.dashboard-calendar-band .calendar-card h3 {
    color: var(--burgundy);
}

.dashboard-calendar-band .calendar-events-card p {
    color: var(--muted);
}

.dashboard-calendar-band .calendar-add-button {
    color: var(--burgundy);
    background: var(--ivory);
    border: 1px solid var(--gold);
}

.dashboard-calendar-band .calendar-add-button:hover {
    color: var(--burgundy);
    background: var(--cream);
}

.dashboard-calendar-band .calendar-legend span {
    color: var(--muted);
}

/* =========================================================
   3. ACADEMIC PERFORMANCE + SUBJECT OVERVIEW
========================================================= */

.dashboard-performance-band {
    background: var(--burgundy);
}

.dashboard-performance-band .dashboard-content {
    margin-bottom: 0;
}

.dashboard-performance-band .dashboard-card {
    color: var(--burgundy);
    background: var(--ivory);
    border: 1px solid var(--gold);
    box-shadow: 0 6px 20px rgba(35, 7, 12, 0.14);
}

.dashboard-performance-band .dashboard-card h2 {
    color: var(--burgundy);
}

.dashboard-performance-band .dashboard-card p {
    color: var(--muted);
}

/* =========================================================
   4. ACADEMIC PROGRESS + ATTENTION
========================================================= */

.dashboard-lower-band {
    background: var(--ivory);
    padding-top: 45px;
    padding-bottom: 65px;
}

.dashboard-lower-band .dashboard-card {
    color: var(--burgundy);
    background: #FFFFFF;
    border: 1px solid var(--border);
    box-shadow: 0 4px 16px rgba(81, 21, 27, 0.06);
}

.dashboard-lower-band .dashboard-card h2 {
    color: var(--burgundy);
}

.dashboard-lower-band .dashboard-card p {
    color: var(--muted);
}

.dashboard-lower-band .progress-card {
    margin-bottom: 28px;
}

.dashboard-lower-band .attention {
    margin: 0;
}

/* =========================================================
   BUTTON CONTRAST
========================================================= */

.dashboard .calendar-add-button {
    color: var(--ivory);
    background: var(--burgundy);
    border: 1px solid var(--gold);
}

.dashboard .calendar-add-button:hover {
    color: var(--ivory);
    background: var(--wine);
}

.dashboard .calendar-toolbar button {
    color: var(--burgundy);
    background: var(--ivory);
    border: 1px solid var(--border);
}

.dashboard .calendar-toolbar button:hover {
    color: var(--burgundy);
    background: var(--blush);
}

.dashboard .event-cancel-button {
    color: var(--burgundy);
    background: var(--ivory);
    border: 1px solid var(--border);
}

.dashboard .event-close-button {
    color: var(--burgundy);
}

.dashboard .calendar-day {
    color: var(--burgundy);
    background: var(--ivory);
}

.dashboard .calendar-day.selected {
    color: var(--ivory);
    background: var(--burgundy);
    border-color: var(--gold);
}

.dashboard .calendar-day.today {
    color: var(--burgundy);
    background: #FFF4DF;
    border-color: var(--gold);
}

/* =========================================================
   RESPONSIVE SIDEBAR
========================================================= */

@media (max-width: 1000px) {
    .dashboard-shell {
        grid-template-columns: 210px minmax(0, 1fr);
    }

    .dashboard-sidebar {
        width: 210px;
        padding-left: 17px;
        padding-right: 17px;
    }
}

@media (max-width: 700px) {
    .dashboard-shell {
        display: flex;
        flex-direction: column;
    }

    .dashboard-sidebar {
        position: relative;
        top: auto;
        width: 100%;
        height: auto;
        min-height: 0;
        padding: 17px 20px;
        border-right: 0;
        border-bottom: 2px solid var(--gold);
    }

    .sidebar-brand {
        margin: 0 0 12px;
        font-size: 35px;
    }

    .sidebar-label {
        margin: 0 0 8px 3px;
    }

    .sidebar-nav {
        flex-direction: row;
        flex-wrap: wrap;
        gap: 7px;
    }

    .sidebar-nav a {
        flex: 1 1 auto;
        justify-content: center;
        width: auto;
        padding: 10px;
        font-size: 9px;
    }

    .sidebar-nav a:hover {
        transform: none;
    }

    .sidebar-icon {
        width: auto;
    }

    .sidebar-bottom {
        display: none;
    }

    .dashboard-intro-band,
    .dashboard-calendar-band,
    .dashboard-performance-band,
    .dashboard-lower-band {
        padding: 30px 18px;
    }

    .dashboard-calendar-band .calendar-section {
        padding: 18px 12px;
    }

    .dashboard-intro-band .welcome {
        padding: 5px 0 20px;
    }

    .dashboard-lower-band {
        padding-bottom: 45px;
    }
}

@media (max-width: 420px) {
    .sidebar-nav {
        display: grid;
        grid-template-columns: 1fr 1fr 1fr;
    }

    .sidebar-nav a {
        flex-direction: column;
        gap: 4px;
        text-align: center;
        font-size: 8px;
    }
}
