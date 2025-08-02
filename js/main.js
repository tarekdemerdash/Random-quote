var quotes = [
`"I'm selfish, impatient and a little insecure. I make mistakes, I am out of control and at times hard to handle. But if you can't handle me at my worst, then you sure as hell don't deserve me at my best." – Marilyn Monroe`,
      `"So many books, so little time." – Frank Zappa`,
      `"Be the change that you wish to see in the world." – Mahatma Gandhi`,
      `"You only live once, but if you do it right, once is enough." – Mae West`,
      `"You know you're in love when you can't fall asleep because reality is finally better than your dreams." – Dr. Seuss`,
      `"Be who you are and say what you feel, because those who mind don't matter, and those who matter don't mind." – Bernard M. Baruch`,
      `"Two things are infinite: the universe and human stupidity; and I'm not sure about the universe." – Albert Einstein`,
      `“If you tell the truth, you don't have to remember anything.”
― Mark Twain`,
`“A friend is someone who knows all about you and still loves you.”
― Elbert Hubbard`,
`“Always forgive your enemies; nothing annoys them so much.”
― Oscar Wilde`,
`“Here's to the crazy ones. The misfits. The rebels. The troublemakers. The round pegs in the square holes. The ones who see things differently. They're not fond of rules. And they have no respect for the status quo. You can quote them, disagree with them, glorify or vilify them. About the only thing you can't do is ignore them. Because they change things. They push the human race forward. And while some may see them as the crazy ones, we see genius. Because the people who are crazy enough to think they can change the world, are the ones who do.”
― Steve Jobs`,
`“It is better to be hated for what you are than to be loved for what you are not.”
― Andre Gide, Autumn Leaves`,

  ];


  // function showRandomQuote() {
  //   var index = Math.floor(Math.random() * quotes.length); 
  //   document.getElementById("output").textContent = quotes[index];
  // }


   function showRandomQuote() {
      if (quotes.length === 0) {
        document.getElementById("output").textContent = "This was the last quote.";
        return;
      }

      var randomIndex = Math.floor(Math.random() * quotes.length);
      var quote = quotes[randomIndex];

      document.getElementById("output").textContent = quote;

      quotes.splice(randomIndex, 1);
    }