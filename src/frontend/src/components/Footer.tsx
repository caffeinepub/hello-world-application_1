import { Heart } from 'lucide-react';

export function Footer() {
    return (
        <footer className="py-6 px-4 border-t border-border/40 backdrop-blur-sm">
            <div className="container mx-auto text-center">
                <p className="text-sm text-muted-foreground flex items-center justify-center gap-2 flex-wrap">
                    <span>© 2025. Built with</span>
                    <Heart className="w-4 h-4 text-destructive fill-destructive animate-pulse" />
                    <span>using</span>
                    <a
                        href="https://caffeine.ai"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-medium text-foreground hover:text-primary transition-colors underline decoration-primary/30 hover:decoration-primary"
                    >
                        caffeine.ai
                    </a>
                </p>
            </div>
        </footer>
    );
}
