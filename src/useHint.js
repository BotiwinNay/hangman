import { useEffect, useState } from "react";

const API = "https://api.dictionaryapi.dev/api/v2/entries/en/";

// Fetches the definition of `word`.
// status: "loading" | "ready" | "error"
export default function useHint(word) {
  const [state, setState] = useState({ status: "loading", hint: "" });

  useEffect(() => {
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 8000);
    let ignore = false; // set on logout, new round, or StrictMode re-run

    async function load() {
      try {
        const response = await fetch(API + encodeURIComponent(word), {
          signal: controller.signal,
        });
        if (!response.ok) throw new Error(`HTTP ${response.status}`);

        const data = await response.json();
        const definition = data[0].meanings[0].definitions[0].definition;
        // Hide the answer if the definition mentions it
        const hint = definition.replace(new RegExp(word, "gi"), "_____");
        if (!ignore) setState({ status: "ready", hint });
      } catch {
        if (!ignore) setState({ status: "error", hint: "" });
      } finally {
        clearTimeout(timeout);
      }
    }
    load();

    return () => {
      ignore = true;
      clearTimeout(timeout);
      controller.abort();
    };
  }, [word]);

  const playWithoutHint = () => setState({ status: "ready", hint: "" });

  return { ...state, playWithoutHint };
}
