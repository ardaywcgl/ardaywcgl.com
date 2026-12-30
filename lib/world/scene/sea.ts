import * as THREE from 'three';
import type { Place } from '../places';

const vertexShader = `
  varying vec3 world;
  uniform float time;
  void main() {
    vec4 p = modelMatrix * vec4(position, 1.);
    p.y += sin(p.x * .28 + time * 1.1) * .13 + cos(p.z * .33 + time * .9) * .13;
    world = p.xyz;
    gl_Position = projectionMatrix * viewMatrix * p;
  }`;

const fragmentShader = (islandCount: number) => `
  varying vec3 world;
  uniform float time;
  uniform vec3 islands[${islandCount}];
  uniform vec3 deep, shallow, foam, mist;

  float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
  float noise(vec2 p) {
    vec2 i = floor(p), f = fract(p);
    f = f * f * (3. - 2. * f);
    return mix(mix(hash(i), hash(i + vec2(1, 0)), f.x), mix(hash(i + vec2(0, 1)), hash(i + vec2(1, 1)), f.x), f.y);
  }

  void main() {
    // Kıyıya uzaklık: sığ su, köpük halkaları ve kumsal çizgisi bundan çıkar.
    float shore = 1e3;
    for (int i = 0; i < ${islandCount}; i++) shore = min(shore, length(world.xz - islands[i].xy) - islands[i].z);
    shore += noise(world.xz * .45 + time * .12) * 1.6 - .8;
    vec3 color = mix(shallow, deep, smoothstep(0., 9., shore));

    float swell = noise(vec2(world.x * .12, world.z * .4) + vec2(time * .1, time * .22));
    color = mix(color, color * 1.16, step(.58, swell));
    color = mix(color, color * .9, step(swell, .3));

    float ring = step(.8, sin(shore * 2.1 - time * 1.1)) * (1. - smoothstep(1., 5., shore));
    color = mix(color, foam, max(ring * .75, 1. - step(.35, shore)));

    float glint = step(.86, noise(vec2(world.x * .9, world.z * 2.8) + vec2(time * .35, -time * .2))) * step(.62, swell);
    color = mix(color, foam, glint * .7);

    color = mix(color, mist, smoothstep(120., 250., distance(cameraPosition, world)));
    gl_FragColor = vec4(color, 1.);
    #include <colorspace_fragment>
  }`;

export function createSea(scene: THREE.Scene, places: Place[], mist: THREE.Color, calm: boolean) {
  const uniforms = {
    time: { value: 0 },
    islands: { value: places.map((p) => new THREE.Vector3(p.x, p.z, p.r + 1.6)) },
    deep: { value: new THREE.Color('#1a6a73') },
    shallow: { value: new THREE.Color('#58b8ab') },
    foam: { value: new THREE.Color('#f3f8f3') },
    mist: { value: mist },
  };
  const material = new THREE.ShaderMaterial({ uniforms, vertexShader, fragmentShader: fragmentShader(places.length) });
  scene.add(new THREE.Mesh(new THREE.PlaneGeometry(620, 620, 190, 190).rotateX(-Math.PI / 2), material));

  return {
    colors: { deep: uniforms.deep.value, shallow: uniforms.shallow.value, foam: uniforms.foam.value },
    update(_dt: number, time: number) {
      if (!calm) uniforms.time.value = time;
    },
  };
}

export type Sea = ReturnType<typeof createSea>;
