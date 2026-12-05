import { useCallback, useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";
import {
  Pause,
  Play,
  Plus,
  RotateCcw,
  RotateCw,
  X,
  ZoomIn,
  ZoomOut,
} from "lucide-react";
import { useCart } from "../../hooks/useCart";
import { useDialogFocus } from "../../hooks/useDialogFocus";
import { formatPrice, formatUselessness } from "../../utils/formatters";
import { prefersReducedMotion } from "../../utils/gsapConfig";
import { Badge } from "./Badge";
import { Button } from "./Button";
import { LuxuryVisual } from "./LuxuryVisual";

const INITIAL_CAM_POS = new THREE.Vector3(0, 0.65, 3.6);
const INITIAL_TARGET = new THREE.Vector3(0, -0.15, 0);

function isWebGLAvailable() {
  try {
    const canvas = document.createElement("canvas");
    return Boolean(
      window.WebGLRenderingContext &&
        (canvas.getContext("webgl2") || canvas.getContext("webgl"))
    );
  } catch {
    return false;
  }
}

function createLabelTexture(text, subtext = "USELESS™") {
  const canvas = document.createElement("canvas");
  canvas.width = 512;
  canvas.height = 256;
  const ctx = canvas.getContext("2d");

  ctx.fillStyle = "#F4F0E8";
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  ctx.strokeStyle = "#B69A65";
  ctx.lineWidth = 4;
  ctx.strokeRect(16, 16, canvas.width - 32, canvas.height - 32);

  ctx.fillStyle = "#858477";
  ctx.font = "700 20px Manrope, sans-serif";
  ctx.textAlign = "center";
  ctx.fillText(subtext, canvas.width / 2, 86);

  ctx.fillStyle = "#171713";
  ctx.font = "800 44px Manrope, sans-serif";
  ctx.fillText(text, canvas.width / 2, 152);

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  return texture;
}

function buildProductModel(productId) {
  const group = new THREE.Group();
  const disposables = [];
  const track = (obj) => {
    disposables.push(obj);
    return obj;
  };
  const enableShadow = (mesh) => {
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    return mesh;
  };

  // Travertine studio plinth
  const plinthGeo = track(new THREE.CylinderGeometry(1.6, 1.68, 0.14, 48));
  const plinthMat = track(
    new THREE.MeshStandardMaterial({
      color: 0xe2d9c8,
      roughness: 0.85,
      metalness: 0.04,
    })
  );
  const plinth = new THREE.Mesh(plinthGeo, plinthMat);
  plinth.position.y = -1.05;
  plinth.receiveShadow = true;
  group.add(plinth);

  if (productId === "USL-001") {
    const glassMat = track(
      new THREE.MeshPhysicalMaterial({
        color: 0xf7f5ef,
        transparent: true,
        opacity: 0.54,
        roughness: 0.08,
        metalness: 0.04,
        reflectivity: 0.92,
        clearcoat: 1.0,
      })
    );
    const body = enableShadow(
      new THREE.Mesh(
        track(new THREE.CylinderGeometry(0.55, 0.55, 1.35, 40)),
        glassMat
      )
    );
    body.position.y = -0.25;
    group.add(body);

    const shoulder = enableShadow(
      new THREE.Mesh(
        track(new THREE.CylinderGeometry(0.22, 0.55, 0.35, 40)),
        glassMat
      )
    );
    shoulder.position.y = 0.6;
    group.add(shoulder);

    const neck = enableShadow(
      new THREE.Mesh(
        track(new THREE.CylinderGeometry(0.2, 0.22, 0.32, 32)),
        glassMat
      )
    );
    neck.position.y = 0.92;
    group.add(neck);

    const cork = enableShadow(
      new THREE.Mesh(
        track(new THREE.CylinderGeometry(0.18, 0.16, 0.26, 24)),
        track(new THREE.MeshStandardMaterial({ color: 0xb58d63, roughness: 0.9 }))
      )
    );
    cork.position.y = 1.14;
    group.add(cork);

    const labelTex = track(createLabelTexture("SILENCE", "USL-001"));
    const label = new THREE.Mesh(
      track(new THREE.CylinderGeometry(0.558, 0.558, 0.58, 40, 1, true, -0.9, 1.8)),
      track(new THREE.MeshStandardMaterial({ map: labelTex, roughness: 0.6 }))
    );
    label.position.y = -0.25;
    group.add(label);
  } else if (productId === "USL-002") {
    const aluMat = track(
      new THREE.MeshStandardMaterial({
        color: 0xd4d2cc,
        metalness: 0.85,
        roughness: 0.24,
      })
    );
    const brassMat = track(
      new THREE.MeshStandardMaterial({
        color: 0xb69a65,
        metalness: 0.88,
        roughness: 0.2,
      })
    );
    const body = enableShadow(
      new THREE.Mesh(
        track(new THREE.CylinderGeometry(0.52, 0.52, 1.5, 48)),
        aluMat
      )
    );
    body.position.y = -0.2;
    group.add(body);

    const cap = enableShadow(
      new THREE.Mesh(
        track(new THREE.CylinderGeometry(0.53, 0.53, 0.28, 48)),
        brassMat
      )
    );
    cap.position.y = 0.68;
    group.add(cap);

    const labelTex = track(createLabelTexture("PREMIUM AIR", "USL-002"));
    const label = new THREE.Mesh(
      track(new THREE.CylinderGeometry(0.526, 0.526, 0.55, 48, 1, true, -0.9, 1.8)),
      track(new THREE.MeshStandardMaterial({ map: labelTex, roughness: 0.5 }))
    );
    label.position.y = -0.2;
    group.add(label);
  } else if (productId === "USL-003") {
    const clearMat = track(
      new THREE.MeshPhysicalMaterial({
        color: 0xf4f0e8,
        transparent: true,
        opacity: 0.3,
        roughness: 0.1,
        metalness: 0.05,
        clearcoat: 1.0,
        side: THREE.DoubleSide,
      })
    );
    const shaftMat = track(
      new THREE.MeshPhysicalMaterial({
        color: 0xe5e0d5,
        transparent: true,
        opacity: 0.68,
        roughness: 0.15,
      })
    );
    const canopy = enableShadow(
      new THREE.Mesh(
        track(new THREE.SphereGeometry(1.05, 24, 16, 0, Math.PI * 2, 0, Math.PI * 0.42)),
        clearMat
      )
    );
    canopy.position.y = 0.05;
    group.add(canopy);

    const shaft = enableShadow(
      new THREE.Mesh(
        track(new THREE.CylinderGeometry(0.035, 0.035, 1.85, 20)),
        shaftMat
      )
    );
    shaft.position.y = 0.12;
    group.add(shaft);

    const handle = enableShadow(
      new THREE.Mesh(
        track(new THREE.TorusGeometry(0.16, 0.04, 16, 28, Math.PI)),
        shaftMat
      )
    );
    handle.rotation.z = Math.PI;
    handle.position.set(0.16, -0.8, 0);
    group.add(handle);
  } else if (productId === "USL-004") {
    const coverMat = track(
      new THREE.MeshStandardMaterial({ color: 0xf4f0e8, roughness: 0.9 })
    );
    const pagesMat = track(
      new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.75 })
    );
    const spineMat = track(
      new THREE.MeshStandardMaterial({ color: 0x25251f, roughness: 0.7 })
    );
    const brassMat = track(
      new THREE.MeshStandardMaterial({
        color: 0xb69a65,
        metalness: 0.85,
        roughness: 0.25,
      })
    );

    const coverBottom = enableShadow(
      new THREE.Mesh(track(new THREE.BoxGeometry(1.25, 0.06, 1.65)), coverMat)
    );
    coverBottom.position.y = -0.3;
    group.add(coverBottom);

    const pages = enableShadow(
      new THREE.Mesh(track(new THREE.BoxGeometry(1.18, 0.2, 1.58)), pagesMat)
    );
    pages.position.set(0.02, -0.17, 0);
    group.add(pages);

    const coverTop = enableShadow(
      new THREE.Mesh(track(new THREE.BoxGeometry(1.25, 0.06, 1.65)), coverMat)
    );
    coverTop.position.y = -0.04;
    group.add(coverTop);

    const spine = enableShadow(
      new THREE.Mesh(track(new THREE.BoxGeometry(0.12, 0.32, 1.66)), spineMat)
    );
    spine.position.set(-0.6, -0.17, 0);
    group.add(spine);

    const bookmark = enableShadow(
      new THREE.Mesh(track(new THREE.BoxGeometry(0.08, 0.02, 0.55)), brassMat)
    );
    bookmark.position.set(0.2, -0.17, 0.92);
    group.add(bookmark);
  } else if (productId === "USL-005") {
    const ivoryMat = track(
      new THREE.MeshStandardMaterial({ color: 0xf4f0e8, roughness: 0.6 })
    );
    const interiorMat = track(
      new THREE.MeshStandardMaterial({ color: 0x25251f, roughness: 0.9 })
    );
    const ribbonMat = track(
      new THREE.MeshStandardMaterial({
        color: 0x73765b,
        roughness: 0.5,
        metalness: 0.15,
      })
    );
    const brassMat = track(
      new THREE.MeshStandardMaterial({
        color: 0xb69a65,
        metalness: 0.85,
        roughness: 0.25,
      })
    );

    const floor = enableShadow(
      new THREE.Mesh(track(new THREE.BoxGeometry(1.4, 0.08, 1.4)), ivoryMat)
    );
    floor.position.y = -0.65;
    group.add(floor);

    [
      [1.4, 0.65, 0.08, 0, -0.32, 0.66],
      [1.4, 0.65, 0.08, 0, -0.32, -0.66],
      [0.08, 0.65, 1.24, -0.66, -0.32, 0],
      [0.08, 0.65, 1.24, 0.66, -0.32, 0],
    ].forEach(([w, h, d, x, y, z]) => {
      const wall = enableShadow(
        new THREE.Mesh(track(new THREE.BoxGeometry(w, h, d)), ivoryMat)
      );
      wall.position.set(x, y, z);
      group.add(wall);
    });

    const velvet = new THREE.Mesh(
      track(new THREE.BoxGeometry(1.2, 0.04, 1.2)),
      interiorMat
    );
    velvet.position.y = -0.6;
    velvet.receiveShadow = true;
    group.add(velvet);

    const lidGroup = new THREE.Group();
    lidGroup.position.set(0, 0.02, -0.68);
    lidGroup.rotation.x = -0.38;

    const lidTop = enableShadow(
      new THREE.Mesh(track(new THREE.BoxGeometry(1.46, 0.1, 1.46)), ivoryMat)
    );
    lidTop.position.set(0, 0.05, 0.68);
    lidGroup.add(lidTop);

    const ribbon1 = new THREE.Mesh(
      track(new THREE.BoxGeometry(0.16, 0.12, 1.48)),
      ribbonMat
    );
    ribbon1.position.set(0, 0.055, 0.68);
    lidGroup.add(ribbon1);

    const ribbon2 = new THREE.Mesh(
      track(new THREE.BoxGeometry(1.48, 0.12, 0.16)),
      brassMat
    );
    ribbon2.position.set(0, 0.056, 0.68);
    lidGroup.add(ribbon2);

    group.add(lidGroup);
  } else {
    const darkMat = track(
      new THREE.MeshStandardMaterial({
        color: 0x171713,
        roughness: 0.88,
        metalness: 0.12,
      })
    );
    const brassMat = track(
      new THREE.MeshStandardMaterial({
        color: 0xb69a65,
        metalness: 0.88,
        roughness: 0.25,
      })
    );
    const shadowMat = track(
      new THREE.MeshStandardMaterial({
        color: 0x10100d,
        roughness: 0.98,
        transparent: true,
        opacity: 0.88,
      })
    );

    const disc = enableShadow(
      new THREE.Mesh(
        track(new THREE.CylinderGeometry(0.65, 0.68, 0.16, 48)),
        darkMat
      )
    );
    disc.position.set(-0.1, -0.25, 0);
    disc.rotation.z = 0.22;
    group.add(disc);

    const ring = enableShadow(
      new THREE.Mesh(
        track(new THREE.TorusGeometry(0.66, 0.025, 16, 48)),
        brassMat
      )
    );
    ring.position.set(-0.1, -0.25, 0);
    ring.rotation.x = Math.PI / 2;
    ring.rotation.y = -0.22;
    group.add(ring);

    const castShadow = new THREE.Mesh(
      track(new THREE.CylinderGeometry(0.82, 0.82, 0.01, 48)),
      shadowMat
    );
    castShadow.position.set(0.28, -0.97, 0.12);
    group.add(castShadow);
  }

  return { group, disposables };
}

export function Product3DViewer({ product, onClose }) {
  const modalRef = useRef(null);
  const mountRef = useRef(null);
  const controlsRef = useRef(null);
  const cameraRef = useRef(null);
  const requestRenderRef = useRef(() => {});
  const autoRotateRef = useRef(!prefersReducedMotion());
  const { addItem } = useCart();

  const [webglSupported] = useState(() => isWebGLAvailable());
  const [autoRotate, setAutoRotate] = useState(() => !prefersReducedMotion());

  useDialogFocus(Boolean(product), modalRef, onClose);

  const rotateBy = useCallback((deltaAzimuth, deltaPolar = 0) => {
    const cam = cameraRef.current;
    const ctrl = controlsRef.current;
    if (!cam || !ctrl) return;
    setAutoRotate(false);
    const offset = cam.position.clone().sub(ctrl.target);
    const spherical = new THREE.Spherical().setFromVector3(offset);
    spherical.theta += deltaAzimuth;
    spherical.phi = THREE.MathUtils.clamp(
      spherical.phi + deltaPolar,
      Math.PI * 0.12,
      Math.PI * 0.49
    );
    offset.setFromSpherical(spherical);
    cam.position.copy(ctrl.target).add(offset);
    ctrl.update();
    requestRenderRef.current();
  }, []);

  const handleReset = useCallback(() => {
    if (cameraRef.current && controlsRef.current) {
      cameraRef.current.position.copy(INITIAL_CAM_POS);
      controlsRef.current.target.copy(INITIAL_TARGET);
      controlsRef.current.update();
      requestRenderRef.current();
    }
  }, []);

  const handleZoom = useCallback((factor) => {
    if (cameraRef.current && controlsRef.current) {
      setAutoRotate(false);
      const dir = new THREE.Vector3()
        .subVectors(cameraRef.current.position, controlsRef.current.target)
        .multiplyScalar(factor);
      const len = dir.length();
      if (len >= 1.8 && len <= 6.5) {
        cameraRef.current.position.copy(controlsRef.current.target).add(dir);
        controlsRef.current.update();
        requestRenderRef.current();
      }
    }
  }, []);

  useEffect(() => {
    autoRotateRef.current = autoRotate;
    if (controlsRef.current) {
      controlsRef.current.autoRotate = autoRotate;
      if (autoRotate) requestRenderRef.current();
    }
  }, [autoRotate]);

  useEffect(() => {
    const container = mountRef.current;
    if (!container || !webglSupported || !product) return undefined;

    const width = container.clientWidth || 500;
    const height = container.clientHeight || 420;

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0xf4f0e8);

    const camera = new THREE.PerspectiveCamera(40, width / height, 0.1, 100);
    camera.position.copy(INITIAL_CAM_POS);
    cameraRef.current = camera;

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: false });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    container.appendChild(renderer.domElement);

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.dampingFactor = 0.07;
    controls.enablePan = false;
    controls.rotateSpeed = 0.85;
    controls.zoomSpeed = 0.8;
    controls.minDistance = 1.8;
    controls.maxDistance = 6.5;
    controls.minPolarAngle = Math.PI * 0.12;
    controls.maxPolarAngle = Math.PI * 0.49;
    controls.touches = {
      ONE: THREE.TOUCH.ROTATE,
      TWO: THREE.TOUCH.DOLLY_ROTATE,
    };
    controls.target.copy(INITIAL_TARGET);
    controls.autoRotate = autoRotateRef.current;
    controls.autoRotateSpeed = 1.2;
    controls.update();
    controlsRef.current = controls;

    // Studio lighting
    const ambient = new THREE.AmbientLight(0xffffff, 1.25);
    scene.add(ambient);

    const keyLight = new THREE.DirectionalLight(0xfffaf0, 1.85);
    keyLight.position.set(3, 5, 4);
    keyLight.castShadow = true;
    keyLight.shadow.mapSize.set(1024, 1024);
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0xb69a65, 0.9);
    rimLight.position.set(-4, 2, -3);
    scene.add(rimLight);

    const { group, disposables } = buildProductModel(product.id);
    scene.add(group);

    // On-demand render loop: runs during autoRotate, active damping, or pointer/control changes
    let frameId = 0;
    let renderScheduled = false;

    const renderFrame = () => {
      frameId = 0;
      renderScheduled = false;
      const changed = controls.update();
      renderer.render(scene, camera);
      if (autoRotateRef.current || changed) {
        scheduleRender();
      }
    };

    const scheduleRender = () => {
      if (!renderScheduled) {
        renderScheduled = true;
        frameId = requestAnimationFrame(renderFrame);
      }
    };

    requestRenderRef.current = scheduleRender;
    scheduleRender();

    const onControlsChange = () => scheduleRender();
    const onManualStart = () => {
      setAutoRotate(false);
      scheduleRender();
    };
    controls.addEventListener("change", onControlsChange);
    controls.addEventListener("start", onManualStart);

    // Deliberate trackpad gesture support when pointer is over the 3D canvas
    const onCanvasWheel = (e) => {
      if (e.ctrlKey) {
        e.preventDefault();
        handleZoom(e.deltaY < 0 ? 0.92 : 1.08);
        return;
      }
      if (Math.abs(e.deltaX) > Math.abs(e.deltaY) && Math.abs(e.deltaX) > 1) {
        e.preventDefault();
        rotateBy(-e.deltaX * 0.0045, 0);
      }
    };
    renderer.domElement.addEventListener("wheel", onCanvasWheel, {
      passive: false,
    });

    const handleResize = () => {
      if (!container) return;
      const w = container.clientWidth || 500;
      const h = container.clientHeight || 420;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
      scheduleRender();
    };
    window.addEventListener("resize", handleResize);

    return () => {
      if (frameId) cancelAnimationFrame(frameId);
      requestRenderRef.current = () => {};
      window.removeEventListener("resize", handleResize);
      renderer.domElement.removeEventListener("wheel", onCanvasWheel);
      controls.removeEventListener("change", onControlsChange);
      controls.removeEventListener("start", onManualStart);
      controls.dispose();
      disposables.forEach((item) => {
        if (typeof item.dispose === "function") item.dispose();
      });
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
      controlsRef.current = null;
      cameraRef.current = null;
    };
  }, [product, webglSupported, handleZoom, rotateBy]);

  if (!product) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-label={`3D Viewer for ${product.name}`}
    >
      <div
        onClick={onClose}
        className="fixed inset-0 bg-primary/70 backdrop-blur-sm"
      />

      <div
        ref={modalRef}
        tabIndex={-1}
        className="relative z-10 grid w-full max-w-4xl overflow-hidden border border-border bg-surface shadow-2xl focus:outline-none md:grid-cols-12"
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close 3D viewer"
          className="absolute right-4 top-4 z-20 inline-flex min-h-[44px] min-w-[44px] items-center justify-center border border-border bg-surface text-primary hover:border-primary focus:outline-none focus-visible:ring-2 focus-visible:ring-brass"
        >
          <X className="h-4 w-4" />
        </button>

        {/* 3D Canvas or Static Fallback */}
        <div className="relative flex flex-col border-b border-border bg-background md:col-span-7 md:border-b-0 md:border-r">
          {webglSupported ? (
            <div
              ref={mountRef}
              role="img"
              aria-label={`Interactive 360-degree 3D model of ${product.brand} ${product.name}. Drag, swipe, or use the viewer controls below.`}
              className="h-[340px] w-full touch-none cursor-grab active:cursor-grabbing sm:h-[440px]"
            />
          ) : (
            <div className="flex flex-col">
              <LuxuryVisual
                type={product.visualType}
                src={product.image}
                aspect="editorial"
                alt={product.alt || `${product.brand} ${product.name}`}
              />
              <p className="border-t border-border bg-background px-4 py-2 text-xs font-medium text-[#5F5E53]">
                WebGL 3D view is unavailable on this device. Displaying studio render.
              </p>
            </div>
          )}

          {/* Visible 360° Controls Toolbar (all >= 44x44px touch targets) */}
          {webglSupported && (
            <div className="flex flex-wrap items-center justify-between gap-2 border-t border-border bg-surface px-4 py-3">
              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => rotateBy(Math.PI / 6)}
                  aria-label="Rotate Left"
                  className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center gap-1.5 border border-border bg-background px-3 text-[11px] font-bold uppercase tracking-widest text-primary hover:border-primary focus:outline-none focus-visible:ring-2 focus-visible:ring-brass"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                  Left
                </button>
                <button
                  type="button"
                  onClick={() => rotateBy(-Math.PI / 6)}
                  aria-label="Rotate Right"
                  className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center gap-1.5 border border-border bg-background px-3 text-[11px] font-bold uppercase tracking-widest text-primary hover:border-primary focus:outline-none focus-visible:ring-2 focus-visible:ring-brass"
                >
                  Right
                  <RotateCw className="h-3.5 w-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => handleZoom(0.84)}
                  aria-label="Zoom In"
                  className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center border border-border bg-background text-primary hover:border-primary focus:outline-none focus-visible:ring-2 focus-visible:ring-brass"
                >
                  <ZoomIn className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => handleZoom(1.18)}
                  aria-label="Zoom Out"
                  className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center border border-border bg-background text-primary hover:border-primary focus:outline-none focus-visible:ring-2 focus-visible:ring-brass"
                >
                  <ZoomOut className="h-4 w-4" />
                </button>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => setAutoRotate((prev) => !prev)}
                  aria-label={autoRotate ? "Pause Auto Rotate" : "Resume Auto Rotate"}
                  className="inline-flex min-h-[44px] items-center gap-1.5 border border-border bg-background px-3 text-[11px] font-bold uppercase tracking-widest text-primary hover:border-primary focus:outline-none focus-visible:ring-2 focus-visible:ring-brass"
                >
                  {autoRotate ? (
                    <>
                      <Pause className="h-3.5 w-3.5" />
                      Pause
                    </>
                  ) : (
                    <>
                      <Play className="h-3.5 w-3.5" />
                      Resume
                    </>
                  )}
                </button>
                <button
                  type="button"
                  onClick={handleReset}
                  aria-label="Reset View"
                  className="inline-flex min-h-[44px] items-center gap-1.5 border border-border bg-background px-3 text-[11px] font-bold uppercase tracking-widest text-primary hover:border-primary focus:outline-none focus-visible:ring-2 focus-visible:ring-brass"
                >
                  Reset View
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Product Details Panel */}
        <div className="flex flex-col justify-between p-7 md:col-span-5">
          <div>
            <div className="flex flex-wrap items-center gap-2 pr-12">
              <Badge accent="brass">{product.edition}</Badge>
              <Badge accent="olive">
                {formatUselessness(product.uselessnessScore)}
              </Badge>
            </div>
            <p className="mt-4 tabular-nums text-[11px] font-bold uppercase tracking-widest text-brass">
              {product.brand} • {product.id}
            </p>
            <h3 className="mt-1 text-2xl font-extrabold text-primary">
              {product.name}
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-[#5F5E53]">
              {product.description}
            </p>
          </div>

          <div className="mt-8 flex items-center justify-between border-t border-border pt-5">
            <span className="tabular-nums text-2xl font-extrabold text-primary">
              {formatPrice(product.price)}
            </span>
            <Button
              variant="primary"
              leftIcon={<Plus className="h-4 w-4" />}
              onClick={() => {
                addItem(product);
                onClose();
              }}
            >
              Add to Bag
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
