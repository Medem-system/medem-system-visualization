"""Render nine original scene scores and a continuous season from oscillators and seeded noise."""
import argparse
from dataclasses import dataclass
from pathlib import Path
import wave

import numpy as np

RATE = 48000
TAU = 2 * np.pi
DURATION = 16
OVERLAP = .75


@dataclass(frozen=True)
class Score:
    bpm: int
    bass: tuple
    intervals: tuple
    rhythm: tuple
    harmony: tuple
    instrument: str
    meter: int
    swing: float


# Pitch material is in semitones. Rhythmic cells use beat positions within a bar.
SCORES = {
    'factory': Score(126, (41, 46, 44, 48), (7, 12, 3, 10, 5), (0, .75, 1.5, 2.5, 3.25), (0, 3, 7), 'brass', 4, 0),
    'night-shift': Score(89, (45, 50, 42, 47), (12, 7, 2, 15, 5), (.5, 1.75, 2.5), (0, 3, 9), 'bell', 3, .07),
    'riskguard-office': Score(108, (38, 43, 41, 45), (3, 7, 0, 10, 5), (0, .75, 1, 1.5), (0, 3, 7), 'reed', 2, 0),
    'december-review': Score(100, (43, 40, 45, 38), (4, 9, 2, 7, 11), (.25, 1, 2.25), (0, 4, 9), 'pluck', 3, .04),
    'research-lab': Score(113, (42, 47, 49, 44), (6, 14, 9, 4, 11), (0, .5, 1.25, 2.5, 3.75), (0, 4, 11), 'glass', 4, 0),
    'codex-audit': Score(94, (40, 45, 43, 47), (10, 3, 7, 2, 9), (.5, 1.5, 2.25, 3.5), (0, 3, 10), 'reed', 4, .14),
    'new-year-party': Score(131, (46, 43, 48, 41), (4, 7, 14, 9, 11), (0, .5, 1.75, 2.5, 3), (0, 4, 7, 9), 'glass', 4, 0),
    'release-day': Score(122, (41, 48, 46, 43), (7, 9, 16, 12, 4), (.25, 1, 1.75, 2.75, 3.5), (0, 4, 7), 'brass', 4, 0),
    'cafeteria': Score(103, (44, 49, 46, 51), (4, 10, 7, 14, 9), (.5, 1.25, 2.5, 3.5), (0, 4, 10, 14), 'keys', 4, .16),
}

# Fundamental, pitch contour, syllable duration, modulation index, tremolo speed.
VOICES = {
    'Radar': (440, (1, 1.48, 1.27), .105, 1.9, 13),
    'RiskGuard': (105, (1.19, .96, .81), .215, 2.5, 20),
    'Professor': (204, (.9, 1.1, 1.03), .29, .65, 4),
    'Dispatcher': (330, (1.19, .96, 1.4, 1.28), .067, 2.3, 18),
    'Copy': (395, (1.18, 1.18, .86, .86), .091, 1.3, 16),
    'Recorder': (157, (1, 1.02, .91), .23, .42, 6),
    'Codex': (223, (1.05, 1.05, .83), .136, 1.05, 9),
}
# Times refer to the untrimmed studio episode, in seconds.
CUES = {
    'factory': [(2.4,'gear'),(3.35,'Recorder'),(5.1,'click'),(6.6,'Dispatcher'),(10,'success'),(14,'coin')],
    'night-shift': [(1.8,'keys'),(4,'ping'),(4.5,'Radar'),(6.6,'step'),(8.15,'Recorder'),(13.45,'coin')],
    'riskguard-office': [(1.6,'step'),(3.55,'paper'),(4.3,'RiskGuard'),(5.35,'click'),(7.1,'stamp'),(8.18,'success'),(13.4,'coin')],
    'december-review': [(1.8,'paper'),(4.1,'Professor'),(6.25,'Recorder'),(8,'paper'),(12.45,'cheer'),(14.2,'coin')],
    'research-lab': [(1.18,'keys'),(3.05,'drop'),(4,'drop'),(5.15,'Professor'),(7.1,'bubble'),(9,'Radar'),(11.8,'success')],
    'codex-audit': [(1.45,'paper'),(3.7,'Codex'),(5.4,'keys'),(7.05,'step'),(8.45,'Dispatcher'),(12.45,'stamp'),(14.05,'coin')],
    'new-year-party': [(1.6,'glass'),(3.65,'Copy'),(6.1,'chime'),(7.2,'pop'),(7.9,'pop'),(10.3,'cheer'),(14.1,'coin')],
    'release-day': [(1.6,'keys'),(3.45,'click'),(4.1,'Dispatcher'),(5.35,'success'),(7.6,'gear'),(10,'Recorder'),(12.3,'cheer')],
    'cafeteria': [(1.2,'pour'),(3.1,'glass'),(4.65,'paper'),(5.8,'Copy'),(7.8,'pour'),(9.45,'glass'),(11.15,'cheer'),(13.6,'coin')],
}


def clock(duration):
    return np.arange(round(duration * RATE)) / RATE


def envelope(t, attack=.008, release=.025):
    return np.minimum(1, t / attack) * np.minimum(1, (len(t) / RATE - t) / release)


def note(pitch, duration, instrument):
    t = clock(duration)
    freq = 440 * 2 ** ((pitch - 69) / 12)
    ph = TAU * freq * t
    weights = {'bass': (1,.26,.09), 'keys': (1,.32,.13), 'reed': (1,.06,.36),
               'pluck': (1,.48,.21), 'brass': (.75,.56,.31), 'glass': (1,.12,.02),
               'bell': (1,.14,.05)}
    a,b,c = weights[instrument]
    body = a*np.sin(ph) + b*np.sin(2*ph) + c*np.sin(3*ph)
    if instrument in ('bell','glass','keys'):
        body += .31*np.sin(ph*(2.72 if instrument=='glass' else 3.02))*np.exp(-7*t)
    attack = .035 if instrument in ('brass','reed') else .006
    return body * envelope(t,attack) * np.exp(-t*(5 if instrument in ('pluck','bell','keys') else 2.4))


class Mix:
    def __init__(self, seed):
        self.samples = np.zeros((RATE*DURATION, 2))
        self.rng = np.random.default_rng(seed)

    def put(self, sound, at, level, pan=0):
        i = round(at*RATE)
        n = min(len(sound),len(self.samples)-i)
        if n>0:
            gains = np.sqrt([(1-pan)/2,(1+pan)/2])
            self.samples[i:i+n] += sound[:n,None]*level*gains

    def noise(self, duration, decay):
        t = clock(duration)
        noise = self.rng.normal(0,.40,len(t))
        return np.diff(noise,prepend=0)*np.exp(-decay*t)*envelope(t,.001,.012)


def arrange(mix, score):
    beat = 60/score.bpm
    for bar in range(int(DURATION/(beat*score.meter))+1):
        start = bar*score.meter*beat
        root = score.bass[bar%len(score.bass)]
        for k in range(score.meter):
            at = start+k*beat
            mix.put(note(root+(7 if k%2 else 0),beat*.72,'bass'),at,.19,-.08)
            t = clock(.16)
            drum = np.sin(TAU*(44*t+2.8*(1-np.exp(-24*t))))*np.exp(-24*t)*envelope(t,.002)
            mix.put(drum if k%2==0 else mix.noise(.17,25),at,.16)
            mix.put(mix.noise(.082,52),at+(.5+score.swing)*beat,.046,.53)
        for step in (0, score.meter/2):
            for idx,degree in enumerate(score.harmony):
                mix.put(note(root+12+degree,.42,'keys'),start+(step+.15)*beat+.011*idx,.055,-.36)
        for j,pos in enumerate(score.rhythm):
            interval = score.intervals[(j+bar*2)%len(score.intervals)]
            dur = beat*(.72 if j==len(score.rhythm)-1 else .34)
            at = start+(pos+(score.swing if pos%1==.5 else 0))*beat
            lead = note(root+24+interval,dur,score.instrument)
            mix.put(lead,at,.17,.22)
            mix.put(lead,at+.108,.026,-.42)


def speak(mix, who, at):
    base, contour, syllable, index, flutter = VOICES[who]
    for j,ratio in enumerate(contour):
        t = clock(syllable)
        sweep = (ratio-1)*.48+.12*np.cos(np.pi*t/syllable)
        phase = TAU*np.cumsum(base*ratio*(1+sweep+.015*np.sin(TAU*flutter*t)))/RATE
        body = np.sin(phase+index*np.sin(phase*1.52))+.24*np.sin(2*phase)
        body *= (.77+.23*np.cos(TAU*flutter*t))*envelope(t,.016,.027)
        mix.put(body,at+j*(syllable+.026),.27,(-.23 if j%2==0 else .19))


def effect(mix, kind, at):
    if kind in ('coin','glass','chime','drop','bubble','ping','success'):
        notes = {'coin':(1720,2290,1850),'glass':(1120,1670),'chime':(738,1114,1400),
                 'drop':(940,),'bubble':(370,570,442),'ping':(820,1205),'success':(650,923,1211)}
        for j,hz in enumerate(notes[kind]):
            t = clock(.34)
            wavelet=np.sin(TAU*(hz*t+(.9 if kind in ('drop','bubble') else .02)*(1-np.exp(-25*t))))
            wavelet+=.32*np.sin(TAU*hz*2.39*t)
            mix.put(wavelet*np.exp(-11*t)*envelope(t,.002),at+.092*j,.17,.22-j*.12)
    elif kind=='cheer':
        for j,who in enumerate(('Radar','Copy','Dispatcher')):
            speak(mix,who,at+.23*j)
    elif kind in ('paper','pour'):
        t=clock(.86)
        texture=mix.noise(.86,1.8)*(.25+.75*np.sin(TAU*(8*t+2*t*t))**2)
        mix.put(texture,at,.15,-.3)
        if kind=='pour':
            for j in range(7):
                mix.put(note(74+j%4,.07,'glass'),at+.084*j,.055,.12)
    else:
        count,gap,hz={'gear':(15,.061,137),'click':(2,.065,740),'keys':(9,.079,440),
                      'step':(4,.155,94),'stamp':(1,.1,78),'pop':(1,.1,280)}[kind]
        for j in range(count):
            t=clock(.12)
            hit=np.sin(TAU*hz*(1+.07*(j%3))*t)*np.exp(-36*t)+mix.noise(.12,50)
            mix.put(hit*envelope(t,.001,.01),at+j*gap,.19,.3*np.sin(j))


def render_scene(name):
    mix=Mix(3109+list(SCORES).index(name))
    arrange(mix,SCORES[name])
    for at,cue in CUES[name]:
        if cue in VOICES:
            speak(mix,cue,at)
        else:
            effect(mix,cue,at)
    data=mix.samples
    data += np.pad(data[:-4320,::-1],((4320,0),(0,0)))*.065
    return data*envelope(clock(DURATION),.06,.16)[:,None]


def save(path, audio):
    rms = np.sqrt(np.mean(audio**2))
    gain=min(.124/max(rms,1e-8),.76/max(np.abs(audio).max(),1e-8))
    pcm=np.rint(audio*gain*32767).astype('<i2')
    with wave.open(str(path),'wb') as f:
        f.setparams((2,2,RATE,0,'NONE',''))
        f.writeframes(pcm.tobytes())


def render(output):
    output.mkdir(parents=True,exist_ok=True)
    season=np.zeros((round(122.75*RATE),2))
    for index,name in enumerate(SCORES):
        audio=render_scene(name)
        individual = audio if index else audio[2*RATE:8*RATE]*envelope(clock(6),.04,.10)[:,None]
        save(output/(name+'.wav'),individual)
        if index:
            start=round((index-1)*(DURATION-OVERLAP)*RATE)
            ramp=np.linspace(0,1,round(OVERLAP*RATE))[:,None]
            if index>1:
                audio[:len(ramp)]*=ramp
            if index<8:
                audio[-len(ramp):]*=1-ramp
            season[start:start+len(audio)]+=audio
    save(output/'the-robot-chronicles.wav',season)


if __name__=='__main__':
    parser=argparse.ArgumentParser(description=__doc__)
    parser.add_argument('output',type=Path)
    render(parser.parse_args().output)
