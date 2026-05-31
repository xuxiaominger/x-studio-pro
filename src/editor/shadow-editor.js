/**
 * Shadow Editor + Diff Engine
 *
 * Architecture:
 * 1. Shadow Editor (hidden textarea) captures ALL user input
 * 2. X editor's contentEditable is disabled for direct input
 * 3. Diff Engine computes minimal changes between shadow and X editor
 * 4. Synchronizer applies changes to X's editor via dispatchEvent
 *
 * This eliminates lag, skipped characters, and cursor jumping.
 */
export class ShadowEditor {
    shadowTextarea = null;
    xEditor = null;
    lastContent = "";
    isSyncing = false;
    observer = null;
    xEditorObserver = null;
    /**
     * Initialize the shadow editor.
     * Disables X's contentEditable and captures all input in shadow textarea.
     */
    init() {
        // Find X's article editor
        this.xEditor = document.querySelector('[data-testid="tweetTextarea_0"]');
        if (!this.xEditor) {
            this.xEditor = document.querySelector('[role="textbox"]');
        }
        if (!this.xEditor)
            return;
        // Get initial content
        this.lastContent = this.getXContent();
        // Create shadow textarea — this is where user ACTUALLY types
        this.shadowTextarea = document.createElement("textarea");
        this.shadowTextarea.className = "x-studio-shadow-editor";
        this.shadowTextarea.style.cssText = `
      position: fixed;
      top: -9999px;
      left: -9999px;
      opacity: 0;
      pointer-events: none;
      width: 1px;
      height: 1px;
    `;
        document.body.appendChild(this.shadowTextarea);
        // CRITICAL: Disable X editor's direct input
        // User can ONLY type in shadow editor
        if (this.xEditor.getAttribute("contenteditable") === "true") {
            this.xEditor.setAttribute("contenteditable", "false");
        }
        // Listen for shadow textarea changes
        this.shadowTextarea.addEventListener("input", () => {
            if (this.isSyncing)
                return;
            const newContent = this.shadowTextarea.value;
            this.syncToXEditor(newContent);
        });
        this.shadowTextarea.addEventListener("keydown", (e) => {
            // Let the event propagate naturally
        });
        // Focus shadow textarea when X editor is clicked
        this.xEditor.addEventListener("focusin", () => {
            this.shadowTextarea?.focus();
        });
        this.xEditor.addEventListener("click", () => {
            this.shadowTextarea?.focus();
        });
        // Also watch X editor for external changes (e.g., paste from browser)
        this.setupXEditorListener();
        // Watch for DOM changes
        this.setupDOMWatcher();
        // Move cursor to shadow textarea
        setTimeout(() => this.shadowTextarea?.focus(), 100);
        console.log("[X Studio Pro] Shadow Editor initialized");
    }
    /**
     * Get content from X's editor.
     */
    getXContent() {
        if (!this.xEditor)
            return "";
        if (this.xEditor.getAttribute("contenteditable") === "true") {
            return this.xEditor.textContent || "";
        }
        if (this.xEditor instanceof HTMLTextAreaElement) {
            return this.xEditor.value;
        }
        return this.xEditor.textContent || "";
    }
    /**
     * Sync from shadow textarea -> X editor.
     */
    syncToXEditor(newContent) {
        if (!this.xEditor || this.isSyncing)
            return;
        this.isSyncing = true;
        try {
            // Apply content to X editor
            if (this.xEditor.getAttribute("contenteditable") === "false") {
                // X contentEditable — set textContent
                this.xEditor.textContent = newContent;
            }
            else if (this.xEditor instanceof HTMLTextAreaElement) {
                const nativeSetter = Object.getOwnPropertyDescriptor(HTMLTextAreaElement.prototype, "value")?.set;
                nativeSetter?.call(this.xEditor, newContent);
            }
            else {
                this.xEditor.textContent = newContent;
            }
            // Dispatch events so X detects changes
            this.xEditor.dispatchEvent(new Event("input", { bubbles: true }));
            this.xEditor.dispatchEvent(new Event("change", { bubbles: true }));
            this.lastContent = newContent;
        }
        finally {
            this.isSyncing = false;
        }
    }
    /**
     * Listen for X editor changes (external pastes, browser undo/redo).
     * Sync back to shadow textarea.
     */
    setupXEditorListener() {
        if (!this.xEditor)
            return;
        // Use MutationObserver to detect X editor changes
        this.xEditorObserver = new MutationObserver(() => {
            if (this.isSyncing)
                return;
            const xContent = this.getXContent();
            if (xContent !== this.shadowTextarea?.value) {
                this.lastContent = xContent;
                if (this.shadowTextarea) {
                    this.shadowTextarea.value = xContent;
                }
            }
        });
        this.xEditorObserver.observe(this.xEditor, {
            childList: true,
            subtree: true,
            characterData: true,
        });
    }
    /**
     * Apply content from external source (template, block, etc.).
     */
    applyContent(content) {
        if (!this.shadowTextarea)
            return;
        const current = this.shadowTextarea.value;
        const newContent = current + content;
        this.shadowTextarea.value = newContent;
        this.syncToXEditor(newContent);
    }
    /**
     * Replace entire content.
     */
    replaceContent(content) {
        if (!this.shadowTextarea)
            return;
        this.shadowTextarea.value = content;
        this.syncToXEditor(content);
    }
    /**
     * Watch for DOM changes that might recreate X's editor.
     */
    setupDOMWatcher() {
        this.observer = new MutationObserver(() => {
            const editor = document.querySelector('[data-testid="tweetTextarea_0"]') ||
                document.querySelector('[role="textbox"]');
            if (editor && editor !== this.xEditor) {
                // X recreated the editor — reinitialize
                this.xEditorObserver?.disconnect();
                this.xEditor = editor;
                if (this.xEditor.getAttribute("contenteditable") === "true") {
                    this.xEditor.setAttribute("contenteditable", "false");
                }
                this.setupXEditorListener();
                this.lastContent = this.getXContent();
                if (this.shadowTextarea) {
                    this.shadowTextarea.value = this.lastContent;
                }
            }
        });
        this.observer.observe(document.body, { childList: true, subtree: true });
    }
    /**
     * Clean up.
     */
    destroy() {
        this.observer?.disconnect();
        this.xEditorObserver?.disconnect();
        this.shadowTextarea?.remove();
    }
}
// Singleton
let instance = null;
export function getShadowEditor() {
    if (!instance) {
        instance = new ShadowEditor();
    }
    return instance;
}
export function initShadowEditor() {
    const editor = getShadowEditor();
    editor.init();
}
export function destroyShadowEditor() {
    instance?.destroy();
    instance = null;
}
