/* Spoken recordings (the device's own voices) and voice recording. */
const Sound = (() => {
  const synth = window.speechSynthesis;
  let token = 0;
  let timer;
  const voices = () => (synth ? synth.getVoices().filter((v) => /^en([-_]|$)/i.test(v.lang)) : []);
  if (synth) { voices(); synth.addEventListener?.('voiceschanged', voices); }

  /** One female and one male voice when the device has them. American voices come first. */
  function cast() {
    const all = voices().filter((v) => !/bells|bubbles|organ|whisper|zarvox|trinoids|jester|superstar|boing|wobble|cellos|albert|bad news|good news|bahh|junior|ralph|grandma|grandpa/i.test(v.name));
    const rank = (v) => (/en[-_]us/i.test(v.lang) ? 0 : 1) + (/premium|enhanced|natural|google/i.test(v.name) ? -0.5 : 0);
    all.sort((a, b) => rank(a) - rank(b));
    const woman = all.find((v) => /samantha|ava|allison|susan|zoe|joelle|nicky|zira|jenny|aria|karen|moira|female/i.test(v.name)) || all[0];
    const man = all.find((v) => v !== woman && /\b(aaron|evan|nathan|tom|alex|fred|daniel|guy|david|mark|rishi|male|reed|eddy)\b/i.test(v.name)) || all.find((v) => v !== woman);
    return { W: woman, N: woman, M: man || woman, same: !man };
  }

  /** Plays lines such as "W: Hello." and calls done() once, whatever happens. */
  function play(lines, { rate = 0.95, done = () => {} } = {}) {
    stop();
    const mine = token;
    const finish = (ok) => { if (mine !== token) return; token++; clearTimeout(timer); done(ok); };
    if (!synth) { setTimeout(() => finish(false)); return; }
    const c = cast();
    const parts = lines.flatMap((l) => {
      const m = /^([WMN]): (.*)$/.exec(l) || [0, 'N', l];
      // Long passages are cut into sentences: some phones stop after about fifteen seconds.
      return (m[2].match(/[^.!?]+[.!?]+["')]*\s*|[^.!?]+$/g) || [m[2]]).map((t) => ({ who: m[1], text: t.trim() })).filter((x) => x.text);
    });
    const words = parts.reduce((n, p) => n + p.text.split(/\s+/).length, 0);
    const watch = (ms) => { clearTimeout(timer); timer = setTimeout(() => { synth.cancel(); finish(false); }, ms); };
    watch((words / 1.6 + 6) * 1000);
    // If nothing has started after three seconds, the device cannot speak.
    let started = false;
    setTimeout(() => { if (mine === token && !started) { synth.cancel(); finish(false); } }, 3000);
    let i = 0;
    const next = () => {
      if (mine !== token) return;
      const p = parts[i++];
      if (!p) return finish(true);
      const u = new SpeechSynthesisUtterance(p.text);
      u.lang = 'en-US';
      if (c[p.who]) u.voice = c[p.who];
      u.rate = rate;
      u.pitch = c.same && p.who === 'M' ? 0.75 : 1;
      u.onstart = () => { started = true; };
      u.onend = () => setTimeout(next, parts[i]?.who !== p.who ? 350 : 80);
      u.onerror = () => finish(false);
      play.current = u; // keeps a reference: some browsers drop the end event otherwise
      synth.speak(u);
    };
    next();
  }
  function stop() { token++; clearTimeout(timer); synth?.cancel(); }

  let stream;
  let recorder;
  let refused = false;
  const canRecord = () => Boolean(navigator.mediaDevices?.getUserMedia && window.MediaRecorder) && !refused;
  async function open() {
    if (!canRecord()) return false;
    if (stream?.active) return true;
    try { stream = await navigator.mediaDevices.getUserMedia({ audio: true }); return true; } catch { refused = true; return false; }
  }
  /** Starts recording. Resolves with a playable address when end() is called, or null. */
  function record() {
    if (!stream?.active) return null;
    try {
      const chunks = [];
      recorder = new MediaRecorder(stream);
      recorder.ondataavailable = (e) => e.data.size && chunks.push(e.data);
      const result = new Promise((ok) => { recorder.onstop = () => ok(chunks.length ? URL.createObjectURL(new Blob(chunks, { type: recorder.mimeType })) : null); });
      recorder.start();
      return result;
    } catch { return null; }
  }
  const end = () => { if (recorder?.state === 'recording') recorder.stop(); };
  const close = () => { end(); stream?.getTracks().forEach((t) => t.stop()); stream = null; refused = false; };
  return { play, stop, open, record, end, close, canRecord };
})();
