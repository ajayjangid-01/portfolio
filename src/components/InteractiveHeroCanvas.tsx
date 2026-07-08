import { useEffect, useRef, useState } from "react";

interface Particle {
  x: number;
  y: number;
  z: number;
  baseX: number;
  baseY: number;
  baseZ: number;
  radius: number;
  color: string;
}

export default function InteractiveHeroCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const mouseRef = useRef({ x: 0, y: 0, rx: 0, ry: 0, targetRx: 0, targetRy: 0 });
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationFrameId: number;
    let particles: Particle[] = [];
    let checkMobile = window.innerWidth < 768;
    const particleCount = checkMobile ? 30 : 180;
    setIsMobile(checkMobile);

    // Track width/height
    let width = (canvas.width = canvas.offsetWidth);
    let height = (canvas.height = canvas.offsetHeight);

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = canvas.offsetWidth;
      height = canvas.height = canvas.offsetHeight;
      checkMobile = window.innerWidth < 768;
      setIsMobile(checkMobile);
    };

    window.addEventListener("resize", handleResize);

    // Generate coordinates on a 3D sphere
    const sphereRadius = Math.min(width, height) * (checkMobile ? 0.35 : 0.28);
    
    for (let i = 0; i < particleCount; i++) {
      // Golden spiral distribution on sphere
      const theta = Math.acos(-1 + (2 * i) / particleCount);
      const phi = Math.sqrt(particleCount * Math.PI) * theta;

      const x = sphereRadius * Math.sin(theta) * Math.cos(phi);
      const y = sphereRadius * Math.sin(theta) * Math.sin(phi);
      const z = sphereRadius * Math.cos(theta);

      const colors = [
        "rgba(139, 92, 246, 0.55)", // Violet
        "rgba(236, 72, 153, 0.55)", // Pink/Rose
        "rgba(249, 115, 22, 0.55)",  // Orange
        "rgba(99, 102, 241, 0.55)",  // Indigo
      ];
      const color = colors[i % colors.length];

      particles.push({
        x,
        y,
        z,
        baseX: x,
        baseY: y,
        baseZ: z,
        radius: Math.random() * 2 + 1.5,
        color,
      });
    }

    // Capture mouse movement
    const handleMouseMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      const mx = e.clientX - rect.left;
      const my = e.clientY - rect.top;

      // Map mouse to rotation targets (-0.5 to 0.5 rad)
      mouseRef.current.targetRx = ((mx - width / 2) / (width / 2)) * 0.5;
      mouseRef.current.targetRy = -((my - height / 2) / (height / 2)) * 0.5;

      // Map simple coordinates
      mouseRef.current.x = mx;
      mouseRef.current.y = my;
    };

    const handleTouchMove = (e: TouchEvent) => {
      if (e.touches.length > 0) {
        const rect = canvas.getBoundingClientRect();
        const mx = e.touches[0].clientX - rect.left;
        const my = e.touches[0].clientY - rect.top;
        
        mouseRef.current.targetRx = ((mx - width / 2) / (width / 2)) * 0.3;
        mouseRef.current.targetRy = -((my - height / 2) / (height / 2)) * 0.3;
        
        mouseRef.current.x = mx;
        mouseRef.current.y = my;
      }
    };

    window.addEventListener("mousemove", handleMouseMove);
    window.addEventListener("touchmove", handleTouchMove);

    let angleX = 0.002;
    let angleY = 0.003;
    let time = 0;

    // Render loop
    const render = () => {
      time += 0.01;
      ctx.clearRect(0, 0, width, height);

      // Dampened mouse rotation
      const mouse = mouseRef.current;
      mouse.rx += (mouse.targetRx - mouse.rx) * 0.08;
      mouse.ry += (mouse.targetRy - mouse.ry) * 0.08;

      const sinX = Math.sin(angleX + mouse.ry);
      const cosX = Math.cos(angleX + mouse.ry);
      const sinY = Math.sin(angleY + mouse.rx);
      const cosY = Math.cos(angleY + mouse.rx);

      // Projection parameters
      const fov = 400;
      const cx = width / 2;
      const cy = height / 2;

      // Draw background ambient glow orbs first
      const gradient1 = ctx.createRadialGradient(
        cx + Math.sin(time * 0.5) * 100,
        cy + Math.cos(time * 0.3) * 80,
        10,
        cx + Math.sin(time * 0.5) * 100,
        cy + Math.cos(time * 0.3) * 80,
        Math.min(width, height) * 0.5
      );
      gradient1.addColorStop(0, "rgba(99, 102, 241, 0.08)"); // Indigo
      gradient1.addColorStop(0.5, "rgba(139, 92, 246, 0.04)"); // Violet
      gradient1.addColorStop(1, "rgba(0,0,0,0)");
      ctx.fillStyle = gradient1;
      ctx.fillRect(0, 0, width, height);

      const gradient2 = ctx.createRadialGradient(
        cx - Math.cos(time * 0.4) * 120,
        cy - Math.sin(time * 0.6) * 100,
        10,
        cx - Math.cos(time * 0.4) * 120,
        cy - Math.sin(time * 0.6) * 100,
        Math.min(width, height) * 0.4
      );
      gradient2.addColorStop(0, "rgba(236, 72, 153, 0.07)"); // Pink
      gradient2.addColorStop(1, "rgba(0,0,0,0)");
      ctx.fillStyle = gradient2;
      ctx.fillRect(0, 0, width, height);

      // Rotate and project particles
      const projected: { px: number; py: number; size: number; color: string; z: number }[] = [];

      particles.forEach((p) => {
        // Slow self-rotation + mouse reaction
        // Apply 3D math
        let x1 = p.baseX;
        let y1 = p.baseY;
        let z1 = p.baseZ;

        // Add a slight wave/breathing movement over time
        const wave = Math.sin(time + p.baseX * 0.01) * 8;
        x1 += (p.baseX / sphereRadius) * wave;
        y1 += (p.baseY / sphereRadius) * wave;
        z1 += (p.baseZ / sphereRadius) * wave;

        // Rotate Y (yaw)
        let x2 = x1 * cosY - z1 * sinY;
        let z2 = x1 * sinY + z1 * cosY;

        // Rotate X (pitch)
        let y3 = y1 * cosX - z2 * sinX;
        let z3 = y1 * sinX + z2 * cosX;

        // Perspective division
        const scale = fov / (fov + z3);
        const px = cx + x2 * scale;
        const py = cy + y3 * scale;
        const size = p.radius * scale;

        projected.push({ px, py, size, color: p.color, z: z3 });
      });

      // Sort by depth (back to front) for painters algorithm
      projected.sort((a, b) => b.z - a.z);

      // Draw interactive connections (only for non-mobile and for close particles to keep it elegant and fast)
      if (!checkMobile) {
        const connectionDist = 75;
        for (let i = 0; i < projected.length; i++) {
          const p1 = projected[i];
          if (p1.z > 120) continue; // Skip very back particles for neatness

          let connectionsCount = 0;
          for (let j = i + 1; j < projected.length; j++) {
            if (connectionsCount > 2) break; // Limit lines per particle for performance and clean aesthetic
            const p2 = projected[j];

            const dx = p1.px - p2.px;
            const dy = p1.py - p2.py;
            const dist = Math.sqrt(dx * dx + dy * dy);

            if (dist < connectionDist) {
              const alpha = (1 - dist / connectionDist) * 0.15;
              ctx.beginPath();
              ctx.moveTo(p1.px, p1.py);
              ctx.lineTo(p2.px, p2.py);
              ctx.strokeStyle = `rgba(167, 139, 250, ${alpha})`;
              ctx.lineWidth = 0.5;
              ctx.stroke();
              connectionsCount++;
            }
          }
        }
      }

      // Draw the actual particles
      projected.forEach((p) => {
        ctx.beginPath();
        ctx.arc(p.px, p.py, p.size, 0, Math.PI * 2);
        
        // Depth-based alpha
        const alpha = Math.max(0.1, Math.min(1, 0.6 + (150 - p.z) / 300));
        
        ctx.fillStyle = p.color.replace("0.55", `${alpha * 0.7}`);
        if (!checkMobile) {
          ctx.shadowBlur = p.size * 2;
          ctx.shadowColor = p.color;
        }
        ctx.fill();
        if (!checkMobile) {
          ctx.shadowBlur = 0; // Reset shadow for performance
        }
      });

      // Auto rotation velocity decay/increase
      angleX += 0.0008;
      angleY += 0.0006;

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      window.removeEventListener("resize", handleResize);
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("touchmove", handleTouchMove);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      id="hero-canvas"
      className="absolute inset-0 w-full h-full pointer-events-none opacity-80 z-0 transition-opacity duration-1000"
    />
  );
}
