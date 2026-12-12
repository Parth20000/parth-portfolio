import { useEffect, useRef } from "react";

function HangingIdCard({ image, alt = "Profile" }) {
  const assemblyRef = useRef(null);
  const angleRef = useRef(0);
  const velocityRef = useRef(0);
  const isDraggingRef = useRef(false);
  const startXRef = useRef(0);
  const startAngleRef = useRef(0);
  const movedRef = useRef(false);
  const animIdRef = useRef(null);

  const applyRotation = (deg) => {
    if (assemblyRef.current) {
      assemblyRef.current.style.transform = `rotate(${deg}deg)`;
    }
  };

  useEffect(() => {
    velocityRef.current = 10;
    startPhysics();
    return () => cancelAnimationFrame(animIdRef.current);
  }, []);

  const startPhysics = () => {
    cancelAnimationFrame(animIdRef.current);

    const step = () => {
      if (isDraggingRef.current) return;

      const stiffness = 0.12;
      const damping = 0.92;

      const force = -stiffness * angleRef.current;
      velocityRef.current = (velocityRef.current + force) * damping;
      angleRef.current += velocityRef.current;

      applyRotation(angleRef.current);

      if (
        Math.abs(angleRef.current) > 0.05 ||
        Math.abs(velocityRef.current) > 0.05
      ) {
        animIdRef.current = requestAnimationFrame(step);
      } else {
        angleRef.current = 0;
        velocityRef.current = 0;
        applyRotation(0);
      }
    };

    animIdRef.current = requestAnimationFrame(step);
  };

  const handlePointerDown = (e) => {
    e.preventDefault();
    cancelAnimationFrame(animIdRef.current);
    isDraggingRef.current = true;
    movedRef.current = false;
    startXRef.current = e.clientX;
    startAngleRef.current = angleRef.current;
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const handlePointerMove = (e) => {
    if (!isDraggingRef.current) return;
    const dx = e.clientX - startXRef.current;
    if (Math.abs(dx) > 4) movedRef.current = true;

    const nextAngle = Math.max(-35, Math.min(35, startAngleRef.current - dx * 0.25));
    velocityRef.current = nextAngle - angleRef.current;
    angleRef.current = nextAngle;
    applyRotation(nextAngle);
  };

  const handlePointerUp = () => {
    if (!isDraggingRef.current) return;
    isDraggingRef.current = false;

    if (!movedRef.current) {
      velocityRef.current = angleRef.current >= 0 ? -15 : 15;
    }
    startPhysics();
  };

  return (
    <div className="id-card-wrapper">
      <div className="id-anchor-pin"></div>

      <div
        ref={assemblyRef}
        className="id-swing-assembly"
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
      >
        <div className="id-lanyard-strap"></div>

        <div className="id-lanyard-clasp">
          <span className="id-clasp-rivet"></span>
          <span className="id-clasp-rivet"></span>
        </div>
        <div className="id-clasp-hook"></div>

        <div className="id-card">
          <div className="id-card-slot-header">
            <div className="id-card-slot"></div>
          </div>

          <div className="id-card-photo-frame">
            <img src={image} alt={alt} draggable="false" />
          </div>
        </div>
      </div>
    </div>
  );
}

export default HangingIdCard;