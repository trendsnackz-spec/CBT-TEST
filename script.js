const app = document.getElementById("app");

/* ----------------- STORAGE ----------------- */
let candidates = JSON.parse(localStorage.getItem("candidates")) || [];
let exams = JSON.parse(localStorage.getItem("exams")) || [];
let questions = JSON.parse(localStorage.getItem("questions")) || [];
let results = JSON.parse(localStorage.getItem("results")) || [];

let currentCandidate, selectedExam, examQuestions;
let score=0, index=0, time=0, timer;

/* ----------------- HOME ----------------- */
function home() {
  app.innerHTML = `
    <div class="container">
      <h2>THE GREAT INSPIRATION CBT</h2>
      <button onclick="candidateLogin()">Candidate Login</button>
      <button class="menu" onclick="adminLogin()">Admin Login</button>
    </div>
  `;
}

/* ----------------- ADMIN LOGIN ----------------- */
function adminLogin() {
  app.innerHTML = `
    <div class="container">
      <h2>Admin Login</h2>
      <input id="u" placeholder="Username">
      <input id="p" type="password" placeholder="Password">
      <button onclick="checkAdmin()">Login</button>
      <button class="menu" onclick="home()">Back</button>
    </div>
  `;
}
function checkAdmin() {
  if(u.value==="THE GREAT INSPIRATION" && p.value==="222011") adminDashboard();
  else alert("Wrong Admin Login");
}

/* ----------------- ADMIN DASHBOARD ----------------- */
function adminDashboard() {
  app.innerHTML = `
    <div class="container">
      <h2>Admin Dashboard</h2>
      <button onclick="createExam()">Create Exam</button>
      <button onclick="addQuestion()">Add Question</button>
      <button onclick="viewQuestions()">View Questions</button>
      <button onclick="addCandidate()">Add Candidate</button>
      <button onclick="viewCandidates()">View Candidates</button>
      <button onclick="viewResults()">View Results</button>
      <button onclick="manageExams()">Manage Exams</button>
      <button class="menu" onclick="home()">Logout</button>
    </div>
  `;
}

/* ----------------- EXAM MANAGEMENT ----------------- */
function createExam() {
  app.innerHTML = `
    <div class="container">
      <h3>Create Exam</h3>
      <input id="ename" placeholder="Exam Name">
      <input id="esub" placeholder="Subject">
      <input id="etime" type="number" placeholder="Time (minutes)">
      <input id="epass" type="number" placeholder="Pass Mark (%)">
      <input id="egroup" placeholder="Candidate Group (comma separated)">
      <button onclick="saveExam()">Save Exam</button>
      <button class="menu" onclick="adminDashboard()">Back</button>
    </div>
  `;
}
function saveExam(){
  exams.push({
    id: Date.now(),
    name: ename.value,
    subject: esub.value,
    time: Number(etime.value),
    pass: Number(epass.value),
    status:"active",
    groups: egroups=egroup.value.split(",").map(g=>g.trim())
  });
  localStorage.setItem("exams",JSON.stringify(exams));
  alert("Exam Created");
}

/* ----------------- MANAGE EXAMS ----------------- */
function manageExams(){
  if(!exams.length){alert("No exams"); return;}
  app.innerHTML = `
    <div class="container">
      <h3>Manage Exams</h3>
      ${exams.map((e,i)=>`
        <div class="box">
          ${e.name} - ${e.subject} - ${e.status}<br>
          Groups: ${e.groups.join(", ")}<br>
          <button onclick="stopExam(${i})">Stop Exam</button>
          <button onclick="deleteExam(${i})">Delete</button>
        </div>
      `).join("")}
      <button class="menu" onclick="adminDashboard()">Back</button>
    </div>
  `;
}
function stopExam(i){ exams[i].status="stopped"; localStorage.setItem("exams",JSON.stringify(exams)); manageExams();}
function deleteExam(i){ exams.splice(i,1); localStorage.setItem("exams",JSON.stringify(exams)); manageExams();}

/* ----------------- QUESTIONS ----------------- */
function addQuestion(){
  if(!exams.length){alert("Create exam first"); return;}
  app.innerHTML = `
    <div class="container">
      <h3>Add Question</h3>
      <select id="examId">${exams.map(e=>`<option value="${e.id}">${e.name}</option>`).join("")}</select>
      <textarea id="qtext" placeholder="Question Text (or leave blank for image)"></textarea>
      <input id="qimg" placeholder="Image URL (optional)">
      <input id="a" placeholder="Option A">
      <input id="b" placeholder="Option B">
      <input id="c" placeholder="Option C">
      <input id="d" placeholder="Option D">
      <select id="ans">
        <option value="0">Correct A</option>
        <option value="1">Correct B</option>
        <option value="2">Correct C</option>
        <option value="3">Correct D</option>
      </select>
      <button onclick="saveQuestion()">Save Question</button>
      <button class="menu" onclick="adminDashboard()">Back</button>
    </div>
  `;
}
function saveQuestion(){
  questions.push({
    id:Date.now(),
    examId:examId.value,
    type:qimg.value?"image":"text",
    content:qimg.value||qtext.value,
    options:[a.value,b.value,c.value,d.value],
    answer:ans.value
  });
  localStorage.setItem("questions",JSON.stringify(questions));
  alert("Question Added");
}

/* ----------------- VIEW QUESTIONS ----------------- */
function viewQuestions(){
  if(!questions.length){alert("No questions"); return;}
  app.innerHTML = `
    <div class="container">
      <h3>All Questions</h3>
      ${questions.map((q,i)=>{
        let exName=exams.find(e=>e.id==q.examId)?.name||"Unknown";
        return `<div class="box">
          <b>Exam:</b> ${exName}<br>
          ${q.type==="text"?q.content:`<img src="${q.content}" class="question-img">`}<br>
          A:${q.options[0]} B:${q.options[1]} C:${q.options[2]} D:${q.options[3]}<br>
          Correct: ${["A","B","C","D"][q.answer]}<br>
          <button class="danger" onclick="deleteQuestion(${i})">Delete</button>
        </div>`;
      }).join("")}
      <button class="menu" onclick="adminDashboard()">Back</button>
    </div>
  `;
}
function deleteQuestion(i){ questions.splice(i,1); localStorage.setItem("questions",JSON.stringify(questions)); viewQuestions();}

/* ----------------- CANDIDATES ----------------- */
function addCandidate(){
  app.innerHTML = `
    <div class="container">
      <h3>Add Candidate</h3>
      <input id="cname" placeholder="Full Name">
      <input id="cemail" placeholder="Email">
      <input id="cgroup" placeholder="Group">
      <input id="cpass" placeholder="Password">
      <button onclick="saveCandidate()">Save</button>
      <button class="menu" onclick="adminDashboard()">Back</button>
    </div>
  `;
}
function saveCandidate(){
  candidates.push({
    name:cname.value,
    email:cemail.value,
    group:cgroup.value,
    pass:cpass.value
  });
  localStorage.setItem("candidates",JSON.stringify(candidates));
  alert("Candidate Added");
}
function viewCandidates(){
  app.innerHTML = `
    <div class="container">
      <h3>Candidates</h3>
      ${candidates.map((c,i)=>`
        <div class="box">
          ${c.name} (${c.group}) - ${c.email}
          <button class="danger" onclick="deleteCandidate(${i})">Delete</button>
        </div>
      `).join("")}<button class="menu" onclick="adminDashboard()">Back</button>
    </div>`;
}
function deleteCandidate(i){ candidates.splice(i,1); localStorage.setItem("candidates",JSON.stringify(candidates)); viewCandidates();}

/* ----------------- RESULTS ----------------- */
function viewResults(){
  app.innerHTML = `
    <div class="container">
      <h3>Results</h3>
      ${results.map(r=>`
        <div class="box">
          ${r.name} (${r.group})<br>
          ${r.exam}<br>
          Score: ${r.score} / ${r.total} <br>
          ${r.percent}% — <b>${r.status}</b>
        </div>
      `).join("")}<button class="menu" onclick="adminDashboard()">Back</button>
    </div>`;
}

/* ----------------- CANDIDATE LOGIN ----------------- */
function candidateLogin(){
  let availableExams=exams.filter(e=>e.status==="active");
  if(!availableExams.length){ alert("No active exams"); return;}
  app.innerHTML=`
    <div class="container">
      <h2>Candidate Login</h2>
      <input id="email" placeholder="Email">
      <input id="pass" type="password" placeholder="Password">
      <select id="examSelect">
        ${availableExams.map(e=>`<option value="${e.id}">${e.name}</option>`).join("")}
      </select>
      <button onclick="checkCandidate()">Login</button>
      <button class="menu" onclick="home()">Back</button>
    </div>
  `;
}

/* ----------------- CANDIDATE CBT ----------------- */
function hasTakenExam(email, examId){ return results.some(r=>r.email===email && r.examId===examId); }
function checkCandidate(){
  currentCandidate=candidates.find(c=>c.email===email.value && c.pass===pass.value);
  if(!currentCandidate){ alert("Invalid login"); return; }
  selectedExam=exams.find(e=>e.id==examSelect.value);
  if(!selectedExam.groups.includes(currentCandidate.group)){ alert("You are not assigned to this exam"); return; }
  if(hasTakenExam(currentCandidate.email,selectedExam.id)){ alert("You already took this exam"); return; }

  examQuestions=questions.filter(q=>q.examId==selectedExam.id).sort(()=>Math.random()-0.5);
  if(!examQuestions.length){ alert("No questions in this exam"); return; }
  score=0; index=0; time=selectedExam.time*60;
  startTimer(); loadQuestion();
}
function startTimer(){ timer=setInterval(()=>{time--; document.getElementById("timer").innerText=`Time: ${time}s`; if(time<=0) finishExam(); },1000); }
function loadQuestion(){
  let q=examQuestions[index];
  app.innerHTML=`<div class="container">
    <div class="timer" id="timer">Time: ${time}s</div>
    ${q.type==="text"?`<p>${q.content}</p>`:`<img src="${q.content}" class="question-img">`}
    ${q.options.map((o,i)=>`<div class="option" onclick="answer(${i})">${o}</div>`).join("")}
  </div>`;
}
function answer(i){ if(i==examQuestions[index].answer) score++; index++; if(index<examQuestions.length) loadQuestion(); else finishExam(); }
function finishExam(){
  clearInterval(timer);
  let percent=Math.round(score/examQuestions.length*100);
  let status=percent>=selectedExam.pass?"PASS":"FAIL";
  results.push({
    name: currentCandidate.name,
    email: currentCandidate.email,
    group: currentCandidate.group,
    exam:selectedExam.name,
    examId:selectedExam.id,
    score,
    total:examQuestions.length,
    percent,
    status
  });
  localStorage.setItem("results",JSON.stringify(results));
  app.innerHTML=`<div class="container">
    <h2>Exam Completed</h2>
    <div class="box">
      ${selectedExam.name}<br>Score: ${score}/${examQuestions.length}<br>
      ${percent}% — <b>${status}</b>
    </div>
    <button onclick="home()">Finish</button>
  </div>`;
}

/* ----------------- START ----------------- */
home();