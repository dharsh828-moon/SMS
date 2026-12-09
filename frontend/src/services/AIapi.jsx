import axios from 'axios'

const AI_API_URL = 'http://localhost:5000/api/ai/ask'

export const askAI = async (question) => {
    const response = await axios.post(AI_API_URL, {
        question: question
    })

    return response.data
}