
document.addEventListener("DOMContentLoaded", async () => {

    setupCustomerNameFilter();

    const params = new URLSearchParams(window.location.search);
    const id = params.get("id");

    if (id) {
        await loadBooking(id);
    }

    document.getElementById("bookingForm")
        .addEventListener("submit", saveBooking);

});

async function loadBooking(id) {

    try {

        const b = await apiRequest(`${API_URL}/${id}`);

        document.getElementById("formTitle").textContent = "Edit Booking";
        document.getElementById("btnSave").textContent = "Update Booking";

        document.getElementById("bookingId").value = b.bookingId;
        document.getElementById("customerName").value = b.customerName;
        const hallSelect = document.getElementById("hallName");
        // keep old data editable even if its hall is not in the dropdown list
        if (![...hallSelect.options].some(o => o.value === b.hallName)) {
            hallSelect.add(new Option(b.hallName, b.hallName));
        }
        hallSelect.value = b.hallName;
        document.getElementById("eventDate").value = b.eventDate;
        document.getElementById("hallCapacity").value = b.hallCapacity;
        document.getElementById("rentAmount").value = b.rentAmount;
        document.getElementById("bookingStatus").value = b.bookingStatus;

    } catch (error) {

        showMessage(error.message);

    }
}

async function saveBooking(event) {

    event.preventDefault();

    const form = event.currentTarget;

    const nameField = document.getElementById("customerName");
    nameField.value = nameField.value.trim();

    if (!form.checkValidity()) {
        form.classList.add("was-validated");
        return;
    }

    const id = document.getElementById("bookingId").value;

    const booking = {

        customerName: document.getElementById("customerName").value.trim(),
        hallName: document.getElementById("hallName").value.trim(),
        eventDate: document.getElementById("eventDate").value,
        hallCapacity: Number(document.getElementById("hallCapacity").value),
        rentAmount: Number(document.getElementById("rentAmount").value),
        bookingStatus: document.getElementById("bookingStatus").value

    };

    try {

        await apiRequest(
            id ? `${API_URL}/${id}` : API_URL,
            {
                method: id ? "PUT" : "POST",
                body: JSON.stringify(booking)
            }
        );

        alert(id ? "Booking updated successfully!" : "Booking added successfully!");

        window.location.href = "/bookings.html";

    } catch (error) {

        showMessage("Save failed: " + error.message);

    }
}

/*
 * Customer name: only small and capital letters (and a single space
 * between words) are accepted. Invalid characters are blocked while
 * typing / pasting using addEventListener(), not checked at the end.
 */
function setupCustomerNameFilter() {

    const nameField = document.getElementById("customerName");

    // 1. Block the key itself (digits, symbols, etc.)
    nameField.addEventListener("keypress", function (event) {

        if (event.ctrlKey || event.metaKey || event.altKey) return;
        if (event.key.length > 1) return;            // Enter, Tab, etc.

        const allowed = /^[A-Za-z ]$/.test(event.key);
        const leadingSpace = event.key === " " && nameField.selectionStart === 0;
        const doubleSpace = event.key === " " &&
            nameField.value.charAt(nameField.selectionStart - 1) === " ";

        if (!allowed || leadingSpace || doubleSpace) {
            event.preventDefault();
        }
    });

    // 3. Remove trailing space when leaving the field
    nameField.addEventListener("blur", function () {
        nameField.value = nameField.value.trim();
    });

    // 2. Clean pasted text / mobile keyboard input
    nameField.addEventListener("input", function () {

        const cleaned = nameField.value
            .replace(/[^A-Za-z ]/g, "")
            .replace(/^ +/, "")
            .replace(/ {2,}/g, " ");

        if (cleaned !== nameField.value) {
            nameField.value = cleaned;
        }
    });
}
