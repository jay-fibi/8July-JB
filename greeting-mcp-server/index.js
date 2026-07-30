#!/usr/bin/env node
/**
 * Greeting MCP Server
 * -------------------
 * A simple zero-dependency MCP (Model Context Protocol) server that
 * communicates over stdio using newline-delimited JSON-RPC 2.0 messages.
 *
 * Tools exposed:
 *   - greet    : Greet a person by name (optionally in en / es / fr)
 *   - farewell : Say goodbye to a person by name
 */

import readline from "node:readline";

const SERVER_INFO = {
  name: "greeting-server",
  version: "1.0.0",
};

const GREETINGS = {
  en: (name) => `Hello, ${name}! Nice to meet you. 👋`,
  es: (name) => `¡Hola, ${name}! Mucho gusto. 👋`,
  fr: (name) => `Bonjour, ${name} ! Enchanté de faire ta connaissance. 👋`,
};

const FAREWELLS = {
  en: (name) => `Goodbye, ${name}! Have a great day! 👋`,
  es: (name) => `¡Adiós, ${name}! ¡Que tengas un gran día! 👋`,
  fr: (name) => `Au revoir, ${name} ! Passe une excellente journée ! 👋`,
};

const TOOLS = [
  {
    name: "greet",
    description:
      "Greet a person by name. Optionally choose a language: 'en' (English, default), 'es' (Spanish) or 'fr' (French).",
    inputSchema: {
      type: "object",
      properties: {
        name: {
          type: "string",
          description: "The name of the person to greet",
        },
        language: {
          type: "string",
          enum: ["en", "es", "fr"],
          description: "Language of the greeting (default: 'en')",
        },
      },
      required: ["name"],
    },
  },
  {
    name: "farewell",
    description:
      "Say goodbye to a person by name. Optionally choose a language: 'en' (English, default), 'es' (Spanish) or 'fr' (French).",
    inputSchema: {
      type: "object",
      properties: {
        name: {
          type: "string",
          description: "The name of the person to say goodbye to",
        },
        language: {
          type: "string",
          enum: ["en", "es", "fr"],
          description: "Language of the farewell (default: 'en')",
        },
      },
      required: ["name"],
    },
  },
];

// IMPORTANT: anything that is not a protocol message MUST go to stderr,
// because stdout is reserved exclusively for JSON-RPC messages.
function log(...args) {
  console.error("[greeting-mcp-server]", ...args);
}

function send(message) {
  process.stdout.write(JSON.stringify(message) + "\n");
}

function sendResult(id, result) {
  send({ jsonrpc: "2.0", id, result });
}

function sendError(id, code, message) {
  send({ jsonrpc: "2.0", id, error: { code, message } });
}

function textResult(text) {
  return { content: [{ type: "text", text }] };
}

function callTool(name, args = {}) {
  const language = args.language && GREETINGS[args.language] ? args.language : "en";

  if (name === "greet") {
    if (!args.name || typeof args.name !== "string") {
      throw new Error("Missing required argument: 'name' (string)");
    }
    return textResult(GREETINGS[language](args.name));
  }

  if (name === "farewell") {
    if (!args.name || typeof args.name !== "string") {
      throw new Error("Missing required argument: 'name' (string)");
    }
    return textResult(FAREWELLS[language](args.name));
  }

  const err = new Error(`Unknown tool: ${name}`);
  err.code = -32601;
  throw err;
}

function handleMessage(message) {
  const { id, method, params } = message;

  switch (method) {
    case "initialize": {
      const requestedVersion = params && params.protocolVersion;
      sendResult(id, {
        protocolVersion: requestedVersion || "2024-11-05",
        capabilities: { tools: {} },
        serverInfo: SERVER_INFO,
      });
      log("Initialized. Protocol version:", requestedVersion || "2024-11-05");
      break;
    }

    case "notifications/initialized":
    case "notifications/cancelled":
      // Notifications require no response.
      break;

    case "ping":
      sendResult(id, {});
      break;

    case "tools/list":
      sendResult(id, { tools: TOOLS });
      break;

    case "tools/call": {
      try {
        const result = callTool(params.name, params.arguments || {});
        sendResult(id, result);
      } catch (err) {
        sendError(id, err.code || -32602, err.message);
      }
      break;
    }

    case "resources/list":
      sendResult(id, { resources: [] });
      break;

    case "prompts/list":
      sendResult(id, { prompts: [] });
      break;

    default:
      // Only requests (messages with an id) get an error response.
      if (id !== undefined) {
        sendError(id, -32601, `Method not found: ${method}`);
      }
  }
}

const rl = readline.createInterface({
  input: process.stdin,
  terminal: false,
});

rl.on("line", (line) => {
  const trimmed = line.trim();
  if (!trimmed) return;

  let message;
  try {
    message = JSON.parse(trimmed);
  } catch {
    sendError(null, -32700, "Parse error: invalid JSON");
    return;
  }

  try {
    handleMessage(message);
  } catch (err) {
    log("Unhandled error while handling message:", err);
  }
});

rl.on("close", () => {
  log("stdin closed, shutting down.");
  process.exit(0);
});

log("Greeting MCP server running on stdio. Tools: greet, farewell");
