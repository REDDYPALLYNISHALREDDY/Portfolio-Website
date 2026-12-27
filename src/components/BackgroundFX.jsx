
import { useEffect, useRef } from "react";

const ICONS = [
  "code", "laptop", "database", "cloud", "terminal",
  "cpu", "bulb", "atom", "git", "network",
  "file", "brackets", "server", "gear", "binary",
  "mobile", "rocket", "lock", "wifi", "globe",
  "bug", "shield", "layers", "chart", "brain",
  "circuit", "key", "mail", "clock", "folder",
  "code", "database", "terminal", "cloud", "laptop",
  "rocket", "cpu", "gear", "network", "server",
  "atom", "mobile", "git", "bulb", "file"
];

const COLORS = [
  "#00F5FF",
  "#00FFD5",
  "#35A7FF",
  "#A18AFF",
  "#00CFFF",
  "#00FFB3",
  "#568CFF",
  "#35E6FF"
];

function drawDoodle(ctx, type) {
  ctx.beginPath();

  switch (type) {
    case "code":
    case "brackets":
      ctx.moveTo(24, 12);
      ctx.lineTo(9, 32);
      ctx.lineTo(24, 52);
      ctx.moveTo(40, 12);
      ctx.lineTo(55, 32);
      ctx.lineTo(40, 52);
      ctx.moveTo(37, 8);
      ctx.lineTo(27, 56);
      ctx.stroke();
      break;

    case "laptop":
      ctx.roundRect(10, 10, 44, 34, 4);
      ctx.moveTo(5, 51);
      ctx.lineTo(59, 51);
      ctx.lineTo(54, 44);
      ctx.moveTo(19, 23);
      ctx.lineTo(27, 23);
      ctx.moveTo(19, 31);
      ctx.lineTo(44, 31);
      ctx.stroke();
      break;

    case "database":
    case "server":
      ctx.ellipse(32, 13, 21, 8, 0, 0, Math.PI * 2);
      ctx.moveTo(11, 13);
      ctx.lineTo(11, 50);
      ctx.moveTo(53, 13);
      ctx.lineTo(53, 50);
      ctx.ellipse(32, 50, 21, 8, 0, 0, Math.PI);
      ctx.moveTo(11, 26);
      ctx.ellipse(32, 26, 21, 8, 0, 0, Math.PI);
      ctx.moveTo(11, 38);
      ctx.ellipse(32, 38, 21, 8, 0, 0, Math.PI);
      ctx.stroke();
      break;

    case "cloud":
      ctx.arc(23, 34, 13, Math.PI * 0.8, Math.PI * 1.8);
      ctx.arc(36, 24, 15, Math.PI, Math.PI * 1.9);
      ctx.arc(48, 35, 11, Math.PI * 1.3, Math.PI * 0.5);
      ctx.lineTo(20, 46);
      ctx.stroke();
      break;

    case "terminal":
      ctx.roundRect(7, 10, 50, 44, 5);
      ctx.moveTo(7, 22);
      ctx.lineTo(57, 22);
      ctx.moveTo(17, 32);
      ctx.lineTo(26, 39);
      ctx.lineTo(17, 46);
      ctx.moveTo(33, 45);
      ctx.lineTo(46, 45);
      ctx.stroke();
      break;

    case "cpu":
    case "circuit":
      ctx.roundRect(17, 17, 30, 30, 4);
      ctx.roundRect(24, 24, 16, 16, 2);

      for (let i = 0; i < 4; i++) {
        const p = 22 + i * 7;
        ctx.moveTo(p, 7);
        ctx.lineTo(p, 17);
        ctx.moveTo(p, 47);
        ctx.lineTo(p, 57);
        ctx.moveTo(7, p);
        ctx.lineTo(17, p);
        ctx.moveTo(47, p);
        ctx.lineTo(57, p);
      }
      ctx.stroke();
      break;

    case "bulb":
      ctx.arc(32, 27, 17, Math.PI, Math.PI * 2);
      ctx.lineTo(48, 33);
      ctx.lineTo(41, 43);
      ctx.lineTo(23, 43);
      ctx.lineTo(16, 33);
      ctx.moveTo(25, 48);
      ctx.lineTo(39, 48);
      ctx.moveTo(27, 54);
      ctx.lineTo(37, 54);
      ctx.moveTo(32, 3);
      ctx.lineTo(32, 7);
      ctx.stroke();
      break;

    case "atom":
    case "brain":
      ctx.ellipse(32, 32, 25, 11, 0, 0, Math.PI * 2);
      ctx.ellipse(32, 32, 25, 11, Math.PI / 3, 0, Math.PI * 2);
      ctx.ellipse(32, 32, 25, 11, -Math.PI / 3, 0, Math.PI * 2);
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(32, 32, 4, 0, Math.PI * 2);
      ctx.fill();
      break;

    case "git":
      ctx.moveTo(32, 8);
      ctx.lineTo(55, 31);
      ctx.lineTo(32, 55);
      ctx.lineTo(9, 31);
      ctx.closePath();
      ctx.moveTo(23, 22);
      ctx.lineTo(41, 40);
      ctx.moveTo(23, 22);
      ctx.lineTo(23, 42);
      ctx.stroke();
      [[23, 22], [41, 40], [23, 42]].forEach(([x, y]) => {
        ctx.moveTo(x + 3, y);
        ctx.arc(x, y, 3, 0, Math.PI * 2);
      });
      ctx.stroke();
      break;

    case "network":
      ctx.moveTo(32, 32);
      ctx.lineTo(10, 12);
      ctx.moveTo(32, 32);
      ctx.lineTo(54, 12);
      ctx.moveTo(32, 32);
      ctx.lineTo(10, 52);
      ctx.moveTo(32, 32);
      ctx.lineTo(54, 52);
      ctx.stroke();

      [[32, 32], [10, 12], [54, 12], [10, 52], [54, 52]]
        .forEach(([x, y]) => {
          ctx.beginPath();
          ctx.arc(x, y, 5, 0, Math.PI * 2);
          ctx.stroke();
        });
      break;

    case "file":
    case "folder":
      ctx.moveTo(15, 7);
      ctx.lineTo(39, 7);
      ctx.lineTo(51, 19);
      ctx.lineTo(51, 57);
      ctx.lineTo(15, 57);
      ctx.closePath();
      ctx.moveTo(39, 7);
      ctx.lineTo(39, 20);
      ctx.lineTo(51, 20);
      ctx.moveTo(23, 33);
      ctx.lineTo(43, 33);
      ctx.moveTo(23, 43);
      ctx.lineTo(43, 43);
      ctx.stroke();
      break;

    case "gear":
      ctx.arc(32, 32, 17, 0, Math.PI * 2);
      ctx.arc(32, 32, 7, 0, Math.PI * 2);

      for (let i = 0; i < 8; i++) {
        const a = i * Math.PI / 4;
        ctx.moveTo(32 + Math.cos(a) * 19, 32 + Math.sin(a) * 19);
        ctx.lineTo(32 + Math.cos(a) * 27, 32 + Math.sin(a) * 27);
      }
      ctx.stroke();
      break;

    case "binary":
      ctx.font = "bold 16px monospace";
      ctx.fillText("01", 12, 27);
      ctx.fillText("10", 12, 47);
      ctx.strokeRect(7, 8, 50, 50);
      break;

    case "mobile":
      ctx.roundRect(19, 5, 26, 54, 5);
      ctx.moveTo(27, 13);
      ctx.lineTo(37, 13);
      ctx.moveTo(29, 51);
      ctx.lineTo(35, 51);
      ctx.stroke();
      break;

    case "rocket":
      ctx.moveTo(32, 5);
      ctx.quadraticCurveTo(52, 19, 44, 42);
      ctx.lineTo(32, 51);
      ctx.lineTo(20, 42);
      ctx.quadraticCurveTo(12, 19, 32, 5);
      ctx.moveTo(20, 38);
      ctx.lineTo(9, 47);
      ctx.lineTo(19, 49);
      ctx.moveTo(44, 38);
      ctx.lineTo(55, 47);
      ctx.lineTo(45, 49);
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(32, 25, 6, 0, Math.PI * 2);
      ctx.stroke();
      break;

    case "lock":
      ctx.roundRect(12, 27, 40, 29, 5);
      ctx.roundRect(21, 9, 22, 27, 10);
      ctx.moveTo(32, 38);
      ctx.lineTo(32, 46);
      ctx.stroke();
      break;

    case "wifi":
      ctx.arc(32, 43, 5, Math.PI, Math.PI * 2);
      ctx.moveTo(18, 34);
      ctx.arc(32, 34, 14, Math.PI * 1.15, Math.PI * 1.85);
      ctx.moveTo(9, 24);
      ctx.arc(32, 24, 23, Math.PI * 1.15, Math.PI * 1.85);
      ctx.stroke();
      break;

    case "globe":
      ctx.arc(32, 32, 24, 0, Math.PI * 2);
      ctx.ellipse(32, 32, 11, 24, 0, 0, Math.PI * 2);
      ctx.moveTo(8, 32);
      ctx.lineTo(56, 32);
      ctx.moveTo(13, 20);
      ctx.lineTo(51, 20);
      ctx.moveTo(13, 44);
      ctx.lineTo(51, 44);
      ctx.stroke();
      break;

    case "bug":
      ctx.arc(32, 34, 15, 0, Math.PI * 2);
      ctx.moveTo(32, 19);
      ctx.lineTo(32, 49);
      ctx.moveTo(18, 28);
      ctx.lineTo(8, 21);
      ctx.moveTo(46, 28);
      ctx.lineTo(56, 21);
      ctx.moveTo(17, 40);
      ctx.lineTo(7, 44);
      ctx.moveTo(47, 40);
      ctx.lineTo(57, 44);
      ctx.moveTo(23, 19);
      ctx.lineTo(17, 9);
      ctx.moveTo(41, 19);
      ctx.lineTo(47, 9);
      ctx.stroke();
      break;

    case "shield":
      ctx.moveTo(32, 5);
      ctx.lineTo(53, 14);
      ctx.lineTo(50, 38);
      ctx.quadraticCurveTo(45, 51, 32, 58);
      ctx.quadraticCurveTo(19, 51, 14, 38);
      ctx.lineTo(11, 14);
      ctx.closePath();
      ctx.moveTo(22, 31);
      ctx.lineTo(29, 39);
      ctx.lineTo(43, 23);
      ctx.stroke();
      break;

    case "layers":
      ctx.moveTo(32, 7);
      ctx.lineTo(56, 22);
      ctx.lineTo(32, 37);
      ctx.lineTo(8, 22);
      ctx.closePath();
      ctx.moveTo(8, 32);
      ctx.lineTo(32, 47);
      ctx.lineTo(56, 32);
      ctx.moveTo(8, 42);
      ctx.lineTo(32, 57);
      ctx.lineTo(56, 42);
      ctx.stroke();
      break;

    case "chart":
      ctx.moveTo(10, 8);
      ctx.lineTo(10, 54);
      ctx.lineTo(57, 54);
      ctx.moveTo(16, 43);
      ctx.lineTo(27, 32);
      ctx.lineTo(36, 39);
      ctx.lineTo(52, 16);
      ctx.stroke();
      break;

    case "key":
      ctx.arc(22, 27, 13, 0, Math.PI * 2);
      ctx.moveTo(35, 27);
      ctx.lineTo(57, 27);
      ctx.lineTo(57, 36);
      ctx.lineTo(49, 36);
      ctx.lineTo(49, 32);
      ctx.lineTo(42, 32);
      ctx.stroke();
      break;

    case "mail":
      ctx.roundRect(7, 14, 50, 36, 4);
      ctx.moveTo(8, 17);
      ctx.lineTo(32, 36);
      ctx.lineTo(56, 17);
      ctx.stroke();
      break;

    case "clock":
      ctx.arc(32, 32, 24, 0, Math.PI * 2);
      ctx.moveTo(32, 15);
      ctx.lineTo(32, 32);
      ctx.lineTo(45, 39);
      ctx.stroke();
      break;
  }
}


export default function BackgroundFX() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");

    if (!canvas || !ctx) return;

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    );

    let width = 0;
    let height = 0;
    let dpr = 1;
    let animationId = 0;
    let time = 0;
    let doodles = [];

    function random(seed, n) {
      const value =
        Math.sin(seed * 127.1 + n * 311.7) * 43758.5453;

      return value - Math.floor(value);
    }

    function resize() {
      width = window.innerWidth;
      height = window.innerHeight;

      dpr = Math.min(window.devicePixelRatio || 1, 1.5);

      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const cell = width < 600 ? 52 : 68;

      const columns = Math.ceil(width / cell) + 2;
      const rows = Math.ceil(height / cell) + 2;

      doodles = [];

      for (let row = 0; row < rows; row++) {
        for (let col = 0; col < columns; col++) {
          const index = row * columns + col;

          doodles.push({
            type: ICONS[
              Math.floor(random(index, 1) * ICONS.length)
            ],

            x: col * cell + random(index, 2) * cell,
            y: row * cell + random(index, 3) * cell,

            size: 29 + random(index, 4) * 25,

            rotation: random(index, 5) * Math.PI * 2,
            speed: 0.12 + random(index, 6) * 0.25,
            phase: random(index, 7) * Math.PI * 2,

            color: COLORS[
              Math.floor(random(index, 8) * COLORS.length)
            ],

            opacity: 0.65 + random(index, 9) * 0.20
          });
        }
      }
    }

    // Deep dark background
    function drawBackground() {
      const gradient = ctx.createLinearGradient(
        0, 0, width, height
      );

      gradient.addColorStop(0, "#020711");
      gradient.addColorStop(0.5, "#061426");
      gradient.addColorStop(1, "#020711");

      ctx.fillStyle = gradient;
      ctx.fillRect(0, 0, width, height);
    }

    // Animated doodles
    function drawDoodles() {
      doodles.forEach((doodle) => {
        const floatY =
          Math.sin(time * 0.45 + doodle.phase) * 15;

        const floatX =
          Math.cos(time * 0.30 + doodle.phase) * 11;

        const rotation =
          doodle.rotation +
          Math.sin(time * 0.25 + doodle.phase) * 0.10;

        const pulse =
          0.90 +
          Math.sin(time * 0.65 + doodle.phase) * 0.10;

        ctx.save();

        ctx.translate(
          doodle.x + floatX,
          doodle.y + floatY
        );

        ctx.rotate(rotation);

        ctx.scale(
          doodle.size / 64,
          doodle.size / 64
        );

        ctx.globalAlpha = doodle.opacity * pulse;

        ctx.strokeStyle = doodle.color;
        ctx.fillStyle = doodle.color;

        ctx.lineWidth = 2.8;
        ctx.lineCap = "round";
        ctx.lineJoin = "round";

        ctx.shadowColor = doodle.color;
        ctx.shadowBlur = 13;

        drawDoodle(ctx, doodle.type);

        ctx.restore();
      });
    }

    // Dark overlay for text readability
    function drawReadabilityOverlay() {
      const gradient = ctx.createLinearGradient(
        0, 0, width * 0.82, 0
      );

      gradient.addColorStop(
        0,
        "rgba(2, 7, 17, 0.72)"
      );

      gradient.addColorStop(
        0.45,
        "rgba(2, 7, 17, 0.58)"
      );

      gradient.addColorStop(
        0.75,
        "rgba(2, 7, 17, 0.25)"
      );

      gradient.addColorStop(
        1,
        "rgba(2, 7, 17, 0.05)"
      );

      ctx.fillStyle = gradient;
      ctx.fillRect(0, 0, width, height);

      // Navigation readability
      const topGradient = ctx.createLinearGradient(
        0, 0, 0, 130
      );

      topGradient.addColorStop(
        0,
        "rgba(2, 7, 17, 0.45)"
      );

      topGradient.addColorStop(
        1,
        "rgba(2, 7, 17, 0)"
      );

      ctx.fillStyle = topGradient;
      ctx.fillRect(0, 0, width, 130);
    }

    // Floating glowing particles
    function drawParticles() {
      for (let i = 0; i < 100; i++) {
        const x = (i * 97.5) % width;

        const y =
          (i * 71.7 + time * (8 + (i % 4) * 3)) %
          height;

        ctx.beginPath();

        ctx.arc(
          x,
          y,
          1.5 + (i % 3) * 0.5,
          0,
          Math.PI * 2
        );

        ctx.fillStyle = "rgba(0, 235, 255, 0.65)";

        ctx.shadowColor = "#00E5FF";
        ctx.shadowBlur = 10;

        ctx.fill();
      }

      ctx.shadowBlur = 0;
    }

    function render() {
      drawBackground();
      drawDoodles();
      drawParticles();
      drawReadabilityOverlay();
    }

    // Smooth animation loop
    function animate() {
      time += 0.016;

      render();

      if (!reducedMotion.matches) {
        animationId = requestAnimationFrame(animate);
      }
    }

    function start() {
      cancelAnimationFrame(animationId);

      if (reducedMotion.matches) {
        render();
      } else {
        animationId = requestAnimationFrame(animate);
      }
    }

    function handleResize() {
      resize();
      start();
    }

    resize();
    start();

    window.addEventListener("resize", handleResize, {
      passive: true
    });

    reducedMotion.addEventListener("change", start);

    return () => {
      cancelAnimationFrame(animationId);

      window.removeEventListener(
        "resize",
        handleResize
      );

      reducedMotion.removeEventListener(
        "change",
        start
      );
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="background-fx-layer"
      aria-hidden="true"
    />
  );
}
