function randomAdvice() {
    fetch('https://api.adviceslip.com/advice')
    .then(res => res.json())
    .then(data => {
         let users = data.slip;
         document.getElementById('result').textContent = users.advice;
        
    })

}

// health quotes
let healthQuotes = [
  "Health is the greatest wealth.",
  "A healthy outside starts from the inside.",
  "Take care of your body, it,s the only place you have to live.",
  "Happiness begins with good health.",
  "Prevention is better than cure.",
  "Healthy habits, happy life.",
  "Your body is your temple, keep it pure and clean.",
  "A healthy mind lives in a healthy body.",
  "Self-care is healthcare.",
  "Without health, life is not life.",
  "Eat better, not less.",
  "Rest and self-care are just as important as hard work.",
  "Walking is man,s best medicine.",
  "Good health adds years to life and life to years.",
  "Balance is the key to health.",
  "Fitness is not about being better than someone else, it,s about being better than you used to be.",
  "Your future depends on your healthy choices today.",
  "A little progress each day adds up to big results.",
  "Healing takes time, but caring speeds it up.",
  "The greatest gift you can give your family is a healthy you.",
  "You are what you eat, so don,t be fast, cheap, easy, or fake.",
  "Take care of your body — it talks louder than words.",
  "Health is not about weight, it,s about wellness.",
  "The groundwork for happiness is health.",
  "Eat to live, don,t live to eat.",
  "Mental health is just as important as physical health.",
  "A calm mind brings inner strength and self-confidence.",
  "Move your body every day — it,s a blessing.",
  "Sleep is the best meditation.",
  "Healthy living is a lifelong journey, not a destination."
];

function healthAdvice() {
  let randomQuotesHealth = Math.floor(Math.random() * healthQuotes.length);
  let results = document.getElementById('results');
 results.innerHTML = healthQuotes[randomQuotesHealth];
}

// life quotes

let lifeQuotes = [
  "Life is what happens when you,re busy making other plans.",
  "Do not take life too seriously. You will never get out of it alive.",
  "Difficulties in life don,t come to destroy you, but to help you realize your hidden potential.",
  "Life is short, and it is up to you to make it sweet.",
  "Enjoy the little things in life, for one day you,ll look back and realize they were the big things.",
  "Life is really simple, but we insist on making it complicated.",
  "The purpose of life is to live it, to taste experience to the utmost.",
  "Life is about creating yourself, not finding yourself.",
  "Life isn,t about waiting for the storm to pass, it,s about learning to dance in the rain.",
  "Life is 10% what happens to us and 90% how we react to it.",
  "In the middle of every difficulty lies opportunity.",
  "Life is a journey, not a race.",
  "Live as if you were to die tomorrow. Learn as if you were to live forever.",
  "Sometimes the smallest step in the right direction ends up being the biggest step of your life.",
  "Don,t count the days, make the days count.",
  "Life has no limitations, except the ones you make.",
  "Happiness is not something ready-made. It comes from your own actions.",
  "Be the reason someone smiles today.",
  "Life is too important to be taken seriously.",
  "When you change the way you look at things, the things you look at change.",
  "Live life to the fullest, and focus on the positive.",
  "Life becomes easier when you accept things you cannot change.",
  "Every moment is a fresh beginning.",
  "Do what you can, with what you have, where you are.",
  "Life is too short to waste on negativity.",
  "Keep smiling, because life is a beautiful thing and there,s so much to smile about.",
  "Sometimes you win, sometimes you learn.",
  "Dream as if you,ll live forever, live as if you,ll die today.",
  "Life is about making an impact, not making an income.",
  "The best way to predict your future is to create it."
];

function lifeAdvice() {
  let randomQuotesLife = Math.floor(Math.random() * lifeQuotes.length);
  let results1 = document.getElementById('life');
 results1.innerHTML = lifeQuotes[randomQuotesLife];
}


// carrer quotes

let careerQuotes = [
  "Choose a job you love, and you will never have to work a day in your life.",
  "Opportunities don,t happen, you create them.",
  "Success in your career comes from passion, persistence, and patience.",
  "Don,t watch the clock; do what it does. Keep going.",
  "Your career is your responsibility, not your company,s.",
  "The best way to predict the future is to create it.",
  "Dreams don,t work unless you do.",
  "Do what you can, with what you have, where you are.",
  "The future depends on what you do today.",
  "Hard work beats talent when talent doesn,t work hard.",
  "Find out what you like doing best, and get someone to pay you for it.",
  "Your work is going to fill a large part of your life, so love what you do.",
  "Don,t be afraid to give up the good to go for the great.",
  "Work to become, not to acquire.",
  "Growth and comfort do not coexist.",
  "Strive not to be a success, but rather to be of value.",
  "Act as if what you do makes a difference. It does.",
  "A successful career is built on learning, not luck.",
  "Start where you are. Use what you have. Do what you can.",
  "The only way to do great work is to love what you do."
];

function careerAdvice() {
  let randomQuotesCareer = Math.floor(Math.random() * careerQuotes.length);
  document.getElementById('results').innerHTML = careerQuotes[randomQuotesCareer];
}

// finance quotes

let financeQuotes = [
  "Do not save what is left after spending, but spend what is left after saving.",
  "An investment in knowledge pays the best interest.",
  "Beware of little expenses; a small leak will sink a great ship.",
  "Financial peace isn,t the acquisition of stuff. It,s learning to live on less than you make.",
  "It,s not your salary that makes you rich, it,s your spending habits.",
  "The best time to plant a tree was 20 years ago. The second best time is now.",
  "A budget is telling your money where to go instead of wondering where it went.",
  "Don,t work for money; make money work for you.",
  "A big part of financial freedom is having your heart and mind free from worry about the what-ifs of life.",
  "Wealth is not about having a lot of money; it,s about having a lot of options.",
  "Rich people stay rich by living like they,re broke. Broke people stay broke by living like they’re rich.",
  "Do not put all your eggs in one basket.",
  "It,s not how much money you make, but how much you keep.",
  "Formal education will make you a living; self-education will make you a fortune.",
  "Never spend your money before you have it.",
  "The goal isn,t more money. The goal is living life on your terms.",
  "Financial freedom comes to those who learn and practice discipline.",
  "The stock market is filled with individuals who know the price of everything, but the value of nothing.",
  "Saving must become a priority, not just a thought. Pay yourself first.",
  "Money grows on the tree of persistence."
];

function financeAdvice() {
  let randomQuotesFinance = Math.floor(Math.random() * financeQuotes.length);
  document.getElementById('results').innerHTML = financeQuotes[randomQuotesFinance];
}






