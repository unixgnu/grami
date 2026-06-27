export const gradientPresets = [
    'linear-gradient(135deg, #FF6B6B 0%, #FF8E53 100%)',
    'linear-gradient(135deg, #4FACFE 0%, #00F2FE 100%)',
    'linear-gradient(135deg, #43E97B 0%, #38F9D7 100%)',
    'linear-gradient(135deg, #FA709A 0%, #FEE140 100%)',
    'linear-gradient(135deg, #A18CD1 0%, #FBC2EB 100%)',
    'linear-gradient(135deg, #667EEA 0%, #764BA2 100%)',
    'linear-gradient(135deg, #F093FB 0%, #F5576C 100%)',
    'linear-gradient(135deg, #4FACFE 0%, #00F2FE 100%)',
    'linear-gradient(135deg, #30CFD0 0%, #330867 100%)',
    'linear-gradient(135deg, #FF9A9E 0%, #FECFEF 100%)',
    'linear-gradient(135deg, #A8EDEA 0%, #FED6E3 100%)',
    'linear-gradient(135deg, #FFD89B 0%, #19547B 100%)',
    'linear-gradient(135deg, #F6D365 0%, #FDA085 100%)',
    'linear-gradient(135deg, #96FBC4 0%, #F9F586 100%)',
    'linear-gradient(135deg, #CD9FF2 0%, #F6F3FF 100%)',
];

const gradientCache = new Map<string, string>();

export function getGradientForName(name: string): string {
    if (gradientCache.has(name)) {
        return gradientCache.get(name)!;
    }

    let hash = 0;
    for (let i = 0; i < name.length; i++) {
        const char = name.charCodeAt(i);
        hash = ((hash << 5) - hash) + char;
        hash = hash & hash;
    }

    const index = Math.abs(hash) % gradientPresets.length;
    const gradient = gradientPresets[index];
    gradientCache.set(name, gradient);
    return gradient;
}

export function getAvatarStyle(name: string): React.CSSProperties {
    return {
        background: getGradientForName(name),
    };
}
