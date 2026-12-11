
// ==========================================
// ARALYTICS ACADEMIC CALENDAR
// Supabase-synced calendar
// ==========================================

document.addEventListener("DOMContentLoaded", initializeCalendar);

let calendarDate = new Date();
let selectedCalendarDate = getLocalDateString(new Date());
let calendarEvents = [];

const eventColors = {
    exam: "exam-dot",
    quiz: "quiz-dot",
    assignment: "assignment-dot",
    project: "project-dot",
    school_event: "school-dot",
    other: "other-dot"
};

const eventLabels = {
    exam: "Examination",
    quiz: "Quiz",
    assignment: "Assignment",
    project: "Project",
    school_event: "School Event",
    other: "Other"
};

function getLocalDateString(date) {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const day = String(date.getDate()).padStart(2, "0");

    return `${year}-${month}-${day}`;
}

function initializeCalendar() {
    const db = window.aralyticsDB;

    if (!db || typeof db.getEvents !== "function") {
        console.error("Calendar database functions are unavailable.");
        document.getElementById("calendarDays").textContent =
            "Unable to connect to the calendar database.";
        return;
    }

    document.getElementById("previousMonth").addEventListener("click", () => {
        calendarDate.setMonth(calendarDate.getMonth() - 1);
        loadCalendar();
    });

    document.getElementById("nextMonth").addEventListener("click", () => {
        calendarDate.setMonth(calendarDate.getMonth() + 1);
        loadCalendar();
    });

    document.getElementById("openEventForm").addEventListener("click", () => {
        openEventForm();
    });

    document.getElementById("closeEventForm").addEventListener("click", closeEventForm);
    document.getElementById("cancelEventForm").addEventListener("click", closeEventForm);

    document.getElementById("eventModal").addEventListener("click", event => {
        if (event.target.id === "eventModal") closeEventForm();
    });

    document.getElementById("calendarEventForm").addEventListener("submit", saveCalendarEvent);

    loadCalendar();
}

async function loadCalendar() {
    const year = calendarDate.getFullYear();
    const month = calendarDate.getMonth();

    const firstDay = new Date(year, month, 1);
    const lastDay = new Date(year, month + 1, 0);

    const startDate = getLocalDateString(firstDay);
    const endDate = getLocalDateString(lastDay);

    document.getElementById("calendarMonthYear").textContent =
        calendarDate.toLocaleDateString("en-US", {
            month: "long",
            year: "numeric"
        });

    document.getElementById("calendarDays").textContent = "Loading...";

    try {
        calendarEvents = await window.aralyticsDB.getEvents(startDate, endDate);

        renderCalendar();
        renderSelectedDateEvents();
        await loadUpcomingEvents();

    } catch (error) {
        console.error("Calendar loading error:", error);

        document.getElementById("calendarDays").textContent =
            "Unable to load calendar events.";
    }
}

function renderCalendar() {
    const container = document.getElementById("calendarDays");
    container.innerHTML = "";

    const year = calendarDate.getFullYear();
    const month = calendarDate.getMonth();

    const firstWeekday = new Date(year, month, 1).getDay();
    const daysInMonth = new Date(year, month + 1, 0).getDate();

    const today = getLocalDateString(new Date());

    for (let i = 0; i < firstWeekday; i++) {
        const blank = document.createElement("div");
        blank.className = "calendar-day empty-day";
        container.appendChild(blank);
    }

    for (let day = 1; day <= daysInMonth; day++) {
        const date = new Date(year, month, day);
        const dateString = getLocalDateString(date);

        const dayEvents = calendarEvents.filter(
            event => event.event_date === dateString
        );

        const cell = document.createElement("button");
        cell.type = "button";
        cell.className = "calendar-day";

        if (dateString === today) cell.classList.add("today");
        if (dateString === selectedCalendarDate) cell.classList.add("selected");

        const number = document.createElement("span");
        number.className = "calendar-day-number";
        number.textContent = day;
        cell.appendChild(number);

        if (dayEvents.length > 0) {
            const dots = document.createElement("div");
            dots.className = "calendar-day-dots";

            dayEvents.slice(0, 4).forEach(event => {
                const dot = document.createElement("i");
                dot.className = "calendar-event-dot " +
                    (eventColors[event.event_type] || "other-dot");
                dots.appendChild(dot);
            });

            cell.appendChild(dots);
        }

        cell.addEventListener("click", () => {
            selectedCalendarDate = dateString;
            renderCalendar();
            renderSelectedDateEvents();
        });

        container.appendChild(cell);
    }
}

function renderSelectedDateEvents() {
    const heading = document.getElementById("selectedDateHeading");
    const container = document.getElementById("selectedDateEvents");

    const date = new Date(selectedCalendarDate + "T00:00:00");

    heading.textContent = date.toLocaleDateString("en-US", {
        month: "long",
        day: "numeric",
        year: "numeric"
    });

    const events = calendarEvents.filter(
        event => event.event_date === selectedCalendarDate
    );

    container.innerHTML = "";

    if (events.length === 0) {
        const empty = document.createElement("p");
        empty.textContent = "No events scheduled for this date.";
        container.appendChild(empty);
        return;
    }

    events.forEach(event => {
        container.appendChild(createEventCard(event, true));
    });
}

async function loadUpcomingEvents() {
    const container = document.getElementById("upcomingEvents");
    container.textContent = "Loading...";

    try {
        const today = getLocalDateString(new Date());
        const future = new Date();
        future.setDate(future.getDate() + 30);

        const endDate = getLocalDateString(future);

        const events = await window.aralyticsDB.getEvents(today, endDate);

        container.innerHTML = "";

        if (events.length === 0) {
            const empty = document.createElement("p");
            empty.textContent = "Nothing coming up in the next 30 days.";
            container.appendChild(empty);
            return;
        }

        events.slice(0, 5).forEach(event => {
            container.appendChild(createEventCard(event, false));
        });

    } catch (error) {
        console.error("Upcoming events error:", error);
        container.textContent = "Unable to load upcoming events.";
    }
}

function createEventCard(event, showActions) {
    const card = document.createElement("article");
    card.className = "calendar-event-card";

    const top = document.createElement("div");
    top.className = "calendar-event-card-top";

    const title = document.createElement("strong");
    title.textContent = event.title;

    const category = document.createElement("span");
    category.className = "event-category " +
        (eventColors[event.event_type] || "other-dot");
    category.textContent = eventLabels[event.event_type] || "Other";

    top.append(title, category);
    card.appendChild(top);

    if (!showActions) {
        const date = document.createElement("p");
        const parsedDate = new Date(event.event_date + "T00:00:00");

        date.textContent = parsedDate.toLocaleDateString("en-US", {
            month: "short",
            day: "numeric"
        });

        card.appendChild(date);
    }

    if (event.start_time) {
        const time = document.createElement("p");
        time.textContent = "Time: " + event.start_time.slice(0, 5);
        card.appendChild(time);
    }

    if (event.description) {
        const description = document.createElement("p");
        description.textContent = event.description;
        card.appendChild(description);
    }

    if (showActions) {
        const actions = document.createElement("div");
        actions.className = "event-card-actions";

        const edit = document.createElement("button");
        edit.type = "button";
        edit.textContent = "Edit";
        edit.addEventListener("click", () => openEventForm(event));

        const remove = document.createElement("button");
        remove.type = "button";
        remove.textContent = "Delete";
        remove.addEventListener("click", () => deleteCalendarEvent(event));

        actions.append(edit, remove);
        card.appendChild(actions);
    }

    return card;
}

function openEventForm(event = null) {
    const form = document.getElementById("calendarEventForm");

    form.reset();

    document.getElementById("eventId").value = event ? event.id : "";
    document.getElementById("eventTitle").value = event ? event.title : "";
    document.getElementById("eventType").value = event ? event.event_type : "exam";
    document.getElementById("eventDate").value =
        event ? event.event_date : selectedCalendarDate;
    document.getElementById("eventStartTime").value = event?.start_time || "";
    document.getElementById("eventEndTime").value = event?.end_time || "";
    document.getElementById("eventDescription").value = event?.description || "";

    document.getElementById("eventFormTitle").textContent =
        event ? "Edit Calendar Event" : "Add Calendar Event";

    document.getElementById("saveEventButton").textContent =
        event ? "Save Changes" : "Save Event";

    document.getElementById("eventFormMessage").textContent = "";

    document.getElementById("eventModal").hidden = false;
    document.getElementById("eventTitle").focus();
}

function closeEventForm() {
    document.getElementById("eventModal").hidden = true;
}

async function saveCalendarEvent(event) {
    event.preventDefault();

    const db = window.aralyticsDB;
    const eventId = document.getElementById("eventId").value;

    const startTime = document.getElementById("eventStartTime").value || null;
    const endTime = document.getElementById("eventEndTime").value || null;

    const message = document.getElementById("eventFormMessage");
    const saveButton = document.getElementById("saveEventButton");

    if (startTime && endTime && endTime <= startTime) {
        message.textContent = "End time must be later than start time.";
        return;
    }

    const eventData = {
        title: document.getElementById("eventTitle").value.trim(),
        description: document.getElementById("eventDescription").value.trim() || null,
        event_date: document.getElementById("eventDate").value,
        start_time: startTime,
        end_time: endTime,
        event_type: document.getElementById("eventType").value
    };

    if (!eventData.title || !eventData.event_date) {
        message.textContent = "Please enter an event title and date.";
        return;
    }

    saveButton.disabled = true;
    saveButton.textContent = "Saving...";

    try {
        if (eventId) {
            await db.updateEvent(eventId, eventData);
        } else {
            await db.addEvent(eventData);
        }

        selectedCalendarDate = eventData.event_date;

        const newDate = new Date(eventData.event_date + "T00:00:00");
        calendarDate = new Date(newDate.getFullYear(), newDate.getMonth(), 1);

        closeEventForm();
        await loadCalendar();

    } catch (error) {
        console.error("Saving calendar event failed:", error);
        message.textContent = error.message || "Unable to save event.";
    } finally {
        saveButton.disabled = false;
        saveButton.textContent = eventId ? "Save Changes" : "Save Event";
    }
}

async function deleteCalendarEvent(event) {
    if (!confirm(`Delete "${event.title}"?`)) return;

    try {
        await window.aralyticsDB.deleteEvent(event.id);
        await loadCalendar();

    } catch (error) {
        console.error("Deleting calendar event failed:", error);
        alert("Unable to delete this event. Please try again.");
    }
}
