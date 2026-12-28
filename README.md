# QuizMaster

A trivia quiz game by Mariam Ashraf. Pick a category and difficulty, choose how many rounds to play, and answer multiple-choice questions against a 15-second timer — questions are fetched live from the Open Trivia Database API.

**Live Demo:** https://mariamashraf-fs.github.io/QuizMaster/

## Demo

https://github.com/user-attachments/assets/6ccf38f7-c8f7-46b7-a7f0-29ec6d540adb

## Features

- **Player Setup:** Enter your name, pick from 14 categories (General Knowledge, Computers, Sports, History, Science & Nature, Film, Music, and more, or Random), and choose Easy, Medium, or Hard difficulty
- **Custom Rounds:** Play anywhere from 1 to 50 questions
- **Live Questions:** Multiple-choice questions fetched from the [Open Trivia Database](https://opentdb.com/) API
- **15-Second Timer:** Countdown per question with a warning state and tick sounds in the final seconds; time-out reveals the correct answer
- **Instant Feedback:** Correct/wrong highlighting with sound effects, progress bar, and a running score panel
- **Results & Leaderboard:** Final score, accuracy percentage, "New High Score" badge, and a top-10 leaderboard saved in `localStorage`
- **Play Again:** Restart instantly from the results screen
- **Responsive Design:** Custom dropdowns and a layout that adapts to mobile screens

## Tech Stack

- **Frontend:** HTML5, CSS3, JavaScript (ES6 modules)
- **Icons:** Font Awesome 6
- **API:** Open Trivia Database (opentdb.com)
- **Storage:** localStorage for the leaderboard

## Run Locally

```bash
git clone https://github.com/mariamashraf-fs/QuizMaster.git
cd QuizMaster
```

Then serve the folder with any static server (ES modules need http, not `file://`):

```bash
npx serve .
```

## Author

**Mariam Ashraf** ([GitHub](https://github.com/mariamashraf-fs))
