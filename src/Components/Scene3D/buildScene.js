import * as THREE from 'three';

const C = {
  teal: 0x17505f, mid: 0x2b7585, cream: 0xf8ecd8, coral: 0xff7a59, gold: 0xffc145,
  mint: 0x5fd6b4, sky: 0x9ad9ea, ink: 0x0a2129,
};

/**
 * A toy model of the kind of system Ashish builds: requests leave a browser,
 * pass identity, reach services, stream through Kafka and land in storage.
 * Returns { dispose }. `labels` maps a part name to the DOM node that names it.
 */
export default function buildScene(canvas, labels, still) {
  const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.75));
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.outputEncoding = THREE.sRGBEncoding;

  const scene = new THREE.Scene();
  const camera = new THREE.OrthographicCamera(-8, 8, 6, -6, 0.1, 100);
  camera.position.set(14, 12.5, 14);
  camera.lookAt(0, 0.3, 0);
  scene.add(new THREE.HemisphereLight(0xfff4e0, 0x4d8c99, 0.8));
  const sun = new THREE.DirectionalLight(0xffe9cc, 0.75);
  sun.position.set(3, 14, 9);
  sun.castShadow = true;
  sun.shadow.mapSize.set(1024, 1024);
  Object.assign(sun.shadow.camera, { left: -9, right: 9, top: 9, bottom: -9 });
  sun.shadow.normalBias = 0.04;
  scene.add(sun);

  const world = new THREE.Group();
  scene.add(world);

  const mats = {};
  const mat = (color) => mats[color]
    || (mats[color] = new THREE.MeshStandardMaterial({ color: new THREE.Color(color).convertSRGBToLinear(), roughness: 0.75 }));
  const mesh = (geo, color, x, y, z, parent) => {
    const m = new THREE.Mesh(geo, mat(color));
    m.position.set(x, y, z);
    m.castShadow = true;
    m.receiveShadow = true;
    parent.add(m);
    return m;
  };
  const slab = (w, h, d, r = 0.18) => {
    const s = new THREE.Shape();
    const a = w / 2 - r; const b = d / 2 - r;
    s.absarc(a, b, r, 0, Math.PI / 2);
    s.absarc(-a, b, r, Math.PI / 2, Math.PI);
    s.absarc(-a, -b, r, Math.PI, Math.PI * 1.5);
    s.absarc(a, -b, r, Math.PI * 1.5, Math.PI * 2);
    const g = new THREE.ExtrudeGeometry(s, { depth: h, bevelEnabled: false, curveSegments: 8 });
    g.rotateX(-Math.PI / 2);
    return g;
  };

  mesh(slab(12, 0.5, 9.4, 0.9), C.mid, 0, -0.5, 0, world);
  mesh(slab(11.4, 0.45, 8.8, 0.9), C.teal, 0, -0.95, 0, world);

  const parts = {};
  const part = (name, x, z, top) => {
    const g = new THREE.Group();
    g.position.set(x, 0, z);
    g.userData = { top, lift: 0 };
    world.add(g);
    parts[name] = g;
    return g;
  };

  // Browser window
  const ui = part('ui', -4.1, 2.5, 2.6);
  mesh(slab(1.9, 0.18, 1.3), C.coral, 0, 0, 0, ui);
  const screen = new THREE.Group();
  screen.position.set(0, 1.3, 0);
  screen.rotation.y = Math.PI / 5;
  ui.add(screen);
  mesh(new THREE.BoxGeometry(2.3, 1.7, 0.2), C.cream, 0, 0, 0, screen);
  mesh(new THREE.BoxGeometry(2.04, 1.2, 0.06), C.ink, 0, -0.14, 0.1, screen);
  [[C.coral, 1.2, 0.2], [C.sky, 0.8, -0.08], [C.gold, 1.4, -0.36]].forEach(([c, w, y]) =>
    mesh(new THREE.BoxGeometry(w, 0.13, 0.05), c, -0.85 + w / 2, y, 0.14, screen));
  [C.coral, C.gold, C.mint].forEach((c, i) =>
    mesh(new THREE.SphereGeometry(0.07, 12, 12), c, -0.95 + i * 0.22, 0.66, 0.11, screen));

  // Identity: padlock
  const auth = part('auth', -3.5, -2.1, 3);
  mesh(slab(2, 0.2, 2), C.sky, 0, 0, 0, auth);
  mesh(slab(1.6, 1.3, 1), C.gold, 0, 0.2, 0, auth);
  const shackle = mesh(new THREE.TorusGeometry(0.5, 0.14, 12, 28, Math.PI), C.cream, 0, 1.85, 0, auth);
  [-0.5, 0.5].forEach((x) => mesh(new THREE.CylinderGeometry(0.14, 0.14, 0.4, 14), C.cream, x, 1.67, 0, auth));
  mesh(new THREE.CylinderGeometry(0.17, 0.17, 0.08, 18), C.ink, 0, 0.98, 0.52, auth).rotation.x = Math.PI / 2;
  mesh(new THREE.BoxGeometry(0.12, 0.36, 0.06), C.ink, 0, 0.74, 0.53, auth);

  // Services: blocks that breathe
  const svc = part('services', 0.2, -2.4, 2.7);
  mesh(slab(3, 0.2, 2.4), C.mint, 0, 0, 0, svc);
  const cubes = [[-0.85, 0.5, 1.5, C.cream], [0, -0.45, 2.1, C.coral], [0.85, 0.45, 1.1, C.gold], [-0.85, -0.6, 0.9, C.sky], [0.9, -0.6, 1.6, C.cream], [0, 0.6, 0.8, C.mid]]
    .map(([x, z, h, c]) => {
      const m = mesh(slab(0.72, 1, 0.72, 0.1), c, x, 0.2, z, svc);
      m.scale.y = h;
      m.userData.h = h;
      return m;
    });

  // Kafka: three partition belts
  const kafka = part('kafka', 1.5, 2.1, 1.3);
  const belts = [-0.95, 0, 0.95];
  belts.forEach((z) => {
    mesh(slab(5.4, 0.42, 0.7, 0.3), C.cream, 0, 0, z, kafka);
    mesh(slab(5.1, 0.04, 0.44, 0.2), C.ink, 0, 0.42, z, kafka);
  });

  // Storage: drums
  const db = part('data', 4.3, -2.2, 3);
  mesh(slab(2, 0.2, 2), C.cream, 0, 0, 0, db);
  [C.coral, C.gold, C.coral].forEach((c, i) =>
    mesh(new THREE.CylinderGeometry(0.8, 0.8, 0.66, 36), c, 0, 0.57 + i * 0.78, 0, db));

  // Traffic
  const route = (pts) => new THREE.CatmullRomCurve3(pts.map((p) => new THREE.Vector3(...p)), false, 'catmullrom', 0.2);
  const packetGeo = slab(0.3, 0.2, 0.3, 0.06);
  const packets = [];
  const flow = (curve, n, speed, colors) => {
    for (let i = 0; i < n; i += 1) {
      packets.push({ m: mesh(packetGeo, colors[i % colors.length], 0, 0, 0, world), curve, at: i / n, speed });
    }
  };
  flow(route([[-4.1, 0.1, 1.6], [-4.4, 0.1, 0.3], [-3.6, 0.1, -0.9]]), 3, 0.28, [C.coral]);
  flow(route([[-2.5, 0.1, -2], [-1.9, 0.1, -2.2], [-1.2, 0.1, -2.2]]), 2, 0.3, [C.mint]);
  belts.forEach((z, i) => flow(
    route([[0, 0.1, -1.1], [-1.4, 0.3, 0.1], [-0.9, 0.5, 2.1 + z], [1.5, 0.5, 2.1 + z], [3.9, 0.5, 2.1 + z], [4.9, 0.3, 0.6], [4.3, 0.1, -1.1]]),
    8, 0.085 + i * 0.012, [C.gold, C.coral, C.mint]));

  let width = 0; let height = 0;
  const resize = () => {
    width = canvas.clientWidth; height = canvas.clientHeight;
    if (!width || !height) return;
    renderer.setSize(width, height, false);
    const aspect = width / height;
    const half = Math.max(5.5, 8.5 / aspect);
    Object.assign(camera, { left: -half * aspect, right: half * aspect, top: half, bottom: -half });
    camera.updateProjectionMatrix();
  };

  const pointer = { x: 0, y: 0 };
  const onMove = (e) => {
    pointer.x = e.clientX / window.innerWidth - 0.5;
    pointer.y = e.clientY / window.innerHeight - 0.5;
  };

  const spot = new THREE.Vector3();
  const draw = (time) => {
    world.rotation.y += (pointer.x * 0.55 - world.rotation.y) * 0.06;
    world.rotation.x += (pointer.y * 0.14 - world.rotation.x) * 0.06;
    world.position.y = Math.sin(time * 0.8) * 0.12;
    shackle.position.y = 1.85 + Math.max(0, Math.sin(time * 2)) * 0.1;
    cubes.forEach((m, i) => { m.scale.y = m.userData.h * (1 + 0.16 * Math.sin(time * 1.7 + i * 1.3)); });
    packets.forEach((p) => {
      p.curve.getPointAt((p.at + time * p.speed) % 1, p.m.position);
    });
    world.updateMatrixWorld();
    Object.keys(parts).forEach((name) => {
      const g = parts[name];
      spot.set(0, g.userData.top, 0).applyMatrix4(g.matrixWorld).project(camera);
      const el = labels[name];
      if (el) el.style.transform = `translate(${(spot.x + 1) / 2 * width}px, ${(1 - spot.y) / 2 * height}px) translate(-50%, -100%)`;
    });
    renderer.render(scene, camera);
  };

  let frame = 0; let visible = true;
  const loop = (ms) => {
    frame = 0;
    draw(ms / 1000);
    if (visible && !still) frame = requestAnimationFrame(loop);
  };
  const wake = () => { if (!frame) frame = requestAnimationFrame(loop); };
  const onResize = () => { resize(); wake(); };
  const watcher = window.IntersectionObserver && new IntersectionObserver(([e]) => {
    visible = e.isIntersecting;
    if (visible) wake();
  });
  if (watcher) watcher.observe(canvas);
  window.addEventListener('resize', onResize);
  if (!still) window.addEventListener('pointermove', onMove);
  onResize();

  return {
    dispose() {
      visible = false;
      cancelAnimationFrame(frame);
      if (watcher) watcher.disconnect();
      window.removeEventListener('resize', onResize);
      window.removeEventListener('pointermove', onMove);
      scene.traverse((o) => { if (o.geometry) o.geometry.dispose(); });
      Object.values(mats).forEach((m) => m.dispose());
      renderer.dispose();
    },
  };
}
