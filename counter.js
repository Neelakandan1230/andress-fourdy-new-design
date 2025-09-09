  // Counter Animation
    function animateCounter(id, target) {
      let count = 0;
      let speed = target / 100; 
      const counter = document.getElementById(id);
      const updateCounter = () => {
        count += speed;
        if (count < target) {
          counter.innerText = Math.floor(count);
          requestAnimationFrame(updateCounter);
        } else {
          counter.innerText = target;
        }
      };
      updateCounter();
    }
    animateCounter("counter1", 1200);
    animateCounter("counter2", 350);
    animateCounter("counter3", 25);

    // Chart.js Example (Black style)
    const ctx = document.getElementById('eventChart').getContext('2d');
    new Chart(ctx, {
      type: 'line',
      data: {
        labels: ["Day 1", "Day 2", "Day 3", "Day 4", "Day 5"],
        datasets: [{
          label: 'Registrations',
          data: [50, 120, 200, 300, 450],
          borderColor: 'white',
          backgroundColor: 'rgba(0,0,0,0.2)',
          fill: true,
          tension: 0.3
        }]
      },
      options: {
        responsive: true,
        plugins: {
          legend: { display: false }
        },
        scales: {
          x: { ticks: { color: "white" } },
          y: { ticks: { color: "white" } }
        }
      }
    });