document.querySelectorAll(".vote-btn").forEach(btn => {
  btn.addEventListener("click", () => {
    const candidate = btn.getAttribute("data-name");

    fetch("/api/vote", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ candidate })
    })
    .then(res => res.json())
    .then(data => {
      console.log(data);
      fetchResults();
    });
  });
});

function fetchResults() {
  fetch("/api/results")
    .then(res => res.json())
    .then(data => {
      let totalVotes = Object.values(data).reduce((a, b) => a + b, 0);

      for (const [name, votes] of Object.entries(data)) {
        let percent = totalVotes > 0 ? (votes / totalVotes) * 100 : 0;
        const bar = document.getElementById(`bar-${name}`);
        if (bar) {
          bar.style.width = percent + "%";
          bar.textContent = votes;
        }
      }
    });
}

setInterval(fetchResults, 5000);
