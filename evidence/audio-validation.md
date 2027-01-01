# Soundtrack validation

Each individual episode pairs its complete studio picture with the approved 16-second synthesized score. The factory prologue uses its complete 16-second score. The widescreen season montage retains its approved 122.75-second mix. Every MP4 decoded with one video stream and one stereo audio stream. Encoded audio was compared with a fresh AAC encode of each corresponding 48 kHz WAV.

| File | Seconds | End difference (ms) | Integrated loudness (LUFS) | True peak (dBTP) |
|---|---:|---:|---:|---:|
| cafeteria.mp4 | 16 | 0.0 | -16.9 | -2.4 |
| codex-audit.mp4 | 16 | 0.0 | -16.0 | -3.7 |
| december-review.mp4 | 16 | 0.0 | -17.0 | -3.1 |
| factory.mp4 | 16 | 0.0 | -15.8 | -2.2 |
| new-year-party.mp4 | 16 | 0.0 | -16.3 | -2.4 |
| night-shift.mp4 | 16 | 0.0 | -15.9 | -3.4 |
| release-day.mp4 | 16 | 0.0 | -16.5 | -2.4 |
| research-lab.mp4 | 16 | 0.0 | -15.8 | -2.6 |
| riskguard-office.mp4 | 16 | 0.0 | -16.8 | -3.6 |
| the-robot-chronicles.mp4 | 122.75 | 0.0 | -17.3 | -2.6 |

The eight episodes each contain 384 video frames at 24 fps. Video and audio packet end times agree. The loudness and true-peak figures are FFmpeg EBU R128 measurements of the decoded files.

[Reproduce the soundtrack checks](../production/audio/README.md) · [Picture and provenance review](media-review.md)
