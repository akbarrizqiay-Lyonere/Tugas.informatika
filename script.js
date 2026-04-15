// LOGIN
function login() {
  let u = document.getElementById("user").value;
  let p = document.getElementById("pass").value;

  if (u === "Nabila" && p === "12345") {
    window.location = "dashboard.html";
  } else {
    alert("Login gagal!");
  }
}

function logout() {
  window.location = "index.html";
}

// DATA SIMULASI
let dataLog = [];
let labels = [];

window.onload = function () {
  if (document.getElementById("chart")) {
    const ctx = document.getElementById("chart").getContext("2d");

    window.chart = new Chart(ctx, {
      type: "line",
      data: {
        labels: labels,
        datasets: [{
          label: "Kelembapan",
          data: dataLog,
          borderWidth: 2
        }]
      }
    });

    setInterval(updateData, 2000);
  }
};

function updateData() {
  let val = Math.floor(Math.random() * 1000);

  document.getElementById("soil").innerHTML = "Kelembapan: " + val;

  let fill = document.getElementById("fill");
  fill.style.width = (val / 10) + "%";

  let status = document.getElementById("status");

  if (val < 500) {
    status.innerHTML = "🌱 Tanah Kering";
    status.style.color = "red";
  } else {
    status.innerHTML = "💧 Tanah Basah";
    status.style.color = "green";
  }

  if (dataLog.length > 10) {
    dataLog.shift();
    labels.shift();
  }

  dataLog.push(val);
  labels.push(new Date().toLocaleTimeString());

  chart.update();
}

function onPump() {
  alert("Pompa ON 💧");
}

function offPump() {
  alert("Pompa OFF 🛑");
}