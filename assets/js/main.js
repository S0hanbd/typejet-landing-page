(() => {
  'use strict';

  const popup = document.getElementById('demoPopup');
  if (!popup) return;

  const el = (id) => document.getElementById(id);
  const ui = {
    mode: el('demoMode'),
    modeIcon: el('demoModeIcon'),
    modeText: el('demoModeText'),
    title: el('demoTitle'),
    clockRow: el('demoClockRow'),
    clock: el('demoClock'),
    wave: el('demoWave'),
    processing: el('demoProcessing'),
    transcriptArea: el('demoTranscriptArea'),
    transcript: el('demoTranscript'),
    meta: el('demoMeta'),
    delivery: el('demoDelivery'),
    hint: el('demoHint'),
    shortcut: el('demoShortcut'),
    status: el('demoStatus'),
  };

  const fullTranscript = ui.transcript.textContent.trim();
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
  const limit = 30;
  const clipLength = 16;

  let state = 'done';
  let seconds = 0;
  let timer = null;
  let typeTimer = null;
  let transcribeTimer = null;
  let paused = false;

  const feedback = document.createElement('div');
  feedback.className = 'sr-only';
  feedback.setAttribute('role', 'status');
  feedback.setAttribute('aria-live', 'polite');
  document.body.appendChild(feedback);

  const announce = (message) => { ui.status.textContent = message; };

  function copyText(text, message) {
    const done = (copied) => { feedback.textContent = copied ? message : 'Copy failed. Select the text manually.'; };
    function fallback() {
      const helper = document.createElement('textarea');
      helper.value = text;
      helper.setAttribute('readonly', '');
      helper.style.position = 'fixed';
      helper.style.opacity = '0';
      document.body.appendChild(helper);
      helper.select();
      let copied = false;
      try { copied = document.execCommand('copy'); } catch { copied = false; }
      helper.remove();
      done(copied);
    }
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(() => done(true)).catch(() => fallback());
    } else {
      fallback();
    }
  }

  function clearTimers() {
    window.clearInterval(timer);
    window.clearInterval(typeTimer);
    window.clearTimeout(transcribeTimer);
    timer = typeTimer = transcribeTimer = null;
  }

  function setState(next, message) {
    state = next;
    popup.dataset.state = next;
    const idle = next === 'idle';
    const recording = next === 'recording';
    const transcribing = next === 'transcribing';
    const done = next === 'done';

    ui.mode.classList.toggle('live', recording);
    ui.mode.classList.toggle('good', idle || done);
    ui.modeIcon.querySelector('use').setAttribute('href', recording ? '#i-mic' : transcribing ? '#i-micOff' : '#i-shield');
    ui.modeText.textContent = recording ? 'Previewing' : transcribing ? 'Processing preview' : done ? 'Preview complete' : 'Preview ready';
    ui.title.textContent = recording ? 'Recording' : transcribing ? 'Transcribing…' : idle ? 'Ready to dictate' : 'Text inserted';
    ui.clockRow.hidden = !recording && !transcribing;
    ui.wave.classList.toggle('live', recording);
    ui.processing.hidden = !transcribing;
    ui.hint.textContent = recording ? 'Stops automatically at 00:30.' : transcribing ? 'Turning the preview recording into text.' : idle ? 'Your text will appear in the selected field.' : 'Simulated preview. No microphone or network used.';
    ui.shortcut.hidden = transcribing;
    ui.transcriptArea.hidden = !done;

    document.querySelectorAll('[data-action]').forEach((button) => {
      button.hidden = true;
      button.disabled = transcribing;
    });
    const action = idle ? 'start' : recording ? 'stop' : done ? 'replay' : null;
    if (action) showAction(action);

    if (message) announce(message);
  }

  function showAction(action) {
    document.querySelectorAll(`[data-action="${action}"]`).forEach((button) => {
      button.hidden = false;
      button.disabled = false;
    });
  }

  function updateClock() {
    const value = String(Math.min(seconds, limit)).padStart(2, '0');
    ui.clock.textContent = `00:${value}`;
  }

  function tick() {
    if (paused) return;
    seconds += 1;
    updateClock();
    if (seconds >= clipLength) stopRecording();
  }

  function startRecording() {
    if (state === 'recording' || state === 'transcribing') return;
    clearTimers();
    seconds = 0;
    paused = false;
    updateClock();
    ui.transcript.textContent = '';
    ui.meta.textContent = '';
    ui.delivery.hidden = true;
    setState('recording', 'Preview recording started.');
    if (reduced.matches) {
      window.setTimeout(stopRecording, 700);
      return;
    }
    timer = window.setInterval(tick, 1000);
  }

  function stopRecording() {
    if (state !== 'recording') return;
    window.clearInterval(timer);
    timer = null;
    setState('transcribing', 'Preview stopped. Processing.');
    transcribeTimer = window.setTimeout(showTranscript, reduced.matches ? 200 : 1200);
  }

  function showTranscript() {
    setState('done');
    ui.transcript.textContent = '';
    ui.meta.textContent = '';
    document.querySelectorAll('[data-action="replay"]').forEach((button) => { button.hidden = true; });
    ui.delivery.hidden = true;

    if (reduced.matches) {
      ui.transcript.textContent = fullTranscript;
      ui.meta.textContent = `English, ${fullTranscript.length} characters`;
      ui.delivery.hidden = false;
      showAction('replay');
      announce('Preview complete. Text inserted at cursor.');
      return;
    }

    let index = 0;
    typeTimer = window.setInterval(() => {
      if (paused) return;
      index = Math.min(index + 2, fullTranscript.length);
      ui.transcript.textContent = fullTranscript.slice(0, index);
      ui.meta.textContent = `English, ${index} characters`;
      if (index >= fullTranscript.length) {
        window.clearInterval(typeTimer);
        typeTimer = null;
        ui.delivery.hidden = false;
        showAction('replay');
        announce('Preview complete. Text inserted at cursor.');
      }
    }, 24);
  }

  function replay() {
    clearTimers();
    paused = false;
    seconds = 0;
    ui.transcript.textContent = '';
    ui.meta.textContent = '';
    ui.delivery.hidden = true;
    setState('idle', 'Preview reset. Ready to dictate.');
    startRecording();
  }

  document.addEventListener('click', (event) => {
    const button = event.target.closest('[data-action]');
    if (!button) return;
    if (button.dataset.action === 'start') startRecording();
    if (button.dataset.action === 'stop') stopRecording();
    if (button.dataset.action === 'replay') replay();
  });

  const demoCopy = el('demoCopy');
  const copyMarkup = demoCopy.innerHTML;
  demoCopy.addEventListener('click', () => {
    copyText(fullTranscript, 'Preview transcript copied to clipboard.');
    demoCopy.textContent = 'Copied';
    window.setTimeout(() => { demoCopy.innerHTML = copyMarkup; }, 1500);
  });

  document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
      paused = true;
      window.clearInterval(timer);
      timer = null;
    } else if (paused) {
      paused = false;
      if (state === 'recording' && !reduced.matches) timer = window.setInterval(tick, 1000);
    }
  });

  window.addEventListener('pagehide', () => {
    clearTimers();
    paused = false;
    seconds = 0;
    ui.transcript.textContent = fullTranscript;
    ui.meta.textContent = `English, ${fullTranscript.length} characters`;
    ui.delivery.hidden = false;
    setState('done');
  });

  document.querySelectorAll('.faq-list details').forEach((details, index) => {
    const summary = details.querySelector('summary');
    const answer = details.querySelector('.faq-answer');
    if (answer) {
      if (!answer.id) answer.id = `faq-answer-${index + 1}`;
      summary.setAttribute('aria-controls', answer.id);
    }
    summary.setAttribute('aria-expanded', String(details.open));
    details.addEventListener('toggle', () => {
      summary.setAttribute('aria-expanded', String(details.open));
    });
  });

  setState('idle');
})();
