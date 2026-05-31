"use strict";
chrome.runtime.onInstalled.addListener(() => {
    console.log("[X Studio Pro] Installed");
});
chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
    if (message.type === "XSTUDIO_AI_REQUEST") {
        handleAIRequest(message.payload).then(sendResponse);
        return true;
    }
    if (message.type === "XSTUDIO_IMPORT_DOCX") {
        handleDocxImport(message.payload).then(sendResponse);
        return true;
    }
});
async function handleAIRequest(payload) {
    try {
        const { apiKeys } = await chrome.storage.local.get("apiKeys");
        const keys = apiKeys || {};
        switch (payload.provider) {
            case "openai":
                return await callOpenAI(keys.openai, payload.prompt);
            case "grok":
                return await callGrok(keys.grok, payload.prompt);
            case "gemini":
                return await callGemini(keys.gemini, payload.prompt);
            case "deepseek":
                return await callDeepSeek(keys.deepseek, payload.prompt);
            default:
                return { error: "Unknown provider" };
        }
    }
    catch (e) {
        return { error: e.message };
    }
}
async function callOpenAI(apiKey, prompt) {
    const res = await fetch("https://api.openai.com/v1/chat/completions", {
        method: "POST",
        headers: { "Content-Type": "application/json", Authorization: `Bearer ${apiKey}` },
        body: JSON.stringify({ model: "gpt-4o", messages: [{ role: "user", content: prompt }] }),
    });
    const data = await res.json();
    return { text: data.choices?.[0]?.message?.content || "" };
}
async function callGrok(apiKey, prompt) {
    const res = await fetch("https://api.x.ai/v1/chat/completions", {
        method: "POST",
        headers: { "Content-Type": "application/json", Authorization: `Bearer ${apiKey}` },
        body: JSON.stringify({ model: "grok-2", messages: [{ role: "user", content: prompt }] }),
    });
    const data = await res.json();
    return { text: data.choices?.[0]?.message?.content || "" };
}
async function callGemini(apiKey, prompt) {
    const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${apiKey}`;
    const res = await fetch(url, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ contents: [{ parts: [{ text: prompt }] }] }),
    });
    const data = await res.json();
    return { text: data.candidates?.[0]?.content?.parts?.[0]?.text || "" };
}
async function callDeepSeek(apiKey, prompt) {
    const res = await fetch("https://api.deepseek.com/v1/chat/completions", {
        method: "POST",
        headers: { "Content-Type": "application/json", Authorization: `Bearer ${apiKey}` },
        body: JSON.stringify({ model: "deepseek-chat", messages: [{ role: "user", content: prompt }] }),
    });
    const data = await res.json();
    return { text: data.choices?.[0]?.message?.content || "" };
}
async function handleDocxImport(payload) {
    return { text: "Imported content from .docx (processed)" };
}
