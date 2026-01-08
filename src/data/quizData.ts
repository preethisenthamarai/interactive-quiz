export interface Question {
  id: number;
  question: string;
  options: string[];
  correctAnswer: number;
}

export interface Category {
  id: string;
  title: string;
  description: string;
  icon: string;
  difficulty: 'Easy' | 'Medium' | 'Hard';
  gradient: string;
  questions: Question[];
}

export const categories: Category[] = [
  {
    id: 'movies-tv',
    title: 'Movies & TV',
    description: 'Test your knowledge of cinema and television!',
    icon: '🎬',
    difficulty: 'Medium',
    gradient: 'from-teal-400 to-emerald-500',
    questions: [
      { id: 1, question: 'Which movie features the famous line "Here\'s looking at you, kid"?', options: ['The Godfather', 'Casablanca', 'Gone with the Wind', 'Citizen Kane'], correctAnswer: 1 },
      { id: 2, question: 'What is the name of the fictional country in "Black Panther"?', options: ['Zamunda', 'Wakanda', 'Genovia', 'Narnia'], correctAnswer: 1 },
      { id: 3, question: 'Which TV show features a chemistry teacher turned drug lord?', options: ['The Wire', 'Breaking Bad', 'Narcos', 'Ozark'], correctAnswer: 1 },
      { id: 4, question: 'Who directed "Inception"?', options: ['Steven Spielberg', 'Christopher Nolan', 'James Cameron', 'Ridley Scott'], correctAnswer: 1 },
      { id: 5, question: 'What year was the first "Toy Story" movie released?', options: ['1993', '1995', '1997', '1999'], correctAnswer: 1 },
      { id: 6, question: 'Which actor played Iron Man in the MCU?', options: ['Chris Evans', 'Chris Hemsworth', 'Robert Downey Jr.', 'Mark Ruffalo'], correctAnswer: 2 },
      { id: 7, question: 'What is the highest-grossing film of all time?', options: ['Avengers: Endgame', 'Avatar', 'Titanic', 'Star Wars: The Force Awakens'], correctAnswer: 1 },
      { id: 8, question: 'Which TV series is set in the fictional town of Hawkins, Indiana?', options: ['The X-Files', 'Stranger Things', 'Twin Peaks', 'Dark'], correctAnswer: 1 },
      { id: 9, question: 'Who played the Joker in "The Dark Knight"?', options: ['Jack Nicholson', 'Jared Leto', 'Heath Ledger', 'Joaquin Phoenix'], correctAnswer: 2 },
      { id: 10, question: 'What is the name of the coffee shop in "Friends"?', options: ['Central Perk', 'The Coffee Bean', 'Java Junction', 'Brew House'], correctAnswer: 0 },
    ],
  },
  {
    id: 'music',
    title: 'Music Mania',
    description: 'How well do you know your tunes?',
    icon: '🎵',
    difficulty: 'Easy',
    gradient: 'from-blue-400 to-cyan-500',
    questions: [
      { id: 1, question: 'Which band sang "Bohemian Rhapsody"?', options: ['The Beatles', 'Led Zeppelin', 'Queen', 'Pink Floyd'], correctAnswer: 2 },
      { id: 2, question: 'What instrument does a drummer play?', options: ['Guitar', 'Piano', 'Drums', 'Violin'], correctAnswer: 2 },
      { id: 3, question: 'Who is known as the "King of Pop"?', options: ['Elvis Presley', 'Michael Jackson', 'Prince', 'Freddie Mercury'], correctAnswer: 1 },
      { id: 4, question: 'Which artist released the album "1989"?', options: ['Adele', 'Taylor Swift', 'Beyoncé', 'Katy Perry'], correctAnswer: 1 },
      { id: 5, question: 'What genre is BTS known for?', options: ['Rock', 'Jazz', 'K-Pop', 'Country'], correctAnswer: 2 },
      { id: 6, question: 'Which song starts with "Is this the real life?"', options: ['Stairway to Heaven', 'Hotel California', 'Bohemian Rhapsody', 'Sweet Child O Mine'], correctAnswer: 2 },
      { id: 7, question: 'How many strings does a standard guitar have?', options: ['4', '5', '6', '8'], correctAnswer: 2 },
      { id: 8, question: 'Which streaming platform is known for music?', options: ['Netflix', 'Spotify', 'Disney+', 'Hulu'], correctAnswer: 1 },
      { id: 9, question: 'Who sang "Shape of You"?', options: ['Justin Bieber', 'Ed Sheeran', 'Bruno Mars', 'The Weeknd'], correctAnswer: 1 },
      { id: 10, question: 'What music award is shaped like a gramophone?', options: ['Emmy', 'Oscar', 'Grammy', 'Tony'], correctAnswer: 2 },
    ],
  },
  {
    id: 'brain-teasers',
    title: 'Brain Teasers',
    description: 'Challenge your logical thinking!',
    icon: '🧠',
    difficulty: 'Hard',
    gradient: 'from-purple-500 to-violet-600',
    questions: [
      { id: 1, question: 'If you have 3 apples and take away 2, how many do you have?', options: ['1', '2', '3', '0'], correctAnswer: 1 },
      { id: 2, question: 'What has keys but no locks?', options: ['A house', 'A piano', 'A car', 'A safe'], correctAnswer: 1 },
      { id: 3, question: 'What comes next: 2, 6, 12, 20, ...?', options: ['28', '30', '32', '24'], correctAnswer: 1 },
      { id: 4, question: 'A farmer has 17 sheep. All but 9 run away. How many are left?', options: ['8', '9', '17', '0'], correctAnswer: 1 },
      { id: 5, question: 'What can travel around the world while staying in a corner?', options: ['A plane', 'A stamp', 'A bird', 'The sun'], correctAnswer: 1 },
      { id: 6, question: 'If there are 3 apples and you take 2, how many apples do YOU have?', options: ['1', '2', '3', '5'], correctAnswer: 1 },
      { id: 7, question: 'What has a head and a tail but no body?', options: ['A snake', 'A coin', 'A worm', 'A fish'], correctAnswer: 1 },
      { id: 8, question: 'What gets wetter the more it dries?', options: ['Sand', 'A towel', 'A sponge', 'Paper'], correctAnswer: 1 },
      { id: 9, question: 'I speak without a mouth and hear without ears. What am I?', options: ['A ghost', 'An echo', 'The wind', 'A shadow'], correctAnswer: 1 },
      { id: 10, question: 'What has many teeth but cannot bite?', options: ['A shark', 'A comb', 'A crocodile', 'A zipper'], correctAnswer: 1 },
    ],
  },
  {
    id: 'meme-culture',
    title: 'Meme & Internet Culture',
    description: 'How dank is your meme knowledge?',
    icon: '😂',
    difficulty: 'Easy',
    gradient: 'from-pink-400 to-orange-400',
    questions: [
      { id: 1, question: 'What does "LOL" stand for?', options: ['Lots of Love', 'Laugh Out Loud', 'Living Our Lives', 'Looking Out Loud'], correctAnswer: 1 },
      { id: 2, question: 'Which platform is known for short video memes?', options: ['LinkedIn', 'TikTok', 'Pinterest', 'Quora'], correctAnswer: 1 },
      { id: 3, question: 'What color is the "This is Fine" dog surrounded by?', options: ['Blue', 'Green', 'Fire/Orange', 'Purple'], correctAnswer: 2 },
      { id: 4, question: 'Which animal is associated with "Doge" memes?', options: ['Cat', 'Shiba Inu', 'Hamster', 'Parrot'], correctAnswer: 1 },
      { id: 5, question: 'What does "YOLO" mean?', options: ['You Only Love Once', 'You Only Live Once', 'Your Only Life Option', 'Yes Or Lose Out'], correctAnswer: 1 },
      { id: 6, question: 'Which video game character says "It\'s-a me!"?', options: ['Sonic', 'Mario', 'Link', 'Pikachu'], correctAnswer: 1 },
      { id: 7, question: 'What is a "rickroll"?', options: ['A type of sushi', 'A dance move', 'A bait-and-switch music prank', 'A skateboard trick'], correctAnswer: 2 },
      { id: 8, question: 'Which meme features a woman yelling at a cat?', options: ['Grumpy Cat', 'Woman Yelling at Cat', 'Keyboard Cat', 'Nyan Cat'], correctAnswer: 1 },
      { id: 9, question: 'What platform did "Vine" become before shutting down?', options: ['TikTok', 'Instagram Reels', 'It just shut down', 'YouTube Shorts'], correctAnswer: 2 },
      { id: 10, question: 'What does "based" mean in internet slang?', options: ['Basic', 'Agreeable/authentic', 'Boring', 'Wrong'], correctAnswer: 1 },
    ],
  },
  {
    id: 'fun-facts',
    title: 'Fun Facts & Trivia',
    description: 'Discover amazing facts about our world!',
    icon: '🌍',
    difficulty: 'Medium',
    gradient: 'from-emerald-400 to-green-500',
    questions: [
      { id: 1, question: 'Which planet is known as the Red Planet?', options: ['Venus', 'Mars', 'Jupiter', 'Saturn'], correctAnswer: 1 },
      { id: 2, question: 'How many bones are in the adult human body?', options: ['186', '206', '226', '256'], correctAnswer: 1 },
      { id: 3, question: 'What is the largest ocean on Earth?', options: ['Atlantic', 'Indian', 'Pacific', 'Arctic'], correctAnswer: 2 },
      { id: 4, question: 'Which animal can sleep for 3 years?', options: ['Sloth', 'Koala', 'Snail', 'Cat'], correctAnswer: 2 },
      { id: 5, question: 'What is the hardest natural substance on Earth?', options: ['Gold', 'Iron', 'Diamond', 'Platinum'], correctAnswer: 2 },
      { id: 6, question: 'How many hearts does an octopus have?', options: ['1', '2', '3', '4'], correctAnswer: 2 },
      { id: 7, question: 'What is the smallest country in the world?', options: ['Monaco', 'Vatican City', 'San Marino', 'Liechtenstein'], correctAnswer: 1 },
      { id: 8, question: 'Which bird can fly backwards?', options: ['Eagle', 'Hummingbird', 'Sparrow', 'Penguin'], correctAnswer: 1 },
      { id: 9, question: 'What percentage of the Earth is covered by water?', options: ['51%', '61%', '71%', '81%'], correctAnswer: 2 },
      { id: 10, question: 'How long is the Great Wall of China?', options: ['5,000 km', '13,000 km', '21,000 km', '30,000 km'], correctAnswer: 2 },
    ],
  },
  {
    id: 'tech-coding',
    title: 'Tech & Coding',
    description: 'Beginner-friendly tech questions!',
    icon: '💻',
    difficulty: 'Easy',
    gradient: 'from-indigo-400 to-violet-500',
    questions: [
      { id: 1, question: 'What does HTML stand for?', options: ['Hyper Text Markup Language', 'High Tech Modern Language', 'Home Tool Markup Language', 'Hyperlink Text Management Language'], correctAnswer: 0 },
      { id: 2, question: 'Which company created the iPhone?', options: ['Samsung', 'Google', 'Apple', 'Microsoft'], correctAnswer: 2 },
      { id: 3, question: 'What does CPU stand for?', options: ['Central Processing Unit', 'Computer Personal Unit', 'Central Program Utility', 'Core Processing Unit'], correctAnswer: 0 },
      { id: 4, question: 'Which language is primarily used for web styling?', options: ['JavaScript', 'Python', 'CSS', 'Java'], correctAnswer: 2 },
      { id: 5, question: 'What is the most popular programming language in 2024?', options: ['Java', 'Python', 'C++', 'Ruby'], correctAnswer: 1 },
      { id: 6, question: 'What does "www" stand for?', options: ['World Wide Web', 'World Web Window', 'Wide World Web', 'Web World Wide'], correctAnswer: 0 },
      { id: 7, question: 'Which key combination is copy?', options: ['Ctrl+V', 'Ctrl+X', 'Ctrl+C', 'Ctrl+Z'], correctAnswer: 2 },
      { id: 8, question: 'What is GitHub used for?', options: ['Social media', 'Code storage and collaboration', 'Email', 'Gaming'], correctAnswer: 1 },
      { id: 9, question: 'What does AI stand for?', options: ['Automated Intelligence', 'Artificial Intelligence', 'Advanced Integration', 'Auto Information'], correctAnswer: 1 },
      { id: 10, question: 'Which symbol is used for comments in JavaScript?', options: ['#', '//', '<!-- -->', '**'], correctAnswer: 1 },
    ],
  },
];
