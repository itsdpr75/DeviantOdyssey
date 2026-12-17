import * as THREE from 'three/webgpu';

function box(width, height, depth, material, x, y, z) {
  const mesh = new THREE.Mesh(new THREE.BoxGeometry(width, height, depth), material);
  mesh.position.set(x, y, z);
  mesh.castShadow = true;
  mesh.receiveShadow = true;
  return mesh;
}

function luminousBox(width, height, depth, material, x, y, z) {
  const mesh = box(width, height, depth, material, x, y, z);
  mesh.castShadow = false;
  mesh.receiveShadow = false;
  return mesh;
}

function configureShadow(light, { mapSize = 2048, near = 0.2, far = 22 } = {}) {
  light.castShadow = true;
  light.shadow.mapSize.set(mapSize, mapSize);
  light.shadow.camera.near = near;
  light.shadow.camera.far = far;
  light.shadow.camera.updateProjectionMatrix();
  light.shadow.bias = -0.00005;
  light.shadow.normalBias = 0.012;
  light.shadow.radius = 1.5;
  light.shadow.intensity = 0.9;
  light.shadow.autoUpdate = true;
  light.shadow.needsUpdate = true;
}

function addCeilingFixture(scene, { x, z, housing, diffuser, sodium = false }) {
  scene.add(box(1.6, 0.12, 0.48, housing, x, 3.49, z));
  scene.add(luminousBox(1.35, 0.025, 0.3, diffuser, x, 3.415, z));
  if (sodium) {
    scene.add(box(0.025, 0.2, 0.025, housing, x, 3.57, z));
  }
}

export function createDiagnosticScene() {
  const scene = new THREE.Scene();
  scene.background = new THREE.Color(0x03080a);
  scene.fog = new THREE.FogExp2(0x071114, 0.022);

  const camera = new THREE.PerspectiveCamera(72, 1, 0.05, 120);
  camera.rotation.order = 'YXZ';
  camera.position.set(0, 1.75, 10);
  camera.lookAt(0, 1.35, -6);

  const concrete = new THREE.MeshStandardNodeMaterial({
    color: 0x3b4141,
    roughness: 0.82,
    metalness: 0,
  });
  const dirtyWhite = new THREE.MeshStandardNodeMaterial({
    color: 0x9a9c8f,
    roughness: 0.94,
    metalness: 0,
  });
  const darkGreen = new THREE.MeshStandardNodeMaterial({
    color: 0x183c36,
    roughness: 0.91,
    metalness: 0,
  });
  const darkMetal = new THREE.MeshStandardNodeMaterial({
    color: 0x161d1e,
    roughness: 0.78,
    metalness: 0.35,
  });
  const ceilingMaterial = new THREE.MeshStandardNodeMaterial({
    color: 0x343b3b,
    roughness: 0.96,
    metalness: 0,
  });
  const paint = new THREE.MeshStandardNodeMaterial({
    color: 0x8f968b,
    roughness: 0.9,
    metalness: 0,
  });
  const safety = new THREE.MeshStandardNodeMaterial({
    color: 0x9c7430,
    roughness: 0.88,
    metalness: 0,
  });
  const emergency = new THREE.MeshStandardNodeMaterial({
    color: 0x153d2c,
    emissive: 0x39d887,
    emissiveIntensity: 0.9,
    roughness: 0.8,
    metalness: 0,
  });
  const signInk = new THREE.MeshBasicNodeMaterial({ color: 0xc9ffe0 });
  const coldTube = new THREE.MeshStandardNodeMaterial({
    color: 0x6f8580,
    emissive: 0xa3ded5,
    emissiveIntensity: 0.65,
    roughness: 0.8,
    metalness: 0,
  });
  const sodiumTube = new THREE.MeshStandardNodeMaterial({
    color: 0x8a6544,
    emissive: 0xffa06a,
    emissiveIntensity: 0.7,
    roughness: 0.8,
    metalness: 0,
  });

  const floor = box(28, 0.2, 30, concrete, 0, -0.1, -3);
  floor.castShadow = false;
  scene.add(floor);
  scene.add(box(28, 0.25, 30, ceilingMaterial, 0, 3.65, -3));
  scene.add(box(0.25, 3.65, 30, dirtyWhite, -14, 1.725, -3));
  scene.add(box(0.25, 3.65, 30, dirtyWhite, 14, 1.725, -3));
  scene.add(box(28, 3.65, 0.25, dirtyWhite, 0, 1.725, -18));
  scene.add(box(28, 3.65, 0.25, dirtyWhite, 0, 1.725, 12));

  const collisionVolumes = [];
  for (const z of [3, -4, -11]) {
    for (const x of [-5.5, 5.5]) {
      scene.add(box(0.72, 1.25, 0.72, darkGreen, x, 0.625, z));
      scene.add(box(0.72, 2.15, 0.72, dirtyWhite, x, 2.325, z));
      scene.add(box(0.78, 0.16, 0.78, safety, x, 0.18, z));
      collisionVolumes.push({
        minX: x - 0.39,
        maxX: x + 0.39,
        minZ: z - 0.39,
        maxZ: z + 0.39,
      });
    }
  }

  for (const x of [-3.2, 0, 3.2]) {
    const line = box(0.055, 0.012, 5.8, paint, x, 0.012, 0);
    line.castShadow = false;
    scene.add(line);
  }
  const backLine = box(10, 0.012, 0.07, paint, 0, 0.012, 2.9);
  backLine.castShadow = false;
  scene.add(backLine);

  const sign = new THREE.Group();
  sign.position.set(0, 2.55, -17.82);
  sign.add(box(2.15, 0.72, 0.08, emergency, 0, 0, 0));
  sign.add(luminousBox(0.7, 0.08, 0.02, signInk, -0.1, 0, 0.055));
  const arrowHead = luminousBox(0.28, 0.28, 0.02, signInk, 0.38, 0, 0.055);
  arrowHead.rotation.z = Math.PI / 4;
  sign.add(arrowHead);
  scene.add(sign);

  addCeilingFixture(scene, { x: 0, z: 6, housing: darkMetal, diffuser: coldTube });
  const coldKey = new THREE.SpotLight(0xc2d9d9, 52, 21, Math.PI / 3, 0.85, 1.4);
  coldKey.position.set(0, 3.3, 6);
  coldKey.target.position.set(0, 0, 6);
  configureShadow(coldKey, { mapSize: 2048, far: 21 });
  scene.add(coldKey, coldKey.target);

  addCeilingFixture(scene, { x: 0, z: -8, housing: darkMetal, diffuser: coldTube });
  const fluorescent = new THREE.SpotLight(0x9fc8bd, 58, 22, Math.PI / 3, 0.85, 1.5);
  fluorescent.position.set(0, 3.3, -8);
  fluorescent.target.position.set(0, 0, -8);
  configureShadow(fluorescent, { mapSize: 2048, far: 22 });
  scene.add(fluorescent, fluorescent.target);

  addCeilingFixture(scene, { x: -5.2, z: -5, housing: darkMetal, diffuser: sodiumTube, sodium: true });
  const oldSodium = new THREE.SpotLight(0xffa06a, 24, 14, Math.PI / 3.2, 0.9, 1.6);
  oldSodium.position.set(-5.2, 3.28, -5);
  oldSodium.target.position.set(-5.2, 0, -5);
  configureShadow(oldSodium, { mapSize: 1024, far: 14 });
  scene.add(oldSodium, oldSodium.target);

  // Relleno difuso provisional hasta integrar GI: no genera brillos especulares directos.
  const ambient = new THREE.HemisphereLight(0x91a3a5, 0x66736c, 0.65);
  const diffuseFloor = new THREE.AmbientLight(0x72807c, 0.18);
  scene.add(ambient, diffuseFloor);

  return {
    scene,
    camera,
    collisionVolumes,
    bounds: { minX: -13.875, maxX: 13.875, minZ: -17.875, maxZ: 11.875 },
    update(_deltaSeconds, simulationTime) {
      const starterCycle = simulationTime % 8;
      fluorescent.intensity = starterCycle > 7.82 && starterCycle < 7.88 ? 12 : 58;
    },
    resize(width, height) {
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
    },
    dispose() {
      const geometries = new Set();
      const materials = new Set();
      scene.traverse((object) => {
        if (object.geometry) geometries.add(object.geometry);
        if (object.shadow?.dispose) object.shadow.dispose();
        if (Array.isArray(object.material)) {
          for (const material of object.material) materials.add(material);
        } else if (object.material) {
          materials.add(object.material);
        }
      });
      for (const geometry of geometries) geometry.dispose();
      for (const material of materials) material.dispose();
    },
  };
}
