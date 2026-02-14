function register() {
    let user = document.getElementById("username").value;
    let pass = document.getElementById("password").value;

    localStorage.setItem("user", JSON.stringify({user, pass}));
    alert("Registered Successfully");
}

function login() {
    let user = document.getElementById("username").value;
    let pass = document.getElementById("password").value;

    let stored = JSON.parse(localStorage.getItem("user"));

    if (stored && stored.user === user && stored.pass === pass) {
        window.location.href = "stage.html";
    } else {
        alert("Invalid Credentials");
    }
}

function saveStage() {
    let stage = document.getElementById("stage").value;
    localStorage.setItem("stage", stage);
    window.location.href = "about.html";
}

function saveProfile() {
    let profile = {
        businessName: document.getElementById("businessName").value,
        ownerName: document.getElementById("ownerName").value,
        businessType: document.getElementById("businessType").value,
        location: document.getElementById("location").value
    };

    localStorage.setItem("profile", JSON.stringify(profile));
    window.location.href = "dashboard.html";
}

function goUpload(){ window.location.href="upload.html"; }
function goCheck(){ window.location.href="checkstatus.html"; }
function goAI(){ window.location.href="ai.html"; }
function goDashboard(){ window.location.href="dashboard.html"; }
function logout(){ window.location.href="index.html"; }

function saveFinance(){
    let data = {
        type: document.getElementById("financeType").value,
        amount: document.getElementById("amount").value,
        date: document.getElementById("date").value
    };

    let finance = JSON.parse(localStorage.getItem("finance")) || [];
    finance.push(data);
    localStorage.setItem("finance", JSON.stringify(finance));
    alert("Finance Saved");
}

function saveProduct(){
    let product = {
        name: document.getElementById("productName").value,
        quantity: document.getElementById("quantity").value
    };

    let products = JSON.parse(localStorage.getItem("products")) || [];
    products.push(product);
    localStorage.setItem("products", JSON.stringify(products));
    alert("Product Saved");
}

function showFinance(){
    let finance = JSON.parse(localStorage.getItem("finance")) || [];
    document.getElementById("financeResult").innerHTML = JSON.stringify(finance, null, 2);
}

function showProduct(){
    let products = JSON.parse(localStorage.getItem("products")) || [];
    document.getElementById("productResult").innerHTML = JSON.stringify(products, null, 2);
}

function askAI(){
    let input = document.getElementById("aiInput").value;
    document.getElementById("aiResponse").innerHTML = 
        "AI Suggestion: Focus on reducing burn rate and increasing revenue.";
}