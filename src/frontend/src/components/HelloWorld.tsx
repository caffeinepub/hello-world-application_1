import { Sparkles } from 'lucide-react';

export function HelloWorld() {
    return (
        <div className="text-center space-y-8 animate-in fade-in duration-1000">
            <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-gradient-to-br from-primary to-accent shadow-lg shadow-primary/20 animate-in zoom-in duration-700">
                <Sparkles className="w-10 h-10 text-primary-foreground" />
            </div>
            
            <h1 className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold bg-gradient-to-r from-foreground via-primary to-accent bg-clip-text text-transparent leading-tight animate-in slide-in-from-bottom-4 duration-1000 delay-150">
                Hello, World!
            </h1>
            
            <p className="text-lg sm:text-xl md:text-2xl text-muted-foreground max-w-2xl mx-auto animate-in slide-in-from-bottom-4 duration-1000 delay-300">
                Welcome to your first application on the Internet Computer
            </p>
            
            <div className="flex flex-wrap gap-3 justify-center animate-in slide-in-from-bottom-4 duration-1000 delay-500">
                <div className="px-6 py-3 rounded-full bg-primary/10 border border-primary/20 backdrop-blur-sm">
                    <span className="text-sm font-medium text-primary">Built with React</span>
                </div>
                <div className="px-6 py-3 rounded-full bg-accent/10 border border-accent/20 backdrop-blur-sm">
                    <span className="text-sm font-medium text-accent-foreground">Powered by ICP</span>
                </div>
            </div>
        </div>
    );
}
