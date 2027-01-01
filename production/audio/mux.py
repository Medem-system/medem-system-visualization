"""Copy only the approved picture stream and add the freshly synthesized PCM."""
from pathlib import Path
import argparse
import subprocess
import tempfile


def rebuild(pictures, wavs, destination, ffmpeg):
    for wav in sorted(wavs.glob('*.wav')):
        rel=Path(wav.stem+'.mp4')
        if wav.stem!='the-robot-chronicles':
            rel=Path('previews')/rel
        source=pictures/rel
        target=destination/rel
        target.parent.mkdir(parents=True,exist_ok=True)
        with tempfile.TemporaryDirectory(dir=target.parent) as temp:
            encoded=Path(temp)/'mix.mp4'
            subprocess.run([ffmpeg,'-nostdin','-v','error','-y','-i',str(source),'-i',str(wav),
                            '-map','0:v:0','-map','1:a:0','-map_metadata','-1','-map_chapters','-1',
                            '-c:v','copy','-c:a','aac','-b:a','144k','-movflags','+faststart',str(encoded)],check=True)
            encoded.replace(target)


if __name__=='__main__':
    args=argparse.ArgumentParser(description=__doc__)
    for name in ('pictures','wavs','destination'):
        args.add_argument(name,type=Path)
    args.add_argument('--ffmpeg',default='ffmpeg')
    a=args.parse_args()
    rebuild(a.pictures,a.wavs,a.destination,a.ffmpeg)
