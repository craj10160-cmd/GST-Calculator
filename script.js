let mode = "add";

const addTab = document.getElementById("addTab");
const removeTab = document.getElementById("removeTab");

addTab.addEventListener("click", () => {
    mode = "add";

    addTab.classList.add("active");
    removeTab.classList.remove("active");

    calculateGST();
});

removeTab.addEventListener("click", () => {
    mode = "remove";

    removeTab.classList.add("active");
    addTab.classList.remove("active");

    calculateGST();
});

function calculateGST() {

    const amount =
        parseFloat(document.getElementById("amount").value) || 0;

    const rate =
        parseFloat(document.getElementById("gstRate").value) || 18;

    const gstType =
        document.querySelector(
            'input[name="gstType"]:checked'
        ).value;

    let gstAmount;
    let totalAmount;

    if (mode === "add") {

        gstAmount = amount * rate / 100;
        totalAmount = amount + gstAmount;

    } else {

        totalAmount = amount;
        gstAmount =
            amount - amount / (1 + rate / 100);

    }

    let cgst = 0;
    let sgst = 0;
    let igst = 0;

    if (gstType === "cgst") {

        cgst = gstAmount / 2;
        sgst = gstAmount / 2;

    } else {

        igst = gstAmount;
    }

    document.getElementById("baseAmount").innerText =
        "₹" + amount.toFixed(2);

    document.getElementById("gstAmount").innerText =
        "₹" + gstAmount.toFixed(2);

    document.getElementById("totalAmount").innerText =
        "₹" + totalAmount.toFixed(2);

    document.getElementById("cgstAmount").innerText =
        "₹" + cgst.toFixed(2);

    document.getElementById("sgstAmount").innerText =
        "₹" + sgst.toFixed(2);

    document.getElementById("igstAmount").innerText =
        "₹" + igst.toFixed(2);
}

calculateGST();