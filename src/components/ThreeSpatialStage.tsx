import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';

export interface SlideScenePreset {
  cameraPos: [number, number, number];
  sculpturePos: [number, number, number];
  sculptureRot: [number, number, number];
  primaryHex: number;
  secondaryHex: number;
  scale: number;
}

export const SLIDE_SCENE_PRESETS: SlideScenePreset[] = [
  // Slide 0: Overview — Indigo + Cyan
  {
    cameraPos: [0, 0.15, 7.6],
    sculpturePos: [2.25, 0.05, -0.3],
    sculptureRot: [0.25, 0.4, 0.1],
    primaryHex: 0x6366f1,
    secondaryHex: 0x06b6d4,
    scale: 1.0,
  },
  // Slide 1: Impact & Tech — Emerald + Cyan
  {
    cameraPos: [-0.4, 0.35, 7.1],
    sculpturePos: [2.4, -0.1, -0.1],
    sculptureRot: [0.55, 1.3, -0.15],
    primaryHex: 0x10b981,
    secondaryHex: 0x22d3ee,
    scale: 1.06,
  },
  // Slide 2: Career Experience — Indigo + Amber
  {
    cameraPos: [0.45, -0.1, 7.4],
    sculpturePos: [2.5, 0.15, -0.4],
    sculptureRot: [-0.3, 2.2, 0.2],
    primaryHex: 0x818cf8,
    secondaryHex: 0xf59e0b,
    scale: 0.96,
  },
  // Slide 3: Tech & Dev Stack — Cyan + Violet
  {
    cameraPos: [-0.2, 0.25, 6.8],
    sculpturePos: [2.2, 0.0, 0.1],
    sculptureRot: [0.7, 3.1, -0.25],
    primaryHex: 0x06b6d4,
    secondaryHex: 0xa855f7,
    scale: 1.1,
  },
  // Slide 4: Credentials & Connect — Emerald + Indigo
  {
    cameraPos: [0.15, 0.1, 7.3],
    sculpturePos: [2.1, -0.05, -0.2],
    sculptureRot: [0.15, 4.1, 0.18],
    primaryHex: 0x34d399,
    secondaryHex: 0x6366f1,
    scale: 1.02,
  },
];

interface ThreeSpatialStageProps {
  activeSlide: number;
  pointerNorm: { x: number; y: number };
  dragOffset: number;
}

// Pre-allocated math helpers outside render loop (Zero GC)
const _colorPrimary = new THREE.Color();
const _colorSecondary = new THREE.Color();
const _dummy = new THREE.Object3D();

function detectSoftwareGl(): boolean {
  try {
    const canvas = document.createElement('canvas');
    const gl = canvas.getContext('webgl2') || canvas.getContext('webgl');
    if (!gl) return true;
    const ext = gl.getExtension('WEBGL_debug_renderer_info');
    const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
    const gpu = String(gl.getParameter(param) || '');
    gl.getExtension('WEBGL_lose_context')?.loseContext();
    return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
  } catch {
    return true;
  }
}

export function ThreeSpatialStage({
  activeSlide,
  pointerNorm,
  dragOffset,
}: ThreeSpatialStageProps) {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const stateRef = useRef({
    activeSlide,
    pointerNorm,
    dragOffset,
  });
  const [webglUnavailable, setWebglUnavailable] = useState(false);

  useEffect(() => {
    stateRef.current = { activeSlide, pointerNorm, dragOffset };
  }, [activeSlide, pointerNorm, dragOffset]);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const isSoftwareGl = detectSoftwareGl();
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: !isSoftwareGl,
        alpha: false,
        powerPreference: 'high-performance',
      });
    } catch {
      setWebglUnavailable(true);
      return;
    }

    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;
    renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, 2));
    renderer.setSize(container.clientWidth || window.innerWidth, container.clientHeight || window.innerHeight);
    renderer.domElement.style.display = 'block';
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x060a14);
    scene.fog = new THREE.FogExp2(0x060a14, 0.048);

    const camera = new THREE.PerspectiveCamera(
      46,
      (container.clientWidth || window.innerWidth) / (container.clientHeight || window.innerHeight),
      0.1,
      100
    );
    camera.position.set(0, 0.15, 7.6);

    // Studio environment map for crisp metallic & crystalline reflections
    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    const roomEnv = new RoomEnvironment();
    const envTarget = pmremGenerator.fromScene(roomEnv, 0.04);
    scene.environment = envTarget.texture;
    roomEnv.dispose();
    pmremGenerator.dispose();

    // Three-point warm/cool lighting rig
    const hemiLight = new THREE.HemisphereLight(0x93c5fd, 0x0f172a, 0.85);
    scene.add(hemiLight);

    const keyLight = new THREE.DirectionalLight(0xffffff, 1.9);
    keyLight.position.set(5, 6, 5);
    scene.add(keyLight);

    const primaryPointLight = new THREE.PointLight(0x6366f1, 14, 24, 1.6);
    primaryPointLight.position.set(3.5, 2.2, 3.2);
    scene.add(primaryPointLight);

    const secondaryPointLight = new THREE.PointLight(0x06b6d4, 12, 22, 1.6);
    secondaryPointLight.position.set(-2.5, -2.0, 2.8);
    scene.add(secondaryPointLight);

    // Composite 3D Tech & Network Sculpture (THREE.Group)
    const nexusGroup = new THREE.Group();
    scene.add(nexusGroup);

    // 1. Inner Crystalline Polyhedron Core
    const coreGeo = new THREE.OctahedronGeometry(0.95, 1);
    const coreMat = new THREE.MeshPhysicalMaterial({
      color: 0x1e293b,
      emissive: 0x6366f1,
      emissiveIntensity: 0.45,
      metalness: 0.25,
      roughness: 0.12,
      clearcoat: 1.0,
      clearcoatRoughness: 0.08,
      iridescence: 0.85,
      iridescenceIOR: 1.35,
      flatShading: true,
    });
    const coreMesh = new THREE.Mesh(coreGeo, coreMat);
    nexusGroup.add(coreMesh);

    // 2. Outer Geodesic Wireframe Lattice
    const latticeGeo = new THREE.IcosahedronGeometry(1.62, 1);
    const latticeMat = new THREE.MeshStandardMaterial({
      color: 0x38bdf8,
      emissive: 0x06b6d4,
      emissiveIntensity: 0.35,
      wireframe: true,
      metalness: 0.85,
      roughness: 0.22,
      transparent: true,
      opacity: 0.65,
    });
    const latticeMesh = new THREE.Mesh(latticeGeo, latticeMat);
    nexusGroup.add(latticeMesh);

    // 3. Instanced Vertex Nodes on the Lattice
    const posAttr = latticeGeo.attributes.position;
    const uniqueVertices: THREE.Vector3[] = [];
    for (let i = 0; i < posAttr.count; i++) {
      const vx = posAttr.getX(i);
      const vy = posAttr.getY(i);
      const vz = posAttr.getZ(i);
      const exists = uniqueVertices.some(
        (v) => Math.abs(v.x - vx) < 0.01 && Math.abs(v.y - vy) < 0.01 && Math.abs(v.z - vz) < 0.01
      );
      if (!exists) {
        uniqueVertices.push(new THREE.Vector3(vx, vy, vz));
      }
    }

    const nodeGeo = new THREE.SphereGeometry(0.055, 12, 12);
    const nodeMat = new THREE.MeshStandardMaterial({
      color: 0xf8fafc,
      emissive: 0x22d3ee,
      emissiveIntensity: 0.75,
      metalness: 0.9,
      roughness: 0.15,
    });
    const vertexNodes = new THREE.InstancedMesh(nodeGeo, nodeMat, uniqueVertices.length);
    uniqueVertices.forEach((v, idx) => {
      _dummy.position.copy(v);
      const s = 0.88 + (idx % 4) * 0.1;
      _dummy.scale.setScalar(s);
      _dummy.updateMatrix();
      vertexNodes.setMatrixAt(idx, _dummy.matrix);
    });
    vertexNodes.instanceMatrix.needsUpdate = true;
    vertexNodes.computeBoundingSphere();
    nexusGroup.add(vertexNodes);

    // 4. Dual Tilted Gyroscopic Orbital Rings
    const ring1Geo = new THREE.TorusGeometry(2.25, 0.022, 16, 96);
    const ring1Mat = new THREE.MeshStandardMaterial({
      color: 0xcbd5e1,
      emissive: 0x6366f1,
      emissiveIntensity: 0.3,
      metalness: 0.92,
      roughness: 0.16,
    });
    const ring1 = new THREE.Mesh(ring1Geo, ring1Mat);
    ring1.rotation.set(Math.PI / 3, 0.25, 0);
    nexusGroup.add(ring1);

    const ring2Geo = new THREE.TorusGeometry(2.68, 0.016, 16, 96);
    const ring2Mat = new THREE.MeshStandardMaterial({
      color: 0x94a3b8,
      emissive: 0x06b6d4,
      emissiveIntensity: 0.35,
      metalness: 0.9,
      roughness: 0.2,
    });
    const ring2 = new THREE.Mesh(ring2Geo, ring2Mat);
    ring2.rotation.set(-Math.PI / 3.4, -0.4, 0.3);
    nexusGroup.add(ring2);

    // 5. Orbiting Instanced Data Packets
    const satelliteCount = 48;
    const satGeo = new THREE.OctahedronGeometry(0.065, 0);
    const satMat = new THREE.MeshStandardMaterial({
      color: 0xffffff,
      metalness: 0.75,
      roughness: 0.22,
    });
    const satellites = new THREE.InstancedMesh(satGeo, satMat, satelliteCount);
    const satData = Array.from({ length: satelliteCount }, (_, i) => {
      const phi = Math.acos(1 - (2 * (i + 0.5)) / satelliteCount);
      const theta = Math.PI * (1 + Math.sqrt(5)) * i;
      const radius = 2.95 + (i % 5) * 0.22;
      const scale = 0.8 + ((i * 7) % 5) * 0.12;
      const speed = 0.18 + (i % 4) * 0.06;
      return { phi, theta, radius, scale, speed };
    });

    satData.forEach((s, i) => {
      const c = i % 3 === 0 ? 0x22d3ee : i % 3 === 1 ? 0x818cf8 : 0x34d399;
      _colorPrimary.setHex(c);
      satellites.setColorAt(i, _colorPrimary);
      _dummy.position.setFromSphericalCoords(s.radius, s.phi, s.theta);
      _dummy.scale.setScalar(s.scale);
      _dummy.updateMatrix();
      satellites.setMatrixAt(i, _dummy.matrix);
    });
    if (satellites.instanceColor) satellites.instanceColor.needsUpdate = true;
    satellites.instanceMatrix.needsUpdate = true;
    satellites.frustumCulled = false;
    nexusGroup.add(satellites);

    // 6. Ambient Depth Particle Field
    const starCount = 320;
    const starPositions = new Float32Array(starCount * 3);
    for (let i = 0; i < starCount; i++) {
      starPositions[i * 3] = (Math.random() - 0.5) * 22;
      starPositions[i * 3 + 1] = (Math.random() - 0.5) * 14;
      starPositions[i * 3 + 2] = -2 - Math.random() * 12;
    }
    const starGeo = new THREE.BufferGeometry();
    starGeo.setAttribute('position', new THREE.BufferAttribute(starPositions, 3));
    const starMat = new THREE.PointsMaterial({
      color: 0x94a3b8,
      size: 0.045,
      transparent: true,
      opacity: 0.65,
      sizeAttenuation: true,
    });
    const starField = new THREE.Points(starGeo, starMat);
    scene.add(starField);

    if (!isSoftwareGl) {
      renderer.compile(scene, camera);
    }

    // Smooth responsive sizing
    const handleResize = () => {
      if (!container) return;
      const w = container.clientWidth || window.innerWidth;
      const h = container.clientHeight || window.innerHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener('resize', handleResize);

    // WebGL context loss guard
    const handleContextLost = (event: Event) => {
      event.preventDefault();
    };
    const handleContextRestored = () => {
      handleResize();
    };
    renderer.domElement.addEventListener('webglcontextlost', handleContextLost);
    renderer.domElement.addEventListener('webglcontextrestored', handleContextRestored);

    let frameId = 0;
    let disposed = false;
    const clock = new THREE.Clock();

    function afterDraw(cb: () => void) {
      const gl = renderer.getContext() as WebGL2RenderingContext;
      const sync = gl.fenceSync ? gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0) : null;
      gl.flush();
      if (!sync) {
        frameId = window.setTimeout(cb, 80);
        return;
      }
      const poll = () => {
        if (disposed) return;
        const state = gl.getSyncParameter(sync, gl.SYNC_STATUS);
        if (state === gl.UNSIGNALED) {
          frameId = window.setTimeout(poll, 5);
        } else {
          gl.deleteSync(sync);
          frameId = window.setTimeout(cb, 80);
        }
      };
      frameId = window.setTimeout(poll, 5);
    }

    const tick = () => {
      if (disposed) return;
      const delta = Math.min(clock.getDelta(), 0.1);
      const elapsed = clock.getElapsedTime();
      const { activeSlide: slideIdx, pointerNorm: ptr, dragOffset: drag } = stateRef.current;
      const preset = SLIDE_SCENE_PRESETS[slideIdx] ?? SLIDE_SCENE_PRESETS[0];

      const isMobile = (container.clientWidth || window.innerWidth) < 1024;
      const targetSculptureX = isMobile ? 0 : preset.sculpturePos[0];
      const targetSculptureY = isMobile ? 0.8 : preset.sculpturePos[1];
      const targetSculptureScale = isMobile ? preset.scale * 0.72 : preset.scale;

      // Damped camera parallax responding to pointer + horizontal drag gesture
      const camTargetX = preset.cameraPos[0] + ptr.x * 0.45 - drag * 0.0025;
      const camTargetY = preset.cameraPos[1] - ptr.y * 0.35;
      const camTargetZ = preset.cameraPos[2];

      camera.position.x = THREE.MathUtils.damp(camera.position.x, camTargetX, 4.5, delta);
      camera.position.y = THREE.MathUtils.damp(camera.position.y, camTargetY, 4.5, delta);
      camera.position.z = THREE.MathUtils.damp(camera.position.z, camTargetZ, 4.5, delta);
      camera.lookAt(targetSculptureX * 0.35, targetSculptureY * 0.35, 0);

      // Damped sculpture position, scale & rotation
      nexusGroup.position.x = THREE.MathUtils.damp(
        nexusGroup.position.x,
        targetSculptureX - drag * 0.003,
        5,
        delta
      );
      nexusGroup.position.y = THREE.MathUtils.damp(nexusGroup.position.y, targetSculptureY, 5, delta);
      nexusGroup.position.z = THREE.MathUtils.damp(
        nexusGroup.position.z,
        preset.sculpturePos[2],
        5,
        delta
      );

      const nextScale = THREE.MathUtils.damp(nexusGroup.scale.x, targetSculptureScale, 5, delta);
      nexusGroup.scale.setScalar(nextScale);

      const motionFactor = prefersReducedMotion ? 0 : 1;
      const targetRotX = preset.sculptureRot[0] + ptr.y * 0.25;
      const targetRotY = preset.sculptureRot[1] + ptr.x * 0.35 + elapsed * 0.14 * motionFactor;
      const targetRotZ = preset.sculptureRot[2];

      nexusGroup.rotation.x = THREE.MathUtils.damp(nexusGroup.rotation.x, targetRotX, 4, delta);
      nexusGroup.rotation.y = THREE.MathUtils.damp(nexusGroup.rotation.y, targetRotY, 4, delta);
      nexusGroup.rotation.z = THREE.MathUtils.damp(nexusGroup.rotation.z, targetRotZ, 4, delta);

      // Independent kinetic motion for inner core, lattice, rings, and satellites
      if (!prefersReducedMotion) {
        coreMesh.rotation.y -= delta * 0.35;
        coreMesh.rotation.x += delta * 0.2;
        latticeMesh.rotation.y += delta * 0.12;
        ring1.rotation.z += delta * 0.22;
        ring2.rotation.z -= delta * 0.18;
        starField.rotation.y = ptr.x * 0.04 + elapsed * 0.015;

        for (let i = 0; i < satelliteCount; i++) {
          const s = satData[i];
          const t = s.theta + elapsed * s.speed;
          _dummy.position.setFromSphericalCoords(s.radius, s.phi, t);
          _dummy.rotation.set(t, t * 0.7, 0);
          _dummy.scale.setScalar(s.scale);
          _dummy.updateMatrix();
          satellites.setMatrixAt(i, _dummy.matrix);
        }
        satellites.instanceMatrix.needsUpdate = true;
      }

      // Smoothly morph vibrant accent colors per slide
      _colorPrimary.setHex(preset.primaryHex);
      _colorSecondary.setHex(preset.secondaryHex);

      primaryPointLight.color.lerp(_colorPrimary, 1 - Math.exp(-4 * delta));
      secondaryPointLight.color.lerp(_colorSecondary, 1 - Math.exp(-4 * delta));
      coreMat.emissive.lerp(_colorPrimary, 1 - Math.exp(-4 * delta));
      latticeMat.color.lerp(_colorSecondary, 1 - Math.exp(-4 * delta));
      latticeMat.emissive.lerp(_colorSecondary, 1 - Math.exp(-4 * delta));
      nodeMat.emissive.lerp(_colorSecondary, 1 - Math.exp(-4 * delta));
      ring1Mat.emissive.lerp(_colorPrimary, 1 - Math.exp(-4 * delta));
      ring2Mat.emissive.lerp(_colorSecondary, 1 - Math.exp(-4 * delta));

      renderer.render(scene, camera);

      if (isSoftwareGl) {
        afterDraw(tick);
      } else {
        frameId = requestAnimationFrame(tick);
      }
    };

    tick();

    return () => {
      disposed = true;
      cancelAnimationFrame(frameId);
      clearTimeout(frameId);
      window.removeEventListener('resize', handleResize);
      renderer.domElement.removeEventListener('webglcontextlost', handleContextLost);
      renderer.domElement.removeEventListener('webglcontextrestored', handleContextRestored);

      coreGeo.dispose();
      coreMat.dispose();
      latticeGeo.dispose();
      latticeMat.dispose();
      nodeGeo.dispose();
      nodeMat.dispose();
      ring1Geo.dispose();
      ring1Mat.dispose();
      ring2Geo.dispose();
      ring2Mat.dispose();
      satGeo.dispose();
      satMat.dispose();
      starGeo.dispose();
      starMat.dispose();
      envTarget.dispose();
      renderer.dispose();

      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div
      ref={mountRef}
      aria-hidden="true"
      className="fixed inset-0 z-0 pointer-events-none overflow-hidden"
    >
      {webglUnavailable && (
        <div className="w-full h-full bg-gradient-to-br from-[#060A14] via-[#0F172A] to-[#1E1B4B]" />
      )}
    </div>
  );
}
