import { useState } from 'react'
import { askAI } from '@/services/AIapi'

function AIIntegration() {

    const [question, setQuestion] = useState('')
    const [answer, setAnswer] = useState('')
    const [error, setError] = useState('')

    const handleSubmit = async (e) => {
        e.preventDefault()

        setAnswer('')
        setError('')

        try {
            const data = await askAI(question)

            setAnswer(JSON.stringify(data, null, 2))
        }
        catch (error) {
            setError(
                error.response?.data?.message || 'Failed to get AI response'
            )
        }
        
    }

    return (
        <div className="min-h-screen p-6 bg-gray-50">

            <div className="max-w-3xl mx-auto">

                <h1 className="text-3xl font-bold mb-2">
                    AI Assistant
                </h1>

                <p className="text-gray-600 mb-6">
                    Ask questions and get AI-generated responses.
                </p>

                <div className="bg-white p-6 rounded-xl shadow-sm border">

                    <form onSubmit={handleSubmit}>

                        <label className="block font-semibold mb-2">
                            Enter your question
                        </label>

                        <textarea
                            value={question}
                            onChange={(e) => setQuestion(e.target.value)}
                            placeholder="Enter your question here..."
                            className="w-full border border-gray-300 rounded-lg p-3 min-h-32 focus:outline-none focus:ring-2 focus:ring-blue-500"
                            required
                        />

                        <button
                            type="submit"
                            
                            className="mt-4 bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded"
                        >
                            
                        </button>

                    </form>

                    {error && (
                        <div className="mt-5 p-4 bg-red-50 text-red-600 rounded-lg">
                            {error}
                        </div>
                    )}

                    {answer && (
                        <div className="mt-6 p-5 bg-blue-50 rounded-lg">

                            <h2 className="text-xl font-bold mb-3">
                                AI Response
                            </h2>

                            <pre className="whitespace-pre-wrap break-words text-gray-700">
                                {answer}
                            </pre>

                        </div>
                    )}

                </div>

            </div>

        </div>
    )
}

export default AIIntegration