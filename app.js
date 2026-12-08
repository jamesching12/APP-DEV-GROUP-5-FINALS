/* ========== VARIABLES ========== */
// UNIVERSAL VARIABLES
const logo = document.querySelector(".header__logo");
const nameLogo = document.querySelector(".header__name");
const pageHeader = document.querySelector(".header"); // Fixed from .header-class

// MODAL
const accountBtn = document.getElementById("accountBtn");
const authModal = document.getElementById("authModal");
const closeBtn = document.getElementById("closeAuthModal");
const views = document.querySelectorAll(".auth_view");


/*------- MODAL CODE -------*/
function showView(id) {
    views.forEach(view => view.classList.remove("active"));
    document.getElementById(id).classList.add("active");
}

if (accountBtn && authModal) {
    accountBtn.addEventListener("click", function () {
        showView("authWelcomeView");
        authModal.classList.add("is-open");
    });

    if (closeBtn) {
        closeBtn.onclick = () => authModal.classList.remove("is-open");
    }

    authModal.onclick = (e) => {
        if (e.target === authModal) authModal.classList.remove("is-open");
    };

    document.getElementById("showLoginBtn").onclick = () => showView("authLoginView");
    document.getElementById("showSignupBtn").onclick = () => showView("authSignupView");
    document.querySelectorAll(".btn_back").forEach(btn => {
        btn.onclick = () => showView("authWelcomeView");
    });

    document.getElementById("loginForm").onsubmit = (e) => {
        e.preventDefault();
        alert("Logged in!");
        authModal.classList.remove("is-open");
    };

    document.getElementById("signupForm").onsubmit = (e) => {
        e.preventDefault();
        alert("Account created!");
        authModal.classList.remove("is-open");
    };
}


/*------- HEADER CODE -------*/
function changedWidthAndOpacity() {
    if (!pageHeader || !logo || !nameLogo) return;

    const scroll = window.pageYOffset;
    const value = Math.min(100 - scroll);

    if (value / 100 < 0.8) {
        if (value / 100 >= 0 && value / 100 <= 1) {
            nameLogo.style.opacity = value / 100;
        }
        if (window.pageYOffset < 70) {
            logo.style.width = value + "%";
            if (value / 100 <= 1) {
                pageHeader.style.background = "rgba(255, 255, 255, " + value / 100 + ")";
            }
        }
    } else {
        nameLogo.style.opacity = 1;
        logo.style.width = "100%";
        pageHeader.style.background = "rgba(255, 255, 255, 1)";
    }
}

window.addEventListener("scroll", () => requestAnimationFrame(changedWidthAndOpacity));
window.addEventListener("mousemove", () => requestAnimationFrame(changedWidthAndOpacity));


/* ---------- SAFE CAROUSEL GUARD ---------- */
const track = document.querySelector(".carousel__track");
const dotsNav = document.querySelector(".carousel__nav");
const leftCarousel = document.querySelector(".carousel__button--left");
const rightCarousel = document.querySelector(".carousel__button--right");

if (track && dotsNav && leftCarousel && rightCarousel) {
    const slides = Array.from(track.children);
    const dots = Array.from(dotsNav.children);
    const slideWidth = slides[0].getBoundingClientRect().width;

    // Keep your carousel slide/click logic here when used on home.html
}


/* ---------- CART & CHECKOUT PAGE CODE ---------- */
const cartReviewView = document.getElementById("cartReviewView");
const orderSuccessView = document.getElementById("orderSuccessView");

if (cartReviewView && orderSuccessView) {
    // 1. Inline Edit: Delivery Address
    const editAddressBtn = document.getElementById("editAddressBtn");
    const saveAddressBtn = document.getElementById("saveAddressBtn");
    const addressDisplay = document.getElementById("addressDisplay");
    const addressEditForm = document.getElementById("addressEditForm");

    editAddressBtn.addEventListener("click", () => {
        addressDisplay.classList.toggle("hidden");
        addressEditForm.classList.toggle("hidden");
    });

    saveAddressBtn.addEventListener("click", () => {
        document.getElementById("addrLine1").textContent = document.getElementById("inputAddr1").value.trim() || "123 St. Espana, Manila";
        document.getElementById("addrLine2").textContent = document.getElementById("inputAddr2").value.trim();
        document.getElementById("addrLine3").textContent = document.getElementById("inputAddr3").value.trim();
        addressEditForm.classList.add("hidden");
        addressDisplay.classList.remove("hidden");
    });

    // 2. Inline Edit: Personal Details
    const editDetailsBtn = document.getElementById("editDetailsBtn");
    const saveDetailsBtn = document.getElementById("saveDetailsBtn");
    const detailsDisplay = document.getElementById("detailsDisplay");
    const detailsEditForm = document.getElementById("detailsEditForm");

    editDetailsBtn.addEventListener("click", () => {
        detailsDisplay.classList.toggle("hidden");
        detailsEditForm.classList.toggle("hidden");
    });

    saveDetailsBtn.addEventListener("click", () => {
        document.getElementById("custName").textContent = document.getElementById("inputCustName").value.trim() || "Juan dela Cruz";
        document.getElementById("custEmail").textContent = document.getElementById("inputCustEmail").value.trim();
        document.getElementById("custPhone").textContent = document.getElementById("inputCustPhone").value.trim();
        detailsEditForm.classList.add("hidden");
        detailsDisplay.classList.remove("hidden");
    });

    // 3. Helper: Generate Receipt Number (e.g., SREIFS -M347SR)
    function generateReceiptNumber() {
        const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";
        const part = (len) => Array.from({ length: len }, () => chars[Math.floor(Math.random() * chars.length)]).join("");
        return `${part(6)} -${part(6)}`;
    }

    // 4. Place Order -> Populate Receipt & Switch View
    const placeOrderBtn = document.getElementById("placeOrderBtn");

    placeOrderBtn.addEventListener("click", () => {
        const selectedPayment = document.querySelector('input[name="paymentMethod"]:checked');
        const paymentValue = selectedPayment ? selectedPayment.value : "Cash On Delivery";
        const totalText = document.getElementById("summaryTotal").textContent;

        const now = new Date();
        const formattedDate = now.toLocaleDateString("en-US", {
            month: "short",
            day: "numeric",
            year: "numeric"
        });

        document.getElementById("receiptNumber").textContent = generateReceiptNumber();
        document.getElementById("receiptAmount").textContent = totalText;
        document.getElementById("receiptPayment").textContent = paymentValue;
        document.getElementById("receiptDate").textContent = formattedDate;

        cartReviewView.classList.remove("active");
        orderSuccessView.classList.add("active");
        window.scrollTo({ top: 0, behavior: "smooth" });
    });
}