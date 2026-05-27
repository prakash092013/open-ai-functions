import OpenAI from "openai"
import { getCurrentWeather, getLocation } from "./tools.js"

const apiKey = localStorage.getItem("OPENAI_API_KEY")
if (!apiKey) {
    throw new Error(
        'Missing API key. Set it in DevTools: localStorage.setItem("OPENAI_API_KEY", "sk-...")'
    )
}

export const openai = new OpenAI({
    apiKey,
    dangerouslyAllowBrowser: true
})

const availableFunctions = {
    getCurrentWeather,
    getLocation
}

async function agent(query) {
    const messages = [
        { role: "system", content: "You are a helpful AI agent. Give highly specific answers based on the information you're provided. Prefer to gather information with the tools provided to you rather than giving basic, generic answers." },
        { role: "user", content: query }
    ]
    
    const MAX_ITERATIONS = 5
    
    for (let i = 0; i < MAX_ITERATIONS; i++) {
        console.log(`Iteration #${i + 1}`)
        const response = await openai.chat.completions.create({
            model: "gpt-3.5-turbo",
            messages,
            tools: []
        })

        const responseText = response.choices[0].message.content
        console.log(responseText)
    }
}

// console.log(await agent("What are some activity ideas that I can do this afternoon based on my location and weather?"))
