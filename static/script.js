document.addEventListener('DOMContentLoaded', () => {
    const canvas = document.getElementById('3d-canvas');
    const loadingMessage = document.getElementById('loading-message');
    loadingMessage.style.display = 'block';

    // Scene setup
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
    const renderer = new THREE.WebGLRenderer({ canvas: canvas, antialias: true });

    // Set renderer size
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setClearColor(0xf0f0f0); // Match background color

    // Lighting
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.6);
    scene.add(ambientLight);
    const directionalLight = new THREE.DirectionalLight(0xffffff, 0.8);
    directionalLight.position.set(5, 10, 7.5);
    scene.add(directionalLight);

    // Controls (OrbitControls)
    const controls = new THREE.OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.dampingFactor = 0.25;
    controls.screenSpacePanning = false;
    controls.maxPolarAngle = Math.PI;

    // Model loading
    const loader = new THREE.GLTFLoader();
    let modelInstance;

    fetch('/get-model-data')
        .then(response => {
            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }
            return response.json();
        })
        .then(data => {
            console.log('Received model data:', data);
            // Use the URL from Gemini's response (or mock it)
            // For this example, we assume a 'cube.gltf' exists in a 'models' folder
            // In a real app, you'd need to handle model generation or fetching based on 'data.url' or other parameters
            loader.load(data.url, function (gltf) {
                modelInstance = gltf.scene;
                scene.add(modelInstance);
                
                // Adjust camera to fit the model
                const box = new THREE.Box3().setFromObject(modelInstance);
                const center = box.getCenter(new THREE.Vector3());
                const size = box.getSize(new THREE.Vector3());
                const maxDim = Math.max(size.x, size.y, size.z);
                const fov = camera.fov * (Math.PI / 180);
                let cameraZ = Math.abs(maxDim / 2.0) / Math.tan(fov / 2.0);
                cameraZ *= 1.5; // Add some padding
                
                camera.position.set(center.x, center.y, center.z + cameraZ);
                controls.target.copy(center);
                controls.update();

                loadingMessage.style.display = 'none'; // Hide loading message
                animate(); // Start animation loop

            }, undefined, function (error) {
                console.error('An error happened loading the model:', error);
                loadingMessage.textContent = 'Error loading model.';
            });
        })
        .catch(error => {
            console.error('Error fetching model data:', error);
            loadingMessage.textContent = 'Error fetching model data.';
        });

    // Animation loop
    function animate() {
        requestAnimationFrame(animate);
        controls.update(); // Only required if controls.enableDamping = true, or if controls.autoRotate = true
        renderer.render(scene, camera);
    }

    // Handle window resizing
    window.addEventListener('resize', () => {
        camera.aspect = window.innerWidth / window.innerHeight;
        camera.updateProjectionMatrix();
        renderer.setSize(window.innerWidth, window.innerHeight);
    });
});