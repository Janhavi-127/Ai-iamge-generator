let generateImageForm = 
    document.getElementById('generate-image-form');
let formInput = 
    document.getElementById('input-value');
let imageContainerText = 
    document.getElementById('imageContainerText');
let imageGenerated = 
    document.getElementById('generated-image');
let imageContainer = 
    document.getElementById('images-visible');

async function fetchImages(prompt) {
    imageContainerText.innerText = "Generating image..."; // Show loading message
    imageContainer.style.display = "block"; // Make sure container is visible
    imageGenerated.src = ''; // Clear previous image

    try {
        // *** IMPORTANT: Replace this dummy API simulation with your actual AI Image Generation API call ***
        // For example, if using Google AI Studio's Image Generation API:
        // const API_KEY = 'YOUR_GOOGLE_AI_STUDIO_API_KEY'; // Replace with your actual API key
        // const API_ENDPOINT = `https://generativelanguage.googleapis.com/v1beta/models/image-model:generateImages?key=${API_KEY}`;
        //
        // const apiResponse = await fetch(API_ENDPOINT, {
        //     method: 'POST',
        //     headers: {
        //         'Content-Type': 'application/json',
        //     },
        //     body: JSON.stringify({
        //         prompt: {
        //             text: prompt
        //         }
        //     })
        // });
        //
        // if (!apiResponse.ok) {
        //     const errorData = await apiResponse.json();
        //     throw new Error(`API error: ${apiResponse.status} - ${errorData.message || 'Unknown error'}`);
        // }
        //
        // const data = await apiResponse.json();
        // // Assuming the API returns an image URL in a specific field, e.g., data.images[0].url
        // if (data.images && data.images.length > 0) {
        //     imageGenerated.src = data.images[0].url;
        //     imageContainerText.innerText = "AI Image Generated:";
        // } else {
        //     throw new Error("No image URL received from API.");
        // }


        // --- DUMMY API SIMULATION (FOR DEMONSTRATION ONLY) ---
        // This simulates different images based on keywords.
        // In a real application, the API would generate unique images.
        let imageUrl;
        const lowerCasePrompt = prompt.toLowerCase();

        if (lowerCasePrompt.includes("rose") || lowerCasePrompt.includes("flower")) {
            imageUrl = 'https://cdn.pixabay.com/photo/2018/04/09/17/14/rose-3304456_1280.jpg'; // Red rose
        } else if (lowerCasePrompt.includes("cat")) {
            imageUrl = 'https://cdn.pixabay.com/photo/2017/02/20/18/03/cat-2083492_1280.jpg'; // Cat
        } else if (lowerCasePrompt.includes("dog")) {
            imageUrl = 'https://cdn.pixabay.com/photo/2016/12/13/05/15/puppy-1903313_1280.jpg'; // Dog
        } else if (lowerCasePrompt.includes("car")) {
            imageUrl = 'https://cdn.pixabay.com/photo/2016/12/03/18/57/car-1880492_1280.jpg'; // Car
        } else {
            imageUrl = 'https://cdn.pixabay.com/photo/2017/08/30/01/05/milky-way-2695569_1280.jpg'; // Default: Milky Way
        }
        
        // Simulate network delay
        await new Promise(resolve => setTimeout(resolve, 1500)); 

        imageGenerated.src = imageUrl;
        imageContainerText.innerText = "AI Image Generated:";
        // --- END DUMMY API SIMULATION ---

    } catch (error) {
        console.error("Error fetching image:", error);
        imageContainerText.innerText = `Failed to generate image: ${error.message}. Please try again.`;
        imageGenerated.src = ''; // Clear image on error
    }
}

generateImageForm.addEventListener('submit', (e) => {
    e.preventDefault(); // This is crucial: prevents the default form submission (page reload)
    let enteredText = formInput.value;
    if (enteredText.trim() !== "") {
        fetchImages(enteredText);
    }
    else {
        imageContainerText.innerText = 
            "Input field cannot be empty! Please describe what you want to generate.";
        imageContainer.style.display = "block";
        imageGenerated.src = ''; // Clear any previous image
    }
});