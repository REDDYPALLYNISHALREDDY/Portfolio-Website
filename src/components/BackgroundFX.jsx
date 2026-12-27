
import { useEffect, useRef } from "react";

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
    let animationId;
    let time = 0;

    function resize() {
      width = window.innerWidth;
      height = window.innerHeight;

      const dpr = Math.min(window.devicePixelRatio || 1, 2);

      canvas.width = width * dpr;
      canvas.height = height * dpr;

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    // Dark blue background
    function drawBackground() {
      const gradient = ctx.createLinearGradient(
        0, 0, width, height
      );

      gradient.addColorStop(0, "#020916");
      gradient.addColorStop(0.5, "#06152B");
      gradient.addColorStop(1, "#030B1C");

      ctx.fillStyle = gradient;
      ctx.fillRect(0, 0, width, height);
    }

    // Generate continuously moving wave paths
    function waveY(x, wave, phase) {
      const primary = Math.sin(
        x * wave.frequency + phase
      ) * wave.amplitude;

      const secondary = Math.sin(
        x * wave.frequency * 0.48 - phase * 0.75
      ) * wave.amplitude * 0.35;

      return wave.position + primary + secondary;
    }

    // Full-width animated dark blue waves
    function drawWaves() {
      const waves = [
        {
          position: height * 0.17,
          amplitude: 45,
          frequency: 0.003,
          thickness: 100,
          color: "#071B35",
          speed: 0.8
        },
        {
          position: height * 0.34,
          amplitude: 65,
          frequency: 0.0025,
          thickness: 115,
          color: "#0A2342",
          speed: 0.65
        },
        {
          position: height * 0.51,
          amplitude: 55,
          frequency: 0.0032,
          thickness: 125,
          color: "#071B36",
          speed: 0.9
        },
        {
          position: height * 0.69,
          amplitude: 75,
          frequency: 0.0023,
          thickness: 115,
          color: "#0A2040",
          speed: 0.7
        },
        {
          position: height * 0.87,
          amplitude: 50,
          frequency: 0.003,
          thickness: 120,
          color: "#06172F",
          speed: 0.85
        }
      ];

      waves.forEach((wave, index) => {
        const phase = time * wave.speed + index * 1.4;

        ctx.beginPath();

        // Top edge of wave
        for (let x = 0; x <= width + 5; x += 5) {
          const y = waveY(x, wave, phase);

          if (x === 0) {
            ctx.moveTo(x, y);
          } else {
            ctx.lineTo(x, y);
          }
        }

        // Bottom edge of wave
        for (let x = width; x >= 0; x -= 5) {
          const y =
            waveY(x, wave, phase) + wave.thickness;

          ctx.lineTo(x, y);
        }

        ctx.closePath();

        // Dark blue gradient inside each wave
        const gradient = ctx.createLinearGradient(
          0,
          wave.position - wave.amplitude,
          0,
          wave.position + wave.thickness + wave.amplitude
        );

        gradient.addColorStop(0, "#030E20");
        gradient.addColorStop(0.5, wave.color);
        gradient.addColorStop(1, "#030D1D");

        ctx.fillStyle = gradient;
        ctx.fill();

        // Subtle blue wave border
        ctx.beginPath();

        for (let x = 0; x <= width + 5; x += 5) {
          const y = waveY(x, wave, phase);

          if (x === 0) {
            ctx.moveTo(x, y);
          } else {
            ctx.lineTo(x, y);
          }
        }

        ctx.strokeStyle = "rgba(40, 85, 135, 0.25)";
        ctx.lineWidth = 2;
        ctx.stroke();
      });
    }

    // Subtle background glow - dark blue only
    function drawGlow() {
      const x =
        width * 0.5 + Math.sin(time * 0.25) * width * 0.15;

      const y =
        height * 0.45 + Math.cos(time * 0.2) * height * 0.1;

      const gradient = ctx.createRadialGradient(
        x, y, 0,
        x, y, Math.max(width, height) * 0.65
      );

      gradient.addColorStop(
        0,
        "rgba(13, 40, 75, 0.18)"
      );

      gradient.addColorStop(
        1,
        "rgba(2, 9, 22, 0)"
      );

      ctx.fillStyle = gradient;
      ctx.fillRect(0, 0, width, height);
    }

    function render() {
      drawBackground();
      drawGlow();
      drawWaves();
    }

    function animate() {
      time += 0.018;

      render();

      if (!reducedMotion.matches) {
        animationId = requestAnimationFrame(animate);
      }
    }

    function startAnimation() {
      cancelAnimationFrame(animationId);

      if (reducedMotion.matches) {
        render();
      } else {
        animationId = requestAnimationFrame(animate);
      }
    }

    function handleResize() {
      resize();
      startAnimation();
    }

    resize();
    startAnimation();

    window.addEventListener("resize", handleResize);

    reducedMotion.addEventListener(
      "change",
      startAnimation
    );

    return () => {
      cancelAnimationFrame(animationId);

      window.removeEventListener(
        "resize",
        handleResize
      );

      reducedMotion.removeEventListener(
        "change",
        startAnimation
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
