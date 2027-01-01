"""Verify the shipped media and compare each soundtrack to a fresh AAC encode."""
import argparse
import hashlib
import json
from pathlib import Path
import subprocess
import tempfile


def file_hash(path):
    with path.open("rb") as stream:
        return hashlib.file_digest(stream, "sha256").hexdigest()


def audio_hash(ffmpeg, path):
    return subprocess.check_output([
        ffmpeg, "-nostdin", "-v", "error", "-i", str(path),
        "-map", "0:a:0", "-c", "copy", "-f", "hash", "-hash", "sha256", "-"
    ])


def verify(wavs, ffmpeg):
    root = Path(__file__).resolve().parents[2]
    registry = json.loads((root / "evidence/media-register.json").read_text())
    films = 0
    with tempfile.TemporaryDirectory() as work:
        reference = Path(work) / "reference.m4a"
        for item in registry["files"]:
            asset = root / item["file"]
            if file_hash(asset) != item["sha256"]:
                raise ValueError(f"Media checksum mismatch: {asset.name}")
            if asset.suffix != ".mp4":
                continue
            wave = wavs / (asset.stem + ".wav")
            if file_hash(wave) != item["rendered_wav_sha256"]:
                raise ValueError(f"Rendered WAV mismatch: {wave.name}")
            subprocess.run([
                ffmpeg, "-nostdin", "-v", "error", "-y", "-i", str(wave),
                "-c:a", "aac", "-b:a", "144k", str(reference)
            ], check=True)
            if audio_hash(ffmpeg, asset) != audio_hash(ffmpeg, reference):
                raise ValueError(f"Soundtrack mismatch: {asset.name}")
            films += 1
    print(f"Verified {len(registry['files'])} media files and {films} synthesized soundtracks.")


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("wavs", type=Path)
    parser.add_argument("--ffmpeg", default="ffmpeg")
    options = parser.parse_args()
    verify(options.wavs, options.ffmpeg)
