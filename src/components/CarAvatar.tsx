import React, { useEffect, useRef, useState } from 'react';

declare global {
  interface Window {
    THREE: any;
  }
}

const CarAvatar = () => {
  const mountRef = useRef<HTMLDivElement>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const script = document.createElement('script');
    script.src = "https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js";
    script.async = true;
    document.head.appendChild(script);

    script.onload = () => {
      const THREE = window.THREE;
      if (!mountRef.current) return;

      const width = mountRef.current.clientWidth;
      const height = mountRef.current.clientHeight;

      const scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(40, width / height, 0.1, 1000);
      camera.position.set(4, 2.5, 6);

      const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
      renderer.setSize(width, height);
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
      mountRef.current.appendChild(renderer.domElement);

      // Iluminación
      const ambientLight = new THREE.AmbientLight(0xffffff, 0.6);
      scene.add(ambientLight);

      const spotLight = new THREE.SpotLight(0xffffff, 1.2);
      spotLight.position.set(5, 10, 5);
      scene.add(spotLight);

      const car = new THREE.Group();

      // Geometría del coche
      const bodyGeom = new THREE.BoxGeometry(2.2, 0.4, 1.1);
      const bodyMat = new THREE.MeshPhongMaterial({ color: 0x1e293b, shininess: 80 });
      const body = new THREE.Mesh(bodyGeom, bodyMat);
      car.add(body);

      const topGeom = new THREE.BoxGeometry(1.2, 0.5, 0.9);
      const topMat = new THREE.MeshPhongMaterial({ color: 0x334155, transparent: true, opacity: 0.7 });
      const top = new THREE.Mesh(topGeom, topMat);
      top.position.set(-0.2, 0.45, 0);
      car.add(top);

      const wheelGeom = new THREE.CylinderGeometry(0.25, 0.25, 0.2, 16);
      const wheelMat = new THREE.MeshStandardMaterial({ color: 0x000000 });
      [[0.7,-0.2,0.5],[0.7,-0.2,-0.5],[-0.7,-0.2,0.5],[-0.7,-0.2,-0.5]].forEach(pos => {
        const wheel = new THREE.Mesh(wheelGeom, wheelMat);
        wheel.rotation.x = Math.PI/2;
        wheel.position.set(...pos);
        car.add(wheel);
      });

      scene.add(car);
      setLoading(false);

      let isDragging = false;
      let previousX = 0;

      const handleDown = (x: number) => { isDragging = true; previousX = x; };
      const handleMoveEvent = (e: MouseEvent | TouchEvent) => {
        let clientX: number;
        if (e instanceof MouseEvent) {
          clientX = e.clientX;
        } else if (e instanceof TouchEvent) {
          clientX = e.touches[0]?.clientX ?? previousX;
        } else {
          return;
        }
        if (!isDragging) return;
        car.rotation.y += (clientX - previousX) * 0.015;
        previousX = clientX;
      };
      const handleUp = () => { isDragging = false; };

      mountRef.current.addEventListener('mousedown', e => handleDown(e.clientX));
      window.addEventListener('mousemove', handleMoveEvent);
      window.addEventListener('mouseup', handleUp);
      mountRef.current.addEventListener('touchstart', e => handleDown(e.touches[0].clientX), {passive: true});
      window.addEventListener('touchmove', handleMoveEvent, {passive: true});
      window.addEventListener('touchend', handleUp);

      const animate = () => {
        requestAnimationFrame(animate);
        if (!isDragging) car.rotation.y += 0.005;
        renderer.render(scene, camera);
      };
      animate();

      const handleResize = () => {
        if (!mountRef.current) return;
        camera.aspect = mountRef.current.clientWidth / mountRef.current.clientHeight;
        camera.updateProjectionMatrix();
        renderer.setSize(mountRef.current.clientWidth, mountRef.current.clientHeight);
      };
      window.addEventListener('resize', handleResize);
      
      return () => {
        window.removeEventListener('resize', handleResize);
        window.removeEventListener('mousemove', handleMoveEvent);
        window.removeEventListener('mouseup', handleUp);
        window.removeEventListener('touchmove', handleMoveEvent);
        window.removeEventListener('touchend', handleUp);
      };
    };
  }, []);

  return (
    <div className="w-full h-48 md:h-64 relative flex items-center justify-center cursor-grab active:cursor-grabbing">
      {loading && <div className="text-slate-600 animate-pulse text-xs tracking-widest">CARGANDO MOTOR...</div>}
      <div ref={mountRef} className="w-full h-full" />
    </div>
  );
};

export default CarAvatar;