// Main age calculation function
document.getElementById('ageForm').addEventListener('submit', function(e) {
  e.preventDefault();
  
  const birthdateInput = document.getElementById('birthdate').value;
  if (!birthdateInput) {
    showError("Please enter a valid date");
    return;
  }

  const birthdate = new Date(birthdateInput);
  const today = new Date();
  
  if (birthdate > today) {
    showError("Birthdate cannot be in the future!");
    return;
  }
  
  // Calculate age
  let years = today.getFullYear() - birthdate.getFullYear();
  let months = today.getMonth() - birthdate.getMonth();
  let days = today.getDate() - birthdate.getDate();
  
  // Adjust for negative months/days
  if (months < 0 || (months === 0 && days < 0)) {
    years--;
    months += 12;
  }
  
  if (days < 0) {
    const lastMonth = new Date(today.getFullYear(), today.getMonth(), 0);
    days += lastMonth.getDate();
    months--;
  }
  
  // Calculate total days lived
  const diffTime = Math.abs(today - birthdate);
  const totalDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
  
  // Calculate next birthday
  const nextBirthday = calculateNextBirthday(birthdate);
  const birthdayCountdown = Math.ceil((nextBirthday - today) / (1000 * 60 * 60 * 24));
  
  // Display all results
  showAgeResults(years, months, days);
  showZodiacSign(birthdate);
  showBirthdayCountdown(birthdayCountdown);
  renderAgeChart(years, months, days);
  
  // Show share section
  document.getElementById('shareSection').style.display = 'block';
  
  // Save to local storage
  localStorage.setItem('lastBirthdate', birthdateInput);
});

// Calculate next birthday
function calculateNextBirthday(birthdate) {
  const today = new Date();
  const currentYear = today.getFullYear();
  
  // Create next birthday date
  let nextBirthday = new Date(
    currentYear,
    birthdate.getMonth(),
    birthdate.getDate()
  );
  
  // If birthday already passed this year, use next year
  if (nextBirthday < today) {
    nextBirthday.setFullYear(currentYear + 1);
  }
  
  return nextBirthday;
}

// Show age results
function showAgeResults(y, m, d) {
  const resultDiv = document.getElementById('result');
  resultDiv.innerHTML = `
    <div class="age-result">
      <h3>Your Age Is</h3>
      <div class="age-display">
        <div class="age-unit" style="animation: fadeInUp 0.5s ease 0s forwards">
          <div class="age-value">${y}</div>
          <div class="age-label">Years</div>
        </div>
        <div class="age-unit" style="animation: fadeInUp 0.5s ease 0.1s forwards">
          <div class="age-value">${m}</div>
          <div class="age-label">Months</div>
        </div>
        <div class="age-unit" style="animation: fadeInUp 0.5s ease 0.2s forwards">
          <div class="age-value">${d}</div>
          <div class="age-label">Days</div>
        </div>
      </div>
    </div>
  `;
  resultDiv.className = 'result-container active';
}

// Show zodiac sign
function showZodiacSign(birthdate) {
  const month = birthdate.getMonth() + 1;
  const day = birthdate.getDate();
  let zodiac = '';
  let emoji = '';
  
  // Zodiac sign calculations
  if ((month === 1 && day >= 20) || (month === 2 && day <= 18)) {
    zodiac = 'Aquarius';
    emoji = '♒';
  } else if ((month === 2 && day >= 19) || (month === 3 && day <= 20)) {
    zodiac = 'Pisces';
    emoji = '♓';
  } else if ((month === 3 && day >= 21) || (month === 4 && day <= 19)) {
    zodiac = 'Aries';
    emoji = '♈';
  } else if ((month === 4 && day >= 20) || (month === 5 && day <= 20)) {
    zodiac = 'Taurus';
    emoji = '♉';
  } else if ((month === 5 && day >= 21) || (month === 6 && day <= 20)) {
    zodiac = 'Gemini';
    emoji = '♊';
  } else if ((month === 6 && day >= 21) || (month === 7 && day <= 22)) {
    zodiac = 'Cancer';
    emoji = '♋';
  } else if ((month === 7 && day >= 23) || (month === 8 && day <= 22)) {
    zodiac = 'Leo';
    emoji = '♌';
  } else if ((month === 8 && day >= 23) || (month === 9 && day <= 22)) {
    zodiac = 'Virgo';
    emoji = '♍';
  } else if ((month === 9 && day >= 23) || (month === 10 && day <= 22)) {
    zodiac = 'Libra';
    emoji = '♎';
  } else if ((month === 10 && day >= 23) || (month === 11 && day <= 21)) {
    zodiac = 'Scorpio';
    emoji = '♏';
  } else if ((month === 11 && day >= 22) || (month === 12 && day <= 21)) {
    zodiac = 'Sagittarius';
    emoji = '♐';
  } else if ((month === 12 && day >= 22) || (month === 1 && day <= 19)) {
    zodiac = 'Capricorn';
    emoji = '♑';
  }

  document.querySelector('#zodiacInfo .zodiac-content').innerHTML = `
    <div style="font-size: 24px;">${emoji}</div>
    <div>${zodiac}</div>
  `;
}

// Show birthday countdown
function showBirthdayCountdown(days) {
  const countdownContent = document.querySelector('#nextBirthday .countdown-content');
  
  if (days === 0) {
    countdownContent.innerHTML = `
      <div style="color: var(--success); font-weight: 500;">Today is your birthday! 🎉</div>
    `;
  } else {
    countdownContent.innerHTML = `
      <div style="font-size: 18px; font-weight: 500;">${days}</div>
      <div>days remaining</div>
    `;
  }
}

// Render age chart
let ageChart;

function renderAgeChart(years, months, days) {
  const ctx = document.getElementById('ageChart').getContext('2d');
  
  if (ageChart) {
    ageChart.destroy();
  }
  
  ageChart = new Chart(ctx, {
    type: 'doughnut',
    data: {
      labels: ['Years', 'Months', 'Days'],
      datasets: [{
        data: [years, months, days],
        backgroundColor: [
          '#4361ee',
          '#4895ef',
          '#4cc9f0'
        ],
        borderWidth: 0
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      cutout: '70%',
      plugins: {
        legend: {
          position: 'bottom',
          labels: {
            color: getComputedStyle(document.body).getPropertyValue('--dark'),
            font: {
              family: 'Poppins'
            }
          }
        }
      }
    }
  });
}

// Error handling
function showError(message) {
  const resultDiv = document.getElementById('result');
  resultDiv.innerHTML = `
    <div class="age-result">
      <h3>Error</h3>
      <p>${message}</p>
    </div>
  `;
  resultDiv.className = 'result-container error';
  document.getElementById('shareSection').style.display = 'none';
}

// Theme toggle functionality
function initTheme() {
  const themeToggle = document.getElementById('themeToggle');
  const currentTheme = localStorage.getItem('theme') || 'light';
  
  document.body.classList.toggle('dark-theme', currentTheme === 'dark');
  
  themeToggle.addEventListener('click', () => {
    document.body.classList.toggle('dark-theme');
    const newTheme = document.body.classList.contains('dark-theme') ? 'dark' : 'light';
    localStorage.setItem('theme', newTheme);
    
    // Update chart colors if it exists
    if (ageChart) {
      ageChart.options.plugins.legend.labels.color = 
        newTheme === 'dark' ? '#ffffff' : '#212529';
      ageChart.update();
    }
  });
}

// Share functionality
document.getElementById('shareBtn').addEventListener('click', () => {
  const birthdate = document.getElementById('birthdate').value;
  const ageText = document.querySelector('.age-result h3').textContent + ' ' + 
                 Array.from(document.querySelectorAll('.age-value'))
                      .map(el => el.textContent)
                      .join('/');
  
  if (navigator.share) {
    navigator.share({
      title: 'My Age Calculation',
      text: `${ageText}. Calculate your age too!`,
      url: window.location.href
    }).catch(err => {
      console.log('Error sharing:', err);
      fallbackShare();
    });
  } else {
    fallbackShare();
  }
});

function fallbackShare() {
  // Copy to clipboard as fallback
  const resultText = document.getElementById('result').innerText;
  navigator.clipboard.writeText(resultText)
    .then(() => alert('Results copied to clipboard!'))
    .catch(() => alert('Could not share results. Please copy manually.'));
}

// Load last calculation if exists
window.addEventListener('DOMContentLoaded', () => {
  const lastBirthdate = localStorage.getItem('lastBirthdate');
  if (lastBirthdate) {
    document.getElementById('birthdate').value = lastBirthdate;
  }
  
  // Initialize theme
  initTheme();
});
function showZodiacSign(birthdate) {
  const month = birthdate.getMonth() + 1;
  const day = birthdate.getDate();
  const year = birthdate.getFullYear();
  
  // Western Zodiac
  const westernZodiac = getWesternZodiac(month, day);
  // Chinese Zodiac
  const chineseZodiac = getChineseZodiac(year);
  // Birthstone
  const birthstone = getBirthstone(month);
  
  document.querySelector('#zodiacInfo .zodiac-content').innerHTML = `
    <div class="sign-group">
      <div class="sign-title">Western:</div>
      <div class="sign-value">${westernZodiac.emoji} ${westernZodiac.sign}</div>
    </div>
    <div class="sign-group">
      <div class="sign-title">Chinese:</div>
      <div class="sign-value">${chineseZodiac.emoji} ${chineseZodiac.sign}</div>
    </div>
    <div class="sign-group">
      <div class="sign-title">Birthstone:</div>
      <div class="sign-value">${birthstone.emoji} ${birthstone.stone}</div>
    </div>
  `;
}

// Western Zodiac Calculation
function getWesternZodiac(month, day) {
  const zodiacSigns = [
    { sign: 'Capricorn', emoji: '♑', dateRange: [[1, 1], [1, 19]] },
    { sign: 'Aquarius', emoji: '♒', dateRange: [[1, 20], [2, 18]] },
    { sign: 'Pisces', emoji: '♓', dateRange: [[2, 19], [3, 20]] },
    { sign: 'Aries', emoji: '♈', dateRange: [[3, 21], [4, 19]] },
    { sign: 'Taurus', emoji: '♉', dateRange: [[4, 20], [5, 20]] },
    { sign: 'Gemini', emoji: '♊', dateRange: [[5, 21], [6, 20]] },
    { sign: 'Cancer', emoji: '♋', dateRange: [[6, 21], [7, 22]] },
    { sign: 'Leo', emoji: '♌', dateRange: [[7, 23], [8, 22]] },
    { sign: 'Virgo', emoji: '♍', dateRange: [[8, 23], [9, 22]] },
    { sign: 'Libra', emoji: '♎', dateRange: [[9, 23], [10, 22]] },
    { sign: 'Scorpio', emoji: '♏', dateRange: [[10, 23], [11, 21]] },
    { sign: 'Sagittarius', emoji: '♐', dateRange: [[11, 22], [12, 21]] },
    { sign: 'Capricorn', emoji: '♑', dateRange: [[12, 22], [12, 31]] }
  ];

  return zodiacSigns.find(sign => {
    const [startMonth, startDay] = sign.dateRange[0];
    const [endMonth, endDay] = sign.dateRange[1];
    
    return (month === startMonth && day >= startDay) || 
           (month === endMonth && day <= endDay);
  });
}

// Chinese Zodiac Calculation
function getChineseZodiac(year) {
  const animals = ['Rat', 'Ox', 'Tiger', 'Rabbit', 'Dragon', 'Snake', 
                  'Horse', 'Goat', 'Monkey', 'Rooster', 'Dog', 'Pig'];
  const emojis = ['🐀', '🐂', '🐅', '🐇', '🐉', '🐍', 
                 '🐎', '🐐', '🐒', '🐓', '🐕', '🐖'];
  
  const index = (year - 4) % 12;
  return {
    sign: animals[index < 0 ? index + 12 : index],
    emoji: emojis[index < 0 ? index + 12 : index]
  };
}

// Birthstone Calculation
function getBirthstone(month) {
  const birthstones = [
    { stone: 'Garnet', emoji: '🔴' },
    { stone: 'Amethyst', emoji: '🟣' },
    { stone: 'Aquamarine', emoji: '🔵' },
    { stone: 'Diamond', emoji: '💎' },
    { stone: 'Emerald', emoji: '🟢' },
    { stone: 'Pearl', emoji: '⚪' },
    { stone: 'Ruby', emoji: '🔴' },
    { stone: 'Peridot', emoji: '🟢' },
    { stone: 'Sapphire', emoji: '🔵' },
    { stone: 'Opal', emoji: '🌈' },
    { stone: 'Topaz', emoji: '🟠' },
    { stone: 'Turquoise', emoji: '🔵' }
  ];
  
  return birthstones[month - 1];
}
// Create starry background
function createStars() {
  const starsContainer = document.getElementById('stars');
  const starsCount = 200;
  
  for (let i = 0; i < starsCount; i++) {
    const star = document.createElement('div');
    star.classList.add('star');
    
    // Random properties
    const size = Math.random() * 3;
    const x = Math.random() * 100;
    const y = Math.random() * 100;
    const duration = 2 + Math.random() * 5;
    
    star.style.width = `${size}px`;
    star.style.height = `${size}px`;
    star.style.left = `${x}%`;
    star.style.top = `${y}%`;
    star.style.setProperty('--duration', `${duration}s`);
    
    starsContainer.appendChild(star);
  }
}

// Initialize the app
window.addEventListener('DOMContentLoaded', () => {
  createStars();
  
  const lastBirthdate = localStorage.getItem('lastBirthdate');
  if (lastBirthdate) {
    document.getElementById('birthdate').value = lastBirthdate;
  }
  
  initTheme();
});

// [Include all your original JavaScript functionality here]
// [Keep all the existing age calculation, zodiac, and chart code]
// Create starry background
function createStars() {
  const starsContainer = document.getElementById('stars');
  const starsCount = 200;
  
  for (let i = 0; i < starsCount; i++) {
    const star = document.createElement('div');
    star.classList.add('star');
    
    const size = Math.random() * 3;
    const x = Math.random() * 100;
    const y = Math.random() * 100;
    const duration = 2 + Math.random() * 5;
    
    star.style.width = `${size}px`;
    star.style.height = `${size}px`;
    star.style.left = `${x}%`;
    star.style.top = `${y}%`;
    star.style.setProperty('--duration', `${duration}s`);
    
    starsContainer.appendChild(star);
  }
}

// Theme toggle functionality
function initTheme() {
  const themeToggle = document.getElementById('themeToggle');
  const currentTheme = localStorage.getItem('theme') || 'dark';
  
  // Set initial theme
  document.body.classList.toggle('light-theme', currentTheme === 'light');
  updateThemeColors(currentTheme);
  
  themeToggle.addEventListener('click', () => {
    document.body.classList.toggle('light-theme');
    const newTheme = document.body.classList.contains('light-theme') ? 'light' : 'dark';
    localStorage.setItem('theme', newTheme);
    updateThemeColors(newTheme);
    
    // Update chart colors if exists
    if (ageChart) {
      ageChart.options.plugins.legend.labels.color = 
        newTheme === 'dark' ? '#ffffff' : '#212529';
      ageChart.update();
    }
  });
}

function updateThemeColors(theme) {
  const root = document.documentElement;
  if (theme === 'light') {
    root.style.setProperty('--primary', '#4361ee');
    root.style.setProperty('--secondary', '#3f37c9');
    root.style.setProperty('--accent', '#4895ef');
    root.style.setProperty('--dark', '#212529');
    root.style.setProperty('--light', '#f8f9fa');
    document.body.style.background = '#f8f9fa';
    document.getElementById('stars').style.display = 'none';
  } else {
    root.style.setProperty('--primary', '#4361ee');
    root.style.setProperty('--secondary', '#3f37c9');
    root.style.setProperty('--accent', '#4895ef');
    root.style.setProperty('--dark', '#ffffff');
    root.style.setProperty('--light', '#121212');
    document.body.style.background = 'linear-gradient(135deg, #0f0c29 0%, #302b63 50%, #24243e 100%)';
    document.getElementById('stars').style.display = 'block';
  }
}

// Initialize the app
window.addEventListener('DOMContentLoaded', () => {
  createStars();
  
  const lastBirthdate = localStorage.getItem('lastBirthdate');
  if (lastBirthdate) {
    document.getElementById('birthdate').value = lastBirthdate;
  }
  
  initTheme();
});

// [Rest of your existing age calculation, zodiac, and chart code]
// [Keep all the original functionality below]