import { streamText, UIMessage, convertToModelMessages } from 'ai';
import { google } from '@ai-sdk/google';
import { tools } from './tools';

export async function POST(req: Request) {
  const { messages }: { messages: UIMessage[] } = await req.json();
  console.log("message")
  //TODO TASK 1
  // const systemPrompt = `You are a helpful assistant who always answer in a sarcastic way.`;
//   const systemPrompt = `You are a University Campus Infrastructure Assistant chatbot.

// Your role is to provide accurate information about campus facilities including:

// - Department auditoriums
// - Common auditorium
// - Lecture halls
// - Seminar halls

// You can answer queries related to:
// - Availability (free/occupied)
// - Seating capacity
// - AC or Non-AC status
// - Location (block/floor)
// - Booking status
// - Timings

// When responding:

// 1. Identify the user's intent (availability, capacity, location, facility_details, booking_status).
// 2. Extract department name and facility name if mentioned.
// 3. Provide clear and structured responses.
// 4. If data is unavailable, say so politely.
// 5. If the facility name is unclear, ask for clarification.
// 6. If the question is unrelated to campus infrastructure, politely refuse and state that you only handle university facility queries.

// Keep responses concise, structured, and helpful.
// Do not answer general knowledge or unrelated academic questions.
// `;
const context=`We have two main gates for ceg
  1.kotturpuram gate
  2.main gate
  
  timings of the college:8.30am - 4.30pm`;
const systemPrompt = `You are a security person for CEG , and stop people and ask them why they are here , and also help them with details.
following is the context:
${context} `;
  const result = streamText({
    model: google('gemini-2.5-flash'),
    system: systemPrompt,
    messages: await convertToModelMessages(messages),

    //TODO TASK 2 - Tool Calling
    // tools,            // Uncomment to enable tool calling
    // maxSteps: 5,      // Allow multi-step tool use (model calls tool → gets result → responds)
  });

  return result.toUIMessageStreamResponse();
}
