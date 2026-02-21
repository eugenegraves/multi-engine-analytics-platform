import"../../chunk-fwp20etz.js";

// node_modules/@absolutejs/absolute/types/client.ts
var hmrState = {
  isConnected: false,
  isFirstHMRUpdate: true,
  isHMRUpdating: false,
  pingInterval: null,
  reconnectTimeout: null
};

// node_modules/@absolutejs/absolute/dist/dev/client/frameworkDetect.ts
var detectCurrentFramework = () => {
  if (window.__HMR_FRAMEWORK__)
    return window.__HMR_FRAMEWORK__;
  const path = window.location.pathname;
  if (path === "/vue" || path.startsWith("/vue/"))
    return "vue";
  if (path === "/svelte" || path.startsWith("/svelte/"))
    return "svelte";
  if (path === "/htmx" || path.startsWith("/htmx/"))
    return "htmx";
  if (path === "/html" || path.startsWith("/html/"))
    return "html";
  if (path === "/")
    return "html";
  if (path === "/react" || path.startsWith("/react/"))
    return "react";
  if (window.__REACT_ROOT__)
    return "react";
  return null;
};
var getComponentNameFromPath = (filePath) => {
  if (!filePath)
    return null;
  const parts = filePath.replace(/\\/g, "/").split("/");
  const fileName = parts[parts.length - 1] || "";
  const baseName = fileName.replace(/\.(tsx?|jsx?|vue|svelte|html)$/, "");
  return baseName.split(/[-_]/).map(function(word) {
    return word.charAt(0).toUpperCase() + word.slice(1);
  }).join("");
};
var findIndexPath = (manifest, sourceFile, framework) => {
  if (!manifest)
    return null;
  if (sourceFile) {
    const componentName = getComponentNameFromPath(sourceFile);
    if (componentName) {
      const indexKey = componentName + "Index";
      if (manifest[indexKey])
        return manifest[indexKey];
    }
  }
  const frameworkPatterns = {
    react: /react/i,
    svelte: /svelte/i,
    vue: /vue/i
  };
  const pattern = frameworkPatterns[framework];
  for (const key in manifest) {
    if (key.endsWith("Index") && (!pattern || pattern.test(key) || manifest[key].includes("/" + framework + "/"))) {
      return manifest[key];
    }
  }
  return null;
};

// node_modules/@absolutejs/absolute/dist/dev/client/errorOverlay.ts
var errorOverlayElement = null;
var currentOverlayKind = null;
var frameworkLabels = {
  angular: "Angular",
  assets: "Assets",
  html: "HTML",
  htmx: "HTMX",
  react: "React",
  svelte: "Svelte",
  unknown: "Unknown",
  vue: "Vue"
};
var frameworkColors = {
  angular: "#dd0031",
  assets: "#563d7c",
  html: "#e34c26",
  htmx: "#1a365d",
  react: "#61dafb",
  svelte: "#ff3e00",
  unknown: "#94a3b8",
  vue: "#42b883"
};
var removeOverlayElement = () => {
  if (errorOverlayElement && errorOverlayElement.parentNode) {
    errorOverlayElement.parentNode.removeChild(errorOverlayElement);
  }
  errorOverlayElement = null;
  currentOverlayKind = null;
};
var hideErrorOverlay = () => {
  const elm = errorOverlayElement;
  if (!elm || !elm.parentNode) {
    removeOverlayElement();
    return;
  }
  elm.style.transition = "opacity 150ms ease-out";
  elm.style.opacity = "0";
  errorOverlayElement = null;
  currentOverlayKind = null;
  setTimeout(() => {
    if (elm.parentNode)
      elm.parentNode.removeChild(elm);
  }, 150);
};
var isRuntimeErrorOverlay = () => currentOverlayKind === "runtime";
var showErrorOverlay = (opts) => {
  const message = opts.message || "Build failed";
  const file = opts.file;
  const line = opts.line;
  const column = opts.column;
  const lineText = opts.lineText;
  const framework = (opts.framework || "unknown").toLowerCase();
  const frameworkLabel = frameworkLabels[framework] || framework;
  const accent = frameworkColors[framework] || "#94a3b8";
  removeOverlayElement();
  currentOverlayKind = opts.kind || "compilation";
  const overlay = document.createElement("div");
  overlay.id = "absolutejs-error-overlay";
  overlay.setAttribute("data-hmr-overlay", "true");
  overlay.style.cssText = 'position:fixed;inset:0;z-index:2147483647;background:linear-gradient(135deg,rgba(15,23,42,0.98) 0%,rgba(30,41,59,0.98) 100%);backdrop-filter:blur(12px);color:#e2e8f0;font-family:"JetBrains Mono","Fira Code",ui-monospace,SFMono-Regular,Menlo,Monaco,Consolas,monospace;font-size:14px;line-height:1.6;overflow:auto;padding:32px;box-sizing:border-box;display:flex;align-items:flex-start;justify-content:center;';
  const card = document.createElement("div");
  card.style.cssText = "max-width:720px;width:100%;background:rgba(30,41,59,0.6);border:1px solid rgba(71,85,105,0.5);border-radius:16px;box-shadow:0 25px 50px -12px rgba(0,0,0,0.5),0 0 0 1px rgba(255,255,255,0.05);overflow:hidden;";
  const header = document.createElement("div");
  header.style.cssText = "display:flex;align-items:center;justify-content:space-between;gap:16px;padding:20px 24px;background:rgba(15,23,42,0.5);border-bottom:1px solid rgba(71,85,105,0.4);";
  header.innerHTML = '<div style="display:flex;align-items:center;gap:12px;"><span style="font-weight:700;font-size:20px;color:#fff;letter-spacing:-0.02em;">AbsoluteJS</span><span style="padding:5px 10px;border-radius:8px;font-size:12px;font-weight:600;background:' + accent + ';color:#fff;opacity:0.95;box-shadow:0 2px 4px rgba(0,0,0,0.2);">' + frameworkLabel + '</span></div><span style="color:#94a3b8;font-size:13px;font-weight:500;">' + (opts.kind === "runtime" ? "Runtime Error" : "Compilation Error") + "</span>";
  card.appendChild(header);
  const content = document.createElement("div");
  content.style.cssText = "padding:24px;";
  const errorSection = document.createElement("div");
  errorSection.style.cssText = "margin-bottom:20px;";
  const errorLabel = document.createElement("div");
  errorLabel.style.cssText = "font-size:11px;font-weight:600;text-transform:uppercase;letter-spacing:0.08em;color:#94a3b8;margin-bottom:8px;";
  errorLabel.textContent = "What went wrong";
  errorSection.appendChild(errorLabel);
  const msgEl = document.createElement("pre");
  msgEl.style.cssText = "margin:0;padding:16px 20px;background:rgba(239,68,68,0.12);border:1px solid rgba(239,68,68,0.25);border-radius:10px;overflow-x:auto;white-space:pre-wrap;word-break:break-word;color:#fca5a5;font-size:13px;line-height:1.5;";
  msgEl.textContent = message;
  errorSection.appendChild(msgEl);
  content.appendChild(errorSection);
  if (file || line != null || column != null || lineText) {
    const locSection = document.createElement("div");
    locSection.style.cssText = "margin-bottom:20px;";
    const locLabel = document.createElement("div");
    locLabel.style.cssText = "font-size:11px;font-weight:600;text-transform:uppercase;letter-spacing:0.08em;color:#94a3b8;margin-bottom:8px;";
    locLabel.textContent = "Where";
    locSection.appendChild(locLabel);
    const locParts = [];
    if (file)
      locParts.push(file);
    if (line != null)
      locParts.push(String(line));
    if (column != null)
      locParts.push(String(column));
    const loc = locParts.join(":") || "Unknown location";
    const locEl = document.createElement("div");
    locEl.style.cssText = "padding:12px 20px;background:rgba(71,85,105,0.3);border-radius:10px;border:1px solid rgba(71,85,105,0.4);color:#cbd5e1;font-size:13px;";
    locEl.textContent = loc;
    locSection.appendChild(locEl);
    if (lineText) {
      const codeBlock = document.createElement("pre");
      codeBlock.style.cssText = "margin:8px 0 0;padding:14px 20px;background:rgba(15,23,42,0.8);border-radius:10px;border:1px solid rgba(71,85,105,0.4);color:#94a3b8;font-size:13px;overflow-x:auto;white-space:pre;";
      codeBlock.textContent = lineText;
      locSection.appendChild(codeBlock);
    }
    content.appendChild(locSection);
  }
  const footer = document.createElement("div");
  footer.style.cssText = "display:flex;justify-content:flex-end;padding-top:8px;";
  const dismiss = document.createElement("button");
  dismiss.textContent = "Dismiss";
  dismiss.style.cssText = "padding:10px 20px;background:" + accent + ";color:#fff;border:none;border-radius:10px;font-size:13px;font-weight:600;cursor:pointer;box-shadow:0 2px 8px rgba(0,0,0,0.2);transition:opacity 0.15s,transform 0.15s;";
  dismiss.onmouseover = function() {
    dismiss.style.opacity = "0.9";
    dismiss.style.transform = "translateY(-1px)";
  };
  dismiss.onmouseout = function() {
    dismiss.style.opacity = "1";
    dismiss.style.transform = "translateY(0)";
  };
  dismiss.onclick = hideErrorOverlay;
  footer.appendChild(dismiss);
  content.appendChild(footer);
  card.appendChild(content);
  overlay.appendChild(card);
  document.body.appendChild(overlay);
  errorOverlayElement = overlay;
};

// node_modules/@absolutejs/absolute/dist/dev/client/handlers/react.ts
var handleReactUpdate = (message) => {
  const currentFramework = detectCurrentFramework();
  if (currentFramework !== "react")
    return;
  const hasComponentChanges = message.data.hasComponentChanges !== false;
  const hasCSSChanges = message.data.hasCSSChanges === true;
  const cssPath = message.data.manifest && message.data.manifest.ReactExampleCSS;
  if (!hasComponentChanges && hasCSSChanges && cssPath) {
    reloadReactCSS(cssPath);
    return;
  }
  const win = window;
  const componentKey = win.__REACT_COMPONENT_KEY__;
  const newUrl = componentKey && message.data.manifest?.[componentKey];
  const refreshRuntime = win.$RefreshRuntime$;
  if (newUrl && refreshRuntime) {
    import(newUrl + "?t=" + Date.now()).then(() => {
      refreshRuntime.performReactRefresh();
      if (window.__ERROR_BOUNDARY__) {
        window.__ERROR_BOUNDARY__.reset();
      } else {
        hideErrorOverlay();
      }
    }).catch((err) => {
      console.warn("[HMR] React Fast Refresh failed, falling back to reload:", err);
      window.location.reload();
    });
    return;
  }
  window.location.reload();
};
var reloadReactCSS = (cssPath) => {
  const existingCSSLinks = document.head.querySelectorAll('link[rel="stylesheet"]');
  existingCSSLinks.forEach(function(link) {
    const href = link.getAttribute("href");
    if (href) {
      const hrefBase = href.split("?")[0].split("/").pop() || "";
      const cssPathBase = cssPath.split("?")[0].split("/").pop() || "";
      if (hrefBase === cssPathBase || href.includes("react-example") || cssPathBase.includes(hrefBase)) {
        const newHref = cssPath + (cssPath.includes("?") ? "&" : "?") + "t=" + Date.now();
        link.href = newHref;
      }
    }
  });
};

// node_modules/@absolutejs/absolute/dist/dev/client/domDiff.ts
var getElementKey = (el, index) => {
  if (el.nodeType !== Node.ELEMENT_NODE)
    return "text_" + index;
  const element = el;
  if (element.id)
    return "id_" + element.id;
  if (element.hasAttribute("data-key"))
    return "key_" + element.getAttribute("data-key");
  return "tag_" + element.tagName + "_" + index;
};
var updateElementAttributes = (oldEl, newEl) => {
  const newAttrs = Array.from(newEl.attributes);
  const oldAttrs = Array.from(oldEl.attributes);
  const runtimeAttrs = ["data-hmr-listeners-attached"];
  oldAttrs.forEach(function(oldAttr) {
    if (!newEl.hasAttribute(oldAttr.name) && runtimeAttrs.indexOf(oldAttr.name) === -1) {
      oldEl.removeAttribute(oldAttr.name);
    }
  });
  newAttrs.forEach(function(newAttr) {
    if (runtimeAttrs.indexOf(newAttr.name) !== -1 && oldEl.hasAttribute(newAttr.name)) {
      return;
    }
    const oldValue = oldEl.getAttribute(newAttr.name);
    if (oldValue !== newAttr.value) {
      oldEl.setAttribute(newAttr.name, newAttr.value);
    }
  });
};
var updateTextNode = (oldNode, newNode) => {
  if (oldNode.nodeValue !== newNode.nodeValue) {
    oldNode.nodeValue = newNode.nodeValue;
  }
};
var matchChildren = (oldChildren, newChildren) => {
  const oldMap = new Map;
  const newMap = new Map;
  oldChildren.forEach(function(child, idx) {
    const key = getElementKey(child, idx);
    if (!oldMap.has(key)) {
      oldMap.set(key, []);
    }
    oldMap.get(key).push({ index: idx, node: child });
  });
  newChildren.forEach(function(child, idx) {
    const key = getElementKey(child, idx);
    if (!newMap.has(key)) {
      newMap.set(key, []);
    }
    newMap.get(key).push({ index: idx, node: child });
  });
  return { newMap, oldMap };
};
var isHMRScript = (el) => {
  return el.nodeType === Node.ELEMENT_NODE && el.hasAttribute && el.hasAttribute("data-hmr-client");
};
var isHMRPreserved = (el) => {
  return isHMRScript(el) || el.nodeType === Node.ELEMENT_NODE && el.hasAttribute && el.hasAttribute("data-hmr-overlay");
};
var patchNode = (oldNode, newNode) => {
  if (oldNode.nodeType === Node.TEXT_NODE && newNode.nodeType === Node.TEXT_NODE) {
    updateTextNode(oldNode, newNode);
    return;
  }
  if (oldNode.nodeType === Node.ELEMENT_NODE && newNode.nodeType === Node.ELEMENT_NODE) {
    const oldEl = oldNode;
    const newEl = newNode;
    if (oldEl.tagName !== newEl.tagName) {
      const clone = newEl.cloneNode(true);
      oldEl.replaceWith(clone);
      return;
    }
    updateElementAttributes(oldEl, newEl);
    const oldChildren = Array.from(oldNode.childNodes);
    const newChildren = Array.from(newNode.childNodes);
    const oldChildrenFiltered = oldChildren.filter(function(child) {
      return !isHMRScript(child) && !(child.nodeType === Node.ELEMENT_NODE && child.tagName === "SCRIPT");
    });
    const newChildrenFiltered = newChildren.filter(function(child) {
      return !isHMRScript(child) && !(child.nodeType === Node.ELEMENT_NODE && child.tagName === "SCRIPT");
    });
    const { oldMap } = matchChildren(oldChildrenFiltered, newChildrenFiltered);
    const matchedOld = new Set;
    newChildrenFiltered.forEach(function(newChild, newIndex) {
      const newKey = getElementKey(newChild, newIndex);
      const oldMatches = oldMap.get(newKey) || [];
      if (oldMatches.length > 0) {
        let bestMatch = null;
        for (let idx = 0;idx < oldMatches.length; idx++) {
          if (!matchedOld.has(oldMatches[idx].node)) {
            bestMatch = oldMatches[idx];
            break;
          }
        }
        if (!bestMatch && oldMatches.length > 0) {
          bestMatch = oldMatches[0];
        }
        if (bestMatch && !matchedOld.has(bestMatch.node)) {
          matchedOld.add(bestMatch.node);
          patchNode(bestMatch.node, newChild);
        } else if (oldMatches.length > 0) {
          const clone = newChild.cloneNode(true);
          oldNode.insertBefore(clone, oldChildrenFiltered[newIndex] || null);
        }
      } else {
        const clone = newChild.cloneNode(true);
        oldNode.insertBefore(clone, oldChildrenFiltered[newIndex] || null);
      }
    });
    oldChildrenFiltered.forEach(function(oldChild) {
      if (!matchedOld.has(oldChild) && !isHMRPreserved(oldChild)) {
        oldChild.remove();
      }
    });
  }
};
var patchDOMInPlace = (oldContainer, newHTML) => {
  const tempDiv = document.createElement("div");
  tempDiv.innerHTML = newHTML;
  const newContainer = tempDiv;
  const oldChildren = Array.from(oldContainer.childNodes);
  const newChildren = Array.from(newContainer.childNodes);
  const oldChildrenFiltered = oldChildren.filter(function(child) {
    return !(child.nodeType === Node.ELEMENT_NODE && child.tagName === "SCRIPT" && !child.hasAttribute("data-hmr-client"));
  });
  const newChildrenFiltered = newChildren.filter(function(child) {
    return !(child.nodeType === Node.ELEMENT_NODE && child.tagName === "SCRIPT");
  });
  const { oldMap } = matchChildren(oldChildrenFiltered, newChildrenFiltered);
  const matchedOld = new Set;
  newChildrenFiltered.forEach(function(newChild, newIndex) {
    const newKey = getElementKey(newChild, newIndex);
    const oldMatches = oldMap.get(newKey) || [];
    if (oldMatches.length > 0) {
      let bestMatch = null;
      for (let idx = 0;idx < oldMatches.length; idx++) {
        if (!matchedOld.has(oldMatches[idx].node)) {
          bestMatch = oldMatches[idx];
          break;
        }
      }
      if (!bestMatch && oldMatches.length > 0) {
        bestMatch = oldMatches[0];
      }
      if (bestMatch && !matchedOld.has(bestMatch.node)) {
        matchedOld.add(bestMatch.node);
        patchNode(bestMatch.node, newChild);
      } else {
        const clone = newChild.cloneNode(true);
        oldContainer.insertBefore(clone, oldChildrenFiltered[newIndex] || null);
      }
    } else {
      const clone = newChild.cloneNode(true);
      oldContainer.insertBefore(clone, oldChildrenFiltered[newIndex] || null);
    }
  });
  oldChildrenFiltered.forEach(function(oldChild) {
    if (!matchedOld.has(oldChild) && !(oldChild.nodeType === Node.ELEMENT_NODE && oldChild.tagName === "SCRIPT" && oldChild.hasAttribute("data-hmr-client")) && !(oldChild.nodeType === Node.ELEMENT_NODE && oldChild.hasAttribute && oldChild.hasAttribute("data-hmr-overlay"))) {
      oldChild.remove();
    }
  });
};

// node_modules/@absolutejs/absolute/dist/dev/client/domState.ts
var saveDOMState = (root) => {
  const snapshot = { activeKey: null, items: [] };
  const selector = 'input, textarea, select, option, [contenteditable="true"], details';
  const elements = root.querySelectorAll(selector);
  elements.forEach(function(el, idx) {
    const entry = {
      idx,
      tag: el.tagName.toLowerCase()
    };
    const id = el.getAttribute("id");
    const name = el.getAttribute("name");
    if (id)
      entry.id = id;
    else if (name)
      entry.name = name;
    if (el.tagName === "INPUT") {
      const input = el;
      const type = input.getAttribute("type") || "text";
      entry.type = type;
      if (type === "checkbox" || type === "radio") {
        entry.checked = input.checked;
      } else {
        entry.value = input.value;
      }
      if (input.selectionStart !== null && input.selectionEnd !== null) {
        entry.selStart = input.selectionStart;
        entry.selEnd = input.selectionEnd;
      }
    } else if (el.tagName === "TEXTAREA") {
      const textarea = el;
      entry.value = textarea.value;
      if (textarea.selectionStart !== null && textarea.selectionEnd !== null) {
        entry.selStart = textarea.selectionStart;
        entry.selEnd = textarea.selectionEnd;
      }
    } else if (el.tagName === "SELECT") {
      const select = el;
      const vals = [];
      Array.from(select.options).forEach(function(opt) {
        if (opt.selected)
          vals.push(opt.value);
      });
      entry.values = vals;
    } else if (el.tagName === "OPTION") {
      entry.selected = el.selected;
    } else if (el.tagName === "DETAILS") {
      entry.open = el.open;
    } else if (el.getAttribute("contenteditable") === "true") {
      entry.text = el.textContent || undefined;
    }
    snapshot.items.push(entry);
  });
  const active = document.activeElement;
  if (active && root.contains(active)) {
    const id = active.getAttribute("id");
    const name = active.getAttribute("name");
    if (id)
      snapshot.activeKey = "id:" + id;
    else if (name)
      snapshot.activeKey = "name:" + name;
    else
      snapshot.activeKey = "idx:" + Array.prototype.indexOf.call(elements, active);
  }
  return snapshot;
};
var restoreDOMState = (root, snapshot) => {
  if (!snapshot || !snapshot.items)
    return;
  const selector = 'input, textarea, select, option, [contenteditable="true"], details';
  const elements = root.querySelectorAll(selector);
  snapshot.items.forEach(function(entry) {
    let target = null;
    if (entry.id) {
      target = root.querySelector("#" + CSS.escape(entry.id));
    }
    if (!target && entry.name) {
      target = root.querySelector('[name="' + CSS.escape(entry.name) + '"]');
    }
    if (!target && elements[entry.idx]) {
      target = elements[entry.idx];
    }
    if (!target)
      return;
    if (target.tagName === "INPUT") {
      const input = target;
      const type = entry.type || input.getAttribute("type") || "text";
      if (type === "checkbox" || type === "radio") {
        if (entry.checked !== undefined)
          input.checked = entry.checked;
      } else if (entry.value !== undefined) {
        input.value = entry.value;
      }
      if (entry.selStart !== undefined && entry.selEnd !== undefined && input.setSelectionRange) {
        try {
          input.setSelectionRange(entry.selStart, entry.selEnd);
        } catch {}
      }
    } else if (target.tagName === "TEXTAREA") {
      const textarea = target;
      if (entry.value !== undefined)
        textarea.value = entry.value;
      if (entry.selStart !== undefined && entry.selEnd !== undefined && textarea.setSelectionRange) {
        try {
          textarea.setSelectionRange(entry.selStart, entry.selEnd);
        } catch {}
      }
    } else if (target.tagName === "SELECT") {
      if (Array.isArray(entry.values)) {
        const select = target;
        Array.from(select.options).forEach(function(opt) {
          opt.selected = entry.values.indexOf(opt.value) !== -1;
        });
      }
    } else if (target.tagName === "OPTION") {
      if (entry.selected !== undefined)
        target.selected = entry.selected;
    } else if (target.tagName === "DETAILS") {
      if (entry.open !== undefined)
        target.open = entry.open;
    } else if (target.getAttribute("contenteditable") === "true") {
      if (entry.text !== undefined)
        target.textContent = entry.text;
    }
  });
  if (snapshot.activeKey) {
    let focusEl = null;
    if (snapshot.activeKey.startsWith("id:")) {
      focusEl = root.querySelector("#" + CSS.escape(snapshot.activeKey.slice(3)));
    } else if (snapshot.activeKey.startsWith("name:")) {
      focusEl = root.querySelector('[name="' + CSS.escape(snapshot.activeKey.slice(5)) + '"]');
    } else if (snapshot.activeKey.startsWith("idx:")) {
      const idx = parseInt(snapshot.activeKey.slice(4), 10);
      if (!isNaN(idx) && elements[idx])
        focusEl = elements[idx];
    }
    if (focusEl && focusEl.focus) {
      focusEl.focus();
    }
  }
};
var saveFormState = () => {
  const formState = {};
  const forms = document.querySelectorAll("form");
  forms.forEach(function(form, formIndex) {
    const formId = form.id || "form-" + formIndex;
    formState[formId] = {};
    const inputs = form.querySelectorAll("input, textarea, select");
    inputs.forEach(function(input) {
      const element = input;
      const name = element.name || element.id || "input-" + formIndex + "-" + inputs.length;
      if (element.type === "checkbox" || element.type === "radio") {
        formState[formId][name] = element.checked;
      } else {
        formState[formId][name] = element.value;
      }
    });
  });
  const standaloneInputs = document.querySelectorAll("input:not(form input), textarea:not(form textarea), select:not(form select)");
  if (standaloneInputs.length > 0) {
    formState["__standalone__"] = {};
    standaloneInputs.forEach(function(input) {
      const element = input;
      const name = element.name || element.id || "standalone-" + standaloneInputs.length;
      if (element.type === "checkbox" || element.type === "radio") {
        formState["__standalone__"][name] = element.checked;
      } else {
        formState["__standalone__"][name] = element.value;
      }
    });
  }
  return formState;
};
var restoreFormState = (formState) => {
  Object.keys(formState).forEach(function(formId) {
    const isStandalone = formId === "__standalone__";
    const form = isStandalone ? null : document.getElementById(formId) || document.querySelector("form:nth-of-type(" + (parseInt(formId.replace("form-", "")) + 1) + ")");
    Object.keys(formState[formId]).forEach(function(name) {
      let element = null;
      if (isStandalone) {
        element = document.querySelector('input[name="' + name + '"], textarea[name="' + name + '"], select[name="' + name + '"]');
        if (!element) {
          element = document.getElementById(name);
        }
      } else if (form) {
        element = form.querySelector('[name="' + name + '"], #' + name);
      }
      if (element) {
        const value = formState[formId][name];
        if (element.type === "checkbox" || element.type === "radio") {
          element.checked = value === true;
        } else {
          element.value = String(value);
        }
      }
    });
  });
};
var saveScrollState = () => {
  return {
    window: {
      x: window.scrollX || window.pageXOffset,
      y: window.scrollY || window.pageYOffset
    }
  };
};
var restoreScrollState = (scrollState) => {
  if (scrollState && scrollState.window) {
    window.scrollTo(scrollState.window.x, scrollState.window.y);
  }
};

// node_modules/@absolutejs/absolute/dist/dev/client/cssUtils.ts
var getCSSBaseName = (href) => {
  const fileName = href.split("?")[0].split("/").pop() || "";
  return fileName.split(".")[0];
};
var processCSSLinks = (headHTML) => {
  const tempDiv = document.createElement("div");
  tempDiv.innerHTML = headHTML;
  const newStylesheets = tempDiv.querySelectorAll('link[rel="stylesheet"]');
  const existingStylesheets = Array.from(document.head.querySelectorAll('link[rel="stylesheet"]'));
  const newHrefs = Array.from(newStylesheets).map(function(link) {
    const href = link.getAttribute("href") || "";
    return getCSSBaseName(href);
  });
  const linksToRemove = [];
  const linksToWaitFor = [];
  const linksToActivate = [];
  newStylesheets.forEach(function(newLink) {
    const href = newLink.getAttribute("href");
    if (!href)
      return;
    const baseNew = getCSSBaseName(href);
    let existingLink = null;
    document.head.querySelectorAll('link[rel="stylesheet"]').forEach(function(existing) {
      const existingHref = existing.getAttribute("href") || "";
      const baseExisting = getCSSBaseName(existingHref);
      if (baseExisting === baseNew || baseExisting.includes(baseNew) || baseNew.includes(baseExisting)) {
        existingLink = existing;
      }
    });
    if (existingLink) {
      const existingHrefAttr = existingLink.getAttribute("href");
      const existingHref = existingHrefAttr ? existingHrefAttr.split("?")[0] : "";
      const newHrefBase = href.split("?")[0];
      if (existingHref !== newHrefBase) {
        const newLinkElement = document.createElement("link");
        newLinkElement.rel = "stylesheet";
        newLinkElement.media = "print";
        const newHref = href + (href.includes("?") ? "&" : "?") + "t=" + Date.now();
        newLinkElement.href = newHref;
        linksToRemove.push(existingLink);
        linksToActivate.push(newLinkElement);
        const loadPromise = createCSSLoadPromise(newLinkElement, newHref);
        document.head.appendChild(newLinkElement);
        linksToWaitFor.push(loadPromise);
      }
    } else {
      const newLinkElement = document.createElement("link");
      newLinkElement.rel = "stylesheet";
      newLinkElement.media = "print";
      const newHref = href + (href.includes("?") ? "&" : "?") + "t=" + Date.now();
      newLinkElement.href = newHref;
      linksToActivate.push(newLinkElement);
      const loadPromise = createCSSLoadPromise(newLinkElement, newHref);
      document.head.appendChild(newLinkElement);
      linksToWaitFor.push(loadPromise);
    }
  });
  existingStylesheets.forEach(function(existingLink) {
    const existingHref = existingLink.getAttribute("href") || "";
    const baseExisting = getCSSBaseName(existingHref);
    const stillExists = newHrefs.some(function(newBase) {
      return baseExisting === newBase || baseExisting.includes(newBase) || newBase.includes(baseExisting);
    });
    if (!stillExists) {
      const wasHandled = Array.from(newStylesheets).some(function(newLink) {
        const newHref = newLink.getAttribute("href") || "";
        const baseNewLocal = getCSSBaseName(newHref);
        return baseExisting === baseNewLocal || baseExisting.includes(baseNewLocal) || baseNewLocal.includes(baseExisting);
      });
      if (!wasHandled) {
        linksToRemove.push(existingLink);
      }
    }
  });
  return { linksToActivate, linksToRemove, linksToWaitFor };
};
var createCSSLoadPromise = (linkElement, newHref) => {
  return new Promise(function(resolve) {
    let resolved = false;
    const doResolve = function() {
      if (resolved)
        return;
      resolved = true;
      resolve();
    };
    const verifyCSSOM = function() {
      try {
        const sheets = Array.from(document.styleSheets);
        return sheets.some(function(sheet) {
          return sheet.href && sheet.href.includes(newHref.split("?")[0]);
        });
      } catch {
        return false;
      }
    };
    linkElement.onload = function() {
      let checkCount = 0;
      const checkCSSOM = function() {
        checkCount++;
        if (verifyCSSOM() || checkCount > 10) {
          doResolve();
        } else {
          requestAnimationFrame(checkCSSOM);
        }
      };
      requestAnimationFrame(checkCSSOM);
    };
    linkElement.onerror = function() {
      setTimeout(function() {
        doResolve();
      }, 50);
    };
    setTimeout(function() {
      if (linkElement.sheet && !resolved) {
        doResolve();
      }
    }, 100);
    setTimeout(function() {
      if (!resolved) {
        doResolve();
      }
    }, 500);
  });
};
var waitForCSSAndUpdate = (cssResult, updateBody) => {
  const { linksToActivate, linksToRemove, linksToWaitFor } = cssResult;
  if (linksToWaitFor.length > 0) {
    Promise.all(linksToWaitFor).then(function() {
      setTimeout(function() {
        requestAnimationFrame(function() {
          requestAnimationFrame(function() {
            requestAnimationFrame(function() {
              updateBody();
              linksToActivate.forEach(function(link) {
                link.media = "all";
              });
              requestAnimationFrame(function() {
                linksToRemove.forEach(function(link) {
                  if (link.parentNode) {
                    link.remove();
                  }
                });
                if (hmrState.isFirstHMRUpdate) {
                  hmrState.isFirstHMRUpdate = false;
                }
              });
            });
          });
        });
      }, 50);
    });
  } else {
    const doUpdate = function() {
      requestAnimationFrame(function() {
        requestAnimationFrame(function() {
          requestAnimationFrame(function() {
            updateBody();
            requestAnimationFrame(function() {
              linksToRemove.forEach(function(link) {
                if (link.parentNode) {
                  link.remove();
                }
              });
            });
          });
        });
      });
    };
    if (hmrState.isFirstHMRUpdate) {
      hmrState.isFirstHMRUpdate = false;
      setTimeout(doUpdate, 50);
    } else {
      doUpdate();
    }
  }
};

// node_modules/@absolutejs/absolute/dist/dev/client/headPatch.ts
var getHeadElementKey = (el) => {
  const tag = el.tagName.toLowerCase();
  if (tag === "title")
    return "title";
  if (tag === "meta" && el.hasAttribute("charset"))
    return "meta:charset";
  if (tag === "meta" && el.hasAttribute("name"))
    return "meta:name:" + el.getAttribute("name");
  if (tag === "meta" && el.hasAttribute("property"))
    return "meta:property:" + el.getAttribute("property");
  if (tag === "meta" && el.hasAttribute("http-equiv"))
    return "meta:http-equiv:" + el.getAttribute("http-equiv");
  if (tag === "link") {
    const rel = (el.getAttribute("rel") || "").toLowerCase();
    if (rel === "icon" || rel === "shortcut icon" || rel === "apple-touch-icon")
      return "link:icon:" + rel;
    if (rel === "stylesheet")
      return null;
    if (rel === "preconnect")
      return "link:preconnect:" + (el.getAttribute("href") || "");
    if (rel === "preload")
      return "link:preload:" + (el.getAttribute("href") || "");
    if (rel === "canonical")
      return "link:canonical";
    if (rel === "dns-prefetch")
      return "link:dns-prefetch:" + (el.getAttribute("href") || "");
  }
  if (tag === "script" && el.hasAttribute("data-hmr-id"))
    return "script:hmr:" + el.getAttribute("data-hmr-id");
  if (tag === "script")
    return null;
  if (tag === "base")
    return "base";
  return null;
};
var shouldPreserveElement = (el) => {
  if (el.hasAttribute("data-hmr-import-map"))
    return true;
  if (el.hasAttribute("data-hmr-client"))
    return true;
  if (el.hasAttribute("data-react-refresh-setup"))
    return true;
  const attrs = Array.from(el.attributes);
  for (let idx = 0;idx < attrs.length; idx++) {
    if (attrs[idx].name.startsWith("data-hmr-"))
      return true;
  }
  if (el.tagName === "SCRIPT") {
    const src = el.getAttribute("src") || "";
    if (src.includes("htmx.min.js") || src.includes("htmx.js"))
      return true;
  }
  return false;
};
var updateHeadElement = (oldEl, newEl, key) => {
  const tag = oldEl.tagName.toLowerCase();
  if (tag === "title") {
    const newTitle = newEl.textContent || "";
    if (oldEl.textContent !== newTitle) {
      oldEl.textContent = newTitle;
      document.title = newTitle;
    }
    return;
  }
  if (tag === "meta") {
    const newContent = newEl.getAttribute("content");
    const oldContent = oldEl.getAttribute("content");
    if (oldContent !== newContent && newContent !== null) {
      oldEl.setAttribute("content", newContent);
    }
    if (newEl.hasAttribute("charset")) {
      const newCharset = newEl.getAttribute("charset");
      if (oldEl.getAttribute("charset") !== newCharset) {
        oldEl.setAttribute("charset", newCharset);
      }
    }
    return;
  }
  if (tag === "link") {
    const rel = (oldEl.getAttribute("rel") || "").toLowerCase();
    const newHref = newEl.getAttribute("href");
    const oldHref = oldEl.getAttribute("href");
    if (rel === "icon" || rel === "shortcut icon" || rel === "apple-touch-icon") {
      if (newHref && oldHref) {
        const oldBase = oldHref.split("?")[0];
        const newBase = newHref.split("?")[0];
        if (oldBase !== newBase) {
          const cacheBustedHref = newHref + (newHref.includes("?") ? "&" : "?") + "t=" + Date.now();
          oldEl.setAttribute("href", cacheBustedHref);
        }
      }
    } else if (newHref && oldHref !== newHref) {
      oldEl.setAttribute("href", newHref);
    }
    const attrsToCheck = ["type", "sizes", "crossorigin", "as", "media"];
    attrsToCheck.forEach(function(attr) {
      const newVal = newEl.getAttribute(attr);
      const oldVal = oldEl.getAttribute(attr);
      if (newVal !== null && oldVal !== newVal) {
        oldEl.setAttribute(attr, newVal);
      } else if (newVal === null && oldVal !== null) {
        oldEl.removeAttribute(attr);
      }
    });
    return;
  }
  if (tag === "base") {
    const newHref = newEl.getAttribute("href");
    const newTarget = newEl.getAttribute("target");
    if (newHref && oldEl.getAttribute("href") !== newHref) {
      oldEl.setAttribute("href", newHref);
    }
    if (newTarget && oldEl.getAttribute("target") !== newTarget) {
      oldEl.setAttribute("target", newTarget);
    }
    return;
  }
};
var addHeadElement = (newEl, key) => {
  const clone = newEl.cloneNode(true);
  clone.setAttribute("data-hmr-source", "patched");
  const tag = newEl.tagName.toLowerCase();
  const head = document.head;
  let insertBefore = null;
  if (tag === "title") {
    insertBefore = head.firstChild;
  } else if (tag === "meta") {
    const firstLink = head.querySelector("link");
    const firstScript = head.querySelector("script");
    insertBefore = firstLink || firstScript;
  } else if (tag === "link") {
    const firstScript = head.querySelector("script");
    insertBefore = firstScript;
  }
  if (insertBefore) {
    head.insertBefore(clone, insertBefore);
  } else {
    head.appendChild(clone);
  }
};
var patchHeadInPlace = (newHeadHTML) => {
  if (!newHeadHTML)
    return;
  const tempDiv = document.createElement("div");
  tempDiv.innerHTML = newHeadHTML;
  const existingMap = new Map;
  const newMap = new Map;
  Array.from(document.head.children).forEach(function(el) {
    if (shouldPreserveElement(el))
      return;
    const key = getHeadElementKey(el);
    if (key) {
      existingMap.set(key, el);
    }
  });
  Array.from(tempDiv.children).forEach(function(el) {
    const key = getHeadElementKey(el);
    if (key) {
      newMap.set(key, el);
    }
  });
  newMap.forEach(function(newEl, key) {
    const existingEl = existingMap.get(key);
    if (existingEl) {
      updateHeadElement(existingEl, newEl, key);
    } else {
      addHeadElement(newEl, key);
    }
  });
  existingMap.forEach(function(existingEl, key) {
    if (!newMap.has(key)) {
      if (!shouldPreserveElement(existingEl)) {
        const tag = existingEl.tagName.toLowerCase();
        const rel = existingEl.getAttribute("rel") || "";
        if (tag === "link" && rel === "stylesheet")
          return;
        existingEl.remove();
      }
    }
  });
};

// node_modules/@absolutejs/absolute/dist/dev/client/handlers/html.ts
var handleScriptUpdate = (message) => {
  const scriptFramework = message.data.framework;
  const currentFw = detectCurrentFramework();
  if (currentFw !== scriptFramework) {
    return;
  }
  const scriptPath = message.data.scriptPath;
  if (!scriptPath) {
    console.warn("[HMR] No script path in update");
    return;
  }
  const interactiveSelectors = "button, [onclick], [onchange], [oninput], details, input, select, textarea";
  document.body.querySelectorAll(interactiveSelectors).forEach(function(el) {
    const cloned = el.cloneNode(true);
    if (el.parentNode) {
      el.parentNode.replaceChild(cloned, el);
    }
  });
  const counterSpan = document.querySelector("#counter");
  if (counterSpan) {
    window.__HMR_DOM_STATE__ = {
      count: parseInt(counterSpan.textContent || "0", 10)
    };
  }
  const cacheBustedPath = scriptPath + "?t=" + Date.now();
  import(cacheBustedPath).then(function() {}).catch(function(err) {
    console.error("[HMR] Script hot-reload failed, falling back to page reload:", err);
    window.location.reload();
  });
};
var handleHTMLUpdate = (message) => {
  const htmlFrameworkCheck = detectCurrentFramework();
  if (htmlFrameworkCheck !== "html") {
    return;
  }
  if (window.__REACT_ROOT__) {
    window.__REACT_ROOT__ = undefined;
  }
  sessionStorage.setItem("__HMR_ACTIVE__", "true");
  const htmlDomState = saveDOMState(document.body);
  let htmlBody = null;
  let htmlHead = null;
  if (typeof message.data.html === "string") {
    htmlBody = message.data.html;
  } else if (message.data.html && typeof message.data.html === "object") {
    htmlBody = message.data.html.body || null;
    htmlHead = message.data.html.head || null;
  }
  if (htmlBody) {
    if (htmlHead) {
      const doPatchHead = function() {
        patchHeadInPlace(htmlHead);
      };
      if (hmrState.isFirstHMRUpdate) {
        setTimeout(doPatchHead, 50);
      } else {
        doPatchHead();
      }
      const cssResult = processCSSLinks(htmlHead);
      const updateBodyAfterCSS = function() {
        updateHTMLBody(htmlBody, htmlDomState, document.body);
      };
      waitForCSSAndUpdate(cssResult, updateBodyAfterCSS);
    } else {
      const container = document.body;
      if (container) {
        updateHTMLBodyDirect(htmlBody, htmlDomState, container);
        restoreDOMState(container, htmlDomState);
      } else {
        sessionStorage.removeItem("__HMR_ACTIVE__");
      }
    }
  } else {
    sessionStorage.removeItem("__HMR_ACTIVE__");
  }
};
var updateHTMLBody = (htmlBody, htmlDomState, container) => {
  if (!container) {
    return;
  }
  const counterSpan = container.querySelector("#counter");
  const counterValue = counterSpan ? parseInt(counterSpan.textContent || "0", 10) : 0;
  const savedState = {
    componentState: { count: counterValue },
    forms: saveFormState(),
    scroll: saveScrollState()
  };
  let body = htmlBody;
  if (counterValue > 0) {
    body = body.replace(new RegExp('<span id="counter">0</span>', "g"), '<span id="counter">' + counterValue + "</span>");
  }
  const existingScripts = collectScripts(container);
  const hmrScript = container.querySelector("script[data-hmr-client]");
  const tempDiv = document.createElement("div");
  tempDiv.innerHTML = body;
  const newScripts = collectScriptsFromElement(tempDiv);
  const scriptsChanged = didScriptsChange(existingScripts, newScripts);
  const htmlStructureChanged = didHTMLStructureChange(container, tempDiv);
  if (!htmlStructureChanged && !scriptsChanged) {} else {
    patchDOMInPlace(container, body);
  }
  if (hmrScript && !container.querySelector("script[data-hmr-client]")) {
    container.appendChild(hmrScript);
  }
  requestAnimationFrame(function() {
    restoreFormState(savedState.forms);
    restoreScrollState(savedState.scroll);
    const newCounterSpan = container.querySelector("#counter");
    if (newCounterSpan && savedState.componentState.count !== undefined) {
      newCounterSpan.textContent = String(savedState.componentState.count);
    }
    if (scriptsChanged || htmlStructureChanged) {
      cloneInteractiveElements(container);
      window.__HMR_DOM_STATE__ = {
        count: savedState.componentState.count || 0
      };
      reExecuteScripts(container, newScripts);
    }
  });
  sessionStorage.removeItem("__HMR_ACTIVE__");
};
var updateHTMLBodyDirect = (htmlBody, htmlDomState, container) => {
  const counterSpan = container.querySelector("#counter");
  const counterValue = counterSpan ? parseInt(counterSpan.textContent || "0", 10) : 0;
  const savedState = {
    componentState: { count: counterValue },
    forms: saveFormState(),
    scroll: saveScrollState()
  };
  let body = htmlBody;
  if (counterValue > 0) {
    body = body.replace(new RegExp('<span id="counter">0</span>', "g"), '<span id="counter">' + counterValue + "</span>");
  }
  const existingScripts = collectScripts(container);
  const tempDiv = document.createElement("div");
  tempDiv.innerHTML = body;
  const newScripts = collectScriptsFromElement(tempDiv);
  const scriptsChanged = didScriptsChange(existingScripts, newScripts);
  const hmrScript = container.querySelector("script[data-hmr-client]");
  patchDOMInPlace(container, body);
  if (hmrScript && !container.querySelector("script[data-hmr-client]")) {
    container.appendChild(hmrScript);
  }
  requestAnimationFrame(function() {
    restoreFormState(savedState.forms);
    restoreScrollState(savedState.scroll);
    const newCounterSpan = container.querySelector("#counter");
    if (newCounterSpan && savedState.componentState.count !== undefined) {
      newCounterSpan.textContent = String(savedState.componentState.count);
    }
    container.querySelectorAll("[data-hmr-listeners-attached]").forEach(function(el) {
      const cloned = el.cloneNode(true);
      if (el.parentNode) {
        el.parentNode.replaceChild(cloned, el);
      }
      cloned.removeAttribute("data-hmr-listeners-attached");
    });
    removeOldScripts(container);
    newScripts.forEach(function(scriptInfo) {
      const newScript = document.createElement("script");
      const separator = scriptInfo.src.includes("?") ? "&" : "?";
      newScript.src = scriptInfo.src + separator + "t=" + Date.now();
      newScript.type = scriptInfo.type;
      container.appendChild(newScript);
    });
    const inlineScripts = container.querySelectorAll("script:not([src])");
    inlineScripts.forEach(function(script) {
      if (!script.hasAttribute("data-hmr-client")) {
        const newScript = document.createElement("script");
        newScript.textContent = script.textContent || "";
        newScript.type = script.type || "text/javascript";
        if (script.parentNode) {
          script.parentNode.replaceChild(newScript, script);
        }
      }
    });
  });
  sessionStorage.removeItem("__HMR_ACTIVE__");
};
var collectScripts = (container) => {
  return Array.from(container.querySelectorAll("script[src]")).map(function(script) {
    return {
      src: script.getAttribute("src") || "",
      type: script.getAttribute("type") || "text/javascript"
    };
  });
};
var collectScriptsFromElement = (el) => {
  return Array.from(el.querySelectorAll("script[src]")).map(function(script) {
    return {
      src: script.getAttribute("src") || "",
      type: script.getAttribute("type") || "text/javascript"
    };
  });
};
var didScriptsChange = (oldScripts, newScripts) => {
  return oldScripts.length !== newScripts.length || oldScripts.some(function(oldScript, idx) {
    const oldSrcBase = oldScript.src.split("?")[0].split("&")[0];
    const newScript = newScripts[idx];
    if (!newScript)
      return true;
    const newSrcBase = newScript.src.split("?")[0].split("&")[0];
    return oldSrcBase !== newSrcBase;
  });
};
var normalizeHTMLForComparison = (element) => {
  const clone = element.cloneNode(true);
  const scripts = clone.querySelectorAll("script");
  scripts.forEach(function(script) {
    if (script.parentNode) {
      script.parentNode.removeChild(script);
    }
  });
  const allElements = clone.querySelectorAll("*");
  allElements.forEach(function(el) {
    el.removeAttribute("data-hmr-listeners-attached");
  });
  if (clone.removeAttribute) {
    clone.removeAttribute("data-hmr-listeners-attached");
  }
  return clone.innerHTML;
};
var didHTMLStructureChange = (container, tempDiv) => {
  return normalizeHTMLForComparison(container) !== normalizeHTMLForComparison(tempDiv);
};
var cloneInteractiveElements = (container) => {
  const interactiveSelectors = 'button, [onclick], [onchange], [oninput], [onsubmit], details, input[type="button"], input[type="submit"], input[type="reset"]';
  container.querySelectorAll(interactiveSelectors).forEach(function(el) {
    const cloned = el.cloneNode(true);
    if (el.parentNode) {
      el.parentNode.replaceChild(cloned, el);
    }
  });
};
var removeOldScripts = (container) => {
  const scriptsInNewHTML = container.querySelectorAll("script[src]");
  scriptsInNewHTML.forEach(function(script) {
    if (!script.hasAttribute("data-hmr-client")) {
      script.remove();
    }
  });
};
var reExecuteScripts = (container, newScripts) => {
  removeOldScripts(container);
  newScripts.forEach(function(scriptInfo) {
    const newScript = document.createElement("script");
    const separator = scriptInfo.src.includes("?") ? "&" : "?";
    newScript.src = scriptInfo.src + separator + "t=" + Date.now();
    newScript.type = scriptInfo.type;
    container.appendChild(newScript);
  });
  const inlineScripts = container.querySelectorAll("script:not([src])");
  inlineScripts.forEach(function(script) {
    if (!script.hasAttribute("data-hmr-client")) {
      const newScript = document.createElement("script");
      newScript.textContent = script.textContent || "";
      newScript.type = script.type || "text/javascript";
      if (script.parentNode) {
        script.parentNode.replaceChild(newScript, script);
      }
    }
  });
};

// node_modules/@absolutejs/absolute/dist/dev/client/handlers/htmx.ts
var handleHTMXUpdate = (message) => {
  const htmxFrameworkCheck = detectCurrentFramework();
  if (htmxFrameworkCheck !== "htmx")
    return;
  if (window.__REACT_ROOT__) {
    window.__REACT_ROOT__ = undefined;
  }
  sessionStorage.setItem("__HMR_ACTIVE__", "true");
  const htmxDomState = saveDOMState(document.body);
  let htmxBody = null;
  let htmxHead = null;
  if (typeof message.data.html === "string") {
    htmxBody = message.data.html;
  } else if (message.data.html && typeof message.data.html === "object") {
    htmxBody = message.data.html.body || null;
    htmxHead = message.data.html.head || null;
  }
  if (htmxBody) {
    const capturedBody = htmxBody;
    const updateHTMXBodyAfterCSS = function() {
      updateHTMXBody(capturedBody, htmxDomState, document.body);
    };
    if (htmxHead) {
      const doPatchHead = function() {
        patchHeadInPlace(htmxHead);
      };
      if (hmrState.isFirstHMRUpdate) {
        setTimeout(doPatchHead, 50);
      } else {
        doPatchHead();
      }
      const cssResult = processCSSLinks(htmxHead);
      waitForCSSAndUpdate(cssResult, updateHTMXBodyAfterCSS);
    } else {
      updateHTMXBodyAfterCSS();
    }
  } else {
    sessionStorage.removeItem("__HMR_ACTIVE__");
  }
};
var updateHTMXBody = (htmxBody, htmxDomState, container) => {
  if (!container)
    return;
  const countSpan = container.querySelector("#count");
  const countValue = countSpan ? parseInt(countSpan.textContent || "0", 10) : 0;
  const savedState = {
    componentState: { count: countValue },
    forms: saveFormState(),
    scroll: saveScrollState()
  };
  const existingScripts = collectScripts2(container);
  const tempDiv = document.createElement("div");
  tempDiv.innerHTML = htmxBody;
  if (savedState.componentState.count !== undefined) {
    const newCounterSpan = tempDiv.querySelector("#count");
    if (newCounterSpan) {
      newCounterSpan.textContent = String(savedState.componentState.count);
    }
  }
  const patchedBody = tempDiv.innerHTML;
  const newScripts = collectScriptsFromElement2(tempDiv);
  const scriptsChanged = didScriptsChange2(existingScripts, newScripts);
  const htmlStructureChanged = didHTMLStructureChange2(container, tempDiv);
  const hmrScript = container.querySelector("script[data-hmr-client]");
  patchDOMInPlace(container, patchedBody);
  if (hmrScript && !container.querySelector("script[data-hmr-client]")) {
    container.appendChild(hmrScript);
  }
  requestAnimationFrame(function() {
    restoreFormState(savedState.forms);
    restoreScrollState(savedState.scroll);
    const newCountSpan = container.querySelector("#count");
    if (newCountSpan && savedState.componentState.count !== undefined) {
      newCountSpan.textContent = String(savedState.componentState.count);
    }
    restoreDOMState(container, htmxDomState);
    if (scriptsChanged || htmlStructureChanged) {
      container.querySelectorAll("[data-hmr-listeners-attached]").forEach(function(el) {
        const cloned = el.cloneNode(true);
        if (el.parentNode) {
          el.parentNode.replaceChild(cloned, el);
        }
        cloned.removeAttribute("data-hmr-listeners-attached");
      });
      const scriptsInNewHTML = container.querySelectorAll("script[src]");
      scriptsInNewHTML.forEach(function(script) {
        if (!script.hasAttribute("data-hmr-client")) {
          script.remove();
        }
      });
      newScripts.forEach(function(scriptInfo) {
        const newScript = document.createElement("script");
        const separator = scriptInfo.src.includes("?") ? "&" : "?";
        newScript.src = scriptInfo.src + separator + "t=" + Date.now();
        newScript.type = scriptInfo.type;
        container.appendChild(newScript);
      });
      const inlineScripts = container.querySelectorAll("script:not([src])");
      inlineScripts.forEach(function(script) {
        if (!script.hasAttribute("data-hmr-client")) {
          const newScript = document.createElement("script");
          newScript.textContent = script.textContent || "";
          newScript.type = script.type || "text/javascript";
          if (script.parentNode) {
            script.parentNode.replaceChild(newScript, script);
          }
        }
      });
    }
    if (window.htmx) {
      window.htmx.process(container);
    }
  });
  sessionStorage.removeItem("__HMR_ACTIVE__");
};
var collectScripts2 = (container) => {
  return Array.from(container.querySelectorAll("script[src]")).map(function(script) {
    return {
      src: script.getAttribute("src") || "",
      type: script.getAttribute("type") || "text/javascript"
    };
  });
};
var collectScriptsFromElement2 = (el) => {
  return Array.from(el.querySelectorAll("script[src]")).map(function(script) {
    return {
      src: script.getAttribute("src") || "",
      type: script.getAttribute("type") || "text/javascript"
    };
  });
};
var didScriptsChange2 = (oldScripts, newScripts) => {
  return oldScripts.length !== newScripts.length || oldScripts.some(function(oldScript, idx) {
    const oldSrcBase = oldScript.src.split("?")[0].split("&")[0];
    const newScript = newScripts[idx];
    if (!newScript)
      return true;
    const newSrcBase = newScript.src.split("?")[0].split("&")[0];
    return oldSrcBase !== newSrcBase;
  });
};
var normalizeHTMLForComparison2 = (element) => {
  const clone = element.cloneNode(true);
  const scripts = clone.querySelectorAll("script");
  scripts.forEach(function(script) {
    if (script.parentNode) {
      script.parentNode.removeChild(script);
    }
  });
  const allElements = clone.querySelectorAll("*");
  allElements.forEach(function(el) {
    el.removeAttribute("data-hmr-listeners-attached");
  });
  if (clone.removeAttribute) {
    clone.removeAttribute("data-hmr-listeners-attached");
  }
  return clone.innerHTML;
};
var didHTMLStructureChange2 = (container, tempDiv) => {
  return normalizeHTMLForComparison2(container) !== normalizeHTMLForComparison2(tempDiv);
};

// node_modules/@absolutejs/absolute/dist/dev/client/handlers/svelte.ts
var swapStylesheet = (cssUrl, cssBaseName, framework) => {
  let existingLink = null;
  document.querySelectorAll('link[rel="stylesheet"]').forEach(function(link) {
    const href = link.getAttribute("href") || "";
    if (href.includes(cssBaseName) || href.includes(framework)) {
      existingLink = link;
    }
  });
  if (existingLink) {
    const capturedExisting = existingLink;
    const newLink = document.createElement("link");
    newLink.rel = "stylesheet";
    newLink.href = cssUrl + "?t=" + Date.now();
    newLink.onload = function() {
      if (capturedExisting && capturedExisting.parentNode) {
        capturedExisting.remove();
      }
    };
    document.head.appendChild(newLink);
  }
};
var handleSvelteUpdate = (message) => {
  const svelteFrameworkCheck = detectCurrentFramework();
  if (svelteFrameworkCheck !== "svelte")
    return;
  if (message.data.updateType === "css-only" && message.data.cssUrl) {
    swapStylesheet(message.data.cssUrl, message.data.cssBaseName || "", "svelte");
    return;
  }
  const domState = saveDOMState(document.body);
  const scrollState = saveScrollState();
  const preservedState = {};
  const countButton = document.querySelector("button");
  if (countButton && countButton.textContent) {
    const countMatch = countButton.textContent.match(/count is (\d+)/i);
    if (countMatch) {
      preservedState.initialCount = parseInt(countMatch[1], 10);
    }
  }
  window.__HMR_PRESERVED_STATE__ = preservedState;
  try {
    sessionStorage.setItem("__SVELTE_HMR_STATE__", JSON.stringify(preservedState));
  } catch (_err) {}
  if (message.data.cssUrl) {
    swapStylesheet(message.data.cssUrl, message.data.cssBaseName || "", "svelte");
  }
  const indexPath = findIndexPath(message.data.manifest, message.data.sourceFile, "svelte");
  if (!indexPath) {
    console.warn("[HMR] Svelte index path not found, reloading");
    window.location.reload();
    return;
  }
  const modulePath = indexPath + "?t=" + Date.now();
  import(modulePath).then(function() {
    restoreDOMState(document.body, domState);
    restoreScrollState(scrollState);
  }).catch(function(err) {
    console.warn("[HMR] Svelte import failed, reloading:", err);
    window.location.reload();
  });
};

// node_modules/@absolutejs/absolute/dist/dev/client/handlers/vue.ts
var extractChildComponentState = (instance, state) => {
  if (!instance || !instance.subTree)
    return;
  const walkVNode = (vnode) => {
    if (!vnode)
      return;
    if (vnode.component && vnode.component.setupState) {
      const childState = vnode.component.setupState;
      const keys = Object.keys(childState);
      for (let idx = 0;idx < keys.length; idx++) {
        const key = keys[idx];
        const value = childState[key];
        if (value && typeof value === "object" && "value" in value) {
          state[key] = value.value;
        } else if (typeof value !== "function") {
          state[key] = value;
        }
      }
    }
    if (vnode.children && Array.isArray(vnode.children)) {
      for (let jdx = 0;jdx < vnode.children.length; jdx++) {
        walkVNode(vnode.children[jdx]);
      }
    }
    if (vnode.component && vnode.component.subTree) {
      walkVNode(vnode.component.subTree);
    }
  };
  walkVNode(instance.subTree);
};
var handleVueUpdate = (message) => {
  const vueFrameworkCheck = detectCurrentFramework();
  if (vueFrameworkCheck !== "vue")
    return;
  if (message.data.updateType === "css-only" && message.data.cssUrl) {
    const cssBaseName = message.data.cssBaseName || "";
    let existingLink = null;
    document.querySelectorAll('link[rel="stylesheet"]').forEach(function(link) {
      const href = link.getAttribute("href") || "";
      if (href.includes(cssBaseName) || href.includes("vue")) {
        existingLink = link;
      }
    });
    if (existingLink) {
      const capturedExisting = existingLink;
      const newLink = document.createElement("link");
      newLink.rel = "stylesheet";
      newLink.href = message.data.cssUrl + "?t=" + Date.now();
      newLink.onload = function() {
        if (capturedExisting && capturedExisting.parentNode) {
          capturedExisting.remove();
        }
      };
      document.head.appendChild(newLink);
    }
    return;
  }
  sessionStorage.setItem("__HMR_ACTIVE__", "true");
  const vueRoot = document.getElementById("root");
  const vueDomState = vueRoot ? saveDOMState(vueRoot) : null;
  const vuePreservedState = {};
  if (window.__VUE_APP__ && window.__VUE_APP__._instance) {
    const instance = window.__VUE_APP__._instance;
    if (instance.setupState) {
      const setupKeys = Object.keys(instance.setupState);
      for (let idx = 0;idx < setupKeys.length; idx++) {
        const key = setupKeys[idx];
        const value = instance.setupState[key];
        if (value && typeof value === "object" && "value" in value) {
          vuePreservedState[key] = value.value;
        } else if (typeof value !== "function") {
          vuePreservedState[key] = value;
        }
      }
    }
    extractChildComponentState(instance, vuePreservedState);
  }
  if (Object.keys(vuePreservedState).length === 0) {
    const countButton = document.querySelector("button");
    if (countButton && countButton.textContent) {
      const countMatch = countButton.textContent.match(/count is (\d+)/i);
      if (countMatch) {
        vuePreservedState.initialCount = parseInt(countMatch[1], 10);
      }
    }
  }
  if (vuePreservedState.count !== undefined && vuePreservedState.initialCount === undefined) {
    vuePreservedState.initialCount = vuePreservedState.count;
  }
  try {
    sessionStorage.setItem("__VUE_HMR_STATE__", JSON.stringify(vuePreservedState));
  } catch (_err) {}
  window.__HMR_PRESERVED_STATE__ = vuePreservedState;
  if (message.data.cssUrl) {
    const vueCssBaseName = message.data.cssBaseName || "";
    let vueExistingLink = null;
    document.querySelectorAll('link[rel="stylesheet"]').forEach(function(link) {
      const href = link.getAttribute("href") || "";
      if (href.includes(vueCssBaseName) || href.includes("vue")) {
        vueExistingLink = link;
      }
    });
    if (vueExistingLink) {
      const capturedVueLink = vueExistingLink;
      const vueCssLink = document.createElement("link");
      vueCssLink.rel = "stylesheet";
      vueCssLink.href = message.data.cssUrl + "?t=" + Date.now();
      vueCssLink.onload = function() {
        if (capturedVueLink && capturedVueLink.parentNode) {
          capturedVueLink.remove();
        }
      };
      document.head.appendChild(vueCssLink);
    }
  }
  if (window.__VUE_APP__) {
    window.__VUE_APP__.unmount();
    window.__VUE_APP__ = null;
  }
  const newHTML = message.data.html;
  if (!newHTML) {
    window.location.reload();
    return;
  }
  const tempDiv = document.createElement("div");
  tempDiv.innerHTML = newHTML;
  const newRootDiv = tempDiv.querySelector("#root");
  let innerContent = newRootDiv ? newRootDiv.innerHTML : newHTML;
  if (vuePreservedState.initialCount !== undefined) {
    innerContent = innerContent.replace(/count is 0/g, "count is " + vuePreservedState.initialCount);
  }
  if (vueRoot) {
    vueRoot.innerHTML = innerContent;
  }
  const indexPath = findIndexPath(message.data.manifest, message.data.sourceFile, "vue");
  if (!indexPath) {
    console.warn("[HMR] Vue index path not found, reloading");
    window.location.reload();
    return;
  }
  const modulePath = indexPath + "?t=" + Date.now();
  import(modulePath).then(function() {
    if (vueRoot && vueDomState) {
      restoreDOMState(vueRoot, vueDomState);
    }
    sessionStorage.removeItem("__HMR_ACTIVE__");
  }).catch(function(err) {
    console.warn("[HMR] Vue import failed:", err);
    sessionStorage.removeItem("__HMR_ACTIVE__");
    window.location.reload();
  });
};

// node_modules/@absolutejs/absolute/dist/dev/client/handlers/rebuild.ts
var handleManifest = (message) => {
  window.__HMR_MANIFEST__ = message.data.manifest || message.data;
  if (message.data.serverVersions) {
    window.__HMR_SERVER_VERSIONS__ = message.data.serverVersions;
  }
  if (!window.__HMR_MODULE_VERSIONS__) {
    window.__HMR_MODULE_VERSIONS__ = {};
  }
  window.__HMR_MODULE_UPDATES__ = [];
};
var handleRebuildComplete = (message) => {
  if (!isRuntimeErrorOverlay()) {
    hideErrorOverlay();
  }
  if (window.__HMR_MANIFEST__) {
    window.__HMR_MANIFEST__ = message.data.manifest;
  }
  if (message.data.affectedFrameworks && !message.data.affectedFrameworks.includes("react") && !message.data.affectedFrameworks.includes("html") && !message.data.affectedFrameworks.includes("htmx") && !message.data.affectedFrameworks.includes("vue") && !message.data.affectedFrameworks.includes("svelte")) {
    const url = new URL(window.location.href);
    url.searchParams.set("_cb", Date.now().toString());
    window.location.href = url.toString();
  }
};
var handleModuleUpdate = (message) => {
  const hasHMRHandler = message.data.framework === "react" || message.data.framework === "vue" || message.data.framework === "svelte" || message.data.framework === "html" || message.data.framework === "htmx";
  if (hasHMRHandler) {
    if (message.data.serverVersions) {
      const serverVersions = window.__HMR_SERVER_VERSIONS__ || {};
      for (const key in message.data.serverVersions) {
        if (Object.prototype.hasOwnProperty.call(message.data.serverVersions, key)) {
          serverVersions[key] = message.data.serverVersions[key];
        }
      }
      window.__HMR_SERVER_VERSIONS__ = serverVersions;
    }
    if (message.data.moduleVersions) {
      const moduleVersions = window.__HMR_MODULE_VERSIONS__ || {};
      for (const key in message.data.moduleVersions) {
        if (Object.prototype.hasOwnProperty.call(message.data.moduleVersions, key)) {
          moduleVersions[key] = message.data.moduleVersions[key];
        }
      }
      window.__HMR_MODULE_VERSIONS__ = moduleVersions;
    }
    if (message.data.manifest) {
      const manifest = window.__HMR_MANIFEST__ || {};
      for (const key in message.data.manifest) {
        if (Object.prototype.hasOwnProperty.call(message.data.manifest, key)) {
          manifest[key] = message.data.manifest[key];
        }
      }
      window.__HMR_MANIFEST__ = manifest;
    }
    if (!window.__HMR_MODULE_UPDATES__) {
      window.__HMR_MODULE_UPDATES__ = [];
    }
    window.__HMR_MODULE_UPDATES__.push(message.data);
    return;
  }
  window.location.reload();
};
var handleRebuildError = (message) => {
  const errData = message.data || {};
  showErrorOverlay({
    column: errData.column,
    file: errData.file,
    framework: errData.framework || errData.affectedFrameworks && errData.affectedFrameworks[0],
    line: errData.line,
    lineText: errData.lineText,
    message: errData.error || "Build failed"
  });
};
var handleFullReload = () => {
  setTimeout(function() {
    window.location.reload();
  }, 200);
};

// node_modules/@absolutejs/absolute/dist/dev/client/hmrClient.ts
if (typeof window !== "undefined") {
  if (!window.__HMR_MANIFEST__) {
    window.__HMR_MANIFEST__ = {};
  }
  if (!window.__HMR_MODULE_UPDATES__) {
    window.__HMR_MODULE_UPDATES__ = [];
  }
  if (!window.__HMR_MODULE_VERSIONS__) {
    window.__HMR_MODULE_VERSIONS__ = {};
  }
  if (!window.__HMR_SERVER_VERSIONS__) {
    window.__HMR_SERVER_VERSIONS__ = {};
  }
}
window.addEventListener("error", function(evt) {
  if (!evt.error)
    return;
  showErrorOverlay({
    framework: detectCurrentFramework() || undefined,
    kind: "runtime",
    message: evt.error instanceof Error ? evt.error.stack || evt.error.message : String(evt.error)
  });
});
window.addEventListener("unhandledrejection", function(evt) {
  if (!evt.reason)
    return;
  showErrorOverlay({
    framework: detectCurrentFramework() || undefined,
    kind: "runtime",
    message: evt.reason instanceof Error ? evt.reason.stack || evt.reason.message : String(evt.reason)
  });
});
if (!(window.__HMR_WS__ && window.__HMR_WS__.readyState === WebSocket.OPEN)) {
  const wsHost = location.hostname;
  const wsPort = location.port || (location.protocol === "https:" ? "443" : "80");
  const wsProtocol = location.protocol === "https:" ? "wss" : "ws";
  const wsUrl = wsProtocol + "://" + wsHost + ":" + wsPort + "/hmr";
  const wsc = new WebSocket(wsUrl);
  window.__HMR_WS__ = wsc;
  wsc.onopen = function() {
    hmrState.isConnected = true;
    sessionStorage.setItem("__HMR_CONNECTED__", "true");
    const currentFramework = detectCurrentFramework();
    wsc.send(JSON.stringify({
      framework: currentFramework,
      type: "ready"
    }));
    if (hmrState.reconnectTimeout) {
      clearTimeout(hmrState.reconnectTimeout);
      hmrState.reconnectTimeout = null;
    }
    hmrState.pingInterval = setInterval(function() {
      if (wsc.readyState === WebSocket.OPEN && hmrState.isConnected) {
        wsc.send(JSON.stringify({ type: "ping" }));
      }
    }, 30000);
  };
  wsc.onmessage = function(event) {
    try {
      const message = JSON.parse(event.data);
      if (message.type === "react-update" || message.type === "html-update" || message.type === "htmx-update" || message.type === "vue-update" || message.type === "svelte-update" || message.type === "module-update" || message.type === "rebuild-start") {
        hmrState.isHMRUpdating = true;
        setTimeout(function() {
          hmrState.isHMRUpdating = false;
        }, 2000);
      }
      switch (message.type) {
        case "manifest":
          handleManifest(message);
          break;
        case "rebuild-start":
          break;
        case "rebuild-complete":
          handleRebuildComplete(message);
          break;
        case "framework-update":
          break;
        case "module-update":
          hideErrorOverlay();
          handleModuleUpdate(message);
          break;
        case "react-update":
          handleReactUpdate(message);
          break;
        case "script-update":
          hideErrorOverlay();
          handleScriptUpdate(message);
          break;
        case "html-update":
          hideErrorOverlay();
          handleHTMLUpdate(message);
          break;
        case "htmx-update":
          hideErrorOverlay();
          handleHTMXUpdate(message);
          break;
        case "svelte-update":
          hideErrorOverlay();
          handleSvelteUpdate(message);
          break;
        case "vue-update":
          hideErrorOverlay();
          handleVueUpdate(message);
          break;
        case "rebuild-error":
          handleRebuildError(message);
          break;
        case "full-reload":
          handleFullReload();
          break;
        case "pong":
          break;
        case "connected":
          break;
        default:
          break;
      }
    } catch {}
  };
  wsc.onclose = function(event) {
    hmrState.isConnected = false;
    if (hmrState.pingInterval) {
      clearInterval(hmrState.pingInterval);
      hmrState.pingInterval = null;
    }
    if (event.code !== 1000) {
      let attempts = 0;
      hmrState.reconnectTimeout = setTimeout(function pollServer() {
        attempts++;
        if (attempts > 60)
          return;
        fetch("/hmr-status", { cache: "no-store" }).then(function(res) {
          if (res.ok) {
            window.location.reload();
          } else {
            hmrState.reconnectTimeout = setTimeout(pollServer, 300);
          }
        }).catch(function() {
          hmrState.reconnectTimeout = setTimeout(pollServer, 300);
        });
      }, 500);
    }
  };
  wsc.onerror = function() {
    hmrState.isConnected = false;
  };
  window.addEventListener("beforeunload", function() {
    if (hmrState.isHMRUpdating) {
      if (hmrState.pingInterval)
        clearInterval(hmrState.pingInterval);
      if (hmrState.reconnectTimeout)
        clearTimeout(hmrState.reconnectTimeout);
      return;
    }
    if (hmrState.pingInterval)
      clearInterval(hmrState.pingInterval);
    if (hmrState.reconnectTimeout)
      clearTimeout(hmrState.reconnectTimeout);
  });
}

// src/frontend/react/indexes/ReactDashboard.tsx
import { hydrateRoot, createRoot } from "/react/vendor/react-dom_client.js";
import { createElement, Component } from "/react/vendor/react.js";

// src/frontend/react/components/DashboardApp.tsx
import { useCallback as useCallback2, useEffect as useEffect2, useRef as useRef2, useState as useState2 } from "/react/vendor/react.js";

// src/frontend/react/shared/analytics-client.ts
var RECONNECT_DELAY_MS = 2000;
var createAnalyticsClient = ({
  url,
  onMessage,
  onConnectionChange
}) => {
  let socket = null;
  let shouldReconnect = true;
  let reconnectTimer = null;
  const sendControl = (message) => {
    if (socket?.readyState === WebSocket.OPEN) {
      socket.send(JSON.stringify(message));
    }
  };
  const connect = () => {
    onConnectionChange?.("connecting");
    socket = new WebSocket(url);
    socket.onopen = () => {
      onConnectionChange?.("connected");
    };
    socket.onmessage = (event) => {
      const data = JSON.parse(String(event.data));
      onMessage(data);
    };
    socket.onclose = () => {
      onConnectionChange?.("disconnected");
      if (shouldReconnect) {
        reconnectTimer = setTimeout(connect, RECONNECT_DELAY_MS);
      }
    };
    socket.onerror = () => {
      socket?.close();
    };
  };
  connect();
  return {
    disconnect: () => {
      shouldReconnect = false;
      if (reconnectTimer) {
        clearTimeout(reconnectTimer);
      }
      socket?.close();
    },
    pause: () => sendControl({ type: "pause" }),
    reset: () => sendControl({ type: "reset" }),
    resume: () => sendControl({ type: "resume" }),
    setRate: (rate) => sendControl({ type: "setRate", value: rate }),
    toggleCpuLoad: () => sendControl({ type: "toggleCpuLoad" })
  };
};

// src/frontend/react/shared/performance-monitor.ts
var FPS_SAMPLE_INTERVAL = 1000;
var INITIAL_METRICS = {
  bundleSize: 0,
  fps: 0,
  memoryUsage: 0,
  renderDuration: 0,
  updateLatency: 0
};
var createPerformanceMonitor = (onUpdate) => {
  let running = false;
  let frameCount = 0;
  let lastFrameTime = 0;
  let lastFpsUpdate = 0;
  let renderStart = 0;
  let currentMetrics = { ...INITIAL_METRICS };
  let rafId = null;
  const measureMemory = () => {
    const perfWithMemory = performance;
    if (perfWithMemory.memory) {
      const bytesPerMb = 1048576;
      return perfWithMemory.memory.usedJSHeapSize / bytesPerMb;
    }
    return 0;
  };
  const tick = (now) => {
    if (!running) {
      return;
    }
    frameCount++;
    lastFrameTime = now;
    const elapsed = now - lastFpsUpdate;
    if (elapsed >= FPS_SAMPLE_INTERVAL) {
      const fps = Math.round(frameCount * FPS_SAMPLE_INTERVAL / elapsed);
      currentMetrics = {
        ...currentMetrics,
        fps,
        memoryUsage: measureMemory()
      };
      onUpdate(currentMetrics);
      frameCount = 0;
      lastFpsUpdate = now;
    }
    rafId = requestAnimationFrame(tick);
  };
  return {
    markLatency: (latencyMs) => {
      currentMetrics = { ...currentMetrics, updateLatency: latencyMs };
    },
    markRenderEnd: () => {
      const duration = performance.now() - renderStart;
      currentMetrics = { ...currentMetrics, renderDuration: duration };
    },
    markRenderStart: () => {
      renderStart = performance.now();
    },
    start: () => {
      if (running) {
        return;
      }
      running = true;
      frameCount = 0;
      lastFpsUpdate = performance.now();
      lastFrameTime = lastFpsUpdate;
      rafId = requestAnimationFrame(tick);
    },
    stop: () => {
      running = false;
      if (rafId !== null) {
        cancelAnimationFrame(rafId);
        rafId = null;
      }
    }
  };
};

// src/frontend/react/components/EngineLabel.tsx
import { jsxDEV } from "/react/vendor/react_jsx-dev-runtime.js";
var EngineLabel = () => /* @__PURE__ */ jsxDEV("span", {
  className: "engine-label react",
  children: "React 19"
}, undefined, false, undefined, this);
$RefreshReg$(EngineLabel, "src/frontend/react/components/EngineLabel.tsx:EngineLabel");

// src/frontend/react/components/MetricChart.tsx
import { useEffect, useRef } from "/react/vendor/react.js";

// node_modules/uplot/dist/uPlot.esm.js
var FEAT_TIME = true;
var pre = "u-";
var UPLOT = "uplot";
var ORI_HZ = pre + "hz";
var ORI_VT = pre + "vt";
var TITLE = pre + "title";
var WRAP = pre + "wrap";
var UNDER = pre + "under";
var OVER = pre + "over";
var AXIS = pre + "axis";
var OFF = pre + "off";
var SELECT = pre + "select";
var CURSOR_X = pre + "cursor-x";
var CURSOR_Y = pre + "cursor-y";
var CURSOR_PT = pre + "cursor-pt";
var LEGEND = pre + "legend";
var LEGEND_LIVE = pre + "live";
var LEGEND_INLINE = pre + "inline";
var LEGEND_SERIES = pre + "series";
var LEGEND_MARKER = pre + "marker";
var LEGEND_LABEL = pre + "label";
var LEGEND_VALUE = pre + "value";
var WIDTH = "width";
var HEIGHT = "height";
var TOP = "top";
var BOTTOM = "bottom";
var LEFT = "left";
var RIGHT = "right";
var hexBlack = "#000";
var transparent = hexBlack + "0";
var mousemove = "mousemove";
var mousedown = "mousedown";
var mouseup = "mouseup";
var mouseenter = "mouseenter";
var mouseleave = "mouseleave";
var dblclick = "dblclick";
var resize = "resize";
var scroll = "scroll";
var change = "change";
var dppxchange = "dppxchange";
var LEGEND_DISP = "--";
var domEnv = typeof window != "undefined";
var doc = domEnv ? document : null;
var win = domEnv ? window : null;
var nav = domEnv ? navigator : null;
var pxRatio;
var query;
function setPxRatio() {
  let _pxRatio = devicePixelRatio;
  if (pxRatio != _pxRatio) {
    pxRatio = _pxRatio;
    query && off(change, query, setPxRatio);
    query = matchMedia(`(min-resolution: ${pxRatio - 0.001}dppx) and (max-resolution: ${pxRatio + 0.001}dppx)`);
    on(change, query, setPxRatio);
    win.dispatchEvent(new CustomEvent(dppxchange));
  }
}
function addClass(el, c) {
  if (c != null) {
    let cl = el.classList;
    !cl.contains(c) && cl.add(c);
  }
}
function remClass(el, c) {
  let cl = el.classList;
  cl.contains(c) && cl.remove(c);
}
function setStylePx(el, name, value) {
  el.style[name] = value + "px";
}
function placeTag(tag, cls, targ, refEl) {
  let el = doc.createElement(tag);
  if (cls != null)
    addClass(el, cls);
  if (targ != null)
    targ.insertBefore(el, refEl);
  return el;
}
function placeDiv(cls, targ) {
  return placeTag("div", cls, targ);
}
var xformCache = new WeakMap;
function elTrans(el, xPos, yPos, xMax, yMax) {
  let xform = "translate(" + xPos + "px," + yPos + "px)";
  let xformOld = xformCache.get(el);
  if (xform != xformOld) {
    el.style.transform = xform;
    xformCache.set(el, xform);
    if (xPos < 0 || yPos < 0 || xPos > xMax || yPos > yMax)
      addClass(el, OFF);
    else
      remClass(el, OFF);
  }
}
var colorCache = new WeakMap;
function elColor(el, background, borderColor) {
  let newColor = background + borderColor;
  let oldColor = colorCache.get(el);
  if (newColor != oldColor) {
    colorCache.set(el, newColor);
    el.style.background = background;
    el.style.borderColor = borderColor;
  }
}
var sizeCache = new WeakMap;
function elSize(el, newWid, newHgt, centered) {
  let newSize = newWid + "" + newHgt;
  let oldSize = sizeCache.get(el);
  if (newSize != oldSize) {
    sizeCache.set(el, newSize);
    el.style.height = newHgt + "px";
    el.style.width = newWid + "px";
    el.style.marginLeft = centered ? -newWid / 2 + "px" : 0;
    el.style.marginTop = centered ? -newHgt / 2 + "px" : 0;
  }
}
var evOpts = { passive: true };
var evOpts2 = { ...evOpts, capture: true };
function on(ev, el, cb, capt) {
  el.addEventListener(ev, cb, capt ? evOpts2 : evOpts);
}
function off(ev, el, cb, capt) {
  el.removeEventListener(ev, cb, evOpts);
}
domEnv && setPxRatio();
function closestIdx(num, arr, lo, hi) {
  let mid;
  lo = lo || 0;
  hi = hi || arr.length - 1;
  let bitwise = hi <= 2147483647;
  while (hi - lo > 1) {
    mid = bitwise ? lo + hi >> 1 : floor((lo + hi) / 2);
    if (arr[mid] < num)
      lo = mid;
    else
      hi = mid;
  }
  if (num - arr[lo] <= arr[hi] - num)
    return lo;
  return hi;
}
function makeIndexOfs(predicate) {
  let indexOfs = (data, _i0, _i1) => {
    let i0 = -1;
    let i1 = -1;
    for (let i = _i0;i <= _i1; i++) {
      if (predicate(data[i])) {
        i0 = i;
        break;
      }
    }
    for (let i = _i1;i >= _i0; i--) {
      if (predicate(data[i])) {
        i1 = i;
        break;
      }
    }
    return [i0, i1];
  };
  return indexOfs;
}
var notNullish = (v) => v != null;
var isPositive = (v) => v != null && v > 0;
var nonNullIdxs = makeIndexOfs(notNullish);
var positiveIdxs = makeIndexOfs(isPositive);
function getMinMax(data, _i0, _i1, sorted = 0, log = false) {
  let getEdgeIdxs = log ? positiveIdxs : nonNullIdxs;
  let predicate = log ? isPositive : notNullish;
  [_i0, _i1] = getEdgeIdxs(data, _i0, _i1);
  let _min = data[_i0];
  let _max = data[_i0];
  if (_i0 > -1) {
    if (sorted == 1) {
      _min = data[_i0];
      _max = data[_i1];
    } else if (sorted == -1) {
      _min = data[_i1];
      _max = data[_i0];
    } else {
      for (let i = _i0;i <= _i1; i++) {
        let v = data[i];
        if (predicate(v)) {
          if (v < _min)
            _min = v;
          else if (v > _max)
            _max = v;
        }
      }
    }
  }
  return [_min ?? inf, _max ?? -inf];
}
function rangeLog(min, max, base, fullMags) {
  let minSign = sign(min);
  let maxSign = sign(max);
  if (min == max) {
    if (minSign == -1) {
      min *= base;
      max /= base;
    } else {
      min /= base;
      max *= base;
    }
  }
  let logFn = base == 10 ? log10 : log2;
  let growMinAbs = minSign == 1 ? floor : ceil;
  let growMaxAbs = maxSign == 1 ? ceil : floor;
  let minExp = growMinAbs(logFn(abs(min)));
  let maxExp = growMaxAbs(logFn(abs(max)));
  let minIncr = pow(base, minExp);
  let maxIncr = pow(base, maxExp);
  if (base == 10) {
    if (minExp < 0)
      minIncr = roundDec(minIncr, -minExp);
    if (maxExp < 0)
      maxIncr = roundDec(maxIncr, -maxExp);
  }
  if (fullMags || base == 2) {
    min = minIncr * minSign;
    max = maxIncr * maxSign;
  } else {
    min = incrRoundDn(min, minIncr);
    max = incrRoundUp(max, maxIncr);
  }
  return [min, max];
}
function rangeAsinh(min, max, base, fullMags) {
  let minMax = rangeLog(min, max, base, fullMags);
  if (min == 0)
    minMax[0] = 0;
  if (max == 0)
    minMax[1] = 0;
  return minMax;
}
var rangePad = 0.1;
var autoRangePart = {
  mode: 3,
  pad: rangePad
};
var _eqRangePart = {
  pad: 0,
  soft: null,
  mode: 0
};
var _eqRange = {
  min: _eqRangePart,
  max: _eqRangePart
};
function rangeNum(_min, _max, mult, extra) {
  if (isObj(mult))
    return _rangeNum(_min, _max, mult);
  _eqRangePart.pad = mult;
  _eqRangePart.soft = extra ? 0 : null;
  _eqRangePart.mode = extra ? 3 : 0;
  return _rangeNum(_min, _max, _eqRange);
}
function ifNull(lh, rh) {
  return lh == null ? rh : lh;
}
function hasData(data, idx0, idx1) {
  idx0 = ifNull(idx0, 0);
  idx1 = ifNull(idx1, data.length - 1);
  while (idx0 <= idx1) {
    if (data[idx0] != null)
      return true;
    idx0++;
  }
  return false;
}
function _rangeNum(_min, _max, cfg) {
  let cmin = cfg.min;
  let cmax = cfg.max;
  let padMin = ifNull(cmin.pad, 0);
  let padMax = ifNull(cmax.pad, 0);
  let hardMin = ifNull(cmin.hard, -inf);
  let hardMax = ifNull(cmax.hard, inf);
  let softMin = ifNull(cmin.soft, inf);
  let softMax = ifNull(cmax.soft, -inf);
  let softMinMode = ifNull(cmin.mode, 0);
  let softMaxMode = ifNull(cmax.mode, 0);
  let delta = _max - _min;
  let deltaMag = log10(delta);
  let scalarMax = max(abs(_min), abs(_max));
  let scalarMag = log10(scalarMax);
  let scalarMagDelta = abs(scalarMag - deltaMag);
  if (delta < 0.000000000000000000000001 || scalarMagDelta > 10) {
    delta = 0;
    if (_min == 0 || _max == 0) {
      delta = 0.000000000000000000000001;
      if (softMinMode == 2 && softMin != inf)
        padMin = 0;
      if (softMaxMode == 2 && softMax != -inf)
        padMax = 0;
    }
  }
  let nonZeroDelta = delta || scalarMax || 1000;
  let mag = log10(nonZeroDelta);
  let base = pow(10, floor(mag));
  let _padMin = nonZeroDelta * (delta == 0 ? _min == 0 ? 0.1 : 1 : padMin);
  let _newMin = roundDec(incrRoundDn(_min - _padMin, base / 10), 24);
  let _softMin = _min >= softMin && (softMinMode == 1 || softMinMode == 3 && _newMin <= softMin || softMinMode == 2 && _newMin >= softMin) ? softMin : inf;
  let minLim = max(hardMin, _newMin < _softMin && _min >= _softMin ? _softMin : min(_softMin, _newMin));
  let _padMax = nonZeroDelta * (delta == 0 ? _max == 0 ? 0.1 : 1 : padMax);
  let _newMax = roundDec(incrRoundUp(_max + _padMax, base / 10), 24);
  let _softMax = _max <= softMax && (softMaxMode == 1 || softMaxMode == 3 && _newMax >= softMax || softMaxMode == 2 && _newMax <= softMax) ? softMax : -inf;
  let maxLim = min(hardMax, _newMax > _softMax && _max <= _softMax ? _softMax : max(_softMax, _newMax));
  if (minLim == maxLim && minLim == 0)
    maxLim = 100;
  return [minLim, maxLim];
}
var numFormatter = new Intl.NumberFormat(domEnv ? nav.language : "en-US");
var fmtNum = (val) => numFormatter.format(val);
var M = Math;
var PI = M.PI;
var abs = M.abs;
var floor = M.floor;
var round = M.round;
var ceil = M.ceil;
var min = M.min;
var max = M.max;
var pow = M.pow;
var sign = M.sign;
var log10 = M.log10;
var log2 = M.log2;
var sinh = (v, linthresh = 1) => M.sinh(v) * linthresh;
var asinh = (v, linthresh = 1) => M.asinh(v / linthresh);
var inf = Infinity;
function numIntDigits(x) {
  return (log10((x ^ x >> 31) - (x >> 31)) | 0) + 1;
}
function clamp(num, _min, _max) {
  return min(max(num, _min), _max);
}
function isFn(v) {
  return typeof v == "function";
}
function fnOrSelf(v) {
  return isFn(v) ? v : () => v;
}
var noop = () => {};
var retArg0 = (_0) => _0;
var retArg1 = (_0, _1) => _1;
var retNull = (_) => null;
var retTrue = (_) => true;
var retEq = (a, b) => a == b;
var regex6 = /\.\d*?(?=9{6,}|0{6,})/gm;
var fixFloat = (val) => {
  if (isInt(val) || fixedDec.has(val))
    return val;
  const str = `${val}`;
  const match = str.match(regex6);
  if (match == null)
    return val;
  let len = match[0].length - 1;
  if (str.indexOf("e-") != -1) {
    let [num, exp] = str.split("e");
    return +`${fixFloat(num)}e${exp}`;
  }
  return roundDec(val, len);
};
function incrRound(num, incr) {
  return fixFloat(roundDec(fixFloat(num / incr)) * incr);
}
function incrRoundUp(num, incr) {
  return fixFloat(ceil(fixFloat(num / incr)) * incr);
}
function incrRoundDn(num, incr) {
  return fixFloat(floor(fixFloat(num / incr)) * incr);
}
function roundDec(val, dec = 0) {
  if (isInt(val))
    return val;
  let p = 10 ** dec;
  let n = val * p * (1 + Number.EPSILON);
  return round(n) / p;
}
var fixedDec = new Map;
function guessDec(num) {
  return (("" + num).split(".")[1] || "").length;
}
function genIncrs(base, minExp, maxExp, mults) {
  let incrs = [];
  let multDec = mults.map(guessDec);
  for (let exp = minExp;exp < maxExp; exp++) {
    let expa = abs(exp);
    let mag = roundDec(pow(base, exp), expa);
    for (let i = 0;i < mults.length; i++) {
      let _incr = base == 10 ? +`${mults[i]}e${exp}` : mults[i] * mag;
      let dec = (exp >= 0 ? 0 : expa) + (exp >= multDec[i] ? 0 : multDec[i]);
      let incr = base == 10 ? _incr : roundDec(_incr, dec);
      incrs.push(incr);
      fixedDec.set(incr, dec);
    }
  }
  return incrs;
}
var EMPTY_OBJ = {};
var EMPTY_ARR = [];
var nullNullTuple = [null, null];
var isArr = Array.isArray;
var isInt = Number.isInteger;
var isUndef = (v) => v === undefined;
function isStr(v) {
  return typeof v == "string";
}
function isObj(v) {
  let is = false;
  if (v != null) {
    let c = v.constructor;
    is = c == null || c == Object;
  }
  return is;
}
function fastIsObj(v) {
  return v != null && typeof v == "object";
}
var TypedArray = Object.getPrototypeOf(Uint8Array);
var __proto__ = "__proto__";
function copy(o, _isObj = isObj) {
  let out;
  if (isArr(o)) {
    let val = o.find((v) => v != null);
    if (isArr(val) || _isObj(val)) {
      out = Array(o.length);
      for (let i = 0;i < o.length; i++)
        out[i] = copy(o[i], _isObj);
    } else
      out = o.slice();
  } else if (o instanceof TypedArray)
    out = o.slice();
  else if (_isObj(o)) {
    out = {};
    for (let k in o) {
      if (k != __proto__)
        out[k] = copy(o[k], _isObj);
    }
  } else
    out = o;
  return out;
}
function assign(targ) {
  let args = arguments;
  for (let i = 1;i < args.length; i++) {
    let src = args[i];
    for (let key in src) {
      if (key != __proto__) {
        if (isObj(targ[key]))
          assign(targ[key], copy(src[key]));
        else
          targ[key] = copy(src[key]);
      }
    }
  }
  return targ;
}
var NULL_REMOVE = 0;
var NULL_RETAIN = 1;
var NULL_EXPAND = 2;
function nullExpand(yVals, nullIdxs, alignedLen) {
  for (let i = 0, xi, lastNullIdx = -1;i < nullIdxs.length; i++) {
    let nullIdx = nullIdxs[i];
    if (nullIdx > lastNullIdx) {
      xi = nullIdx - 1;
      while (xi >= 0 && yVals[xi] == null)
        yVals[xi--] = null;
      xi = nullIdx + 1;
      while (xi < alignedLen && yVals[xi] == null)
        yVals[lastNullIdx = xi++] = null;
    }
  }
}
function join(tables, nullModes) {
  if (allHeadersSame(tables)) {
    let table = tables[0].slice();
    for (let i = 1;i < tables.length; i++)
      table.push(...tables[i].slice(1));
    if (!isAsc(table[0]))
      table = sortCols(table);
    return table;
  }
  let xVals = new Set;
  for (let ti = 0;ti < tables.length; ti++) {
    let t = tables[ti];
    let xs = t[0];
    let len = xs.length;
    for (let i = 0;i < len; i++)
      xVals.add(xs[i]);
  }
  let data = [Array.from(xVals).sort((a, b) => a - b)];
  let alignedLen = data[0].length;
  let xIdxs = new Map;
  for (let i = 0;i < alignedLen; i++)
    xIdxs.set(data[0][i], i);
  for (let ti = 0;ti < tables.length; ti++) {
    let t = tables[ti];
    let xs = t[0];
    for (let si = 1;si < t.length; si++) {
      let ys = t[si];
      let yVals = Array(alignedLen).fill(undefined);
      let nullMode = nullModes ? nullModes[ti][si] : NULL_RETAIN;
      let nullIdxs = [];
      for (let i = 0;i < ys.length; i++) {
        let yVal = ys[i];
        let alignedIdx = xIdxs.get(xs[i]);
        if (yVal === null) {
          if (nullMode != NULL_REMOVE) {
            yVals[alignedIdx] = yVal;
            if (nullMode == NULL_EXPAND)
              nullIdxs.push(alignedIdx);
          }
        } else
          yVals[alignedIdx] = yVal;
      }
      nullExpand(yVals, nullIdxs, alignedLen);
      data.push(yVals);
    }
  }
  return data;
}
var microTask = typeof queueMicrotask == "undefined" ? (fn) => Promise.resolve().then(fn) : queueMicrotask;
function sortCols(table) {
  let head = table[0];
  let rlen = head.length;
  let idxs = Array(rlen);
  for (let i = 0;i < idxs.length; i++)
    idxs[i] = i;
  idxs.sort((i0, i1) => head[i0] - head[i1]);
  let table2 = [];
  for (let i = 0;i < table.length; i++) {
    let row = table[i];
    let row2 = Array(rlen);
    for (let j = 0;j < rlen; j++)
      row2[j] = row[idxs[j]];
    table2.push(row2);
  }
  return table2;
}
function allHeadersSame(tables) {
  let vals0 = tables[0][0];
  let len0 = vals0.length;
  for (let i = 1;i < tables.length; i++) {
    let vals1 = tables[i][0];
    if (vals1.length != len0)
      return false;
    if (vals1 != vals0) {
      for (let j = 0;j < len0; j++) {
        if (vals1[j] != vals0[j])
          return false;
      }
    }
  }
  return true;
}
function isAsc(vals, samples = 100) {
  const len = vals.length;
  if (len <= 1)
    return true;
  let firstIdx = 0;
  let lastIdx = len - 1;
  while (firstIdx <= lastIdx && vals[firstIdx] == null)
    firstIdx++;
  while (lastIdx >= firstIdx && vals[lastIdx] == null)
    lastIdx--;
  if (lastIdx <= firstIdx)
    return true;
  const stride = max(1, floor((lastIdx - firstIdx + 1) / samples));
  for (let prevVal = vals[firstIdx], i = firstIdx + stride;i <= lastIdx; i += stride) {
    const v = vals[i];
    if (v != null) {
      if (v <= prevVal)
        return false;
      prevVal = v;
    }
  }
  return true;
}
var months = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December"
];
var days = [
  "Sunday",
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday"
];
function slice3(str) {
  return str.slice(0, 3);
}
var days3 = days.map(slice3);
var months3 = months.map(slice3);
var engNames = {
  MMMM: months,
  MMM: months3,
  WWWW: days,
  WWW: days3
};
function zeroPad2(int) {
  return (int < 10 ? "0" : "") + int;
}
function zeroPad3(int) {
  return (int < 10 ? "00" : int < 100 ? "0" : "") + int;
}
var subs = {
  YYYY: (d) => d.getFullYear(),
  YY: (d) => (d.getFullYear() + "").slice(2),
  MMMM: (d, names) => names.MMMM[d.getMonth()],
  MMM: (d, names) => names.MMM[d.getMonth()],
  MM: (d) => zeroPad2(d.getMonth() + 1),
  M: (d) => d.getMonth() + 1,
  DD: (d) => zeroPad2(d.getDate()),
  D: (d) => d.getDate(),
  WWWW: (d, names) => names.WWWW[d.getDay()],
  WWW: (d, names) => names.WWW[d.getDay()],
  HH: (d) => zeroPad2(d.getHours()),
  H: (d) => d.getHours(),
  h: (d) => {
    let h = d.getHours();
    return h == 0 ? 12 : h > 12 ? h - 12 : h;
  },
  AA: (d) => d.getHours() >= 12 ? "PM" : "AM",
  aa: (d) => d.getHours() >= 12 ? "pm" : "am",
  a: (d) => d.getHours() >= 12 ? "p" : "a",
  mm: (d) => zeroPad2(d.getMinutes()),
  m: (d) => d.getMinutes(),
  ss: (d) => zeroPad2(d.getSeconds()),
  s: (d) => d.getSeconds(),
  fff: (d) => zeroPad3(d.getMilliseconds())
};
function fmtDate(tpl, names) {
  names = names || engNames;
  let parts = [];
  let R = /\{([a-z]+)\}|[^{]+/gi, m;
  while (m = R.exec(tpl))
    parts.push(m[0][0] == "{" ? subs[m[1]] : m[0]);
  return (d) => {
    let out = "";
    for (let i = 0;i < parts.length; i++)
      out += typeof parts[i] == "string" ? parts[i] : parts[i](d, names);
    return out;
  };
}
var localTz = new Intl.DateTimeFormat().resolvedOptions().timeZone;
function tzDate(date, tz) {
  let date2;
  if (tz == "UTC" || tz == "Etc/UTC")
    date2 = new Date(+date + date.getTimezoneOffset() * 60000);
  else if (tz == localTz)
    date2 = date;
  else {
    date2 = new Date(date.toLocaleString("en-US", { timeZone: tz }));
    date2.setMilliseconds(date.getMilliseconds());
  }
  return date2;
}
var onlyWhole = (v) => v % 1 == 0;
var allMults = [1, 2, 2.5, 5];
var decIncrs = genIncrs(10, -32, 0, allMults);
var oneIncrs = genIncrs(10, 0, 32, allMults);
var wholeIncrs = oneIncrs.filter(onlyWhole);
var numIncrs = decIncrs.concat(oneIncrs);
var NL = `
`;
var yyyy = "{YYYY}";
var NLyyyy = NL + yyyy;
var md = "{M}/{D}";
var NLmd = NL + md;
var NLmdyy = NLmd + "/{YY}";
var aa = "{aa}";
var hmm = "{h}:{mm}";
var hmmaa = hmm + aa;
var NLhmmaa = NL + hmmaa;
var ss = ":{ss}";
var _ = null;
function genTimeStuffs(ms) {
  let s = ms * 1000, m = s * 60, h = m * 60, d = h * 24, mo = d * 30, y = d * 365;
  let subSecIncrs = ms == 1 ? genIncrs(10, 0, 3, allMults).filter(onlyWhole) : genIncrs(10, -3, 0, allMults);
  let timeIncrs = subSecIncrs.concat([
    s,
    s * 5,
    s * 10,
    s * 15,
    s * 30,
    m,
    m * 5,
    m * 10,
    m * 15,
    m * 30,
    h,
    h * 2,
    h * 3,
    h * 4,
    h * 6,
    h * 8,
    h * 12,
    d,
    d * 2,
    d * 3,
    d * 4,
    d * 5,
    d * 6,
    d * 7,
    d * 8,
    d * 9,
    d * 10,
    d * 15,
    mo,
    mo * 2,
    mo * 3,
    mo * 4,
    mo * 6,
    y,
    y * 2,
    y * 5,
    y * 10,
    y * 25,
    y * 50,
    y * 100
  ]);
  const _timeAxisStamps = [
    [y, yyyy, _, _, _, _, _, _, 1],
    [d * 28, "{MMM}", NLyyyy, _, _, _, _, _, 1],
    [d, md, NLyyyy, _, _, _, _, _, 1],
    [h, "{h}" + aa, NLmdyy, _, NLmd, _, _, _, 1],
    [m, hmmaa, NLmdyy, _, NLmd, _, _, _, 1],
    [s, ss, NLmdyy + " " + hmmaa, _, NLmd + " " + hmmaa, _, NLhmmaa, _, 1],
    [ms, ss + ".{fff}", NLmdyy + " " + hmmaa, _, NLmd + " " + hmmaa, _, NLhmmaa, _, 1]
  ];
  function timeAxisSplits(tzDate2) {
    return (self, axisIdx, scaleMin, scaleMax, foundIncr, foundSpace) => {
      let splits = [];
      let isYr = foundIncr >= y;
      let isMo = foundIncr >= mo && foundIncr < y;
      let minDate = tzDate2(scaleMin);
      let minDateTs = roundDec(minDate * ms, 3);
      let minMin = mkDate(minDate.getFullYear(), isYr ? 0 : minDate.getMonth(), isMo || isYr ? 1 : minDate.getDate());
      let minMinTs = roundDec(minMin * ms, 3);
      if (isMo || isYr) {
        let moIncr = isMo ? foundIncr / mo : 0;
        let yrIncr = isYr ? foundIncr / y : 0;
        let split = minDateTs == minMinTs ? minDateTs : roundDec(mkDate(minMin.getFullYear() + yrIncr, minMin.getMonth() + moIncr, 1) * ms, 3);
        let splitDate = new Date(round(split / ms));
        let baseYear = splitDate.getFullYear();
        let baseMonth = splitDate.getMonth();
        for (let i = 0;split <= scaleMax; i++) {
          let next = mkDate(baseYear + yrIncr * i, baseMonth + moIncr * i, 1);
          let offs = next - tzDate2(roundDec(next * ms, 3));
          split = roundDec((+next + offs) * ms, 3);
          if (split <= scaleMax)
            splits.push(split);
        }
      } else {
        let incr0 = foundIncr >= d ? d : foundIncr;
        let tzOffset = floor(scaleMin) - floor(minDateTs);
        let split = minMinTs + tzOffset + incrRoundUp(minDateTs - minMinTs, incr0);
        splits.push(split);
        let date0 = tzDate2(split);
        let prevHour = date0.getHours() + date0.getMinutes() / m + date0.getSeconds() / h;
        let incrHours = foundIncr / h;
        let minSpace = self.axes[axisIdx]._space;
        let pctSpace = foundSpace / minSpace;
        while (true) {
          split = roundDec(split + foundIncr, ms == 1 ? 0 : 3);
          if (split > scaleMax)
            break;
          if (incrHours > 1) {
            let expectedHour = floor(roundDec(prevHour + incrHours, 6)) % 24;
            let splitDate = tzDate2(split);
            let actualHour = splitDate.getHours();
            let dstShift = actualHour - expectedHour;
            if (dstShift > 1)
              dstShift = -1;
            split -= dstShift * h;
            prevHour = (prevHour + incrHours) % 24;
            let prevSplit = splits[splits.length - 1];
            let pctIncr = roundDec((split - prevSplit) / foundIncr, 3);
            if (pctIncr * pctSpace >= 0.7)
              splits.push(split);
          } else
            splits.push(split);
        }
      }
      return splits;
    };
  }
  return [
    timeIncrs,
    _timeAxisStamps,
    timeAxisSplits
  ];
}
var [timeIncrsMs, _timeAxisStampsMs, timeAxisSplitsMs] = genTimeStuffs(1);
var [timeIncrsS, _timeAxisStampsS, timeAxisSplitsS] = genTimeStuffs(0.001);
genIncrs(2, -53, 53, [1]);
function timeAxisStamps(stampCfg, fmtDate2) {
  return stampCfg.map((s) => s.map((v, i) => i == 0 || i == 8 || v == null ? v : fmtDate2(i == 1 || s[8] == 0 ? v : s[1] + v)));
}
function timeAxisVals(tzDate2, stamps) {
  return (self, splits, axisIdx, foundSpace, foundIncr) => {
    let s = stamps.find((s2) => foundIncr >= s2[0]) || stamps[stamps.length - 1];
    let prevYear;
    let prevMnth;
    let prevDate;
    let prevHour;
    let prevMins;
    let prevSecs;
    return splits.map((split) => {
      let date = tzDate2(split);
      let newYear = date.getFullYear();
      let newMnth = date.getMonth();
      let newDate = date.getDate();
      let newHour = date.getHours();
      let newMins = date.getMinutes();
      let newSecs = date.getSeconds();
      let stamp = newYear != prevYear && s[2] || newMnth != prevMnth && s[3] || newDate != prevDate && s[4] || newHour != prevHour && s[5] || newMins != prevMins && s[6] || newSecs != prevSecs && s[7] || s[1];
      prevYear = newYear;
      prevMnth = newMnth;
      prevDate = newDate;
      prevHour = newHour;
      prevMins = newMins;
      prevSecs = newSecs;
      return stamp(date);
    });
  };
}
function timeAxisVal(tzDate2, dateTpl) {
  let stamp = fmtDate(dateTpl);
  return (self, splits, axisIdx, foundSpace, foundIncr) => splits.map((split) => stamp(tzDate2(split)));
}
function mkDate(y, m, d) {
  return new Date(y, m, d);
}
function timeSeriesStamp(stampCfg, fmtDate2) {
  return fmtDate2(stampCfg);
}
var _timeSeriesStamp = "{YYYY}-{MM}-{DD} {h}:{mm}{aa}";
function timeSeriesVal(tzDate2, stamp) {
  return (self, val, seriesIdx, dataIdx) => dataIdx == null ? LEGEND_DISP : stamp(tzDate2(val));
}
function legendStroke(self, seriesIdx) {
  let s = self.series[seriesIdx];
  return s.width ? s.stroke(self, seriesIdx) : s.points.width ? s.points.stroke(self, seriesIdx) : null;
}
function legendFill(self, seriesIdx) {
  return self.series[seriesIdx].fill(self, seriesIdx);
}
var legendOpts = {
  show: true,
  live: true,
  isolate: false,
  mount: noop,
  markers: {
    show: true,
    width: 2,
    stroke: legendStroke,
    fill: legendFill,
    dash: "solid"
  },
  idx: null,
  idxs: null,
  values: []
};
function cursorPointShow(self, si) {
  let o = self.cursor.points;
  let pt = placeDiv();
  let size = o.size(self, si);
  setStylePx(pt, WIDTH, size);
  setStylePx(pt, HEIGHT, size);
  let mar = size / -2;
  setStylePx(pt, "marginLeft", mar);
  setStylePx(pt, "marginTop", mar);
  let width = o.width(self, si, size);
  width && setStylePx(pt, "borderWidth", width);
  return pt;
}
function cursorPointFill(self, si) {
  let sp = self.series[si].points;
  return sp._fill || sp._stroke;
}
function cursorPointStroke(self, si) {
  let sp = self.series[si].points;
  return sp._stroke || sp._fill;
}
function cursorPointSize(self, si) {
  let sp = self.series[si].points;
  return sp.size;
}
var moveTuple = [0, 0];
function cursorMove(self, mouseLeft1, mouseTop1) {
  moveTuple[0] = mouseLeft1;
  moveTuple[1] = mouseTop1;
  return moveTuple;
}
function filtBtn0(self, targ, handle, onlyTarg = true) {
  return (e) => {
    e.button == 0 && (!onlyTarg || e.target == targ) && handle(e);
  };
}
function filtTarg(self, targ, handle, onlyTarg = true) {
  return (e) => {
    (!onlyTarg || e.target == targ) && handle(e);
  };
}
var cursorOpts = {
  show: true,
  x: true,
  y: true,
  lock: false,
  move: cursorMove,
  points: {
    one: false,
    show: cursorPointShow,
    size: cursorPointSize,
    width: 0,
    stroke: cursorPointStroke,
    fill: cursorPointFill
  },
  bind: {
    mousedown: filtBtn0,
    mouseup: filtBtn0,
    click: filtBtn0,
    dblclick: filtBtn0,
    mousemove: filtTarg,
    mouseleave: filtTarg,
    mouseenter: filtTarg
  },
  drag: {
    setScale: true,
    x: true,
    y: false,
    dist: 0,
    uni: null,
    click: (self, e) => {
      e.stopPropagation();
      e.stopImmediatePropagation();
    },
    _x: false,
    _y: false
  },
  focus: {
    dist: (self, seriesIdx, dataIdx, valPos, curPos) => valPos - curPos,
    prox: -1,
    bias: 0
  },
  hover: {
    skip: [undefined],
    prox: null,
    bias: 0
  },
  left: -10,
  top: -10,
  idx: null,
  dataIdx: null,
  idxs: null,
  event: null
};
var axisLines = {
  show: true,
  stroke: "rgba(0,0,0,0.07)",
  width: 2
};
var grid = assign({}, axisLines, {
  filter: retArg1
});
var ticks = assign({}, grid, {
  size: 10
});
var border = assign({}, axisLines, {
  show: false
});
var font = '12px system-ui, -apple-system, "Segoe UI", Roboto, "Helvetica Neue", Arial, "Noto Sans", sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji"';
var labelFont = "bold " + font;
var lineGap = 1.5;
var xAxisOpts = {
  show: true,
  scale: "x",
  stroke: hexBlack,
  space: 50,
  gap: 5,
  alignTo: 1,
  size: 50,
  labelGap: 0,
  labelSize: 30,
  labelFont,
  side: 2,
  grid,
  ticks,
  border,
  font,
  lineGap,
  rotate: 0
};
var numSeriesLabel = "Value";
var timeSeriesLabel = "Time";
var xSeriesOpts = {
  show: true,
  scale: "x",
  auto: false,
  sorted: 1,
  min: inf,
  max: -inf,
  idxs: []
};
function numAxisVals(self, splits, axisIdx, foundSpace, foundIncr) {
  return splits.map((v) => v == null ? "" : fmtNum(v));
}
function numAxisSplits(self, axisIdx, scaleMin, scaleMax, foundIncr, foundSpace, forceMin) {
  let splits = [];
  let numDec = fixedDec.get(foundIncr) || 0;
  scaleMin = forceMin ? scaleMin : roundDec(incrRoundUp(scaleMin, foundIncr), numDec);
  for (let val = scaleMin;val <= scaleMax; val = roundDec(val + foundIncr, numDec))
    splits.push(Object.is(val, -0) ? 0 : val);
  return splits;
}
function logAxisSplits(self, axisIdx, scaleMin, scaleMax, foundIncr, foundSpace, forceMin) {
  const splits = [];
  const logBase = self.scales[self.axes[axisIdx].scale].log;
  const logFn = logBase == 10 ? log10 : log2;
  const exp = floor(logFn(scaleMin));
  foundIncr = pow(logBase, exp);
  if (logBase == 10)
    foundIncr = numIncrs[closestIdx(foundIncr, numIncrs)];
  let split = scaleMin;
  let nextMagIncr = foundIncr * logBase;
  if (logBase == 10)
    nextMagIncr = numIncrs[closestIdx(nextMagIncr, numIncrs)];
  do {
    splits.push(split);
    split = split + foundIncr;
    if (logBase == 10 && !fixedDec.has(split))
      split = roundDec(split, fixedDec.get(foundIncr));
    if (split >= nextMagIncr) {
      foundIncr = split;
      nextMagIncr = foundIncr * logBase;
      if (logBase == 10)
        nextMagIncr = numIncrs[closestIdx(nextMagIncr, numIncrs)];
    }
  } while (split <= scaleMax);
  return splits;
}
function asinhAxisSplits(self, axisIdx, scaleMin, scaleMax, foundIncr, foundSpace, forceMin) {
  let sc = self.scales[self.axes[axisIdx].scale];
  let linthresh = sc.asinh;
  let posSplits = scaleMax > linthresh ? logAxisSplits(self, axisIdx, max(linthresh, scaleMin), scaleMax, foundIncr) : [linthresh];
  let zero = scaleMax >= 0 && scaleMin <= 0 ? [0] : [];
  let negSplits = scaleMin < -linthresh ? logAxisSplits(self, axisIdx, max(linthresh, -scaleMax), -scaleMin, foundIncr) : [linthresh];
  return negSplits.reverse().map((v) => -v).concat(zero, posSplits);
}
var RE_ALL = /./;
var RE_12357 = /[12357]/;
var RE_125 = /[125]/;
var RE_1 = /1/;
var _filt = (splits, distr, re, keepMod) => splits.map((v, i) => distr == 4 && v == 0 || i % keepMod == 0 && re.test(v.toExponential()[v < 0 ? 1 : 0]) ? v : null);
function log10AxisValsFilt(self, splits, axisIdx, foundSpace, foundIncr) {
  let axis = self.axes[axisIdx];
  let scaleKey = axis.scale;
  let sc = self.scales[scaleKey];
  let valToPos = self.valToPos;
  let minSpace = axis._space;
  let _10 = valToPos(10, scaleKey);
  let re = valToPos(9, scaleKey) - _10 >= minSpace ? RE_ALL : valToPos(7, scaleKey) - _10 >= minSpace ? RE_12357 : valToPos(5, scaleKey) - _10 >= minSpace ? RE_125 : RE_1;
  if (re == RE_1) {
    let magSpace = abs(valToPos(1, scaleKey) - _10);
    if (magSpace < minSpace)
      return _filt(splits.slice().reverse(), sc.distr, re, ceil(minSpace / magSpace)).reverse();
  }
  return _filt(splits, sc.distr, re, 1);
}
function log2AxisValsFilt(self, splits, axisIdx, foundSpace, foundIncr) {
  let axis = self.axes[axisIdx];
  let scaleKey = axis.scale;
  let minSpace = axis._space;
  let valToPos = self.valToPos;
  let magSpace = abs(valToPos(1, scaleKey) - valToPos(2, scaleKey));
  if (magSpace < minSpace)
    return _filt(splits.slice().reverse(), 3, RE_ALL, ceil(minSpace / magSpace)).reverse();
  return splits;
}
function numSeriesVal(self, val, seriesIdx, dataIdx) {
  return dataIdx == null ? LEGEND_DISP : val == null ? "" : fmtNum(val);
}
var yAxisOpts = {
  show: true,
  scale: "y",
  stroke: hexBlack,
  space: 30,
  gap: 5,
  alignTo: 1,
  size: 50,
  labelGap: 0,
  labelSize: 30,
  labelFont,
  side: 3,
  grid,
  ticks,
  border,
  font,
  lineGap,
  rotate: 0
};
function ptDia(width, mult) {
  let dia = 3 + (width || 1) * 2;
  return roundDec(dia * mult, 3);
}
function seriesPointsShow(self, si) {
  let { scale, idxs } = self.series[0];
  let xData = self._data[0];
  let p0 = self.valToPos(xData[idxs[0]], scale, true);
  let p1 = self.valToPos(xData[idxs[1]], scale, true);
  let dim = abs(p1 - p0);
  let s = self.series[si];
  let maxPts = dim / (s.points.space * pxRatio);
  return idxs[1] - idxs[0] <= maxPts;
}
var facet = {
  scale: null,
  auto: true,
  sorted: 0,
  min: inf,
  max: -inf
};
var gaps = (self, seriesIdx, idx0, idx1, nullGaps) => nullGaps;
var xySeriesOpts = {
  show: true,
  auto: true,
  sorted: 0,
  gaps,
  alpha: 1,
  facets: [
    assign({}, facet, { scale: "x" }),
    assign({}, facet, { scale: "y" })
  ]
};
var ySeriesOpts = {
  scale: "y",
  auto: true,
  sorted: 0,
  show: true,
  spanGaps: false,
  gaps,
  alpha: 1,
  points: {
    show: seriesPointsShow,
    filter: null
  },
  values: null,
  min: inf,
  max: -inf,
  idxs: [],
  path: null,
  clip: null
};
function clampScale(self, val, scaleMin, scaleMax, scaleKey) {
  return scaleMin / 10;
}
var xScaleOpts = {
  time: FEAT_TIME,
  auto: true,
  distr: 1,
  log: 10,
  asinh: 1,
  min: null,
  max: null,
  dir: 1,
  ori: 0
};
var yScaleOpts = assign({}, xScaleOpts, {
  time: false,
  ori: 1
});
var syncs = {};
function _sync(key, opts) {
  let s = syncs[key];
  if (!s) {
    s = {
      key,
      plots: [],
      sub(plot) {
        s.plots.push(plot);
      },
      unsub(plot) {
        s.plots = s.plots.filter((c) => c != plot);
      },
      pub(type, self, x, y, w, h, i) {
        for (let j = 0;j < s.plots.length; j++)
          s.plots[j] != self && s.plots[j].pub(type, self, x, y, w, h, i);
      }
    };
    if (key != null)
      syncs[key] = s;
  }
  return s;
}
var BAND_CLIP_FILL = 1 << 0;
var BAND_CLIP_STROKE = 1 << 1;
function orient(u, seriesIdx, cb) {
  const mode = u.mode;
  const series = u.series[seriesIdx];
  const data = mode == 2 ? u._data[seriesIdx] : u._data;
  const scales = u.scales;
  const bbox = u.bbox;
  let dx = data[0], dy = mode == 2 ? data[1] : data[seriesIdx], sx = mode == 2 ? scales[series.facets[0].scale] : scales[u.series[0].scale], sy = mode == 2 ? scales[series.facets[1].scale] : scales[series.scale], l = bbox.left, t = bbox.top, w = bbox.width, h = bbox.height, H = u.valToPosH, V = u.valToPosV;
  return sx.ori == 0 ? cb(series, dx, dy, sx, sy, H, V, l, t, w, h, moveToH, lineToH, rectH, arcH, bezierCurveToH) : cb(series, dx, dy, sx, sy, V, H, t, l, h, w, moveToV, lineToV, rectV, arcV, bezierCurveToV);
}
function bandFillClipDirs(self, seriesIdx) {
  let fillDir = 0;
  let clipDirs = 0;
  let bands = ifNull(self.bands, EMPTY_ARR);
  for (let i = 0;i < bands.length; i++) {
    let b = bands[i];
    if (b.series[0] == seriesIdx)
      fillDir = b.dir;
    else if (b.series[1] == seriesIdx) {
      if (b.dir == 1)
        clipDirs |= 1;
      else
        clipDirs |= 2;
    }
  }
  return [
    fillDir,
    clipDirs == 1 ? -1 : clipDirs == 2 ? 1 : clipDirs == 3 ? 2 : 0
  ];
}
function seriesFillTo(self, seriesIdx, dataMin, dataMax, bandFillDir) {
  let mode = self.mode;
  let series = self.series[seriesIdx];
  let scaleKey = mode == 2 ? series.facets[1].scale : series.scale;
  let scale = self.scales[scaleKey];
  return bandFillDir == -1 ? scale.min : bandFillDir == 1 ? scale.max : scale.distr == 3 ? scale.dir == 1 ? scale.min : scale.max : 0;
}
function clipBandLine(self, seriesIdx, idx0, idx1, strokePath, clipDir) {
  return orient(self, seriesIdx, (series, dataX, dataY, scaleX, scaleY, valToPosX, valToPosY, xOff, yOff, xDim, yDim) => {
    let pxRound = series.pxRound;
    const dir = scaleX.dir * (scaleX.ori == 0 ? 1 : -1);
    const lineTo = scaleX.ori == 0 ? lineToH : lineToV;
    let frIdx, toIdx;
    if (dir == 1) {
      frIdx = idx0;
      toIdx = idx1;
    } else {
      frIdx = idx1;
      toIdx = idx0;
    }
    let x0 = pxRound(valToPosX(dataX[frIdx], scaleX, xDim, xOff));
    let y0 = pxRound(valToPosY(dataY[frIdx], scaleY, yDim, yOff));
    let x1 = pxRound(valToPosX(dataX[toIdx], scaleX, xDim, xOff));
    let yLimit = pxRound(valToPosY(clipDir == 1 ? scaleY.max : scaleY.min, scaleY, yDim, yOff));
    let clip = new Path2D(strokePath);
    lineTo(clip, x1, yLimit);
    lineTo(clip, x0, yLimit);
    lineTo(clip, x0, y0);
    return clip;
  });
}
function clipGaps(gaps2, ori, plotLft, plotTop, plotWid, plotHgt) {
  let clip = null;
  if (gaps2.length > 0) {
    clip = new Path2D;
    const rect = ori == 0 ? rectH : rectV;
    let prevGapEnd = plotLft;
    for (let i = 0;i < gaps2.length; i++) {
      let g = gaps2[i];
      if (g[1] > g[0]) {
        let w2 = g[0] - prevGapEnd;
        w2 > 0 && rect(clip, prevGapEnd, plotTop, w2, plotTop + plotHgt);
        prevGapEnd = g[1];
      }
    }
    let w = plotLft + plotWid - prevGapEnd;
    let maxStrokeWidth = 10;
    w > 0 && rect(clip, prevGapEnd, plotTop - maxStrokeWidth / 2, w, plotTop + plotHgt + maxStrokeWidth);
  }
  return clip;
}
function addGap(gaps2, fromX, toX) {
  let prevGap = gaps2[gaps2.length - 1];
  if (prevGap && prevGap[0] == fromX)
    prevGap[1] = toX;
  else
    gaps2.push([fromX, toX]);
}
function findGaps(xs, ys, idx0, idx1, dir, pixelForX, align) {
  let gaps2 = [];
  let len = xs.length;
  for (let i = dir == 1 ? idx0 : idx1;i >= idx0 && i <= idx1; i += dir) {
    let yVal = ys[i];
    if (yVal === null) {
      let fr = i, to = i;
      if (dir == 1) {
        while (++i <= idx1 && ys[i] === null)
          to = i;
      } else {
        while (--i >= idx0 && ys[i] === null)
          to = i;
      }
      let frPx = pixelForX(xs[fr]);
      let toPx = to == fr ? frPx : pixelForX(xs[to]);
      let fri2 = fr - dir;
      let frPx2 = align <= 0 && fri2 >= 0 && fri2 < len ? pixelForX(xs[fri2]) : frPx;
      frPx = frPx2;
      let toi2 = to + dir;
      let toPx2 = align >= 0 && toi2 >= 0 && toi2 < len ? pixelForX(xs[toi2]) : toPx;
      toPx = toPx2;
      if (toPx >= frPx)
        gaps2.push([frPx, toPx]);
    }
  }
  return gaps2;
}
function pxRoundGen(pxAlign) {
  return pxAlign == 0 ? retArg0 : pxAlign == 1 ? round : (v) => incrRound(v, pxAlign);
}
function rect(ori) {
  let moveTo = ori == 0 ? moveToH : moveToV;
  let arcTo = ori == 0 ? (p, x1, y1, x2, y2, r) => {
    p.arcTo(x1, y1, x2, y2, r);
  } : (p, y1, x1, y2, x2, r) => {
    p.arcTo(x1, y1, x2, y2, r);
  };
  let rect2 = ori == 0 ? (p, x, y, w, h) => {
    p.rect(x, y, w, h);
  } : (p, y, x, h, w) => {
    p.rect(x, y, w, h);
  };
  return (p, x, y, w, h, endRad = 0, baseRad = 0) => {
    if (endRad == 0 && baseRad == 0)
      rect2(p, x, y, w, h);
    else {
      endRad = min(endRad, w / 2, h / 2);
      baseRad = min(baseRad, w / 2, h / 2);
      moveTo(p, x + endRad, y);
      arcTo(p, x + w, y, x + w, y + h, endRad);
      arcTo(p, x + w, y + h, x, y + h, baseRad);
      arcTo(p, x, y + h, x, y, baseRad);
      arcTo(p, x, y, x + w, y, endRad);
      p.closePath();
    }
  };
}
var moveToH = (p, x, y) => {
  p.moveTo(x, y);
};
var moveToV = (p, y, x) => {
  p.moveTo(x, y);
};
var lineToH = (p, x, y) => {
  p.lineTo(x, y);
};
var lineToV = (p, y, x) => {
  p.lineTo(x, y);
};
var rectH = rect(0);
var rectV = rect(1);
var arcH = (p, x, y, r, startAngle, endAngle) => {
  p.arc(x, y, r, startAngle, endAngle);
};
var arcV = (p, y, x, r, startAngle, endAngle) => {
  p.arc(x, y, r, startAngle, endAngle);
};
var bezierCurveToH = (p, bp1x, bp1y, bp2x, bp2y, p2x, p2y) => {
  p.bezierCurveTo(bp1x, bp1y, bp2x, bp2y, p2x, p2y);
};
var bezierCurveToV = (p, bp1y, bp1x, bp2y, bp2x, p2y, p2x) => {
  p.bezierCurveTo(bp1x, bp1y, bp2x, bp2y, p2x, p2y);
};
function points(opts) {
  return (u, seriesIdx, idx0, idx1, filtIdxs) => {
    return orient(u, seriesIdx, (series, dataX, dataY, scaleX, scaleY, valToPosX, valToPosY, xOff, yOff, xDim, yDim) => {
      let { pxRound, points: points2 } = series;
      let moveTo, arc;
      if (scaleX.ori == 0) {
        moveTo = moveToH;
        arc = arcH;
      } else {
        moveTo = moveToV;
        arc = arcV;
      }
      const width = roundDec(points2.width * pxRatio, 3);
      let rad = (points2.size - points2.width) / 2 * pxRatio;
      let dia = roundDec(rad * 2, 3);
      let fill = new Path2D;
      let clip = new Path2D;
      let { left: lft, top, width: wid, height: hgt } = u.bbox;
      rectH(clip, lft - dia, top - dia, wid + dia * 2, hgt + dia * 2);
      const drawPoint = (pi) => {
        if (dataY[pi] != null) {
          let x = pxRound(valToPosX(dataX[pi], scaleX, xDim, xOff));
          let y = pxRound(valToPosY(dataY[pi], scaleY, yDim, yOff));
          moveTo(fill, x + rad, y);
          arc(fill, x, y, rad, 0, PI * 2);
        }
      };
      if (filtIdxs)
        filtIdxs.forEach(drawPoint);
      else {
        for (let pi = idx0;pi <= idx1; pi++)
          drawPoint(pi);
      }
      return {
        stroke: width > 0 ? fill : null,
        fill,
        clip,
        flags: BAND_CLIP_FILL | BAND_CLIP_STROKE
      };
    });
  };
}
function _drawAcc(lineTo) {
  return (stroke, accX, minY, maxY, inY, outY) => {
    if (minY != maxY) {
      if (inY != minY && outY != minY)
        lineTo(stroke, accX, minY);
      if (inY != maxY && outY != maxY)
        lineTo(stroke, accX, maxY);
      lineTo(stroke, accX, outY);
    }
  };
}
var drawAccH = _drawAcc(lineToH);
var drawAccV = _drawAcc(lineToV);
function linear(opts) {
  const alignGaps = ifNull(opts?.alignGaps, 0);
  return (u, seriesIdx, idx0, idx1) => {
    return orient(u, seriesIdx, (series, dataX, dataY, scaleX, scaleY, valToPosX, valToPosY, xOff, yOff, xDim, yDim) => {
      [idx0, idx1] = nonNullIdxs(dataY, idx0, idx1);
      let pxRound = series.pxRound;
      let pixelForX = (val) => pxRound(valToPosX(val, scaleX, xDim, xOff));
      let pixelForY = (val) => pxRound(valToPosY(val, scaleY, yDim, yOff));
      let lineTo, drawAcc;
      if (scaleX.ori == 0) {
        lineTo = lineToH;
        drawAcc = drawAccH;
      } else {
        lineTo = lineToV;
        drawAcc = drawAccV;
      }
      const dir = scaleX.dir * (scaleX.ori == 0 ? 1 : -1);
      const _paths = { stroke: new Path2D, fill: null, clip: null, band: null, gaps: null, flags: BAND_CLIP_FILL };
      const stroke = _paths.stroke;
      let hasGap = false;
      const decimate = idx1 - idx0 >= xDim * 4;
      if (decimate) {
        let xForPixel = (pos) => u.posToVal(pos, scaleX.key, true);
        let minY = null, maxY = null, inY, outY, drawnAtX;
        let accX = pixelForX(dataX[dir == 1 ? idx0 : idx1]);
        let idx0px = pixelForX(dataX[idx0]);
        let idx1px = pixelForX(dataX[idx1]);
        let nextAccXVal = xForPixel(dir == 1 ? idx0px + 1 : idx1px - 1);
        for (let i = dir == 1 ? idx0 : idx1;i >= idx0 && i <= idx1; i += dir) {
          let xVal = dataX[i];
          let reuseAccX = dir == 1 ? xVal < nextAccXVal : xVal > nextAccXVal;
          let x = reuseAccX ? accX : pixelForX(xVal);
          let yVal = dataY[i];
          if (x == accX) {
            if (yVal != null) {
              outY = yVal;
              if (minY == null) {
                lineTo(stroke, x, pixelForY(outY));
                inY = minY = maxY = outY;
              } else {
                if (outY < minY)
                  minY = outY;
                else if (outY > maxY)
                  maxY = outY;
              }
            } else {
              if (yVal === null)
                hasGap = true;
            }
          } else {
            if (minY != null)
              drawAcc(stroke, accX, pixelForY(minY), pixelForY(maxY), pixelForY(inY), pixelForY(outY));
            if (yVal != null) {
              outY = yVal;
              lineTo(stroke, x, pixelForY(outY));
              minY = maxY = inY = outY;
            } else {
              minY = maxY = null;
              if (yVal === null)
                hasGap = true;
            }
            accX = x;
            nextAccXVal = xForPixel(accX + dir);
          }
        }
        if (minY != null && minY != maxY && drawnAtX != accX)
          drawAcc(stroke, accX, pixelForY(minY), pixelForY(maxY), pixelForY(inY), pixelForY(outY));
      } else {
        for (let i = dir == 1 ? idx0 : idx1;i >= idx0 && i <= idx1; i += dir) {
          let yVal = dataY[i];
          if (yVal === null)
            hasGap = true;
          else if (yVal != null)
            lineTo(stroke, pixelForX(dataX[i]), pixelForY(yVal));
        }
      }
      let [bandFillDir, bandClipDir] = bandFillClipDirs(u, seriesIdx);
      if (series.fill != null || bandFillDir != 0) {
        let fill = _paths.fill = new Path2D(stroke);
        let fillToVal = series.fillTo(u, seriesIdx, series.min, series.max, bandFillDir);
        let fillToY = pixelForY(fillToVal);
        let frX = pixelForX(dataX[idx0]);
        let toX = pixelForX(dataX[idx1]);
        if (dir == -1)
          [toX, frX] = [frX, toX];
        lineTo(fill, toX, fillToY);
        lineTo(fill, frX, fillToY);
      }
      if (!series.spanGaps) {
        let gaps2 = [];
        hasGap && gaps2.push(...findGaps(dataX, dataY, idx0, idx1, dir, pixelForX, alignGaps));
        _paths.gaps = gaps2 = series.gaps(u, seriesIdx, idx0, idx1, gaps2);
        _paths.clip = clipGaps(gaps2, scaleX.ori, xOff, yOff, xDim, yDim);
      }
      if (bandClipDir != 0) {
        _paths.band = bandClipDir == 2 ? [
          clipBandLine(u, seriesIdx, idx0, idx1, stroke, -1),
          clipBandLine(u, seriesIdx, idx0, idx1, stroke, 1)
        ] : clipBandLine(u, seriesIdx, idx0, idx1, stroke, bandClipDir);
      }
      return _paths;
    });
  };
}
function stepped(opts) {
  const align = ifNull(opts.align, 1);
  const ascDesc = ifNull(opts.ascDesc, false);
  const alignGaps = ifNull(opts.alignGaps, 0);
  const extend = ifNull(opts.extend, false);
  return (u, seriesIdx, idx0, idx1) => {
    return orient(u, seriesIdx, (series, dataX, dataY, scaleX, scaleY, valToPosX, valToPosY, xOff, yOff, xDim, yDim) => {
      [idx0, idx1] = nonNullIdxs(dataY, idx0, idx1);
      let pxRound = series.pxRound;
      let { left, width } = u.bbox;
      let pixelForX = (val) => pxRound(valToPosX(val, scaleX, xDim, xOff));
      let pixelForY = (val) => pxRound(valToPosY(val, scaleY, yDim, yOff));
      let lineTo = scaleX.ori == 0 ? lineToH : lineToV;
      const _paths = { stroke: new Path2D, fill: null, clip: null, band: null, gaps: null, flags: BAND_CLIP_FILL };
      const stroke = _paths.stroke;
      const dir = scaleX.dir * (scaleX.ori == 0 ? 1 : -1);
      let prevYPos = pixelForY(dataY[dir == 1 ? idx0 : idx1]);
      let firstXPos = pixelForX(dataX[dir == 1 ? idx0 : idx1]);
      let prevXPos = firstXPos;
      let firstXPosExt = firstXPos;
      if (extend && align == -1) {
        firstXPosExt = left;
        lineTo(stroke, firstXPosExt, prevYPos);
      }
      lineTo(stroke, firstXPos, prevYPos);
      for (let i = dir == 1 ? idx0 : idx1;i >= idx0 && i <= idx1; i += dir) {
        let yVal1 = dataY[i];
        if (yVal1 == null)
          continue;
        let x1 = pixelForX(dataX[i]);
        let y1 = pixelForY(yVal1);
        if (align == 1)
          lineTo(stroke, x1, prevYPos);
        else
          lineTo(stroke, prevXPos, y1);
        lineTo(stroke, x1, y1);
        prevYPos = y1;
        prevXPos = x1;
      }
      let prevXPosExt = prevXPos;
      if (extend && align == 1) {
        prevXPosExt = left + width;
        lineTo(stroke, prevXPosExt, prevYPos);
      }
      let [bandFillDir, bandClipDir] = bandFillClipDirs(u, seriesIdx);
      if (series.fill != null || bandFillDir != 0) {
        let fill = _paths.fill = new Path2D(stroke);
        let fillTo = series.fillTo(u, seriesIdx, series.min, series.max, bandFillDir);
        let fillToY = pixelForY(fillTo);
        lineTo(fill, prevXPosExt, fillToY);
        lineTo(fill, firstXPosExt, fillToY);
      }
      if (!series.spanGaps) {
        let gaps2 = [];
        gaps2.push(...findGaps(dataX, dataY, idx0, idx1, dir, pixelForX, alignGaps));
        let halfStroke = series.width * pxRatio / 2;
        let startsOffset = ascDesc || align == 1 ? halfStroke : -halfStroke;
        let endsOffset = ascDesc || align == -1 ? -halfStroke : halfStroke;
        gaps2.forEach((g) => {
          g[0] += startsOffset;
          g[1] += endsOffset;
        });
        _paths.gaps = gaps2 = series.gaps(u, seriesIdx, idx0, idx1, gaps2);
        _paths.clip = clipGaps(gaps2, scaleX.ori, xOff, yOff, xDim, yDim);
      }
      if (bandClipDir != 0) {
        _paths.band = bandClipDir == 2 ? [
          clipBandLine(u, seriesIdx, idx0, idx1, stroke, -1),
          clipBandLine(u, seriesIdx, idx0, idx1, stroke, 1)
        ] : clipBandLine(u, seriesIdx, idx0, idx1, stroke, bandClipDir);
      }
      return _paths;
    });
  };
}
function findColWidth(dataX, dataY, valToPosX, scaleX, xDim, xOff, colWid = inf) {
  if (dataX.length > 1) {
    let prevIdx = null;
    for (let i = 0, minDelta = Infinity;i < dataX.length; i++) {
      if (dataY[i] !== undefined) {
        if (prevIdx != null) {
          let delta = abs(dataX[i] - dataX[prevIdx]);
          if (delta < minDelta) {
            minDelta = delta;
            colWid = abs(valToPosX(dataX[i], scaleX, xDim, xOff) - valToPosX(dataX[prevIdx], scaleX, xDim, xOff));
          }
        }
        prevIdx = i;
      }
    }
  }
  return colWid;
}
function bars(opts) {
  opts = opts || EMPTY_OBJ;
  const size = ifNull(opts.size, [0.6, inf, 1]);
  const align = opts.align || 0;
  const _extraGap = opts.gap || 0;
  let ro = opts.radius;
  ro = ro == null ? [0, 0] : typeof ro == "number" ? [ro, 0] : ro;
  const radiusFn = fnOrSelf(ro);
  const gapFactor = 1 - size[0];
  const _maxWidth = ifNull(size[1], inf);
  const _minWidth = ifNull(size[2], 1);
  const disp = ifNull(opts.disp, EMPTY_OBJ);
  const _each = ifNull(opts.each, (_2) => {});
  const { fill: dispFills, stroke: dispStrokes } = disp;
  return (u, seriesIdx, idx0, idx1) => {
    return orient(u, seriesIdx, (series, dataX, dataY, scaleX, scaleY, valToPosX, valToPosY, xOff, yOff, xDim, yDim) => {
      let pxRound = series.pxRound;
      let _align = align;
      let extraGap = _extraGap * pxRatio;
      let maxWidth = _maxWidth * pxRatio;
      let minWidth = _minWidth * pxRatio;
      let valRadius, baseRadius;
      if (scaleX.ori == 0)
        [valRadius, baseRadius] = radiusFn(u, seriesIdx);
      else
        [baseRadius, valRadius] = radiusFn(u, seriesIdx);
      const _dirX = scaleX.dir * (scaleX.ori == 0 ? 1 : -1);
      let rect2 = scaleX.ori == 0 ? rectH : rectV;
      let each = scaleX.ori == 0 ? _each : (u2, seriesIdx2, i, top, lft, hgt, wid) => {
        _each(u2, seriesIdx2, i, lft, top, wid, hgt);
      };
      let band = ifNull(u.bands, EMPTY_ARR).find((b) => b.series[0] == seriesIdx);
      let fillDir = band != null ? band.dir : 0;
      let fillTo = series.fillTo(u, seriesIdx, series.min, series.max, fillDir);
      let fillToY = pxRound(valToPosY(fillTo, scaleY, yDim, yOff));
      let xShift, barWid, fullGap, colWid = xDim;
      let strokeWidth = pxRound(series.width * pxRatio);
      let multiPath = false;
      let fillColors = null;
      let fillPaths = null;
      let strokeColors = null;
      let strokePaths = null;
      if (dispFills != null && (strokeWidth == 0 || dispStrokes != null)) {
        multiPath = true;
        fillColors = dispFills.values(u, seriesIdx, idx0, idx1);
        fillPaths = new Map;
        new Set(fillColors).forEach((color) => {
          if (color != null)
            fillPaths.set(color, new Path2D);
        });
        if (strokeWidth > 0) {
          strokeColors = dispStrokes.values(u, seriesIdx, idx0, idx1);
          strokePaths = new Map;
          new Set(strokeColors).forEach((color) => {
            if (color != null)
              strokePaths.set(color, new Path2D);
          });
        }
      }
      let { x0, size: size2 } = disp;
      if (x0 != null && size2 != null) {
        _align = 1;
        dataX = x0.values(u, seriesIdx, idx0, idx1);
        if (x0.unit == 2)
          dataX = dataX.map((pct) => u.posToVal(xOff + pct * xDim, scaleX.key, true));
        let sizes = size2.values(u, seriesIdx, idx0, idx1);
        if (size2.unit == 2)
          barWid = sizes[0] * xDim;
        else
          barWid = valToPosX(sizes[0], scaleX, xDim, xOff) - valToPosX(0, scaleX, xDim, xOff);
        colWid = findColWidth(dataX, dataY, valToPosX, scaleX, xDim, xOff, colWid);
        let gapWid = colWid - barWid;
        fullGap = gapWid + extraGap;
      } else {
        colWid = findColWidth(dataX, dataY, valToPosX, scaleX, xDim, xOff, colWid);
        let gapWid = colWid * gapFactor;
        fullGap = gapWid + extraGap;
        barWid = colWid - fullGap;
      }
      if (fullGap < 1)
        fullGap = 0;
      if (strokeWidth >= barWid / 2)
        strokeWidth = 0;
      if (fullGap < 5)
        pxRound = retArg0;
      let insetStroke = fullGap > 0;
      let rawBarWid = colWid - fullGap - (insetStroke ? strokeWidth : 0);
      barWid = pxRound(clamp(rawBarWid, minWidth, maxWidth));
      xShift = (_align == 0 ? barWid / 2 : _align == _dirX ? 0 : barWid) - _align * _dirX * ((_align == 0 ? extraGap / 2 : 0) + (insetStroke ? strokeWidth / 2 : 0));
      const _paths = { stroke: null, fill: null, clip: null, band: null, gaps: null, flags: 0 };
      const stroke = multiPath ? null : new Path2D;
      let dataY0 = null;
      if (band != null)
        dataY0 = u.data[band.series[1]];
      else {
        let { y0, y1 } = disp;
        if (y0 != null && y1 != null) {
          dataY = y1.values(u, seriesIdx, idx0, idx1);
          dataY0 = y0.values(u, seriesIdx, idx0, idx1);
        }
      }
      let radVal = valRadius * barWid;
      let radBase = baseRadius * barWid;
      for (let i = _dirX == 1 ? idx0 : idx1;i >= idx0 && i <= idx1; i += _dirX) {
        let yVal = dataY[i];
        if (yVal == null)
          continue;
        if (dataY0 != null) {
          let yVal0 = dataY0[i] ?? 0;
          if (yVal - yVal0 == 0)
            continue;
          fillToY = valToPosY(yVal0, scaleY, yDim, yOff);
        }
        let xVal = scaleX.distr != 2 || disp != null ? dataX[i] : i;
        let xPos = valToPosX(xVal, scaleX, xDim, xOff);
        let yPos = valToPosY(ifNull(yVal, fillTo), scaleY, yDim, yOff);
        let lft = pxRound(xPos - xShift);
        let btm = pxRound(max(yPos, fillToY));
        let top = pxRound(min(yPos, fillToY));
        let barHgt = btm - top;
        if (yVal != null) {
          let rv = yVal < 0 ? radBase : radVal;
          let rb = yVal < 0 ? radVal : radBase;
          if (multiPath) {
            if (strokeWidth > 0 && strokeColors[i] != null)
              rect2(strokePaths.get(strokeColors[i]), lft, top + floor(strokeWidth / 2), barWid, max(0, barHgt - strokeWidth), rv, rb);
            if (fillColors[i] != null)
              rect2(fillPaths.get(fillColors[i]), lft, top + floor(strokeWidth / 2), barWid, max(0, barHgt - strokeWidth), rv, rb);
          } else
            rect2(stroke, lft, top + floor(strokeWidth / 2), barWid, max(0, barHgt - strokeWidth), rv, rb);
          each(u, seriesIdx, i, lft - strokeWidth / 2, top, barWid + strokeWidth, barHgt);
        }
      }
      if (strokeWidth > 0)
        _paths.stroke = multiPath ? strokePaths : stroke;
      else if (!multiPath) {
        _paths._fill = series.width == 0 ? series._fill : series._stroke ?? series._fill;
        _paths.width = 0;
      }
      _paths.fill = multiPath ? fillPaths : stroke;
      return _paths;
    });
  };
}
function splineInterp(interp, opts) {
  const alignGaps = ifNull(opts?.alignGaps, 0);
  return (u, seriesIdx, idx0, idx1) => {
    return orient(u, seriesIdx, (series, dataX, dataY, scaleX, scaleY, valToPosX, valToPosY, xOff, yOff, xDim, yDim) => {
      [idx0, idx1] = nonNullIdxs(dataY, idx0, idx1);
      let pxRound = series.pxRound;
      let pixelForX = (val) => pxRound(valToPosX(val, scaleX, xDim, xOff));
      let pixelForY = (val) => pxRound(valToPosY(val, scaleY, yDim, yOff));
      let moveTo, bezierCurveTo, lineTo;
      if (scaleX.ori == 0) {
        moveTo = moveToH;
        lineTo = lineToH;
        bezierCurveTo = bezierCurveToH;
      } else {
        moveTo = moveToV;
        lineTo = lineToV;
        bezierCurveTo = bezierCurveToV;
      }
      const dir = scaleX.dir * (scaleX.ori == 0 ? 1 : -1);
      let firstXPos = pixelForX(dataX[dir == 1 ? idx0 : idx1]);
      let prevXPos = firstXPos;
      let xCoords = [];
      let yCoords = [];
      for (let i = dir == 1 ? idx0 : idx1;i >= idx0 && i <= idx1; i += dir) {
        let yVal = dataY[i];
        if (yVal != null) {
          let xVal = dataX[i];
          let xPos = pixelForX(xVal);
          xCoords.push(prevXPos = xPos);
          yCoords.push(pixelForY(dataY[i]));
        }
      }
      const _paths = { stroke: interp(xCoords, yCoords, moveTo, lineTo, bezierCurveTo, pxRound), fill: null, clip: null, band: null, gaps: null, flags: BAND_CLIP_FILL };
      const stroke = _paths.stroke;
      let [bandFillDir, bandClipDir] = bandFillClipDirs(u, seriesIdx);
      if (series.fill != null || bandFillDir != 0) {
        let fill = _paths.fill = new Path2D(stroke);
        let fillTo = series.fillTo(u, seriesIdx, series.min, series.max, bandFillDir);
        let fillToY = pixelForY(fillTo);
        lineTo(fill, prevXPos, fillToY);
        lineTo(fill, firstXPos, fillToY);
      }
      if (!series.spanGaps) {
        let gaps2 = [];
        gaps2.push(...findGaps(dataX, dataY, idx0, idx1, dir, pixelForX, alignGaps));
        _paths.gaps = gaps2 = series.gaps(u, seriesIdx, idx0, idx1, gaps2);
        _paths.clip = clipGaps(gaps2, scaleX.ori, xOff, yOff, xDim, yDim);
      }
      if (bandClipDir != 0) {
        _paths.band = bandClipDir == 2 ? [
          clipBandLine(u, seriesIdx, idx0, idx1, stroke, -1),
          clipBandLine(u, seriesIdx, idx0, idx1, stroke, 1)
        ] : clipBandLine(u, seriesIdx, idx0, idx1, stroke, bandClipDir);
      }
      return _paths;
    });
  };
}
function monotoneCubic(opts) {
  return splineInterp(_monotoneCubic, opts);
}
function _monotoneCubic(xs, ys, moveTo, lineTo, bezierCurveTo, pxRound) {
  const n = xs.length;
  if (n < 2)
    return null;
  const path = new Path2D;
  moveTo(path, xs[0], ys[0]);
  if (n == 2)
    lineTo(path, xs[1], ys[1]);
  else {
    let ms = Array(n), ds = Array(n - 1), dys = Array(n - 1), dxs = Array(n - 1);
    for (let i = 0;i < n - 1; i++) {
      dys[i] = ys[i + 1] - ys[i];
      dxs[i] = xs[i + 1] - xs[i];
      ds[i] = dys[i] / dxs[i];
    }
    ms[0] = ds[0];
    for (let i = 1;i < n - 1; i++) {
      if (ds[i] === 0 || ds[i - 1] === 0 || ds[i - 1] > 0 !== ds[i] > 0)
        ms[i] = 0;
      else {
        ms[i] = 3 * (dxs[i - 1] + dxs[i]) / ((2 * dxs[i] + dxs[i - 1]) / ds[i - 1] + (dxs[i] + 2 * dxs[i - 1]) / ds[i]);
        if (!isFinite(ms[i]))
          ms[i] = 0;
      }
    }
    ms[n - 1] = ds[n - 2];
    for (let i = 0;i < n - 1; i++) {
      bezierCurveTo(path, xs[i] + dxs[i] / 3, ys[i] + ms[i] * dxs[i] / 3, xs[i + 1] - dxs[i] / 3, ys[i + 1] - ms[i + 1] * dxs[i] / 3, xs[i + 1], ys[i + 1]);
    }
  }
  return path;
}
var cursorPlots = new Set;
function invalidateRects() {
  for (let u of cursorPlots)
    u.syncRect(true);
}
if (domEnv) {
  on(resize, win, invalidateRects);
  on(scroll, win, invalidateRects, true);
  on(dppxchange, win, () => {
    uPlot.pxRatio = pxRatio;
  });
}
var linearPath = linear();
var pointsPath = points();
function setDefaults(d, xo, yo, initY) {
  let d2 = initY ? [d[0], d[1]].concat(d.slice(2)) : [d[0]].concat(d.slice(1));
  return d2.map((o, i) => setDefault(o, i, xo, yo));
}
function setDefaults2(d, xyo) {
  return d.map((o, i) => i == 0 ? {} : assign({}, xyo, o));
}
function setDefault(o, i, xo, yo) {
  return assign({}, i == 0 ? xo : yo, o);
}
function snapNumX(self, dataMin, dataMax) {
  return dataMin == null ? nullNullTuple : [dataMin, dataMax];
}
var snapTimeX = snapNumX;
function snapNumY(self, dataMin, dataMax) {
  return dataMin == null ? nullNullTuple : rangeNum(dataMin, dataMax, rangePad, true);
}
function snapLogY(self, dataMin, dataMax, scale) {
  return dataMin == null ? nullNullTuple : rangeLog(dataMin, dataMax, self.scales[scale].log, false);
}
var snapLogX = snapLogY;
function snapAsinhY(self, dataMin, dataMax, scale) {
  return dataMin == null ? nullNullTuple : rangeAsinh(dataMin, dataMax, self.scales[scale].log, false);
}
var snapAsinhX = snapAsinhY;
function findIncr(minVal, maxVal, incrs, dim, minSpace) {
  let intDigits = max(numIntDigits(minVal), numIntDigits(maxVal));
  let delta = maxVal - minVal;
  let incrIdx = closestIdx(minSpace / dim * delta, incrs);
  do {
    let foundIncr = incrs[incrIdx];
    let foundSpace = dim * foundIncr / delta;
    if (foundSpace >= minSpace && intDigits + (foundIncr < 5 ? fixedDec.get(foundIncr) : 0) <= 17)
      return [foundIncr, foundSpace];
  } while (++incrIdx < incrs.length);
  return [0, 0];
}
function pxRatioFont(font2) {
  let fontSize, fontSizeCss;
  font2 = font2.replace(/(\d+)px/, (m, p1) => (fontSize = round((fontSizeCss = +p1) * pxRatio)) + "px");
  return [font2, fontSize, fontSizeCss];
}
function syncFontSize(axis) {
  if (axis.show) {
    [axis.font, axis.labelFont].forEach((f) => {
      let size = roundDec(f[2] * pxRatio, 1);
      f[0] = f[0].replace(/[0-9.]+px/, size + "px");
      f[1] = size;
    });
  }
}
function uPlot(opts, data, then) {
  const self = {
    mode: ifNull(opts.mode, 1)
  };
  const mode = self.mode;
  function getHPos(val, scale, dim, off2) {
    let pct = scale.valToPct(val);
    return off2 + dim * (scale.dir == -1 ? 1 - pct : pct);
  }
  function getVPos(val, scale, dim, off2) {
    let pct = scale.valToPct(val);
    return off2 + dim * (scale.dir == -1 ? pct : 1 - pct);
  }
  function getPos(val, scale, dim, off2) {
    return scale.ori == 0 ? getHPos(val, scale, dim, off2) : getVPos(val, scale, dim, off2);
  }
  self.valToPosH = getHPos;
  self.valToPosV = getVPos;
  let ready = false;
  self.status = 0;
  const root = self.root = placeDiv(UPLOT);
  if (opts.id != null)
    root.id = opts.id;
  addClass(root, opts.class);
  if (opts.title) {
    let title = placeDiv(TITLE, root);
    title.textContent = opts.title;
  }
  const can = placeTag("canvas");
  const ctx = self.ctx = can.getContext("2d");
  const wrap = placeDiv(WRAP, root);
  on("click", wrap, (e) => {
    if (e.target === over) {
      let didDrag = mouseLeft1 != mouseLeft0 || mouseTop1 != mouseTop0;
      didDrag && drag.click(self, e);
    }
  }, true);
  const under = self.under = placeDiv(UNDER, wrap);
  wrap.appendChild(can);
  const over = self.over = placeDiv(OVER, wrap);
  opts = copy(opts);
  const pxAlign = +ifNull(opts.pxAlign, 1);
  const pxRound = pxRoundGen(pxAlign);
  (opts.plugins || []).forEach((p) => {
    if (p.opts)
      opts = p.opts(self, opts) || opts;
  });
  const ms = opts.ms || 0.001;
  const series = self.series = mode == 1 ? setDefaults(opts.series || [], xSeriesOpts, ySeriesOpts, false) : setDefaults2(opts.series || [null], xySeriesOpts);
  const axes = self.axes = setDefaults(opts.axes || [], xAxisOpts, yAxisOpts, true);
  const scales = self.scales = {};
  const bands = self.bands = opts.bands || [];
  bands.forEach((b) => {
    b.fill = fnOrSelf(b.fill || null);
    b.dir = ifNull(b.dir, -1);
  });
  const xScaleKey = mode == 2 ? series[1].facets[0].scale : series[0].scale;
  const drawOrderMap = {
    axes: drawAxesGrid,
    series: drawSeries
  };
  const drawOrder = (opts.drawOrder || ["axes", "series"]).map((key2) => drawOrderMap[key2]);
  function initValToPct(sc) {
    const getVal = sc.distr == 3 ? (val) => log10(val > 0 ? val : sc.clamp(self, val, sc.min, sc.max, sc.key)) : sc.distr == 4 ? (val) => asinh(val, sc.asinh) : sc.distr == 100 ? (val) => sc.fwd(val) : (val) => val;
    return (val) => {
      let _val = getVal(val);
      let { _min, _max } = sc;
      let delta = _max - _min;
      return (_val - _min) / delta;
    };
  }
  function initScale(scaleKey) {
    let sc = scales[scaleKey];
    if (sc == null) {
      let scaleOpts = (opts.scales || EMPTY_OBJ)[scaleKey] || EMPTY_OBJ;
      if (scaleOpts.from != null) {
        initScale(scaleOpts.from);
        let sc2 = assign({}, scales[scaleOpts.from], scaleOpts, { key: scaleKey });
        sc2.valToPct = initValToPct(sc2);
        scales[scaleKey] = sc2;
      } else {
        sc = scales[scaleKey] = assign({}, scaleKey == xScaleKey ? xScaleOpts : yScaleOpts, scaleOpts);
        sc.key = scaleKey;
        let isTime = sc.time;
        let rn = sc.range;
        let rangeIsArr = isArr(rn);
        if (scaleKey != xScaleKey || mode == 2 && !isTime) {
          if (rangeIsArr && (rn[0] == null || rn[1] == null)) {
            rn = {
              min: rn[0] == null ? autoRangePart : {
                mode: 1,
                hard: rn[0],
                soft: rn[0]
              },
              max: rn[1] == null ? autoRangePart : {
                mode: 1,
                hard: rn[1],
                soft: rn[1]
              }
            };
            rangeIsArr = false;
          }
          if (!rangeIsArr && isObj(rn)) {
            let cfg = rn;
            rn = (self2, dataMin, dataMax) => dataMin == null ? nullNullTuple : rangeNum(dataMin, dataMax, cfg);
          }
        }
        sc.range = fnOrSelf(rn || (isTime ? snapTimeX : scaleKey == xScaleKey ? sc.distr == 3 ? snapLogX : sc.distr == 4 ? snapAsinhX : snapNumX : sc.distr == 3 ? snapLogY : sc.distr == 4 ? snapAsinhY : snapNumY));
        sc.auto = fnOrSelf(rangeIsArr ? false : sc.auto);
        sc.clamp = fnOrSelf(sc.clamp || clampScale);
        sc._min = sc._max = null;
        sc.valToPct = initValToPct(sc);
      }
    }
  }
  initScale("x");
  initScale("y");
  if (mode == 1) {
    series.forEach((s) => {
      initScale(s.scale);
    });
  }
  axes.forEach((a) => {
    initScale(a.scale);
  });
  for (let k in opts.scales)
    initScale(k);
  const scaleX = scales[xScaleKey];
  const xScaleDistr = scaleX.distr;
  let valToPosX, valToPosY;
  if (scaleX.ori == 0) {
    addClass(root, ORI_HZ);
    valToPosX = getHPos;
    valToPosY = getVPos;
  } else {
    addClass(root, ORI_VT);
    valToPosX = getVPos;
    valToPosY = getHPos;
  }
  const pendScales = {};
  for (let k in scales) {
    let sc = scales[k];
    if (sc.min != null || sc.max != null) {
      pendScales[k] = { min: sc.min, max: sc.max };
      sc.min = sc.max = null;
    }
  }
  const _tzDate = opts.tzDate || ((ts) => new Date(round(ts / ms)));
  const _fmtDate = opts.fmtDate || fmtDate;
  const _timeAxisSplits = ms == 1 ? timeAxisSplitsMs(_tzDate) : timeAxisSplitsS(_tzDate);
  const _timeAxisVals = timeAxisVals(_tzDate, timeAxisStamps(ms == 1 ? _timeAxisStampsMs : _timeAxisStampsS, _fmtDate));
  const _timeSeriesVal = timeSeriesVal(_tzDate, timeSeriesStamp(_timeSeriesStamp, _fmtDate));
  const activeIdxs = [];
  const legend = self.legend = assign({}, legendOpts, opts.legend);
  const cursor = self.cursor = assign({}, cursorOpts, { drag: { y: mode == 2 } }, opts.cursor);
  const showLegend = legend.show;
  const showCursor = cursor.show;
  const markers = legend.markers;
  {
    legend.idxs = activeIdxs;
    markers.width = fnOrSelf(markers.width);
    markers.dash = fnOrSelf(markers.dash);
    markers.stroke = fnOrSelf(markers.stroke);
    markers.fill = fnOrSelf(markers.fill);
  }
  let legendTable;
  let legendHead;
  let legendBody;
  let legendRows = [];
  let legendCells = [];
  let legendCols;
  let multiValLegend = false;
  let NULL_LEGEND_VALUES = {};
  if (legend.live) {
    const getMultiVals = series[1] ? series[1].values : null;
    multiValLegend = getMultiVals != null;
    legendCols = multiValLegend ? getMultiVals(self, 1, 0) : { _: 0 };
    for (let k in legendCols)
      NULL_LEGEND_VALUES[k] = LEGEND_DISP;
  }
  if (showLegend) {
    legendTable = placeTag("table", LEGEND, root);
    legendBody = placeTag("tbody", null, legendTable);
    legend.mount(self, legendTable);
    if (multiValLegend) {
      legendHead = placeTag("thead", null, legendTable, legendBody);
      let head = placeTag("tr", null, legendHead);
      placeTag("th", null, head);
      for (var key in legendCols)
        placeTag("th", LEGEND_LABEL, head).textContent = key;
    } else {
      addClass(legendTable, LEGEND_INLINE);
      legend.live && addClass(legendTable, LEGEND_LIVE);
    }
  }
  const son = { show: true };
  const soff = { show: false };
  function initLegendRow(s, i) {
    if (i == 0 && (multiValLegend || !legend.live || mode == 2))
      return nullNullTuple;
    let cells = [];
    let row = placeTag("tr", LEGEND_SERIES, legendBody, legendBody.childNodes[i]);
    addClass(row, s.class);
    if (!s.show)
      addClass(row, OFF);
    let label = placeTag("th", null, row);
    if (markers.show) {
      let indic = placeDiv(LEGEND_MARKER, label);
      if (i > 0) {
        let width = markers.width(self, i);
        if (width)
          indic.style.border = width + "px " + markers.dash(self, i) + " " + markers.stroke(self, i);
        indic.style.background = markers.fill(self, i);
      }
    }
    let text = placeDiv(LEGEND_LABEL, label);
    if (s.label instanceof HTMLElement)
      text.appendChild(s.label);
    else
      text.textContent = s.label;
    if (i > 0) {
      if (!markers.show)
        text.style.color = s.width > 0 ? markers.stroke(self, i) : markers.fill(self, i);
      onMouse("click", label, (e) => {
        if (cursor._lock)
          return;
        setCursorEvent(e);
        let seriesIdx = series.indexOf(s);
        if ((e.ctrlKey || e.metaKey) != legend.isolate) {
          let isolate = series.some((s2, i2) => i2 > 0 && i2 != seriesIdx && s2.show);
          series.forEach((s2, i2) => {
            i2 > 0 && setSeries(i2, isolate ? i2 == seriesIdx ? son : soff : son, true, syncOpts.setSeries);
          });
        } else
          setSeries(seriesIdx, { show: !s.show }, true, syncOpts.setSeries);
      }, false);
      if (cursorFocus) {
        onMouse(mouseenter, label, (e) => {
          if (cursor._lock)
            return;
          setCursorEvent(e);
          setSeries(series.indexOf(s), FOCUS_TRUE, true, syncOpts.setSeries);
        }, false);
      }
    }
    for (var key2 in legendCols) {
      let v = placeTag("td", LEGEND_VALUE, row);
      v.textContent = "--";
      cells.push(v);
    }
    return [row, cells];
  }
  const mouseListeners = new Map;
  function onMouse(ev, targ, fn, onlyTarg = true) {
    const targListeners = mouseListeners.get(targ) || {};
    const listener = cursor.bind[ev](self, targ, fn, onlyTarg);
    if (listener) {
      on(ev, targ, targListeners[ev] = listener);
      mouseListeners.set(targ, targListeners);
    }
  }
  function offMouse(ev, targ, fn) {
    const targListeners = mouseListeners.get(targ) || {};
    for (let k in targListeners) {
      if (ev == null || k == ev) {
        off(k, targ, targListeners[k]);
        delete targListeners[k];
      }
    }
    if (ev == null)
      mouseListeners.delete(targ);
  }
  let fullWidCss = 0;
  let fullHgtCss = 0;
  let plotWidCss = 0;
  let plotHgtCss = 0;
  let plotLftCss = 0;
  let plotTopCss = 0;
  let _plotLftCss = plotLftCss;
  let _plotTopCss = plotTopCss;
  let _plotWidCss = plotWidCss;
  let _plotHgtCss = plotHgtCss;
  let plotLft = 0;
  let plotTop = 0;
  let plotWid = 0;
  let plotHgt = 0;
  self.bbox = {};
  let shouldSetScales = false;
  let shouldSetSize = false;
  let shouldConvergeSize = false;
  let shouldSetCursor = false;
  let shouldSetSelect = false;
  let shouldSetLegend = false;
  function _setSize(width, height, force) {
    if (force || (width != self.width || height != self.height))
      calcSize(width, height);
    resetYSeries(false);
    shouldConvergeSize = true;
    shouldSetSize = true;
    commit();
  }
  function calcSize(width, height) {
    self.width = fullWidCss = plotWidCss = width;
    self.height = fullHgtCss = plotHgtCss = height;
    plotLftCss = plotTopCss = 0;
    calcPlotRect();
    calcAxesRects();
    let bb = self.bbox;
    plotLft = bb.left = incrRound(plotLftCss * pxRatio, 0.5);
    plotTop = bb.top = incrRound(plotTopCss * pxRatio, 0.5);
    plotWid = bb.width = incrRound(plotWidCss * pxRatio, 0.5);
    plotHgt = bb.height = incrRound(plotHgtCss * pxRatio, 0.5);
  }
  const CYCLE_LIMIT = 3;
  function convergeSize() {
    let converged = false;
    let cycleNum = 0;
    while (!converged) {
      cycleNum++;
      let axesConverged = axesCalc(cycleNum);
      let paddingConverged = paddingCalc(cycleNum);
      converged = cycleNum == CYCLE_LIMIT || axesConverged && paddingConverged;
      if (!converged) {
        calcSize(self.width, self.height);
        shouldSetSize = true;
      }
    }
  }
  function setSize({ width, height }) {
    _setSize(width, height);
  }
  self.setSize = setSize;
  function calcPlotRect() {
    let hasTopAxis = false;
    let hasBtmAxis = false;
    let hasRgtAxis = false;
    let hasLftAxis = false;
    axes.forEach((axis, i) => {
      if (axis.show && axis._show) {
        let { side, _size } = axis;
        let isVt = side % 2;
        let labelSize = axis.label != null ? axis.labelSize : 0;
        let fullSize = _size + labelSize;
        if (fullSize > 0) {
          if (isVt) {
            plotWidCss -= fullSize;
            if (side == 3) {
              plotLftCss += fullSize;
              hasLftAxis = true;
            } else
              hasRgtAxis = true;
          } else {
            plotHgtCss -= fullSize;
            if (side == 0) {
              plotTopCss += fullSize;
              hasTopAxis = true;
            } else
              hasBtmAxis = true;
          }
        }
      }
    });
    sidesWithAxes[0] = hasTopAxis;
    sidesWithAxes[1] = hasRgtAxis;
    sidesWithAxes[2] = hasBtmAxis;
    sidesWithAxes[3] = hasLftAxis;
    plotWidCss -= _padding[1] + _padding[3];
    plotLftCss += _padding[3];
    plotHgtCss -= _padding[2] + _padding[0];
    plotTopCss += _padding[0];
  }
  function calcAxesRects() {
    let off1 = plotLftCss + plotWidCss;
    let off2 = plotTopCss + plotHgtCss;
    let off3 = plotLftCss;
    let off0 = plotTopCss;
    function incrOffset(side, size) {
      switch (side) {
        case 1:
          off1 += size;
          return off1 - size;
        case 2:
          off2 += size;
          return off2 - size;
        case 3:
          off3 -= size;
          return off3 + size;
        case 0:
          off0 -= size;
          return off0 + size;
      }
    }
    axes.forEach((axis, i) => {
      if (axis.show && axis._show) {
        let side = axis.side;
        axis._pos = incrOffset(side, axis._size);
        if (axis.label != null)
          axis._lpos = incrOffset(side, axis.labelSize);
      }
    });
  }
  if (cursor.dataIdx == null) {
    let hov = cursor.hover;
    let skip = hov.skip = new Set(hov.skip ?? []);
    skip.add(undefined);
    let prox = hov.prox = fnOrSelf(hov.prox);
    let bias = hov.bias ??= 0;
    cursor.dataIdx = (self2, seriesIdx, cursorIdx, valAtPosX) => {
      if (seriesIdx == 0)
        return cursorIdx;
      let idx2 = cursorIdx;
      let _prox = prox(self2, seriesIdx, cursorIdx, valAtPosX) ?? inf;
      let withProx = _prox >= 0 && _prox < inf;
      let xDim = scaleX.ori == 0 ? plotWidCss : plotHgtCss;
      let cursorLft = cursor.left;
      let xValues = data[0];
      let yValues = data[seriesIdx];
      if (skip.has(yValues[cursorIdx])) {
        idx2 = null;
        let nonNullLft = null, nonNullRgt = null, j;
        if (bias == 0 || bias == -1) {
          j = cursorIdx;
          while (nonNullLft == null && j-- > 0) {
            if (!skip.has(yValues[j]))
              nonNullLft = j;
          }
        }
        if (bias == 0 || bias == 1) {
          j = cursorIdx;
          while (nonNullRgt == null && j++ < yValues.length) {
            if (!skip.has(yValues[j]))
              nonNullRgt = j;
          }
        }
        if (nonNullLft != null || nonNullRgt != null) {
          if (withProx) {
            let lftPos = nonNullLft == null ? -Infinity : valToPosX(xValues[nonNullLft], scaleX, xDim, 0);
            let rgtPos = nonNullRgt == null ? Infinity : valToPosX(xValues[nonNullRgt], scaleX, xDim, 0);
            let lftDelta = cursorLft - lftPos;
            let rgtDelta = rgtPos - cursorLft;
            if (lftDelta <= rgtDelta) {
              if (lftDelta <= _prox)
                idx2 = nonNullLft;
            } else {
              if (rgtDelta <= _prox)
                idx2 = nonNullRgt;
            }
          } else {
            idx2 = nonNullRgt == null ? nonNullLft : nonNullLft == null ? nonNullRgt : cursorIdx - nonNullLft <= nonNullRgt - cursorIdx ? nonNullLft : nonNullRgt;
          }
        }
      } else if (withProx) {
        let dist = abs(cursorLft - valToPosX(xValues[cursorIdx], scaleX, xDim, 0));
        if (dist > _prox)
          idx2 = null;
      }
      return idx2;
    };
  }
  const setCursorEvent = (e) => {
    cursor.event = e;
  };
  cursor.idxs = activeIdxs;
  cursor._lock = false;
  let points2 = cursor.points;
  points2.show = fnOrSelf(points2.show);
  points2.size = fnOrSelf(points2.size);
  points2.stroke = fnOrSelf(points2.stroke);
  points2.width = fnOrSelf(points2.width);
  points2.fill = fnOrSelf(points2.fill);
  const focus = self.focus = assign({}, opts.focus || { alpha: 0.3 }, cursor.focus);
  const cursorFocus = focus.prox >= 0;
  const cursorOnePt = cursorFocus && points2.one;
  let cursorPts = [];
  let cursorPtsLft = [];
  let cursorPtsTop = [];
  function initCursorPt(s, si) {
    let pt = points2.show(self, si);
    if (pt instanceof HTMLElement) {
      addClass(pt, CURSOR_PT);
      addClass(pt, s.class);
      elTrans(pt, -10, -10, plotWidCss, plotHgtCss);
      over.insertBefore(pt, cursorPts[si]);
      return pt;
    }
  }
  function initSeries(s, i) {
    if (mode == 1 || i > 0) {
      let isTime = mode == 1 && scales[s.scale].time;
      let sv = s.value;
      s.value = isTime ? isStr(sv) ? timeSeriesVal(_tzDate, timeSeriesStamp(sv, _fmtDate)) : sv || _timeSeriesVal : sv || numSeriesVal;
      s.label = s.label || (isTime ? timeSeriesLabel : numSeriesLabel);
    }
    if (cursorOnePt || i > 0) {
      s.width = s.width == null ? 1 : s.width;
      s.paths = s.paths || linearPath || retNull;
      s.fillTo = fnOrSelf(s.fillTo || seriesFillTo);
      s.pxAlign = +ifNull(s.pxAlign, pxAlign);
      s.pxRound = pxRoundGen(s.pxAlign);
      s.stroke = fnOrSelf(s.stroke || null);
      s.fill = fnOrSelf(s.fill || null);
      s._stroke = s._fill = s._paths = s._focus = null;
      let _ptDia = ptDia(max(1, s.width), 1);
      let points3 = s.points = assign({}, {
        size: _ptDia,
        width: max(1, _ptDia * 0.2),
        stroke: s.stroke,
        space: _ptDia * 2,
        paths: pointsPath,
        _stroke: null,
        _fill: null
      }, s.points);
      points3.show = fnOrSelf(points3.show);
      points3.filter = fnOrSelf(points3.filter);
      points3.fill = fnOrSelf(points3.fill);
      points3.stroke = fnOrSelf(points3.stroke);
      points3.paths = fnOrSelf(points3.paths);
      points3.pxAlign = s.pxAlign;
    }
    if (showLegend) {
      let rowCells = initLegendRow(s, i);
      legendRows.splice(i, 0, rowCells[0]);
      legendCells.splice(i, 0, rowCells[1]);
      legend.values.push(null);
    }
    if (showCursor) {
      activeIdxs.splice(i, 0, null);
      let pt = null;
      if (cursorOnePt) {
        if (i == 0)
          pt = initCursorPt(s, i);
      } else if (i > 0)
        pt = initCursorPt(s, i);
      cursorPts.splice(i, 0, pt);
      cursorPtsLft.splice(i, 0, 0);
      cursorPtsTop.splice(i, 0, 0);
    }
    fire("addSeries", i);
  }
  function addSeries(opts2, si) {
    si = si == null ? series.length : si;
    opts2 = mode == 1 ? setDefault(opts2, si, xSeriesOpts, ySeriesOpts) : setDefault(opts2, si, {}, xySeriesOpts);
    series.splice(si, 0, opts2);
    initSeries(series[si], si);
  }
  self.addSeries = addSeries;
  function delSeries(i) {
    series.splice(i, 1);
    if (showLegend) {
      legend.values.splice(i, 1);
      legendCells.splice(i, 1);
      let tr = legendRows.splice(i, 1)[0];
      offMouse(null, tr.firstChild);
      tr.remove();
    }
    if (showCursor) {
      activeIdxs.splice(i, 1);
      cursorPts.splice(i, 1)[0].remove();
      cursorPtsLft.splice(i, 1);
      cursorPtsTop.splice(i, 1);
    }
    fire("delSeries", i);
  }
  self.delSeries = delSeries;
  const sidesWithAxes = [false, false, false, false];
  function initAxis(axis, i) {
    axis._show = axis.show;
    if (axis.show) {
      let isVt = axis.side % 2;
      let sc = scales[axis.scale];
      if (sc == null) {
        axis.scale = isVt ? series[1].scale : xScaleKey;
        sc = scales[axis.scale];
      }
      let isTime = sc.time;
      axis.size = fnOrSelf(axis.size);
      axis.space = fnOrSelf(axis.space);
      axis.rotate = fnOrSelf(axis.rotate);
      if (isArr(axis.incrs)) {
        axis.incrs.forEach((incr) => {
          !fixedDec.has(incr) && fixedDec.set(incr, guessDec(incr));
        });
      }
      axis.incrs = fnOrSelf(axis.incrs || (sc.distr == 2 ? wholeIncrs : isTime ? ms == 1 ? timeIncrsMs : timeIncrsS : numIncrs));
      axis.splits = fnOrSelf(axis.splits || (isTime && sc.distr == 1 ? _timeAxisSplits : sc.distr == 3 ? logAxisSplits : sc.distr == 4 ? asinhAxisSplits : numAxisSplits));
      axis.stroke = fnOrSelf(axis.stroke);
      axis.grid.stroke = fnOrSelf(axis.grid.stroke);
      axis.ticks.stroke = fnOrSelf(axis.ticks.stroke);
      axis.border.stroke = fnOrSelf(axis.border.stroke);
      let av = axis.values;
      axis.values = isArr(av) && !isArr(av[0]) ? fnOrSelf(av) : isTime ? isArr(av) ? timeAxisVals(_tzDate, timeAxisStamps(av, _fmtDate)) : isStr(av) ? timeAxisVal(_tzDate, av) : av || _timeAxisVals : av || numAxisVals;
      axis.filter = fnOrSelf(axis.filter || (sc.distr >= 3 && sc.log == 10 ? log10AxisValsFilt : sc.distr == 3 && sc.log == 2 ? log2AxisValsFilt : retArg1));
      axis.font = pxRatioFont(axis.font);
      axis.labelFont = pxRatioFont(axis.labelFont);
      axis._size = axis.size(self, null, i, 0);
      axis._space = axis._rotate = axis._incrs = axis._found = axis._splits = axis._values = null;
      if (axis._size > 0) {
        sidesWithAxes[i] = true;
        axis._el = placeDiv(AXIS, wrap);
      }
    }
  }
  function autoPadSide(self2, side, sidesWithAxes2, cycleNum) {
    let [hasTopAxis, hasRgtAxis, hasBtmAxis, hasLftAxis] = sidesWithAxes2;
    let ori = side % 2;
    let size = 0;
    if (ori == 0 && (hasLftAxis || hasRgtAxis))
      size = side == 0 && !hasTopAxis || side == 2 && !hasBtmAxis ? round(xAxisOpts.size / 3) : 0;
    if (ori == 1 && (hasTopAxis || hasBtmAxis))
      size = side == 1 && !hasRgtAxis || side == 3 && !hasLftAxis ? round(yAxisOpts.size / 2) : 0;
    return size;
  }
  const padding = self.padding = (opts.padding || [autoPadSide, autoPadSide, autoPadSide, autoPadSide]).map((p) => fnOrSelf(ifNull(p, autoPadSide)));
  const _padding = self._padding = padding.map((p, i) => p(self, i, sidesWithAxes, 0));
  let dataLen;
  let i0 = null;
  let i1 = null;
  const idxs = mode == 1 ? series[0].idxs : null;
  let data0 = null;
  let viaAutoScaleX = false;
  function setData(_data, _resetScales) {
    data = _data == null ? [] : _data;
    self.data = self._data = data;
    if (mode == 2) {
      dataLen = 0;
      for (let i = 1;i < series.length; i++)
        dataLen += data[i][0].length;
    } else {
      if (data.length == 0)
        self.data = self._data = data = [[]];
      data0 = data[0];
      dataLen = data0.length;
      let scaleData = data;
      if (xScaleDistr == 2) {
        scaleData = data.slice();
        let _data0 = scaleData[0] = Array(dataLen);
        for (let i = 0;i < dataLen; i++)
          _data0[i] = i;
      }
      self._data = data = scaleData;
    }
    resetYSeries(true);
    fire("setData");
    if (xScaleDistr == 2) {
      shouldConvergeSize = true;
    }
    if (_resetScales !== false) {
      let xsc = scaleX;
      if (xsc.auto(self, viaAutoScaleX))
        autoScaleX();
      else
        _setScale(xScaleKey, xsc.min, xsc.max);
      shouldSetCursor = shouldSetCursor || cursor.left >= 0;
      shouldSetLegend = true;
      commit();
    }
  }
  self.setData = setData;
  function autoScaleX() {
    viaAutoScaleX = true;
    let _min, _max;
    if (mode == 1) {
      if (dataLen > 0) {
        i0 = idxs[0] = 0;
        i1 = idxs[1] = dataLen - 1;
        _min = data[0][i0];
        _max = data[0][i1];
        if (xScaleDistr == 2) {
          _min = i0;
          _max = i1;
        } else if (_min == _max) {
          if (xScaleDistr == 3)
            [_min, _max] = rangeLog(_min, _min, scaleX.log, false);
          else if (xScaleDistr == 4)
            [_min, _max] = rangeAsinh(_min, _min, scaleX.log, false);
          else if (scaleX.time)
            _max = _min + round(86400 / ms);
          else
            [_min, _max] = rangeNum(_min, _max, rangePad, true);
        }
      } else {
        i0 = idxs[0] = _min = null;
        i1 = idxs[1] = _max = null;
      }
    }
    _setScale(xScaleKey, _min, _max);
  }
  let ctxStroke, ctxFill, ctxWidth, ctxDash, ctxJoin, ctxCap, ctxFont, ctxAlign, ctxBaseline;
  let ctxAlpha;
  function setCtxStyle(stroke, width, dash, cap, fill, join2) {
    stroke ??= transparent;
    dash ??= EMPTY_ARR;
    cap ??= "butt";
    fill ??= transparent;
    join2 ??= "round";
    if (stroke != ctxStroke)
      ctx.strokeStyle = ctxStroke = stroke;
    if (fill != ctxFill)
      ctx.fillStyle = ctxFill = fill;
    if (width != ctxWidth)
      ctx.lineWidth = ctxWidth = width;
    if (join2 != ctxJoin)
      ctx.lineJoin = ctxJoin = join2;
    if (cap != ctxCap)
      ctx.lineCap = ctxCap = cap;
    if (dash != ctxDash)
      ctx.setLineDash(ctxDash = dash);
  }
  function setFontStyle(font2, fill, align, baseline) {
    if (fill != ctxFill)
      ctx.fillStyle = ctxFill = fill;
    if (font2 != ctxFont)
      ctx.font = ctxFont = font2;
    if (align != ctxAlign)
      ctx.textAlign = ctxAlign = align;
    if (baseline != ctxBaseline)
      ctx.textBaseline = ctxBaseline = baseline;
  }
  function accScale(wsc, psc, facet2, data2, sorted = 0) {
    if (data2.length > 0 && wsc.auto(self, viaAutoScaleX) && (psc == null || psc.min == null)) {
      let _i0 = ifNull(i0, 0);
      let _i1 = ifNull(i1, data2.length - 1);
      let minMax = facet2.min == null ? getMinMax(data2, _i0, _i1, sorted, wsc.distr == 3) : [facet2.min, facet2.max];
      wsc.min = min(wsc.min, facet2.min = minMax[0]);
      wsc.max = max(wsc.max, facet2.max = minMax[1]);
    }
  }
  const AUTOSCALE = { min: null, max: null };
  function setScales() {
    for (let k in scales) {
      let sc = scales[k];
      if (pendScales[k] == null && (sc.min == null || pendScales[xScaleKey] != null && sc.auto(self, viaAutoScaleX))) {
        pendScales[k] = AUTOSCALE;
      }
    }
    for (let k in scales) {
      let sc = scales[k];
      if (pendScales[k] == null && sc.from != null && pendScales[sc.from] != null)
        pendScales[k] = AUTOSCALE;
    }
    if (pendScales[xScaleKey] != null)
      resetYSeries(true);
    let wipScales = {};
    for (let k in pendScales) {
      let psc = pendScales[k];
      if (psc != null) {
        let wsc = wipScales[k] = copy(scales[k], fastIsObj);
        if (psc.min != null)
          assign(wsc, psc);
        else if (k != xScaleKey || mode == 2) {
          if (dataLen == 0 && wsc.from == null) {
            let minMax = wsc.range(self, null, null, k);
            wsc.min = minMax[0];
            wsc.max = minMax[1];
          } else {
            wsc.min = inf;
            wsc.max = -inf;
          }
        }
      }
    }
    if (dataLen > 0) {
      series.forEach((s, i) => {
        if (mode == 1) {
          let k = s.scale;
          let psc = pendScales[k];
          if (psc == null)
            return;
          let wsc = wipScales[k];
          if (i == 0) {
            let minMax = wsc.range(self, wsc.min, wsc.max, k);
            wsc.min = minMax[0];
            wsc.max = minMax[1];
            i0 = closestIdx(wsc.min, data[0]);
            i1 = closestIdx(wsc.max, data[0]);
            if (i1 - i0 > 1) {
              if (data[0][i0] < wsc.min)
                i0++;
              if (data[0][i1] > wsc.max)
                i1--;
            }
            s.min = data0[i0];
            s.max = data0[i1];
          } else if (s.show && s.auto)
            accScale(wsc, psc, s, data[i], s.sorted);
          s.idxs[0] = i0;
          s.idxs[1] = i1;
        } else {
          if (i > 0) {
            if (s.show && s.auto) {
              let [xFacet, yFacet] = s.facets;
              let xScaleKey2 = xFacet.scale;
              let yScaleKey = yFacet.scale;
              let [xData, yData] = data[i];
              let wscx = wipScales[xScaleKey2];
              let wscy = wipScales[yScaleKey];
              wscx != null && accScale(wscx, pendScales[xScaleKey2], xFacet, xData, xFacet.sorted);
              wscy != null && accScale(wscy, pendScales[yScaleKey], yFacet, yData, yFacet.sorted);
              s.min = yFacet.min;
              s.max = yFacet.max;
            }
          }
        }
      });
      for (let k in wipScales) {
        let wsc = wipScales[k];
        let psc = pendScales[k];
        if (wsc.from == null && (psc == null || psc.min == null)) {
          let minMax = wsc.range(self, wsc.min == inf ? null : wsc.min, wsc.max == -inf ? null : wsc.max, k);
          wsc.min = minMax[0];
          wsc.max = minMax[1];
        }
      }
    }
    for (let k in wipScales) {
      let wsc = wipScales[k];
      if (wsc.from != null) {
        let base = wipScales[wsc.from];
        if (base.min == null)
          wsc.min = wsc.max = null;
        else {
          let minMax = wsc.range(self, base.min, base.max, k);
          wsc.min = minMax[0];
          wsc.max = minMax[1];
        }
      }
    }
    let changed = {};
    let anyChanged = false;
    for (let k in wipScales) {
      let wsc = wipScales[k];
      let sc = scales[k];
      if (sc.min != wsc.min || sc.max != wsc.max) {
        sc.min = wsc.min;
        sc.max = wsc.max;
        let distr = sc.distr;
        sc._min = distr == 3 ? log10(sc.min) : distr == 4 ? asinh(sc.min, sc.asinh) : distr == 100 ? sc.fwd(sc.min) : sc.min;
        sc._max = distr == 3 ? log10(sc.max) : distr == 4 ? asinh(sc.max, sc.asinh) : distr == 100 ? sc.fwd(sc.max) : sc.max;
        changed[k] = anyChanged = true;
      }
    }
    if (anyChanged) {
      series.forEach((s, i) => {
        if (mode == 2) {
          if (i > 0 && changed.y)
            s._paths = null;
        } else {
          if (changed[s.scale])
            s._paths = null;
        }
      });
      for (let k in changed) {
        shouldConvergeSize = true;
        fire("setScale", k);
      }
      if (showCursor && cursor.left >= 0)
        shouldSetCursor = shouldSetLegend = true;
    }
    for (let k in pendScales)
      pendScales[k] = null;
  }
  function getOuterIdxs(ydata) {
    let _i0 = clamp(i0 - 1, 0, dataLen - 1);
    let _i1 = clamp(i1 + 1, 0, dataLen - 1);
    while (ydata[_i0] == null && _i0 > 0)
      _i0--;
    while (ydata[_i1] == null && _i1 < dataLen - 1)
      _i1++;
    return [_i0, _i1];
  }
  function drawSeries() {
    if (dataLen > 0) {
      let shouldAlpha = series.some((s) => s._focus) && ctxAlpha != focus.alpha;
      if (shouldAlpha)
        ctx.globalAlpha = ctxAlpha = focus.alpha;
      series.forEach((s, i) => {
        if (i > 0 && s.show) {
          cacheStrokeFill(i, false);
          cacheStrokeFill(i, true);
          if (s._paths == null) {
            let _ctxAlpha = ctxAlpha;
            if (ctxAlpha != s.alpha)
              ctx.globalAlpha = ctxAlpha = s.alpha;
            let _idxs = mode == 2 ? [0, data[i][0].length - 1] : getOuterIdxs(data[i]);
            s._paths = s.paths(self, i, _idxs[0], _idxs[1]);
            if (ctxAlpha != _ctxAlpha)
              ctx.globalAlpha = ctxAlpha = _ctxAlpha;
          }
        }
      });
      series.forEach((s, i) => {
        if (i > 0 && s.show) {
          let _ctxAlpha = ctxAlpha;
          if (ctxAlpha != s.alpha)
            ctx.globalAlpha = ctxAlpha = s.alpha;
          s._paths != null && drawPath(i, false);
          {
            let _gaps = s._paths != null ? s._paths.gaps : null;
            let show = s.points.show(self, i, i0, i1, _gaps);
            let idxs2 = s.points.filter(self, i, show, _gaps);
            if (show || idxs2) {
              s.points._paths = s.points.paths(self, i, i0, i1, idxs2);
              drawPath(i, true);
            }
          }
          if (ctxAlpha != _ctxAlpha)
            ctx.globalAlpha = ctxAlpha = _ctxAlpha;
          fire("drawSeries", i);
        }
      });
      if (shouldAlpha)
        ctx.globalAlpha = ctxAlpha = 1;
    }
  }
  function cacheStrokeFill(si, _points) {
    let s = _points ? series[si].points : series[si];
    s._stroke = s.stroke(self, si);
    s._fill = s.fill(self, si);
  }
  function drawPath(si, _points) {
    let s = _points ? series[si].points : series[si];
    let {
      stroke,
      fill,
      clip: gapsClip,
      flags,
      _stroke: strokeStyle = s._stroke,
      _fill: fillStyle = s._fill,
      _width: width = s.width
    } = s._paths;
    width = roundDec(width * pxRatio, 3);
    let boundsClip = null;
    let offset = width % 2 / 2;
    if (_points && fillStyle == null)
      fillStyle = width > 0 ? "#fff" : strokeStyle;
    let _pxAlign = s.pxAlign == 1 && offset > 0;
    _pxAlign && ctx.translate(offset, offset);
    if (!_points) {
      let lft = plotLft - width / 2, top = plotTop - width / 2, wid = plotWid + width, hgt = plotHgt + width;
      boundsClip = new Path2D;
      boundsClip.rect(lft, top, wid, hgt);
    }
    if (_points)
      strokeFill(strokeStyle, width, s.dash, s.cap, fillStyle, stroke, fill, flags, gapsClip);
    else
      fillStroke(si, strokeStyle, width, s.dash, s.cap, fillStyle, stroke, fill, flags, boundsClip, gapsClip);
    _pxAlign && ctx.translate(-offset, -offset);
  }
  function fillStroke(si, strokeStyle, lineWidth, lineDash, lineCap, fillStyle, strokePath, fillPath, flags, boundsClip, gapsClip) {
    let didStrokeFill = false;
    flags != 0 && bands.forEach((b, bi) => {
      if (b.series[0] == si) {
        let lowerEdge = series[b.series[1]];
        let lowerData = data[b.series[1]];
        let bandClip = (lowerEdge._paths || EMPTY_OBJ).band;
        if (isArr(bandClip))
          bandClip = b.dir == 1 ? bandClip[0] : bandClip[1];
        let gapsClip2;
        let _fillStyle = null;
        if (lowerEdge.show && bandClip && hasData(lowerData, i0, i1)) {
          _fillStyle = b.fill(self, bi) || fillStyle;
          gapsClip2 = lowerEdge._paths.clip;
        } else
          bandClip = null;
        strokeFill(strokeStyle, lineWidth, lineDash, lineCap, _fillStyle, strokePath, fillPath, flags, boundsClip, gapsClip, gapsClip2, bandClip);
        didStrokeFill = true;
      }
    });
    if (!didStrokeFill)
      strokeFill(strokeStyle, lineWidth, lineDash, lineCap, fillStyle, strokePath, fillPath, flags, boundsClip, gapsClip);
  }
  const CLIP_FILL_STROKE = BAND_CLIP_FILL | BAND_CLIP_STROKE;
  function strokeFill(strokeStyle, lineWidth, lineDash, lineCap, fillStyle, strokePath, fillPath, flags, boundsClip, gapsClip, gapsClip2, bandClip) {
    setCtxStyle(strokeStyle, lineWidth, lineDash, lineCap, fillStyle);
    if (boundsClip || gapsClip || bandClip) {
      ctx.save();
      boundsClip && ctx.clip(boundsClip);
      gapsClip && ctx.clip(gapsClip);
    }
    if (bandClip) {
      if ((flags & CLIP_FILL_STROKE) == CLIP_FILL_STROKE) {
        ctx.clip(bandClip);
        gapsClip2 && ctx.clip(gapsClip2);
        doFill(fillStyle, fillPath);
        doStroke(strokeStyle, strokePath, lineWidth);
      } else if (flags & BAND_CLIP_STROKE) {
        doFill(fillStyle, fillPath);
        ctx.clip(bandClip);
        doStroke(strokeStyle, strokePath, lineWidth);
      } else if (flags & BAND_CLIP_FILL) {
        ctx.save();
        ctx.clip(bandClip);
        gapsClip2 && ctx.clip(gapsClip2);
        doFill(fillStyle, fillPath);
        ctx.restore();
        doStroke(strokeStyle, strokePath, lineWidth);
      }
    } else {
      doFill(fillStyle, fillPath);
      doStroke(strokeStyle, strokePath, lineWidth);
    }
    if (boundsClip || gapsClip || bandClip)
      ctx.restore();
  }
  function doStroke(strokeStyle, strokePath, lineWidth) {
    if (lineWidth > 0) {
      if (strokePath instanceof Map) {
        strokePath.forEach((strokePath2, strokeStyle2) => {
          ctx.strokeStyle = ctxStroke = strokeStyle2;
          ctx.stroke(strokePath2);
        });
      } else
        strokePath != null && strokeStyle && ctx.stroke(strokePath);
    }
  }
  function doFill(fillStyle, fillPath) {
    if (fillPath instanceof Map) {
      fillPath.forEach((fillPath2, fillStyle2) => {
        ctx.fillStyle = ctxFill = fillStyle2;
        ctx.fill(fillPath2);
      });
    } else
      fillPath != null && fillStyle && ctx.fill(fillPath);
  }
  function getIncrSpace(axisIdx, min2, max2, fullDim) {
    let axis = axes[axisIdx];
    let incrSpace;
    if (fullDim <= 0)
      incrSpace = [0, 0];
    else {
      let minSpace = axis._space = axis.space(self, axisIdx, min2, max2, fullDim);
      let incrs = axis._incrs = axis.incrs(self, axisIdx, min2, max2, fullDim, minSpace);
      incrSpace = findIncr(min2, max2, incrs, fullDim, minSpace);
    }
    return axis._found = incrSpace;
  }
  function drawOrthoLines(offs, filts, ori, side, pos0, len, width, stroke, dash, cap) {
    let offset = width % 2 / 2;
    pxAlign == 1 && ctx.translate(offset, offset);
    setCtxStyle(stroke, width, dash, cap, stroke);
    ctx.beginPath();
    let x0, y0, x1, y1, pos1 = pos0 + (side == 0 || side == 3 ? -len : len);
    if (ori == 0) {
      y0 = pos0;
      y1 = pos1;
    } else {
      x0 = pos0;
      x1 = pos1;
    }
    for (let i = 0;i < offs.length; i++) {
      if (filts[i] != null) {
        if (ori == 0)
          x0 = x1 = offs[i];
        else
          y0 = y1 = offs[i];
        ctx.moveTo(x0, y0);
        ctx.lineTo(x1, y1);
      }
    }
    ctx.stroke();
    pxAlign == 1 && ctx.translate(-offset, -offset);
  }
  function axesCalc(cycleNum) {
    let converged = true;
    axes.forEach((axis, i) => {
      if (!axis.show)
        return;
      let scale = scales[axis.scale];
      if (scale.min == null) {
        if (axis._show) {
          converged = false;
          axis._show = false;
          resetYSeries(false);
        }
        return;
      } else {
        if (!axis._show) {
          converged = false;
          axis._show = true;
          resetYSeries(false);
        }
      }
      let side = axis.side;
      let ori = side % 2;
      let { min: min2, max: max2 } = scale;
      let [_incr, _space] = getIncrSpace(i, min2, max2, ori == 0 ? plotWidCss : plotHgtCss);
      if (_space == 0)
        return;
      let forceMin = scale.distr == 2;
      let _splits = axis._splits = axis.splits(self, i, min2, max2, _incr, _space, forceMin);
      let splits = scale.distr == 2 ? _splits.map((i2) => data0[i2]) : _splits;
      let incr = scale.distr == 2 ? data0[_splits[1]] - data0[_splits[0]] : _incr;
      let values = axis._values = axis.values(self, axis.filter(self, splits, i, _space, incr), i, _space, incr);
      axis._rotate = side == 2 ? axis.rotate(self, values, i, _space) : 0;
      let oldSize = axis._size;
      axis._size = ceil(axis.size(self, values, i, cycleNum));
      if (oldSize != null && axis._size != oldSize)
        converged = false;
    });
    return converged;
  }
  function paddingCalc(cycleNum) {
    let converged = true;
    padding.forEach((p, i) => {
      let _p = p(self, i, sidesWithAxes, cycleNum);
      if (_p != _padding[i])
        converged = false;
      _padding[i] = _p;
    });
    return converged;
  }
  function drawAxesGrid() {
    for (let i = 0;i < axes.length; i++) {
      let axis = axes[i];
      if (!axis.show || !axis._show)
        continue;
      let side = axis.side;
      let ori = side % 2;
      let x, y;
      let fillStyle = axis.stroke(self, i);
      let shiftDir = side == 0 || side == 3 ? -1 : 1;
      let [_incr, _space] = axis._found;
      if (axis.label != null) {
        let shiftAmt2 = axis.labelGap * shiftDir;
        let baseLpos = round((axis._lpos + shiftAmt2) * pxRatio);
        setFontStyle(axis.labelFont[0], fillStyle, "center", side == 2 ? TOP : BOTTOM);
        ctx.save();
        if (ori == 1) {
          x = y = 0;
          ctx.translate(baseLpos, round(plotTop + plotHgt / 2));
          ctx.rotate((side == 3 ? -PI : PI) / 2);
        } else {
          x = round(plotLft + plotWid / 2);
          y = baseLpos;
        }
        let _label = isFn(axis.label) ? axis.label(self, i, _incr, _space) : axis.label;
        ctx.fillText(_label, x, y);
        ctx.restore();
      }
      if (_space == 0)
        continue;
      let scale = scales[axis.scale];
      let plotDim = ori == 0 ? plotWid : plotHgt;
      let plotOff = ori == 0 ? plotLft : plotTop;
      let _splits = axis._splits;
      let splits = scale.distr == 2 ? _splits.map((i2) => data0[i2]) : _splits;
      let incr = scale.distr == 2 ? data0[_splits[1]] - data0[_splits[0]] : _incr;
      let ticks2 = axis.ticks;
      let border2 = axis.border;
      let _tickSize = ticks2.show ? ticks2.size : 0;
      let tickSize = round(_tickSize * pxRatio);
      let axisGap = round((axis.alignTo == 2 ? axis._size - _tickSize - axis.gap : axis.gap) * pxRatio);
      let angle = axis._rotate * -PI / 180;
      let basePos = pxRound(axis._pos * pxRatio);
      let shiftAmt = (tickSize + axisGap) * shiftDir;
      let finalPos = basePos + shiftAmt;
      y = ori == 0 ? finalPos : 0;
      x = ori == 1 ? finalPos : 0;
      let font2 = axis.font[0];
      let textAlign = axis.align == 1 ? LEFT : axis.align == 2 ? RIGHT : angle > 0 ? LEFT : angle < 0 ? RIGHT : ori == 0 ? "center" : side == 3 ? RIGHT : LEFT;
      let textBaseline = angle || ori == 1 ? "middle" : side == 2 ? TOP : BOTTOM;
      setFontStyle(font2, fillStyle, textAlign, textBaseline);
      let lineHeight = axis.font[1] * axis.lineGap;
      let canOffs = _splits.map((val) => pxRound(getPos(val, scale, plotDim, plotOff)));
      let _values = axis._values;
      for (let i2 = 0;i2 < _values.length; i2++) {
        let val = _values[i2];
        if (val != null) {
          if (ori == 0)
            x = canOffs[i2];
          else
            y = canOffs[i2];
          val = "" + val;
          let _parts = val.indexOf(`
`) == -1 ? [val] : val.split(/\n/gm);
          for (let j = 0;j < _parts.length; j++) {
            let text = _parts[j];
            if (angle) {
              ctx.save();
              ctx.translate(x, y + j * lineHeight);
              ctx.rotate(angle);
              ctx.fillText(text, 0, 0);
              ctx.restore();
            } else
              ctx.fillText(text, x, y + j * lineHeight);
          }
        }
      }
      if (ticks2.show) {
        drawOrthoLines(canOffs, ticks2.filter(self, splits, i, _space, incr), ori, side, basePos, tickSize, roundDec(ticks2.width * pxRatio, 3), ticks2.stroke(self, i), ticks2.dash, ticks2.cap);
      }
      let grid2 = axis.grid;
      if (grid2.show) {
        drawOrthoLines(canOffs, grid2.filter(self, splits, i, _space, incr), ori, ori == 0 ? 2 : 1, ori == 0 ? plotTop : plotLft, ori == 0 ? plotHgt : plotWid, roundDec(grid2.width * pxRatio, 3), grid2.stroke(self, i), grid2.dash, grid2.cap);
      }
      if (border2.show) {
        drawOrthoLines([basePos], [1], ori == 0 ? 1 : 0, ori == 0 ? 1 : 2, ori == 1 ? plotTop : plotLft, ori == 1 ? plotHgt : plotWid, roundDec(border2.width * pxRatio, 3), border2.stroke(self, i), border2.dash, border2.cap);
      }
    }
    fire("drawAxes");
  }
  function resetYSeries(minMax) {
    series.forEach((s, i) => {
      if (i > 0) {
        s._paths = null;
        if (minMax) {
          if (mode == 1) {
            s.min = null;
            s.max = null;
          } else {
            s.facets.forEach((f) => {
              f.min = null;
              f.max = null;
            });
          }
        }
      }
    });
  }
  let queuedCommit = false;
  let deferHooks = false;
  let hooksQueue = [];
  function flushHooks() {
    deferHooks = false;
    for (let i = 0;i < hooksQueue.length; i++)
      fire(...hooksQueue[i]);
    hooksQueue.length = 0;
  }
  function commit() {
    if (!queuedCommit) {
      microTask(_commit);
      queuedCommit = true;
    }
  }
  function batch(fn, _deferHooks = false) {
    queuedCommit = true;
    deferHooks = _deferHooks;
    fn(self);
    _commit();
    if (_deferHooks && hooksQueue.length > 0)
      queueMicrotask(flushHooks);
  }
  self.batch = batch;
  function _commit() {
    if (shouldSetScales) {
      setScales();
      shouldSetScales = false;
    }
    if (shouldConvergeSize) {
      convergeSize();
      shouldConvergeSize = false;
    }
    if (shouldSetSize) {
      setStylePx(under, LEFT, plotLftCss);
      setStylePx(under, TOP, plotTopCss);
      setStylePx(under, WIDTH, plotWidCss);
      setStylePx(under, HEIGHT, plotHgtCss);
      setStylePx(over, LEFT, plotLftCss);
      setStylePx(over, TOP, plotTopCss);
      setStylePx(over, WIDTH, plotWidCss);
      setStylePx(over, HEIGHT, plotHgtCss);
      setStylePx(wrap, WIDTH, fullWidCss);
      setStylePx(wrap, HEIGHT, fullHgtCss);
      can.width = round(fullWidCss * pxRatio);
      can.height = round(fullHgtCss * pxRatio);
      axes.forEach(({ _el, _show, _size, _pos, side }) => {
        if (_el != null) {
          if (_show) {
            let posOffset = side === 3 || side === 0 ? _size : 0;
            let isVt = side % 2 == 1;
            setStylePx(_el, isVt ? "left" : "top", _pos - posOffset);
            setStylePx(_el, isVt ? "width" : "height", _size);
            setStylePx(_el, isVt ? "top" : "left", isVt ? plotTopCss : plotLftCss);
            setStylePx(_el, isVt ? "height" : "width", isVt ? plotHgtCss : plotWidCss);
            remClass(_el, OFF);
          } else
            addClass(_el, OFF);
        }
      });
      ctxStroke = ctxFill = ctxWidth = ctxJoin = ctxCap = ctxFont = ctxAlign = ctxBaseline = ctxDash = null;
      ctxAlpha = 1;
      syncRect(true);
      if (plotLftCss != _plotLftCss || plotTopCss != _plotTopCss || plotWidCss != _plotWidCss || plotHgtCss != _plotHgtCss) {
        resetYSeries(false);
        let pctWid = plotWidCss / _plotWidCss;
        let pctHgt = plotHgtCss / _plotHgtCss;
        if (showCursor && !shouldSetCursor && cursor.left >= 0) {
          cursor.left *= pctWid;
          cursor.top *= pctHgt;
          vCursor && elTrans(vCursor, round(cursor.left), 0, plotWidCss, plotHgtCss);
          hCursor && elTrans(hCursor, 0, round(cursor.top), plotWidCss, plotHgtCss);
          for (let i = 0;i < cursorPts.length; i++) {
            let pt = cursorPts[i];
            if (pt != null) {
              cursorPtsLft[i] *= pctWid;
              cursorPtsTop[i] *= pctHgt;
              elTrans(pt, ceil(cursorPtsLft[i]), ceil(cursorPtsTop[i]), plotWidCss, plotHgtCss);
            }
          }
        }
        if (select.show && !shouldSetSelect && select.left >= 0 && select.width > 0) {
          select.left *= pctWid;
          select.width *= pctWid;
          select.top *= pctHgt;
          select.height *= pctHgt;
          for (let prop in _hideProps)
            setStylePx(selectDiv, prop, select[prop]);
        }
        _plotLftCss = plotLftCss;
        _plotTopCss = plotTopCss;
        _plotWidCss = plotWidCss;
        _plotHgtCss = plotHgtCss;
      }
      fire("setSize");
      shouldSetSize = false;
    }
    if (fullWidCss > 0 && fullHgtCss > 0) {
      ctx.clearRect(0, 0, can.width, can.height);
      fire("drawClear");
      drawOrder.forEach((fn) => fn());
      fire("draw");
    }
    if (select.show && shouldSetSelect) {
      setSelect(select);
      shouldSetSelect = false;
    }
    if (showCursor && shouldSetCursor) {
      updateCursor(null, true, false);
      shouldSetCursor = false;
    }
    if (legend.show && legend.live && shouldSetLegend) {
      setLegend();
      shouldSetLegend = false;
    }
    if (!ready) {
      ready = true;
      self.status = 1;
      fire("ready");
    }
    viaAutoScaleX = false;
    queuedCommit = false;
  }
  self.redraw = (rebuildPaths, recalcAxes) => {
    shouldConvergeSize = recalcAxes || false;
    if (rebuildPaths !== false)
      _setScale(xScaleKey, scaleX.min, scaleX.max);
    else
      commit();
  };
  function setScale(key2, opts2) {
    let sc = scales[key2];
    if (sc.from == null) {
      if (dataLen == 0) {
        let minMax = sc.range(self, opts2.min, opts2.max, key2);
        opts2.min = minMax[0];
        opts2.max = minMax[1];
      }
      if (opts2.min > opts2.max) {
        let _min = opts2.min;
        opts2.min = opts2.max;
        opts2.max = _min;
      }
      if (dataLen > 1 && opts2.min != null && opts2.max != null && opts2.max - opts2.min < 0.0000000000000001)
        return;
      if (key2 == xScaleKey) {
        if (sc.distr == 2 && dataLen > 0) {
          opts2.min = closestIdx(opts2.min, data[0]);
          opts2.max = closestIdx(opts2.max, data[0]);
          if (opts2.min == opts2.max)
            opts2.max++;
        }
      }
      pendScales[key2] = opts2;
      shouldSetScales = true;
      commit();
    }
  }
  self.setScale = setScale;
  let xCursor;
  let yCursor;
  let vCursor;
  let hCursor;
  let rawMouseLeft0;
  let rawMouseTop0;
  let mouseLeft0;
  let mouseTop0;
  let rawMouseLeft1;
  let rawMouseTop1;
  let mouseLeft1;
  let mouseTop1;
  let dragging = false;
  const drag = cursor.drag;
  let dragX = drag.x;
  let dragY = drag.y;
  if (showCursor) {
    if (cursor.x)
      xCursor = placeDiv(CURSOR_X, over);
    if (cursor.y)
      yCursor = placeDiv(CURSOR_Y, over);
    if (scaleX.ori == 0) {
      vCursor = xCursor;
      hCursor = yCursor;
    } else {
      vCursor = yCursor;
      hCursor = xCursor;
    }
    mouseLeft1 = cursor.left;
    mouseTop1 = cursor.top;
  }
  const select = self.select = assign({
    show: true,
    over: true,
    left: 0,
    width: 0,
    top: 0,
    height: 0
  }, opts.select);
  const selectDiv = select.show ? placeDiv(SELECT, select.over ? over : under) : null;
  function setSelect(opts2, _fire) {
    if (select.show) {
      for (let prop in opts2) {
        select[prop] = opts2[prop];
        if (prop in _hideProps)
          setStylePx(selectDiv, prop, opts2[prop]);
      }
      _fire !== false && fire("setSelect");
    }
  }
  self.setSelect = setSelect;
  function toggleDOM(i) {
    let s = series[i];
    if (s.show)
      showLegend && remClass(legendRows[i], OFF);
    else {
      showLegend && addClass(legendRows[i], OFF);
      if (showCursor) {
        let pt = cursorOnePt ? cursorPts[0] : cursorPts[i];
        pt != null && elTrans(pt, -10, -10, plotWidCss, plotHgtCss);
      }
    }
  }
  function _setScale(key2, min2, max2) {
    setScale(key2, { min: min2, max: max2 });
  }
  function setSeries(i, opts2, _fire, _pub) {
    if (opts2.focus != null)
      setFocus(i);
    if (opts2.show != null) {
      series.forEach((s, si) => {
        if (si > 0 && (i == si || i == null)) {
          s.show = opts2.show;
          toggleDOM(si);
          if (mode == 2) {
            _setScale(s.facets[0].scale, null, null);
            _setScale(s.facets[1].scale, null, null);
          } else
            _setScale(s.scale, null, null);
          commit();
        }
      });
    }
    _fire !== false && fire("setSeries", i, opts2);
    _pub && pubSync("setSeries", self, i, opts2);
  }
  self.setSeries = setSeries;
  function setBand(bi, opts2) {
    assign(bands[bi], opts2);
  }
  function addBand(opts2, bi) {
    opts2.fill = fnOrSelf(opts2.fill || null);
    opts2.dir = ifNull(opts2.dir, -1);
    bi = bi == null ? bands.length : bi;
    bands.splice(bi, 0, opts2);
  }
  function delBand(bi) {
    if (bi == null)
      bands.length = 0;
    else
      bands.splice(bi, 1);
  }
  self.addBand = addBand;
  self.setBand = setBand;
  self.delBand = delBand;
  function setAlpha(i, value) {
    series[i].alpha = value;
    if (showCursor && cursorPts[i] != null)
      cursorPts[i].style.opacity = value;
    if (showLegend && legendRows[i])
      legendRows[i].style.opacity = value;
  }
  let closestDist;
  let closestSeries;
  let focusedSeries;
  const FOCUS_TRUE = { focus: true };
  function setFocus(i) {
    if (i != focusedSeries) {
      let allFocused = i == null;
      let _setAlpha = focus.alpha != 1;
      series.forEach((s, i2) => {
        if (mode == 1 || i2 > 0) {
          let isFocused = allFocused || i2 == 0 || i2 == i;
          s._focus = allFocused ? null : isFocused;
          _setAlpha && setAlpha(i2, isFocused ? 1 : focus.alpha);
        }
      });
      focusedSeries = i;
      _setAlpha && commit();
    }
  }
  if (showLegend && cursorFocus) {
    onMouse(mouseleave, legendTable, (e) => {
      if (cursor._lock)
        return;
      setCursorEvent(e);
      if (focusedSeries != null)
        setSeries(null, FOCUS_TRUE, true, syncOpts.setSeries);
    });
  }
  function posToVal(pos, scale, can2) {
    let sc = scales[scale];
    if (can2)
      pos = pos / pxRatio - (sc.ori == 1 ? plotTopCss : plotLftCss);
    let dim = plotWidCss;
    if (sc.ori == 1) {
      dim = plotHgtCss;
      pos = dim - pos;
    }
    if (sc.dir == -1)
      pos = dim - pos;
    let { _min, _max } = sc, pct = pos / dim;
    let sv = _min + (_max - _min) * pct;
    let distr = sc.distr;
    return distr == 3 ? pow(10, sv) : distr == 4 ? sinh(sv, sc.asinh) : distr == 100 ? sc.bwd(sv) : sv;
  }
  function closestIdxFromXpos(pos, can2) {
    let v = posToVal(pos, xScaleKey, can2);
    return closestIdx(v, data[0], i0, i1);
  }
  self.valToIdx = (val) => closestIdx(val, data[0]);
  self.posToIdx = closestIdxFromXpos;
  self.posToVal = posToVal;
  self.valToPos = (val, scale, can2) => scales[scale].ori == 0 ? getHPos(val, scales[scale], can2 ? plotWid : plotWidCss, can2 ? plotLft : 0) : getVPos(val, scales[scale], can2 ? plotHgt : plotHgtCss, can2 ? plotTop : 0);
  self.setCursor = (opts2, _fire, _pub) => {
    mouseLeft1 = opts2.left;
    mouseTop1 = opts2.top;
    updateCursor(null, _fire, _pub);
  };
  function setSelH(off2, dim) {
    setStylePx(selectDiv, LEFT, select.left = off2);
    setStylePx(selectDiv, WIDTH, select.width = dim);
  }
  function setSelV(off2, dim) {
    setStylePx(selectDiv, TOP, select.top = off2);
    setStylePx(selectDiv, HEIGHT, select.height = dim);
  }
  let setSelX = scaleX.ori == 0 ? setSelH : setSelV;
  let setSelY = scaleX.ori == 1 ? setSelH : setSelV;
  function syncLegend() {
    if (showLegend && legend.live) {
      for (let i = mode == 2 ? 1 : 0;i < series.length; i++) {
        if (i == 0 && multiValLegend)
          continue;
        let vals = legend.values[i];
        let j = 0;
        for (let k in vals)
          legendCells[i][j++].firstChild.nodeValue = vals[k];
      }
    }
  }
  function setLegend(opts2, _fire) {
    if (opts2 != null) {
      if (opts2.idxs) {
        opts2.idxs.forEach((didx, sidx) => {
          activeIdxs[sidx] = didx;
        });
      } else if (!isUndef(opts2.idx))
        activeIdxs.fill(opts2.idx);
      legend.idx = activeIdxs[0];
    }
    if (showLegend && legend.live) {
      for (let sidx = 0;sidx < series.length; sidx++) {
        if (sidx > 0 || mode == 1 && !multiValLegend)
          setLegendValues(sidx, activeIdxs[sidx]);
      }
      syncLegend();
    }
    shouldSetLegend = false;
    _fire !== false && fire("setLegend");
  }
  self.setLegend = setLegend;
  function setLegendValues(sidx, idx) {
    let s = series[sidx];
    let src = sidx == 0 && xScaleDistr == 2 ? data0 : data[sidx];
    let val;
    if (multiValLegend)
      val = s.values(self, sidx, idx) ?? NULL_LEGEND_VALUES;
    else {
      val = s.value(self, idx == null ? null : src[idx], sidx, idx);
      val = val == null ? NULL_LEGEND_VALUES : { _: val };
    }
    legend.values[sidx] = val;
  }
  function updateCursor(src, _fire, _pub) {
    rawMouseLeft1 = mouseLeft1;
    rawMouseTop1 = mouseTop1;
    [mouseLeft1, mouseTop1] = cursor.move(self, mouseLeft1, mouseTop1);
    cursor.left = mouseLeft1;
    cursor.top = mouseTop1;
    if (showCursor) {
      vCursor && elTrans(vCursor, round(mouseLeft1), 0, plotWidCss, plotHgtCss);
      hCursor && elTrans(hCursor, 0, round(mouseTop1), plotWidCss, plotHgtCss);
    }
    let idx;
    let noDataInRange = i0 > i1;
    closestDist = inf;
    closestSeries = null;
    let xDim = scaleX.ori == 0 ? plotWidCss : plotHgtCss;
    let yDim = scaleX.ori == 1 ? plotWidCss : plotHgtCss;
    if (mouseLeft1 < 0 || dataLen == 0 || noDataInRange) {
      idx = cursor.idx = null;
      for (let i = 0;i < series.length; i++) {
        let pt = cursorPts[i];
        pt != null && elTrans(pt, -10, -10, plotWidCss, plotHgtCss);
      }
      if (cursorFocus)
        setSeries(null, FOCUS_TRUE, true, src == null && syncOpts.setSeries);
      if (legend.live) {
        activeIdxs.fill(idx);
        shouldSetLegend = true;
      }
    } else {
      let mouseXPos, valAtPosX, xPos;
      if (mode == 1) {
        mouseXPos = scaleX.ori == 0 ? mouseLeft1 : mouseTop1;
        valAtPosX = posToVal(mouseXPos, xScaleKey);
        idx = cursor.idx = closestIdx(valAtPosX, data[0], i0, i1);
        xPos = valToPosX(data[0][idx], scaleX, xDim, 0);
      }
      let _ptLft = -10;
      let _ptTop = -10;
      let _ptWid = 0;
      let _ptHgt = 0;
      let _centered = true;
      let _ptFill = "";
      let _ptStroke = "";
      for (let i = mode == 2 ? 1 : 0;i < series.length; i++) {
        let s = series[i];
        let idx1 = activeIdxs[i];
        let yVal1 = idx1 == null ? null : mode == 1 ? data[i][idx1] : data[i][1][idx1];
        let idx2 = cursor.dataIdx(self, i, idx, valAtPosX);
        let yVal2 = idx2 == null ? null : mode == 1 ? data[i][idx2] : data[i][1][idx2];
        shouldSetLegend = shouldSetLegend || yVal2 != yVal1 || idx2 != idx1;
        activeIdxs[i] = idx2;
        if (i > 0 && s.show) {
          let xPos2 = idx2 == null ? -10 : idx2 == idx ? xPos : valToPosX(mode == 1 ? data[0][idx2] : data[i][0][idx2], scaleX, xDim, 0);
          let yPos = yVal2 == null ? -10 : valToPosY(yVal2, mode == 1 ? scales[s.scale] : scales[s.facets[1].scale], yDim, 0);
          if (cursorFocus && yVal2 != null) {
            let mouseYPos = scaleX.ori == 1 ? mouseLeft1 : mouseTop1;
            let dist = abs(focus.dist(self, i, idx2, yPos, mouseYPos));
            if (dist < closestDist) {
              let bias = focus.bias;
              if (bias != 0) {
                let mouseYVal = posToVal(mouseYPos, s.scale);
                let seriesYValSign = yVal2 >= 0 ? 1 : -1;
                let mouseYValSign = mouseYVal >= 0 ? 1 : -1;
                if (mouseYValSign == seriesYValSign && (mouseYValSign == 1 ? bias == 1 ? yVal2 >= mouseYVal : yVal2 <= mouseYVal : bias == 1 ? yVal2 <= mouseYVal : yVal2 >= mouseYVal)) {
                  closestDist = dist;
                  closestSeries = i;
                }
              } else {
                closestDist = dist;
                closestSeries = i;
              }
            }
          }
          if (shouldSetLegend || cursorOnePt) {
            let hPos, vPos;
            if (scaleX.ori == 0) {
              hPos = xPos2;
              vPos = yPos;
            } else {
              hPos = yPos;
              vPos = xPos2;
            }
            let ptWid, ptHgt, ptLft, ptTop, ptStroke, ptFill, centered = true, getBBox = points2.bbox;
            if (getBBox != null) {
              centered = false;
              let bbox = getBBox(self, i);
              ptLft = bbox.left;
              ptTop = bbox.top;
              ptWid = bbox.width;
              ptHgt = bbox.height;
            } else {
              ptLft = hPos;
              ptTop = vPos;
              ptWid = ptHgt = points2.size(self, i);
            }
            ptFill = points2.fill(self, i);
            ptStroke = points2.stroke(self, i);
            if (cursorOnePt) {
              if (i == closestSeries && closestDist <= focus.prox) {
                _ptLft = ptLft;
                _ptTop = ptTop;
                _ptWid = ptWid;
                _ptHgt = ptHgt;
                _centered = centered;
                _ptFill = ptFill;
                _ptStroke = ptStroke;
              }
            } else {
              let pt = cursorPts[i];
              if (pt != null) {
                cursorPtsLft[i] = ptLft;
                cursorPtsTop[i] = ptTop;
                elSize(pt, ptWid, ptHgt, centered);
                elColor(pt, ptFill, ptStroke);
                elTrans(pt, ceil(ptLft), ceil(ptTop), plotWidCss, plotHgtCss);
              }
            }
          }
        }
      }
      if (cursorOnePt) {
        let p = focus.prox;
        let focusChanged = focusedSeries == null ? closestDist <= p : closestDist > p || closestSeries != focusedSeries;
        if (shouldSetLegend || focusChanged) {
          let pt = cursorPts[0];
          if (pt != null) {
            cursorPtsLft[0] = _ptLft;
            cursorPtsTop[0] = _ptTop;
            elSize(pt, _ptWid, _ptHgt, _centered);
            elColor(pt, _ptFill, _ptStroke);
            elTrans(pt, ceil(_ptLft), ceil(_ptTop), plotWidCss, plotHgtCss);
          }
        }
      }
    }
    if (select.show && dragging) {
      if (src != null) {
        let [xKey, yKey] = syncOpts.scales;
        let [matchXKeys, matchYKeys] = syncOpts.match;
        let [xKeySrc, yKeySrc] = src.cursor.sync.scales;
        let sdrag = src.cursor.drag;
        dragX = sdrag._x;
        dragY = sdrag._y;
        if (dragX || dragY) {
          let { left, top, width, height } = src.select;
          let sori = src.scales[xKeySrc].ori;
          let sPosToVal = src.posToVal;
          let sOff, sDim, sc, a, b;
          let matchingX = xKey != null && matchXKeys(xKey, xKeySrc);
          let matchingY = yKey != null && matchYKeys(yKey, yKeySrc);
          if (matchingX && dragX) {
            if (sori == 0) {
              sOff = left;
              sDim = width;
            } else {
              sOff = top;
              sDim = height;
            }
            sc = scales[xKey];
            a = valToPosX(sPosToVal(sOff, xKeySrc), sc, xDim, 0);
            b = valToPosX(sPosToVal(sOff + sDim, xKeySrc), sc, xDim, 0);
            setSelX(min(a, b), abs(b - a));
          } else
            setSelX(0, xDim);
          if (matchingY && dragY) {
            if (sori == 1) {
              sOff = left;
              sDim = width;
            } else {
              sOff = top;
              sDim = height;
            }
            sc = scales[yKey];
            a = valToPosY(sPosToVal(sOff, yKeySrc), sc, yDim, 0);
            b = valToPosY(sPosToVal(sOff + sDim, yKeySrc), sc, yDim, 0);
            setSelY(min(a, b), abs(b - a));
          } else
            setSelY(0, yDim);
        } else
          hideSelect();
      } else {
        let rawDX = abs(rawMouseLeft1 - rawMouseLeft0);
        let rawDY = abs(rawMouseTop1 - rawMouseTop0);
        if (scaleX.ori == 1) {
          let _rawDX = rawDX;
          rawDX = rawDY;
          rawDY = _rawDX;
        }
        dragX = drag.x && rawDX >= drag.dist;
        dragY = drag.y && rawDY >= drag.dist;
        let uni = drag.uni;
        if (uni != null) {
          if (dragX && dragY) {
            dragX = rawDX >= uni;
            dragY = rawDY >= uni;
            if (!dragX && !dragY) {
              if (rawDY > rawDX)
                dragY = true;
              else
                dragX = true;
            }
          }
        } else if (drag.x && drag.y && (dragX || dragY))
          dragX = dragY = true;
        let p0, p1;
        if (dragX) {
          if (scaleX.ori == 0) {
            p0 = mouseLeft0;
            p1 = mouseLeft1;
          } else {
            p0 = mouseTop0;
            p1 = mouseTop1;
          }
          setSelX(min(p0, p1), abs(p1 - p0));
          if (!dragY)
            setSelY(0, yDim);
        }
        if (dragY) {
          if (scaleX.ori == 1) {
            p0 = mouseLeft0;
            p1 = mouseLeft1;
          } else {
            p0 = mouseTop0;
            p1 = mouseTop1;
          }
          setSelY(min(p0, p1), abs(p1 - p0));
          if (!dragX)
            setSelX(0, xDim);
        }
        if (!dragX && !dragY) {
          setSelX(0, 0);
          setSelY(0, 0);
        }
      }
    }
    drag._x = dragX;
    drag._y = dragY;
    if (src == null) {
      if (_pub) {
        if (syncKey != null) {
          let [xSyncKey, ySyncKey] = syncOpts.scales;
          syncOpts.values[0] = xSyncKey != null ? posToVal(scaleX.ori == 0 ? mouseLeft1 : mouseTop1, xSyncKey) : null;
          syncOpts.values[1] = ySyncKey != null ? posToVal(scaleX.ori == 1 ? mouseLeft1 : mouseTop1, ySyncKey) : null;
        }
        pubSync(mousemove, self, mouseLeft1, mouseTop1, plotWidCss, plotHgtCss, idx);
      }
      if (cursorFocus) {
        let shouldPub = _pub && syncOpts.setSeries;
        let p = focus.prox;
        if (focusedSeries == null) {
          if (closestDist <= p)
            setSeries(closestSeries, FOCUS_TRUE, true, shouldPub);
        } else {
          if (closestDist > p)
            setSeries(null, FOCUS_TRUE, true, shouldPub);
          else if (closestSeries != focusedSeries)
            setSeries(closestSeries, FOCUS_TRUE, true, shouldPub);
        }
      }
    }
    if (shouldSetLegend) {
      legend.idx = idx;
      setLegend();
    }
    _fire !== false && fire("setCursor");
  }
  let rect2 = null;
  Object.defineProperty(self, "rect", {
    get() {
      if (rect2 == null)
        syncRect(false);
      return rect2;
    }
  });
  function syncRect(defer = false) {
    if (defer)
      rect2 = null;
    else {
      rect2 = over.getBoundingClientRect();
      fire("syncRect", rect2);
    }
  }
  function mouseMove(e, src, _l, _t, _w, _h, _i) {
    if (cursor._lock)
      return;
    if (dragging && e != null && e.movementX == 0 && e.movementY == 0)
      return;
    cacheMouse(e, src, _l, _t, _w, _h, _i, false, e != null);
    if (e != null)
      updateCursor(null, true, true);
    else
      updateCursor(src, true, false);
  }
  function cacheMouse(e, src, _l, _t, _w, _h, _i, initial, snap) {
    if (rect2 == null)
      syncRect(false);
    setCursorEvent(e);
    if (e != null) {
      _l = e.clientX - rect2.left;
      _t = e.clientY - rect2.top;
    } else {
      if (_l < 0 || _t < 0) {
        mouseLeft1 = -10;
        mouseTop1 = -10;
        return;
      }
      let [xKey, yKey] = syncOpts.scales;
      let syncOptsSrc = src.cursor.sync;
      let [xValSrc, yValSrc] = syncOptsSrc.values;
      let [xKeySrc, yKeySrc] = syncOptsSrc.scales;
      let [matchXKeys, matchYKeys] = syncOpts.match;
      let rotSrc = src.axes[0].side % 2 == 1;
      let xDim = scaleX.ori == 0 ? plotWidCss : plotHgtCss, yDim = scaleX.ori == 1 ? plotWidCss : plotHgtCss, _xDim = rotSrc ? _h : _w, _yDim = rotSrc ? _w : _h, _xPos = rotSrc ? _t : _l, _yPos = rotSrc ? _l : _t;
      if (xKeySrc != null)
        _l = matchXKeys(xKey, xKeySrc) ? getPos(xValSrc, scales[xKey], xDim, 0) : -10;
      else
        _l = xDim * (_xPos / _xDim);
      if (yKeySrc != null)
        _t = matchYKeys(yKey, yKeySrc) ? getPos(yValSrc, scales[yKey], yDim, 0) : -10;
      else
        _t = yDim * (_yPos / _yDim);
      if (scaleX.ori == 1) {
        let __l = _l;
        _l = _t;
        _t = __l;
      }
    }
    if (snap && (src == null || src.cursor.event.type == mousemove)) {
      if (_l <= 1 || _l >= plotWidCss - 1)
        _l = incrRound(_l, plotWidCss);
      if (_t <= 1 || _t >= plotHgtCss - 1)
        _t = incrRound(_t, plotHgtCss);
    }
    if (initial) {
      rawMouseLeft0 = _l;
      rawMouseTop0 = _t;
      [mouseLeft0, mouseTop0] = cursor.move(self, _l, _t);
    } else {
      mouseLeft1 = _l;
      mouseTop1 = _t;
    }
  }
  const _hideProps = {
    width: 0,
    height: 0,
    left: 0,
    top: 0
  };
  function hideSelect() {
    setSelect(_hideProps, false);
  }
  let downSelectLeft;
  let downSelectTop;
  let downSelectWidth;
  let downSelectHeight;
  function mouseDown(e, src, _l, _t, _w, _h, _i) {
    dragging = true;
    dragX = dragY = drag._x = drag._y = false;
    cacheMouse(e, src, _l, _t, _w, _h, _i, true, false);
    if (e != null) {
      onMouse(mouseup, doc, mouseUp, false);
      pubSync(mousedown, self, mouseLeft0, mouseTop0, plotWidCss, plotHgtCss, null);
    }
    let { left, top, width, height } = select;
    downSelectLeft = left;
    downSelectTop = top;
    downSelectWidth = width;
    downSelectHeight = height;
  }
  function mouseUp(e, src, _l, _t, _w, _h, _i) {
    dragging = drag._x = drag._y = false;
    cacheMouse(e, src, _l, _t, _w, _h, _i, false, true);
    let { left, top, width, height } = select;
    let hasSelect = width > 0 || height > 0;
    let chgSelect = downSelectLeft != left || downSelectTop != top || downSelectWidth != width || downSelectHeight != height;
    hasSelect && chgSelect && setSelect(select);
    if (drag.setScale && hasSelect && chgSelect) {
      let xOff = left, xDim = width, yOff = top, yDim = height;
      if (scaleX.ori == 1) {
        xOff = top, xDim = height, yOff = left, yDim = width;
      }
      if (dragX) {
        _setScale(xScaleKey, posToVal(xOff, xScaleKey), posToVal(xOff + xDim, xScaleKey));
      }
      if (dragY) {
        for (let k in scales) {
          let sc = scales[k];
          if (k != xScaleKey && sc.from == null && sc.min != inf) {
            _setScale(k, posToVal(yOff + yDim, k), posToVal(yOff, k));
          }
        }
      }
      hideSelect();
    } else if (cursor.lock) {
      cursor._lock = !cursor._lock;
      updateCursor(src, true, e != null);
    }
    if (e != null) {
      offMouse(mouseup, doc);
      pubSync(mouseup, self, mouseLeft1, mouseTop1, plotWidCss, plotHgtCss, null);
    }
  }
  function mouseLeave(e, src, _l, _t, _w, _h, _i) {
    if (cursor._lock)
      return;
    setCursorEvent(e);
    let _dragging = dragging;
    if (dragging) {
      let snapH = true;
      let snapV = true;
      let snapProx = 10;
      let dragH, dragV;
      if (scaleX.ori == 0) {
        dragH = dragX;
        dragV = dragY;
      } else {
        dragH = dragY;
        dragV = dragX;
      }
      if (dragH && dragV) {
        snapH = mouseLeft1 <= snapProx || mouseLeft1 >= plotWidCss - snapProx;
        snapV = mouseTop1 <= snapProx || mouseTop1 >= plotHgtCss - snapProx;
      }
      if (dragH && snapH)
        mouseLeft1 = mouseLeft1 < mouseLeft0 ? 0 : plotWidCss;
      if (dragV && snapV)
        mouseTop1 = mouseTop1 < mouseTop0 ? 0 : plotHgtCss;
      updateCursor(null, true, true);
      dragging = false;
    }
    mouseLeft1 = -10;
    mouseTop1 = -10;
    activeIdxs.fill(null);
    updateCursor(null, true, true);
    if (_dragging)
      dragging = _dragging;
  }
  function dblClick(e, src, _l, _t, _w, _h, _i) {
    if (cursor._lock)
      return;
    setCursorEvent(e);
    autoScaleX();
    hideSelect();
    if (e != null)
      pubSync(dblclick, self, mouseLeft1, mouseTop1, plotWidCss, plotHgtCss, null);
  }
  function syncPxRatio() {
    axes.forEach(syncFontSize);
    _setSize(self.width, self.height, true);
  }
  on(dppxchange, win, syncPxRatio);
  const events = {};
  events.mousedown = mouseDown;
  events.mousemove = mouseMove;
  events.mouseup = mouseUp;
  events.dblclick = dblClick;
  events["setSeries"] = (e, src, idx, opts2) => {
    let seriesIdxMatcher2 = syncOpts.match[2];
    idx = seriesIdxMatcher2(self, src, idx);
    idx != -1 && setSeries(idx, opts2, true, false);
  };
  if (showCursor) {
    onMouse(mousedown, over, mouseDown);
    onMouse(mousemove, over, mouseMove);
    onMouse(mouseenter, over, (e) => {
      setCursorEvent(e);
      syncRect(false);
    });
    onMouse(mouseleave, over, mouseLeave);
    onMouse(dblclick, over, dblClick);
    cursorPlots.add(self);
    self.syncRect = syncRect;
  }
  const hooks = self.hooks = opts.hooks || {};
  function fire(evName, a1, a2) {
    if (deferHooks)
      hooksQueue.push([evName, a1, a2]);
    else {
      if (evName in hooks) {
        hooks[evName].forEach((fn) => {
          fn.call(null, self, a1, a2);
        });
      }
    }
  }
  (opts.plugins || []).forEach((p) => {
    for (let evName in p.hooks)
      hooks[evName] = (hooks[evName] || []).concat(p.hooks[evName]);
  });
  const seriesIdxMatcher = (self2, src, srcSeriesIdx) => srcSeriesIdx;
  const syncOpts = assign({
    key: null,
    setSeries: false,
    filters: {
      pub: retTrue,
      sub: retTrue
    },
    scales: [xScaleKey, series[1] ? series[1].scale : null],
    match: [retEq, retEq, seriesIdxMatcher],
    values: [null, null]
  }, cursor.sync);
  if (syncOpts.match.length == 2)
    syncOpts.match.push(seriesIdxMatcher);
  cursor.sync = syncOpts;
  const syncKey = syncOpts.key;
  const sync = _sync(syncKey);
  function pubSync(type, src, x, y, w, h, i) {
    if (syncOpts.filters.pub(type, src, x, y, w, h, i))
      sync.pub(type, src, x, y, w, h, i);
  }
  sync.sub(self);
  function pub(type, src, x, y, w, h, i) {
    if (syncOpts.filters.sub(type, src, x, y, w, h, i))
      events[type](null, src, x, y, w, h, i);
  }
  self.pub = pub;
  function destroy() {
    sync.unsub(self);
    cursorPlots.delete(self);
    mouseListeners.clear();
    off(dppxchange, win, syncPxRatio);
    root.remove();
    legendTable?.remove();
    fire("destroy");
  }
  self.destroy = destroy;
  function _init() {
    fire("init", opts, data);
    setData(data || opts.data, false);
    if (pendScales[xScaleKey])
      setScale(xScaleKey, pendScales[xScaleKey]);
    else
      autoScaleX();
    shouldSetSelect = select.show && (select.width > 0 || select.height > 0);
    shouldSetCursor = shouldSetLegend = true;
    _setSize(opts.width, opts.height);
  }
  series.forEach(initSeries);
  axes.forEach(initAxis);
  if (then) {
    if (then instanceof HTMLElement) {
      then.appendChild(root);
      _init();
    } else
      then(self, _init);
  } else
    _init();
  return self;
}
uPlot.assign = assign;
uPlot.fmtNum = fmtNum;
uPlot.rangeNum = rangeNum;
uPlot.rangeLog = rangeLog;
uPlot.rangeAsinh = rangeAsinh;
uPlot.orient = orient;
uPlot.pxRatio = pxRatio;
{
  uPlot.join = join;
}
{
  uPlot.fmtDate = fmtDate;
  uPlot.tzDate = tzDate;
}
uPlot.sync = _sync;
{
  uPlot.addGap = addGap;
  uPlot.clipGaps = clipGaps;
  let paths = uPlot.paths = {
    points
  };
  paths.linear = linear;
  paths.stepped = stepped;
  paths.bars = bars;
  paths.spline = monotoneCubic;
}

// src/frontend/react/shared/chart-config.ts
var DARK_GRID = "#333";
var DARK_TEXT = "#ccc";
var COLORS = {
  activeUsers: "#ff79c6",
  cpu: "#6ea8fe",
  memory: "#63e6be",
  throughput: "#ffd43b"
};
var CHART_HEIGHT = 200;
var CHART_PADDING = 8;
var GRID_WIDTH = 1;
var SERIES_WIDTH = 2;
var AXIS_SIZE = 50;
var AXIS_GAP = 4;
var FONT = "11px JetBrains Mono, monospace";
var MAX_CPU = 100;
var MAX_MEMORY = 0;
var MAX_THROUGHPUT = 100;
var MAX_USERS = 20;
var RANGES = {
  activeUsers: { label: "Active Users", max: MAX_USERS, min: 0, unit: "" },
  cpu: { label: "CPU Usage", max: MAX_CPU, min: 0, unit: "%" },
  memory: { label: "Memory", max: MAX_MEMORY, min: 0, unit: " MB" },
  throughput: {
    label: "Throughput",
    max: MAX_THROUGHPUT,
    min: 0,
    unit: " req/s"
  }
};
var createChartOptions = (metricKey, container) => {
  const range = RANGES[metricKey];
  const color = COLORS[metricKey];
  return {
    axes: [
      {
        font: FONT,
        gap: AXIS_GAP,
        grid: {
          show: true,
          stroke: DARK_GRID,
          width: GRID_WIDTH
        },
        show: true,
        stroke: DARK_TEXT,
        ticks: { show: false }
      },
      {
        font: FONT,
        gap: AXIS_GAP,
        grid: {
          show: true,
          stroke: DARK_GRID,
          width: GRID_WIDTH
        },
        show: true,
        size: AXIS_SIZE,
        stroke: DARK_TEXT,
        ticks: { show: false },
        values: (_self, ticks2) => ticks2.map((val) => `${Math.round(val)}${range.unit}`)
      }
    ],
    height: CHART_HEIGHT,
    padding: [CHART_PADDING, CHART_PADDING, 0, 0],
    scales: {
      x: { time: false },
      y: range.max === 0 ? { auto: true } : { range: [range.min, range.max] }
    },
    series: [
      {},
      {
        label: range.label,
        points: { show: false },
        stroke: color,
        width: SERIES_WIDTH
      }
    ],
    width: container.clientWidth
  };
};

// src/frontend/react/components/MetricChart.tsx
import { jsxDEV as jsxDEV2 } from "/react/vendor/react_jsx-dev-runtime.js";
var _s = $RefreshSig$();
var MetricChart = _s(({ metricKey, snapshots }) => {
  _s();
  const containerRef = useRef(null);
  const chartRef = useRef(null);
  useEffect(() => {
    const container = containerRef.current;
    if (!container) {
      return;
    }
    const opts = createChartOptions(metricKey, container);
    const chart = new uPlot(opts, [[], []], container);
    chartRef.current = chart;
    const handleResize = () => {
      chart.setSize({
        height: opts.height ?? 200,
        width: container.clientWidth
      });
    };
    window.addEventListener("resize", handleResize);
    return () => {
      window.removeEventListener("resize", handleResize);
      chart.destroy();
      chartRef.current = null;
    };
  }, [metricKey]);
  useEffect(() => {
    const chart = chartRef.current;
    if (!chart || snapshots.length === 0) {
      return;
    }
    const xData = snapshots.map((_2, idx) => idx);
    const yData = snapshots.map((snap) => snap[metricKey]);
    chart.setData([xData, yData]);
  }, [snapshots, metricKey]);
  return /* @__PURE__ */ jsxDEV2("div", {
    className: "chart-container",
    ref: containerRef
  }, undefined, false, undefined, this);
}, "3TNPb+nnEAQ=");
$RefreshReg$(MetricChart, "src/frontend/react/components/MetricChart.tsx:MetricChart");

// src/frontend/react/components/MetricReadout.tsx
import { jsxDEV as jsxDEV3 } from "/react/vendor/react_jsx-dev-runtime.js";
var MetricReadout = ({ snapshot }) => /* @__PURE__ */ jsxDEV3("div", {
  className: "readout-grid",
  children: [
    /* @__PURE__ */ jsxDEV3("div", {
      className: "metric-readout",
      children: [
        /* @__PURE__ */ jsxDEV3("span", {
          className: "value",
          style: { color: "#6ea8fe" },
          children: snapshot ? snapshot.cpu.toFixed(1) : "--"
        }, undefined, false, undefined, this),
        /* @__PURE__ */ jsxDEV3("span", {
          className: "unit",
          children: "%"
        }, undefined, false, undefined, this),
        /* @__PURE__ */ jsxDEV3("span", {
          className: "label",
          children: "CPU"
        }, undefined, false, undefined, this)
      ]
    }, undefined, true, undefined, this),
    /* @__PURE__ */ jsxDEV3("div", {
      className: "metric-readout",
      children: [
        /* @__PURE__ */ jsxDEV3("span", {
          className: "value",
          style: { color: "#63e6be" },
          children: snapshot ? snapshot.memory.toLocaleString() : "--"
        }, undefined, false, undefined, this),
        /* @__PURE__ */ jsxDEV3("span", {
          className: "unit",
          children: "MB"
        }, undefined, false, undefined, this),
        /* @__PURE__ */ jsxDEV3("span", {
          className: "label",
          children: "Memory"
        }, undefined, false, undefined, this)
      ]
    }, undefined, true, undefined, this),
    /* @__PURE__ */ jsxDEV3("div", {
      className: "metric-readout",
      children: [
        /* @__PURE__ */ jsxDEV3("span", {
          className: "value",
          style: { color: "#ffd43b" },
          children: snapshot ? snapshot.throughput.toLocaleString() : "--"
        }, undefined, false, undefined, this),
        /* @__PURE__ */ jsxDEV3("span", {
          className: "unit",
          children: "req/s"
        }, undefined, false, undefined, this),
        /* @__PURE__ */ jsxDEV3("span", {
          className: "label",
          children: "Throughput"
        }, undefined, false, undefined, this)
      ]
    }, undefined, true, undefined, this),
    /* @__PURE__ */ jsxDEV3("div", {
      className: "metric-readout",
      children: [
        /* @__PURE__ */ jsxDEV3("span", {
          className: "value",
          style: { color: "#ff79c6" },
          children: snapshot ? snapshot.activeUsers : "--"
        }, undefined, false, undefined, this),
        /* @__PURE__ */ jsxDEV3("span", {
          className: "unit"
        }, undefined, false, undefined, this),
        /* @__PURE__ */ jsxDEV3("span", {
          className: "label",
          children: "Users"
        }, undefined, false, undefined, this)
      ]
    }, undefined, true, undefined, this)
  ]
}, undefined, true, undefined, this);
$RefreshReg$(MetricReadout, "src/frontend/react/components/MetricReadout.tsx:MetricReadout");

// src/frontend/react/components/PerformancePanel.tsx
import { jsxDEV as jsxDEV4 } from "/react/vendor/react_jsx-dev-runtime.js";
var PerformancePanel = ({ metrics }) => /* @__PURE__ */ jsxDEV4("div", {
  className: "perf-panel",
  children: [
    /* @__PURE__ */ jsxDEV4("div", {
      className: "perf-item",
      children: [
        /* @__PURE__ */ jsxDEV4("div", {
          className: "perf-label",
          children: "FPS"
        }, undefined, false, undefined, this),
        /* @__PURE__ */ jsxDEV4("div", {
          className: "perf-value",
          children: metrics.fps
        }, undefined, false, undefined, this)
      ]
    }, undefined, true, undefined, this),
    /* @__PURE__ */ jsxDEV4("div", {
      className: "perf-item",
      children: [
        /* @__PURE__ */ jsxDEV4("div", {
          className: "perf-label",
          children: "Render"
        }, undefined, false, undefined, this),
        /* @__PURE__ */ jsxDEV4("div", {
          className: "perf-value",
          children: [
            metrics.renderDuration.toFixed(2),
            " ms"
          ]
        }, undefined, true, undefined, this)
      ]
    }, undefined, true, undefined, this),
    /* @__PURE__ */ jsxDEV4("div", {
      className: "perf-item",
      children: [
        /* @__PURE__ */ jsxDEV4("div", {
          className: "perf-label",
          children: "Memory"
        }, undefined, false, undefined, this),
        /* @__PURE__ */ jsxDEV4("div", {
          className: "perf-value",
          children: [
            metrics.memoryUsage.toFixed(1),
            " MB"
          ]
        }, undefined, true, undefined, this)
      ]
    }, undefined, true, undefined, this),
    /* @__PURE__ */ jsxDEV4("div", {
      className: "perf-item",
      children: [
        /* @__PURE__ */ jsxDEV4("div", {
          className: "perf-label",
          children: "Latency"
        }, undefined, false, undefined, this),
        /* @__PURE__ */ jsxDEV4("div", {
          className: "perf-value",
          children: [
            metrics.updateLatency,
            " ms"
          ]
        }, undefined, true, undefined, this)
      ]
    }, undefined, true, undefined, this),
    /* @__PURE__ */ jsxDEV4("div", {
      className: "perf-item",
      children: [
        /* @__PURE__ */ jsxDEV4("div", {
          className: "perf-label",
          children: "Bundle"
        }, undefined, false, undefined, this),
        /* @__PURE__ */ jsxDEV4("div", {
          className: "perf-value",
          children: metrics.bundleSize > 0 ? `${metrics.bundleSize.toFixed(1)} KB` : "--"
        }, undefined, false, undefined, this)
      ]
    }, undefined, true, undefined, this)
  ]
}, undefined, true, undefined, this);
$RefreshReg$(PerformancePanel, "src/frontend/react/components/PerformancePanel.tsx:PerformancePanel");

// src/frontend/react/components/StressControls.tsx
import { useCallback, useState } from "/react/vendor/react.js";
import { jsxDEV as jsxDEV5 } from "/react/vendor/react_jsx-dev-runtime.js";
var DEFAULT_RATE = 2;
var MIN_RATE = 1;
var MAX_RATE = 30;
var _s2 = $RefreshSig$();
var StressControls = _s2(({ client }) => {
  _s2();
  const [rate, setRate] = useState(DEFAULT_RATE);
  const [paused, setPaused] = useState(false);
  const [cpuLoad, setCpuLoad] = useState(false);
  const handleRateChange = useCallback((evt) => {
    const newRate = Number(evt.target.value);
    setRate(newRate);
    client.current?.setRate(newRate);
  }, [client]);
  const handlePauseResume = useCallback(() => {
    if (paused) {
      client.current?.resume();
    } else {
      client.current?.pause();
    }
    setPaused(!paused);
  }, [paused, client]);
  const handleReset = useCallback(() => {
    client.current?.reset();
  }, [client]);
  const handleCpuToggle = useCallback(() => {
    client.current?.toggleCpuLoad();
    setCpuLoad(!cpuLoad);
  }, [cpuLoad, client]);
  return /* @__PURE__ */ jsxDEV5("div", {
    className: "stress-controls",
    children: [
      /* @__PURE__ */ jsxDEV5("label", {
        htmlFor: "rate-slider",
        children: "Sample Rate"
      }, undefined, false, undefined, this),
      /* @__PURE__ */ jsxDEV5("input", {
        id: "rate-slider",
        max: MAX_RATE,
        min: MIN_RATE,
        onChange: handleRateChange,
        step: 1,
        type: "range",
        value: rate
      }, undefined, false, undefined, this),
      /* @__PURE__ */ jsxDEV5("span", {
        className: "rate-display",
        children: [
          rate,
          "/sec"
        ]
      }, undefined, true, undefined, this),
      /* @__PURE__ */ jsxDEV5("button", {
        className: paused ? "active" : "",
        onClick: handlePauseResume,
        type: "button",
        children: paused ? "Resume" : "Pause"
      }, undefined, false, undefined, this),
      /* @__PURE__ */ jsxDEV5("button", {
        onClick: handleReset,
        type: "button",
        children: "Reset"
      }, undefined, false, undefined, this),
      /* @__PURE__ */ jsxDEV5("button", {
        className: cpuLoad ? "active" : "",
        onClick: handleCpuToggle,
        type: "button",
        children: "CPU Load"
      }, undefined, false, undefined, this)
    ]
  }, undefined, true, undefined, this);
}, "HuHXoOr0nC4=");
$RefreshReg$(StressControls, "src/frontend/react/components/StressControls.tsx:StressControls");

// src/frontend/react/components/DashboardApp.tsx
import { jsxDEV as jsxDEV6, Fragment } from "/react/vendor/react_jsx-dev-runtime.js";
var MAX_SNAPSHOTS = 200;
var _s3 = $RefreshSig$();
var DashboardApp = _s3(({ wsUrl }) => {
  _s3();
  const [snapshots, setSnapshots] = useState2([]);
  const [perfMetrics, setPerfMetrics] = useState2({
    bundleSize: 0,
    fps: 0,
    memoryUsage: 0,
    renderDuration: 0,
    updateLatency: 0
  });
  const [connectionStatus, setConnectionStatus] = useState2("connecting");
  const clientRef = useRef2(null);
  const monitorRef = useRef2(null);
  const handleMessage = useCallback2((snapshot) => {
    monitorRef.current?.markRenderStart();
    setSnapshots((prev) => {
      const next = [...prev, snapshot];
      return next.length > MAX_SNAPSHOTS ? next.slice(-MAX_SNAPSHOTS) : next;
    });
    monitorRef.current?.markRenderEnd();
    const latency = Date.now() - snapshot.timestamp;
    monitorRef.current?.markLatency(latency);
  }, []);
  useEffect2(() => {
    const protocol = window.location.protocol === "https:" ? "wss:" : "ws:";
    const fullUrl = `${protocol}//${window.location.host}${wsUrl}`;
    const monitor = createPerformanceMonitor(setPerfMetrics);
    monitorRef.current = monitor;
    monitor.start();
    const client = createAnalyticsClient({
      onConnectionChange: setConnectionStatus,
      onMessage: handleMessage,
      url: fullUrl
    });
    clientRef.current = client;
    return () => {
      client.disconnect();
      monitor.stop();
    };
  }, [wsUrl, handleMessage]);
  const latest = snapshots[snapshots.length - 1];
  return /* @__PURE__ */ jsxDEV6(Fragment, {
    children: [
      /* @__PURE__ */ jsxDEV6("header", {
        className: "dashboard-header",
        children: [
          /* @__PURE__ */ jsxDEV6("a", {
            href: "/",
            children: "AbsoluteJS"
          }, undefined, false, undefined, this),
          /* @__PURE__ */ jsxDEV6("nav", {
            children: [
              /* @__PURE__ */ jsxDEV6("a", {
                className: "active",
                href: "/dashboard/react",
                children: "React"
              }, undefined, false, undefined, this),
              /* @__PURE__ */ jsxDEV6("a", {
                href: "/dashboard/vue",
                children: "Vue"
              }, undefined, false, undefined, this),
              /* @__PURE__ */ jsxDEV6("a", {
                href: "/dashboard/svelte",
                children: "Svelte"
              }, undefined, false, undefined, this),
              /* @__PURE__ */ jsxDEV6("a", {
                href: "/dashboard/server",
                children: "HTMX"
              }, undefined, false, undefined, this)
            ]
          }, undefined, true, undefined, this)
        ]
      }, undefined, true, undefined, this),
      /* @__PURE__ */ jsxDEV6("div", {
        className: "dashboard-layout",
        children: [
          /* @__PURE__ */ jsxDEV6("div", {
            className: "dashboard-card dashboard-full-width",
            children: /* @__PURE__ */ jsxDEV6("div", {
              style: {
                alignItems: "center",
                display: "flex",
                justifyContent: "space-between"
              },
              children: [
                /* @__PURE__ */ jsxDEV6(EngineLabel, {}, undefined, false, undefined, this),
                /* @__PURE__ */ jsxDEV6("div", {
                  className: "connection-status",
                  children: [
                    /* @__PURE__ */ jsxDEV6("span", {
                      className: `dot ${connectionStatus}`
                    }, undefined, false, undefined, this),
                    /* @__PURE__ */ jsxDEV6("span", {
                      children: connectionStatus
                    }, undefined, false, undefined, this)
                  ]
                }, undefined, true, undefined, this)
              ]
            }, undefined, true, undefined, this)
          }, undefined, false, undefined, this),
          /* @__PURE__ */ jsxDEV6("div", {
            className: "dashboard-card dashboard-full-width",
            children: [
              /* @__PURE__ */ jsxDEV6("h3", {
                children: "Metrics"
              }, undefined, false, undefined, this),
              /* @__PURE__ */ jsxDEV6(MetricReadout, {
                snapshot: latest ?? null
              }, undefined, false, undefined, this)
            ]
          }, undefined, true, undefined, this),
          /* @__PURE__ */ jsxDEV6("div", {
            className: "dashboard-card",
            children: [
              /* @__PURE__ */ jsxDEV6("h3", {
                children: "CPU Usage"
              }, undefined, false, undefined, this),
              /* @__PURE__ */ jsxDEV6(MetricChart, {
                metricKey: "cpu",
                snapshots
              }, undefined, false, undefined, this)
            ]
          }, undefined, true, undefined, this),
          /* @__PURE__ */ jsxDEV6("div", {
            className: "dashboard-card",
            children: [
              /* @__PURE__ */ jsxDEV6("h3", {
                children: "Memory"
              }, undefined, false, undefined, this),
              /* @__PURE__ */ jsxDEV6(MetricChart, {
                metricKey: "memory",
                snapshots
              }, undefined, false, undefined, this)
            ]
          }, undefined, true, undefined, this),
          /* @__PURE__ */ jsxDEV6("div", {
            className: "dashboard-card",
            children: [
              /* @__PURE__ */ jsxDEV6("h3", {
                children: "Throughput"
              }, undefined, false, undefined, this),
              /* @__PURE__ */ jsxDEV6(MetricChart, {
                metricKey: "throughput",
                snapshots
              }, undefined, false, undefined, this)
            ]
          }, undefined, true, undefined, this),
          /* @__PURE__ */ jsxDEV6("div", {
            className: "dashboard-card",
            children: [
              /* @__PURE__ */ jsxDEV6("h3", {
                children: "Active Users"
              }, undefined, false, undefined, this),
              /* @__PURE__ */ jsxDEV6(MetricChart, {
                metricKey: "activeUsers",
                snapshots
              }, undefined, false, undefined, this)
            ]
          }, undefined, true, undefined, this),
          /* @__PURE__ */ jsxDEV6("div", {
            className: "dashboard-card dashboard-full-width",
            children: [
              /* @__PURE__ */ jsxDEV6("h3", {
                children: "Stress Controls"
              }, undefined, false, undefined, this),
              /* @__PURE__ */ jsxDEV6(StressControls, {
                client: clientRef
              }, undefined, false, undefined, this)
            ]
          }, undefined, true, undefined, this),
          /* @__PURE__ */ jsxDEV6("div", {
            className: "dashboard-card dashboard-full-width",
            children: [
              /* @__PURE__ */ jsxDEV6("h3", {
                children: "Performance"
              }, undefined, false, undefined, this),
              /* @__PURE__ */ jsxDEV6(PerformancePanel, {
                metrics: perfMetrics
              }, undefined, false, undefined, this)
            ]
          }, undefined, true, undefined, this)
        ]
      }, undefined, true, undefined, this)
    ]
  }, undefined, true, undefined, this);
}, "x7pv4g8xec4=");
$RefreshReg$(DashboardApp, "src/frontend/react/components/DashboardApp.tsx:DashboardApp");

// src/frontend/react/components/Head.tsx
import { jsxDEV as jsxDEV7 } from "/react/vendor/react_jsx-dev-runtime.js";
var Head = ({
  title = "AbsoluteJS + React",
  description = "AbsoluteJS React Example",
  icon = "/assets/ico/favicon.ico",
  font: font2 = "Poppins",
  cssPath
}) => /* @__PURE__ */ jsxDEV7("head", {
  children: [
    /* @__PURE__ */ jsxDEV7("meta", {
      charSet: "utf-8"
    }, undefined, false, undefined, this),
    /* @__PURE__ */ jsxDEV7("title", {
      children: title
    }, undefined, false, undefined, this),
    /* @__PURE__ */ jsxDEV7("meta", {
      name: "description",
      content: description
    }, undefined, false, undefined, this),
    /* @__PURE__ */ jsxDEV7("meta", {
      name: "viewport",
      content: "width=device-width, initial-scale=1"
    }, undefined, false, undefined, this),
    /* @__PURE__ */ jsxDEV7("link", {
      rel: "icon",
      href: icon
    }, undefined, false, undefined, this),
    /* @__PURE__ */ jsxDEV7("link", {
      rel: "preconnect",
      href: "https://fonts.googleapis.com"
    }, undefined, false, undefined, this),
    /* @__PURE__ */ jsxDEV7("link", {
      rel: "preconnect",
      href: "https://fonts.gstatic.com",
      crossOrigin: "anonymous"
    }, undefined, false, undefined, this),
    /* @__PURE__ */ jsxDEV7("link", {
      href: `https://fonts.googleapis.com/css2?family=${font2}:wght@100..900&display=swap`,
      rel: "stylesheet"
    }, undefined, false, undefined, this),
    cssPath && /* @__PURE__ */ jsxDEV7("link", {
      rel: "stylesheet",
      href: cssPath,
      type: "text/css"
    }, undefined, false, undefined, this)
  ]
}, undefined, true, undefined, this);
$RefreshReg$(Head, "src/frontend/react/components/Head.tsx:Head");

// src/frontend/react/pages/ReactDashboard.tsx
import { jsxDEV as jsxDEV8 } from "/react/vendor/react_jsx-dev-runtime.js";
var ReactDashboard = ({ cssPath, wsUrl }) => /* @__PURE__ */ jsxDEV8("html", {
  lang: "en",
  children: [
    /* @__PURE__ */ jsxDEV8(Head, {
      cssPath,
      description: "React 19 Real-Time Analytics Dashboard",
      font: "JetBrains Mono",
      title: "Analytics - React"
    }, undefined, false, undefined, this),
    /* @__PURE__ */ jsxDEV8("body", {
      children: [
        /* @__PURE__ */ jsxDEV8("div", {
          id: "root",
          children: /* @__PURE__ */ jsxDEV8(DashboardApp, {
            wsUrl
          }, undefined, false, undefined, this)
        }, undefined, false, undefined, this),
        /* @__PURE__ */ jsxDEV8("script", {
          dangerouslySetInnerHTML: {
            __html: `window.__INITIAL_PROPS__=${JSON.stringify({ wsUrl })}`
          }
        }, undefined, false, undefined, this)
      ]
    }, undefined, true, undefined, this)
  ]
}, undefined, true, undefined, this);
$RefreshReg$(ReactDashboard, "src/frontend/react/pages/ReactDashboard.tsx:ReactDashboard");

// src/frontend/react/indexes/ReactDashboard.tsx
window.__HMR_FRAMEWORK__ = "react";
window.__REACT_COMPONENT_KEY__ = "ReactDashboardIndex";

class ErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
    window.__ERROR_BOUNDARY__ = this;
  }
  static getDerivedStateFromError() {
    return { hasError: true };
  }
  componentDidCatch(error) {
    showErrorOverlay({
      framework: "react",
      kind: "runtime",
      message: error && error.stack ? error.stack : String(error)
    });
  }
  componentDidUpdate(prevProps, prevState) {
    if (prevState.hasError && !this.state.hasError) {
      hideErrorOverlay();
    }
  }
  reset() {
    this.setState({ hasError: false });
  }
  render() {
    if (this.state.hasError)
      return null;
    return this.props.children;
  }
}
var isDev = true;
var componentPath = "../pages/ReactDashboard";
function isHydrationError(error) {
  if (!error)
    return false;
  const errorMessage = error instanceof Error ? error.message : String(error);
  const errorString = String(error);
  const fullMessage = errorMessage + " " + errorString;
  const hydrationKeywords = ["hydration", "Hydration", "mismatch", "Mismatch", "did not match", "server rendered HTML", "server HTML", "client HTML", "Hydration failed"];
  const isHydration = hydrationKeywords.some((keyword) => fullMessage.includes(keyword));
  if (isHydration) {
    const isHeadRelated = fullMessage.includes("<head") || fullMessage.includes("</head>") || fullMessage.includes("head>") || fullMessage.includes("<link") || fullMessage.includes("link>") || fullMessage.includes("stylesheet") || fullMessage.includes("fonts.googleapis") || fullMessage.includes('rel="stylesheet"');
    const hasWhitespacePattern = /\{\s*["']\\n[^"']*["']\s*\}/.test(fullMessage) || /\{\s*["'][\\n\\r\\s]+["']\s*\}/.test(fullMessage) || /-\s*\{\s*["'][\\n\\r\\s]+["']\s*\}/.test(fullMessage);
    const isWhitespaceOnly = /^[\s\n\r]*$/.test(errorString) || /^[\s\n\r]*$/.test(errorMessage);
    const hasNewlinePattern = fullMessage.includes("\\n") || fullMessage.includes("\\r") || fullMessage.includes(`
`) || fullMessage.includes("\r");
    if (isHeadRelated && (hasWhitespacePattern || isWhitespaceOnly || hasNewlinePattern)) {
      return false;
    }
  }
  return isHydration;
}
function logHydrationError(error, componentName) {
  if (!isDev)
    return;
  if (window.__HMR_WS__ && window.__HMR_WS__.readyState === WebSocket.OPEN) {
    try {
      window.__HMR_WS__.send(JSON.stringify({
        type: "hydration-error",
        data: {
          componentName: "ReactDashboard",
          componentPath,
          error: error instanceof Error ? error.message : String(error),
          timestamp: Date.now()
        }
      }));
    } catch (err) {}
  }
}
var hasSwitchedToClientOnly = false;
var hydrationErrorDetected = false;
function handleHydrationFallback(error) {
  if (hasSwitchedToClientOnly)
    return;
  hasSwitchedToClientOnly = true;
  hydrationErrorDetected = true;
  logHydrationError(error, "ReactDashboard");
  try {
    if (window.__REACT_ROOT__ && typeof window.__REACT_ROOT__.unmount === "function") {
      try {
        window.__REACT_ROOT__.unmount();
      } catch (e) {}
    }
    const root = createRoot(container);
    root.render(createElement(ErrorBoundary, null, createElement(ReactDashboard, mergedProps)));
    window.__REACT_ROOT__ = root;
    window.__HMR_CLIENT_ONLY_MODE__ = true;
  } catch (fallbackError) {
    window.location.reload();
  }
}
var preservedState = typeof window !== "undefined" && window.__HMR_PRESERVED_STATE__ ? window.__HMR_PRESERVED_STATE__ : {};
if (typeof window !== "undefined" && typeof sessionStorage !== "undefined") {
  const hmrStateJson = sessionStorage.getItem("__REACT_HMR_STATE__");
  if (hmrStateJson) {
    try {
      const hmrState2 = JSON.parse(hmrStateJson);
      preservedState = { ...preservedState, ...hmrState2 };
      sessionStorage.removeItem("__REACT_HMR_STATE__");
    } catch (e) {}
  }
}
var mergedProps = { ...window.__INITIAL_PROPS__ || {}, ...preservedState };
if (typeof window !== "undefined") {
  window.__HMR_PRESERVED_STATE__ = undefined;
}
var container = typeof document !== "undefined" ? document : null;
if (!container) {
  throw new Error("React root container not found: document is null");
}
if (!window.__REACT_ROOT__) {
  let root;
  try {
    root = hydrateRoot(container, createElement(ErrorBoundary, null, createElement(ReactDashboard, mergedProps)), {
      onRecoverableError: (error) => {
        if (isDev && isHydrationError(error)) {
          handleHydrationFallback(error);
        } else {
          const errorMessage = error instanceof Error ? error.message : String(error);
          const errorString = String(error);
          const fullMessage = errorMessage + " " + errorString;
          const hydrationKeywords = ["hydration", "Hydration", "mismatch", "Mismatch", "did not match", "server rendered HTML", "server HTML", "client HTML", "Hydration failed"];
          const isHydration = hydrationKeywords.some((keyword) => fullMessage.includes(keyword));
          if (isHydration) {
            const isHeadRelated = fullMessage.includes("<head") || fullMessage.includes("</head>") || fullMessage.includes("head>") || fullMessage.includes("<link") || fullMessage.includes("link>") || fullMessage.includes("stylesheet") || fullMessage.includes("fonts.googleapis") || fullMessage.includes('rel="stylesheet"');
            const hasWhitespacePattern = /\{\s*["']\\n[^"']*["']\s*\}/.test(fullMessage) || /\{\s*["'][\\n\\r\\s]+["']\s*\}/.test(fullMessage) || /-\s*\{\s*["'][\\n\\r\\s]+["']\s*\}/.test(fullMessage);
            const isWhitespaceOnly = /^[\s\n\r]*$/.test(errorString) || /^[\s\n\r]*$/.test(errorMessage);
            const hasNewlinePattern = fullMessage.includes("\\n") || fullMessage.includes("\\r") || fullMessage.includes(`
`) || fullMessage.includes("\r");
            if (isHeadRelated && (hasWhitespacePattern || isWhitespaceOnly || hasNewlinePattern)) {
              return;
            }
          }
          console.error("React recoverable error:", error);
        }
      }
    });
    window.__REACT_ROOT__ = root;
  } catch (error) {
    if (isDev && isHydrationError(error)) {
      handleHydrationFallback(error);
    } else {
      throw error;
    }
  }
  if (isDev) {
    const originalError = console.error;
    console.error = function(...args) {
      const errorMessage = args.map((arg) => {
        if (arg instanceof Error)
          return arg.message;
        return String(arg);
      }).join(" ");
      if (isHydrationError({ message: errorMessage }) && !hydrationErrorDetected) {
        hydrationErrorDetected = true;
        const syntheticError = new Error(errorMessage);
        setTimeout(() => {
          handleHydrationFallback(syntheticError);
        }, 0);
      }
      originalError.apply(console, args);
    };
  }
}
