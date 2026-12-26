# Ausgelagerte Großdateien (> 100 MiB) — Beschaffung 2026-12-23

GitHub lehnt einzelne Git-Blobs oberhalb von 100 MiB (104.857.600 Bytes) ab. Zur langfristigen Archivierbarkeit ohne Git-LFS (damit plain `git clone` und GitHub-Archiv-ZIPs vollständig nutzbar bleiben) wurden exakt drei Rohvideo-Dateien aus **Batch 074** nicht als Binärblob in `acquisition-2026-12-23/evidence/` übernommen.

Alle drei zugehörigen Findings wurden in der strengen Adjudikation als **`reject` (`code: "unklar"`)** bewertet (keine Hochstufung). Für jede Datei verbleiben `info.json` (Metadaten), der direkt extrahierte MP3-Prüfclip und das `afdkompakt.de`-HTML hash-verifiziert in `acquisition-2026-12-23/evidence/`. Die vollständigen Rohdateien sind weiterhin im lokalen Beschaffungsarchiv auf `/mnt/Volume/afd-procurement-tmp/` und über Archive.org samt SHA-256 referenziert (auch in `search_log` der jeweiligen Zeile in `acquisition-2026-12-23/results/batch-074.jsonl`).

| Finding-ID | Verdict / Code | Originaldatei | Bytes | SHA-256 | Archive.org-Quelle |
| --- | --- | --- | ---: | --- | --- |
| `FIND-1394dc8896` | `reject` / `unklar` | `ia_2023-06-16_7tage-20-2023_8XND6mGP7ZE.mp4` | 117.978.715 | `07208b585c4f474b874ea5b6655e671b1e0769a923ce97c58fcc600b688d51b0` | https://archive.org/details/youtube-8XND6mGP7ZE |
| `FIND-4a21f2c432` | `reject` / `unklar` | `ia_2023-05-19_7tage-16-2023_-VqhEFae5pw.mp4` | 129.244.056 | `5e96bff887f3a0374d16ac3f91cede5a563d4c2f8507d4640cb8e3c4a743f488` | https://archive.org/details/youtube--VqhEFae5pw |
| `FIND-0f0d69fd26` | `reject` / `unklar` | `ia_2023-07-14_7tage-24-2023_fW74J_KoWuQ.webm` | 125.926.626 | `7152db27b130fa530b6cc8eeea6c8b60c46c4d59d34763337dbc9585b9f109f5` | https://archive.org/details/youtube-fW74J_KoWuQ |

Alle 2.350 in `acquisition-2026-12-23/evidence/` versionierten Dateien liegen unterhalb von 100 MiB (größte Einzeldatei: `68.5 MB`).
