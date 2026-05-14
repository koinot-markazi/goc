/* Hero text tweaks — wires size / alignment / line-height to CSS custom props */
const HERO_DEFAULTS = /*EDITMODE-BEGIN*/{
  "heroSize": 120,
  "heroAlign": "left",
  "heroLineHeightPct": 120
}/*EDITMODE-END*/;

function HeroTweaks() {
  const { TweaksPanel, TweakSection, TweakSlider, TweakRadio, useTweaks } = window;
  const [t, setTweak] = useTweaks(HERO_DEFAULTS);

  React.useEffect(() => {
    const r = document.documentElement;
    r.style.setProperty('--hero-size', t.heroSize + 'px');
    r.style.setProperty('--hero-align', t.heroAlign);
    r.style.setProperty('--hero-lh', String(t.heroLineHeightPct / 100));
  }, [t.heroSize, t.heroAlign, t.heroLineHeightPct]);

  return (
    <TweaksPanel title="Tweaks">
      <TweakSection label="Hero text">
        <TweakSlider
          label="Size"
          value={t.heroSize}
          min={48} max={200} step={4}
          unit="px"
          onChange={(v) => setTweak('heroSize', v)}
        />
        <TweakRadio
          label="Alignment"
          value={t.heroAlign}
          options={[
            { value: 'left',   label: 'Left'   },
            { value: 'center', label: 'Center' },
            { value: 'right',  label: 'Right'  },
          ]}
          onChange={(v) => setTweak('heroAlign', v)}
        />
        <TweakSlider
          label="Line height"
          value={t.heroLineHeightPct}
          min={90} max={160} step={5}
          unit="%"
          onChange={(v) => setTweak('heroLineHeightPct', v)}
        />
      </TweakSection>
    </TweaksPanel>
  );
}

const __heroTweaksRoot = document.createElement('div');
document.body.appendChild(__heroTweaksRoot);
ReactDOM.createRoot(__heroTweaksRoot).render(<HeroTweaks />);
