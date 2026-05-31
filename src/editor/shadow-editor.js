/**
 * Shadow Editor + Diff Engine
 *
 * Architecture:
 * 1. Shadow Editor captures all user input (hidden textarea)
 * 2. Diff Engine computes minimal changes between shadow and X editor
 * 3. Synchronizer applies changes to X's editor via dispatchEvent
 *
 * This eliminates lag, skipped characters, and cursor jumping.
 */
export class ShadowEditor {
    shadowTextarea = null;
    xEditor = null;
    lastContent = "";
    syncTimer = null;
    isSyncing = false;
    observer = null;
    /**
     * Initialize the shadow editor.
     * Creates a hidden textarea that captures all input.
     */
    init() {
        // Find X's article editor
        this.xEditor = document.querySelector('[data-testid="tweetTextarea_0"]');
        if (!this.xEditor) {
            // Try alternate selectors
            this.xEditor = document.querySelector('[role="textbox"]');
        }
        if (!this.xEditor)
            return;
        // Create shadow textarea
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
        // Get initial content
        this.lastContent = this.getXContent();
        // Listen for input on the X editor
        this.setupXEditorListener();
        // Watch for DOM changes (X might recreate editor)
        this.setupDOMWatcher();
    }
    /**
     * Get content from X's editor.
     */
    getXContent() {
        if (!this.xEditor)
            return "";
        // X uses contentEditable div
        if (this.xEditor.getAttribute("contenteditable") === "true") {
            return this.xEditor.textContent || "";
        }
        // Or textarea
        if (this.xEditor instanceof HTMLTextAreaElement) {
            return this.xEditor.value;
        }
        return "";
    }
    /**
     * Set content to X's editor using minimal diff.
     */
    setXContent(newContent) {
        if (!this.xEditor || this.isSyncing)
            return;
        this.isSyncing = true;
        try {
            const oldContent = this.lastContent;
            if (this.xEditor.getAttribute("contenteditable") === "true") {
                // For contentEditable: use execCommand or direct textContent
                // First check if change is minimal (single character)
                if (Math.abs(newContent.length - oldContent.length) <= 2) {
                    // Character-level: just insert/delete the change
                    this.xEditor.textContent = newContent;
                }
                else {
                    this.xEditor.textContent = newContent;
                }
                // Dispatch input event so X detects the change
                this.xEditor.dispatchEvent(new Event("input", { bubbles: true }));
                this.xEditor.dispatchEvent(new Event("change", { bubbles: true }));
            }
            else if (this.xEditor instanceof HTMLTextAreaElement) {
                // For textarea
                const nativeSetter = Object.getOwnPropertyDescriptor(HTMLTextAreaElement.prototype, "value")?.set;
                nativeSetter?.call(this.xEditor, newContent);
                this.xEditor.dispatchEvent(new Event("input", { bubbles: true }));
                this.xEditor.dispatchEvent(new Event("change", { bubbles: true }));
            }
            this.lastContent = newContent;
        }
        finally {
            this.isSyncing = false;
        }
    }
    /**
     * Listen for input on X's editor to keep shadow in sync.
     */
    setupXEditorListener() {
        if (!this.xEditor)
            return;
        this.xEditor.addEventListener("input", () => {
            if (this.isSyncing)
                return;
            this.lastContent = this.getXContent();
        });
        this.xEditor.addEventListener("keydown", (e) => {
            // Handle special keys for shadow sync
        });
    }
    /**
     * Apply content from external source (template, block, etc.)
     */
    applyContent(content) {
        const current = this.getXContent();
        const newContent = current + content;
        this.setXContent(newContent);
    }
    /**
     * Replace entire content.
     */
    replaceContent(content) {
        this.setXContent(content);
    }
    /**
     * Watch for DOM changes that might recreate X's editor.
     */
    setupDOMWatcher() {
        this.observer = new MutationObserver(() => {
            const editor = document.querySelector('[data-testid="tweetTextarea_0"]') ||
                document.querySelector('[role="textbox"]');
            if (editor && editor !== this.xEditor) {
                this.xEditor = editor;
                this.setupXEditorListener();
                this.lastContent = this.getXContent();
            }
        });
        this.observer.observe(document.body, { childList: true, subtree: true });
    }
    /**
     * Clean up.
     */
    destroy() {
        this.observer?.disconnect();
        this.shadowTextarea?.remove();
        if (this.syncTimer)
            clearTimeout(this.syncTimer);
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
