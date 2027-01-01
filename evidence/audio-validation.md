# Soundtrack validation

Each accepted picture was remuxed with an original 48 kHz stereo mix. For each file, the compressed video payload matched the accepted picture. The AAC payload matched an independent encode of the new WAV and differed from the old studio audio. All streams decoded. Times below are packet end times. AAC encoder priming is about 21 ms, less than one frame at 24 fps.

| File | Seconds | End difference (ms) | Integrated loudness (LUFS) | True peak (dBTP) |
|---|---:|---:|---:|---:|
| cafeteria.mp4 | 6.0 | 0.0 | -15.6 | -3.2 |
| codex-audit.mp4 | 6.0 | 0.0 | -16.0 | -3.8 |
| december-review.mp4 | 6.0 | 0.0 | -16.2 | -3.6 |
| factory.mp4 | 6.0 | 0.0 | -15.7 | -3.7 |
| new-year-party.mp4 | 6.0 | 0.0 | -15.9 | -2.9 |
| night-shift.mp4 | 6.0 | 0.0 | -15.9 | -3.4 |
| release-day.mp4 | 6.0 | 0.0 | -16.2 | -2.7 |
| research-lab.mp4 | 6.0 | 0.0 | -15.8 | -4.0 |
| riskguard-office.mp4 | 6.0 | 0.0 | -16.1 | -5.2 |
| the-robot-chronicles.mp4 | 122.75 | 0.0 | -17.3 | -2.6 |

FFmpeg measured decoded loudness and true peak. All measured peaks remained below full scale. Timing was checked against the accepted picture, including the season transitions and the six-second preview trims. A second render with the documented dependency versions reproduced all ten WAV files byte for byte. These are digital signal and playback checks. Listener preference and intelligibility have not been independently evaluated.

[Production source and reproduction steps](../production/audio/README.md) · [Picture and provenance review](media-review.md)
