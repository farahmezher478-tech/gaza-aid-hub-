const aids = [
  { type: "غذاء", area: "غزة", date: "10/1/2026", status: "متاح" },
  { type: "دواء", area: "رفح", date: "12/1/2026", status: "مكتمل" },
  { type: "مياه", area: "خانيونس", date: "15/1/2026", status: "متاح" }
];

const table = document.getElementById("aidTable");

aids.forEach(aid => {
  const row = document.createElement("tr");
  row.innerHTML = `
    <td>${aid.type}</td>
    <td>${aid.area}</td>
    <td>${aid.date}</td>
    <td class="${aid.status === "متاح" ? "text-success" : "text-danger"}">${aid.status}</td>
  `;
  table.appendChild(row);
});

document.getElementById("requestForm").addEventListener("submit", function(e) {
  e.preventDefault();
  document.getElementById("formMsg").innerText = "تم إرسال الطلب بنجاح";
  this.reset();
});
