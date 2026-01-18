# React Quiz App 🎯

A clean, interactive quiz application built with **React + useReducer**
to test and improve your React knowledge. Includes difficulty-based
filtering, timer, scoring system, and a smooth user experience.

---

## 📦 Repository Name

**react-quiz-app**

## 📝 Description

> A modern React quiz application featuring difficulty levels,
> timer-based questions, score tracking, and a clean UI. Built using
> React hooks and state management with `useReducer`.

---

## ✨ Features

- 🧠 React-focused quiz questions\
- 🎚️ Difficulty levels: Easy / Medium / Hard\
- ⏱️ Countdown timer per quiz\
- 📊 Live progress tracking\
- 🏆 High score system\
- 🔄 Restart quiz anytime\
- 🎯 Score based on question points\
- 📱 Responsive UI

---

## 🛠️ Tech Stack

- React (Hooks)
- useReducer for state management
- CSS (custom styling)
- JSON Server (for questions API)

---

## 🚀 Getting Started

### 1. Clone the repo

```bash
git clone https://github.com/your-username/react-quiz-app.git
cd react-quiz-app
```

### 2. Install dependencies

```bash
npm install
```

### 3. Start the JSON server

Make sure you have a `questions.json` file and run:

```bash
npx json-server --watch questions.json --port 9000
```

### 4. Start the React app

```bash
npm run dev
```

Open: http://localhost:5173

---

## 📂 Project Structure

    src/
    ├── components/
    │   ├── StartScreen.jsx
    │   ├── Questions.jsx
    │   ├── Progress.jsx
    │   ├── Timer.jsx
    │   ├── FinishScreen.jsx
    │   └── ...
    ├── App.jsx
    ├── index.css
    └── main.jsx

---

## 🧠 State Management

This project uses `useReducer` to manage complex state such as: - Quiz
status (loading, ready, active, finished) - Current question index -
User answers - Points and highscore - Timer - Difficulty filtering

---

## 📸 Screenshots

> Add your app screenshots here for better presentation

---

## 🛣️ Roadmap / Future Improvements

- User authentication\
- Save high scores to backend\
- Question categories\
- Admin panel to add questions\
- Animations with Framer Motion\
- Dark/Light theme toggle

---

## 🤝 Contributing

Contributions are welcome!

1.  Fork the project\
2.  Create your feature branch
    (`git checkout -b feature/amazing-feature`)\
3.  Commit changes (`git commit -m 'Add amazing feature'`)\
4.  Push to branch (`git push origin feature/amazing-feature`)\
5.  Open a Pull Request

---

## 📄 License

This project is open-source and available under the MIT License.

---

## 👨‍💻 Author

Built with ❤️ by Pramod

> If you like this project, consider giving it a ⭐ on GitHub!
