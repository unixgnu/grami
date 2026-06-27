import { getAvatarStyle } from '../utils/avatars';

interface AvatarProps {
    name: string;
    size?: 'sm' | 'md' | 'lg' | 'xl';
    online?: boolean;
    className?: string;
}

const sizeClasses = {
    sm: 'w-8 h-8 text-xs',
    md: 'w-10 h-10 text-sm',
    lg: 'w-12 h-12 text-base',
    xl: 'w-16 h-16 text-xl',
};

export function Avatar({ name, size = 'md', online, className = '' }: AvatarProps) {
    return (
        <div className="relative inline-block">
            <div
                className={`${sizeClasses[size]} rounded-full flex items-center justify-center font-semibold text-white ${className}`}
                style={getAvatarStyle(name)}
            >
                {name.charAt(0).toUpperCase()}
            </div>
            {online !== undefined && online && (
                <div className="absolute bottom-0 right-0 w-3.5 h-3.5 bg-green-500 rounded-full border-2 border-tg-dark" />
            )}
        </div>
    );
}
