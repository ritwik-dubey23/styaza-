// Utility service to detect user's current city via browser geolocation API

export const detectCurrentLocation = () => {
  return new Promise((resolve) => {
    if (!navigator.geolocation) {
      resolve({ city: 'Koramangala, Bengaluru', lat: 12.9352, lng: 77.6245 });
      return;
    }

    navigator.geolocation.getCurrentPosition(
      async (position) => {
        const { latitude, longitude } = position.coords;
        try {
          // OpenStreetMap Nominatim reverse geocoding API
          const response = await fetch(
            `https://nominatim.openstreetmap.org/reverse?format=json&lat=${latitude}&lon=${longitude}&zoom=14`
          );
          const data = await response.json();
          const city =
            data.address?.city ||
            data.address?.town ||
            data.address?.suburb ||
            data.address?.county ||
            'Detected Location';
          
          const state = data.address?.state || '';
          const locationName = `${city}${state ? ', ' + state : ''}`;
          
          resolve({ city: locationName, lat: latitude, lng: longitude });
        } catch (err) {
          // Fallback if reverse geocoding request fails
          resolve({ city: 'Indore, Madhya Pradesh', lat: 22.7196, lng: 75.8577 });
        }
      },
      (error) => {
        // Fallback if user denies location permission
        console.warn('Geolocation permission denied or timeout:', error.message);
        resolve({ city: 'Koramangala, Bengaluru', lat: 12.9352, lng: 77.6245 });
      },
      { timeout: 8000 }
    );
  });
};
