(function () {
  'use strict';

  // [category, description, windows keys, mac keys (null = not available on Mac)]
  var DATA = [
    ['General', 'Copy', 'Ctrl + C', 'Cmd + C'],
    ['General', 'Cut', 'Ctrl + X', 'Cmd + X'],
    ['General', 'Paste', 'Ctrl + V', 'Cmd + V'],
    ['General', 'Paste without formatting', 'Ctrl + Shift + V', 'Cmd + Shift + Option + V'],
    ['General', 'Undo', 'Ctrl + Z', 'Cmd + Z'],
    ['General', 'Redo', 'Ctrl + Y', 'Cmd + Shift + Z'],
    ['General', 'Select all', 'Ctrl + A', 'Cmd + A'],
    ['General', 'Find', 'Ctrl + F', 'Cmd + F'],
    ['General', 'Save', 'Ctrl + S', 'Cmd + S'],
    ['General', 'Print', 'Ctrl + P', 'Cmd + P'],
    ['General', 'Open file', 'Ctrl + O', 'Cmd + O'],
    ['General', 'New document or window', 'Ctrl + N', 'Cmd + N'],

    ['Browser', 'New tab', 'Ctrl + T', 'Cmd + T'],
    ['Browser', 'Close tab', 'Ctrl + W', 'Cmd + W'],
    ['Browser', 'Reopen closed tab', 'Ctrl + Shift + T', 'Cmd + Shift + T'],
    ['Browser', 'Next tab', 'Ctrl + Tab', 'Control + Tab'],
    ['Browser', 'Previous tab', 'Ctrl + Shift + Tab', 'Control + Shift + Tab'],
    ['Browser', 'Jump to tab 1 to 8', 'Ctrl + 1 to 8', 'Cmd + 1 to 8'],
    ['Browser', 'Incognito window', 'Ctrl + Shift + N', 'Cmd + Shift + N'],
    ['Browser', 'Focus address bar', 'Ctrl + L', 'Cmd + L'],
    ['Browser', 'Refresh page', 'Ctrl + R', 'Cmd + R'],
    ['Browser', 'Hard refresh', 'Ctrl + Shift + R', 'Cmd + Shift + R'],
    ['Browser', 'Bookmark this page', 'Ctrl + D', 'Cmd + D'],
    ['Browser', 'Open history', 'Ctrl + H', 'Cmd + Y'],
    ['Browser', 'Open downloads', 'Ctrl + J', 'Cmd + Shift + J'],
    ['Browser', 'Zoom in', 'Ctrl + Plus', 'Cmd + Plus'],
    ['Browser', 'Zoom out', 'Ctrl + Minus', 'Cmd + Minus'],
    ['Browser', 'Reset zoom', 'Ctrl + 0', 'Cmd + 0'],
    ['Browser', 'Developer tools', 'F12', 'Cmd + Option + I'],

    ['Text editing', 'Bold', 'Ctrl + B', 'Cmd + B'],
    ['Text editing', 'Italic', 'Ctrl + I', 'Cmd + I'],
    ['Text editing', 'Underline', 'Ctrl + U', 'Cmd + U'],
    ['Text editing', 'Insert link', 'Ctrl + K', 'Cmd + K'],
    ['Text editing', 'Move one word left or right', 'Ctrl + Left / Right', 'Option + Left / Right'],
    ['Text editing', 'Select one word at a time', 'Ctrl + Shift + Left / Right', 'Option + Shift + Left / Right'],
    ['Text editing', 'Go to start of line', 'Home', 'Cmd + Left'],
    ['Text editing', 'Go to end of line', 'End', 'Cmd + Right'],
    ['Text editing', 'Go to start of document', 'Ctrl + Home', 'Cmd + Up'],
    ['Text editing', 'Go to end of document', 'Ctrl + End', 'Cmd + Down'],
    ['Text editing', 'Delete previous word', 'Ctrl + Backspace', 'Option + Delete'],

    ['System', 'Switch between apps', 'Alt + Tab', 'Cmd + Tab'],
    ['System', 'Close the current app', 'Alt + F4', 'Cmd + Q'],
    ['System', 'Lock screen', 'Win + L', 'Control + Cmd + Q'],
    ['System', 'Show desktop', 'Win + D', 'F11'],
    ['System', 'Screenshot of selected area', 'Win + Shift + S', 'Cmd + Shift + 4'],
    ['System', 'Screenshot of full screen', 'PrtScn', 'Cmd + Shift + 3'],
    ['System', 'Open system search', 'Win + S', 'Cmd + Space'],
    ['System', 'Emoji picker', 'Win + .', 'Control + Cmd + Space'],
    ['System', 'Task Manager or Force Quit', 'Ctrl + Shift + Esc', 'Cmd + Option + Esc'],
    ['System', 'Open File Explorer', 'Win + E', null],
    ['System', 'Clipboard history', 'Win + V', null],
    ['System', 'Open Settings', 'Win + I', null],
    ['System', 'Snap window left or right', 'Win + Left / Right', null],
    ['System', 'Minimize window', 'Win + Down', 'Cmd + M'],

    ['Excel', 'Edit the active cell', 'F2', 'Control + U'],
    ['Excel', 'AutoSum', 'Alt + =', 'Cmd + Shift + T'],
    ['Excel', 'Format cells', 'Ctrl + 1', 'Cmd + 1'],
    ['Excel', 'Fill down', 'Ctrl + D', 'Cmd + D'],
    ['Excel', 'Fill right', 'Ctrl + R', 'Cmd + R'],
    ['Excel', 'Select entire row', 'Shift + Space', 'Shift + Space'],
    ['Excel', 'Select entire column', 'Ctrl + Space', 'Control + Space'],
    ['Excel', 'Toggle absolute reference', 'F4', 'Cmd + T'],
    ['Excel', 'New line inside a cell', 'Alt + Enter', 'Control + Option + Return'],
    ['Excel', 'Insert current date', 'Ctrl + ;', 'Control + ;'],
    ['Excel', 'Insert current time', 'Ctrl + Shift + ;', 'Cmd + ;'],
    ['Excel', 'Toggle filter', 'Ctrl + Shift + L', 'Cmd + Shift + F'],
    ['Excel', 'Go to a cell or range', 'Ctrl + G', 'Control + G']
  ];

  var CATS = ['All', 'General', 'Browser', 'Text editing', 'System', 'Excel'];
  var state = { os: 'win', cat: 'All', q: '' };

  var listEl = document.getElementById('list');
  var catsEl = document.getElementById('cats');
  var searchEl = document.getElementById('search');
  var osBtns = document.querySelectorAll('.os-btn');

  function detectOS() {
    var p = (navigator.userAgentData && navigator.userAgentData.platform) || navigator.platform || '';
    return /mac/i.test(p) ? 'mac' : 'win';
  }

  function saveState() {
    try { localStorage.setItem('keyswift_os', state.os); } catch (e) {}
  }

  function loadState() {
    var saved = null;
    try { saved = localStorage.getItem('keyswift_os'); } catch (e) {}
    state.os = (saved === 'win' || saved === 'mac') ? saved : detectOS();
  }

  function renderOS() {
    osBtns.forEach(function (b) {
      var on = b.getAttribute('data-os') === state.os;
      b.classList.toggle('on', on);
      b.setAttribute('aria-selected', on ? 'true' : 'false');
    });
  }

  function renderCats() {
    catsEl.textContent = '';
    CATS.forEach(function (c) {
      var b = document.createElement('button');
      b.className = 'cat' + (c === state.cat ? ' on' : '');
      b.type = 'button';
      b.textContent = c;
      b.addEventListener('click', function () {
        state.cat = c;
        renderCats();
        renderList();
      });
      catsEl.appendChild(b);
    });
  }

  function keyCaps(combo) {
    var wrap = document.createElement('div');
    wrap.className = 'keys';
    combo.split(' + ').forEach(function (part) {
      var k = document.createElement('kbd');
      k.textContent = part;
      wrap.appendChild(k);
    });
    return wrap;
  }

  function renderList() {
    var q = state.q.trim().toLowerCase();
    var rows = DATA.filter(function (r) {
      var combo = state.os === 'win' ? r[2] : r[3];
      if (!combo) return false;
      if (q) {
        return r[1].toLowerCase().indexOf(q) !== -1 ||
               combo.toLowerCase().indexOf(q) !== -1 ||
               r[0].toLowerCase().indexOf(q) !== -1;
      }
      return state.cat === 'All' || r[0] === state.cat;
    });

    listEl.textContent = '';
    if (!rows.length) {
      var e = document.createElement('div');
      e.className = 'empty';
      e.textContent = 'No shortcut found. Try another word, like copy, tab or save.';
      listEl.appendChild(e);
      return;
    }
    rows.forEach(function (r) {
      var row = document.createElement('div');
      row.className = 'row';
      var d = document.createElement('div');
      d.className = 'desc';
      d.textContent = r[1];
      row.appendChild(d);
      row.appendChild(keyCaps(state.os === 'win' ? r[2] : r[3]));
      listEl.appendChild(row);
    });
  }

  osBtns.forEach(function (b) {
    b.addEventListener('click', function () {
      state.os = b.getAttribute('data-os');
      saveState();
      renderOS();
      renderList();
    });
  });

  searchEl.addEventListener('input', function () {
    state.q = searchEl.value;
    renderList();
  });

  loadState();
  renderOS();
  renderCats();
  renderList();
  searchEl.focus();
})();
