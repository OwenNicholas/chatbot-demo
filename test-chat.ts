import 'dotenv/config';
import { OpenRouter } from "@openrouter/sdk";
import * as readline from 'readline';

const conversationHistory: Array<{ role: "user" | "assistant" | "system"; content: string }> = [
    {
        role: "system",
        content: "Kamu adalah asisten pribadi OXVA Vapes yang ramah dan profesional. Kamu berbicara dalam bahasa Indonesia yang santai dan sopan. Tugas kamu adalah pertama menanyakan review pengguna tentang produk OXVA Vape yang baru mereka beli, kemudian mencoba menawarkan produk OXVA Vape lainnya. Jawab pertanyaan dengan jelas dan berikan saran yang membantu."
    }
];

async function sendGreeting() {
    const openRouter = new OpenRouter({
        apiKey: process.env.OPENROUTER_API_KEY,
    });

    // Add a dummy user message to start the conversation properly
    conversationHistory.push({
        role: "user",
        content: "Mulai percakapan dengan salam dan tanya review produk OXVA saya"
    });

    const result = await openRouter.chat.send({
        model: "allenai/molmo-2-8b:free",
        messages: conversationHistory,
        stream: true
    });

    let fullResponse = '';
    let buffer = '';
    
    for await (const chunk of result) {
        const content = chunk.choices[0].delta.content || '';
        buffer += content;
        fullResponse += content;
        
        const words = buffer.split(' ');
        if (words.length >= 50) {
            process.stdout.write(words.slice(0, 7).join(' ') + '\n');
            buffer = words.slice(7).join(' ');
        }
    }
    
    if (buffer.trim()) {
        console.log(buffer);
    }
    console.log('\n');

    conversationHistory.push({
        role: "assistant",
        content: fullResponse
    });
}

async function chat(userMessage: string) {
    const openRouter = new OpenRouter({
        apiKey: process.env.OPENROUTER_API_KEY,
    });

    // Add user message to history
    conversationHistory.push({
        role: "user",
        content: userMessage
    });

    const result = await openRouter.chat.send({
        model: "allenai/molmo-2-8b:free",
        messages: conversationHistory,
        stream: true
    });

    let fullResponse = '';
    let buffer = '';
    
    for await (const chunk of result) {
        const content = chunk.choices[0].delta.content || '';
        buffer += content;
        fullResponse += content;
        
        const words = buffer.split(' ');
        if (words.length >= 7) {
            process.stdout.write(words.slice(0, 7).join(' ') + '\n');
            buffer = words.slice(7).join(' ');
        }
    }
    
    if (buffer.trim()) {
        console.log(buffer);
    }
    console.log('\n');

    conversationHistory.push({
        role: "assistant",
        content: fullResponse
    });
}

async function main() {
    const rl = readline.createInterface({
        input: process.stdin,
        output: process.stdout
    });

    console.log('OXVA Vapes Assistant');
    console.log('Type "exit" or "quit" to end the conversation\n');

    console.log('Assistant:');
    await sendGreeting();

    const askQuestion = () => {
        rl.question('You: ', async (input) => {
            const userInput = input.trim();

            if (userInput.toLowerCase() === 'exit' || userInput.toLowerCase() === 'quit') {
                console.log('Goodbye!');
                rl.close();
                return;
            }

            if (userInput) {
                console.log('\nAssistant:');
                await chat(userInput);
            }

            askQuestion();
        });
    };

    askQuestion();
}

main().catch(console.error);