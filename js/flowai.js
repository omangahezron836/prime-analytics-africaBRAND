/* ==========================================================================
   FLOWAI CORE ENGINE - CUSTOMER & SALES MANAGEMENT
   ========================================================================== */

// --------------------------------------------------------------------------
// 1. CUSTOMER PORTFOLIO LOGIC
// --------------------------------------------------------------------------

function openForm() {
    const modal = document.getElementById("clientModal");
    if (modal) {
        modal.classList.add("active");
    }
}

function closeForm() {
    const modal = document.getElementById("clientModal");
    if (modal) {
        modal.classList.remove("active");
    }
    const form = document.getElementById("addClientForm");
    if (form) {
        form.reset();
    }
}

function saveCustomer() {
    let clientName = document.getElementById("clientName").value.trim();
    let phone = document.getElementById("clientPhone").value.trim();

    if (clientName === "") {
        alert("Please enter customer name.");
        return;
    }

    let table = document.getElementById("client-table");
    if (!table) return;

    let trustScore = "100%";
    let statusText = "🟢 Active & Healthy";

    let row = table.insertRow(-1);
    row.setAttribute("onclick", `viewCustomer('${clientName}', '${phone}', '${trustScore}', '${statusText}')`);

    row.insertCell(0).innerHTML = `<strong>${clientName}</strong>`;
    row.insertCell(1).innerHTML = phone || "N/A";
    row.insertCell(2).innerHTML = `<strong>${trustScore}</strong>`;
    row.insertCell(3).innerHTML = `<span class="badge badge-success">${statusText}</span>`;

    closeForm();
    viewCustomer(clientName, phone, trustScore, statusText);
}

function viewCustomer(name, phone, trust, status) {
    const profileCard = document.getElementById("customerProfile");

    if (profileCard) {
        profileCard.style.display = "block";
    }

    document.getElementById("profileName").textContent = name;
    document.getElementById("profilePhone").textContent = phone;
    document.getElementById("profileTrust").textContent = trust;
    document.getElementById("profileStatus").textContent = status;

    profileCard.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
}

function closeProfileCard() {
    const profileCard = document.getElementById("customerProfile");
    if (profileCard) {
        profileCard.style.display = "none";
    }
}

// --------------------------------------------------------------------------
// 2. SALES MANAGEMENT LOGIC
// --------------------------------------------------------------------------

function openSaleForm() {
    const modal = document.getElementById("saleModal");
    if (modal) {
        modal.classList.add("active");
    }
}

function closeSaleForm() {
    const modal = document.getElementById("saleModal");
    if (modal) {
        modal.classList.remove("active");
    }
    const form = document.getElementById("addSaleForm");
    if (form) {
        form.reset();
    }
}

function saveSale() {
    let customer = document.getElementById("saleCustomer").value.trim();
    let product = document.getElementById("saleProduct").value.trim();
    let amount = document.getElementById("saleAmount").value.trim();

    if (customer === "" || product === "" || amount === "") {
        alert("Please complete all fields.");
        return;
    }

    let table = document.getElementById("salesTable");
    if (!table) return;

    // Target table body or insert at the end
    let tbody = table.querySelector("tbody") || table;
    let row = tbody.insertRow(-1);

    row.insertCell(0).innerHTML = `<strong>${customer}</strong>`;
    row.insertCell(1).innerHTML = product;
    row.insertCell(2).innerHTML = "KSh " + Number(amount).toLocaleString();

    closeSaleForm();

    alert("Sale recorded successfully!");
}

// --------------------------------------------------------------------------
// 3. GLOBAL LISTENERS & FILTERS
// --------------------------------------------------------------------------

document.addEventListener("DOMContentLoaded", function () {
    const searchInput = document.getElementById("client-search");
    if (searchInput) {
        searchInput.addEventListener("keyup", function () {
            const filter = searchInput.value.toLowerCase();
            const rows = document.querySelectorAll("#client-table tbody tr");

            rows.forEach(row => {
                const text = row.textContent.toLowerCase();
                row.style.display = text.includes(filter) ? "" : "none";
            });
        });
    }
});