
const ismInput = document.getElementById("ism");
const guruxInput = document.getElementById("gurux");
const ballInput = document.getElementById("ball");
const qoshishBtn = document.getElementById("btm");
const tbody = document.getElementById("tbody");


let keyingiId = 1;


qoshishBtn.addEventListener("click", function () {
    const ism = ismInput.value.trim();
    const gurux = guruxInput.value.trim();
    const ball = ballInput.value.trim();


    if (ism === "" || gurux === "" || ball === "") {
        alert("Barcha maydonlarni to'ldiring!");
        return;
    }


    const tr = document.createElement("tr");

    const idTd = document.createElement("td");
    idTd.textContent = keyingiId;

    const ismTd = document.createElement("td");
    ismTd.textContent = ism;

    const guruxTd = document.createElement("td");
    guruxTd.textContent = gurux;

    const ballTd = document.createElement("td");
    ballTd.textContent = ball;

    const amalTd = document.createElement("td");
    const ochirBtn = document.createElement("button");
    ochirBtn.textContent = "delete";
    ochirBtn.className = "delete-btn";
    ochirBtn.addEventListener("click", function () {
    tr.remove();
});
    amalTd.appendChild(ochirBtn);

    // 5. Kataklarni qatorga, qatorni jadvalga qo'shamiz
    tr.append(idTd, ismTd, guruxTd, ballTd, amalTd);
    tbody.appendChild(tr);

    keyingiId++;

    // 6. Input'larni tozalaymiz
    ismInput.value = "";
    guruxInput.value = "";
    ballInput.value = "";
    ismInput.focus();
});