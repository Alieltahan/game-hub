import axios from "axios";

const apiKey = import.meta.env.VITE_API_KEY;

if (!apiKey) {
    console.warn("VITE_API_KEY is not set. Copy .env.example to .env and add your RAWG key.");
}

export default axios.create({
    baseURL: "https://api.rawg.io/api",
    params: {
        key: apiKey
    }
})
