const container = document.querySelector('.grid-container');
const timeSelectors = document.querySelectorAll('.time-selector');
let statsData;
let currentTimetable = 'Weekly';

function displayStats(stats, time) {
  stats.forEach((stat) => {
    const timeSelector = time.toLowerCase();
    let timeString = time.slice(0, -2); // Trim 'ly' part
    if (timeString === 'Dai') {
      timeString = 'Day';
    }

    const cardDiv = document.createElement('div');
    cardDiv.classList.add('card');
    cardDiv.classList.add('activity');

    const illustrationDiv = document.createElement('div');
    illustrationDiv.classList.add('illustration');

    const statsDiv = document.createElement('div');
    statsDiv.classList.add('stats');

    const statHeaderDiv = document.createElement('div');
    statHeaderDiv.classList.add('stat-header');

    const title = document.createElement('h2');
    title.textContent = stat.title;

    const button = document.createElement('button');
    button.setAttribute('type', 'button');

    const statNumbersDiv = document.createElement('div');
    statNumbersDiv.classList.add('stat-numbers');

    const currentSpan = document.createElement('span');
    currentSpan.classList.add('weekly');
    currentSpan.classList.add('current');
    currentSpan.textContent = `${stat.timeframes[timeSelector].current}hrs`;

    const previousSpan = document.createElement('span');
    previousSpan.classList.add('weekly');
    previousSpan.classList.add('previous');
    previousSpan.textContent = `Last ${timeString} - ${stat.timeframes[timeSelector].previous}hrs`;

    statNumbersDiv.appendChild(currentSpan);
    statNumbersDiv.appendChild(previousSpan);

    statHeaderDiv.appendChild(title);
    statHeaderDiv.appendChild(button);

    statsDiv.appendChild(statHeaderDiv);
    statsDiv.appendChild(statNumbersDiv);

    cardDiv.appendChild(illustrationDiv);
    cardDiv.appendChild(statsDiv);

    container.appendChild(cardDiv);
  });
}

fetch('./data/data.json').then((response) => {
  if (!response.ok) {
    return console.log('Oops! Something went wrong.');
  }

  return response.json();
}).then((data) => {
  statsData = data;
  displayStats(data, currentTimetable);
});


timeSelectors.forEach((link) => {
  link.addEventListener('click', (e) => {
    if (e.target.textContent !== currentTimetable) {
      currentTimetable = e.target.textContent;
      const displayedStats = document.querySelectorAll('.activity');

      displayedStats.forEach((stat) => {
        container.removeChild(stat);
      });

      displayStats(statsData, e.target.textContent);

      const currentSelector = document.querySelector('.selected');
      currentSelector.classList.remove('selected');
      e.target.classList.add('selected');
    }
  });
});
