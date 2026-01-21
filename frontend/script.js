const API = "http://localhost:3000";

// ADD NOTE
function addNote() {
  const title = document.getElementById("title").value;
  const content = document.getElementById("content").value;

  fetch(`${API}/notes`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ title, content })
  })
  .then(() => {
    loadNotes();
  });
}
// After adding note successfully
function addNote() {
  const title = document.getElementById("title").value;
  const content = document.getElementById("content").value;

  fetch(`${API}/notes`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ title, content })
  })
  .then(() => {
    document.getElementById("title").value = "";
    document.getElementById("content").value = "";
    loadNotes();

    // Flash background with vibrant colors
    document.body.style.background = "linear-gradient(to right, #92e918, #2575fc)";
    
    setTimeout(() => {
      document.body.style.background = "linear-gradient(to right, #ff9a9e, #fad0c4)"; 
    }, 400); // 400ms flash
  });
}

// LOAD NOTES
function loadNotes() {
  fetch(`${API}/notes`)
    .then(res => res.json())
    .then(data => {
      const notesDiv = document.getElementById("notes");
      notesDiv.innerHTML = "";

      data.forEach(note => {
        notesDiv.innerHTML += `
          <div>
            <h4>${note.title}</h4>
            <p>${note.content}</p>
            <button onclick="deleteNote(${note.id})">Delete</button>
            <hr>
          </div>
        `;
      });
    });
}

// DELETE NOTE
function deleteNote(id) {
  fetch(`${API}/notes/${id}`, {
    method: "DELETE"
  })
  .then(() => {
    loadNotes();
  });
}

// Load notes on page open
loadNotes();
