// Simple, fully front-end implementation of Students tab.
// Works even when opening index.html directly from file (no server needed)
// and uses only older JavaScript features for maximum browser compatibility.

(function () {
  // -------- Storage helpers (localStorage, with fallbacks) --------
  var STORAGE_KEY = 'cb_students_simple';
  var memoryStudents = [];

  function loadStoredStudents() {
    try {
      var raw = window.localStorage ? localStorage.getItem(STORAGE_KEY) : null;
      if (!raw) return [];
      var parsed = JSON.parse(raw);
      return Object.prototype.toString.call(parsed) === '[object Array]' ? parsed : [];
    } catch (e) {
      // If anything fails, fall back to in-memory only
      return memoryStudents;
    }
  }

  function saveStoredStudents(students) {
    memoryStudents = students.slice();
    try {
      if (window.localStorage) {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(students));
      }
    } catch (e) {
      // ignore; data will stay for this tab only
    }
  }

  // -------- Core state --------
  var students = [];

  function nextId() {
    var maxId = 0;
    for (var i = 0; i < students.length; i++) {
      if (students[i].id > maxId) maxId = students[i].id;
    }
    return maxId + 1;
  }

  // -------- DOM helpers --------
  function byId(id) {
    return document.getElementById(id);
  }

  function renderStudents(list) {
    var tbody = document.querySelector('#students-table tbody');
    if (!tbody) return;
    if (!list || !list.length) {
      tbody.innerHTML = '';
      return;
    }
    var html = '';
    for (var i = 0; i < list.length; i++) {
      var s = list[i];
      html += '<tr>' +
        '<td>' + s.id + '</td>' +
        '<td>' + escapeHtml(s.student_number || '') + '</td>' +
        '<td>' + escapeHtml((s.first_name || '') + ' ' + (s.last_name || '')) + '</td>' +
        '<td>' + escapeHtml(s.email || '') + '</td>' +
        '<td>' +
          '<button class="edit" data-id="' + s.id + '">Edit</button> ' +
          '<button class="del" data-id="' + s.id + '">Delete</button>' +
        '</td>' +
      '</tr>';
    }
    tbody.innerHTML = html;

    // wire up buttons
    var edits = tbody.querySelectorAll('button.edit');
    for (var j = 0; j < edits.length; j++) {
      edits[j].onclick = handleEditClick;
    }
    var dels = tbody.querySelectorAll('button.del');
    for (var k = 0; k < dels.length; k++) {
      dels[k].onclick = handleDeleteClick;
    }
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  // -------- Handlers --------

  function handleSaveStudent(event) {
    if (event && event.preventDefault) event.preventDefault();

    var idField = byId('student-id');
    var numField = byId('student-number');
    var firstField = byId('first-name');
    var lastField = byId('last-name');
    var emailField = byId('email');

    if (!numField || !firstField || !lastField) {
      alert('Form elements not found.');
      return false;
    }

    var studentNumber = (numField.value || '').trim();
    var firstName = (firstField.value || '').trim();
    var lastName = (lastField.value || '').trim();
    var email = (emailField && emailField.value ? emailField.value : '').trim();

    if (!studentNumber || !firstName || !lastName) {
      alert('Please fill in Student Number, First Name, and Last Name.');
      return false;
    }

    var existingId = idField && idField.value ? parseInt(idField.value, 10) : null;
    if (existingId) {
      // update
      for (var i = 0; i < students.length; i++) {
        if (students[i].id === existingId) {
          students[i].student_number = studentNumber;
          students[i].first_name = firstName;
          students[i].last_name = lastName;
          students[i].email = email;
          break;
        }
      }
    } else {
      // create
      students.push({
        id: nextId(),
        student_number: studentNumber,
        first_name: firstName,
        last_name: lastName,
        email: email
      });
    }

    saveStoredStudents(students);
    renderStudents(students);
    if (idField) idField.value = '';
    numField.value = '';
    firstField.value = '';
    lastField.value = '';
    if (emailField) emailField.value = '';
    return false;
  }

  function handleResetForm() {
    var form = byId('student-form');
    if (form) form.reset();
    var idField = byId('student-id');
    if (idField) idField.value = '';
  }

  function handleEditClick() {
    var idAttr = this.getAttribute('data-id');
    var id = parseInt(idAttr, 10);
    if (!id) return;
    var s = null;
    for (var i = 0; i < students.length; i++) {
      if (students[i].id === id) {
        s = students[i];
        break;
      }
    }
    if (!s) return;
    var idField = byId('student-id');
    var numField = byId('student-number');
    var firstField = byId('first-name');
    var lastField = byId('last-name');
    var emailField = byId('email');
    if (idField) idField.value = s.id;
    if (numField) numField.value = s.student_number || '';
    if (firstField) firstField.value = s.first_name || '';
    if (lastField) lastField.value = s.last_name || '';
    if (emailField) emailField.value = s.email || '';
    window.scrollTo(0, 0);
  }

  function handleDeleteClick() {
    var idAttr = this.getAttribute('data-id');
    var id = parseInt(idAttr, 10);
    if (!id) return;
    if (!window.confirm('Delete this student?')) return;
    var updated = [];
    for (var i = 0; i < students.length; i++) {
      if (students[i].id !== id) updated.push(students[i]);
    }
    students = updated;
    saveStoredStudents(students);
    renderStudents(students);
  }

  function handleSearchInput() {
    var qField = byId('student-search');
    if (!qField) return;
    var q = (qField.value || '').toLowerCase();
    if (!q) {
      renderStudents(students);
      return;
    }
    var filtered = [];
    for (var i = 0; i < students.length; i++) {
      var s = students[i];
      var haystack = (s.first_name || '') + ' ' +
                     (s.last_name || '') + ' ' +
                     (s.student_number || '') + ' ' +
                     (s.email || '');
      if (haystack.toLowerCase().indexOf(q) !== -1) {
        filtered.push(s);
      }
    }
    renderStudents(filtered);
  }

  // -------- Tabs (just show/hide sections) --------
  function initTabs() {
    var buttons = document.querySelectorAll('.tabs button');
    for (var i = 0; i < buttons.length; i++) {
      buttons[i].onclick = function () {
        var tab = this.getAttribute('data-tab');
        var allBtns = document.querySelectorAll('.tabs button');
        for (var j = 0; j < allBtns.length; j++) {
          allBtns[j].classList.remove('active');
        }
        this.classList.add('active');

        var sections = document.querySelectorAll('.tab-content');
        for (var k = 0; k < sections.length; k++) {
          sections[k].style.display = (sections[k].id === tab) ? '' : 'none';
        }
      };
    }
  }

  // -------- Initialization --------
  function init() {
    initTabs();

    // load from storage
    students = loadStoredStudents();
    renderStudents(students);

    // wire form
    var form = byId('student-form');
    if (form) {
      form.onsubmit = handleSaveStudent;
    }
    var saveBtn = null;
    if (form) {
      // ensure save button doesn't cause full page reload in older browsers
      saveBtn = form.querySelector('button[type="submit"]');
    }
    if (saveBtn) {
      saveBtn.onclick = handleSaveStudent;
    }
    var resetBtn = byId('student-reset');
    if (resetBtn) {
      resetBtn.onclick = handleResetForm;
    }
    var searchInput = byId('student-search');
    if (searchInput) {
      searchInput.oninput = handleSearchInput;
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();


