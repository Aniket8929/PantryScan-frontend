import { useState, useRef } from "react";
import BarcodeScannerComponent from "react-qr-barcode-scanner";
import { Link } from "react-router-dom";
import { useAuth } from "../hook/useAuth";

/* ─── Animations ───────────────────────────────────────────── */
const scanAnim = `
@keyframes sweep {
  0%   { top: 8%;  opacity: 0; }
  8%   { opacity: 1; }
  92%  { opacity: 1; }
  100% { top: 88%; opacity: 0; }
}
@keyframes fadeUp {
  from { opacity: 0; transform: translateY(8px); }
  to   { opacity: 1; transform: translateY(0); }
}
.animate-sweep  { animation: sweep 2.6s ease-in-out infinite; }
.animate-fadeUp { animation: fadeUp 0.3s ease both; }
`;

/* ─── Camera Scanner ───────────────────────────────────────── */
function CameraScanner({ onResult }) {
  const scannedRef = useRef(false);

  return (
    <div className="relative w-full aspect-square bg-black overflow-hidden rounded-2xl">
      {/* corners */}
      <span className="absolute top-3 left-3 w-6 h-6 border-t-2 border-l-2 border-orange-400" />
      <span className="absolute top-3 right-3 w-6 h-6 border-t-2 border-r-2 border-orange-400" />
      <span className="absolute bottom-3 left-3 w-6 h-6 border-b-2 border-l-2 border-orange-400" />
      <span className="absolute bottom-3 right-3 w-6 h-6 border-b-2 border-r-2 border-orange-400" />

      {/* scanning line */}
      <span
        className="animate-sweep absolute left-[10%] right-[10%] h-0.5"
        style={{
          background:
            "linear-gradient(90deg, transparent, #f97316, transparent)",
          boxShadow: "0 0 8px #f97316",
        }}
      />

      <BarcodeScannerComponent
        width="100%"
        height="100%"
        facingMode="environment"
        onUpdate={(_err, result) => {
          if (_err) {
            console.log("Camera Error:", _err);
            return;
          }

          // ✅ prevent duplicate scans
          if (result && !scannedRef.current) {
            scannedRef.current = true;
            onResult(result);

            setTimeout(() => {
              scannedRef.current = false;
            }, 2000);
          }
        }}
        style={{ width: "100%", height: "100%", objectFit: "cover" }}
      />
    </div>
  );
}

/* ─── Main Component ───────────────────────────────────────── */
function MyPantry() {
  const { isLoggedIn } = useAuth();

  const [lastScan, setLastScan] = useState(null);
  const [history, setHistory] = useState([]);
  const [productInfo, setProductInfo] = useState(null);

  /* ─── Fetch Product Info ───────────────────────────────── */
  const fetchProductInfo = async (code) => {
    try {
      const response = await fetch(
        `https://world.openfoodfacts.org/api/v0/product/${code}.json`
      );
      const data = await response.json();

      if (data.status === 1) {
        setProductInfo({
          name:
            data.product.product_name ||
            data.product.generic_name ||
            "Unknown Product",
          image:
            data.product.image_small_url ||
            data.product.image_url ||
            null,
        });
      } else {
        setProductInfo({ name: "Product not found", image: null });
      }
    } catch (error) {
      console.error("Error fetching product info:", error);
      setProductInfo({ name: "Error fetching product", image: null });
    }
  };

  /* ─── Handle Scan Result ───────────────────────────────── */
  const handleResult = (result) => {
    const { text } = result;

    setProductInfo(null);
    setLastScan(text);

    setHistory((prev) => [
      {
        code: text,
        time: new Date().toLocaleTimeString([], {
          hour: "2-digit",
          minute: "2-digit",
        }),
      },
      ...prev.slice(0, 4),
    ]);

    fetchProductInfo(text);
  };

  /* ── Not Logged In ── */
  if (!isLoggedIn) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-orange-50 to-orange-100 px-4">
        <div className="bg-white p-10 rounded-3xl shadow-xl text-center max-w-md w-full">
          <div className="text-5xl mb-4">🍱</div>
          <h2 className="text-2xl font-bold mb-2">
            Sign in to plan meals
          </h2>
          <p className="text-gray-500 mb-6">
            Access your Meal Planner and generate recipes from your pantry.
          </p>
          <Link
            to="/sign-in"
            className="block bg-orange-500 hover:bg-orange-600 text-white py-3 rounded-xl font-semibold transition"
          >
            Go to Sign In →
          </Link>
        </div>
      </div>
    );
  }

  /* ─── UI ───────────────────────────────────────── */
  return (
    <>
      <style>{scanAnim}</style>

      <div className="min-h-screen bg-zinc-950 text-zinc-100 px-4 py-8">
        <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Scanner */}
          <div className="bg-zinc-900 border border-zinc-800 rounded-2xl overflow-hidden">
            <div className="p-3">
              <CameraScanner onResult={handleResult} />
            </div>
            <p className="text-center text-xs text-zinc-600 py-3 border-t border-zinc-800">
              Scan barcode
            </p>
          </div>

          {/* Right Panel */}
          <div className="flex flex-col gap-6">
            {/* Last Scan */}
            <div>
              <p className="text-xs text-orange-400 mb-2">Last Scan</p>

              <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-4 text-center">
                {lastScan ? (
                  <div>
                    <p className="text-orange-400 font-bold break-all animate-fadeUp">
                      {lastScan}
                    </p>

                    {productInfo && (
                      <div className="mt-3 animate-fadeUp">
                        <p className="text-sm">{productInfo.name}</p>

                        {productInfo.image && (
                          <img
                            src={productInfo.image}
                            alt={productInfo.name}
                            className="mx-auto mt-2 w-24 h-24 object-contain rounded"
                          />
                        )}
                      </div>
                    )}
                  </div>
                ) : (
                  <p className="text-zinc-600 text-sm">
                    No scan yet
                  </p>
                )}
              </div>
            </div>

            {/* History */}
            <div>
              <div className="flex justify-between items-center mb-2">
                <p className="text-xs text-orange-400">Recent</p>
                <button
                  onClick={() => setHistory([])}
                  className="text-xs text-zinc-500 hover:text-orange-400"
                >
                  Clear
                </button>
              </div>

              <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-3">
                {history.length === 0 ? (
                  <p className="text-center text-xs text-zinc-600">
                    No scans yet
                  </p>
                ) : (
                  history.map((h, i) => (
                    <div
                      key={i}
                      className="flex justify-between text-xs border-b border-zinc-800 py-2 last:border-none"
                    >
                      <span className="text-orange-300">
                        {h.code}
                      </span>
                      <span className="text-zinc-600">
                        {h.time}
                      </span>
                    </div>
                  ))
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default MyPantry;