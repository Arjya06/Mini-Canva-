import React, { useState, useRef, useCallback, useEffect } from 'react';
import { toPng } from 'html-to-image';

// ============================================
// ICONS (inline SVGs)
// ============================================
const Icons = {
  rect: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <rect x="3" y="3" width="18" height="18" rx="2" />
    </svg>
  ),
  circle: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <circle cx="12" cy="12" r="9" />
    </svg>
  ),
  text: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <polyline points="4 7 4 4 20 4 20 7" />
      <line x1="9.5" y1="20" x2="14.5" y2="20" />
      <line x1="12" y1="4" x2="12" y2="20" />
    </svg>
  ),
  image: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <rect x="3" y="3" width="18" height="18" rx="2" />
      <circle cx="8.5" cy="8.5" r="1.5" />
      <polyline points="21 15 16 10 5 21" />
    </svg>
  ),
  trash: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <polyline points="3 6 5 6 21 6" />
      <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
    </svg>
  ),
  copy: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <rect x="9" y="9" width="13" height="13" rx="2" />
      <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
    </svg>
  ),
  undo: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <polyline points="1 4 1 10 7 10" />
      <path d="M3.51 15a9 9 0 1 0 2.13-9.36L1 10" />
    </svg>
  ),
  redo: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <polyline points="23 4 23 10 17 10" />
      <path d="M20.49 15a9 9 0 1 1-2.12-9.36L23 10" />
    </svg>
  ),
  zoomIn: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <circle cx="11" cy="11" r="8" />
      <line x1="21" y1="21" x2="16.65" y2="16.65" />
      <line x1="11" y1="8" x2="11" y2="14" />
      <line x1="8" y1="11" x2="14" y2="11" />
    </svg>
  ),
  zoomOut: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <circle cx="11" cy="11" r="8" />
      <line x1="21" y1="21" x2="16.65" y2="16.65" />
      <line x1="8" y1="11" x2="14" y2="11" />
    </svg>
  ),
  download: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
      <polyline points="7 10 12 15 17 10" />
      <line x1="12" y1="15" x2="12" y2="3" />
    </svg>
  ),
  keyboard: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <rect x="2" y="4" width="20" height="16" rx="2" />
      <line x1="6" y1="8" x2="6" y2="8" />
      <line x1="10" y1="8" x2="10" y2="8" />
      <line x1="14" y1="8" x2="14" y2="8" />
      <line x1="18" y1="8" x2="18" y2="8" />
      <line x1="6" y1="12" x2="6" y2="12" />
      <line x1="10" y1="12" x2="10" y2="12" />
      <line x1="14" y1="12" x2="14" y2="12" />
      <line x1="18" y1="12" x2="18" y2="12" />
      <line x1="8" y1="16" x2="16" y2="16" />
    </svg>
  ),
  arrowUp: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <polyline points="18 15 12 9 6 15" />
    </svg>
  ),
  arrowDown: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <polyline points="6 9 12 15 18 9" />
    </svg>
  ),
  lock: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <rect x="3" y="11" width="18" height="11" rx="2" />
      <path d="M7 11V7a5 5 0 0 1 10 0v4" />
    </svg>
  ),
  unlock: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <rect x="3" y="11" width="18" height="11" rx="2" />
      <path d="M7 11V7a5 5 0 0 1 14 0" />
    </svg>
  ),
  grid: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <rect x="3" y="3" width="7" height="7" />
      <rect x="14" y="3" width="7" height="7" />
      <rect x="14" y="14" width="7" height="7" />
      <rect x="3" y="14" width="7" height="7" />
    </svg>
  ),
  star: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
    </svg>
  ),
  alignLeft: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <line x1="4" y1="4" x2="4" y2="20" /><rect x="8" y="6" width="12" height="4" rx="1" /><rect x="8" y="14" width="8" height="4" rx="1" />
    </svg>
  ),
  alignCenterH: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <line x1="12" y1="2" x2="12" y2="22" /><rect x="6" y="6" width="12" height="4" rx="1" /><rect x="8" y="14" width="8" height="4" rx="1" />
    </svg>
  ),
  alignRight: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <line x1="20" y1="4" x2="20" y2="20" /><rect x="4" y="6" width="12" height="4" rx="1" /><rect x="8" y="14" width="8" height="4" rx="1" />
    </svg>
  ),
  rotate: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <polyline points="1 4 1 10 7 10" />
      <path d="M3.51 15a9 9 0 1 0 2.13-9.36L1 10" />
    </svg>
  ),
  palette: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <circle cx="12" cy="12" r="10" /><circle cx="12" cy="8" r="1.5" fill="currentColor" /><circle cx="8" cy="12" r="1.5" fill="currentColor" /><circle cx="16" cy="12" r="1.5" fill="currentColor" /><circle cx="12" cy="16" r="1.5" fill="currentColor" />
    </svg>
  ),
};

// ============================================
// DEFAULT ELEMENT CONFIGS
// ============================================
const CANVAS_WIDTH = 900;
const CANVAS_HEIGHT = 600;
const SNAP_THRESHOLD = 6;
const MIN_SIZE = 20;

const DEFAULT_COLORS = {
  rect: '#6c5ce7',
  circle: '#fdcb6e',
  text: '#00cec9',
  image: '#fd79a8',
  star: '#ff9f43',
};

// ============================================
// GENERATE UNIQUE ID
// ============================================
let idCounter = 0;
const generateId = () => `el_${Date.now()}_${idCounter++}`;

// ============================================
// MAIN APP
// ============================================
export default function App() {
  const [elements, setElements] = useState([]);
  const [selectedIds, setSelectedIds] = useState([]);
  const [zoom, setZoom] = useState(1);
  const [snapToGrid, setSnapToGrid] = useState(true);
  const [showShortcuts, setShowShortcuts] = useState(false);
  const [toasts, setToasts] = useState([]);
  const [contextMenu, setContextMenu] = useState(null);
  const [history, setHistory] = useState([[]]);
  const [historyIndex, setHistoryIndex] = useState(0);
  const [editingTextId, setEditingTextId] = useState(null);
  const [canvasBg, setCanvasBg] = useState('#18182a');
  const [panOffset, setPanOffset] = useState({ x: 0, y: 0 });
  const [isPanning, setIsPanning] = useState(false);

  const canvasRef = useRef(null);
  const dragRef = useRef(null);
  const resizeRef = useRef(null);
  const panRef = useRef(null);

  // Helper: first selected id
  const selectedId = selectedIds[0] || null;

  // ---- TOAST ----
  const showToast = useCallback((msg) => {
    const id = Date.now();
    setToasts((prev) => [...prev, { id, msg }]);
    setTimeout(() => {
      setToasts((prev) => prev.map((t) => (t.id === id ? { ...t, out: true } : t)));
      setTimeout(() => {
        setToasts((prev) => prev.filter((t) => t.id !== id));
      }, 300);
    }, 2000);
  }, []);

  // ---- HISTORY (Undo/Redo) ----
  const pushHistory = useCallback(
    (newElements) => {
      setHistory((prev) => {
        const sliced = prev.slice(0, historyIndex + 1);
        return [...sliced, newElements];
      });
      setHistoryIndex((prev) => prev + 1);
    },
    [historyIndex]
  );

  const undo = useCallback(() => {
    if (historyIndex > 0) {
      const newIndex = historyIndex - 1;
      setHistoryIndex(newIndex);
      setElements(history[newIndex]);
      setSelectedIds([]);
      showToast('⏪ Undo');
    }
  }, [historyIndex, history, showToast]);

  const redo = useCallback(() => {
    if (historyIndex < history.length - 1) {
      const newIndex = historyIndex + 1;
      setHistoryIndex(newIndex);
      setElements(history[newIndex]);
      setSelectedIds([]);
      showToast('⏩ Redo');
    }
  }, [historyIndex, history, showToast]);

  // ---- ADD ELEMENT ----
  const addElement = useCallback(
    (type) => {
      const id = generateId();
      const cx = CANVAS_WIDTH / 2;
      const cy = CANVAS_HEIGHT / 2;
      const base = {
        id, type, opacity: 1, zIndex: elements.length,
        rotation: 0, locked: false, shadow: false, borderRadius: 6,
      };
      const off = () => Math.random() * 40 - 20;
      let newEl;
      switch (type) {
        case 'rect':
          newEl = { ...base, name: 'Rectangle', x: cx-75+off(), y: cy-50+off(), width: 150, height: 100, color: DEFAULT_COLORS.rect };
          break;
        case 'circle':
          newEl = { ...base, name: 'Circle', x: cx-60+off(), y: cy-60+off(), width: 120, height: 120, color: DEFAULT_COLORS.circle, borderRadius: 9999 };
          break;
        case 'text':
          newEl = { ...base, name: 'Text', x: cx-80+off(), y: cy-20+off(), width: 160, height: 44, color: DEFAULT_COLORS.text, text: 'Type here...', fontSize: 14, fontWeight: 500, textAlign: 'center' };
          break;
        case 'image':
          newEl = { ...base, name: 'Image', x: cx-75+off(), y: cy-55+off(), width: 150, height: 110, color: DEFAULT_COLORS.image };
          break;
        case 'star':
          newEl = { ...base, name: 'Star', x: cx-50+off(), y: cy-50+off(), width: 100, height: 100, color: DEFAULT_COLORS.star };
          break;
        default: return;
      }
      const newElements = [...elements, newEl];
      setElements(newElements);
      setSelectedIds([id]);
      pushHistory(newElements);
      showToast(`✨ Added ${type}`);
    },
    [elements, pushHistory, showToast]
  );

  // ---- DELETE ELEMENT ----
  const deleteElement = useCallback(
    (id) => {
      if (!id) return;
      const el = elements.find((e) => e.id === id);
      const newElements = elements.filter((e) => e.id !== id);
      setElements(newElements);
      setSelectedIds((prev) => prev.filter((sid) => sid !== id));
      pushHistory(newElements);
      showToast(`🗑️ Deleted ${el?.name || 'element'}`);
    },
    [elements, pushHistory, showToast]
  );

  // ---- TOGGLE LOCK ----
  const toggleLock = useCallback(
    (id) => {
      const el = elements.find((e) => e.id === id);
      if (!el) return;
      const newElements = elements.map((e) => e.id === id ? { ...e, locked: !e.locked } : e);
      setElements(newElements);
      pushHistory(newElements);
      showToast(el.locked ? '🔓 Unlocked' : '🔒 Locked');
    },
    [elements, pushHistory, showToast]
  );

  // ---- DUPLICATE ELEMENT ----
  const duplicateElement = useCallback(
    (id) => {
      const el = elements.find((e) => e.id === id);
      if (!el) return;
      const newId = generateId();
      const newEl = { ...el, id: newId, name: `${el.name} copy`, x: el.x + 20, y: el.y + 20, zIndex: elements.length };
      const newElements = [...elements, newEl];
      setElements(newElements);
      setSelectedIds([newId]);
      pushHistory(newElements);
      showToast(`📋 Duplicated ${el.name}`);
    },
    [elements, pushHistory, showToast]
  );

  // ---- ALIGNMENT TOOLS ----
  const alignElements = useCallback(
    (direction) => {
      if (selectedIds.length < 2) return;
      const sel = elements.filter((e) => selectedIds.includes(e.id));
      let newElements = [...elements];
      switch (direction) {
        case 'left': { const minX = Math.min(...sel.map((e) => e.x)); newElements = newElements.map((e) => selectedIds.includes(e.id) ? { ...e, x: minX } : e); break; }
        case 'centerH': { const avgX = sel.reduce((s, e) => s + e.x + e.width / 2, 0) / sel.length; newElements = newElements.map((e) => selectedIds.includes(e.id) ? { ...e, x: avgX - e.width / 2 } : e); break; }
        case 'right': { const maxR = Math.max(...sel.map((e) => e.x + e.width)); newElements = newElements.map((e) => selectedIds.includes(e.id) ? { ...e, x: maxR - e.width } : e); break; }
        default: break;
      }
      setElements(newElements);
      pushHistory(newElements);
      showToast(`📐 Aligned ${direction}`);
    },
    [elements, selectedIds, pushHistory, showToast]
  );

  // ---- LAYER ORDERING ----
  const bringForward = useCallback(
    (id) => {
      const idx = elements.findIndex((e) => e.id === id);
      if (idx < 0 || idx >= elements.length - 1) return;
      const newElements = [...elements];
      [newElements[idx], newElements[idx + 1]] = [newElements[idx + 1], newElements[idx]];
      const updated = newElements.map((e, i) => ({ ...e, zIndex: i }));
      setElements(updated);
      pushHistory(updated);
    },
    [elements, pushHistory]
  );

  const sendBackward = useCallback(
    (id) => {
      const idx = elements.findIndex((e) => e.id === id);
      if (idx <= 0) return;
      const newElements = [...elements];
      [newElements[idx - 1], newElements[idx]] = [newElements[idx], newElements[idx - 1]];
      const updated = newElements.map((e, i) => ({ ...e, zIndex: i }));
      setElements(updated);
      pushHistory(updated);
    },
    [elements, pushHistory]
  );

  // ---- UPDATE ELEMENT ----
  const updateElement = useCallback((id, updates) => {
    setElements((prev) =>
      prev.map((e) => (e.id === id ? { ...e, ...updates } : e))
    );
  }, []);

  const commitElement = useCallback(
    (id) => {
      setElements((prev) => {
        pushHistory(prev);
        return prev;
      });
    },
    [pushHistory]
  );

  // ---- SNAP TO GRID ----
  const snapValue = useCallback(
    (val) => {
      if (!snapToGrid) return val;
      const gridSize = 20;
      return Math.round(val / gridSize) * gridSize;
    },
    [snapToGrid]
  );

  // ---- DRAG HANDLING ----
  const handleElementMouseDown = useCallback(
    (e, id) => {
      if (e.button !== 0) return;
      e.stopPropagation();
      setContextMenu(null);

      // Multi-select with shift
      if (e.shiftKey) {
        setSelectedIds((prev) => prev.includes(id) ? prev.filter((s) => s !== id) : [...prev, id]);
        return;
      }
      setSelectedIds([id]);

      const el = elements.find((el) => el.id === id);
      if (!el || el.locked) return;

      const startX = e.clientX;
      const startY = e.clientY;
      const origX = el.x;
      const origY = el.y;

      dragRef.current = { id, startX, startY, origX, origY };

      const handleMouseMove = (ev) => {
        const dx = (ev.clientX - startX) / zoom;
        const dy = (ev.clientY - startY) / zoom;
        let newX = origX + dx;
        let newY = origY + dy;
        newX = Math.max(0, Math.min(CANVAS_WIDTH - el.width, newX));
        newY = Math.max(0, Math.min(CANVAS_HEIGHT - el.height, newY));
        if (snapToGrid) { newX = snapValue(newX); newY = snapValue(newY); }
        updateElement(id, { x: newX, y: newY });
      };

      const handleMouseUp = () => {
        dragRef.current = null;
        commitElement(id);
        document.removeEventListener('mousemove', handleMouseMove);
        document.removeEventListener('mouseup', handleMouseUp);
      };

      document.addEventListener('mousemove', handleMouseMove);
      document.addEventListener('mouseup', handleMouseUp);
    },
    [elements, zoom, snapToGrid, snapValue, updateElement, commitElement]
  );

  // ---- RESIZE HANDLING ----
  const handleResizeMouseDown = useCallback(
    (e, id, handle) => {
      e.stopPropagation();
      e.preventDefault();

      const el = elements.find((el) => el.id === id);
      if (!el) return;

      const startX = e.clientX;
      const startY = e.clientY;
      const origX = el.x;
      const origY = el.y;
      const origW = el.width;
      const origH = el.height;

      resizeRef.current = { id, handle, startX, startY, origX, origY, origW, origH };

      const handleMouseMove = (ev) => {
        const dx = (ev.clientX - startX) / zoom;
        const dy = (ev.clientY - startY) / zoom;

        let newX = origX;
        let newY = origY;
        let newW = origW;
        let newH = origH;

        if (handle.includes('e')) newW = Math.max(MIN_SIZE, origW + dx);
        if (handle.includes('w')) {
          newW = Math.max(MIN_SIZE, origW - dx);
          newX = origX + origW - newW;
        }
        if (handle.includes('s')) newH = Math.max(MIN_SIZE, origH + dy);
        if (handle.includes('n')) {
          newH = Math.max(MIN_SIZE, origH - dy);
          newY = origY + origH - newH;
        }

        // Constrain
        newX = Math.max(0, newX);
        newY = Math.max(0, newY);
        if (newX + newW > CANVAS_WIDTH) newW = CANVAS_WIDTH - newX;
        if (newY + newH > CANVAS_HEIGHT) newH = CANVAS_HEIGHT - newY;

        if (snapToGrid) {
          newW = snapValue(newW) || MIN_SIZE;
          newH = snapValue(newH) || MIN_SIZE;
        }

        // Keep circle aspect ratio
        if (el.type === 'circle') {
          const size = Math.max(newW, newH);
          newW = size;
          newH = size;
        }

        updateElement(id, { x: newX, y: newY, width: newW, height: newH });
      };

      const handleMouseUp = () => {
        resizeRef.current = null;
        commitElement(id);
        document.removeEventListener('mousemove', handleMouseMove);
        document.removeEventListener('mouseup', handleMouseUp);
      };

      document.addEventListener('mousemove', handleMouseMove);
      document.addEventListener('mouseup', handleMouseUp);
    },
    [elements, zoom, snapToGrid, snapValue, updateElement, commitElement]
  );

  // ---- CANVAS CLICK (deselect) ----
  const handleCanvasClick = useCallback(
    (e) => {
      if (e.target === canvasRef.current || e.target.classList.contains('canvas')) {
        setSelectedIds([]);
        setContextMenu(null);
        setEditingTextId(null);
      }
    },
    []
  );

  // ---- CANVAS PANNING ----
  useEffect(() => {
    let spaceDown = false;
    const onKeyDown = (e) => { if (e.code === 'Space' && !editingTextId) { spaceDown = true; document.body.style.cursor = 'grab'; } };
    const onKeyUp = (e) => { if (e.code === 'Space') { spaceDown = false; document.body.style.cursor = ''; } };
    const onMouseDown = (e) => {
      if (spaceDown) {
        setIsPanning(true);
        document.body.style.cursor = 'grabbing';
        panRef.current = { startX: e.clientX, startY: e.clientY, origX: panOffset.x, origY: panOffset.y };
      }
    };
    const onMouseMove = (e) => {
      if (panRef.current && isPanning) {
        setPanOffset({ x: panRef.current.origX + e.clientX - panRef.current.startX, y: panRef.current.origY + e.clientY - panRef.current.startY });
      }
    };
    const onMouseUp = () => { panRef.current = null; setIsPanning(false); document.body.style.cursor = spaceDown ? 'grab' : ''; };
    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('keyup', onKeyUp);
    window.addEventListener('mousedown', onMouseDown);
    window.addEventListener('mousemove', onMouseMove);
    window.addEventListener('mouseup', onMouseUp);
    return () => { window.removeEventListener('keydown', onKeyDown); window.removeEventListener('keyup', onKeyUp); window.removeEventListener('mousedown', onMouseDown); window.removeEventListener('mousemove', onMouseMove); window.removeEventListener('mouseup', onMouseUp); };
  }, [panOffset, isPanning, editingTextId]);

  // ---- CONTEXT MENU ----
  const handleContextMenu = useCallback(
    (e, id) => {
      e.preventDefault();
      e.stopPropagation();
      setSelectedIds([id]);
      setContextMenu({ x: e.clientX, y: e.clientY, elementId: id });
    },
    []
  );

  const handleCanvasContextMenu = useCallback((e) => {
    e.preventDefault();
    setContextMenu(null);
  }, []);

  // ---- TEXT EDITING ----
  const handleTextDoubleClick = useCallback(
    (e, id) => {
      e.stopPropagation();
      setEditingTextId(id);
    },
    []
  );

  // ---- KEYBOARD SHORTCUTS ----
  useEffect(() => {
    const handleKey = (e) => {
      if (editingTextId) return;
      if (e.key === 'Delete' || e.key === 'Backspace') {
        if (selectedIds.length > 0) { e.preventDefault(); selectedIds.forEach((sid) => deleteElement(sid)); }
      }
      if ((e.ctrlKey || e.metaKey) && e.key === 'd') { e.preventDefault(); if (selectedId) duplicateElement(selectedId); }
      if ((e.ctrlKey || e.metaKey) && e.key === 'z') { e.preventDefault(); e.shiftKey ? redo() : undo(); }
      if ((e.ctrlKey || e.metaKey) && e.key === 'y') { e.preventDefault(); redo(); }
      if ((e.ctrlKey || e.metaKey) && e.key === 'l') { e.preventDefault(); if (selectedId) toggleLock(selectedId); }
      if (e.key === 'Escape') { setSelectedIds([]); setContextMenu(null); setShowShortcuts(false); setEditingTextId(null); }
      if (e.key === '?' && !e.ctrlKey && !e.metaKey) { setShowShortcuts((p) => !p); }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [selectedId, selectedIds, editingTextId, deleteElement, duplicateElement, undo, redo, toggleLock]);

  // Close context menu on click
  useEffect(() => {
    const close = () => setContextMenu(null);
    window.addEventListener('click', close);
    return () => window.removeEventListener('click', close);
  }, []);

  // ---- ZOOM ----
  const handleZoomIn = () => setZoom((z) => Math.min(2, +(z + 0.1).toFixed(1)));
  const handleZoomOut = () => setZoom((z) => Math.max(0.3, +(z - 0.1).toFixed(1)));
  const handleZoomReset = () => setZoom(1);

  // Mouse wheel zoom
  useEffect(() => {
    const handleWheel = (e) => {
      if (e.ctrlKey || e.metaKey) {
        e.preventDefault();
        if (e.deltaY < 0) handleZoomIn();
        else handleZoomOut();
      }
    };
    window.addEventListener('wheel', handleWheel, { passive: false });
    return () => window.removeEventListener('wheel', handleWheel);
  }, []);

  // ---- EXPORT ----
  const handleExport = useCallback(async () => {
    if (!canvasRef.current) return;
    try {
      setSelectedIds([]);
      await new Promise((r) => setTimeout(r, 100));
      const dataUrl = await toPng(canvasRef.current, { quality: 1, pixelRatio: 2, backgroundColor: canvasBg });
      const link = document.createElement('a');
      link.download = `mini-canva-export-${Date.now()}.png`;
      link.href = dataUrl;
      link.click();
      showToast('📷 Exported as PNG!');
    } catch (err) {
      showToast('❌ Export failed');
      console.error(err);
    }
  }, [showToast, canvasBg]);

  // ---- SELECTED ELEMENT ----
  const selectedElement = elements.find((e) => e.id === selectedId);

  return (
    <div className="app-container">
      <Toolbar
        onAddElement={addElement}
        onUndo={undo}
        onRedo={redo}
        canUndo={historyIndex > 0}
        canRedo={historyIndex < history.length - 1}
        zoom={zoom}
        onZoomIn={handleZoomIn}
        onZoomOut={handleZoomOut}
        onZoomReset={handleZoomReset}
        onExport={handleExport}
        snapToGrid={snapToGrid}
        onToggleSnap={() => setSnapToGrid((s) => !s)}
        onShowShortcuts={() => setShowShortcuts(true)}
        selectedIds={selectedIds}
        onAlign={alignElements}
        canvasBg={canvasBg}
        onCanvasBgChange={setCanvasBg}
      />

      <div className="main-content">
        <LayersPanel
          elements={elements}
          selectedIds={selectedIds}
          onSelect={(id) => setSelectedIds([id])}
          onDelete={deleteElement}
          onBringForward={bringForward}
          onSendBackward={sendBackward}
          onToggleLock={toggleLock}
        />

        <div
          className="canvas-area"
          onClick={handleCanvasClick}
          onContextMenu={handleCanvasContextMenu}
        >
          <div
            className="canvas-wrapper"
            style={{ transform: `translate(${panOffset.x}px, ${panOffset.y}px) scale(${zoom})` }}
          >
            <div
              className="canvas"
              ref={canvasRef}
              style={{ width: CANVAS_WIDTH, height: CANVAS_HEIGHT, background: canvasBg }}
            >
              {[...elements]
                .sort((a, b) => a.zIndex - b.zIndex)
                .map((el) => (
                  <CanvasElement
                    key={el.id}
                    element={el}
                    selected={selectedIds.includes(el.id)}
                    isEditingText={el.id === editingTextId}
                    onMouseDown={(e) => handleElementMouseDown(e, el.id)}
                    onResizeMouseDown={(e, handle) =>
                      handleResizeMouseDown(e, el.id, handle)
                    }
                    onContextMenu={(e) => handleContextMenu(e, el.id)}
                    onDoubleClick={(e) => handleTextDoubleClick(e, el.id)}
                    onTextChange={(text) => updateElement(el.id, { text })}
                    onTextBlur={() => {
                      setEditingTextId(null);
                      commitElement(el.id);
                    }}
                  />
                ))}

              <span className="canvas-size-label">
                {CANVAS_WIDTH} × {CANVAS_HEIGHT}
              </span>
            </div>
          </div>
        </div>

        {/* Right Panel: Properties */}
        <PropertiesPanel
          element={selectedElement}
          onUpdate={(updates) => {
            if (selectedId) {
              updateElement(selectedId, updates);
              commitElement(selectedId);
            }
          }}
        />
      </div>

      {/* ---- STATUS BAR ---- */}
      <div className="status-bar">
        <div className="status-bar-left">
          <span className="status-item">
            <span className="status-dot" />
            Ready
          </span>
          <span className="status-item">{elements.length} elements</span>
        </div>
        <div className="status-bar-right">
          <span className="status-item">
            {snapToGrid ? '⊞ Snap on' : '⊞ Snap off'}
          </span>
          <span className="status-item">
            {Math.round(zoom * 100)}%
          </span>
        </div>
      </div>

      {/* ---- CONTEXT MENU ---- */}
      {contextMenu && (
        <ContextMenu
          x={contextMenu.x}
          y={contextMenu.y}
          onDuplicate={() => duplicateElement(contextMenu.elementId)}
          onDelete={() => deleteElement(contextMenu.elementId)}
          onBringForward={() => bringForward(contextMenu.elementId)}
          onSendBackward={() => sendBackward(contextMenu.elementId)}
        />
      )}

      {/* ---- SHORTCUTS MODAL ---- */}
      {showShortcuts && (
        <ShortcutsModal onClose={() => setShowShortcuts(false)} />
      )}

      {/* ---- TOASTS ---- */}
      <div className="toast-container">
        {toasts.map((t) => (
          <div key={t.id} className={`toast ${t.out ? 'out' : ''}`}>
            {t.msg}
          </div>
        ))}
      </div>
    </div>
  );
}

// ============================================
// TOOLBAR COMPONENT
// ============================================
function Toolbar({
  onAddElement, onUndo, onRedo, canUndo, canRedo, zoom,
  onZoomIn, onZoomOut, onZoomReset, onExport, snapToGrid,
  onToggleSnap, onShowShortcuts, selectedIds, onAlign,
  canvasBg, onCanvasBgChange,
}) {
  return (
    <header className="toolbar" id="main-toolbar">
      <div className="toolbar-left">
        <div className="toolbar-logo">
          <div className="toolbar-logo-icon">M</div>
          <span className="toolbar-logo-text">Mini Canva</span>
        </div>
        <div className="toolbar-divider" />
        <button className="toolbar-btn" onClick={() => onAddElement('rect')} title="Add Rectangle" id="btn-add-rect">{Icons.rect} Rectangle</button>
        <button className="toolbar-btn" onClick={() => onAddElement('circle')} title="Add Circle" id="btn-add-circle">{Icons.circle} Circle</button>
        <button className="toolbar-btn" onClick={() => onAddElement('text')} title="Add Text" id="btn-add-text">{Icons.text} Text</button>
        <button className="toolbar-btn" onClick={() => onAddElement('image')} title="Add Image" id="btn-add-image">{Icons.image} Image</button>
        <button className="toolbar-btn" onClick={() => onAddElement('star')} title="Add Star" id="btn-add-star">{Icons.star} Star</button>
        <div className="toolbar-divider" />
        <button className="toolbar-btn-icon" onClick={onUndo} title="Undo (Ctrl+Z)" disabled={!canUndo} style={{ opacity: canUndo ? 1 : 0.3 }} id="btn-undo">{Icons.undo}</button>
        <button className="toolbar-btn-icon" onClick={onRedo} title="Redo (Ctrl+Shift+Z)" disabled={!canRedo} style={{ opacity: canRedo ? 1 : 0.3 }} id="btn-redo">{Icons.redo}</button>
      </div>

      <div className="toolbar-center">
        <button className={`toolbar-btn ${snapToGrid ? 'active' : ''}`} onClick={onToggleSnap} title="Toggle Snap to Grid" id="btn-snap">{Icons.grid} Snap</button>
        {selectedIds && selectedIds.length >= 2 && (
          <>
            <div className="toolbar-divider" />
            <button className="toolbar-btn-icon" onClick={() => onAlign('left')} title="Align Left">{Icons.alignLeft}</button>
            <button className="toolbar-btn-icon" onClick={() => onAlign('centerH')} title="Align Center">{Icons.alignCenterH}</button>
            <button className="toolbar-btn-icon" onClick={() => onAlign('right')} title="Align Right">{Icons.alignRight}</button>
          </>
        )}
      </div>

      <div className="toolbar-right">
        <div className="toolbar-canvas-bg" title="Canvas Background">
          {Icons.palette}
          <input type="color" value={canvasBg} onChange={(e) => onCanvasBgChange(e.target.value)} className="toolbar-bg-picker" />
        </div>
        <div className="toolbar-zoom">
          <button className="toolbar-btn-icon" onClick={onZoomOut} title="Zoom Out" id="btn-zoom-out">{Icons.zoomOut}</button>
          <span className="toolbar-zoom-value" onClick={onZoomReset} title="Reset Zoom" style={{ cursor: 'pointer' }}>{Math.round(zoom * 100)}%</span>
          <button className="toolbar-btn-icon" onClick={onZoomIn} title="Zoom In" id="btn-zoom-in">{Icons.zoomIn}</button>
        </div>
        <button className="toolbar-btn-icon" onClick={onShowShortcuts} title="Keyboard Shortcuts (?)" id="btn-shortcuts">{Icons.keyboard}</button>
        <button className="toolbar-export-btn" onClick={onExport} id="btn-export">{Icons.download} Export PNG</button>
      </div>
    </header>
  );
}

// ============================================
// LAYERS PANEL
// ============================================
function LayersPanel({ elements, selectedIds, onSelect, onDelete, onBringForward, onSendBackward, onToggleLock }) {
  const getIcon = (type) => {
    switch (type) {
      case 'rect': return '▬';
      case 'circle': return '●';
      case 'text': return 'T';
      case 'image': return '🖼';
      case 'star': return '★';
      default: return '?';
    }
  };

  return (
    <aside className="sidebar-left" id="layers-panel">
      <div className="panel-header">
        <span className="panel-title">Layers</span>
        <span style={{ fontSize: 11, color: 'var(--text-muted)', fontFamily: 'var(--font-mono)' }}>{elements.length}</span>
      </div>
      <div className="panel-content">
        {elements.length === 0 ? (
          <div className="layers-empty">
            <div className="layers-empty-icon">📐</div>
            <div className="layers-empty-text">No elements yet.<br />Add shapes, text, or images from the toolbar.</div>
          </div>
        ) : (
          [...elements].sort((a, b) => b.zIndex - a.zIndex).map((el) => (
            <div key={el.id} className={`layer-item ${selectedIds.includes(el.id) ? 'selected' : ''} ${el.locked ? 'locked' : ''}`} onClick={() => onSelect(el.id)}>
              <div className={`layer-icon ${el.type}`}>{getIcon(el.type)}</div>
              <span className="layer-name">{el.locked && '🔒 '}{el.name}</span>
              <div className="layer-actions">
                <button className="layer-action-btn" onClick={(e) => { e.stopPropagation(); onToggleLock(el.id); }} title={el.locked ? 'Unlock' : 'Lock'}>
                  {el.locked ? Icons.lock : Icons.unlock}
                </button>
                <div className="layer-order-controls">
                  <button className="layer-order-btn" onClick={(e) => { e.stopPropagation(); onBringForward(el.id); }} title="Bring Forward">▲</button>
                  <button className="layer-order-btn" onClick={(e) => { e.stopPropagation(); onSendBackward(el.id); }} title="Send Backward">▼</button>
                </div>
                <button className="layer-action-btn delete" onClick={(e) => { e.stopPropagation(); onDelete(el.id); }} title="Delete">{Icons.trash}</button>
              </div>
            </div>
          ))
        )}
      </div>
    </aside>
  );
}

// ============================================
// CANVAS ELEMENT
// ============================================
function CanvasElement({
  element,
  selected,
  isEditingText,
  onMouseDown,
  onResizeMouseDown,
  onContextMenu,
  onDoubleClick,
  onTextChange,
  onTextBlur,
}) {
  const el = element;
  const textRef = useRef(null);

  useEffect(() => {
    if (isEditingText && textRef.current) {
      textRef.current.focus();
      const range = document.createRange();
      range.selectNodeContents(textRef.current);
      const sel = window.getSelection();
      sel.removeAllRanges();
      sel.addRange(range);
    }
  }, [isEditingText]);

  const baseStyle = {
    left: el.x, top: el.y, width: el.width, height: el.height,
    zIndex: el.zIndex, opacity: el.opacity,
    transform: el.rotation ? `rotate(${el.rotation}deg)` : undefined,
    boxShadow: el.shadow ? '0 8px 32px rgba(0,0,0,0.4)' : undefined,
    borderRadius: el.type !== 'circle' && el.type !== 'star' ? (el.borderRadius ?? 6) : (el.type === 'circle' ? '50%' : 0),
  };

  const renderResizeHandles = () => {
    if (!selected) return null;
    const handles = ['nw', 'n', 'ne', 'e', 'se', 's', 'sw', 'w'];
    return handles.map((h) => (
      <div key={h} className={`resize-handle ${h}`} onMouseDown={(e) => onResizeMouseDown(e, h)} />
    ));
  };

  const renderContent = () => {
    switch (el.type) {
      case 'rect':
        return (
          <div className={`canvas-element element-rect element-new ${selected ? 'selected' : ''} ${el.locked ? 'locked-element' : ''}`} style={{ ...baseStyle, background: el.color }} onMouseDown={onMouseDown} onContextMenu={onContextMenu}>
            {renderResizeHandles()}
          </div>
        );
      case 'circle':
        return (
          <div className={`canvas-element element-circle element-new ${selected ? 'selected' : ''} ${el.locked ? 'locked-element' : ''}`} style={{ ...baseStyle, background: el.color }} onMouseDown={onMouseDown} onContextMenu={onContextMenu}>
            {renderResizeHandles()}
          </div>
        );
      case 'star':
        return (
          <div className={`canvas-element element-star element-new ${selected ? 'selected' : ''} ${el.locked ? 'locked-element' : ''}`} style={{ ...baseStyle, overflow: 'visible', background: 'transparent' }} onMouseDown={onMouseDown} onContextMenu={onContextMenu}>
            <svg viewBox="0 0 100 100" width="100%" height="100%" style={{ position: 'absolute', inset: 0 }}>
              <polygon points="50,5 63,35 95,38 71,58 78,90 50,73 22,90 29,58 5,38 37,35" fill={el.color} />
            </svg>
            {renderResizeHandles()}
          </div>
        );
      case 'text':
        return (
          <div className={`canvas-element element-text element-new ${selected ? 'selected' : ''} ${el.locked ? 'locked-element' : ''}`} style={{ ...baseStyle, color: el.color, fontSize: el.fontSize || 14, fontWeight: el.fontWeight || 500, textAlign: el.textAlign || 'center' }} onMouseDown={isEditingText ? undefined : onMouseDown} onContextMenu={onContextMenu} onDoubleClick={onDoubleClick}>
            {isEditingText ? (
              <div ref={textRef} className="element-text-editing" contentEditable suppressContentEditableWarning onInput={(e) => onTextChange(e.currentTarget.textContent)} onBlur={onTextBlur} onKeyDown={(e) => { if (e.key === 'Escape' || e.key === 'Enter') { e.preventDefault(); e.currentTarget.blur(); } }} style={{ width: '100%', height: '100%' }}>{el.text}</div>
            ) : el.text}
            {renderResizeHandles()}
          </div>
        );
      case 'image':
        return (
          <div className={`canvas-element element-image element-new ${selected ? 'selected' : ''} ${el.locked ? 'locked-element' : ''}`} style={{ ...baseStyle, background: `${el.color}22`, border: `2px dashed ${el.color}66`, color: el.color }} onMouseDown={onMouseDown} onContextMenu={onContextMenu}>
            <span className="element-image-icon">🖼️</span>
            <span className="element-image-label">Image placeholder</span>
            {renderResizeHandles()}
          </div>
        );
      default: return null;
    }
  };
  return renderContent();
}

// ============================================
// PROPERTIES PANEL
// ============================================
function PropertiesPanel({ element, onUpdate }) {
  if (!element) {
    return (
      <aside className="sidebar-right" id="properties-panel">
        <div className="panel-header"><span className="panel-title">Properties</span></div>
        <div className="no-selection-message">
          <div className="no-selection-icon">🎯</div>
          <div className="no-selection-text">Select an element on the canvas<br />to view and edit its properties.</div>
        </div>
      </aside>
    );
  }

  const labelStyle = { width: 'auto', fontSize: 11, color: 'var(--text-muted)' };
  const monoSmall = { fontSize: 11, fontFamily: 'var(--font-mono)', color: 'var(--text-secondary)', minWidth: 36, textAlign: 'right' };

  return (
    <aside className="sidebar-right" id="properties-panel">
      <div className="panel-header"><span className="panel-title">Properties</span></div>

      {/* Element Info */}
      <div className="properties-section">
        <div className="properties-section-title">Element</div>
        <div className="property-row">
          <span className="property-label" style={labelStyle}>Name</span>
          <input className="property-input" value={element.name} onChange={(e) => onUpdate({ name: e.target.value })} id="prop-name" />
        </div>
        <div className="property-row">
          <span className="property-label" style={labelStyle}>Type</span>
          <span style={{ fontSize: 12, fontFamily: 'var(--font-mono)', color: 'var(--text-secondary)', textTransform: 'capitalize' }}>{element.type}</span>
          {element.locked && <span style={{ fontSize: 10, color: 'var(--accent-warning)', marginLeft: 'auto' }}>🔒 Locked</span>}
        </div>
      </div>

      {/* Position */}
      <div className="properties-section">
        <div className="properties-section-title">Position & Size</div>
        <div className="property-row">
          <span className="property-label">X</span>
          <input className="property-input" type="number" value={Math.round(element.x)} onChange={(e) => onUpdate({ x: Number(e.target.value) })} id="prop-x" />
          <span className="property-label">Y</span>
          <input className="property-input" type="number" value={Math.round(element.y)} onChange={(e) => onUpdate({ y: Number(e.target.value) })} id="prop-y" />
        </div>
        <div className="property-row">
          <span className="property-label">W</span>
          <input className="property-input" type="number" value={Math.round(element.width)} onChange={(e) => onUpdate({ width: Math.max(MIN_SIZE, Number(e.target.value)) })} id="prop-width" />
          <span className="property-label">H</span>
          <input className="property-input" type="number" value={Math.round(element.height)} onChange={(e) => onUpdate({ height: Math.max(MIN_SIZE, Number(e.target.value)) })} id="prop-height" />
        </div>
      </div>

      {/* Transform */}
      <div className="properties-section">
        <div className="properties-section-title">Transform</div>
        <div className="property-row">
          <span className="property-label" style={labelStyle}>Rotation</span>
          <input type="range" min="0" max="360" step="1" value={element.rotation || 0} onChange={(e) => onUpdate({ rotation: Number(e.target.value) })} style={{ flex: 1, accentColor: 'var(--accent-primary)' }} id="prop-rotation" />
          <span style={monoSmall}>{element.rotation || 0}°</span>
        </div>
        {element.type === 'rect' && (
          <div className="property-row">
            <span className="property-label" style={labelStyle}>Radius</span>
            <input type="range" min="0" max="50" step="1" value={element.borderRadius ?? 6} onChange={(e) => onUpdate({ borderRadius: Number(e.target.value) })} style={{ flex: 1, accentColor: 'var(--accent-secondary)' }} id="prop-border-radius" />
            <span style={monoSmall}>{element.borderRadius ?? 6}px</span>
          </div>
        )}
      </div>

      {/* Appearance */}
      <div className="properties-section">
        <div className="properties-section-title">Appearance</div>
        <div className="property-row property-color-row">
          <input className="property-input-color" type="color" value={element.color} onChange={(e) => onUpdate({ color: e.target.value })} id="prop-color" />
          <input className="property-input" value={element.color} onChange={(e) => onUpdate({ color: e.target.value })} id="prop-color-text" />
        </div>
        <div className="property-row" style={{ marginTop: 8 }}>
          <span className="property-label" style={labelStyle}>Opacity</span>
          <input type="range" min="0.1" max="1" step="0.05" value={element.opacity} onChange={(e) => onUpdate({ opacity: Number(e.target.value) })} style={{ flex: 1, accentColor: 'var(--accent-primary)' }} id="prop-opacity" />
          <span style={monoSmall}>{Math.round(element.opacity * 100)}%</span>
        </div>
        <div className="property-row" style={{ marginTop: 8 }}>
          <label style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 12, color: 'var(--text-secondary)', cursor: 'pointer' }}>
            <input type="checkbox" checked={!!element.shadow} onChange={(e) => onUpdate({ shadow: e.target.checked })} style={{ accentColor: 'var(--accent-primary)' }} />
            Drop Shadow
          </label>
        </div>
      </div>

      {/* Text specific */}
      {element.type === 'text' && (
        <div className="properties-section">
          <div className="properties-section-title">Text</div>
          <div className="property-row">
            <input className="property-input" value={element.text} onChange={(e) => onUpdate({ text: e.target.value })} placeholder="Enter text..." id="prop-text" />
          </div>
          <div className="property-row" style={{ marginTop: 6 }}>
            <span className="property-label" style={labelStyle}>Size</span>
            <input className="property-input" type="number" min="8" max="120" value={element.fontSize || 14} onChange={(e) => onUpdate({ fontSize: Number(e.target.value) })} style={{ width: 60 }} id="prop-font-size" />
            <span className="property-label" style={labelStyle}>Wt</span>
            <select className="property-input" value={element.fontWeight || 500} onChange={(e) => onUpdate({ fontWeight: Number(e.target.value) })} id="prop-font-weight" style={{ width: 80 }}>
              <option value={300}>Light</option>
              <option value={400}>Normal</option>
              <option value={500}>Medium</option>
              <option value={600}>Semi</option>
              <option value={700}>Bold</option>
              <option value={800}>Extra</option>
            </select>
          </div>
          <div className="property-row" style={{ marginTop: 6 }}>
            <span className="property-label" style={labelStyle}>Align</span>
            <div style={{ display: 'flex', gap: 2, background: 'var(--surface-1)', borderRadius: 'var(--radius-xs)', padding: 2 }}>
              {['left', 'center', 'right'].map((a) => (
                <button key={a} className={`toolbar-btn-icon ${(element.textAlign || 'center') === a ? 'active' : ''}`} onClick={() => onUpdate({ textAlign: a })} style={{ width: 28, height: 28, fontSize: 11 }}>{a === 'left' ? '⫷' : a === 'center' ? '☰' : '⫸'}</button>
              ))}
            </div>
          </div>
        </div>
      )}
    </aside>
  );
}

// ============================================
// CONTEXT MENU
// ============================================
function ContextMenu({ x, y, onDuplicate, onDelete, onBringForward, onSendBackward }) {
  return (
    <div
      className="context-menu"
      style={{ left: x, top: y }}
      onClick={(e) => e.stopPropagation()}
    >
      <button className="context-menu-item" onClick={onDuplicate}>
        Duplicate
        <span className="context-menu-shortcut">Ctrl+D</span>
      </button>
      <button className="context-menu-item" onClick={onBringForward}>
        Bring Forward
      </button>
      <button className="context-menu-item" onClick={onSendBackward}>
        Send Backward
      </button>
      <div className="context-menu-divider" />
      <button className="context-menu-item danger" onClick={onDelete}>
        Delete
        <span className="context-menu-shortcut">Delete</span>
      </button>
    </div>
  );
}

// ============================================
// SHORTCUTS MODAL
// ============================================
function ShortcutsModal({ onClose }) {
  const shortcuts = [
    { desc: 'Delete element(s)', keys: ['Delete'] },
    { desc: 'Duplicate element', keys: ['Ctrl', 'D'] },
    { desc: 'Lock / Unlock', keys: ['Ctrl', 'L'] },
    { desc: 'Multi-select', keys: ['Shift', 'Click'] },
    { desc: 'Undo', keys: ['Ctrl', 'Z'] },
    { desc: 'Redo', keys: ['Ctrl', 'Shift', 'Z'] },
    { desc: 'Pan canvas', keys: ['Space', 'Drag'] },
    { desc: 'Deselect / Close', keys: ['Esc'] },
    { desc: 'Zoom in/out', keys: ['Ctrl', 'Scroll'] },
    { desc: 'Toggle shortcuts', keys: ['?'] },
  ];

  return (
    <div className="shortcuts-overlay" onClick={onClose}>
      <div className="shortcuts-modal" onClick={(e) => e.stopPropagation()}>
        <div className="shortcuts-title">
          ⌨️ Keyboard Shortcuts
          <button className="shortcuts-close" onClick={onClose}>
            ✕
          </button>
        </div>
        {shortcuts.map((s, i) => (
          <div className="shortcut-row" key={i}>
            <span className="shortcut-desc">{s.desc}</span>
            <div className="shortcut-keys">
              {s.keys.map((k, j) => (
                <span className="shortcut-key" key={j}>
                  {k}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
