let loginRole = "";

// USERS
const managerUser = "manager";
const managerPass = "manager";

const adminUser = "management";
const adminPass = "management";

// PRODUCTS
let products = {
    "Notebooks": { stock: 0, price: 50 },
    "Pens": { stock: 0, price: 10 },
    "Assignment Sheets": { stock: 0, price: 5 },
    "A4 Sheets": { stock: 0, price: 2 },
    "Printings": { stock: 0, price: 3 },
    "Markers": { stock: 0, price: 25 },
    "Glues": { stock: 0, price: 20 },
    "Graph Books": { stock: 0, price: 40 },
    "Answer Sheets": { stock: 0, price: 5 },
    "Buff Sheets": { stock: 0, price: 3 }
};

let sales = {};

// LOGIN FLOW
function showLogin(type) {
    loginRole = type;
    loginType.classList.add("hidden");
    loginPage.classList.remove("hidden");
    loginTitle.innerText = type.toUpperCase() + " LOGIN";
}

function goBack() {
    loginPage.classList.add("hidden");
    loginType.classList.remove("hidden");
}

function login() {
    let u = username.value;
    let p = password.value;

    if (loginRole === "manager" && u === managerUser && p === managerPass) {
        loginPage.classList.add("hidden");
        managerPage.classList.remove("hidden");
        loadCategories();
    }
    else if (loginRole === "management" && u === adminUser && p === adminPass) {
        loginPage.classList.add("hidden");
        managementPage.classList.remove("hidden");
    }
    else {
        alert("Invalid Login");
    }
}

function logout() {
    managerPage.classList.add("hidden");
    managementPage.classList.add("hidden");
    loginType.classList.remove("hidden");
}

// LOAD CATEGORY
function loadCategories() {
    let options = "";
    for (let item in products) {
        options += `<option>${item}</option>`;
    }
    category.innerHTML = options;
    category2.innerHTML = options;
    category3.innerHTML = options;
}

// MANAGER NAV
function showSection(section) {
    sellSection.classList.add("hidden");
    stockSection.classList.add("hidden");
    priceSection.classList.add("hidden");
    detailsSection.classList.add("hidden");

    if (section === "sell") sellSection.classList.remove("hidden");
    if (section === "stock") stockSection.classList.remove("hidden");
    if (section === "price") priceSection.classList.remove("hidden");

    if (section === "details") {
        detailsSection.classList.remove("hidden");
        loadStock();
        loadSales();
    }
}

// MANAGEMENT NAV
function showAdminSection(section) {
    adminStock.classList.add("hidden");
    adminPrice.classList.add("hidden");
    adminSales.classList.add("hidden");

    if (section === "stock") {
        adminStock.classList.remove("hidden");
        loadManagement();
    }

    if (section === "price") {
        adminPrice.classList.remove("hidden");
        loadPriceTable();
    }

    if (section === "sales") {
        adminSales.classList.remove("hidden");
        loadDailySales();
    }
}

// STOCK
function addStock() {
    let cat = category2.value;
    let qty = parseInt(addQty.value);
    if (!qty) return alert("Enter quantity");

    products[cat].stock += qty;
    alert("Stock Added");
}

// PRICE
function updatePrice() {
    let cat = category3.value;
    let price = parseFloat(prompt("Enter new price"));
    if (!price) return alert("Invalid");

    products[cat].price = price;
    alert("Price Updated");
}

// SELL
function sellStock() {
    let cat = category.value;
    let qty = parseInt(saleQty.value);

    if (!qty) return alert("Enter quantity");
    if (products[cat].stock < qty) return alert("Not enough stock");

    let total = qty * products[cat].price;
    products[cat].stock -= qty;

    let date = new Date().toLocaleDateString();

    if (!sales[date]) sales[date] = {};
    if (!sales[date][cat]) sales[date][cat] = { qty: 0, amount: 0 };

    sales[date][cat].qty += qty;
    sales[date][cat].amount += total;

    alert("Total ₹" + total);
}

// TABLES
function loadStock() {
    stockTable.innerHTML = "<tr><th>Category</th><th>Stock</th><th>Price</th></tr>";
    for (let i in products) {
        stockTable.innerHTML += `<tr><td>${i}</td><td>${products[i].stock}</td><td>₹${products[i].price}</td></tr>`;
    }
}

function loadSales() {
    let today = new Date().toLocaleDateString();
    salesTable.innerHTML = "<tr><th>Category</th><th>Qty</th><th>Amount</th></tr>";

    if (sales[today]) {
        for (let i in sales[today]) {
            salesTable.innerHTML += `<tr><td>${i}</td><td>${sales[today][i].qty}</td><td>₹${sales[today][i].amount}</td></tr>`;
        }
    }
}

function loadManagement() {
    managementTable.innerHTML = "<tr><th>Category</th><th>Stock</th></tr>";
    for (let i in products) {
        managementTable.innerHTML += `<tr><td>${i}</td><td>${products[i].stock}</td></tr>`;
    }
}

function loadPriceTable() {
    priceTable.innerHTML = "<tr><th>Category</th><th>Price</th></tr>";
    for (let i in products) {
        priceTable.innerHTML += `<tr><td>${i}</td><td>₹${products[i].price}</td></tr>`;
    }
}

function loadDailySales() {
    dailySalesTable.innerHTML = "<tr><th>Date</th><th>Category</th><th>Qty</th><th>Amount</th></tr>";

    for (let d in sales) {
        for (let i in sales[d]) {
            dailySalesTable.innerHTML += `<tr><td>${d}</td><td>${i}</td><td>${sales[d][i].qty}</td><td>₹${sales[d][i].amount}</td></tr>`;
        }
    }
}