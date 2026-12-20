(function () {
  "use strict";

  // Trail cam frames
  var frames = [
    { ts: "02:14 AM", note: "Branches. Just branches. One of them swayed like it had an opinion." },
    { ts: "03:40 AM", note: "Trunks, lit up by the flash. Long, pale pines. No new shapes. A raccoon, probably, who left before the camera woke up." },
    { ts: "04:05 AM", note: "Empty ground, a little fog, and a single cone that fell at the exact moment the shutter clicked. Suspicious timing." },
    { ts: "05:21 AM", note: "Pre-dawn. The crowns are quiet and the frame is blue. Nothing to report, which is also a report." }
  ];

  var camGrid = document.getElementById("camGrid");
  var camNote = document.getElementById("camNote");
  frames.forEach(function (f, i) {
    var b = document.createElement("button");
    b.className = "frame";
    b.type = "button";
    b.innerHTML = '<span class="ts">' + f.ts + '</span>frame ' + (i + 1) + ' of ' + frames.length;
    b.addEventListener("click", function () {
      document.querySelectorAll(".frame").forEach(function (x) { x.classList.remove("on"); });
      b.classList.add("on");
      camNote.textContent = f.note;
    });
    camGrid.appendChild(b);
  });

  // Trunk tap test
  var trunks = [
    { name: "Trunk A", hollow: false, sound: "Solid. A deep thock, like knocking on a good door." },
    { name: "Trunk B", hollow: true, sound: "Hollow. A ringing boom that goes on too long. I stepped back." },
    { name: "Trunk C", hollow: false, sound: "Solid. Dull and steady. Warm from the sun, somehow." },
    { name: "Trunk D", hollow: true, sound: "Hollow. A bright tock with an echo inside it. Something in there, or just a hole." },
    { name: "Trunk E", hollow: false, sound: "Solid. Rough bark, very firm. A good trunk to lean on." },
    { name: "Trunk F", hollow: true, sound: "Hollow. A low hum. I wrote it down twice to be sure." }
  ];
  var counts = { hollow: 0, solid: 0 };
  var tapped = {};
  var trunkRow = document.getElementById("trunkRow");
  var trunkNote = document.getElementById("trunkNote");
  var hollowCount = document.getElementById("hollowCount");
  var solidCount = document.getElementById("solidCount");

  trunks.forEach(function (t, i) {
    var b = document.createElement("button");
    b.className = "trunk" + (t.hollow ? " hollow" : "");
    b.type = "button";
    b.textContent = t.name;
    b.addEventListener("click", function () {
      trunkNote.textContent = t.name + ": " + t.sound;
      if (!tapped[i]) {
        tapped[i] = true;
        if (t.hollow) counts.hollow++; else counts.solid++;
        hollowCount.textContent = counts.hollow;
        solidCount.textContent = counts.solid;
      }
    });
    trunkRow.appendChild(b);
  });

  // Night sounds (logged notes, no audio files needed)
  var sounds = [
    { title: "Wind in the pine crowns", desc: "A long rush that rises and falls, like the sea is up in the trees." },
    { title: "Trunks creaking", desc: "Slow wooden groans as the longleaf pines lean into the gusts." },
    { title: "Crowns settling", desc: "A soft shuffle of needles, then quiet, then another shuffle. The woods getting comfy." }
  ];
  var soundList = document.getElementById("soundList");
  sounds.forEach(function (s) {
    var li = document.createElement("li");
    var wave = document.createElement("div");
    wave.className = "wave";
    for (var k = 0; k < 12; k++) {
      var bar = document.createElement("i");
      bar.style.height = (20 + Math.round(Math.random() * 80)) + "%";
      wave.appendChild(bar);
    }
    var desc = document.createElement("div");
    desc.className = "desc";
    desc.innerHTML = "<b></b>";
    desc.querySelector("b").textContent = s.title;
    desc.appendChild(document.createElement("br"));
    desc.appendChild(document.createTextNode(s.desc));
    var btn = document.createElement("button");
    btn.className = "btn";
    btn.type = "button";
    btn.textContent = "play";
    btn.addEventListener("click", function () {
      var on = wave.classList.toggle("playing");
      btn.textContent = on ? "stop" : "play";
    });
    li.appendChild(desc);
    li.appendChild(wave);
    li.appendChild(btn);
    soundList.appendChild(li);
  });

  // Sky count
  var meteors = 0;
  var meteorCount = document.getElementById("meteorCount");
  var meterFill = document.getElementById("meterFill");
  var groundTemp = document.getElementById("groundTemp");
  function renderSky() {
    meteorCount.textContent = meteors;
    meterFill.style.width = Math.min(meteors * 10, 100) + "%";
    var temps = ["cold", "colder", "cold enough to regret sitting down", "frozen in spirit"];
    groundTemp.textContent = temps[Math.min(Math.floor(meteors / 4), temps.length - 1)];
  }
  document.getElementById("countBtn").addEventListener("click", function () {
    meteors++;
    renderSky();
  });
  document.getElementById("resetBtn").addEventListener("click", function () {
    meteors = 0;
    renderSky();
  });
  renderSky();
})();
