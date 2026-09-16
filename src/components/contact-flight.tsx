'use client';

import { useEffect, useRef } from 'react';

export function ContactFlight() {
  const host = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = host.current;
    if (!element) return;
    let cancelled = false;
    let started = false;
    let visible = false;
    let dispose = () => {};
    let updateVisibility = () => {};

    async function initialize() {
      const THREE = await import('three');
      if (cancelled) return;
      let renderer: InstanceType<typeof THREE.WebGLRenderer>;
      try { renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true, powerPreference: 'low-power' }); }
      catch { return; }
      renderer.setPixelRatio(Math.min(devicePixelRatio, 1.5));
      renderer.setClearColor(0x000000, 0);
      renderer.outputColorSpace = THREE.SRGBColorSpace;
      renderer.toneMapping = THREE.ACESFilmicToneMapping;
      element!.appendChild(renderer.domElement);

      const scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(32, 1, 0.1, 30);
      camera.position.set(4, 5.3, 7);
      camera.lookAt(0, 0, 0);
      camera.rotateZ(-0.48);
      scene.add(new THREE.HemisphereLight(0xf8ffe6, 0x263826, 2.3));
      const light = new THREE.DirectionalLight(0xffffff, 2.4);
      light.position.set(0, 6, 4); scene.add(light);
      const plane = new THREE.Group();
      plane.rotation.set(0.06, -0.25, 0.12);
      scene.add(plane);
      const geometries: InstanceType<typeof THREE.BufferGeometry>[] = [];
      const materials: InstanceType<typeof THREE.Material>[] = [];
      const nose = [2.7, 0.05, 0];
      const left = [-1.7, 0.14, 1.85];
      const right = [-1.7, 0.14, -1.85];
      const foldLeft = [-0.85, 0.04, 0.29];
      const foldRight = [-0.85, 0.04, -0.29];
      const keel = [-1.5, -0.72, 0];
      function facet(points: number[][], color: string) {
        const geometry = new THREE.BufferGeometry();
        geometry.setAttribute('position', new THREE.Float32BufferAttribute(points.flat(), 3));
        geometry.computeVertexNormals(); geometries.push(geometry);
        const material = new THREE.MeshStandardMaterial({ color, side: THREE.DoubleSide, roughness: 0.72, metalness: 0.04 });
        materials.push(material); plane.add(new THREE.Mesh(geometry, material));
      }
      facet([nose, foldLeft, left], '#c3ef7e');
      facet([nose, right, foldRight], '#a8c383');
      facet([nose, keel, foldLeft], '#657759');
      facet([nose, foldRight, keel], '#d8e5c9');
      // Fine fold edges give the paper visible thickness without heavy geometry.
      const edgeGeometry = new THREE.BufferGeometry().setFromPoints([
        new THREE.Vector3(...left), new THREE.Vector3(...nose),
        new THREE.Vector3(...nose), new THREE.Vector3(...right),
        new THREE.Vector3(...foldLeft), new THREE.Vector3(...nose),
        new THREE.Vector3(...nose), new THREE.Vector3(...foldRight),
      ]);
      geometries.push(edgeGeometry);
      const edgeMaterial = new THREE.LineBasicMaterial({ color: '#edf0e6', transparent: true, opacity: 0.35 });
      materials.push(edgeMaterial); plane.add(new THREE.LineSegments(edgeGeometry, edgeMaterial));
      const motion = matchMedia('(prefers-reduced-motion: reduce)');
      let lost = false;
      let x = 0, y = 0, targetX = 0, targetY = 0;
      function render() {
        if (lost) return;
        x += (targetX - x) * 0.09; y += (targetY - y) * 0.09;
        plane.rotation.y = -0.25 + x * 0.45;
        plane.rotation.x = 0.06 + y * 0.28;
        plane.rotation.z = 0.12 - x * 0.12;
        plane.position.y = -y * 0.16;
        renderer.render(scene, camera);
        if (Math.abs(targetX - x) + Math.abs(targetY - y) < 0.001) renderer.setAnimationLoop(null);
      }
      function wake() {
        renderer.setAnimationLoop(null);
        if (!visible || document.hidden || lost) return;
        if (motion.matches) { x = y = targetX = targetY = 0; render(); }
        else renderer.setAnimationLoop(render);
      }
      function resize() {
        const { width, height } = element!.getBoundingClientRect();
        renderer.setSize(width, height); camera.aspect = width / Math.max(1, height); camera.updateProjectionMatrix(); render();
      }
      function move(event: PointerEvent) {
        if (motion.matches || event.pointerType !== 'mouse') return;
        const rect = element!.getBoundingClientRect();
        targetX = (event.clientX - rect.left) / rect.width - 0.5;
        targetY = (event.clientY - rect.top) / rect.height - 0.5;
        wake();
      }
      function reset() { targetX = targetY = 0; wake(); }
      function contextLost(event: Event) { event.preventDefault(); lost = true; renderer.setAnimationLoop(null); element!.removeAttribute('data-ready'); }
      const resizeObserver = new ResizeObserver(resize); resizeObserver.observe(element!);
      element!.addEventListener('pointermove', move); element!.addEventListener('pointerleave', reset);
      motion.addEventListener('change', wake); document.addEventListener('visibilitychange', wake);
      renderer.domElement.addEventListener('webglcontextlost', contextLost);
      updateVisibility = wake;
      resize(); element!.dataset.ready = 'true';
      if (!motion.matches) { x = -0.6; y = 0.5; }
      wake();
      dispose = () => {
        renderer.setAnimationLoop(null); resizeObserver.disconnect();
        element!.removeEventListener('pointermove', move); element!.removeEventListener('pointerleave', reset);
        motion.removeEventListener('change', wake); document.removeEventListener('visibilitychange', wake);
        renderer.domElement.removeEventListener('webglcontextlost', contextLost);
        geometries.forEach(geometry => geometry.dispose()); materials.forEach(material => material.dispose());
        renderer.dispose(); renderer.domElement.remove(); element!.removeAttribute('data-ready');
      };
    }

    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible && !started) { started = true; initialize().catch(() => {}); }
      updateVisibility();
    }, { rootMargin: '100px' });
    observer.observe(element);
    return () => { cancelled = true; observer.disconnect(); dispose(); };
  }, []);

  return <div className="contact-flight" aria-hidden="true">
    <svg className="flight-trail" viewBox="0 0 420 320" fill="none"><path d="M20 262C84 310 145 261 112 229C80 198 49 245 100 262C162 282 195 223 240 201"/><circle cx="20" cy="262" r="3"/></svg>
    <div className="flight-model" ref={host}>
      <svg className="flight-fallback" viewBox="0 0 420 320"><path fill="#a8c383" d="M75 125L350 75 240 205 205 155Z"/><path fill="#c3ef7e" d="M350 75L125 225 140 155 75 125Z"/><path fill="#657759" d="M140 155L125 225 185 186 350 75Z"/><path fill="#d8e5c9" d="M350 75L185 186 240 205Z"/></svg>
    </div>
    <span className="flight-caption">PRÓXIMA PARADA: SUA IDEIA NO AR <span>↗</span></span>
  </div>;
}
