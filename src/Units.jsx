// import React, { useRef, useState, useEffect } from 'react';
// import * as THREE from 'three';
// import styled from 'styled-components';

// // Styled Components
// const UnitsPage = styled.div`
//   min-height: 100vh;
//   padding-top: 80px;
//   background: repeating-linear-gradient(
//     to bottom,
//     #0d0d0d,
//     #0d0d0d 10px,
//     #1a1a1a 10px,
//     #1a1a1a 20px
//   );
//   color: white;
// `;

// const Container = styled.div`
//   max-width: 1400px;
//   margin: 0 auto;
//   padding: 2rem;
// `;

// const Header = styled.div`
//   text-align: center;
//   margin-bottom: 3rem;
// `;

// const Title = styled.h1`
//   color: #ff6a00;
//   font-size: 3rem;
//   font-weight: 700;
//   margin-bottom: 1rem;

//   @media (max-width: 768px) {
//     font-size: 2.5rem;
//   }
// `;

// const Subtitle = styled.p`
//   color: #cccccc;
//   font-size: 1.2rem;
//   max-width: 600px;
//   margin: 0 auto;
//   line-height: 1.6;
// `;

// const UnitsContainer = styled.div`
//   display: grid;
//   grid-template-columns: 1fr;
//   gap: 4rem;
//   margin-top: 3rem;

//   @media (min-width: 1200px) {
//     grid-template-columns: 1fr 1fr;
//   }
// `;

// const UnitSection = styled.div`
//   background: rgba(255, 255, 255, 0.05);
//   backdrop-filter: blur(10px);
//   border: 1px solid rgba(255, 106, 0, 0.2);
//   border-radius: 20px;
//   padding: 2rem;
//   transition: all 0.3s ease;

//   &:hover {
//     border-color: rgba(255, 106, 0, 0.4);
//     box-shadow: 0 15px 30px rgba(255, 106, 0, 0.1);
//   }
// `;

// const UnitHeader = styled.div`
//   text-align: center;
//   margin-bottom: 2rem;
// `;

// const UnitTitle = styled.h2`
//   color: #ff6a00;
//   font-size: 1.8rem;
//   font-weight: 600;
//   margin-bottom: 0.5rem;
// `;

// const UnitSize = styled.p`
//   color: #ffffff;
//   font-size: 1.1rem;
//   margin-bottom: 0.5rem;
// `;

// const UnitPrice = styled.p`
//   color: #ff6a00;
//   font-size: 1.3rem;
//   font-weight: 600;
// `;

// const Canvas3D = styled.div`
//   width: 100%;
//   height: 300px;
//   margin: 1.5rem 0;
//   border-radius: 15px;
//   overflow: hidden;
//   background: rgba(0, 0, 0, 0.3);
//   position: relative;
// `;

// const UnitFeatures = styled.ul`
//   list-style: none;
//   padding: 0;
//   margin-top: 1.5rem;
// `;

// const Feature = styled.li`
//   color: #cccccc;
//   padding: 0.5rem 0;
//   border-bottom: 1px solid rgba(255, 106, 0, 0.1);
  
//   &:before {
//     content: "✓";
//     color: #ff6a00;
//     font-weight: bold;
//     margin-right: 0.5rem;
//   }
// `;

// const Controls = styled.div`
//   text-align: center;
//   margin-top: 1rem;
//   font-size: 0.9rem;
//   color: #999;
// `;

// const ReserveButton = styled.a`
//   background: #ff6a00;
//   color: white;
//   font-weight: 600;
//   font-size: 1rem;
//   text-decoration: none;
//   padding: 0.75rem 1.5rem;
//   border-radius: 8px;
//   transition: all 0.3s ease;
//   border: 2px solid #ff6a00;
//   display: inline-block;
//   margin-top: 1.5rem;
//   text-align: center;
//   width: 100%;

//   &:hover {
//     background: #e55d00;
//     border-color: #e55d00;
//     transform: translateY(-1px);
//   }
// `;

// // 3D Storage Unit Component
// const StorageUnit3D = ({ width, height, depth, color = '#ff6a00' }) => {
//   const mountRef = useRef(null);
//   const sceneRef = useRef(null);
//   const rendererRef = useRef(null);
//   const frameRef = useRef(null);

//   useEffect(() => {
//     if (!mountRef.current) return;

//     // Scene setup
//     const scene = new THREE.Scene();
//     scene.background = new THREE.Color(0x1a1a1a);
//     sceneRef.current = scene;

//     // Camera
//     const camera = new THREE.PerspectiveCamera(
//       50,
//       mountRef.current.clientWidth / mountRef.current.clientHeight,
//       0.1,
//       1000
//     );
//     camera.position.set(width * 1.5, height * 1.2, depth * 1.5);
//     camera.lookAt(0, 0, 0);

//     // Renderer
//     const renderer = new THREE.WebGLRenderer({ antialias: true });
//     renderer.setSize(mountRef.current.clientWidth, mountRef.current.clientHeight);
//     renderer.shadowMap.enabled = true;
//     renderer.shadowMap.type = THREE.PCFSoftShadowMap;
//     rendererRef.current = renderer;
//     mountRef.current.appendChild(renderer.domElement);

//     // Lighting
//     const ambientLight = new THREE.AmbientLight(0x404040, 0.6);
//     scene.add(ambientLight);

//     const directionalLight = new THREE.DirectionalLight(0xffffff, 0.8);
//     directionalLight.position.set(width * 2, height * 2, depth * 2);
//     directionalLight.castShadow = true;
//     directionalLight.shadow.mapSize.width = 2048;
//     directionalLight.shadow.mapSize.height = 2048;
//     scene.add(directionalLight);

//     // Ground
//     const groundGeometry = new THREE.PlaneGeometry(width * 3, depth * 3);
//     const groundMaterial = new THREE.MeshLambertMaterial({ color: 0x333333 });
//     const ground = new THREE.Mesh(groundGeometry, groundMaterial);
//     ground.rotation.x = -Math.PI / 2;
//     ground.position.y = -0.1;
//     ground.receiveShadow = true;
//     scene.add(ground);

//     // Storage unit walls
//     const wallMaterial = new THREE.MeshPhongMaterial({ 
//       color: new THREE.Color(color),
//       transparent: true,
//       opacity: 0.8
//     });

//     // Back wall
//     const backWallGeometry = new THREE.PlaneGeometry(width, height);
//     const backWall = new THREE.Mesh(backWallGeometry, wallMaterial);
//     backWall.position.set(0, height / 2, -depth / 2);
//     backWall.castShadow = true;
//     scene.add(backWall);

//     // Left wall
//     const leftWallGeometry = new THREE.PlaneGeometry(depth, height);
//     const leftWall = new THREE.Mesh(leftWallGeometry, wallMaterial);
//     leftWall.rotation.y = Math.PI / 2;
//     leftWall.position.set(-width / 2, height / 2, 0);
//     leftWall.castShadow = true;
//     scene.add(leftWall);

//     // Right wall
//     const rightWall = new THREE.Mesh(leftWallGeometry, wallMaterial);
//     rightWall.rotation.y = -Math.PI / 2;
//     rightWall.position.set(width / 2, height / 2, 0);
//     rightWall.castShadow = true;
//     scene.add(rightWall);

//     // Ceiling
//     const ceilingGeometry = new THREE.PlaneGeometry(width, depth);
//     const ceilingMaterial = new THREE.MeshPhongMaterial({ color: 0x666666 });
//     const ceiling = new THREE.Mesh(ceilingGeometry, ceilingMaterial);
//     ceiling.rotation.x = Math.PI / 2;
//     ceiling.position.y = height;
//     ceiling.receiveShadow = true;
//     scene.add(ceiling);

//     // Door frame
//     const doorFrameMaterial = new THREE.MeshPhongMaterial({ color: 0x444444 });
    
//     // Door frame - vertical posts
//     const postGeometry = new THREE.BoxGeometry(0.1, height, 0.1);
//     const leftPost = new THREE.Mesh(postGeometry, doorFrameMaterial);
//     leftPost.position.set(-width / 2 + 0.05, height / 2, depth / 2);
//     scene.add(leftPost);

//     const rightPost = new THREE.Mesh(postGeometry, doorFrameMaterial);
//     rightPost.position.set(width / 2 - 0.05, height / 2, depth / 2);
//     scene.add(rightPost);

//     // Door frame - horizontal
//     const headerGeometry = new THREE.BoxGeometry(width, 0.1, 0.1);
//     const header = new THREE.Mesh(headerGeometry, doorFrameMaterial);
//     header.position.set(0, height - 0.05, depth / 2);
//     scene.add(header);

//     // Add some storage boxes for scale
//     const boxMaterial = new THREE.MeshPhongMaterial({ color: 0x8B4513 });
//     const boxGeometry = new THREE.BoxGeometry(1, 1, 1);
    
//     for (let i = 0; i < Math.min(3, Math.floor(width / 2)); i++) {
//       const box = new THREE.Mesh(boxGeometry, boxMaterial);
//       box.position.set(
//         -width / 2 + 1 + i * 1.5,
//         0.5,
//         -depth / 2 + 1
//       );
//       box.castShadow = true;
//       box.receiveShadow = true;
//       scene.add(box);
//     }

//     // Animation loop
//     const animate = () => {
//       frameRef.current = requestAnimationFrame(animate);
      
//       // Gentle rotation
//       scene.rotation.y += 0.005;
      
//       renderer.render(scene, camera);
//     };
//     animate();

//     // Handle resize
//     const handleResize = () => {
//       if (mountRef.current && renderer && camera) {
//         const width = mountRef.current.clientWidth;
//         const height = mountRef.current.clientHeight;
        
//         camera.aspect = width / height;
//         camera.updateProjectionMatrix();
//         renderer.setSize(width, height);
//       }
//     };

//     window.addEventListener('resize', handleResize);

//     return () => {
//       window.removeEventListener('resize', handleResize);
//       if (frameRef.current) {
//         cancelAnimationFrame(frameRef.current);
//       }
//       if (mountRef.current && renderer.domElement) {
//         mountRef.current.removeChild(renderer.domElement);
//       }
//       if (renderer) {
//         renderer.dispose();
//       }
//     };
//   }, [width, height, depth, color]);

//   return <Canvas3D ref={mountRef} />;
// };

// // Main component
// const Units = () => {
//   const unitTypes = [
//     {
//       name: "Small Unit",
//       size: "5' × 5' × 8'",
//       dimensions: { width: 5, height: 8, depth: 5 },
//       price: "$49/month",
//       features: [
//         "Perfect for small furniture",
//         "Document storage",
//         "Seasonal decorations",
//         "Small appliances"
//       ]
//     },
//     {
//       name: "Medium Unit",
//       size: "10' × 10' × 8'",
//       dimensions: { width: 10, height: 8, depth: 10 },
//       price: "$89/month",
//       features: [
//         "One-bedroom apartment contents",
//         "Furniture sets",
//         "Boxes and clothing",
//         "Small vehicles (motorcycles)"
//       ]
//     },
//     {
//       name: "Large Unit",
//       size: "10' × 20' × 8'",
//       dimensions: { width: 10, height: 8, depth: 20 },
//       price: "$149/month",
//       features: [
//         "Multi-bedroom home contents",
//         "Large furniture",
//         "Vehicle storage",
//         "Business inventory"
//       ]
//     },
//     {
//       name: "Extra Large Unit",
//       size: "20' × 20' × 10'",
//       dimensions: { width: 20, height: 10, depth: 20 },
//       price: "$249/month",
//       features: [
//         "Entire household contents",
//         "Multiple vehicles",
//         "Commercial storage",
//         "Large equipment"
//       ]
//     }
//   ];

//   return (
//     <UnitsPage>
//       <Container>
//         <Header>
//           <Title>Storage Units</Title>
//           <Subtitle>
//             Explore our range of secure storage units with interactive 3D previews. 
//             Find the perfect size for your storage needs.
//           </Subtitle>
//         </Header>

//         <UnitsContainer>
//           {unitTypes.map((unit, index) => (
//             <UnitSection key={index}>
//               <UnitHeader>
//                 <UnitTitle>{unit.name}</UnitTitle>
//                 <UnitSize>{unit.size}</UnitSize>
//                 <UnitPrice>{unit.price}</UnitPrice>
//               </UnitHeader>

//               <StorageUnit3D 
//                 width={unit.dimensions.width}
//                 height={unit.dimensions.height}
//                 depth={unit.dimensions.depth}
//                 color="#ff6a00"
//               />

//               <Controls>
//                 Drag to rotate • Scroll to zoom
//               </Controls>

//               <UnitFeatures>
//                 {unit.features.map((feature, featureIndex) => (
//                   <Feature key={featureIndex}>{feature}</Feature>
//                 ))}
//               </UnitFeatures>

//               <ReserveButton
//                 href="https://www.uhaul.com/Storage/Albuquerque-NM/Results/"
//                 target="_blank"
//                 rel="noopener noreferrer"
//               >
//                 Reserve This Unit
//               </ReserveButton>
//             </UnitSection>
//           ))}
//         </UnitsContainer>
//       </Container>
//     </UnitsPage>
//   );
// };

// export default Units;