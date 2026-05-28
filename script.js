console.log('Connected');

/* TIME DEPENDENCIES  */

function checkTime() {
  const hour = 21;
  /*const hour = new Date().getHours(); */
  const greeting = document.getElementById('greeting');
  const hub = document.getElementById('HUB');

  /* MORNING */
  if (hour >= 5 && hour < 12) {
    greeting.textContent =
      'Morning bird aye, the early one catches the worm. Keep the motivation!';
    greeting.style.color = '#1a1a1a';
    greeting.style.fontSize = '24px';
    greeting.style.fontStyle = 'italic';
    document.title = 'Good Morning | ML Hub';
    hub.style.backgroundImage = "url('morning.jpeg')";
    document.querySelector('.title-hub').style.color = '#1a1a1a';

    /* DURING THE DAY */
  } else if (hour >= 12 && hour < 18) {
    greeting.textContent = 'Half of the day done, keep that energy up!';
    greeting.style.color = '#1a1a1a';
    greeting.style.fontSize = '24px';
    greeting.style.fontStyle = 'italic';
    document.title = 'Good Afternoon | ML Hub';
    hub.style.backgroundImage = "url('afternoon.jpeg')";
    document.querySelector('.title-hub').style.color = '#1a1a1a';

    /* NIGHT TIME */
  } else {
    greeting.textContent =
      "Night owl, that's commitment! Keep going because who perseveres gets there.";
    greeting.style.color = '#ffffff';
    greeting.style.fontSize = '24px';
    greeting.style.fontStyle = 'italic';
    document.title = 'Good Night | ML Hub';
    hub.style.backgroundImage = "url('night.jpeg')";
  }
}
checkTime();

/* CAROUSEL FOR SLIDES, LAST SECTION */

const carousel = document.querySelector('.carousel');
const prevBtn = document.getElementById('prevBtn');
const nextBtn = document.getElementById('nextBtn');
const cards = document.querySelectorAll('.carousel-card');

/*  which card is displaying, starting position */
let currentIndex = 0;

nextBtn.addEventListener('click', function () {   /* if else logic wraps it back around when it reaches the end */
  if (currentIndex < cards.length - 1) {   /* bit calc for the last slide  */
    currentIndex++;   /* adding 1 to the current value */
  } else {
    currentIndex = 0; /*go forwards when at the end */
  }
  cards[currentIndex].scrollIntoView({
    behavior: 'smooth',
    block: 'nearest',
    inline: 'start',
  });
});

prevBtn.addEventListener('click', function () {
  if (currentIndex > 0) {
    currentIndex--;   /* go backwards */
  } else {
    currentIndex = cards.length - 1;
  }
  cards[currentIndex].scrollIntoView({
    behavior: 'smooth',
    block: 'nearest',
    inline: 'start',
  });
});

/* SUMMARY ------MOUSEOVER loop:for each */

const triggers = document.querySelectorAll('.summary-trigger');

triggers.forEach(function (trigger) {
  const overlay = trigger.nextElementSibling;          /* grabs the element below the html , for each loop so all the sections wuith summary behave the same */

  trigger.addEventListener('mouseover', function () {
    overlay.style.display = 'flex';
  });

  overlay.addEventListener('mouseleave', function () {
    overlay.style.display = 'none';
  });
});

/* trying */

const clock = document.getElementById('clock');
clock.textContent = new Date().toLocaleTimeString();
setInterval(function () {
  clock.textContent = new Date().toLocaleTimeString();
}, 1000);
