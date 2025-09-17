const moodButtons = document.querySelectorAll('.mood-picker button');
const avatar = document.getElementById('avatar');
const moodMessage = document.getElementById('moodMessage');
const moodTimeline = document.getElementById('moodTimeline');
const moodData = [];
const moodLabels = [];

moodButtons.forEach(button => {
  button.addEventListener('click', () => {
    const mood = button.dataset.mood;
    const timestamp = new Date().toLocaleTimeString();

    // Update avatar
    avatar.textContent = mood;

    // Update message
    moodMessage.textContent = `You feel ${mood} at ${timestamp}.`;

    // Add to timeline
    const moodBubble = document.createElement('span');
    moodBubble.textContent = mood;
    moodTimeline.appendChild(moodBubble);

    // Change theme color
    document.body.style.backgroundColor = moodColor(mood);
  });
});

function moodColor(mood) {
  switch (mood) {
    case '😊': return '#fff9c4';
    case '😐': return '#e0e0e0';
    case '😢': return '#bbdefb';
    case '😠': return '#ffcdd2';
    case '😴': return '#c8e6c9';
    default: return '#f4f6f8';
  }
}s

const ctx = document.getElementById('moodChart').getContext('2d');
const moodChart = new Chart(ctx, {
  type: 'line',
  data: {
    labels: moodLabels,
    datasets: [{
      label: 'Mood Score',
      data: moodData,
      borderColor: '#4a90e2',
      backgroundColor: 'rgba(74, 144, 226, 0.2)',
      fill: true,
      tension: 0.3
    }]
  },
  options: {
    scales: {
      y: {
        min: 0,
        max: 5
      }
    }
  }
});

function updateChart() {
  moodChart.update();
}

const saveHabitsBtn = document.getElementById('saveHabitsBtn');
const habitChartCtx = document.getElementById('habitChart').getContext('2d');
const habitMessage = document.createElement('div');
habitMessage.id = 'habitMessage';
document.querySelector('.habit-chart-container').appendChild(habitMessage);

let habitChart;

saveHabitsBtn.addEventListener('click', () => {
  const habits = [
    document.getElementById('habitExercise').checked,
    document.getElementById('habitMeditate').checked,
    document.getElementById('habitRead').checked,
    document.getElementById('habitSleep').checked
  ];

  const completed = habits.filter(Boolean).length;
  const percentage = (completed / habits.length) * 100;

  updateHabitChart(percentage);
  updateHabitMessage(percentage);
});

function updateHabitChart(percentage) {
  if (habitChart) {
    habitChart.data.datasets[0].data = [percentage, 100 - percentage];
    habitChart.update();
  } else {
    habitChart = new Chart(habitChartCtx, {
      type: 'doughnut',
      data: {
        labels: ['Completed', 'Remaining'],
        datasets: [{
          data: [percentage, 100 - percentage],
          backgroundColor: ['#4caf50', '#e0e0e0'],
          borderWidth: 0
        }]
      },
      options: {
        cutout: '70%',
        plugins: {
          tooltip: { enabled: false },
          legend: { display: false },
        }
      }
    });
  }
}

function updateHabitMessage(percentage) {
  if (percentage === 100) {
    habitMessage.textContent = "🌟 Perfect day! You're crushing it!";
  } else if (percentage >= 75) {
    habitMessage.textContent = "💪 Great job! Keep the momentum!";
  } else if (percentage >= 50) {
    habitMessage.textContent = "🙂 Not bad! A little push goes a long way.";
  } else {
    habitMessage.textContent = "😌 Slow day? Tomorrow’s a fresh start.";
  }
}
document.getElementById('habitChart').style.display = 'block';
