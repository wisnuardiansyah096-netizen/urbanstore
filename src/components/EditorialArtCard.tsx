export type ArtVariant =
  | 'dress-cream'
  | 'trouser-cream'
  | 'trouser-burgundy'
  | 'blazer-taupe'
  | 'knit-ivory'
  | 'coat-camel'
  | 'loafer-sand'
  | 'cap-espresso'
  | 'bag-taupe';

interface EditorialArtCardProps {
  variant: ArtVariant;
  alt: string;
  className?: string;
}

const ART_STYLES: Record<
  ArtVariant,
  { bg: string; fill: string; shade: string; stroke: string; accent: string }
> = {
  'dress-cream': {
    bg: 'from-[#F4EFE6] via-[#ECE5D9] to-[#E2D9C9]',
    fill: '#EFE9DD',
    shade: '#DFD6C5',
    stroke: '#8B7D6B',
    accent: '#C9BFA9',
  },
  'trouser-cream': {
    bg: 'from-[#F2ECE2] via-[#E8E0D4] to-[#DCD3C4]',
    fill: '#EBE4D8',
    shade: '#D8CEBD',
    stroke: '#877A69',
    accent: '#B7AA96',
  },
  'trouser-burgundy': {
    bg: 'from-[#F4EEEE] via-[#E9DFE0] to-[#DFD2D4]',
    fill: '#6E323A',
    shade: '#55242B',
    stroke: '#3C181D',
    accent: '#8D4952',
  },
  'blazer-taupe': {
    bg: 'from-[#F3EFEA] via-[#EAE3DB] to-[#DFD6CC]',
    fill: '#978778',
    shade: '#7E6F61',
    stroke: '#52473D',
    accent: '#B3A496',
  },
  'knit-ivory': {
    bg: 'from-[#F1ECE4] via-[#E8E1D6] to-[#DDD5C7]',
    fill: '#F6F2EA',
    shade: '#E5DDD0',
    stroke: '#9B8F7E',
    accent: '#D6CCB9',
  },
  'coat-camel': {
    bg: 'from-[#F3ECE2] via-[#E9DFD1] to-[#DFD2C1]',
    fill: '#B89167',
    shade: '#9D774F',
    stroke: '#6B4D2F',
    accent: '#CEA980',
  },
  'loafer-sand': {
    bg: 'from-[#F4F0E8] via-[#EBE4D8] to-[#E0D7C8]',
    fill: '#C8B8A2',
    shade: '#AE9C84',
    stroke: '#726350',
    accent: '#594C3D',
  },
  'cap-espresso': {
    bg: 'from-[#F1ECE6] via-[#E7DFD6] to-[#DDD2C6]',
    fill: '#5D4636',
    shade: '#473427',
    stroke: '#332319',
    accent: '#7D6351',
  },
  'bag-taupe': {
    bg: 'from-[#F3EEE8] via-[#E9E2D9] to-[#DDD4C9]',
    fill: '#9C8E7F',
    shade: '#827567',
    stroke: '#554B41',
    accent: '#C9A86A',
  },
};

export function EditorialArtCard({ variant, alt, className = '' }: EditorialArtCardProps) {
  const s = ART_STYLES[variant];

  const renderShape = () => {
    switch (variant) {
      case 'dress-cream':
        return (
          <g>
            <ellipse cx="120" cy="242" rx="44" ry="6" fill="#000" opacity="0.06" />
            <path
              d="M98 46 C104 54 136 54 142 46 L152 52 L144 92 L158 232 L82 232 L96 92 L88 52 Z"
              fill={s.fill}
              stroke={s.stroke}
              strokeWidth="1.5"
            />
            <path d="M98 92 L142 92" stroke={s.accent} strokeWidth="1.2" />
            <path d="M120 92 L120 232" stroke={s.shade} strokeWidth="1.2" />
            <path d="M104 92 L98 232 M136 92 L142 232" stroke={s.shade} strokeWidth="1" opacity="0.65" />
          </g>
        );
      case 'trouser-cream':
      case 'trouser-burgundy':
        return (
          <g>
            <ellipse cx="120" cy="242" rx="48" ry="6" fill="#000" opacity="0.08" />
            <path
              d="M84 44 L156 44 L162 234 L128 234 L120 108 L112 234 L78 234 Z"
              fill={s.fill}
              stroke={s.stroke}
              strokeWidth="1.5"
            />
            <rect x="84" y="44" width="72" height="14" fill={s.shade} stroke={s.stroke} strokeWidth="1.2" />
            <line x1="120" y1="58" x2="120" y2="96" stroke={s.stroke} strokeWidth="1.2" />
            <path d="M100 58 L95 234 M140 58 L145 234" stroke={s.accent} strokeWidth="1" opacity="0.7" />
            <circle cx="120" cy="51" r="2.2" fill={s.accent} />
          </g>
        );
      case 'blazer-taupe':
        return (
          <g>
            <ellipse cx="120" cy="236" rx="60" ry="7" fill="#000" opacity="0.07" />
            <path
              d="M88 52 L54 70 L38 192 L62 198 L76 116 L76 226 L164 226 L164 116 L178 198 L202 192 L186 70 L152 52 L120 120 Z"
              fill={s.fill}
              stroke={s.stroke}
              strokeWidth="1.5"
            />
            <path d="M88 52 L106 46 L120 120 L92 104 Z" fill={s.shade} stroke={s.stroke} strokeWidth="1.2" />
            <path d="M152 52 L134 46 L120 120 L148 104 Z" fill={s.shade} stroke={s.stroke} strokeWidth="1.2" />
            <path d="M120 120 L120 226" stroke={s.stroke} strokeWidth="1.2" />
            <circle cx="114" cy="148" r="3" fill={s.stroke} />
            <circle cx="114" cy="172" r="3" fill={s.stroke} />
            <line x1="88" y1="184" x2="108" y2="184" stroke={s.stroke} strokeWidth="1.4" />
            <line x1="132" y1="184" x2="152" y2="184" stroke={s.stroke} strokeWidth="1.4" />
          </g>
        );
      case 'knit-ivory':
        return (
          <g>
            <ellipse cx="120" cy="230" rx="58" ry="6" fill="#000" opacity="0.06" />
            <path
              d="M86 58 C96 72 144 72 154 58 L184 72 L202 192 L176 196 L164 118 L164 218 L76 218 L76 118 L64 196 L38 192 L56 72 Z"
              fill={s.fill}
              stroke={s.stroke}
              strokeWidth="1.5"
            />
            <path d="M86 58 C96 78 144 78 154 58" fill="none" stroke={s.accent} strokeWidth="8" />
            <rect x="76" y="206" width="88" height="12" fill={s.shade} stroke={s.stroke} strokeWidth="1" />
            <path d="M90 96 L150 96 M86 122 L154 122 M86 148 L154 148 M86 174 L154 174" stroke={s.accent} strokeWidth="0.8" strokeDasharray="3 4" opacity="0.8" />
          </g>
        );
      case 'coat-camel':
        return (
          <g>
            <ellipse cx="120" cy="248" rx="60" ry="6" fill="#000" opacity="0.08" />
            <path
              d="M88 40 L52 58 L36 184 L62 188 L76 108 L68 242 L172 242 L164 108 L178 188 L204 184 L188 58 L152 40 L120 112 Z"
              fill={s.fill}
              stroke={s.stroke}
              strokeWidth="1.5"
            />
            <path d="M88 40 L108 34 L120 112 L92 98 Z" fill={s.shade} stroke={s.stroke} strokeWidth="1.2" />
            <path d="M152 40 L132 34 L120 112 L148 98 Z" fill={s.shade} stroke={s.stroke} strokeWidth="1.2" />
            <rect x="72" y="132" width="96" height="10" rx="2" fill={s.shade} stroke={s.stroke} strokeWidth="1.2" />
            <path d="M120 142 L106 184 L112 186 L124 142 Z" fill={s.accent} stroke={s.stroke} strokeWidth="1" />
            <line x1="120" y1="142" x2="120" y2="242" stroke={s.stroke} strokeWidth="1.1" />
          </g>
        );
      case 'loafer-sand':
        return (
          <g>
            <ellipse cx="120" cy="186" rx="82" ry="8" fill="#000" opacity="0.08" />
            <path
              d="M36 168 L202 168 C206 154 196 144 176 140 L136 130 C114 114 82 110 64 126 C52 136 42 152 36 168 Z"
              fill={s.fill}
              stroke={s.stroke}
              strokeWidth="1.6"
            />
            <path d="M36 168 L202 168 L202 178 C202 182 196 184 188 184 L48 184 C40 184 36 180 36 174 Z" fill={s.accent} />
            <path d="M62 128 C78 136 110 134 124 124" fill="none" stroke={s.stroke} strokeWidth="2" />
            <path d="M108 134 L126 142 L120 150 L102 142 Z" fill={s.shade} stroke={s.stroke} strokeWidth="1" />
          </g>
        );
      case 'cap-espresso':
        return (
          <g>
            <ellipse cx="120" cy="184" rx="76" ry="8" fill="#000" opacity="0.08" />
            <path
              d="M54 156 C54 106 86 84 124 84 C162 84 184 112 184 156 Z"
              fill={s.fill}
              stroke={s.stroke}
              strokeWidth="1.5"
            />
            <path d="M116 156 C148 156 196 158 208 172 C192 178 148 176 112 168 Z" fill={s.shade} stroke={s.stroke} strokeWidth="1.5" />
            <path d="M124 84 C112 112 110 136 112 156 M124 84 C144 112 152 136 152 156" fill="none" stroke={s.stroke} strokeWidth="1.1" opacity="0.7" />
            <circle cx="124" cy="83" r="4" fill={s.accent} stroke={s.stroke} strokeWidth="1" />
          </g>
        );
      case 'bag-taupe':
        return (
          <g>
            <ellipse cx="120" cy="214" rx="68" ry="8" fill="#000" opacity="0.08" />
            <path
              d="M84 124 C84 62 156 62 156 124"
              fill="none"
              stroke={s.shade}
              strokeWidth="9"
              strokeLinecap="round"
            />
            <path
              d="M52 128 C52 122 58 118 66 118 L174 118 C182 118 188 122 188 128 L182 198 C181 206 174 210 166 210 L74 210 C66 210 59 206 58 198 Z"
              fill={s.fill}
              stroke={s.stroke}
              strokeWidth="1.5"
            />
            <path d="M54 142 Q120 156 186 142" fill="none" stroke={s.shade} strokeWidth="1.5" />
            <circle cx="120" cy="148" r="3.5" fill={s.accent} />
          </g>
        );
    }
  };

  return (
    <div
      role="img"
      aria-label={alt}
      className={`w-full h-full bg-gradient-to-br ${s.bg} flex items-center justify-center p-4 ${className}`}
    >
      <svg
        viewBox="0 0 240 270"
        className="w-full h-full max-w-[260px] max-h-[290px]"
        aria-hidden="true"
      >
        {renderShape()}
      </svg>
    </div>
  );
}
