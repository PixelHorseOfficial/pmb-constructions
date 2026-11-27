import "./Hero.css";
import { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";
import Navbar from "./Navbar";
import About from "./About";
import Quality from "./Quality";

import Interior from "./Interior";
import BuiltDifferentSection from "./BuiltDifferentSection";
import Service from "./Service";
import Trusted from "./Trusted";
import Team from "./Team";
import Footer from "./Footer";
import Stats from "./Stats";

/* ============================================================
   CAMERA / ANIMATION CONFIG
   ============================================================
   The GLB now ships a fully authored camera fly-through (baked
   translation + rotation keyframes on a node literally named
   "Camera") plus door-opening animations, all sharing one timeline.
   We no longer guess a path from the bounding box — we just play
   the real thing back, scrubbed by scroll position instead of by
   wall-clock time. */
// Set true temporarily to free-orbit the model with OrbitControls
// (drag to look around, scroll to zoom) instead of the authored
// camera + animation. Useful for sanity-checking the model itself.
// Turn back off before shipping.
const DEBUG = false;

const CONFIG = {
  SCROLL_LENGTH_VH: 400,
  // Smooths the scroll -> playback-time mapping so fast scroll
  // wheel/trackpad flicks don't visibly "snap" the animation.
  // Smaller = snappier/more literal, larger = smoother/laggier.
  DAMPING: 0.08,
};

const Hero = () => {
  const wrapperRef = useRef(null);
  const stickyRef = useRef(null);
  const canvasMountRef = useRef(null);
  const modelRef = useRef(null);
  const sceneRef = useRef(null);
  const cameraRef = useRef(null);
  const rendererRef = useRef(null);
  const mixerRef = useRef(null);
  const actionsRef = useRef([]); // [{ action, duration }]
  const totalDurationRef = useRef(0);
  const [loading, setLoading] = useState(true);
  const [loadProgress, setLoadProgress] = useState(0);
  const scrollProgressRef = useRef(0);
  const smoothProgressRef = useRef(0);

  useEffect(() => {
    if (!wrapperRef.current || !canvasMountRef.current) return;

    let rafId = null;
    let modelLoaded = false;

    const wrapper = wrapperRef.current;
    const mount = canvasMountRef.current;

    // ---------- Scene / fallback camera / renderer ----------
    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0xffffff);
    sceneRef.current = scene;

    let width = mount.clientWidth;
    let height = mount.clientHeight;

    // Fallback camera: used only for DEBUG orbit mode, or if a given
    // GLB unexpectedly has no embedded camera. The real playback
    // uses the GLB's own animated "Camera" node instead (see below).
    const fallbackCamera = new THREE.PerspectiveCamera(35, width / height, 0.1, 10000);
    fallbackCamera.up.set(0, 1, 0);
    cameraRef.current = fallbackCamera;

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));
    mount.appendChild(renderer.domElement);
    rendererRef.current = renderer;

    let controls = null;
    if (DEBUG) {
      renderer.domElement.style.pointerEvents = "auto";
      controls = new OrbitControls(fallbackCamera, renderer.domElement);
      controls.enableDamping = true;
    }

    // ---------- Lighting ----------
    scene.add(new THREE.AmbientLight(0xffffff, 0.8));
    const keyLight = new THREE.DirectionalLight(0xffffff, 0.9);
    keyLight.position.set(10, 15, 10);
    scene.add(keyLight);
    const fillLight = new THREE.DirectionalLight(0xffffff, 0.4);
    fillLight.position.set(-10, 8, -10);
    scene.add(fillLight);

    // ---------- Load model ----------
    const loader = new GLTFLoader();
    loader.load(
      // NOTE: filename changed to level_4-1.glb in this upload. Make
      // sure the deployed file at /public/models/ matches this path
      // (either rename it to level_4-1.glb, or edit this string back
      // to level_4.glb once you overwrite the old one).
      "/models/level_4-1.glb",
      (gltf) => {
        const model = gltf.scene;
        if (modelRef.current) scene.remove(modelRef.current);
        scene.add(model);
        modelRef.current = model;
        // Deliberately NOT re-centering/re-positioning the model here.
        // The camera and the doors are all part of the same authored
        // scene graph — shifting the model would shift the camera and
        // doors by the exact same amount and keep everything in sync,
        // but there's no reason to: the animation was authored against
        // these exact coordinates, so we leave them untouched.

        // Use the GLB's own animated camera as the render camera,
        // instead of copying its position/rotation onto a separate
        // camera every frame. This is the camera the fly-through was
        // actually designed with (FOV included).
        const embeddedCam = model.getObjectByProperty("isCamera", true) || model.getObjectByName("Camera");
        let activeCamera = fallbackCamera;
        if (embeddedCam) {
          embeddedCam.aspect = width / height;
          embeddedCam.updateProjectionMatrix();
          activeCamera = embeddedCam;
          cameraRef.current = embeddedCam;
          // eslint-disable-next-line no-console
          console.log("[Hero] using embedded animated GLB camera:", embeddedCam);
        } else {
          // eslint-disable-next-line no-console
          console.warn("[Hero] no embedded camera found in GLB — using fallback camera.");
        }

        // ---------- Wire up all baked animations ----------
        // Every clip (camera fly-through + each door swing) shares one
        // timeline in seconds, so we can drive them all off the same
        // scrubbed time value with no per-clip rescaling.
        if (gltf.animations && gltf.animations.length > 0) {
          const mixer = new THREE.AnimationMixer(model);
          const actions = gltf.animations.map((clip) => {
            const action = mixer.clipAction(clip);
            action.loop = THREE.LoopOnce;
            action.clampWhenFinished = true;
            action.play();
            // Scroll-driven, not real-time: pause and manually scrub
            // action.time every frame instead of letting it run free.
            action.paused = true;
            // eslint-disable-next-line no-console
            console.log(`[Hero] loaded animation "${clip.name}" (${clip.duration.toFixed(2)}s)`);
            return { action, duration: clip.duration };
          });
          mixerRef.current = mixer;
          actionsRef.current = actions;
          totalDurationRef.current = Math.max(...actions.map((a) => a.duration));
          // Set the opening frame (progress = 0) immediately so there's
          // no flash of the wrong pose before the first scroll event.
          actions.forEach(({ action }) => {
            action.time = 0;
          });
          mixer.update(0);
        } else {
          // eslint-disable-next-line no-console
          console.warn("[Hero] GLB has no animations — camera will stay static at its rest pose.");
        }

        if (DEBUG) {
          const box = new THREE.Box3().setFromObject(model);
          const size = box.getSize(new THREE.Vector3());
          fallbackCamera.position.set(size.x, size.y, Math.max(size.x, size.z) * 1.2);
          fallbackCamera.lookAt(0, 0, 0);
          controls?.target.set(0, 0, 0);
        }

        modelLoaded = true;
        setLoading(false);
      },
      (progress) => {
        if (progress.total) {
          setLoadProgress(Math.round((progress.loaded / progress.total) * 100));
        }
      },
      (error) => {
        console.error("Error loading model:", error);
        setLoading(false);
      }
    );

    // ---------- Scroll progress handler ----------
    const handleScroll = () => {
      const rect = wrapper.getBoundingClientRect();
      const scrollableDistance = wrapper.offsetHeight - window.innerHeight;
      const scrolled = -rect.top;
      const progress = scrollableDistance > 0 ? scrolled / scrollableDistance : 0;
      scrollProgressRef.current = Math.min(Math.max(progress, 0), 1);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();

    // ---------- Animation loop ----------
    const animate = () => {
      rafId = requestAnimationFrame(animate);

      if (DEBUG) {
        controls?.update();
      } else if (modelLoaded && mixerRef.current) {
        // Smooth the raw scroll progress so quick scroll flicks don't
        // make the playback visibly jump/snap.
        smoothProgressRef.current +=
          (scrollProgressRef.current - smoothProgressRef.current) * CONFIG.DAMPING;

        const t = smoothProgressRef.current * totalDurationRef.current;
        actionsRef.current.forEach(({ action, duration }) => {
          action.time = Math.min(t, duration);
        });
        mixerRef.current.update(0);
      }

      renderer.render(scene, cameraRef.current || fallbackCamera);
    };
    animate();

    // ---------- Resize handler ----------
    const handleResize = () => {
      width = mount.clientWidth;
      height = mount.clientHeight;
      renderer.setSize(width, height);

      fallbackCamera.aspect = width / height;
      fallbackCamera.updateProjectionMatrix();

      if (cameraRef.current) {
        cameraRef.current.aspect = width / height;
        cameraRef.current.updateProjectionMatrix();
      }
    };
    window.addEventListener("resize", handleResize);

    return () => {
      if (rafId !== null) cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleResize);
      controls?.dispose();
      mixerRef.current?.stopAllAction();

      if (modelRef.current) {
        scene.remove(modelRef.current);
        modelRef.current.traverse((child) => {
          if (child.isMesh) {
            child.geometry?.dispose();
            if (Array.isArray(child.material)) {
              child.material.forEach((m) => m.dispose());
            } else {
              child.material?.dispose();
            }
          }
        });
        modelRef.current = null;
      }

      if (renderer.domElement.parentNode === mount) {
        mount.removeChild(renderer.domElement);
      }
      renderer.dispose();
    };
  }, []);

  return (
    <>
      <div
        className="hero-scroll-wrapper"
        ref={wrapperRef}
        style={{ height: `${CONFIG.SCROLL_LENGTH_VH}vh` }}
      >
        <section className="hero hero-sticky" ref={stickyRef}>
          <Navbar />

          <div className="hero-canvas-mount" ref={canvasMountRef} />

          {loading && (
            <div className="loading-overlay">
              <div className="loading-spinner"></div>
              <p className="loading-text">Loading 3D Model...</p>
              <p className="loading-progress">{loadProgress}%</p>
            </div>
          )}

          <div className="hero-content">
            <p className="hero-subtitle">Scroll down to explore the interior</p>
          </div>
        </section>
      </div>

      <About />
      <Quality />

      <Stats />
      <Interior />
      <BuiltDifferentSection />
      <Service />
      <Trusted />
      <Team/>

      <Footer/>
    </>
  );
};

export default Hero;