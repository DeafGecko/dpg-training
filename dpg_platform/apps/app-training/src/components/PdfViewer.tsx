import { useEffect, useRef, useState } from "react";
import {
  ActivityIndicator,
  Linking,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

// pdf.js is loaded from a CDN at runtime (web only). The 3.x UMD build exposes
// window.pdfjsLib and avoids bundling pdf.js's ESM/worker files through Metro.
const PDFJS_VERSION = "3.11.174";
const PDFJS_BASE = `https://cdn.jsdelivr.net/npm/pdfjs-dist@${PDFJS_VERSION}/build`;

let pdfjsPromise: Promise<any> | null = null;

function loadPdfJs(): Promise<any> {
  if (pdfjsPromise) return pdfjsPromise;
  pdfjsPromise = new Promise((resolve, reject) => {
    const w = window as any;
    if (w.pdfjsLib) return resolve(w.pdfjsLib);
    const script = document.createElement("script");
    script.src = `${PDFJS_BASE}/pdf.min.js`;
    script.async = true;
    script.onload = () => {
      const lib = w.pdfjsLib;
      if (!lib) return reject(new Error("pdf.js failed to load"));
      lib.GlobalWorkerOptions.workerSrc = `${PDFJS_BASE}/pdf.worker.min.js`;
      resolve(lib);
    };
    script.onerror = () => {
      pdfjsPromise = null;
      reject(new Error("pdf.js failed to load"));
    };
    document.head.appendChild(script);
  });
  return pdfjsPromise;
}

// Dropbox share links (www.dropbox.com) redirect without CORS headers, so the
// browser can't fetch them. The dl.dropboxusercontent.com host serves the file
// directly with CORS enabled.
export function toDirectPdfUrl(url: string): string {
  const trimmed = url.trim();
  if (!trimmed.includes("dropbox.com")) return trimmed;
  try {
    const u = new URL(trimmed);
    u.hostname = "dl.dropboxusercontent.com";
    u.searchParams.delete("dl");
    u.searchParams.delete("raw");
    return u.toString();
  } catch {
    return trimmed;
  }
}

// Draws one PDF page into a canvas, scaled to fit maxWidth x maxHeight.
function PdfPage({
  doc,
  pageNumber,
  maxWidth,
  maxHeight,
}: {
  doc: any;
  pageNumber: number;
  maxWidth: number;
  maxHeight: number;
}) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    if (!doc || !canvasRef.current || !maxWidth || !maxHeight) return;
    let cancelled = false;
    let renderTask: any = null;

    doc.getPage(pageNumber).then((pdfPage: any) => {
      if (cancelled || !canvasRef.current) return;
      const base = pdfPage.getViewport({ scale: 1 });
      const fit = Math.min(maxWidth / base.width, maxHeight / base.height);
      const dpr = window.devicePixelRatio || 1;
      const viewport = pdfPage.getViewport({ scale: fit * dpr });

      const canvas = canvasRef.current;
      canvas.width = Math.floor(viewport.width);
      canvas.height = Math.floor(viewport.height);
      canvas.style.width = `${Math.floor(viewport.width / dpr)}px`;
      canvas.style.height = `${Math.floor(viewport.height / dpr)}px`;

      const ctx = canvas.getContext("2d");
      if (!ctx) return;
      renderTask = pdfPage.render({ canvasContext: ctx, viewport });
      renderTask.promise.catch(() => {});
    });

    return () => {
      cancelled = true;
      renderTask?.cancel?.();
    };
  }, [doc, pageNumber, maxWidth, maxHeight]);

  // @ts-ignore — canvas is web-only
  return <canvas ref={canvasRef} style={{ backgroundColor: "#fff" }} />;
}

const SCROLL_PADDING = 12;
const SCROLL_MAX_PAGE_WIDTH = 1000;

// layout "paged": one page at a time with previous/next arrows.
// layout "scroll": every page stacked in a vertical scroll, no arrows.
export default function PdfViewer({
  url,
  layout = "paged",
}: {
  url: string;
  layout?: "paged" | "scroll";
}) {
  const isWeb = typeof document !== "undefined";
  const [doc, setDoc] = useState<any>(null);
  const [page, setPage] = useState(1);
  const [status, setStatus] = useState<"loading" | "ready" | "error">(
    "loading",
  );
  const [size, setSize] = useState({ width: 0, height: 0 });

  // Load the document whenever the URL changes.
  useEffect(() => {
    if (!isWeb) return;
    let cancelled = false;
    let loadingTask: any = null;
    setDoc(null);
    setPage(1);
    setStatus("loading");

    loadPdfJs()
      .then((pdfjs) => {
        if (cancelled) return;
        loadingTask = pdfjs.getDocument(toDirectPdfUrl(url));
        return loadingTask.promise;
      })
      .then((pdf) => {
        if (cancelled || !pdf) return;
        setDoc(pdf);
        setStatus("ready");
      })
      .catch(() => {
        if (!cancelled) setStatus("error");
      });

    return () => {
      cancelled = true;
      loadingTask?.destroy?.();
    };
  }, [url, isWeb]);

  const numPages = doc?.numPages ?? 0;
  const canPrev = page > 1;
  const canNext = page < numPages;

  // Native: no pdf.js, so offer to open the PDF in the system viewer.
  if (!isWeb) {
    return (
      <View style={styles.center}>
        <TouchableOpacity
          style={styles.openBtn}
          onPress={() => Linking.openURL(url)}
        >
          <Text style={styles.openBtnText}>Open PDF</Text>
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <View
      style={styles.container}
      onLayout={(e) => {
        const { width, height } = e.nativeEvent.layout;
        setSize({ width, height });
      }}
    >
      {status === "ready" && layout === "paged" && (
        <View style={styles.center}>
          <PdfPage
            doc={doc}
            pageNumber={page}
            maxWidth={size.width}
            maxHeight={size.height}
          />
        </View>
      )}

      {status === "ready" && layout === "scroll" && (
        <ScrollView
          style={styles.scroll}
          contentContainerStyle={styles.scrollContent}
        >
          {Array.from({ length: numPages }, (_, i) => (
            <View key={i} style={styles.scrollPage}>
              <PdfPage
                doc={doc}
                pageNumber={i + 1}
                maxWidth={Math.min(
                  size.width - SCROLL_PADDING * 2,
                  SCROLL_MAX_PAGE_WIDTH,
                )}
                maxHeight={Number.POSITIVE_INFINITY}
              />
            </View>
          ))}
        </ScrollView>
      )}

      {status === "loading" && (
        <View style={styles.center}>
          <ActivityIndicator color="#fff" />
        </View>
      )}

      {status === "error" && (
        <View style={styles.center}>
          <Text style={styles.message}>Could not load this PDF.</Text>
          <TouchableOpacity
            style={styles.openBtn}
            onPress={() => window.open(url, "_blank")}
          >
            <Text style={styles.openBtnText}>Open PDF</Text>
          </TouchableOpacity>
        </View>
      )}

      {status === "ready" && layout === "paged" && numPages > 1 && (
        <>
          <TouchableOpacity
            style={[
              styles.arrowBtn,
              styles.arrowLeft,
              { opacity: canPrev ? 1 : 0.3 },
            ]}
            onPress={() => setPage((p) => p - 1)}
            disabled={!canPrev}
            accessibilityLabel="Previous page"
          >
            <Text style={styles.arrowText}>‹</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[
              styles.arrowBtn,
              styles.arrowRight,
              { opacity: canNext ? 1 : 0.3 },
            ]}
            onPress={() => setPage((p) => p + 1)}
            disabled={!canNext}
            accessibilityLabel="Next page"
          >
            <Text style={styles.arrowText}>›</Text>
          </TouchableOpacity>
        </>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    width: "100%",
    height: "100%",
  },
  center: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    justifyContent: "center",
    alignItems: "center",
  },
  scroll: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
  },
  scrollContent: {
    alignItems: "center",
    paddingVertical: SCROLL_PADDING,
  },
  scrollPage: {
    marginBottom: SCROLL_PADDING,
  },
  message: {
    color: "#fff",
    fontSize: 14,
    marginBottom: 12,
  },
  openBtn: {
    backgroundColor: "#b2a426",
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 8,
  },
  openBtnText: {
    color: "#fff",
    fontWeight: "700",
  },
  // Arrows sit on the left and right edges, centered vertically.
  arrowBtn: {
    position: "absolute",
    top: "50%",
    marginTop: -22,
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: "rgba(0,0,0,0.45)",
    justifyContent: "center",
    alignItems: "center",
  },
  arrowLeft: {
    left: 12,
  },
  arrowRight: {
    right: 12,
  },
  arrowText: {
    color: "#fff",
    fontSize: 24,
    fontWeight: "700",
    lineHeight: 28,
  },
});
