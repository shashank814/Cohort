import { ChatGroq } from "@langchain/groq";
import { getApiKey } from "../../utils/file.utils.js";
import { AIMessage } from "langchain";
import { upsertFiles } from "../tools/files.tool.js";
import * as fileTools from "../tools/files.tool.js";

/**
 * Handles the LLM node logic for the state graph.
 * @param {Object} state - The current state of the graph
 * @returns {Promise<Object>} - The updated state after processing
 */
export async function LLMNode(state, config) {

  const model = new ChatGroq({
    model: "openai/gpt-oss-120b",
    apiKey: (await getApiKey()).apiKey,
  });

  const modelWithTool = model.bindTools([upsertFiles]);

  const stream = await modelWithTool.stream(state.messages);

  process.stdout.write("[AI]: ");

  let aiMessages = null;

  for await (const chunk of stream) {
    process.stdout.write(chunk.text);
    if (!aiMessages) aiMessages = chunk;
    else aiMessages = aiMessages.concat(chunk);
  }

  process.stdout.write("\n");

  return {
    messages: [...state.messages, aiMessages],
  };
}



/**
 * Handle the tool calls from the AI
 * @param {Object} State - The state of the Graph
 * @returns {Promise<Object>} - The updated state after handling tool calls
 */
export async function ToolNode(state, config) {
  const messages = state.messages;
  const lastMessage = state.messages[state.messages.length - 1];
  const toolCalls = lastMessage.tool_calls;

  /**
   * toolCalls = [
   * {
   *   name: upsertFilesTool
   *   args: {
   *       files: [
   *           {
   *              path: "/index.html"
   *              content: "<html></html>"
   *           }
   *       ]
   *   }
   * }
   * id: "hbsjbdjsehnhrexbnh",
   * type: "Tool_Call"
   * ]
   */

  /**
   * fileTools = {
   *    upsertFilesTool: Tool,
   * }
   */

  const toolResults = await Promise.all(toolCalls.map(async (toolCall) => {
    return await fileTools[toolCall.name].invoke(toolCall)
  }));

  return {
    messages: [
      ...state.messages,
      ...toolResults
    ]
  }
}
