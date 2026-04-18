import React, { useState, useRef, useEffect } from "react";
import DashboardLayout from "../../components/DashboardLayout";
import { useAuth } from "../../context/AuthContext";
import axios from "axios";
import { ImagePlus } from "lucide-react";

const ThumbnailEditor = () => {
  const { user, updateUser } = useAuth();

  const [pageData, setPageData] = useState(null);
  const [uploadedImage, setUploadedImage] = useState(null);
  const [isGenerating, setIsGenerating] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);
  const [isDragOver, setIsDragOver] = useState(false);

  const fileInputRef = useRef(null);
  const canvasRef = useRef(null);

  const [thumbnailText, setThumbnailText] = useState("");
  const [textColor, setTextColor] = useState("#111827");
  const [bgColor, setBgColor] = useState("#ffffff");
  const [fontSize, setFontSize] = useState(34);
  const [shadowIntensity, setShadowIntensity] = useState(40);

  const [textPosition, setTextPosition] = useState({ x: 50, y: 50 });
  const [textAnchor, setTextAnchor] = useState("center");
  const [isDraggingText, setIsDraggingText] = useState(false);

  const [selectedRatio, setSelectedRatio] = useState("16:9");

  useEffect(() => {
    fetch("http://localhost:5000/api/thumbnail-editor-page")
      .then((res) => res.json())
      .then((data) => setPageData(data))
      .catch((err) => console.log("Fetch error:", err));
  }, []);

  const getScreenSize = () => {
    if (typeof window !== "undefined") {
      if (window.innerWidth <= 360) return "xs";
      if (window.innerWidth <= 480) return "sm";
      if (window.innerWidth <= 768) return "md";
      if (window.innerWidth <= 1024) return "lg";
      return "xl";
    }
    return "lg";
  };

  const screenSize = getScreenSize();
  const isSmall = screenSize === "xs" || screenSize === "sm";

  const processFile = (file) => {
    if (file && file.size <= 10 * 1024 * 1024) {
      setIsProcessing(true);
      const reader = new FileReader();
      reader.onload = (e) => {
        setUploadedImage(e.target?.result);
        setIsProcessing(false);
      };
      reader.readAsDataURL(file);
    } else if (file) {
      alert("Please select a file under 10MB");
    }
  };

  const handleFileUpload = (e) => {
    const file = e.target.files?.[0];
    processFile(file);
  };

  const handleDragOver = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (!isProcessing) setIsDragOver(true);
  };

  const handleDragLeave = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragOver(false);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragOver(false);
    const file = e.dataTransfer.files?.[0];
    processFile(file);
  };

  const handleTextPointerDown = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDraggingText(true);
    setTextAnchor("custom");
  };

  const handleCanvasPointerMove = (e) => {
    if (!isDraggingText || !canvasRef.current) return;
    const rect = canvasRef.current.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;

    setTextPosition({
      x: Math.min(95, Math.max(5, x)),
      y: Math.min(95, Math.max(5, y)),
    });
  };

  const handleCanvasPointerUp = () => {
    if (isDraggingText) setIsDraggingText(false);
  };

  const generateThumbnail = async () => {
    if (user && user.credits < 3) {
      alert(
        "Insufficient credits. Please upgrade your plan or wait for credit refresh."
      );
      return;
    }

    setIsGenerating(true);

    try {
      const token = localStorage.getItem("token");

      const response = await axios.post(
        "http://localhost:5000/api/tools/generate-thumbnail",
        {},
        {
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "application/json"
          }
        }
      );

      setUploadedImage(response.data.imageUrl);

      if (response.data.user && typeof updateUser === "function") {
        updateUser(response.data.user);
      }
    } catch (error) {
      console.log("Thumbnail generation error:", error);
      console.log("Error status:", error.response?.status);
      console.log("Error data:", error.response?.data);
      alert(error.response?.data?.message || "Failed to generate thumbnail");
    } finally {
      setIsGenerating(false);
    }
  };

  const getCanvasSize = () => {
    switch (selectedRatio) {
      case "1:1":
        return { width: 1080, height: 1080 };
      case "9:16":
        return { width: 1080, height: 1920 };
      case "4:3":
        return { width: 1200, height: 900 };
      default:
        return { width: 1280, height: 720 };
    }
  };

  const wrapText = (ctx, text, maxWidth, lineHeight) => {
    const words = text.split(" ");
    const lines = [];
    let currentLine = "";

    for (let word of words) {
      const testLine = currentLine ? currentLine + " " + word : word;
      const { width } = ctx.measureText(testLine);
      if (width > maxWidth && currentLine) {
        lines.push(currentLine);
        currentLine = word;
      } else {
        currentLine = testLine;
      }
    }

    if (currentLine) lines.push(currentLine);

    return { lines, height: lines.length * lineHeight };
  };

  const createEditedImage = async () => {
    if (!uploadedImage) return null;

    return new Promise((resolve) => {
      const img = new Image();
      img.crossOrigin = "anonymous";
      img.onload = () => {
        const { width, height } = getCanvasSize();
        const canvas = document.createElement("canvas");
        const ctx = canvas.getContext("2d");

        canvas.width = width;
        canvas.height = height;

        ctx.drawImage(img, 0, 0, width, height);

        if (thumbnailText.trim()) {
          const baseFontSize = Number(fontSize) || 34;
          const fontPx = Math.round((baseFontSize / 720) * height * 1.1);
          const lineHeight = fontPx * 1.2;

          ctx.font = `700 ${fontPx}px system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif`;
          ctx.textAlign = "center";
          ctx.textBaseline = "middle";

          const shadowAlpha = shadowIntensity / 100;
          ctx.save();
          ctx.shadowColor = `rgba(0, 0, 0, ${0.6 * shadowAlpha})`;
          ctx.shadowBlur = 18;
          ctx.shadowOffsetX = 0;
          ctx.shadowOffsetY = 8;

          const maxTextWidth = width * 0.8;
          const { lines, height: blockHeight } = wrapText(
            ctx,
            thumbnailText.trim(),
            maxTextWidth,
            lineHeight
          );

          const centerX = (textPosition.x / 100) * width;
          const centerY = (textPosition.y / 100) * height;

          const blockWidth = Math.min(
            maxTextWidth,
            Math.max(
              ...lines.map((line) => ctx.measureText(line).width + fontPx * 0.4)
            )
          );

          const rectX = centerX - blockWidth / 2;
          const rectY = centerY - blockHeight / 2;

          const radius = fontPx * 0.4;
          ctx.fillStyle = `${bgColor}ee`;

          const drawRoundedRect = (x, y, w, h, r) => {
            ctx.beginPath();
            ctx.moveTo(x + r, y);
            ctx.lineTo(x + w - r, y);
            ctx.quadraticCurveTo(x + w, y, x + w, y + r);
            ctx.lineTo(x + w, y + h - r);
            ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
            ctx.lineTo(x + r, y + h);
            ctx.quadraticCurveTo(x, y + h, x, y + h - r);
            ctx.lineTo(x, y + r);
            ctx.quadraticCurveTo(x, y, x + r, y);
            ctx.closePath();
            ctx.fill();
          };

          drawRoundedRect(
            rectX - fontPx * 0.5,
            rectY - fontPx * 0.3,
            blockWidth + fontPx,
            blockHeight + fontPx * 0.6,
            radius
          );

          ctx.fillStyle = textColor;
          lines.forEach((line, idx) => {
            const lineY =
              rectY +
              blockHeight / 2 -
              (lines.length - 1) * (lineHeight / 2) +
              idx * lineHeight;
            ctx.fillText(line, centerX, lineY);
          });

          ctx.restore();
        }

        try {
          const dataURL = canvas.toDataURL("image/png", 0.92);
          resolve(dataURL);
        } catch (err) {
          console.error("Canvas export failed, fallback to original:", err);
          resolve(null);
        }
      };

      img.onerror = () => resolve(null);
      img.src = uploadedImage;
    });
  };

  const downloadThumbnail = async () => {
    if (!uploadedImage) return;
    setIsProcessing(true);
    const edited = await createEditedImage();
    setIsProcessing(false);

    const link = document.createElement("a");
    link.download = `thumbnail-${Date.now()}.png`;
    link.href = edited || uploadedImage;
    link.click();
  };

  const aspectRatios = pageData?.aspectRatios || [
    { name: "16:9", label: "YouTube" },
    { name: "1:1", label: "Instagram" },
    { name: "9:16", label: "Reels / Shorts" },
    { name: "4:3", label: "Classic" },
  ];

  const textPresets = pageData?.textPresets || [
    { value: "top", label: "Top", icon: "⬆️" },
    { value: "center", label: "Center", icon: "⏺️" },
    { value: "bottom", label: "Bottom", icon: "⬇️" },
  ];

  const getAspectRatio = () => {
    switch (selectedRatio) {
      case "1:1":
        return 1;
      case "9:16":
        return 9 / 16;
      case "4:3":
        return 4 / 3;
      default:
        return 16 / 9;
    }
  };

  const isDark =
    typeof window !== "undefined" &&
    window.matchMedia("(prefers-color-scheme: dark)").matches;

  const styles = {
    page: {
      background: "var(--app-bg)",
      minHeight: "100vh",
      padding: isSmall ? "12px 10px" : "20px 18px",
    },
    headerCard: {
      background: "var(--surface-bg)",
      borderRadius: 20,
      padding: isSmall ? 14 : 18,
      border: "1px solid var(--border-color)",
      boxShadow: "0 14px 35px rgba(148,163,184,0.35)",
      marginBottom: isSmall ? 14 : 22,
      display: "flex",
      flexDirection: isSmall ? "column" : "row",
      alignItems: isSmall ? "flex-start" : "center",
      gap: isSmall ? 10 : 18,
    },
    headerIconWrap: {
      width: isSmall ? 46 : 52,
      height: isSmall ? 46 : 52,
      borderRadius: 16,
      background:
        "conic-gradient(from 160deg, #4f46e5, #6366f1, #22c55e, #ec4899, #4f46e5)",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      fontSize: isSmall ? 22 : 24,
      color: "#ffffff",
      boxShadow: "0 16px 40px rgba(79,70,229,0.45)",
      flexShrink: 0,
    },
    headerText: { flex: 1 },
    headerTitle: {
      margin: 0,
      fontSize: isSmall ? 18 : 22,
      fontWeight: 700,
      letterSpacing: "-0.03em",
      color: "var(--text-main)",
    },
    headerSubtitle: {
      marginTop: 4,
      fontSize: isSmall ? 12 : 13,
      color: "var(--text-muted)",
      maxWidth: 520,
    },
    headerStats: {
      display: "flex",
      gap: 10,
      marginTop: isSmall ? 12 : 0,
      flexWrap: "wrap",
    },
    statChip: {
      minWidth: 90,
      borderRadius: 999,
      background: "var(--surface-bg)",
      border: "1px solid var(--border-color)",
      padding: "6px 10px",
      fontSize: 11,
      display: "flex",
      flexDirection: "column",
      lineHeight: 1.3,
    },
    statLabel: { color: "var(--text-muted)" },
    statValue: { fontSize: 14, fontWeight: 600 },
    layout: {
      display: "grid",
      gridTemplateColumns: isSmall || screenSize === "md" ? "1fr" : "360px 1.4fr",
      gap: isSmall ? 12 : 18,
      alignItems: "flex-start",
    },
    card: {
      background: "var(--surface-bg)",
      borderRadius: 18,
      padding: isSmall ? 12 : 16,
      boxShadow: "0 12px 30px rgba(148,163,184,0.28)",
      border: "1px solid var(--border-color)",
      color: "var(--text-main)",
    },
    cardTitle: {
      margin: 0,
      marginBottom: 12,
      fontSize: isSmall ? 14 : 16,
      fontWeight: 600,
      color: "var(--text-main)",
    },
    label: {
      display: "block",
      fontSize: 12,
      fontWeight: 600,
      color: "var(--text-muted)",
      marginBottom: 6,
    },
    textInput: {
      width: "100%",
      padding: 10,
      borderRadius: 12,
      border: "1px solid var(--border-color)",
      fontSize: 13,
      outline: "none",
      transition: "border-color 0.2s ease, box-shadow 0.2s ease",
      background: "var(--surface-bg)",
      color: "var(--text-main)",
    },
    row: { display: "flex", gap: 10, flexWrap: "wrap" },
    colorInput: {
      width: "100%",
      height: 42,
      borderRadius: 12,
      border: "1px solid var(--border-color)",
      cursor: "pointer",
      padding: 2,
      boxSizing: "border-box",
      background: "var(--surface-bg)",
    },
    slider: { width: "100%" },
    presetBtn: {
      flex: 1,
      padding: 8,
      borderRadius: 12,
      border: "1px solid var(--border-color)",
      fontSize: 11,
      background: "var(--surface-bg)",
      cursor: "pointer",
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      gap: 2,
      transition: "all 0.2s ease",
      minHeight: 54,
      color: "var(--text-main)",
    },
    uploadBox: {
      width: "100%",
      borderRadius: 14,
      border: isDragOver ? "2px solid #6366f1" : "2px dashed var(--border-color)",
      background: isDragOver ? "#eef2ff" : "var(--surface-bg)",
      padding: isSmall ? 16 : 18,
      textAlign: "center",
      cursor: isProcessing ? "not-allowed" : "pointer",
      transition: "all 0.2s ease",
      color: "var(--text-main)",
    },
    uploadTitle: {
      marginTop: 4,
      marginBottom: 2,
      fontWeight: 600,
      fontSize: 13,
      color: "var(--text-main)",
    },
    uploadSub: { fontSize: 11, color: "var(--text-muted)" },
    aiButton: {
      width: "100%",
      marginTop: 10,
      borderRadius: 999,
      padding: 10,
      border: "none",
      fontWeight: 600,
      fontSize: 13,
      cursor:
        isGenerating || (user && user.credits < 3) ? "not-allowed" : "pointer",
      color: "#ffffff",
      background:
        isGenerating || (user && user.credits < 3)
          ? "#94a3b8"
          : "linear-gradient(135deg, #6366f1, #ec4899)",
      boxShadow: "0 12px 30px rgba(79,70,229,0.4)",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      gap: 6,
    },
    previewCard: {
      background: "var(--surface-bg)",
      borderRadius: 18,
      padding: isSmall ? 12 : 16,
      boxShadow: "0 16px 40px rgba(148,163,184,0.45)",
      border: "1px solid var(--border-color)",
      color: "var(--text-main)",
    },
    previewHeader: {
      display: "flex",
      alignItems: "center",
      justifyContent: "space-between",
      gap: 12,
      flexWrap: "wrap",
    },
    downloadBtn: {
      borderRadius: 999,
      padding: "7px 14px",
      border: "none",
      fontSize: 12,
      fontWeight: 600,
      background: "linear-gradient(135deg, #22c55e, #4ade80)",
      color: "#065f46",
      cursor: isProcessing ? "not-allowed" : "pointer",
      opacity: isProcessing ? 0.6 : 1,
      boxShadow: "0 10px 24px rgba(22,163,74,0.4)",
    },
    canvasWrap: {
      marginTop: 6,
      borderRadius: 16,
      background: "var(--canvas-wrap-bg)",
      border: "1px solid var(--border-color)",
      padding: 6,
    },
    canvas: {
      aspectRatio: getAspectRatio(),
      borderRadius: 12,
      overflow: "hidden",
      position: "relative",
      background: "var(--canvas-bg)",
      width: "100%",
      minHeight: isSmall ? 160 : 220,
      touchAction: "none",
    },
    overlayText: {
      position: "absolute",
      left: `${textPosition.x}%`,
      top: `${textPosition.y}%`,
      transform: "translate(-50%, -50%)",
      cursor: isDraggingText ? "grabbing" : "grab",
      fontSize: isSmall
        ? `${Math.max(fontSize * 0.6, 14)}px`
        : `${fontSize}px`,
      textAlign: "center",
      padding: isSmall ? "6px 14px" : "10px 20px",
      borderRadius: 14,
      color: textColor,
      backgroundColor: `${bgColor}f5`,
      textShadow: `0 2px 6px rgba(15,23,42,${shadowIntensity / 100})`,
      margin: 0,
      maxWidth: "90%",
      lineHeight: 1.2,
      boxShadow: "0 10px 30px rgba(15,23,42,0.35)",
      wordBreak: "break-word",
      hyphens: "auto",
    },
    aspectRow: {
      display: "flex",
      flexWrap: "wrap",
      gap: 8,
      marginTop: 10,
    },
    aspectBtn: {
      flex: isSmall ? "1 1 45%" : "0 0 auto",
      padding: "6px 10px",
      borderRadius: 999,
      border: "1px solid var(--border-color)",
      background: "var(--surface-bg)",
      fontSize: 11,
      cursor: "pointer",
      display: "flex",
      alignItems: "center",
      justifyContent: "space-between",
      gap: 4,
      color: "var(--text-main)",
    },
  };

  if (!pageData) {
    return <div>Loading...</div>;
  }

  return (
    <DashboardLayout>
      <div style={styles.page}>
        <section style={styles.headerCard}>
          <div style={styles.headerIconWrap}>🎨</div>
          <div style={styles.headerText}>
            <h1 style={styles.headerTitle}>{pageData.pageTitle}</h1>
            <p style={styles.headerSubtitle}>{pageData.pageSubtitle}</p>
          </div>
          <div style={styles.headerStats}>
            <div style={styles.statChip}>
              <span style={styles.statLabel}>{pageData.creditsLabel}</span>
              <span style={{ ...styles.statValue, color: "#6366f1" }}>
                {user ? user.credits : 0}
              </span>
            </div>
            <div style={styles.statChip}>
              <span style={styles.statLabel}>{pageData.maxExportLabel}</span>
              <span style={{ ...styles.statValue, color: "#16a34a" }}>
                {pageData.maxExportValue}
              </span>
            </div>
            <div style={styles.statChip}>
              <span style={styles.statLabel}>{pageData.formatsLabel}</span>
              <span style={{ ...styles.statValue, color: "#f97316" }}>
                {pageData.formatsValue}
              </span>
            </div>
          </div>
        </section>

        <section style={styles.layout}>
          <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
            <div style={styles.card}>
              <h2 style={styles.cardTitle}>{pageData.imageSectionTitle}</h2>

              <button
                type="button"
                disabled={isProcessing}
                onClick={() => !isProcessing && fileInputRef.current?.click()}
                style={styles.uploadBox}
                onDragOver={handleDragOver}
                onDragEnter={handleDragOver}
                onDragLeave={handleDragLeave}
                onDrop={handleDrop}
              >
                <div style={{ pointerEvents: "none" }}>
                  <div style={{ fontSize: 26, opacity: 0.8 }}>
                    {isProcessing ? "⏳" : isDragOver ? "📩" : <ImagePlus size={20} />}
                  </div>
                  <div style={styles.uploadTitle}>
                    {isProcessing
                      ? pageData.processingText
                      : isDragOver
                      ? pageData.dropText
                      : pageData.uploadTitle}
                  </div>
                  <div style={styles.uploadSub}>{pageData.uploadSubtitle}</div>
                </div>
              </button>

              <button
                type="button"
                onClick={generateThumbnail}
                disabled={isGenerating || (user && user.credits < 3)}
                style={styles.aiButton}
              >
                {isGenerating ? (
                  <>
                    <span
                      style={{
                        width: 14,
                        height: 14,
                        borderRadius: 999,
                        border: "2px solid rgba(255,255,255,0.4)",
                        borderTop: "2px solid #fff",
                        animation: "spin 1s linear infinite",
                      }}
                    />
                    {pageData.generatingButtonText}
                  </>
                ) : (
                  <>
                    {pageData.aiGenerateButtonText}
                    {!isSmall && ` (${pageData.aiGenerateCostText})`}
                  </>
                )}
              </button>

              {user && user.credits < 3 && (
                <div
                  style={{
                    marginTop: 10,
                    borderRadius: 12,
                    padding: 8,
                    background: "#fef2f2",
                    fontSize: 11,
                    color: "#b91c1c",
                  }}
                >
                  {pageData.insufficientCreditsText}{" "}
                  <a
                    href={pageData.upgradeLinkHref}
                    style={{ color: "#2563eb", textDecoration: "underline" }}
                  >
                    {pageData.upgradeLinkText}
                  </a>
                </div>
              )}

              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                onChange={handleFileUpload}
                style={{ display: "none" }}
              />
            </div>

            <div style={styles.card}>
              <h2 style={styles.cardTitle}>{pageData.textSectionTitle}</h2>

              <div style={{ marginBottom: 12 }}>
                <label style={styles.label}>{pageData.headlineLabel}</label>
                <input
                  type="text"
                  value={thumbnailText}
                  onChange={(e) => setThumbnailText(e.target.value)}
                  placeholder={pageData.headlinePlaceholder}
                  style={styles.textInput}
                  onFocus={(e) => {
                    e.target.style.borderColor = "#6366f1";
                    e.target.style.boxShadow =
                      "0 0 0 1px rgba(99,102,241,0.7)";
                  }}
                  onBlur={(e) => {
                    e.target.style.borderColor = "var(--border-color)";
                    e.target.style.boxShadow = "none";
                  }}
                />
              </div>

              <div style={{ ...styles.row, marginBottom: 12 }}>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <label style={styles.label}>{pageData.textColorLabel}</label>
                  <input
                    type="color"
                    value={textColor}
                    onChange={(e) => setTextColor(e.target.value)}
                    style={styles.colorInput}
                  />
                </div>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <label style={styles.label}>{pageData.backgroundPillLabel}</label>
                  <input
                    type="color"
                    value={bgColor}
                    onChange={(e) => setBgColor(e.target.value)}
                    style={styles.colorInput}
                  />
                </div>
              </div>

              <div style={{ marginBottom: 12 }}>
                <label style={styles.label}>
                  {pageData.fontSizeLabel}: {fontSize}px
                </label>
                <input
                  type="range"
                  min="18"
                  max="72"
                  value={fontSize}
                  onChange={(e) => setFontSize(e.target.value)}
                  style={styles.slider}
                />
              </div>

              <div style={{ marginBottom: 12 }}>
                <label style={styles.label}>
                  {pageData.shadowLabel}: {shadowIntensity}%
                </label>
                <input
                  type="range"
                  min="0"
                  max="100"
                  value={shadowIntensity}
                  onChange={(e) => setShadowIntensity(e.target.value)}
                  style={styles.slider}
                />
              </div>

              <div>
                <label style={styles.label}>{pageData.quickPositionLabel}</label>
                <div style={styles.row}>
                  {textPresets.map((p) => (
                    <button
                      key={p.value}
                      type="button"
                      onClick={() => {
                        setTextAnchor(p.value);
                        if (p.value === "top") setTextPosition({ x: 50, y: 20 });
                        else if (p.value === "center") setTextPosition({ x: 50, y: 50 });
                        else setTextPosition({ x: 50, y: 80 });
                      }}
                      style={{
                        ...styles.presetBtn,
                        borderColor:
                          textAnchor === p.value ? "#6366f1" : "var(--border-color)",
                        background:
                          textAnchor === p.value ? "#eef2ff" : "var(--surface-bg)",
                        color:
                          textAnchor === p.value ? "#111827" : "var(--text-main)",
                      }}
                    >
                      <span>{p.icon}</span>
                      <span>{p.label}</span>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div style={styles.previewCard}>
            <div style={styles.previewHeader}>
              <div>
                <h2
                  style={{
                    margin: 0,
                    fontSize: 14,
                    fontWeight: 600,
                    color: "var(--text-main)",
                  }}
                >
                  {pageData.previewSectionTitle}
                </h2>
                <p
                  style={{
                    margin: 0,
                    marginTop: 4,
                    fontSize: 11,
                    color: "var(--text-muted)",
                  }}
                >
                  {pageData.previewSubtitle}
                </p>
              </div>

              {uploadedImage && (
                <button
                  type="button"
                  onClick={downloadThumbnail}
                  disabled={isProcessing}
                  style={styles.downloadBtn}
                >
                  {isProcessing
                    ? pageData.processingDownloadText
                    : pageData.downloadButtonText}
                </button>
              )}
            </div>

            <div style={styles.canvasWrap}>
              <div
                ref={canvasRef}
                style={styles.canvas}
                onPointerMove={handleCanvasPointerMove}
                onPointerUp={handleCanvasPointerUp}
                onPointerLeave={handleCanvasPointerUp}
              >
                {uploadedImage ? (
                  <>
                    <img
                      src={uploadedImage}
                      alt="Thumbnail preview"
                      style={{
                        width: "100%",
                        height: "100%",
                        objectFit: "cover",
                      }}
                    />
                    {thumbnailText.trim() && (
                      <h3
                        style={styles.overlayText}
                        onPointerDown={handleTextPointerDown}
                      >
                        {thumbnailText}
                      </h3>
                    )}
                  </>
                ) : (
                  <div
                    style={{
                      width: "100%",
                      height: "100%",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      flexDirection: "column",
                      gap: 6,
                      color: "var(--text-muted)",
                    }}
                  >
                    <div style={{ fontSize: 34, opacity: 0.4 }}>🖼️</div>
                    <div style={{ fontSize: 13, fontWeight: 600 }}>
                      {pageData.emptyPreviewTitle}
                    </div>
                    <div style={{ fontSize: 11 }}>
                      {pageData.emptyPreviewSubtitle}
                    </div>
                  </div>
                )}
              </div>
            </div>

            <div>
              <label style={{ ...styles.label, marginTop: 10 }}>
                {pageData.aspectRatioLabel}
              </label>

              <div style={styles.aspectRow}>
                {aspectRatios.map((r) => (
                  <button
                    key={r.name}
                    type="button"
                    onClick={() => setSelectedRatio(r.name)}
                    style={{
                      ...styles.aspectBtn,
                      borderColor:
                        selectedRatio === r.name
                          ? "#6366f1"
                          : isDark
                          ? "#374151"
                          : "#e5e7eb",
                      background:
                        selectedRatio === r.name
                          ? isDark
                            ? "#312e81"
                            : "#eef2ff"
                          : isDark
                          ? "#1f2937"
                          : "#ffffff",
                      color: isDark ? "#f3f4f6" : "#111827",
                    }}
                  >
                    <span>{r.name}</span>
                    <span
                      style={{
                        fontSize: 10,
                        color: isDark ? "#9ca3af" : "#6b7280",
                      }}
                    >
                      {r.label}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </section>
      </div>

      <style jsx>{`
        @keyframes spin {
          0% {
            transform: rotate(0deg);
          }
          100% {
            transform: rotate(360deg);
          }
        }
      `}</style>
    </DashboardLayout>
  );
};

export default ThumbnailEditor;