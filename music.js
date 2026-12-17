// A quiet music-box loop with no audio downloads or autoplay.
(() => {
  const player = document.querySelector(".player");
  const clickLevel = .01;
  let context, musicGain, timer;
  let angle = 0, start;
  function init() {
    if (!context) {
      context = new AudioContext();
      musicGain = context.createGain();
      musicGain.connect(context.destination);
    }
    if (context.state === "suspended") context.resume();
  }
  function tone(midi, when, duration, level, output = musicGain) {
    const voice = context.createOscillator();
    const envelope = context.createGain();
    voice.frequency.value = 440 * 2 ** ((midi - 69)/12);
    envelope.gain.setValueAtTime(0,when);
    envelope.gain.linearRampToValueAtTime(level,when + .035);
    envelope.gain.exponentialRampToValueAtTime(.0001,when + duration);
    voice.connect(envelope).connect(output);
    voice.start(when);
    voice.stop(when + duration);
  }
  function play() {
    if (!window.AudioContext) return;
    init();
    if (timer) return;
    musicGain.gain.setTargetAtTime(1,context.currentTime,.035);
    const chords = [[48,55,59,64,67],[45,52,60,64,71],[41,48,57,60,64],[43,50,57,59,62]];
    let beat = 0;
    let next = context.currentTime + .03;
    function schedule() {
      if (next < context.currentTime) next = context.currentTime;
      while (next < context.currentTime + .2) {
        const chord = chords[Math.floor(beat/8) % chords.length];
        const note = chord[[0,1,2,4,3,1,2,3][beat%8]];
        tone(note,next,2.5,.083);
        if (beat%4 === 2) tone(chord[beat%8 === 2 ? 4 : 3]+12,next,1.9,.029);
        beat++;
        next += .4;
      }
    }
    schedule();
    timer = setInterval(schedule,100);
    player.setAttribute("aria-checked","true");
    player.setAttribute("aria-label","Pause music");
    player.querySelector(".script span").textContent = "tap to pause";
  }
  function pause() {
    clearInterval(timer);
    timer = null;
    if (context) musicGain.gain.setTargetAtTime(0,context.currentTime,.045);
    player.setAttribute("aria-checked","false");
    player.setAttribute("aria-label","Play music");
    player.querySelector(".script span").textContent = matchMedia("(hover:none)").matches ? "tap to play" : "drag down to play";
  }
  document.addEventListener("click",event => {
    if (!event.target.closest("button,a") || event.target.closest(".player") || !window.AudioContext) return;
    init();
    tone(76,context.currentTime,.16,clickLevel,context.destination);
  });
  function turn(degrees) {
    angle = degrees;
    player.style.setProperty("--angle",angle+"deg");
  }
  player.onpointerdown = event => {
    player.setPointerCapture(event.pointerId);
    start = {x:event.clientX,y:event.clientY,angle};
  };
  player.onpointermove = event => {
    if (!start) return;
    turn(start.angle + event.clientX - start.x);
    player.style.setProperty("--lean",Math.min(10,(event.clientY-start.y)*.15)+"deg");
  };
  player.onpointercancel = () => {
    start = null;
    player.style.removeProperty("--lean");
  };
  player.onpointerup = event => {
    if (!start) return;
    const dx = event.clientX-start.x, dy = event.clientY-start.y;
    player.onpointercancel();
    if (Math.abs(dx) > Math.max(6,Math.abs(dy))) return;
    if (dy > 12) play();
    else if (dy < -12 || timer) pause();
    else play();
  };
  player.onclick = event => {
    if (!event.detail) timer ? pause() : play();
  };
  player.onkeydown = event => {
    if (event.key === "ArrowLeft") turn(angle-20);
    if (event.key === "ArrowRight") turn(angle+20);
    if (event.key === "ArrowDown") play();
    if (event.key === "ArrowUp") pause();
  };
})();
