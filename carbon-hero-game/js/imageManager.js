// Image Manager - Handles loading and management of realistic images
class ImageManager {
    constructor() {
        this.images = {};
        this.loadedImages = new Set();
        this.failedImages = new Set();
        this.imageUrls = this.getImageUrls();
        this.preloadImages();
    }

    getImageUrls() {
        // Curated royalty-free images from Pexels and Unsplash
        return {
            // Home/Energy scenes
            home_solar: 'https://images.pexels.com/photos/433308/pexels-photo-433308.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
            home_energy: 'https://images.pexels.com/photos/9800029/pexels-photo-9800029.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
            led_bulbs: 'https://images.pexels.com/photos/1108572/pexels-photo-1108572.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
            
            // Rural/Forest scenes
            forest_green: 'https://images.pexels.com/photos/3822732/pexels-photo-3822732.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
            wind_turbines: 'https://images.pexels.com/photos/414837/pexels-photo-414837.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
            rural_farm: 'https://images.pexels.com/photos/1595108/pexels-photo-1595108.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
            
            // Coastal/Ocean scenes
            ocean_waves: 'https://images.pexels.com/photos/1001682/pexels-photo-1001682.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
            coastal_city: 'https://images.pexels.com/photos/1032650/pexels-photo-1032650.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
            ocean_plastic: 'https://images.pexels.com/photos/2827392/pexels-photo-2827392.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
            
            // Polar/Arctic scenes
            ice_arctic: 'https://images.pexels.com/photos/1624496/pexels-photo-1624496.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
            polar_bears: 'https://images.pexels.com/photos/1054655/pexels-photo-1054655.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
            melting_ice: 'https://images.pexels.com/photos/3847667/pexels-photo-3847667.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
            
            // Mountain/Summit scenes
            mountain_peak: 'https://images.pexels.com/photos/33109/pexels-photo-33109.jpg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
            solar_mountain: 'https://images.pexels.com/photos/2800832/pexels-photo-2800832.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
            clean_air: 'https://images.pexels.com/photos/417173/pexels-photo-417173.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
            
            // Transportation
            electric_car: 'https://images.pexels.com/photos/110844/pexels-photo-110844.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
            bicycle_green: 'https://images.pexels.com/photos/100582/pexels-photo-100582.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
            public_transport: 'https://images.pexels.com/photos/378570/pexels-photo-378570.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
            
            // Character portraits (diverse, professional)
            scientist_woman: 'https://images.pexels.com/photos/2280549/pexels-photo-2280549.jpeg?auto=compress&cs=tinysrgb&w=400&h=400&dpr=1',
            farmer_man: 'https://images.pexels.com/photos/2280568/pexels-photo-2280568.jpeg?auto=compress&cs=tinysrgb&w=400&h=400&dpr=1',
            mayor_woman: 'https://images.pexels.com/photos/1181690/pexels-photo-1181690.jpeg?auto=compress&cs=tinysrgb&w=400&h=400&dpr=1',
            guide_diverse: 'https://images.pexels.com/photos/1181686/pexels-photo-1181686.jpeg?auto=compress&cs=tinysrgb&w=400&h=400&dpr=1',
            
            // Fallback images (simple, guaranteed to work)
            fallback_nature: 'data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 300"><rect width="400" height="300" fill="%2387CEEB"/><polygon points="50,250 100,150 150,250" fill="%23228B22"/><polygon points="250,250 300,150 350,250" fill="%23228B22"/><circle cx="350" cy="50" r="30" fill="%23FFD700"/></svg>',
            fallback_energy: 'data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 300"><rect width="400" height="300" fill="%234CAF50"/><rect x="150" y="100" width="100" height="60" fill="%232E7D32"/><polygon points="200,60 180,100 220,100" fill="%23FFD700"/></svg>'
        };
    }

    async preloadImages() {
        console.log('🖼️ Preloading realistic images...');
        
        const imagePromises = Object.entries(this.imageUrls).map(([key, url]) => {
            return this.loadImage(key, url).catch(error => {
                console.warn(`Failed to load image ${key}:`, error);
                return null;
            });
        });

        try {
            await Promise.allSettled(imagePromises);
            console.log('✅ Image preloading completed');
        } catch (error) {
            console.warn('⚠️ Some images failed to load, fallbacks will be used');
        }
    }

    loadImage(key, url) {
        return new Promise((resolve, reject) => {
            const img = new Image();
            img.crossOrigin = 'anonymous';
            
            img.onload = () => {
                this.images[key] = img;
                this.loadedImages.add(key);
                resolve(img);
            };
            
            img.onerror = () => {
                this.failedImages.add(key);
                reject(new Error(`Failed to load image: ${key}`));
            };
            
            // Set timeout to prevent hanging
            setTimeout(() => {
                if (!this.loadedImages.has(key) && !this.failedImages.has(key)) {
                    this.failedImages.add(key);
                    reject(new Error(`Image load timeout: ${key}`));
                }
            }, 10000);
            
            img.src = url;
        });
    }

    getImageForScene(sceneId) {
        const sceneImageMap = {
            home: ['home_solar', 'home_energy', 'led_bulbs'],
            rural: ['forest_green', 'wind_turbines', 'rural_farm'],
            coastal: ['ocean_waves', 'coastal_city'],
            polar: ['ice_arctic', 'polar_bears', 'melting_ice'],
            summit: ['mountain_peak', 'solar_mountain', 'clean_air']
        };

        const imageKeys = sceneImageMap[sceneId] || ['fallback_nature'];
        
        // Try to get a loaded image, fallback to SVG if needed
        for (const key of imageKeys) {
            if (this.loadedImages.has(key)) {
                return this.imageUrls[key];
            }
        }
        
        // Return fallback SVG
        return this.imageUrls.fallback_nature;
    }

    getCharacterImage(characterType) {
        const characterMap = {
            scientist: 'scientist_woman',
            farmer: 'farmer_man',
            mayor: 'mayor_woman',
            guide: 'guide_diverse'
        };

        const key = characterMap[characterType];
        return this.loadedImages.has(key) ? this.imageUrls[key] : this.imageUrls.fallback_nature;
    }

    applyImageToScene(sceneElement, sceneId) {
        if (!sceneElement) return;

        const imageUrl = this.getImageForScene(sceneId);
        
        // Apply as background with overlay for better text readability
        sceneElement.style.background = `
            linear-gradient(rgba(0, 0, 0, 0.3), rgba(0, 0, 0, 0.3)),
            url("${imageUrl}") center/cover no-repeat,
            linear-gradient(to bottom, #87CEEB 0%, #98FB98 100%)
        `;
        
        // Add smooth transition
        sceneElement.style.transition = 'background 0.5s ease-in-out';
    }

    // Create optimized CSS for character portraits
    getCharacterPortraitCSS(characterType) {
        const imageUrl = this.getCharacterImage(characterType);
        
        return `
            width: 80px;
            height: 80px;
            border-radius: 50%;
            background: url("${imageUrl}") center/cover no-repeat;
            border: 3px solid #fff;
            box-shadow: 0 5px 15px rgba(0, 0, 0, 0.3);
            transition: transform 0.3s ease;
        `;
    }
}

// Export for use in other modules
window.ImageManager = ImageManager;