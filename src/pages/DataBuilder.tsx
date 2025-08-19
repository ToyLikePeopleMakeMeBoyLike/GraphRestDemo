import { useState } from 'react';
import { Clipboard, ClipboardCheck, Hammer, Loader2 } from 'lucide-react';

export default function DataBuilder() {
  const [jsonText, setJsonText] = useState<string>(JSON.stringify({ title: 'My payload', items: [{ id: 1, name: 'Item' }] }, null, 2));
  const [error, setError] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);
  const [prettifying, setPrettifying] = useState(false);

  const validate = () => {
    try {
      JSON.parse(jsonText);
      setError(null);
    } catch (e: any) {
      setError(e.message);
    }
  };

  const prettify = () => {
    setPrettifying(true);
    setTimeout(() => {
      try {
        const obj = JSON.parse(jsonText);
        setJsonText(JSON.stringify(obj, null, 2));
        setError(null);
      } catch (e: any) {
        setError(e.message);
      } finally {
        setPrettifying(false);
      }
    }, 0);
  };

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(jsonText);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch {
      // ignore
    }
  };

  return (
    <div className="space-y-6">
      <div className="bg-white rounded-xl shadow-sm border p-6">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-3">
            <div className="bg-amber-100 p-2 rounded-lg">
              <Hammer className="w-5 h-5 text-amber-600" />
            </div>
            <div>
              <h2 className="text-xl font-semibold text-gray-900">JSON Builder</h2>
              <p className="text-sm text-gray-600">Compose, validate, and copy JSON payloads</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <button onClick={validate} className="px-3 py-2 text-sm rounded-lg border hover:bg-gray-50">Validate</button>
            <button onClick={prettify} className="px-3 py-2 text-sm rounded-lg border hover:bg-gray-50">
              {prettifying ? <Loader2 className="w-4 h-4 animate-spin" /> : 'Prettify'}
            </button>
            <button onClick={copy} className="px-3 py-2 text-sm rounded-lg border hover:bg-gray-50 inline-flex items-center gap-2">
              {copied ? <ClipboardCheck className="w-4 h-4 text-green-600" /> : <Clipboard className="w-4 h-4" />} Copy
            </button>
          </div>
        </div>

        <textarea value={jsonText} onChange={(e) => setJsonText(e.target.value)} rows={18} className="w-full px-3 py-2 border border-gray-300 rounded-lg font-mono text-sm" />

        {error && (
          <div className="mt-3 text-sm text-red-700 bg-red-50 border border-red-200 rounded-lg p-3">{error}</div>
        )}
      </div>
    </div>
  );
}
