import { openDB } from "idb";
const DB_NAME = "x-studio-pro";
const DB_VERSION = 1;
let db = null;
export async function getDB() {
    if (db)
        return db;
    db = await openDB(DB_NAME, DB_VERSION, {
        upgrade(database) {
            if (!database.objectStoreNames.contains("documents")) {
                database.createObjectStore("documents", { keyPath: "id" });
            }
            if (!database.objectStoreNames.contains("templates")) {
                database.createObjectStore("templates", { keyPath: "id" });
            }
            if (!database.objectStoreNames.contains("settings")) {
                database.createObjectStore("settings", { keyPath: "id" });
            }
        },
    });
    return db;
}
// Document operations
export async function saveDocument(id, title, content) {
    const database = await getDB();
    await database.put("documents", { id, title, content, updatedAt: Date.now() });
}
export async function getDocument(id) {
    const database = await getDB();
    return database.get("documents", id);
}
export async function getAllDocuments() {
    const database = await getDB();
    return database.getAll("documents");
}
export async function deleteDocument(id) {
    const database = await getDB();
    await database.delete("documents", id);
}
// Settings operations
export async function saveSetting(id, value) {
    const database = await getDB();
    await database.put("settings", { id, value, updatedAt: Date.now() });
}
export async function getSetting(id) {
    const database = await getDB();
    return database.get("settings", id);
}
// API Keys (stored in chrome.storage for security)
export async function saveApiKeys(keys) {
    await chrome.storage.local.set({ apiKeys: keys });
}
export async function getApiKeys() {
    const result = await chrome.storage.local.get("apiKeys");
    return result.apiKeys || {};
}
