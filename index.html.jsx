<!DOCTYPE html>
<html lang="vi">
<head>
  <meta charset="UTF-8">
  <title>Thi Trực Tuyến Miễn Phí</title>
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <style>
    body {
      font-family: Arial, sans-serif;
      margin: 0;
      background: #f2f2f2;
    }
    header {
      background: #2563eb;
      color: white;
      padding: 15px;
      text-align: center;
      font-size: 20px;
    }
    .container {
      padding: 15px;
      max-width: 600px;
      margin: auto;
    }
    .card {
      background: white;
      border-radius: 10px;
      padding: 15px;
      margin-bottom: 15px;
      box-shadow: 0 2px 5px rgba(0,0,0,0.1);
    }
    button {
      width: 100%;
      padding: 12px;
      background: #2563eb;
      color: white;
      border: none;
      border-radius: 8px;
      font-size: 16px;
      cursor: pointer;
      margin-top: 10px;
    }
    button:hover {
      background: #1d4ed8;
    }
    .question {
      font-weight: bold;
    }
    .option {
      margin: 8px 0;
    }
  </style>
</head>
<body>

<header>📘 Thi Trực Tuyến Miễn Phí</header>

<div class="container">

  <div class="card" id="quiz">
    <div class="question" id="question"></div>
    <div id="options"></div>
    <button onclick="nextQuestion()">Câu tiếp theo</button>
  </div>

  <div class="card" id="result" style="display:none">
    <h3>Kết quả</h3>
    <p id="score"></p>
    <button onclick="restart()">Làm lại</button>
  </div>

</div>

<script>
  const questions = [
    {
      q: "HTML là viết tắt của gì?",
      options: ["HyperText Markup Language", "HighText Machine Language", "Hyper Tool Multi Language"],
      answer: 0
    },
    {
      q: "CSS dùng để làm gì?",
      options: ["Tạo nội dung", "Tạo kiểu giao diện", "Xử lý dữ liệu"],
      answer: 1
    },
    {
      q: "JavaScript chạy ở đâu?",
      options: ["Trình duyệt", "Máy giặt", "Excel"],
      answer: 0
    }
  ];

  let current = 0;
  let score = 0;

  function loadQuestion() {
    const q = questions[current];
    document.getElementById("question").innerText = `Câu ${current + 1}: ${q.q}`;
    const optionsDiv = document.getElementById("options");
    optionsDiv.innerHTML = "";
    q.options.forEach((opt, i) => {
      optionsDiv.innerHTML += `
        <div class="option">
          <label>
            <input type="radio" name="option" value="${i}"> ${opt}
          </label>
        </div>
      `;
    });
  }

  function nextQuestion() {
    const selected = document.querySelector('input[name="option"]:checked');
    if (!selected) {
      alert("Vui lòng chọn đáp án");
      return;
    }
    if (parseInt(selected.value) === questions[current].answer) {
      score++;
    }
    current++;
    if (current < questions.length) {
      loadQuestion();
    } else {
      document.getElementById("quiz").style.display = "none";
      document.getElementById("result").style.display = "block";
      document.getElementById("score").innerText = `Bạn đúng ${score}/${questions.length} câu`;
    }
  }

  function restart() {
    current = 0;
    score = 0;
    document.getElementById("result").style.display = "none";
    document.getElementById("quiz").style.display = "block";
    loadQuestion();
  }

  loadQuestion();
</script>

</body>
</html>