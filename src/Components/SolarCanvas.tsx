'use client' 
import { useEffect, useRef } from "react";
import * as THREE from "three";
import { OrbitControls } from "three/examples/jsm/Addons.js";
import getStarfield from "./getStarsField";


export default function SolarCanvas() {

   const canvaRef = useRef(null);

          useEffect(()=>{



          const w = window.innerWidth;
          const h = window.innerHeight/2;
          const renderer = new THREE.WebGLRenderer({
                    canvas: canvaRef.current,
                    antialias:true});
          renderer.setSize(w,h);

          
           

          const fov = 75;
          const aspect = w/h;
          const near = 0.1;
          const far = 10;
          const camera = new THREE.PerspectiveCamera(fov, aspect, near, far);
          camera.position.z=2;

          const scene = new THREE.Scene();
          scene.background = new THREE.Color("#000000");     

          const earthGroup = new THREE.Group();
          earthGroup.rotation.z = -23.4 * Math.PI/180;
          scene.add(earthGroup);
          const controls = new OrbitControls(camera, renderer.domElement);
          controls.enableDamping= true;
          controls.dampingFactor= 0.03;
          
          const loader = new THREE.TextureLoader();
          const geo = new THREE.IcosahedronGeometry(0.7,12);
          const mat = new THREE.MeshStandardMaterial({
                    map: loader.load('/try5.png'),       
          });
          const mesh = new THREE.Mesh(geo, mat);
          scene.add(mesh);
          earthGroup.add(mesh);
          
   

          const hemiLight = new THREE.HemisphereLight(0xffffff, 0x00000);
          scene.add(hemiLight);

          function animate(){
                    requestAnimationFrame(animate);
                    mesh.rotation.y += 0.003;
                    renderer.render(scene,camera);
                    controls.update();
          }
          

animate();
          },[])

       
          

          return(
          <>

          <canvas className="canvaAnim" ref={canvaRef}></canvas>
          </>
          )
}
